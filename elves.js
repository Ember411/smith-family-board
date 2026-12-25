/* The Smith elves: two felt troublemakers who live on the board every December.
   Every prank is only painted on top. Nothing here saves to the calendar, chores, names or photos,
   and any tap or key press puts the board straight back. */
(()=>{
const B=window.Board;if(!B)return;
const $=id=>document.getElementById(id),R=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)];
const V='1',still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const PRANK_EVERY=[150,240]; /* seconds between surprise pranks */
const STAY=120,STAY_SHORT=60; /* seconds a finished prank stays up; the short one is for the clock and the upside-down calendar */

/* ---------- sound: made in the browser, no audio files. Starts on the first tap or key press, like the Spotify player ---------- */
let AC=null,master=null,sndOn=(()=>{try{return localStorage.getItem('elf-sound')!=='0'}catch(e){return true}})();
function audio(){if(!sndOn)return null;if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;AC=new C();master=AC.createGain();master.gain.value=.32;master.connect(AC.destination)}if(AC.state==='suspended')AC.resume().catch(()=>{});return AC.state==='running'?AC:null}
['pointerdown','keydown'].forEach(t=>addEventListener(t,()=>audio(),{capture:true}));
const tone=(f,t0,dur,type,vol,f2)=>{const c=audio();if(!c)return;const o=c.createOscillator(),g=c.createGain(),t=c.currentTime+t0;o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.008);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g).connect(master);o.start(t);o.stop(t+dur+.03)};
const noise=(dur,freq,vol,type)=>{const c=audio();if(!c)return;const n=c.createBuffer(1,Math.ceil(c.sampleRate*dur),c.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain(),t=c.currentTime;s.buffer=n;f.type=type;f.frequency.value=freq;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f).connect(g).connect(master);s.start(t)};
const whoosh=()=>noise(.3,1400,.22,'bandpass'),spray=()=>noise(.12,3400,.12,'highpass'),splat=()=>{noise(.2,600,.5,'lowpass');tone(150,0,.16,'sine',.3,60)},bells=()=>{tone(2700,0,.09,'sine',.09);tone(3300,.05,.08,'sine',.06)},clk=()=>noise(.025,2500,.18,'highpass'),pop=()=>tone(560,0,.12,'sine',.22,1150);
const chatter=n=>{const base=n==='a'?860:540;for(let i=0;i<6;i++)tone(base*(.85+Math.random()*.3),i*.1,.08,'triangle',.14,base*(.9+Math.random()*.25))};
window.elfChatter=chatter;
const css=document.createElement('style');css.textContent=`
@font-face{font-family:ElfPaint;src:url(elves/paint.woff2) format('woff2')}
.e-graf{white-space:nowrap;line-height:.98;text-align:center;font-family:ElfPaint,Caveat,cursive;transform:rotate(-4deg)}
.e-graf span{display:inline-block;opacity:0;-webkit-text-stroke:.035em #14162b;paint-order:stroke fill;text-shadow:0 0 .1em currentColor,.05em .06em 0 rgba(20,22,43,.85)}
.e-graf span.on{opacity:1;animation:e-spray .3s ease-out}
@keyframes e-spray{0%{opacity:0;filter:blur(14px);transform:scale(1.25)}100%{opacity:1;filter:none;transform:none}}
.e-drip{position:absolute;border-radius:0 0 9px 9px;transform-origin:50% 0}
#elves{position:absolute;left:0;top:0;width:100%;overflow:hidden;pointer-events:none;z-index:9;contain:layout paint}
#elves[hidden]{display:none}
.elf{position:absolute;left:0;top:0;will-change:transform;filter:drop-shadow(0 5px 5px rgba(20,20,40,.32))}
.elf>.fl,.elf .bob,.elf .arm{position:absolute;inset:0}.elf img{position:absolute;inset:0;width:100%;height:100%;display:block}
.elf .bob{transform-origin:50% 96%;animation:e-idle 2.6s ease-in-out infinite}
.elf.b .bob{animation-delay:-1.1s}
@keyframes e-idle{0%,100%{transform:rotate(-1.6deg)}50%{transform:rotate(1.6deg)}}
.elf.a .ll{transform-origin:45% 80.4%}.elf.a .lr{transform-origin:70% 82%}.elf.a .arm{transform-origin:41.5% 41.9%}
.elf.b .ll{transform-origin:29.3% 64.5%}.elf.b .lr{transform-origin:50% 64%}.elf.b .arm{transform-origin:63% 43.6%}
.elf.walk .bob{animation:e-walk .44s ease-in-out infinite}
@keyframes e-walk{0%,100%{transform:rotate(-4deg)}25%,75%{transform:translateY(-3.5%)}50%{transform:rotate(4deg)}}
.elf.walk .ll,.elf.fly .ll{animation:e-ll .44s ease-in-out infinite}.elf.walk .lr,.elf.fly .lr{animation:e-lr .44s ease-in-out infinite}
.elf.fly .ll,.elf.fly .lr{animation-duration:.9s}
@keyframes e-ll{0%,100%{transform:translateY(-1.6%) rotate(15deg)}50%{transform:translateY(-1.6%) rotate(-15deg)}}
@keyframes e-lr{0%,100%{transform:translateY(-1.6%) rotate(-15deg)}50%{transform:translateY(-1.6%) rotate(15deg)}}
.elf.fly .bob{transform-origin:45% 0;animation:e-sway 1.7s ease-in-out infinite}
@keyframes e-sway{0%,100%{transform:rotate(-7deg)}50%{transform:rotate(7deg)}}
.elf.steady .bob{animation:none}
.elf.wave.a .arm{animation:e-wa .42s ease-in-out infinite}.elf.wave.b .arm{animation:e-wb .42s ease-in-out infinite}
@keyframes e-wa{0%,100%{transform:rotate(38deg)}50%{transform:rotate(4deg)}}@keyframes e-wb{0%,100%{transform:rotate(-46deg)}50%{transform:rotate(-8deg)}}
.elf.giggle .bob{animation:e-gig .2s ease-in-out infinite}
@keyframes e-gig{0%,100%{transform:rotate(-3deg)}50%{transform:translateY(-2.5%) rotate(3deg)}}
.elf.dance .bob{animation:e-dance .56s ease-in-out infinite}.elf.dance .ll{animation:e-ll .56s infinite}.elf.dance .lr{animation:e-lr .56s infinite}
@keyframes e-dance{0%,100%{transform:translateY(0) rotate(-13deg)}25%,75%{transform:translateY(-13%)}50%{transform:translateY(0) rotate(13deg)}}
.elf .rope{position:absolute;bottom:98%;width:5px;height:3000px;margin-left:-2px;border-radius:3px;background:repeating-linear-gradient(45deg,#c8232c 0 7px,#fff 7px 14px);opacity:0}
.elf.a .rope{left:49%}.elf.b .rope{left:40%}.elf.fly .rope{opacity:1}
.elf .prop{position:absolute;line-height:1;transform:translate(-50%,-62%)}
.elf.a .prop{left:5%;top:28%}.elf.b .prop{left:97%;top:41%}
.elf .say{position:absolute;bottom:101%;left:50%;width:max-content;max-width:min(270px,70vw);padding:7px 14px 9px;border-radius:18px;background:#fffdf7;color:#1f2340;border:2.5px solid #1f2340;font:700 clamp(19px,1.6vw,30px)/1.05 Caveat,cursive;text-align:center;opacity:0;transform:translateX(-50%) scale(.5);transform-origin:50% 100%;transition:opacity .15s,transform .25s cubic-bezier(.3,1.6,.6,1);z-index:3}
.elf .say.on{opacity:1;transform:translateX(calc(-50% + var(--dx,0px))) scale(1)}
.efx{position:absolute}
.cell.xm{background:#c8232c !important;border-color:#a3161f !important;animation:e-pop .45s cubic-bezier(.3,1.7,.6,1)}.cell.xm.gr{background:#2f5944 !important;border-color:#234535 !important}
.cell.xm .dn{color:#fff !important;background:none !important;font-weight:900}.cell.xm .ev.mini span,.cell.xm .ev.mini em,.cell.xm .more{color:#fff}
.cell.xm .chd::after{content:'🎄';font-size:clamp(14px,1.2vw,22px);order:1}
@keyframes e-pop{0%{transform:scale(.7) rotate(-6deg)}100%{transform:none}}
.e-tp{position:absolute;width:clamp(20px,2.1vw,40px);background:repeating-linear-gradient(180deg,#fff 0 38px,#d8d4cc 38px 40px);box-shadow:inset -5px 0 7px -4px rgba(0,0,0,.2),0 3px 8px rgba(0,0,0,.22);border-radius:0 0 3px 3px;transform-origin:50% 0;animation:e-tps 3.4s ease-in-out infinite}
@keyframes e-tps{0%,100%{transform:rotate(-1.4deg)}50%{transform:rotate(1.4deg)}}
.e-splat{position:absolute;background:radial-gradient(circle at 40% 35%,#fff 0 45%,#dcecf5 75%,#c3dcea);border-radius:50%;box-shadow:0 3px 8px rgba(30,50,80,.3)}
.e-bulb{animation:e-blink 1.2s steps(1) infinite}@keyframes e-blink{0%,100%{opacity:1}50%{opacity:.3}}
.e-disco{position:absolute;inset:0;mix-blend-mode:multiply;opacity:.6;animation:e-hue 2.4s linear infinite;background:radial-gradient(circle at 20% 30%,#ff5ea8,transparent 32%),radial-gradient(circle at 75% 22%,#4fd0ff,transparent 34%),radial-gradient(circle at 48% 78%,#ffe14d,transparent 36%),radial-gradient(circle at 88% 82%,#7dff8a,transparent 30%)}
@keyframes e-hue{to{filter:hue-rotate(360deg)}}
#elfbtn{padding:0;overflow:hidden;width:56px;background:#c9e4c6 url(elves/a-body.webp?v=${V}) 48% 13%/118px auto no-repeat}
.e-menu{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:8px}.e-menu .btn{white-space:normal;text-transform:none;letter-spacing:0;font-size:16px;min-height:52px;text-align:left}
@media (prefers-reduced-motion:reduce){.elf .bob,.elf .ll,.elf .lr,.elf .arm,.e-tp,.e-bulb,.e-disco{animation:none !important}}`;
document.head.appendChild(css);

