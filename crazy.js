/* Crazy colors + flashing lights. Painted on top only, saves nothing.
   To take it down: remove this file and its script tag in index.html.
   Every light blinks slower than twice a second on purpose: faster than three a second can trigger seizures. */
(()=>{
const root=document.documentElement;if(!document.querySelector('.top'))return;
const C=['#ff4fa3','#ff8a1f','#ffe11a','#5df03c','#1fe5f0','#5fb0ff','#c98bff'];
const RB='#ff2d8f,#ff7a00,#ffe600,#2bea3a,#00d9ff,#5a5cff,#d53cff,#ff2d8f';
/* calendar squares: seven colors, shifted every week so no two neighbors match */
let cells='';for(let r=1;r<=6;r++)for(let d=1;d<=7;d++)cells+='.crazy.crazy .wk:nth-child('+r+') .cell:nth-last-child('+(8-d)+'){background:'+C[(d+r*3)%7]+'}\n';
const css=document.createElement('style');css.textContent=`
#czbg{position:fixed;top:0;left:0;height:100%;width:300vw;z-index:-1;pointer-events:none;background:linear-gradient(100deg,${RB}) 0 0/150vw 100%;animation:cz-slide 14s linear infinite;will-change:transform}
@keyframes cz-slide{to{transform:translateX(-150vw)}}
.crazy .app{padding:clamp(24px,1.9vw,38px)}
.crazy .top.card{background:linear-gradient(100deg,#3a0ca3,#b5179e 35%,#f72585 50%,#7209b7 70%,#0b3fd1);border:4px solid #ffe600;box-shadow:0 0 26px rgba(255,230,0,.8)}
.crazy .top .hey{color:#ffe600}.crazy .top .dow{color:#7dfcff}.crazy .top .date{color:#fff}.crazy .top .date::after{background:#ff7a00}
.crazy .top .wxs,.crazy .top .wxs span,.crazy .top .cond{color:#fff}.crazy .top .wxs b,.crazy .top .wxsay{color:#ffe600}
.crazy .top .clock{background:linear-gradient(100deg,#ffe600,#7dff5a,#5ff4ff,#fff,#ffb3e0,#ffe600) 0 0/300% 100%;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:cz-pan 6s linear infinite}
@keyframes cz-pan{to{background-position:-300% 0}}
.crazy .ny-cd{background:linear-gradient(100deg,#ffe600,#5df03c,#1fe5f0);color:#1c0b4a}
.crazy .board.card{background:#2a0b66;border:4px solid #00e5ff;box-shadow:0 0 26px rgba(0,229,255,.8)}
.crazy .bar{border-color:#d53cff}
.crazy .mname,.crazy .bigm span,.crazy .mtag{color:#ffe600}.crazy .mname span{color:#1fe5f0}
.crazy .bigm b{background:linear-gradient(95deg,#ff4fa3,#ff8a1f 25%,#ffe11a 45%,#5df03c 62%,#1fe5f0 80%,#c98bff);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
.crazy .bigm b::after{display:none}
.crazy .wkhd span:nth-child(n){color:#fff}
.crazy .cell{border:2px solid rgba(255,255,255,.75);border-radius:14px}.crazy .cell.out{opacity:.8}
${cells}
.crazy .cell .dn,.crazy .cell .dn:is(*),.crazy .wk.cur .dn,.crazy .cell .more,.crazy .cell .mtag,.crazy .cell .empty,.crazy .wk.cur .empty,.crazy .ev.mini :is(span,em){color:#1c0b4a}
.crazy .cell .ev.mini i{box-shadow:0 0 0 2px #fff}
.crazy .wk.cur .add{color:#1c0b4a;border-color:#1c0b4a}
.crazy .wk.cur .cell{border-color:#fff}
.crazy .cell.today .dn,.crazy .wk.cur .cell.today .dn{background:#1c0b4a;color:#ffe600}.crazy .cell.today .chd::after{color:#1c0b4a}
.crazy .wk .cell.today{border:5px solid #fff;animation:cz-today 1.2s steps(1) infinite}
@keyframes cz-today{0%{border-color:#fff}50%{border-color:#e5007d}}
.crazy .board .view,.crazy .board.view{background:#fff3b0;flex:1}
.crazy .bar .lnk{color:#ffe600;text-decoration-color:#ff2d8f}.crazy .sample{color:#7dfcff}
.crazy.crazy .cell[data-day="2026-12-31"] :is(.dn,.more),.crazy.crazy .cell[data-day="2026-12-31"] .mini :is(span,em){color:#1c0b4a}
.crazy.crazy .cell.today[data-day] .dn{color:#ffe600}
.crazy .ticker{background:linear-gradient(90deg,#e5007d,#6a00f4,#0050ff,#6a00f4,#e5007d);border-color:#ffe600}.crazy .ticker span{color:#ffe600}
.crazy .photo.card{border:9px solid transparent;background:linear-gradient(#8ed0da,#8ed0da) padding-box,linear-gradient(135deg,${RB}) border-box;box-shadow:0 0 26px rgba(255,45,143,.85)}
.crazy .people{overflow-y:hidden}.crazy .people .pill:not(.gear){box-shadow:inset 0 0 0 2px #fff}
.crazy .nav .tab{border:3px solid #fff;color:#1c0b4a}
${C.map((c,i)=>'.crazy .nav .tab:nth-child('+(i+1)+'){background:'+c+'}').join('')}
.crazy .nav .tab.on{background:#1c0b4a;color:#ffe600;border-color:#ffe600}
#czl,#czl *{pointer-events:none}
#czl{position:fixed;inset:0;z-index:8;overflow:hidden}
/* chasing bulbs around the edge: three sets take turns */
#czl .set{position:absolute;inset:0;opacity:.28;animation:cz-on 1.8s steps(1) infinite}
@keyframes cz-on{0%{opacity:1}34%{opacity:.28}}
#czl .set i{position:absolute;width:16px;height:16px;margin:-8px;border-radius:50%;border:1px solid rgba(28,11,74,.55);background:radial-gradient(circle at 40% 35%,#fff 0 22%,var(--b) 60%);box-shadow:0 0 12px 4px var(--b)}
/* colored party lights in the corners, fading in and out in turn */
#czl .spot{position:absolute;width:46vw;height:46vw;margin:-23vw;border-radius:50%;background:radial-gradient(circle,var(--b),transparent 66%);opacity:0;animation:cz-spot 2.4s ease-in-out infinite}
@keyframes cz-spot{0%,50%,100%{opacity:0}25%{opacity:.5}}
@media (max-width:820px){.crazy .app{padding:20px 18px}#czl .set i{width:11px;height:11px;margin:-5px}#czl .spot{width:90vw;height:90vw;margin:-45vw}}
@media (prefers-reduced-motion:reduce){#czbg,#czl *,.crazy .top .clock,.crazy .wk .cell.today{animation:none!important}#czl .set{opacity:1}}
`;
document.head.appendChild(css);root.classList.add('crazy');
const bg=document.createElement('div');bg.id='czbg';
const L=document.createElement('div');L.id='czl';L.setAttribute('aria-hidden','true');
function lights(){
 const W=innerWidth,H=innerHeight,small=W<=820,e=small?8:12,gap=small?46:58,sets=['','',''];
 const nx=Math.round((W-2*e)/gap),ny=Math.round((H-2*e)/gap),P=[];
 for(let i=0;i<nx;i++)P.push([e+i*(W-2*e)/nx,e]);
 for(let i=0;i<ny;i++)P.push([W-e,e+i*(H-2*e)/ny]);
 for(let i=0;i<nx;i++)P.push([W-e-i*(W-2*e)/nx,H-e]);
 for(let i=0;i<ny;i++)P.push([e,H-e-i*(H-2*e)/ny]);
 P.forEach((p,i)=>{sets[i%3]+='<i style="left:'+p[0].toFixed(1)+'px;top:'+p[1].toFixed(1)+'px;--b:'+C[i%7]+'"></i>'});
 L.innerHTML=[['0','0','#ff2d8f'],['100%','0','#00d9ff'],['100%','100%','#ffe600'],['0','100%','#2bea3a']].map((s,i)=>'<div class="spot" style="left:'+s[0]+';top:'+s[1]+';--b:'+s[2]+';animation-delay:-'+(i*.6).toFixed(1)+'s"></div>').join('')+
  sets.map((h,i)=>'<div class="set" style="animation-delay:'+(i*.6-1.8).toFixed(1)+'s">'+h+'</div>').join('');
}
lights();document.body.append(bg,L);
let rt,lw=innerWidth,lh=innerHeight;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{if(innerWidth!==lw||Math.abs(innerHeight-lh)>4){lw=innerWidth;lh=innerHeight;lights()}},200)});
})();
