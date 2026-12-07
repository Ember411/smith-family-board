import { createClient } from "npm:@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "content-type, x-board-key",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
};
const json = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { ...cors, "Content-Type": "application/json" } });
const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
const norm = (x: string) => x.replace(/[‘’]/g, "'").trim();

type Member = { id: string; name: string; phone?: string };
type State = { jobs?: { id: string; name: string; who: string | string[] | null }[]; members?: Member[]; rotation?: { month: string; assign: Record<string, string | null> } };

async function key(name: string) {
  const { data } = await sb.from("board_keys").select("value").eq("name", name).single();
  return data?.value as string | undefined;
}
async function loadState(): Promise<State> {
  const { data } = await sb.from("board_state").select("data").eq("id", "home").maybeSingle();
  return (data?.data ?? {}) as State;
}
const MSG: Record<string, (n: string) => string> = {
  garbage: (n) => `Hey ${n}, it's Sunday night. Please take the garbage cans out to the street before bed. Thanks!`,
  dishwasher: (n) => `Hey ${n}, reminder: you're on loading the dishwasher tonight.`,
  sweeping: (n) => `Hey ${n}, reminder: you're on sweeping today.`,
};

// Monthly rotation on the 1st: dishes -> garbage -> sweeping -> dishes (Denver calendar months)
const ROT = ["dishwasher", "garbage", "sweeping"];
function denverMonthIndex(d = new Date()) {
  const p = new Intl.DateTimeFormat("en-US", { timeZone: "America/Denver", year: "numeric", month: "numeric" }).formatToParts(d);
  const y = Number(p.find((x) => x.type === "year")!.value), m = Number(p.find((x) => x.type === "month")!.value);
  return y * 12 + (m - 1);
}
function rotated(r: State["rotation"]) {
  if (!r?.assign || !r.month) return null;
  const [y, m] = r.month.split("-").map(Number);
  const k = (((denverMonthIndex() - (y * 12 + m - 1)) % 3) + 3) % 3;
  const out: Record<string, string | null> = {};
  for (const [job, who] of Object.entries(r.assign)) {
    const i = ROT.indexOf(job);
    if (i >= 0) out[ROT[(i + k) % 3]] = who;
  }
  return out;
}
function jobAssignee(s: State, id: string) {
  const job = (s.jobs ?? []).find((j) => j.id === id);
  if (!job) return null;
  const rot = rotated(s.rotation);
  const whoId = rot && id in rot ? rot[id] : (Array.isArray(job.who) ? job.who[0] : job.who);
  const m = (s.members ?? []).find((x) => x.id === whoId);
  return { job, m };
}