const layer=document.createElement('div');layer.id='elves';layer.setAttribute('aria-hidden','true');layer.hidden=true;
const fx=document.createElement('div');layer.appendChild(fx);document.body.appendChild(layer);
const vw=()=>document.documentElement.clientWidth,vh=()=>innerHeight,sy=()=>scrollY;
const phone=()=>vw()<=820;
const rect=el=>{const r=el.getBoundingClientRect();return{x:r.left+scrollX,y:r.top+sy(),w:r.width,h:r.height,r:r.right+scrollX,b:r.bottom+sy()}};
function size(){layer.style.height=Math.max(vh(),document.querySelector('.app').offsetHeight)+'px';for(const e of[a,b])e.size()}

let gen=0,P={},playing=false;
const STOP={};
const wait=ms=>{const g=gen;return new Promise((ok,no)=>setTimeout(()=>g===gen?ok():no(STOP),ms))};
/* call fn(0..1) every frame */
const run=(ms,fn)=>{const g=gen,t0=performance.now();return new Promise((ok,no)=>{const f=()=>{if(g!==gen)return no(STOP);const t=Math.min(1,(performance.now()-t0)/ms);fn(t);t<1?requestAnimationFrame(f):ok()};requestAnimationFrame(f)})};
const ease=t=>t<.5?2*t*t:1-2*(1-t)*(1-t);

