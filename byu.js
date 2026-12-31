/* BYU game day: Peach Bowl, BYU vs Georgia, Friday Jan 1 2027, 2 PM Mountain. Blue and white look, a kickoff countdown,
   and Bear #47 with his team running plays every few minutes. Painted on top only, and takes itself down at midnight Jan 1.
   Cougar button menu: call a play, or switch the look off (S.byu = {off}). S.byuPlay = {j,t} calls one play.
   Preview: #byu, or #byu=run, pass, kick, hurdle, touchdown, dance, solo, shaka, cougar, truck, juke, bigman, sack, pick6, boom, brothers, defense, squad, lineup, bear, martin, glasker, coach */
(()=>{
const B=window.Board,KICK=Date.UTC(2027,0,1,21),END=new Date(2027,0,2).getTime();if(!B||Date.now()>=END)return;
const hash=location.hash.match(/^#byu(?:=(\w+))?/),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const $=id=>document.getElementById(id),root=document.documentElement,PI=Math.PI,R=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0],mix=(a,b,t)=>a+(b-a)*t;
const RED='#0050b5',DEEP='#002e6d',BLK='#0b1f3f',GREY='#c9ccd1';

const FULL='url(byu/cougar.webp)',OVAL='url(byu/oval.webp)',TILE='url(byu/tile.webp)',FAINT='url(byu/faint.webp)';

const css=document.createElement('style');css.textContent=`
#gday{position:fixed;left:0;top:0;width:100vw;height:100vh;pointer-events:none;z-index:9}#gday[hidden]{display:none}
#shift,#ranch{transition:opacity .5s}.gd-play #shift,.gd-play #ranch{opacity:0}
#gdbtn{padding:0;width:56px;background:#fff ${FULL} center/44px auto no-repeat}
html.gd{--bg:#0046a8;--panel:#fff;--panel2:#f0f1f3;--ink:#0b1f3f;--mute:#5d6067;--line:#c9ccd1;--accent:#0050b5;--warn:#0050b5;--tick:#0b1f3f;--tickink:#fff;--gold:#0050b5;--peach:#c9ccd1;--lav:#c9ccd1;--sage:#c9ccd1;--ice:#c9ccd1;--indigo:#0b1f3f;--coral:#0050b5}
html.gd body{background:#0046a8 ${TILE} 0 0/300px auto}
html.gd .card{border-color:#0b1f3f}
html.gd .top{position:relative;background:${TILE} 0 0/250px auto,linear-gradient(90deg,#002e6d,#0050b5 28%,#0050b5 72%,#002e6d);border:3px solid #fff;box-shadow:0 0 0 3px #0b1f3f}
html.gd .top .hey,html.gd .top .clock,html.gd .top .date,html.gd .top .temp,html.gd .top .wxs b{color:#fff}
html.gd .top .clock{background:none;-webkit-text-fill-color:#fff;animation:none;text-shadow:0 .035em 0 #0b1f3f,0 .06em .12em rgba(0,0,0,.35)}
html.gd .top .clock small{color:#0b1f3f;-webkit-text-fill-color:#fff}
html.gd .top .dow,html.gd .top .wxs,html.gd .top .wxs span,html.gd .top .cond,html.gd .top .wxsay{color:#fff}
html.gd .top .date::after{background:#0b1f3f}
html.gd .people .pill{background:#fff;box-shadow:0 0 0 2px #0b1f3f}
html.gd .people .pill.on{background:var(--o)}
html.gd .people #gdbtn{background:#fff ${FULL} center/44px auto no-repeat}
html.gd .board{background:#fff ${FAINT} 30px 20px/300px auto;border:3px solid #0b1f3f}
html.gd .bar{background:#e4e6e9;border-color:#c9ccd1}
html.gd .wkhd span,html.gd .wkhd span:first-child,html.gd .wkhd span:last-child{color:#0050b5}
html.gd .cell{border-color:#a9adb4}html.gd .cell:hover{border-color:#0b1f3f}
html.gd .dn,html.gd .wk.cur .dn{color:#0b1f3f}html.gd .wk.cur .cell.today .dn,html.gd .cell.today .dn{background:#0050b5;color:#fff}html.gd .wk.cur .cell.today .chd::after,html.gd .cell.today .chd::after{color:#0050b5}html.gd .btn:not(.pri){background-color:#fff}html.gd .ytbar .btn,html.gd .photo .pbtns .btn{background-color:rgba(0,0,0,.45)}
html.gd .wk.cur .cell{background:rgba(226,228,232,.88);border-color:#8d9198}
html.gd .wk.cur .cell.today{background:#dfeafb;border:2px solid #0050b5}
html.gd .wk.cur .add{color:#0b1f3f;border-color:#a9adb4}
html.gd .ticker{background:#0b1f3f;border:0}html.gd .ticker span{color:#fff}
html.gd .lnk{color:#0050b5;text-decoration-color:#a9adb4}
html.gd .photo{background:#c9ccd1;border:3px solid #0b1f3f}
html.gd .photo::after{content:"";position:absolute;left:12px;top:12px;width:clamp(64px,6.2vw,120px);height:clamp(64px,6.2vw,120px);background:${FULL} center/contain no-repeat;filter:drop-shadow(0 3px 5px rgba(0,0,0,.45));transform:rotate(-10deg);z-index:1;pointer-events:none}
html.gd .tab{background:#0b1f3f ${OVAL} right 10px center/46px auto no-repeat;border-color:#fff;color:#fff}
html.gd .tab.fs{background-image:none}
html.gd .tab.on{background:#fff ${OVAL} right 10px center/46px auto no-repeat;color:#0050b5;border-color:#0b1f3f}
html.gd .view h2{color:#0b1f3f}html.gd .view h2::after{background:linear-gradient(90deg,#0050b5 0 50%,#0b1f3f 0 75%,#a9adb4 0)}
html.gd .sub{color:#0050b5}
html.gd .badge,html.gd .ev.big .badge{background:#0b1f3f;color:#fff}
html.gd.ny .cell[data-day="2026-12-31"]{background:#0b1f3f;border-color:#0050b5}
html.gd.ny .cell[data-day="2027-01-01"]{background:#0050b5;border-color:#0b1f3f}
html.gd.ny .cell[data-day="2026-12-31"]:not(.today) .dn,html.gd.ny .wk.cur .cell[data-day="2026-12-31"]:not(.today) .dn,html.gd.ny .wk.cur .cell[data-day="2027-01-01"]:not(.today) .dn,html.gd.ny .cell[data-day="2027-01-01"]:not(.today) .dn,html.gd.ny .cell[data-day="2027-01-01"] .mtag,html.gd.ny .cell[data-day="2026-12-31"] .mini span,html.gd.ny .cell[data-day="2026-12-31"] .mini em,html.gd.ny .cell[data-day="2027-01-01"] .mini span,html.gd.ny .cell[data-day="2027-01-01"] .mini em,html.gd.ny .cell[data-day="2026-12-31"] .more,html.gd.ny .cell[data-day="2027-01-01"] .more{color:#fff}
html.gd.ny .wk.cur .cell[data-day="2026-12-31"]:not(.today) .add,html.gd.ny .wk.cur .cell[data-day="2027-01-01"]:not(.today) .add{color:#fff;background:transparent;border-color:#fff}
html.gd .sample{color:#5d6067}html.gd .photo .ph,html.gd .photo .ph b,html.gd .phh{color:#0b1f3f!important}
html.gd .ny-cd{background:#0b1f3f;color:#fff;border:2px solid #fff}
html.gd .ny-ball rect{fill:#e8eaed}html.gd .ny-ball rect:nth-child(3n){fill:#0050b5}html.gd .ny-ball rect:nth-child(5n){fill:#8d9198}
html.gd.ny .cell[data-day="2027-01-01"]{background:#0050b5 ${FULL} center 88%/min(62%,130px) auto no-repeat}
html.gd.ny .cell[data-day="2027-01-01"] .chd::after{content:"🏈 2PM";color:#fff!important;font:800 12px/1 Archivo,sans-serif;white-space:nowrap}
@media (min-width:821px){html.gd.ny .cell[data-day="2027-01-01"] .dn{white-space:nowrap}}
html.gd.ny .wk.cur .cell.today[data-day="2027-01-01"]{background:#0050b5 ${FULL} center 88%/min(62%,130px) auto no-repeat;border-color:#fff}
html.gd.ny .wk.cur .cell.today[data-day="2027-01-01"] .dn,html.gd.ny .wk.cur .cell.today[data-day="2027-01-01"] .dn .mtag{background:#fff;color:#0050b5}
html.gd.ny .wk.cur .cell.today[data-day="2027-01-01"] .add{color:#fff;border-color:#fff}
html.gd .btn.pri{background:#0050b5;border-color:#0050b5;color:#fff}
.gd-cd{flex:none;padding:.5em .9em .45em;border-radius:16px;background:#fff;color:#0050b5;border:2px solid #0b1f3f;text-align:center;font:900 clamp(11px,.78vw,15px)/1 Archivo,sans-serif;letter-spacing:.06em;text-transform:uppercase;white-space:nowrap}
.gd-cd div{display:flex;justify-content:center;gap:.45em;margin-top:.3em}.gd-cd span{display:block;min-width:2.9em;font-size:.72em}.gd-cd b{display:block;font-size:3em;line-height:1;font-variant-numeric:tabular-nums}
.gd-cd[hidden],html.gd .ny-cd.gd-hide{display:none}
@media (min-width:821px) and (max-width:1400px){.gd-cd{font-size:9px;margin-left:14px}}
@media (max-width:820px){html.gd .tab,html.gd .tab.on{background-image:none}}`;
document.head.appendChild(css);

/* ---------- stage ---------- */
const cv=document.createElement('canvas');cv.id='gday';cv.hidden=true;cv.setAttribute('aria-hidden','true');document.body.appendChild(cv);const g=cv.getContext('2d');
let W=0,H=0,S=1,FL=0,men=[],props=[],bits=[],sign=null,gen=0,raf=0,last=0;const STOP={},steps=new Set();
function size(){W=innerWidth;H=innerHeight;const d=Math.min(devicePixelRatio||1,W>1000?1:2),w=Math.round(W*d),h=Math.round(H*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}g.setTransform(d,0,0,d,0,0);S=Math.min(H*.27,W*.34)/205;FL=H-8}
const run=(ms,fn)=>{const q=gen;return new Promise((ok,no)=>{let t=0;const f=dt=>{if(q!==gen){steps.delete(f);return no(STOP)}t+=dt*1000;const k=Math.min(1,t/ms);fn(k,dt);if(k>=1){steps.delete(f);ok()}};steps.add(f)})};
const wait=ms=>run(ms,()=>{});
const confetti=(x,y,n)=>{for(let i=0;i<n;i++)bits.push({x,y,vx:R(-420,420)*S,vy:R(-760,-220)*S,l:1,r:R(4,8)*S,a:R(0,6),c:pick([RED,'#fff',GREY,BLK])})};
const shout=(t,y)=>{sign={t,k:0,y:y||.4}};

/* ---------- players: jointed figures. Angles are 0 straight down and positive toward the way they face ---------- */
const HOME={j:RED,n:'#fff',p:'#f3f6fa',s:RED,h:'#fff',hs:RED,m:'#8d9bb0'},AWAY={j:'#b3142b',n:'#fff',p:'#c9ccd1',s:'#17171a',h:'#b3142b',hs:'#fff',m:'#17171a'},BEAR={ch:'bear'},LJ={ch:'b4'},WR={ch:'b1'},ULU={ch:'u4'},EVAN={ch:'j0'},SAT={ch:'s11'},ISA={ch:'i16'},KEANU={ch:'t57'},AKA={ch:'a13'},TIGER={ch:'t19'},G99={ch:'g99'},G44={ch:'g44'},G24={ch:'g24'},DAWG=()=>pick([G99,G44,G24]);
const REF={j:'#fff',n:'',p:BLK,s:BLK,h:'',ref:1};
const SKIN=['#f0c39c','#8a5a3b','#d79b6c','#5f3b27'],NUM=[4,7,12,21,33,80,88];
const REST={lean:0,tilt:0,arms:[[.1,.3],[-.1,.3]],legs:[[.08,.05],[-.08,.05]],roll:0,sway:0};
const man=(kit,o)=>{const m={kit,x:0,base:FL,dir:1,front:0,air:0,ball:false,skin:pick(SKIN),num:pick(NUM),ph:0,pose:()=>REST,c:JSON.parse(JSON.stringify(REST)),z:0,...o};men.push(m);return m};
const running=(m,carry)=>()=>{const s=Math.sin(m.ph),c=Math.cos(m.ph),leg=(s,c)=>[.2+.95*s,.3+1.15*Math.max(0,c)];
 return{lean:.24,tilt:-.1,arms:[carry?[.25,1.75]:[-1*s,1.5],[1*s,1.5]],legs:[leg(s,c),leg(-s,-c)],roll:0,sway:0,hop:Math.abs(s)*9}};
const go=(m,to,spd,carry)=>{const from=m.x,v=spd*S;m.dir=to>from?1:-1;m.front=0;m.pose=running(m,carry);m.ball=carry?1:0;return run(Math.abs(to-from)/v*1000,(k,dt)=>{m.x=mix(from,to,k);m.ph+=dt*spd/42})};
const stand=(m,p)=>{const q={...REST,...p};m.pose=()=>q};
const limb=(x,y,a,l)=>[x+Math.sin(a)*l,y+Math.cos(a)*l];
function follow(m,dt){const t=m.pose(),c=m.c,k=1-Math.exp(-dt*(m.snap||20)),L=(a,b)=>a+(b-a)*k;
 for(const n of['lean','tilt','roll','sway'])c[n]=L(c[n],t[n]||0);c.hop=t.hop||0;
 for(const n of['arms','legs'])for(let i=0;i<2;i++)for(let j=0;j<2;j++)c[n][i][j]=L(c[n][i][j],t[n][i][j])}
function bones(m){const c=m.c,f=m.front,hx=c.sway,hw=f?11:3,sw=f?25:5,out={};
 out.legs=[0,1].map(i=>{const s=i?-1:1,h=[hx+hw*s,0],a=c.legs[i][0],kb=c.legs[i][1],kn=limb(h[0],0,a,43),sh=f?a-kb*s:a-kb,an=limb(kn[0],kn[1],sh,43);return[h,kn,an,sh]});
 const nk=[hx+Math.sin(c.lean)*62,-Math.cos(c.lean)*62];out.nk=nk;
 out.arms=[0,1].map(i=>{const s=i?-1:1,h=[nk[0]+sw*s,nk[1]+9],a=c.arms[i][0],e=c.arms[i][1],el=limb(h[0],h[1],a,31),ha=limb(el[0],el[1],f?a+e*s:a+e,29);return[h,el,ha]});
 out.low=Math.max(...out.legs.map(l=>l[2][1]))+8;out.hip=[hx,0];return out}
const line=(p,w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++)g.lineTo(p[i][0],p[i][1]);g.stroke()};
function pigskin(x,y,a,s){g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);const P=()=>{g.beginPath();g.moveTo(-19,0);g.quadraticCurveTo(0,-21,19,0);g.quadraticCurveTo(0,21,-19,0)};
 P();g.lineJoin='round';g.strokeStyle='#fff';g.lineWidth=5;g.stroke();g.fillStyle='#7b3f1d';g.fill();g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.moveTo(-6,-4);g.lineTo(6,-4);for(const q of[-4,0,4]){g.moveTo(q,-7);g.lineTo(q,-1)}g.stroke();g.restore()}
function figure(m){if(m.kit.ch)return bear(m);const K=m.kit,b=bones(m),f=m.front;m.b=b;g.save();
 g.translate(m.x,m.base-(m.air+(m.c.hop||0)+(m.lie?0:b.low))*S);g.scale(S*m.dir,S);if(m.c.roll)g.rotate(m.c.roll);g.lineCap=g.lineJoin='round';
 const chest=[b.hip,[b.nk[0],b.nk[1]+8]],arm=(i,rim)=>{const a=b.arms[i];if(rim)return line(a,20,BLK);line([a[1],a[2]],11,m.skin);line([a[0],a[1]],16,K.j);if(!K.ref)line([a[1],a[1]],15,K.j===RED?'#fff':BLK);g.fillStyle=K.ref?m.skin:BLK;g.beginPath();g.arc(a[2][0],a[2][1],7,0,7);g.fill()},
 leg=(i,rim)=>{const l=b.legs[i],an=l[2],fa=f?(i?-1.2:1.2):l[3]+PI/2,to=limb(an[0],an[1],fa,f?9:15);if(rim){line([l[0],l[1],an],24,BLK);return line([an,to],16,BLK)}
  line([l[1],an],13,K.ref?BLK:K.s);line([l[0],l[1]],20,K.p);line([an,to],11,K.hs===RED?'#fff':BLK)},
 trunk=rim=>{if(rim)return;line([b.hip,b.hip],f?38:27,K.p);
  g.fillStyle=K.j;const w=f?34:21,h=f?19:14,n=b.nk;g.beginPath();g.moveTo(b.hip[0]-h,b.hip[1]-6);g.lineTo(n[0]-w,n[1]+16);g.quadraticCurveTo(n[0]-w,n[1]-3,n[0]-w*.45,n[1]-3);g.lineTo(n[0]+w*.45,n[1]-3);g.quadraticCurveTo(n[0]+w,n[1]-3,n[0]+w,n[1]+16);g.lineTo(b.hip[0]+h,b.hip[1]-6);g.closePath();g.strokeStyle=BLK;g.lineWidth=5;g.stroke();g.fill();
  if(K.ref){g.save();g.clip();for(let x=-40;x<60;x+=12)line([[n[0]+x,n[1]-10],[b.hip[0]+x,b.hip[1]]],5,BLK);g.restore()}
  else{g.save();g.translate(mix(b.hip[0],n[0],.58),mix(b.hip[1],n[1],.58));g.rotate(m.c.lean);g.scale(m.dir,1);if(!f)g.translate(-7*m.dir,3);g.fillStyle=K.n;g.font='900 '+(f?29:20)+'px Archivo,Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(m.num,0,0);g.restore()}},
 head=rim=>{g.save();g.translate(b.nk[0]+(f?0:4),b.nk[1]-22);g.rotate(m.c.lean*.4+m.c.tilt);
  if(rim){g.fillStyle=BLK;g.beginPath();g.arc(0,0,28.5,0,7);g.fill();g.restore();return}
  g.fillStyle=m.skin;g.beginPath();g.arc(f?0:4,3,21,0,7);g.fill();
  if(K.ref){g.fillStyle=BLK;g.beginPath();g.arc(0,-3,24,PI,0);g.lineTo(f?24:36,1);g.lineTo(-24,1);g.closePath();g.fill()}
  else if(f){g.fillStyle=K.h;g.beginPath();g.arc(0,0,26,0,7);g.moveTo(17,-3);g.arc(0,2,17,-.3,PI+.3,false);g.closePath();g.fill('evenodd');g.fillStyle=K.hs;g.fillRect(-4,-26,8,12)}
  else{g.fillStyle=K.h;g.beginPath();g.arc(0,0,26,.62*PI,-.12*PI);g.lineTo(9,-6);g.lineTo(7,14);g.closePath();g.fill();line([[-22,-9],[-12,-20],[2,-23.500]],5,K.hs)}
  g.fillStyle=BLK;if(f){g.beginPath();g.arc(-7,-2,2.8,0,7);g.arc(7,-2,2.8,0,7);g.fill();line([[-6,8],[0,11],[6,8]],2.5,'#5b1a1a')}else{g.beginPath();g.arc(16,-1,2.8,0,7);g.fill();line([[13,11],[19,9]],2.5,'#5b1a1a')}
  if(!K.ref){if(f){line([[-20,7],[0,16],[20,7]],3,K.m);line([[0,16],[0,23]],3,K.m);line([[-16,16],[0,24],[16,16]],3,K.m)}else{line([[8,6],[30,5],[29,17],[8,18]],3,K.m);line([[24,5],[24,17]],3,K.m)}}
  g.restore()};
 for(const r of[1,0]){leg(1,r);if(!f||r)arm(1,r);leg(0,r);trunk(r);head(r);if(f&&!r)arm(1,r);if(!r&&m.ball){const h=b.arms[0][2];pigskin(h[0]+(m.high?0:3),h[1]-3,m.high?-.5:.35,1)}arm(0,r)}
 g.restore()}
/* ---------- Bear #47, from the family's own drawing: cut into parts and hung on the same skeleton ---------- */
const load=u=>{const i=new Image();i.src=u;return i},IMG={bear:load('byu/bear.webp'),g99:load('byu/g99.webp'),g44:load('byu/g44.webp'),g24:load('byu/g24.webp'),b4:load('byu/b4.webp'),b1:load('byu/b1.webp'),u4:load('byu/u4.webp'),j0:load('byu/j0.webp'),s11:load('byu/s11.webp'),i16:load('byu/i16.webp'),t57:load('byu/t57.webp'),a13:load('byu/a13.webp'),t19:load('byu/t19.webp'),cougar:load('byu/cougar.webp'),shaka:load('byu/shaka.webp'),byu:load('byu/byu.webp'),bearp:load('byu/bear-photo.webp'),coachp:load('byu/coach-photo.webp'),martinp:load('byu/martin-photo.webp'),glaskerp:load('byu/glasker-photo.webp')};
/* every drawn player: K size, s/f/h/fh where the side, front and head pieces sit, far = far-side joints, p = pieces */
const CH={"g99":{"K":0.44,"s":[-47.7,1.24],"f":[-40.5,1.225],"h":[-18.0,1.075],"fh":[-13.5,1.075],"far":[183,190,182,262,181,324,178,446],"fa":-0.05,"p":{"Fbody":[0,0,266,299,77.5,131.5],"body":[270,0,192,291,106.0,126.5],"FrS":[466,0,124,206,60.5,436.5],"FlS":[594,0,124,206,204.0,436.5],"nlS":[722,0,142,201,109.5,440.5],"flS":[0,303,142,201,128.0,440.5],"nlT":[146,303,131,198,108.0,304.5],"flT":[281,303,131,198,126.5,304.5],"FrT":[416,303,131,187,76.5,306.0],"FlT":[551,303,131,187,183.0,306.0],"Fhead":[686,303,155,175,120.5,12.5],"headL":[0,508,168,169,119.5,12.5],"head":[172,508,168,169,119.5,12.5],"naF":[344,508,79,162,131.5,243.0],"naFL":[427,508,79,162,131.5,243.0],"faF":[510,508,79,162,148.0,243.0],"FrF":[593,508,91,157,10.0,249.0],"FlF":[688,508,91,157,280.0,249.0],"naU":[783,508,79,133,134.0,179.5],"faU":[866,508,79,133,150.5,179.5],"FrU":[0,681,81,130,30.0,187.5],"FlU":[85,681,81,130,267.5,187.5],"padL":[170,681,113,103,121.5,135.5],"pad":[287,681,113,103,121.5,135.5],"Frp":[404,681,110,101,41.0,136.5],"Flp":[518,681,110,101,234.5,136.5]},"e":1.3},"g44":{"K":0.42,"s":[-16.6,1.07],"f":[-11.7,1.065],"h":[-4,1],"fh":[0,1],"far":[183,190,182,262,181,324,178,446],"fa":-0.05,"p":{"Fbody":[0,0,231,299,91.0,131.5],"body":[235,0,157,291,116.5,126.5],"FrS":[396,0,108,206,76.5,436.5],"FlS":[508,0,108,206,200.5,436.5],"nlS":[620,0,123,201,119.0,440.5],"flS":[747,0,123,201,135.0,440.5],"nlT":[874,0,114,198,117.5,304.5],"flT":[0,303,114,198,133.5,304.5],"FrT":[118,303,114,187,90.0,306.0],"FlT":[236,303,114,187,182.5,306.0],"Fhead":[354,303,144,175,125.0,12.5],"headL":[502,303,156,169,124.0,12.5],"head":[662,303,156,169,124.0,12.5],"naF":[822,303,68,162,138.0,243.0],"naFL":[894,303,68,162,138.0,243.0],"faF":[0,505,68,162,152.0,243.0],"FrF":[72,505,80,157,32.5,249.0],"FlF":[156,505,80,157,266.0,249.0],"naU":[240,505,68,133,140.5,179.5],"faU":[312,505,68,133,154.0,179.5],"FrU":[384,505,71,130,49.5,187.5],"FlU":[459,505,71,130,256.0,187.5],"padL":[534,505,98,103,129.0,135.5],"pad":[636,505,98,103,129.0,135.5],"Frp":[738,505,96,101,59.0,136.5],"Flp":[838,505,96,101,227.5,136.5]},"e":1.3},"g24":{"K":0.4,"s":[14.6,0.88],"f":[26.1,0.855],"h":[6.5,0.925],"fh":[13.5,0.925],"far":[183,190,182,262,181,324,178,446],"fa":-0.05,"p":{"Fbody":[0,0,186,299,108.5,131.5],"body":[190,0,129,291,124.0,126.5],"FrS":[323,0,87,206,96.5,436.5],"FlS":[414,0,87,206,196.5,436.5],"nlS":[505,0,101,201,126.0,440.5],"flS":[610,0,101,201,139.5,440.5],"nlT":[715,0,94,198,125.0,304.5],"flT":[813,0,94,198,138.0,304.5],"FrT":[0,303,92,187,107.5,306.0],"FlT":[96,303,92,187,182.0,306.0],"Fhead":[192,303,134,175,129.0,12.5],"headL":[330,303,145,169,124.5,12.5],"head":[479,303,145,169,124.5,12.5],"naF":[628,303,56,162,142.0,243.0],"naFL":[688,303,56,162,142.0,243.0],"faF":[748,303,56,162,153.5,243.0],"FrF":[808,303,65,157,61.5,249.0],"FlF":[877,303,65,157,248.5,249.0],"naU":[0,494,57,133,143.5,179.5],"faU":[61,494,56,133,155.0,179.5],"FrU":[121,494,57,130,75.0,187.5],"FlU":[182,494,57,130,241.0,187.5],"padL":[243,494,81,103,134.5,135.5],"pad":[328,494,81,103,134.5,135.5],"Frp":[413,494,77,101,83.0,136.5],"Flp":[494,494,77,101,218.0,136.5]},"e":1.3},"b4":{"K":0.415,"s":[-9.0,1.05],"f":[-9.0,1.05],"h":[0,1],"fh":[0,1],"far":[216,190,218,268,196,324,194,450],"fa":0.16,"p":{"Fbody":[0,0,229,319,92.0,131.5],"body":[233,0,155,291,121.5,126.5],"FrS":[392,0,107,206,77.5,436.5],"FlS":[503,0,107,206,200.5,436.5],"nlS":[614,0,121,201,124.0,441.5],"nlT":[739,0,112,198,122.5,305.5],"flT":[855,0,86,192,165.5,310.5],"flS":[0,323,98,192,161.5,446.5],"FrT":[102,323,112,187,91.0,306.0],"FlT":[218,323,112,187,182.5,306.0],"Fhead":[334,323,144,175,125.0,12.5],"headL":[482,323,156,169,128.0,12.5],"head":[642,323,156,169,128.0,12.5],"naF":[802,323,66,162,143.0,243.0],"naFL":[872,323,66,162,143.0,243.0],"FrF":[0,519,79,157,34.5,249.0],"FlF":[83,519,79,157,264.5,249.0],"faF":[166,519,53,138,205.0,254.0],"naU":[223,519,67,133,145.0,179.5],"faU":[294,519,46,133,201.5,180.5],"FrU":[344,519,70,130,51.0,187.5],"FlU":[418,519,70,130,255.0,187.5],"padL":[492,519,96,103,134.0,135.5],"pad":[592,519,96,103,134.0,135.5],"Frp":[692,519,95,101,60.5,136.5],"Flp":[791,519,95,101,226.5,136.5]},"e":1.3},"b1":{"K":0.4,"s":[18.0,0.9],"f":[18.0,0.9],"h":[10.8,0.94],"fh":[10.8,0.94],"far":[216,190,218,268,196,324,194,450],"fa":0.16,"p":{"Fbody":[0,0,196,319,104.5,131.5],"body":[200,0,133,291,130.0,126.5],"FrS":[337,0,91,206,92.5,436.5],"FlS":[432,0,91,206,197.5,436.5],"nlS":[527,0,103,201,132.0,441.5],"nlT":[634,0,96,198,131.0,305.5],"flT":[734,0,74,192,167.5,310.5],"flS":[812,0,84,192,164.0,446.5],"FrT":[900,0,96,187,104.0,306.0],"FlT":[0,323,96,187,182.0,306.0],"Fhead":[100,323,136,175,128.0,12.5],"headL":[240,323,147,169,131.0,12.5],"head":[391,323,147,169,131.0,12.5],"naF":[542,323,57,162,148.0,243.0],"naFL":[603,323,57,162,148.0,243.0],"FrF":[664,323,69,157,55.0,249.0],"FlF":[737,323,69,157,252.0,249.0],"faF":[810,323,46,138,201.0,254.0],"naU":[860,323,57,133,150.0,179.5],"faU":[921,323,39,133,198.5,180.5],"FrU":[0,514,60,130,69.5,187.5],"FlU":[64,514,60,130,244.0,187.5],"padL":[128,514,83,103,140.5,135.5],"pad":[215,514,83,103,140.5,135.5],"Frp":[302,514,81,101,77.5,136.5],"Flp":[387,514,81,101,220.0,136.5]},"e":1.3},"u4":{"K":0.42,"s":[-16.6,1.07],"f":[-11.7,1.065],"h":[-4.0,1.0],"fh":[0.0,1.0],"far":[183,190,182,262,181,324,178,446],"fa":-0.05,"p":{"Fbody":[0,0,231,299,91.0,131.5],"body":[235,0,157,291,116.5,126.5],"FrS":[396,0,108,206,76.5,436.5],"FlS":[508,0,108,206,200.5,436.5],"nlS":[620,0,123,201,119.0,440.5],"flS":[747,0,123,201,135.0,440.5],"nlT":[874,0,114,198,117.5,304.5],"flT":[0,303,114,198,133.5,304.5],"FrT":[118,303,114,187,90.0,306.0],"FlT":[236,303,114,187,182.5,306.0],"Fhead":[354,303,144,175,125.0,12.5],"headL":[502,303,156,169,124.0,12.5],"head":[662,303,156,169,124.0,12.5],"naF":[822,303,68,162,138.0,243.0],"naFL":[894,303,68,162,138.0,243.0],"faF":[0,505,68,162,152.0,243.0],"FrF":[72,505,80,157,32.5,249.0],"FlF":[156,505,80,157,266.0,249.0],"naU":[240,505,68,133,140.5,179.5],"faU":[312,505,68,133,154.0,179.5],"FrU":[384,505,71,130,49.5,187.5],"FlU":[459,505,71,130,256.0,187.5],"padL":[534,505,98,103,129.0,135.5],"pad":[636,505,98,103,129.0,135.5],"Frp":[738,505,96,101,59.0,136.5],"Flp":[838,505,96,101,227.5,136.5]},"e":1.3},"j0":{"K":0.39,"s":[17.6,0.88],"f":[26.1,0.855],"h":[9.5,0.925],"fh":[13.5,0.925],"far":[183,190,182,262,181,324,178,446],"fa":-0.05,"p":{"Fbody":[0,0,186,299,108.5,131.5],"body":[190,0,129,291,127.0,126.5],"FrS":[323,0,87,206,96.5,436.5],"FlS":[414,0,87,206,196.5,436.5],"nlS":[505,0,101,201,129.0,440.5],"flS":[610,0,101,201,142.5,440.5],"nlT":[715,0,94,198,128.0,304.5],"flT":[813,0,94,198,141.0,304.5],"FrT":[0,303,92,187,107.5,306.0],"FlT":[96,303,92,187,182.0,306.0],"Fhead":[192,303,134,175,129.0,12.5],"headL":[330,303,145,169,127.5,12.5],"head":[479,303,145,169,127.5,12.5],"naF":[628,303,56,162,145.0,243.0],"naFL":[688,303,56,162,145.0,243.0],"faF":[748,303,56,162,156.5,243.0],"FrF":[808,303,65,157,61.5,249.0],"FlF":[877,303,65,157,248.5,249.0],"naU":[0,494,57,133,146.5,179.5],"faU":[61,494,56,133,158.0,179.5],"FrU":[121,494,57,130,75.0,187.5],"FlU":[182,494,57,130,241.0,187.5],"padL":[243,494,81,103,137.5,135.5],"pad":[328,494,81,103,137.5,135.5],"Frp":[413,494,77,101,83.0,136.5],"Flp":[494,494,77,101,218.0,136.5]},"e":1.3},"s11":{"K":0.41,"s":[6.8,0.94],"f":[10.8,0.94],"h":[3.2,0.96],"fh":[7.2,0.96],"far":[183,190,182,262,181,324,178,446],"fa":-0.05,"p":{"Fbody":[0,0,204,299,101.5,131.5],"body":[208,0,138,291,123.5,126.5],"FrS":[350,0,95,206,88.5,436.5],"FlS":[449,0,95,206,198.5,436.5],"nlS":[548,0,108,201,126.0,440.5],"flS":[660,0,108,201,140.0,440.5],"nlT":[772,0,100,198,124.5,304.5],"flT":[876,0,100,198,138.5,304.5],"FrT":[0,303,100,187,100.5,306.0],"FlT":[104,303,100,187,182.5,306.0],"Fhead":[208,303,139,175,127.0,12.5],"headL":[351,303,150,169,126.0,12.5],"head":[505,303,150,169,126.0,12.5],"naF":[659,303,59,162,143.0,243.0],"naFL":[722,303,59,162,143.0,243.0],"faF":[785,303,60,162,155.0,243.0],"FrF":[849,303,72,157,49.5,249.0],"FlF":[0,494,72,157,255.5,249.0],"naU":[76,494,60,133,144.5,179.5],"faU":[140,494,60,133,157.0,179.5],"FrU":[204,494,63,130,64.5,187.5],"FlU":[271,494,63,130,247.0,187.5],"padL":[338,494,86,103,135.0,135.5],"pad":[428,494,86,103,135.0,135.5],"Frp":[518,494,85,101,73.0,136.5],"Flp":[607,494,85,101,221.5,136.5]},"e":1.3},"i16":{"K":0.425,"s":[-4.0,1.0],"f":[-2.7,1.015],"h":[-1.3,0.985],"fh":[2.7,0.985],"far":[183,190,182,262,181,324,178,446],"fa":-0.05,"p":{"Fbody":[0,0,221,299,95.0,131.5],"body":[225,0,147,291,120.5,126.5],"FrS":[376,0,103,206,81.0,436.5],"FlS":[483,0,103,206,199.5,436.5],"nlS":[590,0,115,201,122.5,440.5],"flS":[709,0,115,201,137.5,440.5],"nlT":[828,0,106,198,121.5,304.5],"flT":[0,303,106,198,136.5,304.5],"FrT":[110,303,109,187,94.0,306.0],"FlT":[223,303,109,187,182.5,306.0],"Fhead":[336,303,142,175,125.5,12.5],"headL":[482,303,154,169,124.5,12.5],"head":[640,303,154,169,124.5,12.5],"naF":[798,303,64,162,140.5,243.0],"naFL":[866,303,64,162,140.5,243.0],"faF":[0,505,64,162,153.5,243.0],"FrF":[68,505,77,157,39.0,249.0],"FlF":[149,505,77,157,261.5,249.0],"naU":[230,505,64,133,142.5,179.5],"faU":[298,505,64,133,155.5,179.5],"FrU":[366,505,68,130,55.5,187.5],"FlU":[438,505,68,130,252.5,187.5],"padL":[510,505,92,103,132.5,135.5],"pad":[606,505,92,103,132.5,135.5],"Frp":[702,505,92,101,64.5,136.5],"Flp":[798,505,92,101,225.0,136.5]},"e":1.3},"t57":{"K":0.44,"s":[-47.2,1.24],"f":[-40.5,1.225],"h":[-17.5,1.075],"fh":[-13.5,1.075],"far":[183,190,182,262,181,324,178,446],"fa":-0.05,"p":{"Fbody":[0,0,266,299,77.5,131.5],"body":[270,0,183,291,107.0,126.5],"FrS":[457,0,124,206,60.5,436.5],"FlS":[585,0,124,206,204.0,436.5],"nlS":[713,0,142,201,110.0,440.5],"flS":[0,303,142,201,128.5,440.5],"nlT":[146,303,131,198,108.5,304.5],"flT":[281,303,131,198,127.0,304.5],"FrT":[416,303,131,187,76.5,306.0],"FlT":[551,303,131,187,183.0,306.0],"Fhead":[686,303,155,175,120.5,12.5],"headL":[0,508,168,169,120.0,12.5],"head":[172,508,168,169,120.0,12.5],"naF":[344,508,79,162,132.0,243.0],"naFL":[427,508,79,162,132.0,243.0],"faF":[510,508,79,162,148.5,243.0],"FrF":[593,508,91,157,10.0,249.0],"FlF":[688,508,91,157,280.0,249.0],"naU":[783,508,79,133,134.5,179.5],"faU":[866,508,79,133,151.0,179.5],"FrU":[0,681,81,130,30.0,187.5],"FlU":[85,681,81,130,267.5,187.5],"padL":[170,681,113,103,122.0,135.5],"pad":[287,681,113,103,122.0,135.5],"Frp":[404,681,110,101,41.0,136.5],"Flp":[518,681,110,101,234.5,136.5]},"e":1.3},"a13":{"K":0.425,"s":[-21.1,1.095],"f":[-18.0,1.1],"h":[-6.7,1.015],"fh":[-2.7,1.015],"far":[183,190,182,262,181,324,178,446],"fa":-0.05,"p":{"Fbody":[0,0,239,299,88.0,131.5],"body":[243,0,161,291,115.0,126.5],"FrS":[408,0,111,206,73.0,436.5],"FlS":[523,0,111,206,201.5,436.5],"nlS":[638,0,126,201,117.5,440.5],"flS":[768,0,126,201,134.0,440.5],"nlT":[0,303,116,198,116.0,304.5],"flT":[120,303,116,198,132.5,304.5],"FrT":[240,303,118,187,87.0,306.0],"FlT":[362,303,118,187,182.5,306.0],"Fhead":[484,303,147,175,124.0,12.5],"headL":[635,303,159,169,123.0,12.5],"head":[798,303,159,169,123.0,12.5],"naF":[0,505,69,162,137.5,243.0],"naFL":[73,505,69,162,137.5,243.0],"faF":[146,505,70,162,151.5,243.0],"FrF":[220,505,83,157,27.5,249.0],"FlF":[307,505,83,157,269.0,249.0],"naU":[394,505,70,133,139.5,179.5],"faU":[468,505,70,133,153.5,179.5],"FrU":[542,505,73,130,45.0,187.5],"FlU":[619,505,73,130,258.5,187.5],"padL":[696,505,101,103,128.0,135.5],"pad":[801,505,101,103,128.0,135.5],"Frp":[0,671,99,101,55.0,136.5],"Flp":[103,671,99,101,229.0,136.5]},"e":1.3},"t19":{"K":0.4,"s":[12.2,0.91],"f":[18.9,0.895],"h":[5.0,0.95],"fh":[9.0,0.95],"far":[183,190,182,262,181,324,178,446],"fa":-0.05,"p":{"Fbody":[0,0,195,299,105.0,131.5],"body":[199,0,134,291,125.5,126.5],"FrS":[337,0,90,206,93.0,436.5],"FlS":[431,0,90,206,197.5,436.5],"nlS":[525,0,105,201,127.5,440.5],"flS":[634,0,105,201,141.0,440.5],"nlT":[743,0,97,198,126.0,304.5],"flT":[844,0,97,198,140.0,304.5],"FrT":[0,303,96,187,104.0,306.0],"FlT":[100,303,96,187,182.0,306.0],"Fhead":[200,303,137,175,127.5,12.5],"headL":[341,303,149,169,126.5,12.5],"head":[494,303,149,169,126.5,12.5],"naF":[647,303,58,162,144.0,243.0],"naFL":[709,303,58,162,144.0,243.0],"faF":[771,303,58,162,155.5,243.0],"FrF":[833,303,68,157,56.0,249.0],"FlF":[905,303,68,157,251.5,249.0],"naU":[0,494,58,133,145.5,179.5],"faU":[62,494,58,133,157.5,179.5],"FrU":[124,494,60,130,70.0,187.5],"FlU":[188,494,60,130,244.0,187.5],"padL":[252,494,84,103,136.0,135.5],"pad":[340,494,84,103,136.0,135.5],"Frp":[428,494,81,101,78.5,136.5],"Flp":[513,494,81,101,219.5,136.5]},"e":1.3},"bear":{"K":0.41,"s":[0,1],"f":[0,1],"h":[0,1],"fh":[0,1],"far":[216,190,218,268,196,324,194,450],"fa":0.16,"e":1.4,"p":{"Fbody":[0,0,234,344,96.5,131.5],"body":[238,0,158,314,124.5,126.5],"FrS":[400,0,109,222,82.5,436.5],"FlS":[513,0,109,222,199.5,436.5],"nlS":[626,0,124,216,126.5,441.5],"nlT":[754,0,114,213,125.5,305.5],"flT":[872,0,88,207,166.5,310.5],"flS":[0,348,99,206,162.5,446.5],"FrT":[103,348,115,201,95.5,306.0],"FlT":[222,348,115,201,182.5,306.0],"Fhead":[341,348,155,188,125.0,12.5],"head":[500,348,168,182,128.0,12.5],"naF":[672,348,69,175,144.5,243.0],"naFL":[745,348,69,175,144.5,243.0],"FrF":[818,348,81,169,41.5,249.0],"FlF":[903,348,81,169,260.5,249.0],"faF":[0,558,54,149,204.0,254.0],"naU":[58,558,69,143,146.5,179.5],"faU":[131,558,46,143,200.5,180.5],"FrU":[181,558,71,140,57.5,187.5],"FlU":[256,558,71,140,251.5,187.5],"pad":[331,558,99,111,136.5,135.5],"Frp":[434,558,97,108,66.5,136.5],"Flp":[535,558,97,108,224.5,136.5]}}},rot=(x,y,a)=>[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)];
/* one part: its joint (in drawing units) lands at p, turned by a */
let AT=CH.bear,PIC=IMG.bear;
const part=(n,jx,jy,p,a)=>{const q=AT.p[n],t=n==='head'||n==='headL'?AT.h:n==='Fhead'?AT.fh:n[0]==='F'?AT.f:AT.s;g.save();g.translate(p[0],p[1]);g.rotate(a);g.drawImage(PIC,q[0],q[1],q[2],q[3],q[4]-(t[0]+t[1]*jx),q[5]-jy,q[2]/AT.e,q[3]/AT.e);g.restore()};
function bear(m){AT=CH[m.kit.ch];PIC=IMG[m.kit.ch];const K_=AT.K,Q=(m.front?AT.f:AT.s)[1],A=AT.far,c=m.c,f=m.front,L=c.lean,ox=180,oy=320,hx=c.sway/K_,up=(x,y)=>{const r=rot((x-ox)*Q,y-oy,L);return[hx+r[0],r[1]]};
 const legs=[0,1].map(i=>{const s=i?-1:1,h=f?[hx+47*s*Q,2]:[hx+(i?7:-7)*Q,4],a=c.legs[i][0],sh=f?a-c.legs[i][1]*s:a-c.legs[i][1],kn=limb(h[0],h[1],a,123);return{h,a,sh,kn,ft:limb(kn[0],kn[1],sh,150)}});
 const arms=[0,1].map(i=>{const s=i?-1:1,h=f?up(180+87*s,194):i?up(208,190):up(172,190),a=c.arms[i][0],fa=f?a+c.arms[i][1]*s:a+c.arms[i][1],el=limb(h[0],h[1],a,f?76:74);return{h,a,fa,el,ha:limb(el[0],el[1],fa,88)}});
 const low=Math.max(...legs.map(l=>l.ft[1]))*K_,u=p=>[p[0]*K_,p[1]*K_];m.b={arms:arms.map(a=>[u(a.h),u(a.el),u(a.ha)]),low};
 g.save();g.translate(m.x,m.base-(m.air+(c.hop||0)+(m.lie?0:low))*S);g.scale(S*K_*m.dir,S*K_);if(c.roll)g.rotate(c.roll);
 const hd=c.lean*.4+c.tilt;
 if(f){for(const i of[1,0]){const l=legs[i],n=i?'Fr':'Fl',kx=i?130:230,jx=i?133:227;part(n+'S',kx,443,l.kn,-l.sh);part(n+'T',jx,322,l.h,-l.a)}
  part('Fbody',ox,oy,[hx,0],L);
  for(const i of[1,0]){const a=arms[i],n=i?'Fr':'Fl',s=i?-1:1;part(n+'U',180+87*s,194,a.h,-(a.a-.15*s));part(n+'F',180+98*s,268,a.el,-(a.fa-.25*s));if(!i&&m.ball)held(a.ha);part(n+'p',180+87*s,194,a.h,L)}
  part('Fhead',180,134,up(180,134),hd)}
 else{let a=arms[1];part('faU',A[0],A[1],a.h,-a.a);part('faF',A[2],A[3],a.el,-(a.fa-AT.fa));
  let l=legs[1];part('flS',A[6],A[7],l.kn,-l.sh);part('flT',A[4],A[5],l.h,-l.a);l=legs[0];part('nlS',163,447,l.kn,-l.sh);part('nlT',166,324,l.h,-l.a);
  part('body',ox,oy,[hx,0],L);part(m.dir<0&&AT.p.headL?'headL':'head',184,132,up(184,132),hd);
  a=arms[0];part('naU',170,190,a.h,-a.a);if(m.ball)held(a.ha);part(m.dir<0?'naFL':'naF',169,264,a.el,-(a.fa+.05));part(m.dir<0&&AT.p.padL?'padL':'pad',170,176,up(170,176),L)}
 g.restore();function held(h){pigskin(h[0]+(m.high?0:8),h[1]-6,m.high?-.5:.35,2.1)}}
const hand=m=>{const b=m.b||bones(m),h=b.arms[0][2];return[m.x+h[0]*S*m.dir,m.base-(m.air+(m.c.hop||0)+b.low)*S+h[1]*S]};

function frame(t){raf=requestAnimationFrame(frame);if(t-last<30)return;const dt=Math.min(.06,(t-last)/1000);last=t;if(innerWidth!==W||innerHeight!==H)size();
 for(const f of[...steps])f(dt);g.clearRect(0,0,W,H);
 for(const p of props)if(p.z<1)p.draw(dt);
 for(const m of men){follow(m,dt)}for(const m of[...men].sort((a,b)=>a.z-b.z))figure(m);
 for(const p of props)if(p.z>=1)p.draw(dt);
 bits=bits.filter(b=>b.l>0);for(const b of bits){b.vy+=1000*S*dt;b.vx*=.98;b.x+=b.vx*dt;b.y+=b.vy*dt;b.a+=dt*5;b.l-=dt*.5;g.save();g.translate(b.x,b.y);g.rotate(b.a);g.globalAlpha=Math.min(1,b.l*3);g.fillStyle=b.c;g.fillRect(-b.r,-b.r/2,b.r*2,b.r);g.restore()}
 if(sign){sign.k+=dt;const e=Math.min(1,sign.k*4),o=sign.k>2.4?Math.max(0,1-(sign.k-2.4)*3):1;if(!o)sign=null;else{const z=Math.min(W*.075,H*.14);g.save();g.globalAlpha=o;g.translate(W/2,H*sign.y);g.rotate(-.05);g.scale(e*(1+.12*Math.sin(e*PI)),e);g.font='900 '+z+'px Archivo,Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';const fit=Math.min(1,W*.78/g.measureText(sign.t).width);g.scale(fit,fit);const w=g.measureText(sign.t).width/2+z*.6;
  for(const[c,q]of[['#fff',.12],[BLK,.05],[RED,0]]){g.fillStyle=c;const a=w+z*q,b=z*(.72+q);g.beginPath();g.moveTo(-a+z*.25,-b);g.lineTo(a+z*.1,-b);g.lineTo(a-z*.25,b);g.lineTo(-a-z*.1,b);g.closePath();g.fill()}
  g.fillStyle='#fff';g.fillText(sign.t,0,z*.05);g.restore()}}}
const reset=()=>{gen++;steps.clear();men=[];props=[];bits=[];sign=null;g.clearRect(0,0,W,H)};

/* ball in the air from a to b, h high; spins like a spiral or tumbles end over end */
async function fly(a,b,h,ms,tumble,onk){let x=a[0],y=a[1],r=0;const p={z:2,draw:()=>pigskin(x,y,r,S)};props.push(p);let px=x,py=y,n=0;
 await run(ms,(k,dt)=>{const to=typeof b==='function'?b():b;x=mix(a[0],to[0],k);y=mix(a[1],to[1],k)-Math.sin(k*PI)*h;n+=dt;r=tumble?n*13:Math.atan2(y-py,x-px)+Math.sin(n*30)*.06;px=x;py=y;onk&&onk(k)});props=props.filter(q=>q!==p)}

/* ---------- dance moves, all to one beat ---------- */
const s=Math.sin,MOVES=[
 q=>({sway:s(q)*11,lean:s(q)*.1,arms:[[.5+s(q)*.5,1.5],[-.5+s(q)*.5,1.5]],legs:[[.2-s(q)*.12,.1],[-.2-s(q)*.12,.1]],hop:Math.abs(s(q))*5}),
 q=>({sway:-s(q)*14,lean:s(q)*.05,arms:[[s(q)*.95+.12,0],[s(q)*.95-.12,0]],legs:[[.2+s(q)*.1,.1],[-.2+s(q)*.1,.1]],hop:0}),
 q=>({sway:0,lean:0,arms:[[2.5+s(q*2)*.2,.45],[-2.5-s(q*2)*.2,.45]],legs:[[.3,.35+s(q*2)*.25],[-.3,.35+s(q*2)*.25]],hop:Math.max(0,s(q*2))*13}),
 q=>({sway:s(q)*5,lean:-s(q)*.14,arms:[[s(q)>0?2.6:.6,s(q)>0?.1:1.7],[s(q)>0?-.6:-2.6,s(q)>0?1.7:.1]],legs:[[.24,s(q)>0?.1:.45],[-.24,s(q)>0?.45:.1]],hop:Math.abs(s(q))*4}),
 q=>({sway:s(q)*6,lean:0,arms:[[1.1,2+s(q*2)*.5],[-1.1,2+s(q*2)*.5]],legs:[[s(q)>0?1:.1,s(q)>0?1.3:0],[s(q)>0?-.1:-1,s(q)>0?0:1.3]],hop:Math.abs(s(q))*8})];
async function boogie(ms_,n){for(const m of ms_){m.front=1;m.dir=1;m.ball=false}const t0={q:0},list=MOVES.slice().sort(()=>Math.random()-.5);
 for(const mv of list.slice(0,n)){for(const m of ms_)m.pose=()=>({tilt:s(t0.q)*.12,roll:0,...mv(t0.q)});await run(2350,(k,dt)=>{t0.q+=dt*PI*2.1})}}

/* ---------- the plays ---------- */
const TEAM=n=>{const l=[LJ,WR,ULU,EVAN,SAT,ISA,KEANU,AKA,TIGER].sort(()=>Math.random()-.5).slice(0,n-1);l.splice(n>>1,0,BEAR);return l};
const out=()=>90*S,lane=()=>FL;
async function chase(m,d,to,spd){await Promise.all([go(m,to,spd,1),go(d,to-190*S,spd,0)])}
/* bumps and tumbles */
const bang=(x,y)=>{const p={z:4,k:0,draw:dt=>{p.k+=dt*3.2;const r=(40+p.k*95)*S;if(p.k>=1){props=props.filter(q=>q!==p);return}g.save();g.translate(x,y);g.globalAlpha=1-p.k*p.k;for(const[c,z]of[[BLK,1.12],['#ffd34d',1],['#fff',.6]]){g.fillStyle=c;g.beginPath();for(let i=0;i<20;i++){const a=i*PI/10,q=r*z*(i%2?.55:1);g[i?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q)}g.closePath();g.fill()}g.restore()}};props.push(p)};
const stars=(m,ms)=>{const p={z:4,t:0,draw:dt=>{p.t+=dt;if(p.t*1000>ms){props=props.filter(q=>q!==p);return}const hx=m.x+Math.sin(m.c.roll)*m.dir*95*S,hy=m.base-85*S;for(let i=0;i<4;i++){const a=p.t*4+i*PI/2;g.save();g.translate(hx+Math.cos(a)*42*S,hy+Math.sin(a)*13*S);g.fillStyle='#ffd34d';g.strokeStyle=BLK;g.lineWidth=2*S;g.beginPath();for(let j=0;j<10;j++){const b=j*PI/5-PI/2,q=(j%2?5:12)*S;g[j?'lineTo':'moveTo'](Math.cos(b)*q,Math.sin(b)*q)}g.closePath();g.stroke();g.fill();g.restore()}}};props.push(p)};
const puff=(m,n)=>{for(let i=0;i<n;i++){const p={z:4,t:-i*.55,draw:dt=>{p.t+=dt;if(p.t<0)return;const k=p.t/.9;if(k>=1){props=props.filter(q=>q!==p);return}const h=m.lie?[100,38]:[95,125];g.save();g.globalAlpha=(1-k)*.9;g.fillStyle='#fff';g.strokeStyle='#8d9bb0';g.lineWidth=2*S;g.beginPath();g.arc(m.x+m.dir*(h[0]+k*55)*S,m.base-(h[1]+k*22)*S,(7+k*13)*S,0,7);g.fill();g.stroke();g.restore()}};props.push(p)}};
const knock=(e,d)=>{const x0=e.x,w=-e.dir;e.snap=26;stand(e,{roll:-1.45,lean:-.15,tilt:.3,arms:[[2,.4],[1.6,.5]],legs:[[.9,.5],[.5,.7]]});e.lie=1;return run(780,k=>{e.x=x0+w*k*d*S;e.air=mix(112,24,k)+Math.sin(k*PI)*70})};
const scan=async(q,ms)=>{q.high=1;q.pose=()=>({lean:-.12,tilt:Math.sin(performance.now()/170)*.14,arms:[[-1.9,-.9],[1.1,.5]],legs:[[.32,.1],[-.32,.2]],roll:0,sway:Math.sin(performance.now()/210)*5});await wait(ms)};
const toss=(q)=>{q.snap=34;stand(q,{lean:.25,arms:[[1.9,.1],[-.5,.9]],legs:[[.5,.25],[-.5,.1]]});q.ball=false;const a=hand(q);q.high=0;return a};
const partyFront=m=>{m.front=1;m.dir=1;m.ball=0;m.snap=18;stand(m,{arms:[[2.7,.1],[-2.7,.1]],legs:[[.22,.05],[-.22,.05]]})};
/* a name tag over a player's head */
const tag=(m,n,t)=>{const p={z:5,k:0,draw:dt=>{p.k=Math.min(1,p.k+dt*4);const z=Math.min(21*S,W*.021);g.save();g.globalAlpha=p.k;g.translate(m.x,m.base-272*S-(1-p.k)*20);g.textAlign='center';g.textBaseline='middle';g.font='900 '+z+'px Archivo,Arial,sans-serif';const w=Math.max(g.measureText(n).width,z*4.5)/2+z*.6;g.fillStyle='#fff';g.fillRect(-w-3,-z*1.5,w*2+6,z*2.75);g.fillStyle=RED;g.fillRect(-w,-z*1.38,w*2,z*2.5);g.fillStyle='#fff';g.fillText(n,0,z*.35);g.font='800 '+z*.62+'px Archivo,Arial,sans-serif';g.fillStyle='#cfe0f8';g.fillText(t,0,-z*.72);g.restore()}};props.push(p);return p};
const flop=async m=>{m.snap=14;stand(m,{roll:1.5,arms:[[2.7,.1],[.3,.2]],legs:[[.1,.1],[-.12,.15]]});m.lie=1;await run(430,k=>{m.air=mix(112,30,k*k)});await run(160,k=>{m.air=30+Math.sin(k*PI)*9})};
const rise=async(m,w)=>{m.snap=12;const a=m.air;stand(m,{lean:.35,arms:[[.5,.3],[.3,.3]],legs:[[.3,.4],[-.2,.3]]});await run(480,k=>{m.air=mix(a,112,k)});m.lie=0;m.air=0};
/* a big logo springs up from the bottom, rocks side to side, and drops away */
async function pop(n,x,words,sw){const im=IMG[n],h=Math.min(H*.62,W*.6),w=h*im.width/im.height;let k=0,t=0;props.push({z:.5,draw:dt=>{t+=dt;g.save();g.translate(x,H+20+h*(1-k)*1.15);g.rotate(Math.sin(t*5)*sw);g.drawImage(im,-w/2,-h,w,h);g.restore()}});
 await run(520,q=>{k=1-Math.pow(1-q,3)+Math.sin(q*PI)*.08});shout(words,.2);confetti(x-w*.4,H-h*.8,26);confetti(x+w*.4,H-h*.8,26);await wait(3600);await run(420,q=>{k=1-q*q})}
/* starting lineup: the family's own pictures, shown just as they are. Rises, turns through its four views, faces front */
async function meet(n,x,top,name,ms){const im=IMG[n],h=Math.min(H*.7,W*.98),w=h*290/638;let k=0,v=0,q=0,t=0;
 props.push({z:.5,draw:dt=>{t+=dt;const y=H-H*.03+(1-k)*(h+H*.1),r=h*.5;g.save();g.translate(x,y-h*.5);g.globalAlpha=k;g.beginPath();g.arc(0,0,r*1.02,0,7);g.fillStyle='#fff';g.fill();g.beginPath();g.arc(0,0,r*.98,0,7);g.fillStyle=RED;g.fill();g.clip();g.rotate(t*.25);g.fillStyle=DEEP;for(let i=0;i<12;i++){g.beginPath();g.moveTo(0,0);g.arc(0,0,r,i*PI/6,i*PI/6+PI/12);g.fill()}g.restore();
  g.drawImage(im,v*290,0,290,638,x-w/2,y-h,w,h);
  if(q>0){const z=Math.min(h*.085,W*.045);g.save();g.globalAlpha=Math.min(1,q*2);g.translate(x,y-h*.1);g.font='900 '+z+'px Archivo,Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';const b=Math.max(g.measureText(name).width/2+z*.6,h*.3);
   g.fillStyle='#fff';g.fillRect(-b-4,-z*1.45,b*2+8,z*2.4);g.fillStyle=BLK;g.fillRect(-b,-z*1.33,b*2,z*2.16);g.fillStyle='#fff';g.fillText(name,0,z*.12);g.font='800 '+z*.5+'px Archivo,Arial,sans-serif';g.fillStyle='#b9d2f5';g.fillText(top,0,-z*.82);g.restore()}}});
 await run(650,e=>{k=1-Math.pow(1-e,3)});await wait(350);
 for(let i=1;i<=8;i++){v=i%4;await wait(i>6?330:240)}
 confetti(x-h*.3,H*.5,20);confetti(x+h*.3,H*.5,20);await run(300,e=>{q=e});await wait(ms);await run(420,e=>{k=1-e*e;q=1-e})}
const PLAY={
 async lineup(){const L=[['martinp','RUNNING BACK  #4','LJ MARTIN'],['glaskerp','WIDE RECEIVER  #1','LEGEND GLASKER'],['bearp','QUARTERBACK  #47','BEAR BACHMEIER'],['coachp','HEAD COACH','KALANI SITAKE']];
  if(W<H){for(const p of L)await meet(p[0],W*.5,p[1],p[2],1900);return}
  for(let i=0;i<4;i+=2){const a=meet(L[i][0],W*.27,L[i][1],L[i][2],3900);await wait(900);await Promise.all([a,meet(L[i+1][0],W*.73,L[i+1][1],L[i+1][2],3000)])}},
 async martin(){await meet('martinp',W*.5,'RUNNING BACK  #4','LJ MARTIN',3800)},
 async glasker(){await meet('glaskerp',W*.5,'WIDE RECEIVER  #1','LEGEND GLASKER',3800)},
 async bear(){await meet('bearp',W*.5,'QUARTERBACK  #47','BEAR BACHMEIER',3800)},
 async coach(){await meet('coachp',W*.5,'HEAD COACH','KALANI SITAKE',3800)},
 async run(){const d=pick([1,-1]),m=man(BEAR,{x:d>0?-out():W+out(),z:2}),e=man(DAWG(),{z:1});e.x=m.x-d*170*S;
  await Promise.all([go(m,d>0?W+out()*2:-out()*2,520,1),go(e,d>0?W+out()*.5:-out()*.5,470,0)])},
 async pass(){const q=man(BEAR,{x:-out(),z:1}),r=man(WR,{x:-out(),z:2}),e=man(G24,{x:-out()*2,z:1}),x=W*.2;
  await go(q,x+60*S,380,1);const back=go(q,x,170,1);q.dir=1;const rs=W*.6/S/2.6,route=go(r,W*.8,rs),cover=go(e,W*.8-250*S,rs*.93);await back;
  q.dir=1;q.high=1;stand(q,{lean:-.18,arms:[[-2.1,-.9],[1.3,.3]],legs:[[.35,.1],[-.35,.25]]});await wait(650);
  q.snap=34;stand(q,{lean:.25,arms:[[1.9,.1],[-.5,.9]],legs:[[.5,.25],[-.5,.1]]});await wait(110);q.ball=false;
  const a=hand(q);r.reach=1;const ms=1350,catchAt=()=>hand(r);
  const f=fly(a,catchAt,Math.min(H*.42,a[1]*.8),ms,false,k=>{if(k>.55&&r.reach===1){r.reach=2;const o=r.pose;r.pose=()=>({...o(),lean:-.05,tilt:-.35,arms:[[2.3,.4],[2.1,.4]]})}});
  await Promise.all([f,route]);r.ball=1;confetti(r.x,r.base-160*S,24);shout('CAUGHT IT!');
  stand(q,{arms:[[2.8,.1],[-2.8,-.1]],legs:[[.2,.05],[-.2,.05]]});await Promise.all([go(r,W+out(),500,1),cover.then(()=>{stand(e,{lean:.75,tilt:.3,arms:[[.8,.2],[.7,.2]],legs:[[.3,.4],[-.2,.3]]});return wait(1500)}).then(()=>go(e,-out(),360))]);
  await wait(500);await go(q,-out(),420)},
 async truck(){const m=man(LJ,{x:-out(),z:2}),e=man(G44,{x:W+out(),z:1}),hit=W*.5;
  await Promise.all([go(m,hit-75*S,470,1),go(e,hit+75*S,400)]);
  m.snap=30;stand(m,{lean:.75,tilt:-.35,arms:[[.5,1.7],[1.3,.5]],legs:[[.75,.7],[-.6,.35]]});await wait(110);bang(hit,FL-120*S);
  const x0=e.x;e.snap=26;stand(e,{roll:-1.45,lean:-.15,tilt:.3,arms:[[2,.4],[1.6,.5]],legs:[[.9,.5],[.5,.7]]});e.lie=1;shout('TRUCK STICK!',.25);
  const fly_=run(820,k=>{e.x=x0+k*260*S;e.air=mix(112,24,k)+Math.sin(k*PI)*95}),mv=wait(160).then(()=>go(m,W+out(),500,1));await fly_;
  for(let i=0;i<2;i++)await run(170,k=>{e.air=24+Math.sin(k*PI)*(12-i*7)});
  await mv;stars(e,1900);await wait(1900);await rise(e,-1);await go(e,W+out(),240)},
 async bigman(){const d=man(BEAR,{x:-out(),z:1}),e=man(G99,{x:-out()*3.4,z:2});
  await Promise.all([go(d,W*.86,470,1),go(e,W*.62,400)]);await Promise.all([go(d,W*.16,440,1),go(e,W*.34,300)]);
  d.dir=1;const lap=go(d,W*.8,420,1);await go(e,W*.44,170);
  e.snap=9;stand(e,{lean:.85,tilt:.35,arms:[[.65,.1],[.55,.1]],legs:[[.3,.35],[-.15,.25]]});puff(e,3);await lap;
  d.front=1;d.dir=1;d.ball=0;stand(d,{arms:[[1.3,1.9],[-1.3,1.9]],legs:[[.22,.05],[-.22,.05]]});await run(1500,(k)=>{e.air=Math.abs(Math.sin(k*PI*3))*5});
  await flop(e);shout('OUT OF GAS!',.25);puff(e,4);await boogie([d],2);await go(d,W+out(),480,1);await wait(300);await rise(e,1);await go(e,-out(),150)},
 async juke(){const m=man(LJ,{x:-out(),z:2}),D=[G24,G44,G99].map((k,i)=>man(k,{x:W+out()*(1+i*2.2),z:i%2?3:1})),at=[.32,.55,.77];
  const wall=D.map(async(e,i)=>{await go(e,W*at[i]+90*S,430-i*40)});await Promise.all([wall[0],go(m,W*.32-110*S,430,1)]);
  for(let i=0;i<3;i++){const e=D[i],a=m.x,b=W*at[i]+(i<2?70:120)*S,ex=e.x;e.snap=22;m.snap=26;
   stand(m,{lean:-.35,arms:[[.3,1.75],[-1.3,.4]],legs:[[.9,.5],[-.35,.6]]});await wait(190);
   const dive=(async()=>{stand(e,{roll:1.35,arms:[[2.6,.1],[2.4,.2]],legs:[[-.2,.3],[-.4,.5]]});e.lie=1;await run(520,k=>{e.x=ex-k*150*S;e.air=mix(112,24,k)+Math.sin(k*PI)*30})})();
   m.pose=()=>({...REST,lean:.1,arms:[[.3,1.75],[1.2,.6]],legs:[[.8,1.2],[-.7,.9]]});await run(430,k=>{m.x=mix(a,b,k);m.air=Math.sin(k*PI)*(i<2?55:90);m.c.sway=0});m.air=0;m.snap=20;
   if(i<2)await Promise.all([dive,go(m,W*at[i+1]-110*S,470,1),wall[i+1]]);else{shout('CAN’T TOUCH HIM!',.25);await Promise.all([dive,go(m,W+out(),520,1)])}}
  stars(D[2],1500);await wait(1500);await Promise.all(D.map(async(e,i)=>{await wait(i*180);await rise(e,1);await go(e,-out()*(1+i),300)}))},
 async sack(){const q=man(G24,{x:W+out(),z:1}),a=man(AKA,{x:-out(),z:2}),b=man(KEANU,{x:-out()*2.6,z:3}),x=W*.6;
  await go(q,x,400,1);const eyes=scan(q,1000),r1=go(a,x-85*S,520),r2=go(b,x-250*S,430);await eyes;await r1;a.snap=30;stand(a,{lean:.8,tilt:-.3,arms:[[1.5,.2],[1.3,.2]],legs:[[.7,.6],[-.6,.3]]});await wait(90);
  bang(x-20*S,FL-125*S);q.high=0;q.ball=false;const f=hand(q);fly(f,[x-190*S,FL-14*S],150*S,900,true).catch(()=>{});shout('SACKED!',.25);await knock(q,190);stars(q,3600);await r2;
  confetti(x-180*S,FL-190*S,30);await boogie([a,b],2);await Promise.all([go(a,-out(),470),go(b,-out()*1.5,400)]);await rise(q,1);await go(q,W+out(),260)},
 async pick6(){const q=man(G24,{x:W+out(),z:1}),r=man(G44,{x:W+out()*2.4,z:1}),m=man(EVAN,{x:-out(),z:2}),x=W*.8;
  await go(q,x,400,1);const s1=scan(q,900),rt=go(r,W*.2,470),cv=go(m,W*.3,330);await s1;const a=toss(q);let up=0;
  await Promise.all([fly(a,()=>hand(m),Math.min(H*.3,a[1]*.7),1250,false,k=>{if(k>.6&&!up){up=1;cv.then(()=>{m.snap=26;stand(m,{lean:-.08,tilt:-.35,arms:[[2.7,.2],[2.5,.2]],legs:[[.2,.5],[-.2,.6]]})})}if(k>.72)m.air=Math.sin((k-.72)/.28*PI/2)*85}),cv]);
  m.ball=1;confetti(m.x,FL-260*S,26);shout('PICKED OFF!',.25);await run(260,k=>{m.air=85*(1-k*k)});m.air=0;m.snap=20;rt.then(()=>{r.front=1;r.dir=1;stand(r,{arms:[[2.2,1.75],[-2.2,1.75]],legs:[[.16,.03],[-.16,.03]]})});
  const back=go(m,W+out(),540,1);while(m.x<x-150*S)await wait(40);q.snap=22;stand(q,{roll:1.35,arms:[[2.6,.1],[2.4,.2]],legs:[[-.2,.3],[-.4,.5]]});q.lie=1;const qx=q.x;await run(480,k=>{q.x=qx-k*110*S;q.air=mix(112,24,k)+Math.sin(k*PI)*26});await back;
  shout('PICK SIX!',.25);confetti(W*.85,H*.6,40);await rt;await wait(1300);await rise(q,1);await Promise.all([go(q,W+out(),300),go(r,-out(),330)])},
 async boom(){const r=man(G44,{x:W+out(),z:1}),u=man(ULU,{x:-out(),z:3}),i=man(ISA,{x:-out()*2.2,z:2}),s11=man(SAT,{x:-out()*3.6,z:4}),x=W*.52;
  const ii=go(i,x-230*S,430);await Promise.all([go(r,x+70*S,430,1),go(u,x-75*S,520)]);u.snap=32;stand(u,{lean:.85,tilt:-.3,arms:[[1.4,.3],[1.2,.3]],legs:[[.8,.6],[-.65,.3]]});await wait(90);bang(x,FL-120*S);shout('BOOM!',.25);r.ball=false;const bx=x-20*S,by=FL-14*S;
  const k=knock(r,240);await Promise.all([k,fly([x,FL-150*S],[bx,by],230*S,1150,true)]);stars(r,3800);let loose=true;props.push({z:3.5,draw:()=>loose&&pigskin(bx,by,.1,S)});await ii;
  partyFront(u);partyFront(i);await go(s11,bx-34*S,470);s11.snap=24;stand(s11,{lean:1.05,tilt:.2,arms:[[.55,.2],[.4,.2]],legs:[[.75,1.1],[-.45,.7]]});await wait(230);loose=false;s11.ball=1;shout('COUGAR BALL!',.25);
  await go(s11,W+out(),560,1);confetti(W*.9,H*.6,30);await boogie([u,i],2);await Promise.all([go(u,-out(),470),go(i,-out()*1.6,470)]);await rise(r,1);await go(r,W+out(),240)},
 async brothers(){const q=man(BEAR,{x:-out(),z:1}),r=man(TIGER,{x:-out()*1.6,z:2}),x=W*.2;await go(q,x,400,1);q.dir=1;const rt=go(r,W*.76,W*.62/S/2.5);await scan(q,850);const a=toss(q);let up=0;
  await Promise.all([rt,fly(a,()=>hand(r),Math.min(H*.42,a[1]*.8),1500,false,k=>{if(k>.6&&!up){up=1;const o=r.pose;r.pose=()=>({...o(),lean:-.05,tilt:-.35,arms:[[2.3,.4],[2.1,.4]]})}})]);r.ball=1;stand(r,{lean:.1,arms:[[.3,1.75],[-.2,.6]],legs:[[.3,.2],[-.3,.2]]});
  confetti(r.x,FL-200*S,36);shout('BACHMEIER TO BACHMEIER!',.25);await go(q,r.x-190*S,520);await boogie([q,r],4);await Promise.all([go(q,W+out(),500),go(r,W+out()*1.6,500)])},
 async defense(){const L=[[AKA,'TAUSILI AKANA','DEFENSIVE END #13'],[KEANU,'KEANU TANUVASA','DEFENSIVE TACKLE #57'],[ULU,'CADE ULUAVE','LINEBACKER #4'],[ISA,'ISAIAH GLASKER','LINEBACKER #16'],[SAT,'FALETAU SATUALA','SAFETY #11'],[EVAN,'EVAN JOHNSON','CORNERBACK #0']],per=W<700?2:6;
  for(let j=0;j<6;j+=per){const G=L.slice(j,j+per),n=G.length,tags=[],l=G.map((p,i)=>man(p[0],{x:-out()-(n-1-i)*30*S,z:i}));
   for(let i=n-1;i>=0;i--){const m=l[i],to=W*(i+.5)/n;await go(m,to,W>900?900:520);m.front=1;m.dir=1;m.snap=18;stand(m,i%2?{arms:[[1.15,-1.7],[-1.15,-1.7]],legs:[[.25,.05],[-.25,.05]]}:{arms:[[2.5,.6],[-.9,1.5]],legs:[[.24,.05],[-.24,.05]]});tags.push(tag(m,G[i][1],G[i][2]));await wait(260)}
   shout('COUGAR DEFENSE!',.25);confetti(W*.25,H*.5,24);confetti(W*.75,H*.5,24);await wait(2600);props=props.filter(p=>!tags.includes(p));await boogie(l,1);await Promise.all(l.map((m,i)=>go(m,W+out()*(1+i*.3),620)));men=[]}},
 async squad(){const T=[BEAR,LJ,WR,TIGER,AKA,KEANU,ULU,ISA,SAT,EVAN],l=T.map((k,i)=>man(k,{x:-out()-i*125*S,z:i%3}));shout('HERE COME THE COUGARS!',.25);confetti(W*.2,H*.6,30);confetti(W*.8,H*.6,30);
  await Promise.all(l.map((m,i)=>go(m,W+out()+(T.length-i)*20*S,470)))},
 async kick(){const gx=W-Math.min(W*.16,170*S*1.4),ph=Math.min(H*.72,540*S),half=Math.min(75*S,W*.1);let up=0;
  const post=(z,dr)=>props.push({z,draw:dr}),pole=(a,b,w)=>{line([a,b],w+7*S,'#fff');line([a,b],w,RED)};
  post(0,()=>{const o=(1-up)*(ph+30),y=FL+o,bar=y-ph*.45;g.lineCap='round';pole([gx,y],[gx,bar],15*S);pole([gx-half,bar],[gx+half,bar],11*S);pole([gx-half,bar],[gx-half,y-ph],11*S);pole([gx+half,bar],[gx+half,y-ph],11*S);g.fillStyle=BLK;for(const q of[-1,1]){g.beginPath();g.moveTo(gx+q*half,y-ph);g.lineTo(gx+q*half+26*S,y-ph+8*S);g.lineTo(gx+q*half,y-ph+16*S);g.fill()}});
  const bx=W*.36,h=man(WR,{x:-out(),z:1}),k=man(TIGER,{x:-out()*2.4,z:2});
  await Promise.all([run(900,q=>{up=1-(1-q)*(1-q)}),go(h,bx+118*S,420,1),go(k,bx-150*S,420,0)]);
  h.dir=-1;stand(h,{lean:.55,tilt:-.1,arms:[[.75,.25],[.4,.3]],legs:[[1.45,1.5],[-.1,1.45]]});stand(k,{lean:.12,arms:[[.2,.2],[-.2,.2]],legs:[[.15,.1],[-.2,.1]]});
  await wait(350);h.ball=false;let on=true;const by=FL-19*S;props.push({z:1.5,draw:()=>on&&pigskin(bx+8*S,by,-PI/2+.12,S)});await wait(700);
  await go(k,bx-58*S,330,0);k.snap=16;stand(k,{lean:.05,arms:[[1.2,.2],[-1.2,.3]],legs:[[-1,1.1],[.15,.1]]});await wait(190);
  k.snap=38;stand(k,{lean:-.3,arms:[[-.9,.2],[1.4,.2]],legs:[[1.75,.05],[-.1,.1]]});await wait(90);on=false;
  await fly([bx+8*S,by],[gx,FL-ph*.76],H*.26,1500,true);
  fly([gx,FL-ph*.76],[W+out(),FL-ph*.5],0,500,true).catch(()=>{});shout('IT’S GOOD!');confetti(gx,FL-ph*.8,50);
  const J=m=>m.pose=()=>({...REST,arms:[[2.7,.15],[-2.7,.15]],legs:[[.25,.2],[-.25,.2]]});for(const m of[h,k]){m.front=1;m.dir=1;m.snap=20;J(m)}
  const ref=man(REF,{x:gx-half*.2,z:3,front:1,air:0});ref.x=W+out();ref.front=0;await go(ref,gx-half*1.5,430);ref.dir=1;ref.front=1;stand(ref,{arms:[[PI-.12,0],[-PI+.12,0]],legs:[[.14,0],[-.14,0]]});
  await run(1500,q=>{h.air=k.air=Math.abs(s(q*PI*4))*34});h.air=k.air=0;
  await Promise.all([go(h,-out(),460),go(k,-out()*1.6,460),go(ref,W+out(),430),run(1100,q=>{up=1-q*q})])},
 async hurdle(){const m=man(BEAR,{x:-out(),z:2}),e=man(G24,{x:W+out(),z:1}),mid=W*.5;
  await Promise.all([go(m,mid-130*S,500,1),go(e,mid+150*S,400)]);
  e.snap=12;stand(e,{lean:1.35,tilt:-.8,arms:[[1.5,.1],[1.7,.1]],legs:[[-1.25,.1],[-1.4,.1]]});m.snap=16;stand(m,{lean:.3,arms:[[.3,1.7],[-1.2,.6]],legs:[[1.5,.35],[-.9,1.2]]});m.ball=1;const a=m.x,b=e.x;
  await run(850,k=>{m.x=mix(a,mid+190*S,k);m.air=s(k*PI)*150;e.x=mix(b,mid-20*S,k)});m.air=0;m.snap=20;shout('WHAT A HURDLE!');
  await Promise.all([go(m,W+out(),540,1),wait(900)]);stand(e,{lean:.1,tilt:.25,arms:[[1.2,2],[1,2]]});await wait(900);await go(e,-out(),340)},
 async touchdown(){const m=man(BEAR,{x:-out(),z:2}),e=man(G44,{x:-out()*3,z:1});await Promise.all([go(m,W*.55,520,1),go(e,W*.3,400)]);
  stand(e,{lean:.75,tilt:.3,arms:[[.8,.2],[.7,.2]],legs:[[.3,.4],[-.2,.3]]});
  m.high=1;m.snap=16;stand(m,{lean:-.25,arms:[[2.9,.1],[-.6,.4]],legs:[[.4,.2],[-.4,.2]]});await wait(420);m.snap=36;stand(m,{lean:.5,arms:[[.7,.1],[-1.2,.3]],legs:[[.5,.4],[-.4,.2]]});await wait(100);m.ball=false;
  const a=hand(m),gx=m.x+70*S;await fly(a,[gx,FL-14*S],0,130,true);shout('TOUCHDOWN!');confetti(m.x,m.base-190*S,60);const f=fly([gx,FL-14*S],[gx+260*S,FL-14*S],330*S,1100,true);
  await Promise.all([f,boogie([m],3)]);m.high=0;await Promise.all([go(m,W+out(),460),go(e,-out(),360)])},
 async dance(){const n=W<700?3:5,l=[],T=TEAM(n),gap=Math.min(190*S,W/(n+.4));for(let i=0;i<n;i++)l.push(man(T[i],{x:-out()-i*gap*.8,num:NUM[i],skin:SKIN[i%4],z:i}));
  await Promise.all(l.map((m,i)=>go(m,W/2+((n-1)/2-i)*gap,460)));await boogie(l,4);shout('GO COUGS!');confetti(W*.3,FL-200*S,30);confetti(W*.7,FL-200*S,30);
  for(const m of l)stand(m,{arms:[[2.7,.1],[-2.7,.1]],legs:[[.22,.05],[-.22,.05]]});await wait(1700);await Promise.all(l.map(m=>go(m,W+out()+(m.x-W/2)+W/2,500)))},
 async shaka(){const m=man(BEAR,{x:-out(),z:2});await go(m,W*.3,460);m.front=1;stand(m,{arms:[[2.5,.5],[-.35,.5]],legs:[[.22,.05],[-.22,.05]]});await pop('shaka',W*.62,'GO COUGS!',.17);await go(m,W+out(),500)},
 async cougar(){await pop('cougar',W*.5,'RISE AND SHOUT!',.07)},
 async win(){const n=W<700?3:7,l=[],T=TEAM(n),gap=Math.min(190*S,W/(n+.4));for(let i=0;i<n;i++)l.push(man(T[i],{x:-out()-i*gap*.8,num:NUM[i],skin:SKIN[i%4],z:i}));
  await Promise.all(l.map((m,i)=>go(m,W/2+((n-1)/2-i)*gap,500)));for(let r=0;r<3;r++){shout(['COUGARS WIN!','GO COUGS!','COUGARS WIN!'][r]);for(const x of[.15,.5,.85])confetti(W*x,H*.5,34);await boogie(l,2)}
  await Promise.all(l.map(m=>go(m,W*2+out(),500)))},
 async solo(){const d=pick([1,-1]),m=man(BEAR,{x:d>0?-out():W+out()});await go(m,W*R(.3,.7),460,1);await boogie([m],4);confetti(m.x,m.base-180*S,24);await go(m,d>0?W+out():-out(),500)}
};
const NAMES={lineup:'Starting lineup',defense:'Meet the defense',squad:'Team run-out',sack:'Sack',pick6:'Pick six',boom:'Big hit',brothers:'Bachmeier to Bachmeier',truck:'Truck stick',juke:'LJ jukes them all',bigman:'Big man chase',bear:'Bear Bachmeier',martin:'LJ Martin',glasker:'Legend Glasker',coach:'Coach Sitake',run:'Bear runs it',pass:'Deep ball',kick:'Field goal',hurdle:'Hurdle a tackler',touchdown:'Touchdown and spike',dance:'Team dance',solo:'Bear dances',shaka:'Shaka',cougar:'Cougar',win:'We won!'};

/* ---------- when they come out ---------- */
const off=()=>!!(B.S.byu&&B.S.byu.off)&&!hash,busy=()=>!!(window.Diner&&Diner.on())||(B.S.ranchTest||0)>Date.now()||!!$('nyshow'),typing=()=>{const q=$('scrim');return !!(q&&q.classList.contains('open'))};
let on=false,bag=[],next=Date.now()+(hash?1500:R(20,45)*1000),want=hash&&PLAY[hash[1]]?hash[1]:null,seen=null;
const ready=()=>Object.values(IMG).every(i=>i.complete&&i.naturalWidth);
async function perform(j){on=true;cv.hidden=false;size();reset();root.classList.add('gd-play');last=performance.now();raf=requestAnimationFrame(frame);
 try{await PLAY[j]();while(bits.length||sign)await wait(200)}catch(e){if(e!==STOP)console.warn('flag on the play',e)}
 cancelAnimationFrame(raf);reset();cv.hidden=true;root.classList.remove('gd-play');on=false;next=Date.now()+(hash?R(1,2):R(90,210))*1000}
const stamp=()=>(B.S.byuPlay||{}).t||0;
/* kickoff countdown shares the header spot with New Year's until midnight; the last three hours belong to New Year's */
const cd=document.createElement('div');cd.className='gd-cd';const slot=document.querySelector('.ny-wx');if(slot)slot.prepend(cd);
const p2=n=>String(n).padStart(2,'0');
function dress(){const now=Date.now(),nc=document.querySelector('.ny-cd'),ny=new Date(2027,0,1).getTime(),o=off(),mine=!o&&(now>=ny+36e5||(now<ny-3*36e5&&Math.floor(now/15000)%2===0));
 cd.hidden=!mine;if(nc)nc.classList.toggle('gd-hide',mine);
 const q=Math.max(0,Math.ceil((KICK-now)/1000)),u=(n,l)=>'<span><b>'+n+'</b>'+l+'</span>',h=now<KICK?'BYU vs Georgia kickoff<div>'+u(p2(Math.floor(q/3600)),'hrs')+u(p2(Math.floor(q/60)%60),'min')+u(p2(q%60),'sec')+'</div>':now<KICK+4*36e5?'Peach Bowl on ABC<div><b>Game on!</b></div>':'BYU football<div><b>Go Cougs!</b></div>';
 if(cd.dataset.h!==h){cd.dataset.h=h;cd.innerHTML=h}
 const t=document.querySelector('#tk span'),own=B.S.ticker.toUpperCase(),tail=own.replace(/^[★\s]+/,''),mix_=(now<KICK?'GO COUGS! ★ BYU VS GEORGIA ★ PEACH BOWL ★ '+(now<ny?'FRIDAY':'TODAY')+' 2 PM ON ABC ★ ':'GO COUGS! ★ ')+tail;
 if(t){const w=o?own:mix_;if(t.textContent!==w){t.textContent=w;t.style.setProperty('--dur',Math.max(14,w.length*.45)+'s')}}}
function down(){clearInterval(iv);gen++;root.classList.remove('gd','gd-play');cd.remove();cv.remove();const n=document.querySelector('.ny-cd');if(n)n.classList.remove('gd-hide');window.gameBtn=null;B.render();css.remove()}
function sync(){if(Date.now()>=END)return down();root.classList.toggle('gd',!off());dress();
 if(seen===null)seen=stamp();else if(stamp()!==seen){seen=stamp();const j=B.S.byuPlay.j;if(PLAY[j]&&Date.now()-seen<180000)want=j}
 if(still){want=null;return}
 if(on){if(off()||(window.Diner&&Diner.on()))gen++;return}
 if(!ready()||document.hidden||typing()||(window.Diner&&Diner.on()))return;
 if(want){const j=want;want=null;return void perform(j)}
 if(off()||busy()||Date.now()<next)return;
 if(!bag.length)bag=Object.keys(PLAY).filter(j=>!['win','bear','martin','glasker','coach'].includes(j)).sort(()=>Math.random()-.5);perform(bag.pop())}
window.Byu={plays:Object.keys(PLAY),play:j=>{want=j},get on(){return on}};
window.gameBtn=()=>'<button class="pill gear" id="gdbtn" aria-label="BYU game day"></button>';
function menu(){const o=off();B.open('<h2>BYU game day</h2><p style="color:var(--mute);margin-top:-6px">They come out by themselves every few minutes. Pick a play to see one now. The TV follows in about half a minute.</p><div class="e-menu" style="display:grid;grid-template-columns:1fr 1fr;gap:10px">'+Object.entries(NAMES).map(([k,n])=>'<button type="button" class="btn" data-gp="'+k+'" style="white-space:normal">'+n+'</button>').join('')+'</div><div class="acts"><button type="button" class="btn" id="gdoff">'+(o?'Turn BYU theme on':'Turn BYU theme off')+'</button><button type="button" class="btn pri" id="gdcl">Close</button></div>');
 $('gdcl').onclick=B.close;$('gdoff').onclick=()=>{B.S.byu={off:!o};B.save();B.close();sync()};
 $('modal').querySelectorAll('[data-gp]').forEach(x=>x.onclick=()=>{B.S.byuPlay={j:x.dataset.gp,t:Date.now()};B.save();B.close();sync()})}
document.addEventListener('click',e=>{if(e.target.closest('#gdbtn'))menu()});
const iv=setInterval(sync,1000);B.render();sync();
})();