async function listPhotos() {
  const { data } = await sb.storage.from("photos").list("", { limit: 200, sortBy: { column: "name", order: "asc" } });
  const base = Deno.env.get("SUPABASE_URL") + "/storage/v1/object/public/photos/";
  return (data ?? []).filter((f) => f.name.endsWith(".jpg")).map((f) => ({ name: f.name, url: base + f.name }));
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: cors });
  const url = new URL(req.url);
  const given = (req.headers.get("x-board-key") || url.searchParams.get("key") || "").trim().toLowerCase();
  const action = url.searchParams.get("action");

  // Board saves its shared state (no household code required)
  if (req.method === "POST" && action === "state") {
    const body = await req.text();
    if (body.length > 1500000) return json({ error: "too large" }, 413);
    let data: unknown;
    try { data = JSON.parse(body); } catch { return json({ error: "bad json" }, 400); }
    const at = new Date().toISOString();
    const { error } = await sb.from("board_state").upsert({ id: "home", data, updated_at: at });
    if (error) return json({ error: error.message }, 500);
    return json({ ok: true, stateAt: at });
  }

  // Shared slideshow photos (Supabase Storage bucket "photos")
  if (req.method === "POST" && action === "photo") {
    const buf = new Uint8Array(await req.arrayBuffer());
    if (!buf.length || buf.length > 3000000) return json({ error: "bad size" }, 413);
    if (buf[0] !== 0xff || buf[1] !== 0xd8) return json({ error: "jpeg only" }, 400);
    const name = `${Date.now()}-${crypto.randomUUID().slice(0, 8)}.jpg`;
    const { error } = await sb.storage.from("photos").upload(name, buf, { contentType: "image/jpeg" });
    if (error) return json({ error: error.message }, 500);
    return json({ ok: true, photos: await listPhotos() });
  }
  if (req.method === "POST" && action === "photodel") {
    const name = (url.searchParams.get("name") || "").trim();
    if (!/^[\w.-]+\.jpg$/.test(name)) return json({ error: "bad name" }, 400);
    const { error } = await sb.storage.from("photos").remove([name]);
    if (error) return json({ error: error.message }, 500);
    return json({ ok: true, photos: await listPhotos() });
  }

  // iPhone Shortcut pushes calendar events (still needs the sync key)
  if (req.method === "POST") {
    if (!given || given !== (await key("sync"))) return json({ error: "bad key" }, 401);
    const { data: cals } = await sb.from("board_calendars").select("name");
    const allowed = new Set((cals ?? []).map((c: { name: string }) => norm(c.name).toLowerCase()));
    const text = await req.text();
    const rows: Record<string, unknown>[] = [];
    let skipped = 0, ignored = 0;
    for (const raw of text.split(/\r?\n/)) {
      const line = raw.trim();
      if (!line) continue;
      const [title, s, e, allDay, cal] = line.split("|||").map((x) => norm(x ?? ""));
      if (!allowed.has((cal || "").toLowerCase())) { ignored++; continue; }
      const st = Date.parse(s), en = Date.parse(e);
      if (!title || isNaN(st)) { skipped++; continue; }
      rows.push({ title: title.slice(0, 200), calendar: cal.slice(0, 100), starts_at: new Date(st).toISOString(), ends_at: isNaN(en) ? null : new Date(en).toISOString(), all_day: /^(yes|true|1)$/i.test(allDay || "") });
    }
    if (!rows.length) return json({ ok: false, error: "no board events found", skipped, ignored }, 400);
    // keep older history so the month view can show earlier days; replace from the earliest event sent
    const minStart = rows.reduce((m, r) => (String(r.starts_at) < m ? String(r.starts_at) : m), String(rows[0].starts_at));
    const del = await sb.from("cal_events").delete().gte("starts_at", minStart);
    if (del.error) return json({ error: del.error.message }, 500);
    const ins = await sb.from("cal_events").insert(rows);
    if (ins.error) return json({ error: ins.error.message }, 500);
    await sb.from("sync_log").insert({ count: rows.length, note: `skipped ${skipped}, ignored ${ignored}` });
    return json({ ok: true, saved: rows.length, skipped, ignored });
  }

  // Who has a job right now (used by the phone Shortcut)
  if (req.method === "GET" && action === "job") {
    const id = (url.searchParams.get("id") || "garbage").toLowerCase();
    const a = jobAssignee(await loadState(), id);
    if (!a) return json({ assigned: false, error: "no such job" }, 404);
    if (!a.m) return json({ assigned: false, job: a.job.name, name: "", phone: "", message: "" });
    const phone = (a.m.phone || "").replace(/[^\d+]/g, "");
    return json({ assigned: !!phone, job: a.job.name, name: a.m.name, phone, message: (MSG[id] ?? ((n: string) => `Hey ${n}, reminder: ${a.job.name}.`))(a.m.name) });
  }

  if (req.method === "GET") {
    const from = new Date(Date.now() - 45 * 864e5).toISOString();
    const [ev, log, st, ph] = await Promise.all([
      sb.from("cal_events").select("calendar,title,starts_at,ends_at,all_day").gte("starts_at", from).order("starts_at").limit(1000),
      sb.from("sync_log").select("at").order("id", { ascending: false }).limit(1),
      sb.from("board_state").select("data,updated_at").eq("id", "home").maybeSingle(),
      listPhotos(),
    ]);
    if (ev.error) return json({ error: ev.error.message }, 500);
    return json({ events: ev.data, lastSync: log.data?.[0]?.at ?? null, state: st.data?.data ?? null, stateAt: st.data?.updated_at ?? null, photos: ph });
  }
  return json({ error: "method" }, 405);
});