class Elf{
 constructor(n,ar,hand){this.n=n;this.ar=ar;this.hand=hand;this.x=-200;this.y=0;this.flip=false;
  const i=k=>'<img alt="" src="elves/'+n+'-'+k+'.webp?v='+V+'"',arm='<div class="arm">'+i('arm')+'><span class="prop"></span></div>';
  this.el=document.createElement('div');this.el.className='elf '+n;
  this.el.innerHTML='<div class="fl"><div class="bob"><i class="rope"></i>'+i('legl')+' class="ll">'+i('legr')+' class="lr">'+(n==='b'?arm:'')+i('body')+'>'+(n==='a'?arm:'')+'</div></div><div class="say"></div>';
  layer.appendChild(this.el);this.fl=this.el.querySelector('.fl');this.sayEl=this.el.querySelector('.say');this.propEl=this.el.querySelector('.prop')}
 size(){this.h=Math.max(150,Math.min(520,vh()*(phone()?.24:.32)));this.w=this.h*this.ar;this.el.style.width=this.w+'px';this.el.style.height=this.h+'px';this.set(this.x,this.y)}
 set(x,y){this.x=x;this.y=y;this.el.style.transform='translate('+(x-this.w/2).toFixed(1)+'px,'+(y-this.h).toFixed(1)+'px)'}
 dir(d){this.flip=this.n==='a'?d>0:d<0;this.fl.style.transform=this.flip?'scaleX(-1)':''}
 cls(c,on=true){c.split(' ').forEach(k=>this.el.classList.toggle(k,on));return this}
 calm(){this.cls('walk fly wave giggle dance steady',false);this.prop('');this.hush()}
 prop(t,s=.27){this.propEl.textContent=t;this.propEl.style.fontSize=this.h*s+'px'}
 say(t){chatter(this.n);const s=this.sayEl;s.textContent=t;s.style.setProperty('--dx','0px');const w=s.offsetWidth/2+8,dx=this.x-w<0?w-this.x:this.x+w>vw()?vw()-w-this.x:0;s.style.setProperty('--dx',dx+'px');const low=this.y-this.h-s.offsetHeight-14<0;s.style.bottom=low?'auto':'';s.style.top=low?'101%':'';s.classList.add('on')}
 hush(){this.sayEl.classList.remove('on')}
 async talk(t,ms=2600){this.say(t);await wait(ms);this.hush()}
 async walk(x,sp=.17){const x0=this.x,d=x-x0;if(Math.abs(d)<3)return;this.dir(d);this.cls('walk');await run(Math.abs(d)/sp,t=>this.set(x0+d*t,this.y));this.cls('walk',false)}
 async hop(x,y,ms=620){const x0=this.x,y0=this.y,up=Math.max(50,this.h*.5);if(x!==x0)this.dir(x-x0);await run(ms,t=>this.set(x0+(x-x0)*t,y0+(y-y0)*t-Math.sin(Math.PI*t)*up))}
 async fly(x,y,ms){whoosh();const x0=this.x,y0=this.y;if(Math.abs(x-x0)>5)this.dir(x-x0);this.cls('fly');await run(ms||Math.max(700,Math.hypot(x-x0,y-y0)*1.9),t=>{const k=ease(t);this.set(x0+(x-x0)*k,y0+(y-y0)*k)})}
 async go(x,y){if(Math.abs(y-this.y)<4)return this.walk(x);if(Math.abs(y-this.y)<this.h&&Math.abs(x-this.x)<this.h*1.6)return this.hop(x,y);await this.fly(x,y);this.cls('fly',false)}
 /* put the hand (not the feet) on a point */
 reach(px,py){const hx=(this.flip?1-this.hand[0]:this.hand[0])-.5;this.set(px-hx*this.w,py+(1-this.hand[1])*this.h)}
}
const a=new Elf('a',.5427,[.052,.286]),b=new Elf('b',.5175,[.956,.419]);

/* repaint whatever is currently pranked; the board redraws itself often, so this runs after every redraw */
const put=(el,t)=>{if(el&&el.textContent!==t)el.textContent=t};
const NAMES=['Jingles','Cocoa','Tinsel','Peppermint','Figgy','Gumdrop','Snowball','Sprinkles','Nutmeg','Twinkle'];
const JOBS=['Eat cookies','Feed reindeer','Sweep up glitter','Lick the spoons','Wrap the dog'];
window.elfPaint=()=>{
 if(P.days)document.querySelectorAll('#board .cell').forEach((c,i)=>{if(!P.days.has(i))return;c.classList.add('xm');c.classList.toggle('gr',(i+Math.floor(i/7))%2===1);put(c.querySelector('.dn'),'25')});
 if(P.head)document.querySelectorAll('.wkhd span').forEach(s=>put(s,'XMAS'));
 if(P.date){put($('dow'),'CHRISTMAS… AGAIN');put($('date'),'December 25')}
 if(P.names)document.querySelectorAll('#people .pill[data-m]').forEach((p,i)=>{if(i<P.names)put(p.lastElementChild,NAMES[i%NAMES.length])});
 if(P.jobs)document.querySelectorAll('#jobcard .jt b').forEach((e,i)=>{if(i<P.jobs)put(e,JOBS[i%JOBS.length])});
 if(P.tick)put(document.querySelector('#tk span'),P.tick);
 if(P.clock)put($('clock'),P.clock);
};
const floor=()=>phone()?sy()+vh()-6:document.querySelector('.app').offsetHeight-4;
const add=(html,st)=>{const d=document.createElement('div');d.className='efx';d.innerHTML=html;Object.assign(d.style,st||{});fx.appendChild(d);return d};
function clean(){
 fx.innerHTML='';window.elfHold=false;const bd=$('board');bd.style.transform=bd.style.transition=bd.style.transformOrigin='';
 a.calm();b.calm();const had=Object.keys(P).length;P={};if(had){B.tick();B.render()}
}
function stop(){gen++;playing=false;clean()}

