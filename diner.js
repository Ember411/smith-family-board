/* Burger night: the whole board turns into a red burger joint and the two elves sit in a booth, eating.
   It is on while S.diner is true in the shared board state, on every screen, until someone turns it off
   (elf button next to the gear, or S.diner=false). Only the look changes: calendar, chores and photos keep working. */
(()=>{
const B=window.Board;if(!B)return;
const $=id=>document.getElementById(id),pick=a=>a[Math.floor(Math.random()*a.length)],R=(a,b)=>a+Math.random()*(b-a);
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,W=800,H=580,EH=460,K=EH/560;
const css=document.createElement('style');css.textContent=`
:root.diner{color-scheme:light;--bg:#fbeed6;--panel:#fffaf0;--panel2:#fdf1dc;--line:#ecd3b0;--accent:#c01f27;--tick:#c01f27;--tickink:#fff3d6}
:root.diner body{background:conic-gradient(#c9262e 25%,#fff4de 0 50%,#c9262e 0 75%,#fff4de 0) 0 0/52px 52px fixed}
:root.diner .top{background:repeating-linear-gradient(90deg,#b81c24 0 46px,#c4232b 46px 92px);border:4px solid #ffe3a3;color:#fff6e2;--ink:#fff6e2;--mute:#ffdca0;--accent:#ffd166}
:root.diner .top *{color:inherit}
:root.diner .top .hey,:root.diner .top .dow,:root.diner .top .clock small{color:#ffd98a}
:root.diner .card.board,:root.diner .jobcard{border:3px solid #b81c24}
:root.diner .wk.cur .cell{background:#9c1b22 !important;border-color:#7d1218 !important}:root.diner .wk.cur .cell .dn{color:#ffe9c4}:root.diner .wk.cur .cell.today .dn{background:#ffd166;color:#7d1218}
:root.diner .people .pill{background:color-mix(in srgb,var(--c) 18%,#fffaf0)}
:root.diner .people .pill.on{background:var(--c)}
:root.diner .tab{background:#fffaf0;border:3px solid #b81c24;color:#8f141b}
:root.diner .tab.on{background:#b81c24;color:#fff6e2}
:root.diner .ticker{background:#b81c24;border-color:#ffe3a3}:root.diner .ticker span{color:#fff3d6}
:root.diner .photo{border:3px solid #b81c24;background:#7d1a1d}
:root.diner .photo .pin{inset:auto;z-index:1;border:solid #5a3216;border-radius:6px;overflow:hidden;box-shadow:0 0 0 2px #e0b567 inset,0 6px 14px rgba(0,0,0,.4);background:#fff4de}
:root.diner .photo .pbtns{display:none}:root.diner .photo .ph svg{display:none}:root.diner .photo .ph{padding:6px;font-size:12px}
:root.diner .ytdock{inset:0 0 auto 0;z-index:4;background:none}:root.diner .ytdock[hidden]{display:none}:root.diner .spnp{display:none}
:root.diner .ytgo:not([hidden]){position:static;width:100%;height:60px;border-radius:0}
@media (min-width:821px){:root.diner .main{grid-template-columns:minmax(0,1fr) minmax(0,.6fr)}}
@media (max-width:820px){:root.diner .photo{min-height:0;aspect-ratio:1.3}}
.dn-l{position:absolute;inset:0;overflow:hidden;pointer-events:none}
#dnback{z-index:0;background:linear-gradient(#f4dcae,#ecc988)}
#dnback::before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(90deg,rgba(150,80,30,.13) 0 2px,transparent 2px 64px)}
#dnfront{z-index:2}
.dn-awn{position:absolute;left:0;right:0;top:0;height:calc(46px*var(--k));background:#b81c24;border-bottom:calc(4px*var(--k)) solid #ffe3a3;color:#fff3d6;font:400 calc(27px*var(--k))/calc(44px*var(--k)) 'Abril Fatface',Didot,serif;letter-spacing:.06em;text-align:center;white-space:nowrap}
.dn-stage{position:absolute;left:50%;bottom:0;width:${W}px;height:${H}px;margin-left:-${W/2}px;transform-origin:50% 100%}
.dn-stage>svg{position:absolute;left:0;top:0;overflow:visible}
.dn-e{position:absolute;height:${EH}px;top:104px;transform-origin:50% 62%}.dn-e img,.photo .dn-e img{position:absolute;inset:0;width:100%;height:100%;display:block;opacity:1;transition:none;object-fit:fill}
.dn-e .boot{animation:dn-kick 1.5s ease-in-out infinite alternate;transform-origin:50% 66%}.dn-e .boot.r{animation-delay:-.75s}
@keyframes dn-kick{from{transform:translateY(-22px) rotate(-3deg)}to{transform:translateY(-22px) rotate(4deg)}}
.dn-food{position:absolute;left:0;top:0;filter:drop-shadow(0 4px 4px rgba(60,20,0,.35))}.dn-food svg{display:block;overflow:visible}
.dn-crumb{position:absolute;width:7px;height:6px;border-radius:50%;background:#c9822f}
.dn-tag{position:absolute;top:62px;width:112px;padding:8px 6px 9px;border-radius:8px;background:#2b332e;border:4px solid #7a4a22;color:#fff3d6;text-align:center;font:700 19px/1.05 Caveat,cursive}
.dn-tag b{display:block;font:400 34px/1 'Abril Fatface',serif;color:#ffd166}
.dn-say{position:absolute;top:58px;max-width:300px;width:max-content;padding:9px 18px 11px;border-radius:20px;background:#fffdf7;color:#1f2340;border:3px solid #1f2340;font:700 31px/1.05 Caveat,cursive;text-align:center;opacity:0;transform:scale(.5);transition:opacity .15s,transform .25s cubic-bezier(.3,1.6,.6,1);z-index:5}
.dn-say.on{opacity:1;transform:none}.dn-say.a{left:20px}.dn-say.b{right:20px}
.dn-steam{animation:dn-st 3s ease-in-out infinite;opacity:.6}@keyframes dn-st{0%{transform:translateY(8px);opacity:0}50%{opacity:.65}100%{transform:translateY(-16px);opacity:0}}
@media (prefers-reduced-motion:reduce){.dn-e .boot,.dn-steam{animation:none}.dn-e .boot{transform:translateY(-22px)}}`;
document.head.appendChild(css);

/* ---------- the food (all drawn here) ---------- */
const burger='<path d="M6 74H114Q116 96 96 96H24Q4 96 6 74" fill="#d98a35"/><rect x="4" y="60" width="112" height="17" rx="8" fill="#5b2d17"/><path d="M4 56H116L104 66 92 58 78 70 64 58 40 66 28 58 16 64Z" fill="#ffbf2e"/><rect x="8" y="46" width="104" height="10" rx="5" fill="#d8322c"/><path d="M2 46Q10 36 20 44T40 43T60 44T80 43T100 44T118 45Q116 54 104 50T80 51T56 50T32 51T2 46" fill="#6fb23a"/><path d="M6 42Q8 4 60 4T114 42Q60 48 6 42" fill="#e39a43"/><path d="M18 26Q28 11 52 10" stroke="#f3bd74" stroke-width="5" fill="none" stroke-linecap="round"/><g fill="#fff0cc"><ellipse cx="42" cy="20" rx="4" ry="2.4"/><ellipse cx="62" cy="13" rx="4" ry="2.4"/><ellipse cx="80" cy="22" rx="4" ry="2.4"/><ellipse cx="60" cy="28" rx="4" ry="2.4"/><ellipse cx="96" cy="31" rx="4" ry="2.4"/><ellipse cx="28" cy="33" rx="4" ry="2.4"/></g>';
const fry='<path d="M6 4L26 2 30 92 8 94Z" fill="#f0b445"/><path d="M6 4L13 3 16 93 8 94Z" fill="#d9942c"/>';
const ring='<circle cx="46" cy="46" r="31" fill="none" stroke="#b96a1e" stroke-width="27"/><circle cx="46" cy="46" r="31" fill="none" stroke="#dc9438" stroke-width="20"/><circle cx="46" cy="46" r="34" fill="none" stroke="#f0b866" stroke-width="5" stroke-dasharray="7 13"/>';
const tender='<path d="M14 8Q34-4 44 14 56 34 48 60 44 98 24 96 6 92 10 62 0 28 14 8" fill="#c97a28"/><path d="M20 16Q34 12 38 28M18 44Q30 38 40 50M20 70Q30 64 36 76" stroke="#eab05c" stroke-width="6" fill="none" stroke-linecap="round"/>';
const shake=(c,c2,id)=>'<path d="M46 34L54-12 66-16" stroke="#d3202b" stroke-width="7" fill="none"/><path d="M8 34H72L62 118H18Z" fill="#fff" opacity=".55"/><path data-fill d="M10 40H70L61 114H19Z" fill="'+c+'"/><path data-top d="M8 38Q8 20 26 22 30 6 44 14 60 8 60 24 74 24 72 38Z" fill="'+c2+'"/><circle data-top cx="34" cy="10" r="8" fill="#d3202b"/><path d="M8 34H72L62 118H18Z" fill="none" stroke="#fff" stroke-width="4" opacity=".9"/><rect x="16" y="116" width="48" height="8" rx="4" fill="#e9f0f2"/>';
/* bites are circles cut away from the top; mouth = the spot on the food that goes to the elf's lips */
const FOOD={
 burger:{w:130,vw:120,vh:98,m:[60,14],art:burger,b:[[34,6,24],[68,2,24],[98,14,24],[48,34,25],[84,38,26],[14,36,22]]},
 fry:{w:32,vw:36,vh:96,m:[17,8],art:fry,b:[[18,4,24],[18,32,24],[18,60,24]]},
 ring:{w:96,vw:92,vh:92,m:[46,10],art:ring,b:[[46,4,24],[78,24,24],[12,26,24],[84,62,26]]},
 tender:{w:56,vw:56,vh:98,m:[28,10],art:tender,b:[[28,2,24],[30,26,24],[26,52,25]]},
 shake:{w:78,vw:80,vh:124,m:[62,-14],sip:5,art:shake('#f3a6bb','#fffaf0')},
 cocoa:{w:78,vw:80,vh:124,m:[62,-14],sip:5,art:shake('#7a4527','#fffaf0')}
};
const MENU=['burger','fry','burger','ring','fry','shake','burger','tender','fry','cocoa','ring'];
let uid=0;
const svg=(n,w)=>{const f=FOOD[n],id='dnm'+(++uid);return '<svg width="'+(w||f.w)+'" height="'+(w||f.w)*f.vh/f.vw+'" viewBox="0 0 '+f.vw+' '+f.vh+'"><mask id="'+id+'" maskUnits="userSpaceOnUse" x="-30" y="-40" width="190" height="200"><rect x="-30" y="-40" width="190" height="200" fill="#fff"/></mask><g mask="url(#'+id+')">'+f.art+'</g></svg>'};
const at=(n,x,y,s,r)=>'<g transform="translate('+x+' '+y+') rotate('+(r||0)+') scale('+s+')">'+FOOD[n].art+'</g>';

/* ---------- the booth ---------- */
const back='<path d="M-900 150H1700V600H-900Z" fill="#8f141b"/><path d="M-900 150H1700V178H-900Z" fill="#c9262e"/>'+Array.from({length:27},(_,i)=>'<path d="M'+(-880+i*96)+' 184V440" stroke="#741016" stroke-width="5"/><circle cx="'+(-832+i*96)+'" cy="262" r="6" fill="#ffd98a"/>').join('')+'<path d="M-900 440H1700V520H-900Z" fill="#a81a22"/><path d="M-900 440H1700V454H-900Z" fill="#d0323a"/><path d="M-900 548H1700V600H-900Z" fill="#43261a"/>';
const plate=(x,w)=>'<ellipse cx="'+x+'" cy="418" rx="'+w+'" ry="15" fill="#d9cdb8"/><ellipse cx="'+x+'" cy="414" rx="'+w+'" ry="14" fill="#fffdf7"/><ellipse cx="'+x+'" cy="413" rx="'+w*.72+'" ry="9" fill="#efe5d2"/>';
const pile=(x)=>[[-52,-14],[-34,-22],[-10,-12],[14,-20],[34,-10]].map((p,i)=>at('fry',x+p[0],402+p[1]*.3,.5,62+i*17)).join('');
const basket=x=>[-34,-20,-6,8,22].map((d,i)=>at('fry',x+d,318+(i%2)*12,.95,(i-2)*7)).join('')+'<path d="M'+(x-48)+' 366H'+(x+50)+'L'+(x+38)+' 420H'+(x-36)+'Z" fill="#c9262e"/><path d="M'+(x-46)+' 376H'+(x+48)+'M'+(x-43)+' 390H'+(x+45)+'M'+(x-40)+' 404H'+(x+42)+'" stroke="#fff4de" stroke-width="5"/>';
const front='<path d="M-30 396H830L870 432H-70Z" fill="#fff4de"/><path d="M-70 432H870V478H-70Z" fill="#fff4de"/>'+Array.from({length:24},(_,i)=>'<rect x="'+(-70+i*40)+'" y="'+(432+(i%2)*23)+'" width="40" height="23" fill="#c9262e"/>').join('')+'<path d="M-70 430H870" stroke="#e8cfa4" stroke-width="4"/>'
 +'<path d="M392 270V414" stroke="#8a8f94" stroke-width="7"/>'+[372,348,324,300,276].map((y,i)=>'<g transform="translate('+(392-46*(1-i*.09))+' '+(y-6)+') scale('+(1-i*.09)+' '+(.62-i*.05)+')">'+ring+'</g>').join('')+'<ellipse cx="392" cy="420" rx="62" ry="10" fill="#4b4f53"/>'
 +basket(306)+at('shake',452,318,.86)+at('cocoa',4,312,.9)
 +'<g transform="translate(520 352)"><path d="M6 14H26V64Q16 70 6 64Z" fill="#d3202b"/><path d="M12 0H20L23 14H9Z" fill="#fff"/></g>'
 +plate(190,96)+pile(170)+plate(612,96)+pile(620)+plate(742,64)+at('burger',690,322,.86)
 +'<g class="dn-steam" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"><path d="M728 312q-10-12 0-24t0-22M752 312q-10-12 0-24t0-22"/></g>';

const SAY=['Best. Dinner. Ever.','Pass the ketchup!','More fries, please!','Santa can’t find out about this.','I could eat ten more.','These onion rings fit my wrist!','Who’s paying for this?','My tights are getting tight.','Is there dessert?','Way better than candy canes.','Mmmph mmph mmph!','Don’t tell the reindeer.','Brighton, are you gonna eat that?','Holland, bring more napkins!','Just one more burger…','We live here now.'];
const sleeps=()=>{const n=new Date(),d=25-n.getDate();return n.getMonth()!==11?0:d===1?'It’s Christmas Eve! Eat fast!':d===0?'Merry Christmas! Burgers for breakfast!':0};
let said=[];const line=()=>{const s=sleeps();if(s&&Math.random()<.15)return s;if(!said.length)said=[...SAY].sort(()=>Math.random()-.5);return said.pop()};
const readMs=t=>Math.max(3200,1500+t.length*75);

let gen=0,backEl,frontEl,ro,eaten=0,lastSay=0;
try{eaten=+localStorage.getItem('diner-eaten')||0}catch(e){}
const STOP={};
const run=(ms,fn)=>{const g=gen,t0=performance.now();return new Promise((ok,no)=>{const f=()=>{if(g!==gen)return no(STOP);const t=Math.min(1,(performance.now()-t0)/ms);fn&&fn(t);t<1?requestAnimationFrame(f):ok()};requestAnimationFrame(f)})};
const wait=ms=>{const g=gen;return new Promise((ok,no)=>setTimeout(()=>g===gen?ok():no(STOP),ms))};
const ease=t=>t<.5?2*t*t:1-2*(1-t)*(1-t);

/* points are in the elf photo's own pixels, times K */
const WHO={
 a:{w:304,cx:190,sh:[126,235],hand:[16,160],mouth:[182,177],hold:[190,252],plate:[165,338]},
 b:{w:290,cx:612,sh:[183,244],hand:[277,235],mouth:[128,199],hold:[118,262],plate:[130,338]}
};
class Eater{
 constructor(n,body,arms){const o=WHO[n];this.n=n;const s=p=>p.map(v=>v*K);this.S=s(o.sh);const h=s(o.hand);this.v=[h[0]-this.S[0],h[1]-this.S[1]];this.L=Math.hypot(...this.v);this.A=Math.atan2(this.v[1],this.v[0]);
  this.mouth=s(o.mouth);this.hold=s(o.hold);this.plate=s(o.plate);
  const img=(k,c)=>'<img alt="" src="elves/'+n+'-'+k+'.webp?v=1"'+(c?' class="'+c+'"':'')+'>',st='left:'+(o.cx-o.w*K/2)+'px;width:'+o.w*K+'px';
  body.insertAdjacentHTML('beforeend','<div class="dn-e" style="'+st+'">'+img('legl','boot')+img('legr','boot r')+img('body')+'</div>');this.b=body.lastElementChild;
  arms.insertAdjacentHTML('beforeend','<div class="dn-e" style="'+st+'">'+img('arm')+'<div class="dn-food"></div></div>');this.f=arms.lastElementChild;
  this.arm=this.f.querySelector('img');this.arm.style.transformOrigin=this.S[0]+'px '+this.S[1]+'px';this.food=this.f.querySelector('.dn-food');this.to(this.plate)}
 /* p = where the biting edge of the food is; the hand holds the food a little below that */
 to(p){this.p=p;const f=this.k&&FOOD[this.k],z=f?f.w/f.vw:1,fh=f?f.vh*z:0,hy=f?Math.min(fh*.62,70):30,hx=f&&f.sip?(40-f.m[0])*z:0;
  const x=p[0]+hx-this.S[0],y=p[1]+hy-this.S[1],l=Math.max(.45,Math.min(1.05,Math.hypot(x,y)/this.L)),d=180/Math.PI;
  this.arm.style.transform='rotate('+Math.atan2(y,x)*d+'deg) scaleX('+l+') rotate('+-this.A*d+'deg)';
  if(f)this.food.style.transform='translate('+(p[0]-f.m[0]*z)+'px,'+(p[1]-f.m[1]*z)+'px)'}
 move(p,ms){const q=this.p;return run(ms,t=>{const k=ease(t);this.to([q[0]+(p[0]-q[0])*k,q[1]+(p[1]-q[1])*k])})}
 lean(r,y){this.b.style.transform=this.f.style.transform='translateY('+y+'px) rotate('+r+'deg)'}
 take(k){this.k=k;this.food.innerHTML=k?svg(k):'';this.to(this.p)}
 bite(i){const f=FOOD[this.k];
  if(f.sip){const y=40+(i+1)/f.sip*70;const p=this.food.querySelector('[data-fill]'),in_=(y-40)/74*9;p.setAttribute('d','M'+(10+in_)+' '+y+'H'+(70-in_)+'L61 114H19Z');this.food.querySelectorAll('[data-top]').forEach(e=>e.remove());return}
  const c=document.createElementNS('http://www.w3.org/2000/svg','path'),[x,y,r]=f.b[i];let d='';for(let q=0;q<5;q++){const u=q/5*6.283;d+='M'+(x+Math.cos(u)*r*.45+r*.62)+' '+(y+Math.sin(u)*r*.45)+'a'+r*.62+' '+r*.62+' 0 1 0 '+-r*1.24+' 0a'+r*.62+' '+r*.62+' 0 1 0 '+r*1.24+' 0'}
  c.setAttribute('d',d);c.setAttribute('fill','#000');this.food.querySelector('mask').appendChild(c);
  for(let q=0;q<4;q++){const m=document.createElement('i');m.className='dn-crumb';m.style.left=this.mouth[0]+R(-22,22)+'px';m.style.top=this.mouth[1]+20+'px';this.f.appendChild(m);m.animate([{transform:'none',opacity:1},{transform:'translate('+R(-25,25)+'px,'+R(90,130)+'px)',opacity:0}],{duration:R(600,950),easing:'ease-in',fill:'forwards'}).onfinish=()=>m.remove()}}
 chew(ms){const w=ms/1000*2.3*Math.PI*2;return run(ms,t=>{const s=Math.sin(t*w);this.lean(s*1.1,Math.abs(s)*-3)})}
 async eat(k){const f=FOOD[k],n=f.sip||f.b.length;await this.move(this.plate,420);this.take(k);await this.move(this.hold,520);
  for(let i=0;i<n;i++){await this.move(this.mouth,380);
   if(f.sip)await run(900,t=>{this.lean(0,Math.sin(t*Math.PI)*3)});
   this.bite(i);if(i===n-1){if(f.sip){await this.move(this.plate,500)}this.take(null);if(k==='burger')count()}
   await this.move(this.hold,340);await this.chew(R(1300,2200));this.lean(0,0);
   if(performance.now()-lastSay>16000&&Math.random()<.4){lastSay=performance.now();const t=line();talk(this.n,t);if(window.elfChatter)elfChatter(this.n);await this.chew(1200);await wait(readMs(t)-1200)}
   await wait(R(300,1200))}
 }
 async dine(i){try{for(;;i++)await this.eat(MENU[i%MENU.length])}catch(e){if(e!==STOP)console.warn('diner',e)}}
}
function talk(n,t){const s=frontEl.querySelector('.dn-say.'+n);s.textContent=t;s.classList.add('on');const g=gen;setTimeout(()=>{if(g===gen)s.classList.remove('on')},readMs(t))}
function count(){eaten++;try{localStorage.setItem('diner-eaten',eaten)}catch(e){}const b=frontEl.querySelector('.dn-tag b');if(b)b.textContent=eaten}
/* game night (game.js) reuses this scene in green: same rules, different paint */
const game=window.GameNight&&GameNight({FOOD,run,wait,talk,ease,pick,R,readMs,STOP,W,H});
if(game){const map={'#c9262e':'#2f6b4f','#b81c24':'#24573f','#c4232b':'#2b6349','#9c1b22':'#1f4c38','#7d1218':'#153526','#8f141b':'#1d4a36','#c01f27':'#24573f','#7d1a1d':'#5f3a1c'};
 const g=document.createElement('style');g.textContent=css.textContent.split('\n').filter(l=>/^:root\.diner/.test(l)).join('\n').replace(/:root\.diner/g,':root.diner.game').replace(/#[0-9a-f]{6}/g,c=>map[c]||c)+'\n:root.diner.game .dn-awn{background:#24573f}'+game.css;document.head.appendChild(g)}
let cur=null;
function fit(){if(!frontEl)return;const ph=$('photo'),w=ph.clientWidth,h=ph.clientHeight,k=Math.min(w/W,h/H),pin=$('pin').style;if(!w)return;
 for(const e of[backEl,frontEl])e.style.setProperty('--k',k);
 frontEl.querySelectorAll('.dn-stage').forEach(s=>s.style.transform='scale('+k+')');
 /* the family photos hang in a frame on the restaurant wall, and grow if the wall has room */
 const top=60*k,bot=h-(H-(cur==='game'?game.photoBottom:262))*k,fh=bot-top,fw=Math.min(fh*1.1,214*k+(fh-202*k)*.4);pin.left=(w-fw)/2+'px';pin.top=top+'px';pin.width=fw+'px';pin.height=fh+'px';pin.borderWidth=7*k+'px'}
function show(m){
 gen++;cur=m;const G=m==='game';document.documentElement.classList.add('diner');document.documentElement.classList.toggle('game',G);const ph=$('photo');
 backEl=document.createElement('div');backEl.id='dnback';backEl.className='dn-l';
 frontEl=document.createElement('div');frontEl.id='dnfront';frontEl.className='dn-l';frontEl.setAttribute('aria-hidden','true');
 frontEl.innerHTML=G?'<div class="dn-awn">'+game.title+'</div><div class="dn-stage">'+game.html+'</div>':'<div class="dn-awn">★ Smith Family Burgers ★</div><div class="dn-stage"><div class="bd"></div><svg width="'+W+'" height="'+H+'">'+front+'</svg><div class="am"></div><div class="dn-tag" style="left:10px">burgers eaten<b>'+eaten+'</b></div><div class="dn-tag" style="right:10px">Today:<br>Reindeer Rings<br>Cocoa Shakes</div><div class="dn-say a"></div><div class="dn-say b"></div></div>';
 backEl.innerHTML='<div class="dn-stage"><svg width="'+W+'" height="'+H+'">'+(G?game.back:back)+'</svg></div>';
 ph.append(backEl,frontEl);
 const A=new Eater('a',frontEl.querySelector('.bd'),frontEl.querySelector('.am')),C=new Eater('b',frontEl.querySelector('.bd'),frontEl.querySelector('.am'));
 const old=fit;ro=new ResizeObserver(()=>{old();backEl&&(backEl.firstChild.style.transform=frontEl.querySelector('.dn-stage').style.transform)});ro.observe(ph);
 if(G)game.start(frontEl,A,C,still);else if(still){for(const e of[A,C]){e.take('burger');e.bite(0);e.to(e.hold)}}else{lastSay=performance.now()-9000;A.dine(0);const g=gen;setTimeout(()=>{if(g===gen)C.dine(2)},1300)}
 window.dinerEaters=[A,C]}
function hide(){gen++;cur=null;document.documentElement.classList.remove('diner','game');ro&&ro.disconnect();backEl.remove();frontEl.remove();backEl=frontEl=null;$('pin').removeAttribute('style')}
/* S.diner: true = burger night, 'game' = game night */
const mode=()=>B.S.diner==='game'&&game?'game':B.S.diner===true?'eat':null,on=()=>!!mode();
function sync(){const m=mode();if(m===cur)return;if(cur)hide();if(m)show(m);B.render()}
window.Diner={on,mode,set(v){B.S.diner=v==='game'?v:!!v;B.save();sync()}};
setInterval(sync,2000);sync();
})();
