/* The elves' goodbye letter: covers the board until 8 AM Christmas morning 2026, then removes itself.
   A tap or key press puts it away on that screen until the page reloads. Preview any time with #letter */
(()=>{
const END=Date.parse('2026-12-25T08:00:00-07:00'),test=location.hash==='#letter';
if(!test&&Date.now()>=END)return;
const css=document.createElement('style');css.textContent=`
#bye{position:fixed;inset:0;z-index:9000;display:flex;align-items:center;justify-content:center;overflow:hidden;cursor:pointer;background:radial-gradient(circle at 50% 35%,#1d3d63,#0b1a33 75%);--u:min(1vw,1.42vh)}
#bye .paper{position:relative;box-sizing:border-box;width:calc(84*var(--u));padding:calc(3.6*var(--u)) calc(5*var(--u)) calc(3*var(--u));background:#fff8e8;color:#23304d;border-radius:6px;box-shadow:0 20px 60px rgba(0,0,0,.5);text-align:center;font:700 calc(2.75*var(--u))/1.22 Caveat,cursive;animation:bye-sway 40s ease-in-out infinite alternate}
#bye .paper::before{content:"";position:absolute;inset:calc(1*var(--u));border:calc(.35*var(--u)) dashed #c9262e;border-radius:4px}
#bye h1{margin:0 0 calc(1*var(--u));font:400 calc(7*var(--u))/1.05 'Abril Fatface',Didot,serif;color:#b81c24}
#bye p{margin:0 0 calc(.9*var(--u))}#bye .big{font-size:calc(4.6*var(--u));color:#24573f}
#bye .sig{display:flex;justify-content:center;align-items:center;gap:calc(1.4*var(--u))}#bye .sig svg{width:calc(5*var(--u))}
#bye .ps{font-size:calc(2.3*var(--u));color:#6b5a4a;margin:0}
#bye i{position:absolute;top:-3%;border-radius:50%;background:#fff;opacity:.75;animation:bye-snow linear infinite}
@keyframes bye-snow{to{transform:translate(4vw,108vh)}}@keyframes bye-sway{from{transform:translate(-1.2vw,-.8vh) rotate(-1.4deg)}to{transform:translate(1.2vw,.8vh) rotate(.6deg)}}
@media (max-width:820px){#bye{--u:min(1.1vw,1.1vh)}#bye .paper{font-size:calc(5*var(--u));padding:calc(6*var(--u)) calc(5*var(--u))}#bye h1{font-size:calc(9.5*var(--u))}#bye .big{font-size:calc(7*var(--u))}#bye .ps{font-size:calc(4.2*var(--u))}}
@media (prefers-reduced-motion:reduce){#bye i,#bye .paper{animation:none}#bye i{display:none}}`;
const hat=(c,f)=>'<svg viewBox="0 0 60 50" aria-hidden="true"'+(f?' style="transform:scaleX(-1)"':'')+'><path d="M10 38Q16 8 40 6 54 8 52 24 44 16 40 18L50 38Z" fill="'+c+'"/><rect x="5" y="34" width="50" height="12" rx="6" fill="#fff" stroke="#d8d0c0" stroke-width="2"/><circle cx="52" cy="25" r="6" fill="#ffd166"/></svg>';
const el=document.createElement('div');el.id='bye';
el.innerHTML=Array.from({length:26},()=>{const s=4+Math.random()*7,d=14+Math.random()*16;return '<i style="left:'+(Math.random()*100-3)+'%;width:'+s+'px;height:'+s+'px;animation-duration:'+d+'s;animation-delay:-'+Math.random()*d+'s"></i>'}).join('')
 +'<div class="paper"><h1>Merry Christmas!</h1><p>Dear Smith family,</p><p>Santa honked the sleigh horn, so we had to run!<br>Thanks for the burgers, the snowball fights and the game night.<br>We were very, very good. (Do not check the calendar.)</p><p class="big">See you next year!</p><p class="sig">'+hat('#d3262e')+'<span>Love, the Elves</span>'+hat('#24573f',1)+'</p><p class="ps">P.S. Brighton and Holland, you’re in charge of mischief now.<br>P.P.S. King Dave says “Baa.” That means Merry Christmas.</p></div>';
const off=()=>{el.remove();clearInterval(t);removeEventListener('keydown',off)};
const t=setInterval(()=>{if(!test&&Date.now()>=END)off()},5000);
document.head.appendChild(css);document.body.appendChild(el);
el.addEventListener('click',e=>{e.stopPropagation();off()});addEventListener('keydown',off);
})();