/* ---------- things they draw on the photo (300 x 300 box) ---------- */
const RED='#d3202b',INK='#1f2340',GRN='#1e7a46';
const FACES=[
 {say:'It’s a masterpiece!',s:[[INK,9,'M150 75C80 75 48 125 50 178C52 240 100 278 150 278C205 278 250 238 250 178C250 122 218 75 150 75'],[RED,11,'M62 118C70 60 110 14 170 12C196 12 222 30 246 62M246 62C230 60 214 58 204 60C222 80 232 100 238 122'],[INK,11,'M46 122C90 98 206 98 254 122'],[INK,14,'M112 158V172'],[INK,14,'M188 158V172'],[RED,16,'M144 190C150 184 160 188 156 196C152 202 142 198 144 190'],[INK,9,'M150 212C130 196 104 204 92 216C80 226 66 218 72 206M150 212C170 196 196 204 208 216C220 226 234 218 228 206'],[INK,9,'M108 236C130 258 172 258 194 236']]},
 {say:'Looks just like you!',s:[[INK,9,'M150 100C100 100 84 146 92 190C98 236 122 280 150 280C178 280 202 236 208 190C216 146 200 100 150 100'],[INK,10,'M118 108C104 76 82 66 56 64M96 80C92 58 90 40 94 20M72 66C62 52 54 42 40 34'],[INK,10,'M182 108C196 76 218 66 244 64M204 80C208 58 210 40 206 20M228 66C238 52 246 42 260 34'],[INK,8,'M112 160C112 144 134 144 134 160C134 174 112 174 112 160'],[INK,8,'M166 156C166 134 196 134 196 156C196 178 166 178 166 156'],[INK,12,'M124 162V163'],[INK,12,'M178 158V159'],[RED,20,'M136 216C136 200 164 200 164 216C164 232 136 232 136 216M144 214H156'],[INK,8,'M122 246C138 262 162 262 178 246']]},
 {say:'Nailed it!',s:[[INK,9,'M150 62C86 62 52 108 52 166C52 230 96 274 150 274C204 274 248 230 248 166C248 108 214 62 150 62'],[GRN,10,'M74 92L56 50L94 72L104 24L132 62L152 14L172 62L200 24L208 72L246 50L228 92'],[INK,9,'M74 150C74 112 138 112 138 150C138 188 74 188 74 150'],[INK,9,'M162 150C162 112 226 112 226 150C226 188 162 188 162 150M138 148C146 142 154 142 162 148'],[INK,15,'M116 154V156'],[INK,15,'M182 146V148'],[INK,9,'M96 212C124 232 176 232 204 212'],[RED,10,'M140 228C138 262 176 264 176 226M158 230V246']]}
];
const LS={face:-1};

