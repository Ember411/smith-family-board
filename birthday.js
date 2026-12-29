/* Landyn's (way late) 16th birthday: whole board in pink, white and yellow, with big 16s drifting around.
   Painted on top only, saves nothing. Runs through December 30, 2026, then takes itself down so New Year's is back for the 31st. */
(()=>{
const END=new Date(2026,11,31).getTime();
if(Date.now()>=END)return;
const root=document.documentElement,H='html.bday.bday ';
const css=document.createElement('style');css.textContent=`
html.bday.bday{--bg:#ffd3e6;--panel:#fff;--panel2:#fff3f9;--ink:#8c0f4c;--mute:#a83a70;--line:#ff9cc8;--accent:#d81b75;--warn:#d81b75;--tick:#ffe14d;--tickink:#c2125f;--gold:#ffd83d;--peach:#ffc2dc;--lav:#ffd3e6;--sage:#fff0a3;--ice:#ffe3ef;--indigo:#c2125f;--coral:#d81b75}
${H}body{background:linear-gradient(135deg,#ffc4de,#fff 35%,#fff0a0 60%,#ffc4de)}
${H}.top{background:linear-gradient(100deg,#ff6fb1,#ff9ccb 50%,#ff6fb1);border-color:#ffe14d;box-shadow:0 0 0 1px #ffe14d}
${H}.top .ny-ball,${H}#nysky{display:none}
${H}.top :is(.hey,.dow,.date,.cond,.wxsay,.wxs,.wxs span,.wxs b){color:#7d0a42}
${H}.top .date::after{background:#ffe14d;opacity:.75}
${H}.top .clock{background:none;color:#fff;-webkit-text-fill-color:#fff;text-shadow:0 3px 0 #c2125f;animation:none}
${H}.top .clock small{color:#ffe95e;-webkit-text-fill-color:#ffe95e}
${H}.top .temp{background:none;color:#fff;-webkit-text-fill-color:#fff;text-shadow:0 2px 0 #c2125f;filter:none;animation:none}
${H}.top .temp .fx{display:none}
${H}.ny-cd{background:#ffe14d;color:#a80d52}
${H}.ticker{background:#ffe14d;border-color:#ff6fb1}${H}.ticker span{color:#c2125f}
${H}.board{background:#fff;border-color:#ff6fb1}${H}.photo{background:#ffe3ef;border-color:#ff6fb1}
${H}.photo .ph,${H}.photo .ph b,${H}.photo .ph .lnk,${H}.phh,${H}.phh .sc,${H}.view h2{color:#c2125f!important}
${H}.wkhd span,${H}.dn,${H}.mtag,${H}.lnk,${H}.sample{color:#c2125f}
${H}.lnk{text-decoration-color:#ffe14d}
${H}.bigm b{color:#ff5fa8}
${H}.cell,${H}.cell[data-day]{background:#fff;border-color:#ffb3d4}
${H}.cell:nth-child(even){background:#fff7fb}
${H}.wk.cur .cell[data-day]{background:#ffe0ee;border-color:#ff8fc0}
${H}.wk.cur .cell.today[data-day]{background:#fff2a8;border-color:#ffd21f}
${H}.cell[data-day] .mtag,${H}.cell[data-day] .dn,${H}.cell[data-day] .more,${H}.wk.cur .cell .empty{color:#c2125f}
${H}.cell.today[data-day] .dn{background:#d81b75;color:#fff}
${H}.wk.cur .cell.today .chd::after{color:#d81b75}
${H}.wk.cur .add{border-color:#d81b75;color:#d81b75}
${H}.cell[data-day] .mini :is(span,em){color:#8c0f4c}
${H}.ev.big{background:#fff;color:#a80d52;border-color:#ff8fc0}
${H}.ev.big h3,${H}.ev.big .t{color:#a80d52}
${H}.badge{background:#ffe14d;color:#c2125f}
${H}.pill:not(.gear){background:#ff9ccb;border-color:#ff9ccb;color:#7d0a42}
${H}.pill:not(.gear):nth-child(even){background:#ffe14d;border-color:#ffe14d;color:#a80d52}
${H}.pill:not(.gear).on{background:#c2125f;border-color:#c2125f;color:#fff}
${H}.pill.gear,${H}.btn{background:#fff;border-color:#ff9cc8;color:#c2125f}
${H}.btn.pri{background:#d81b75;border-color:#d81b75;color:#fff}
${H}.tab{background:#ffe14d;border-color:#ffd21f;color:#a80d52}
${H}.tab.on{background:#d81b75;border-color:#d81b75;color:#fff}
#b16{position:fixed;left:0;top:0;width:100%;height:100%;overflow:hidden;pointer-events:none;z-index:8}
#b16 i,#b16 b{position:absolute;left:0;top:0;display:block;will-change:transform}
#b16 i{animation:b16x linear infinite alternate;font-style:normal}
#b16 b{animation:b16y ease-in-out infinite alternate;font:900 var(--z)/1 Archivo,system-ui,sans-serif;letter-spacing:-.05em;opacity:.78;-webkit-text-stroke:.035em #fff}
#b16 b span{display:block;animation:b16r 5s ease-in-out infinite alternate}
@keyframes b16x{from{transform:translateX(-4vw)}to{transform:translateX(calc(104vw - var(--z)*1.15))}}
@keyframes b16y{from{transform:translateY(-3vh)}to{transform:translateY(calc(102vh - var(--z)))}}
@keyframes b16r{from{transform:rotate(-13deg)}to{transform:rotate(13deg)}}
@media (max-width:820px){#b16 b{opacity:.55}}
@media (prefers-reduced-motion:reduce){#b16 i,#b16 b,#b16 b span{animation-play-state:paused}}`;
const box=document.createElement('div');box.id='b16';box.setAttribute('aria-hidden','true');
/* size, colour, seconds across, seconds down, head start across, head start down */
box.innerHTML=[[30,'#ff4fa0',47,31,5,20],[22,'#ffd21f',38,27,30,6],[26,'#ff8fc3',55,35,70,28],[18,'#ffd21f',33,23,50,40],[20,'#ff4fa0',42,29,74,3],[24,'#ffe14d',60,37,102,60]]
 .map(([z,c,x,y,a,b])=>'<i style="--z:'+z+'vmin;animation-duration:'+x+'s;animation-delay:-'+a+'s"><b style="color:'+c+';animation-duration:'+y+'s;animation-delay:-'+b+'s"><span>16</span></b></i>').join('');
document.head.appendChild(css);root.classList.add('bday');document.body.appendChild(box);
const iv=setInterval(()=>{if(Date.now()<END)return;clearInterval(iv);css.remove();box.remove();root.classList.remove('bday')},5000);
})();
