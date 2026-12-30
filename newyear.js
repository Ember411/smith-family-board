/* New Year glam: midnight-and-gold header, disco ball, small fireworks, a countdown, and a midnight show.
   Painted on top only, saves nothing. Runs until the end of January 2, 2027, then takes itself down.
   Preview the midnight show any time with #midnight */
(()=>{
const NY=new Date(2027,0,1).getTime(),END=new Date(2027,0,3).getTime(),SHOW=10*60000;
if(Date.now()>=END)return;
const demo=location.hash==='#midnight',still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const root=document.documentElement,top=document.querySelector('.top');if(!top)return;
const GOLD=['#ffffff','#ffc9d1','#e8eaed','#ff8c9e','#c9ccd1','#ffffff']; /* red, white and grey to match game day */
const css=document.createElement('style');css.textContent=`
.ny .top{position:relative;overflow:hidden;background:radial-gradient(ellipse at 50% 130%,#3b2a78,#171a45 55%,#0c0e2b);border-color:#d9ab3f;box-shadow:0 0 0 1px #d9ab3f,0 14px 36px -18px rgba(217,171,63,.8)}
.ny .top>div{position:relative;z-index:1}
.ny .top .ny-ball{position:absolute;right:calc(100% + 1vw);top:-1vw;height:6.1vw;transform-origin:50% 0;animation:ny-swing 6s ease-in-out infinite}
.ny-ball svg{height:100%;width:auto;display:block;overflow:visible}
.ny-ball rect{animation:ny-tw 2.4s ease-in-out infinite}
#nysky{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;opacity:.85}
.ny .top .clock,.ny .top .clock small{color:#f7d774}
.ny .top .clock{background:linear-gradient(100deg,#e8b53c 0 30%,#fff8dc 45% 52%,#f0c04a 66% 100%) 0 0/250% 100%;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:ny-shine 7s linear infinite}
.ny .top .clock small{padding-right:.12em}
.ny .top .hey{color:#f9c9da}.ny .top .date,.ny .top .dow{color:#ffe9a8}
.ny .top .date::after{background:rgba(217,171,63,.4)}
.ny .ticker{background:linear-gradient(90deg,#171a45,#3b2a78,#171a45);border-color:#d9ab3f}.ny .ticker span{color:#ffe08a}
.ny .bar{align-items:center}
.ny-wx{display:flex;justify-content:flex-end;align-items:center;gap:clamp(12px,1.5vw,30px);min-width:0}
.ny-cd{flex:none;padding:.5em .8em .45em;border-radius:16px;background:linear-gradient(100deg,#e0a92f,#ffeeb5 50%,#e0a92f);color:#2a1d5c;text-align:center;font:900 clamp(11px,.78vw,15px)/1 Archivo,sans-serif;letter-spacing:.08em;text-transform:uppercase;white-space:nowrap}
.ny-cd div{display:flex;justify-content:center;gap:.45em;margin-top:.3em}
.ny-cd span{display:block;min-width:2.9em;font-size:.72em;letter-spacing:.06em}
.ny-cd b{display:block;font-size:3em;line-height:1;letter-spacing:-.01em;font-variant-numeric:tabular-nums}
.ny .board,.ny .photo{border-color:#d9ab3f}
.ny .cell[data-day="2026-12-31"],.ny .cell[data-day="2027-01-01"]{background:linear-gradient(135deg,#171a45,#44318a);border-color:#d9ab3f}
.ny .cell[data-day="2027-01-01"]{background:linear-gradient(135deg,#e6b43e,#ffefb8 55%,#e6b43e)}
.ny .cell[data-day="2026-12-31"]:not(.today) .dn,.ny .cell[data-day="2026-12-31"] .mini :is(span,em),.ny .cell[data-day="2026-12-31"] .more{color:#ffe9a8}
.ny .cell[data-day="2027-01-01"]:not(.today) .dn,.ny .cell[data-day="2027-01-01"] .mtag{color:#2a1d5c}
.ny .cell[data-day="2026-12-31"] .chd::after{content:"🥂";order:1;transform:none;font-size:20px}
.ny .cell[data-day="2027-01-01"] .chd::after{content:"🎉";order:1;transform:none;font-size:20px}
#nyshow{position:fixed;inset:0;z-index:9000;background:radial-gradient(ellipse at 50% 110%,#3b2a78,#10123a 60%,#070818);display:grid;place-items:center;text-align:center;overflow:hidden;cursor:pointer}
#nyshow canvas{position:absolute;inset:0;width:100%;height:100%}
#nyshow div{position:relative;font:900 min(27vw,48vh)/.95 Playfair,'Abril Fatface',serif;font-feature-settings:'lnum' 1;background:linear-gradient(180deg,#fffbe6,#f7d774 45%,#c98f1f);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;padding:0 .1em .06em}
#nyshow small{display:block;font:700 min(9vw,14vh)/1.15 Caveat,cursive}
@keyframes ny-swing{0%,100%{transform:rotate(-2.5deg)}50%{transform:rotate(2.5deg)}}
@keyframes ny-tw{0%,100%{opacity:1}50%{opacity:.45}}
@keyframes ny-shine{from{background-position:125% 0}to{background-position:-125% 0}}
@media (max-width:1300px){.ny .top .ny-ball{display:none}}
@media (min-width:821px) and (max-width:1400px){.ny-cd{font-size:9px;padding:.6em .7em .5em;margin-left:14px}.ny .top .wxsay{display:none}.ny-wx{gap:12px}}
@media (max-width:820px){.ny-wx{grid-column:1/-1;flex-wrap:wrap;justify-content:center;margin-top:8px}.ny .cell .chd::after{display:none!important}}
@media (prefers-reduced-motion:reduce){.ny .top .clock,.ny-ball,.ny-ball rect{animation:none!important}}`;

/* fireworks on a canvas, held to about 30 frames a second so a TV browser can keep up */
function sky(cv,big){
 const g=cv.getContext('2d');let ps=[],next=0,last=0,id=0,W=0,H=0;
 const size=()=>{const r=cv.getBoundingClientRect(),k=big?Math.min(1,1280/r.width):1;W=cv.width=Math.round(r.width*k)||1;H=cv.height=Math.round(r.height*k)||1};
 const burst=()=>{const x=W*(.04+Math.random()*.92),y=H*(big?.08+Math.random()*.55:.15+Math.random()*.5),c=GOLD[Math.random()*GOLD.length|0],n=big?70:26,v=big?H*.011:H*.022;
  for(let i=0;i<n;i++){const a=i/n*6.283,s=v*(.45+Math.random()*.6);ps.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:1,c})}};
 const frame=t=>{id=requestAnimationFrame(frame);if(t-last<32)return;last=t;
  if(cv.clientWidth&&Math.abs(cv.width/cv.height-cv.clientWidth/cv.clientHeight)>.02)size();
  if(t>next&&ps.length<600){burst();next=t+(big?300+Math.random()*500:1800+Math.random()*2600)}
  g.globalCompositeOperation='destination-out';g.fillStyle='rgba(0,0,0,.16)';g.fillRect(0,0,W,H);g.globalCompositeOperation='lighter';
  const s=big?3:2;ps=ps.filter(p=>p.l>0);
  for(const p of ps){p.x+=p.vx;p.y+=p.vy;p.vx*=.96;p.vy=p.vy*.96+H*.00022;p.l-=.018;g.globalAlpha=Math.max(0,p.l);g.fillStyle=p.c;g.fillRect(p.x,p.y,s,s)}
  g.globalAlpha=1};
 size();if(!still)id=requestAnimationFrame(frame);
 return ()=>cancelAnimationFrame(id);
}