/* ---------- the pranks ---------- */
const PR={
 face:{name:'🖍️ Draw a face on the photo',ok:()=>$('ytdock').hidden,at:'photo',async go(){
  const r=rect($('photo')),s=Math.min(r.w,r.h)*.86,ox=r.x+(r.w-s)/2,oy=r.y+(r.h-s)/2,F=FACES[LS.face=(LS.face+1)%FACES.length];window.elfHold=true;
  const box=add('<svg viewBox="0 0 300 300" width="'+s+'" height="'+s+'" fill="none" stroke-linecap="round" stroke-linejoin="round" style="overflow:visible"></svg>',{left:ox+'px',top:oy+'px'}),svg=box.firstChild;
  a.say('Shhh… keep a lookout!');b.dir(1);b.prop('🖍️',.2);
  b.cls('fly steady');const s0={x:b.x,y:b.y},hx=ox-20,hy=oy+s*.3;b.reach(hx,hy);const e0={x:b.x,y:b.y};b.set(s0.x,s0.y);await b.fly(e0.x,e0.y,1300);b.dir(1);a.hush();
  const mk=(d,c,w)=>{const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',d);p.setAttribute('stroke',c);p.setAttribute('stroke-width',w);svg.appendChild(p);return p};
  for(const [c,w,d] of F.s)for(const seg of d.split(/(?=M)/)){
   spray();const h=mk(seg,'#fff',w+7),p=mk(seg,c,w),L=p.getTotalLength();for(const q of[h,p]){q.style.strokeDasharray=L+1;q.style.strokeDashoffset=L+1}
   const q0=p.getPointAtLength(0),bx=b.x,by=b.y;b.reach(ox+q0.x/300*s,oy+q0.y/300*s);const tx=b.x,ty=b.y;
   await run(170,t=>b.set(bx+(tx-bx)*t,by+(ty-by)*t));
   await run(Math.max(140,L*3.4),t=>{const l=L*t,q=p.getPointAtLength(l);h.style.strokeDashoffset=p.style.strokeDashoffset=L*(1-t);b.reach(ox+q.x/300*s,oy+q.y/300*s)});
  }
  b.cls('steady',false);b.prop('');const side=Math.max(b.w*.6,r.x-b.w*.55);await b.fly(side,floor(),1400);b.cls('fly',false);b.dir(1);
  b.say(F.say);a.cls('giggle');await wait(3500);b.hush();a.cls('giggle',false);await linger(STAY);
  await a.talk('Quick, somebody’s coming!',1800);await run(700,t=>{box.style.opacity=1-t})}},

 days:{name:'🎄 Make every day Christmas',cal:1,at:'board',async go(){
  const cs=[...document.querySelectorAll('#board .cell')].map(rect);P.days=new Set();
  a.say('I wish it was Christmas every day…');await wait(2300);a.hush();b.say('Hold my cocoa.');await wait(1500);b.hush();a.prop('✨',.3);
  const rows=Math.ceil(cs.length/7);
  for(let w=0;w<rows;w++){const l=cs[w*7],r=cs[w*7+6],ltr=w%2===0,y=Math.min(l.y+l.h*.55+a.h*.5,floor()),x0=ltr?l.x:r.r,x1=ltr?r.r:l.x;
   await a.fly(x0,y,w?320:1100);a.dir(ltr?1:-1);
   await run(1250,t=>{a.set(x0+(x1-x0)*t,y);let ch=false;for(let d=0;d<7;d++){const i=w*7+d,m=cs[i].x+cs[i].w/2;if((ltr?a.x>=m:a.x<=m)&&!P.days.has(i)){P.days.add(i);ch=true}}if(ch)elfPaint()})}
  for(let i=0;i<cs.length;i++)P.days.add(i);P.head=P.date=true;P.tick='MERRY CHRISTMAS! ★ MERRY CHRISTMAS AGAIN! ★ TOMORROW IS ALSO CHRISTMAS! ★ SO IS THURSDAY!';elfPaint();
  a.prop('');await a.fly(vw()*.25,floor(),900);a.cls('fly',false);a.cls('dance');b.cls('dance');a.say('Best. Calendar. Ever.');await wait(4000);a.hush();a.cls('dance',false);b.cls('dance',false);
  await linger(STAY);await b.talk('Fine… back to boring numbers.',2000)}},

 names:{name:'🏷️ Give everyone elf names',at:'people',async go(){
  const ps=[...document.querySelectorAll('#people .pill[data-m]')].map(rect).filter(r=>r.x+r.w/2<vw()),y0=ps[0].b+a.h*.86;P.names=0;b.say('They need better names.');await a.fly(ps[0].x,y0,1200);b.hush();a.prop('🏷️',.22);
  for(let i=0;i<ps.length;i++){await a.hop(ps[i].x+ps[i].w/2,y0,420);P.names=i+1;elfPaint()}
  P.names=99;elfPaint();a.prop('');await a.fly(vw()*.4,floor(),1200);a.cls('fly',false);a.cls('wave');a.say('Hello, '+pick(NAMES.slice(0,6))+'!');await wait(3000);a.hush();a.cls('wave',false);await linger(STAY)}},

 jobs:{name:'🍪 Rewrite the chore chart',at:'jobcard',async go(){
  const js=[...document.querySelectorAll('#jobcard .jr')].map(rect);P.jobs=0;a.say('These chores are no fun at all.');await b.fly(js[0].x,js[0].y+b.h*.6,1200);a.hush();b.prop('✏️',.2);
  for(let i=0;i<js.length;i++){await b.hop(js[i].x+js[i].w*.35,Math.min(js[i].y+b.h*.7,floor()),480);await wait(260);P.jobs=i+1;elfPaint()}
  b.prop('');await b.fly(rect($('jobcard')).x-b.w*.4,floor(),900);b.cls('fly',false);b.dir(1);b.say('Much better.');a.cls('giggle');await wait(3000);b.hush();a.cls('giggle',false);await linger(STAY)}},

 flip:{name:'🙃 Turn the calendar upside down',at:'board',async go(){
  const bd=$('board'),r=rect(bd);a.say('Is this thing crooked?');await b.go(r.x+r.w*.72,floor());await a.go(r.x+r.w*.2,floor());a.hush();
  bd.style.transition='transform .5s cubic-bezier(.3,1.9,.6,1)';b.cls('giggle');for(const d of[1.5,-2,3]){bd.style.transform='rotate('+d+'deg)';await wait(650)}
  b.say('A little more…');await wait(1200);b.hush();b.cls('giggle',false);
  bd.style.transition='transform 1.6s cubic-bezier(.6,-.2,.3,1.25)';bd.style.transform='rotate(180deg) scale(.94)';await wait(1900);
  a.say('Uh oh.');await wait(2000);a.hush();b.say('Nobody will notice.');await wait(2600);b.hush();await linger(STAY_SHORT);a.cls('giggle');
  bd.style.transition='transform 1.5s cubic-bezier(.5,0,.3,1.2)';bd.style.transform='rotate(360deg)';await wait(1700)}},

 snow:{name:'❄️ Snowball fight',async go(){
  const y=floor();await Promise.all([a.go(vw()*.1,y),b.go(vw()*.9,y)]);a.dir(1);b.dir(-1);a.flip=false;a.dir(1);a.say('Snowball fight!');await wait(1500);a.hush();
  for(let i=0;i<21;i++){const e=i%2?b:a,o=i%2?a:b,hit=i%8===4;e.cls('wave');const s=vh()*(phone()?.045:.05),x0=e.x+(e===a?1:-1)*e.w*.4,y0=e.y-e.h*.65,
    tx=hit?o.x:R(vw()*.2,vw()*.8),ty=hit?o.y-o.h*.6:sy()+R(vh()*.2,vh()*.7),ball=add('',{width:s+'px',height:s+'px',left:0,top:0});ball.className='e-splat';
   await run(620,t=>{ball.style.transform='translate('+(x0+(tx-x0)*t-s/2)+'px,'+(y0+(ty-y0)*t-Math.sin(Math.PI*t)*vh()*.18-s/2)+'px) rotate('+t*500+'deg)'});ball.remove();splat();e.cls('wave',false);
   for(let k=0;k<13;k++){const g=k?R(.15,.6):2.1,z=s*g,q=add('',{width:z+'px',height:z*R(.85,1.1)+'px',left:tx-z/2+(k?R(-2,2)*s:0)+'px',top:ty-z/2+(k?R(-1.7,1.7)*s:0)+'px'});q.className='e-splat';
    q.animate([{transform:'scale(.3)'},{transform:'scale(1)',offset:.03},{transform:'none',opacity:1,offset:.6},{transform:'translateY('+R(40,140)+'px) scaleY(1.4)',opacity:0}],{duration:R(32000,42000),fill:'forwards'})}
   if(hit){o.cls('giggle');o.say(i===4?'Hey!':i===12?'My hat!':'Okay, you win!');await wait(1200);o.hush();o.cls('giggle',false)}
   await wait(180)}
  await linger(30)}},

 tp:{name:'🧻 Toilet paper the board',at:'board',async go(){
  const r=rect($('board')),n=phone()?6:11,top=r.y;a.say('Special delivery!');await b.fly(r.x+20,top+b.h*.8,1300);a.hush();b.prop('🧻',.26);const st=[];
  for(let i=0;i<n;i++){const x=r.x+(i+.5)/n*r.w;await b.fly(x,top+b.h*R(.75,1),330);const d=add('',{left:x-14+'px',top:top-4+'px',height:R(.35,.92)*Math.min(r.h,vh())+'px',animationDelay:-R(0,3)+'s'});d.className='e-tp';st.push(d);
   d.animate([{clipPath:'inset(0 -10px 100% -10px)'},{clipPath:'inset(0 -10px -10px -10px)'}],{duration:900,easing:'ease-in'})}
  b.prop('');await b.fly(vw()*.5,floor(),1200);b.cls('fly',false);b.cls('giggle');a.cls('giggle');b.say('So festive.');await wait(2800);b.hush();a.calm();b.calm();await linger(STAY);
  await a.talk('Okay, okay, cleaning up!',1500);for(const d of st){d.animate([{transform:'none'},{transform:'translateY(110vh) rotate(20deg)'}],{duration:900,easing:'ease-in',fill:'forwards'});await wait(110)}await wait(800)}},

 lights:{name:'💡 Hang Christmas lights',at:'board',async go(){
  const r=rect($('board')),sw=phone()?3:6,n=sw*6,dip=Math.min(70,vh()*.07),pt=t=>{const u=t*sw%1;return[t*r.w,8+Math.sin(Math.PI*u)*dip]};
  const col=['#ff3b3b','#ffd23b','#37c66b','#3ba7ff','#ff6fd0'];let d='M0 8';for(let i=1;i<=sw*14;i++){const q=pt(Math.min(.99999,i/(sw*14)));d+='L'+q[0].toFixed(1)+' '+q[1].toFixed(1)}
  const box=add('<svg width="'+r.w+'" height="'+(dip+50)+'" style="overflow:visible"><path d="'+d+'" fill="none" stroke="#1d5a38" stroke-width="4"/>'+Array.from({length:n},(_,i)=>{const q=pt((i+.5)/n);return '<g class="e-bulb" style="animation-delay:'+(-(i%3)*.4)+'s"><circle cx="'+q[0]+'" cy="'+(q[1]+13)+'" r="17" fill="'+col[i%5]+'" opacity=".35"/><ellipse cx="'+q[0]+'" cy="'+(q[1]+13)+'" rx="7" ry="10" fill="'+col[i%5]+'" stroke="rgba(0,0,0,.25)"/></g>'}).join('')+'</svg>',{left:r.x+'px',top:r.y-6+'px'});
  box.style.clipPath='inset(-30px 100% -30px -30px)';b.say('Needs more sparkle.');await a.fly(r.x,r.y+a.h*.8,1200);b.hush();a.dir(1);
  await run(4200,t=>{a.set(r.x+r.w*t,r.y+a.h*.8+Math.sin(t*sw*Math.PI)*8);box.style.clipPath='inset(-30px '+(100-t*103)+'% -30px -30px)'});
  await a.fly(vw()*.6,floor(),1300);a.cls('fly',false);a.say('Ta-da!');a.cls('wave');await wait(3000);a.calm();await linger(STAY);await run(900,t=>{box.style.opacity=1-t})}},

 clock:{name:'🕐 Break the clock',at:'clock',async go(){
  const r=rect($('clock'));b.say('What does this button do?');await a.fly(r.x+r.w+a.w*.25,Math.max(r.b+a.h*.35,a.h+4),1300);b.hush();a.cls('giggle');
  for(let i=0;i<26;i++){clk();P.clock=Math.ceil(R(0,12))+':'+String(Math.floor(R(0,60))).padStart(2,'0');elfPaint();await wait(90+i*4)}
  P.clock='🍪:30';elfPaint();a.cls('giggle',false);a.say('It’s cookie thirty!');await wait(3200);a.hush();await a.fly(vw()*.35,floor(),1200);a.cls('fly',false);await linger(STAY_SHORT)}},

 news:{name:'📣 Take over the ticker',cal:1,at:'tk',async go(){
  const r=rect($('tk'));await b.fly(r.x+r.w*.5,r.b+b.h*.9,1200);b.prop('📣',.24);
  P.tick='BREAKING ELF NEWS ★ COOKIE JAR FOUND EMPTY ★ NO SUSPECTS ★ REINDEER SEEN ON ROOF ★ '+NAMES[1].toUpperCase()+' IS ON THE NICE LIST… BARELY ★ SEND MARSHMALLOWS';elfPaint();
  b.say('Breaking news!');await wait(2600);b.hush();b.prop('');await b.fly(vw()*.7,floor(),1100);b.cls('fly',false);a.cls('giggle');await wait(2000);a.calm();await linger(STAY)}},

 /* a one-time special: never in the menu or the random rotation */
 graf:{name:'Graffiti',once:1,at:'board',async go(){
  try{await Promise.race([document.fonts.load('40px ElfPaint'),wait(3000)])}catch(e){if(e===STOP)throw e}
  const r=rect($('board')),h=Math.min(r.h,vh()-(r.y-sy())),lines=phone()?['HOLLAND','FARTED,','I CAN','SMELL IT']:['HOLLAND FARTED,','I CAN SMELL IT'],COL=['#ff2e88','#19b5fe','#ffd400','#3ddc55','#ff7a1a'];
  const box=add(lines.map(l=>'<div>'+[...l].map(c=>c===' '?'&nbsp;':'<span>'+c+'</span>').join('')+'</div>').join(''));box.classList.add('e-graf');
  box.style.fontSize='100px';const fs=100*Math.min(r.w*.94/box.offsetWidth,h*.8/box.offsetHeight);box.style.fontSize=fs+'px';
  box.style.left=r.x+(r.w-box.offsetWidth)/2+'px';box.style.top=r.y+(h-box.offsetHeight)/2+'px';
  const ls=[...box.querySelectorAll('span')];ls.forEach((e,i)=>e.style.color=COL[i%COL.length]);
  a.say('Do you smell that?');b.cls('giggle');await wait(2600);a.hush();b.cls('giggle',false);b.say('Pee-yew! Tell everyone!');await wait(2000);b.hush();
  a.prop('🎨',.24);let i=0;
  for(const e of ls){const q=rect(e),x0=a.x,y0=a.y;a.cls('fly steady');a.dir(-1);a.reach(q.x+q.w*.6,q.y+q.h*.5);const x1=a.x,y1=a.y;
   await run(i?230:1200,t=>a.set(x0+(x1-x0)*ease(t),y0+(y1-y0)*ease(t)));e.classList.add('on');spray();
   if(i%2===0){const w=Math.max(4,fs*.045),d=add('',{left:q.x+q.w*R(.35,.6)+'px',top:q.y+q.h*.78+'px',width:w+'px',height:fs*R(.25,.6)+'px',background:COL[i%COL.length]});d.className='e-drip';d.animate([{transform:'scaleY(0)'},{transform:'none'}],{duration:3500,easing:'ease-out'})}
   i++;await wait(230)}
  a.cls('steady',false);a.prop('');await a.fly(vw()*.3,floor(),1300);a.cls('fly',false);a.cls('giggle');b.cls('giggle');b.say('Hi, Holland!');await wait(4000);b.hush();a.say('Somebody open a window!');await wait(3000);a.calm();b.calm();
  await linger(STAY);await a.talk('Quick, scrub it off!',2000);await run(1200,t=>{fx.style.opacity=1-t}).finally(()=>{fx.style.opacity=''})}},

 music:{name:'🎶 Put on Christmas music',at:'board',ok:()=>!B.musicOn(),async go(){
  a.say('Christmas music, weirdos!');await b.fly(vw()*.7,floor(),1100);b.dir(-1);b.say('Let’s dance!');a.cls('giggle');b.cls('giggle');
  B.playList('xmas');await wait(4000);a.cls('giggle',false);b.cls('giggle',false);a.hush();b.hush();
  if(!B.musicOn()){await a.talk('The music is broken!',2200);return}
  a.cls('dance');b.cls('dance');await wait(6000);a.calm();b.calm();b.say('Merry Christmas!');await wait(2400);b.hush()}},

 dance:{name:'🪩 Dance party',async go(){
  const y=floor();await Promise.all([a.go(vw()*.42,y),b.go(vw()*.58,y)]);const d=add('',{});d.className='e-disco';a.say('Dance break!');a.cls('dance');b.cls('dance');await wait(1500);a.hush();
  for(let i=0;i<66;i++){bells();const e=i%2?a:b;e.dir(i%4<2?1:-1);const m=add(pick(['🎵','🎶','❄️','⭐','🍬']),{left:R(vw()*.1,vw()*.9)+'px',top:y-20+'px',fontSize:R(26,56)+'px'});m.animate([{transform:'none',opacity:1},{transform:'translate('+R(-80,80)+'px,-'+vh()*.8+'px) rotate('+R(-180,180)+'deg)',opacity:0}],{duration:3200,fill:'forwards'}).onfinish=()=>m.remove();
   const q=i%16,s=i%32<16?1:-1;if(q===6)a.hop(a.x+s*vw()*.14,y,700).catch(()=>{});if(q===7)await b.hop(b.x-s*vw()*.14,y,700);else await wait(560)}
  a.calm();b.calm();b.say('Whew!');await wait(1500)}}
};
const avail=k=>{const p=PR[k];return(!p.cal||document.querySelector('#board .cell'))&&(!p.ok||p.ok())};
const busy=()=>document.hidden||$('scrim').classList.contains('open')||document.querySelector('.pe')||['INPUT','TEXTAREA','SELECT'].includes((document.activeElement||{}).tagName);

/* anyone left dangling after an interruption slides down to the floor */
const land=()=>Promise.all([a,b].map(async e=>{const f=floor();if(Math.abs(e.y-f)<9||(!phone()&&Math.abs(e.y-rect($('jobcard')).y-4)<9))return;await e.fly(e.x,f,900);e.cls('fly',false)}));

async function play(k,byHand){
 const p=PR[k];stop();
 if(byHand){if(p.cal||p.at==='board')B.home();const t=p.at&&$(p.at);if(t&&phone())t.scrollIntoView({block:'center'})}
 size();if(!avail(k))return;
 playing=true;const f=floor();for(const [e,x] of[[a,.2],[b,.8]])if(e.y<sy()||Math.abs(e.y-f)>vh()||e.x<0)e.set(vw()*x,f);
 try{await wait(byHand?350:50);await land();await p.go();playing=false;clean()}catch(e){if(e===STOP)return;console.warn('elf slipped',e);stop()}
 later();wander();
}

/* ---------- in between: strolling, dangling, chatting ---------- */
function sleeps(){const n=new Date(),d=25-n.getDate();return d>1?d+' more sleeps!':d===1?'One more sleep!':d===0?'Merry Christmas!':'Is it Christmas yet?'}
const LINES=['Psst… got cookies?','I smell cocoa.','Act natural.','Santa says hi.','You didn’t see anything.','Who ate my candy cane?','I’m on the nice list. Mostly.','Boop.','Is anyone looking?',
 'Look at those puppies, I want to ride one like a horse!','Brooklyn made a mess sewing.','Santa likes clean houses, Brighton and Holland should clean.','Wow! Annie is CUTE! Think she’s into elves?','Throw on some Christmas music, weirdos!'];
/* go through every line once, in random order, before repeating any */
let said=[];const line=()=>{if(!said.length)said=[...LINES].sort(()=>Math.random()-.5);return said.pop()};
const readMs=t=>Math.max(3000,1500+t.length*75);
async function wander(){
 if(still)return;
 try{await land();for(;;)await stroll()}catch(e){if(e!==STOP)console.warn(e)}
}
/* leave the prank up for everyone to find while the two of them stroll about */
async function linger(sec){const end=performance.now()+sec*1000;
 if(still)return wait(sec*1000);
 a.calm();b.calm();await land();
 while(end-performance.now()>30000)await stroll();
 await wait(Math.max(0,end-performance.now()))}
async function stroll(){
  await wait(R(2500,6000));if(busy())return;size();
  const e=pick([a,b]),o=e===a?b:a,f=floor(),m=e.w*.6,j=rect($('jobcard')),k=Math.random();
  let x=R(m,vw()-m);if(Math.abs(x-o.x)<e.w*1.1&&Math.abs(o.y-f)<9)x=x<vw()/2?x+e.w*1.4:x-e.w*1.4;
  if(k<.5||phone())await e.go(x,f);
  else if(k<.68)await e.go(R(j.x+m,j.r-m),j.y+4);
  else if(k<.84){await e.fly(x,-10,1500);await e.fly(x,e.h*R(1.1,1.7),1300);e.cls('wave');{const t=line();await e.talk(t,readMs(t))};e.cls('wave',false);await wait(1500);await e.fly(x,f,1500);e.cls('fly',false)}
  else{await e.hop(e.x,e.y);await e.hop(e.x,e.y)}
  if(Math.random()<.55){e.cls(pick(['wave','giggle']));{const t=Math.random()<.2?sleeps():line();await e.talk(t,readMs(t))};e.cls('wave giggle',false)}
  await wait(R(5000,11000));
}
let bag=[],timer=0;
function later(first){clearTimeout(timer);if(still)return;timer=setTimeout(()=>{if(layer.hidden)return;if(busy()||playing)return later(true);
 if(!bag.length)bag=Object.keys(PR).filter(k=>!PR[k].once).sort(()=>Math.random()-.5);
 const i=bag.findIndex(avail);if(i<0){bag=[];return later()}play(bag.splice(i,1)[0])},first?15000:R(...PRANK_EVERY)*1000)}

/* ---------- on and off ---------- */
const season=()=>new Date().getMonth()===11,diner=()=>!!(window.Diner&&Diner.on()),on=()=>season()&&B.S.elves!==false&&B.S.elves!==new Date().getFullYear()&&!diner(); /* S.elves = a year means they went home for that year and return the next December */ /* during burger night they sit in the booth instead (diner.js) */
function sync(){const want=on();if(want===!layer.hidden)return;
 if(want){layer.hidden=false;size();const f=floor();a.set(-a.w,f);b.set(vw()+b.w,f);
  if(still){a.set(vw()*.1,f);b.set(vw()*.9,f)}
  else{(async()=>{try{await Promise.all([a.walk(vw()*.16),b.walk(vw()*.62)]);a.cls('wave');await a.talk('We’re baaack!',2600);a.cls('wave',false);wander()}catch(e){}})();later(true)}}
 else{clearTimeout(timer);stop();layer.hidden=true}}
setInterval(sync,2000);sync();
window.elfSeason=()=>season()||diner();B.render();

function menu(){const o=on();
 if(diner()){const gm=Diner.mode()==='game';B.open('<h2>'+(gm?'Game night':'Burger night')+'</h2><p style="color:var(--mute);margin-top:-6px">The elves will keep '+(gm?'playing with Dave':'eating')+' until you send them back to work.</p><div class="acts"><button type="button" class="btn" id="dnsw">'+(gm?'🍔 Burger night':'🎲 Game night')+'</button><button type="button" class="btn" id="ecl">Close</button><button type="button" class="btn" id="esnd">'+(sndOn?'Mute elf sounds':'Turn elf sounds on')+'</button><button type="button" class="btn pri" id="dnoff">Back to the normal board</button></div>');
  $('ecl').onclick=B.close;$('esnd').onclick=()=>{sndOn=!sndOn;try{localStorage.setItem('elf-sound',sndOn?'1':'0')}catch(e){}B.close()};$('dnsw').onclick=()=>{B.close();Diner.set(gm?true:'game')};$('dnoff').onclick=()=>{B.close();Diner.set(false);sync()};return}
 B.open('<h2>The elves</h2><p style="color:var(--mute);margin-top:-6px">'+(o?'Pick some mischief, or leave them alone and they’ll find their own every few minutes. Tap the board to put things back.':'They’re napping at the North Pole.')+'</p>'+(o?'<div class="e-menu">'+Object.entries(PR).filter(([,p])=>!p.once).map(([k,p])=>'<button type="button" class="btn" data-prank="'+k+'">'+p.name+'</button>').join('')+'</div>':'')+'<div class="acts"><button type="button" class="btn del" id="eoff">'+(o?'Send them home':'Bring them back')+'</button>'+(window.Diner?'<button type="button" class="btn" id="dnon">🍔 Burger night</button><button type="button" class="btn" id="gmon">🎲 Game night</button>':'')+(B.musicOn()?'<button type="button" class="btn" id="emus">Stop the music</button>':'')+'<button type="button" class="btn" id="esnd">'+(sndOn?'Mute elf sounds':'Turn elf sounds on')+'</button><button type="button" class="btn" id="ecl">Close</button></div>');
 $('ecl').onclick=B.close;if($('gmon'))$('gmon').onclick=()=>{B.close();Diner.set('game');sync()};if($('dnon'))$('dnon').onclick=()=>{B.close();Diner.set(true);sync()};if($('emus'))$('emus').onclick=()=>{B.close();B.stopMusic()};$('esnd').onclick=()=>{sndOn=!sndOn;try{localStorage.setItem('elf-sound',sndOn?'1':'0')}catch(e){}B.close()};$('eoff').onclick=()=>{B.S.elves=!o;B.save();B.close();sync()};
 $('modal').querySelectorAll('[data-prank]').forEach(x=>x.onclick=()=>{B.close();play(x.dataset.prank,true)})}
document.addEventListener('click',e=>{
 if(e.target.closest('#elfbtn'))return menu();
 if(playing&&!e.target.closest('#scrim'))setTimeout(()=>{if(playing){stop();later();wander()}},0)});
document.addEventListener('keydown',e=>{if(playing&&!e.target.closest('#scrim')&&!['Shift','Control','Alt','Meta'].includes(e.key)){stop();later();wander()}});
addEventListener('resize',()=>{if(layer.hidden)return;const was=playing;if(!phone()){stop();size();const f=floor();a.set(Math.min(a.x,vw()-a.w),f);b.set(Math.min(b.x,vw()-b.w),f);if(was)later();wander()}});
window.elfPlay=play;
/* play the graffiti once per screen, only until this moment */
const ONCE=Date.parse('2026-12-24T08:05:00-07:00');
if(!still&&Date.now()<ONCE){let seen;try{seen=localStorage.getItem('elf-graf2')}catch(e){}
 if(!seen){const go=()=>{if(Date.now()>ONCE)return;if(layer.hidden||busy()||playing)return setTimeout(go,2000);try{localStorage.setItem('elf-graf2','1')}catch(e){}play('graf',true)};setTimeout(go,6000)}}
})();