const cv=document.createElement('canvas');cv.id='nysky';
const ball=document.createElement('div');ball.className='ny-ball';ball.setAttribute('aria-hidden','true');
{let t='';const P=['#f7d774','#fff3c4','#cfd6f5','#f4a9c4','#9fe3ee','#b9a5ee'];
 for(let r=0;r<8;r++)for(let c=0;c<8;c++)t+='<rect x="'+(c*10+.6)+'" y="'+(40+r*10+.6)+'" width="8.8" height="8.8" rx="1" fill="'+P[(r*5+c*3+(r*c)%4)%6]+'" style="animation-delay:-'+((r*7+c*5)%12)/5+'s"/>';
 ball.innerHTML='<svg viewBox="0 0 80 120"><defs><clipPath id="nyc"><circle cx="40" cy="80" r="39"/></clipPath><radialGradient id="nyg" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#0c0e2b" stop-opacity=".65"/></radialGradient></defs><path d="M40 0V40" stroke="#d9ab3f" stroke-width="2"/><circle cx="40" cy="80" r="39" fill="#565c8e"/><g clip-path="url(#nyc)">'+t+'</g><circle cx="40" cy="80" r="39" fill="url(#nyg)"/><rect x="33" y="35" width="14" height="8" rx="2" fill="#d9ab3f" style="animation:none"/></svg>'}
document.head.appendChild(css);root.classList.add('ny');top.prepend(cv);document.getElementById('clock').parentElement.append(ball);
const wx=document.getElementById('wx'),wrap=document.createElement('div'),cd=document.createElement('div');
wrap.className='ny-wx';cd.className='ny-cd';wx.replaceWith(wrap);wrap.append(cd,wx);
const stopSky=sky(cv,false);

/* the midnight show: ten-second countdown, then fireworks. A tap or key press puts it away */
let show=null,stopShow=null,put=false;
const hide=()=>{if(!show)return;stopShow();show.remove();show=null;put=true};
function paint(html){
 if(!show){show=document.createElement('div');show.id='nyshow';show.innerHTML='<canvas></canvas><div></div>';document.body.appendChild(show);
  stopShow=sky(show.firstChild,true);show.addEventListener('click',e=>{e.stopPropagation();hide()})}
 const d=show.lastChild;if(d.dataset.h!==html){d.dataset.h=html;d.innerHTML=html}
}
addEventListener('keydown',hide);
const p2=n=>String(n).padStart(2,'0'),t0=Date.now();
function tick(){
 const now=demo?NY-11000+(Date.now()-t0):Date.now(),left=NY-now;
 if(now>=END){clearInterval(iv);hide();stopSky();cv.remove();ball.remove();wrap.replaceWith(wx);css.remove();root.classList.remove('ny');return}
 const s=Math.max(0,Math.ceil(left/1000)),u=(n,l)=>'<span><b>'+n+'</b>'+l+'</span>',d=Math.floor(s/86400);
 const h=left<=0?'Happy New Year!<div><b>2027</b></div>':'New Year’s countdown<div>'+u(d,d===1?'day':'days')+u(p2(Math.floor(s/3600)%24),'hrs')+u(p2(Math.floor(s/60)%60),'min')+u(p2(s%60),'sec')+'</div>';
 if(cd.dataset.h!==h){cd.dataset.h=h;cd.innerHTML=h}
 if(!put&&left<=10000&&left>-SHOW)paint(left>0?String(s):'<small>Happy New Year!</small>2027');
 else if(show)hide();
}
const iv=setInterval(tick,500);tick();
})();
