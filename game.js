/* Game night: the elves and Dave the sheep play "Sheep for Sleighs", a made-up family trading game.
   Runs inside the diner.js scene while S.diner==='game'. Rules: roll, slide the sleigh round the edge, build a cabin
   if the patch is free, otherwise trade. First to five cabins wins. (It is usually Dave.) */
window.GameNight=kit=>{
const {FOOD,run,wait,talk,ease,pick,R,W,H}=kit;
const WHOS=['a','d','b'],COL={a:'#d3262e',b:'#2c4a86',d:'#fffaf0'},NAME={a:'Red hat',b:'Plaid hat',d:'Dave'};
/* ---------- small art ---------- */
const cabin=c=>'<path d="M4 24L22 32V52L4 43Z" fill="#8a5a33"/><path d="M22 32L42 23V42L22 52Z" fill="#a9713f"/><path d="M4 29L22 38M4 35L22 44M22 38L42 29M22 44L42 35" stroke="#6b4222" stroke-width="1.6"/><path d="M0 24L14 4 24 32 22 34Z" fill="'+c+'"/><path d="M14 4L34 0 46 22 23 34Z" fill="'+c+'"/><path d="M14 4L34 0 46 22 23 34Z" fill="#000" opacity=".13"/><path d="M14 4L34 0 37 6Q28 7 17 12Z" fill="#fff"/><path d="M29 33L36 30V41L29 45Z" fill="#ffd166"/>';
const TOK={
 wool:'<g fill="#fffdf5" stroke="#b9b3a4" stroke-width="2"><circle cx="12" cy="18" r="9"/><circle cx="26" cy="18" r="9"/><circle cx="19" cy="11" r="10"/></g><circle cx="19" cy="17" r="8" fill="#fffdf5"/>',
 pine:'<path d="M19 1L31 17H25L35 30H3L13 17H7Z" fill="#2c7a4b"/><rect x="16" y="30" width="6" height="7" fill="#7a4a22"/>',
 cookie:'<circle cx="19" cy="19" r="15" fill="#c98a45"/><g fill="#5b2d17"><circle cx="13" cy="14" r="3"/><circle cx="24" cy="12" r="2.6"/><circle cx="26" cy="23" r="3"/><circle cx="15" cy="26" r="2.6"/></g>',
 cane:'<path d="M14 36V13Q14 4 22 4T30 13" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/><path d="M14 36V13Q14 4 22 4T30 13" fill="none" stroke="#d3262e" stroke-width="8" stroke-dasharray="5 6"/>',
 cocoa:'<path d="M5 12H27V28Q27 35 16 35T5 28Z" fill="#c9443f"/><path d="M27 16Q36 16 34 23T26 28" fill="none" stroke="#c9443f" stroke-width="4"/><ellipse cx="16" cy="12" rx="11" ry="4" fill="#5b2d17"/><circle cx="13" cy="11" r="3" fill="#fff"/><circle cx="19" cy="12" r="3" fill="#fff"/>'};
const KINDS=Object.keys(TOK),FILL={wool:'#dff0e2',pine:'#8fc3a0',cookie:'#f0d3a1',cane:'#f6c6cb',cocoa:'#cfa58a'};
const card=(x,r,k)=>'<g transform="rotate('+r+' 50 110)"><rect x="'+x+'" y="14" width="42" height="60" rx="6" fill="#fffaf0" stroke="#24573f" stroke-width="3"/><g transform="translate('+(x+5)+' 26) scale(.84)">'+TOK[k]+'</g></g>';
const fan=card(29,-30,'pine')+card(29,-10,'wool')+card(29,10,'cookie')+card(29,30,'cane');
Object.assign(FOOD,{
 fan:{w:92,vw:100,vh:92,m:[50,30],art:fan},
 cup:{w:46,vw:50,vh:60,m:[25,8],art:'<path d="M4 6H46L40 56Q25 62 10 56Z" fill="#7a4a22"/><ellipse cx="25" cy="7" rx="21" ry="6" fill="#3b2210"/><path d="M6 22H44M8 40H42" stroke="#ffd166" stroke-width="4"/>'},
 cabA:{w:46,vw:46,vh:54,m:[23,10],art:cabin(COL.a)},cabB:{w:46,vw:46,vh:54,m:[23,10],art:cabin(COL.b)}});
/* ---------- the board: a 5x5 patchwork quilt seen from the elves' side ---------- */
const N=5,at=(i,j)=>[400+(i-j)*37,406+(i+j)*11],tiles=[];
for(let i=0;i<N;i++)for(let j=0;j<N;j++)tiles.push({i,j,k:KINDS[(i*2+j*3+(i*j)%2)%5]});
const ringPath=[];for(let i=0;i<N;i++)ringPath.push([i,0]);for(let j=1;j<N;j++)ringPath.push([N-1,j]);for(let i=N-2;i>=0;i--)ringPath.push([i,N-1]);for(let j=N-2;j>0;j--)ringPath.push([0,j]);
const dia=(x,y,w,h)=>'M'+x+' '+(y-h)+'L'+(x+w)+' '+y+' '+x+' '+(y+h)+' '+(x-w)+' '+y+'Z';
const board='<path d="'+dia(400,456,205,62)+'" fill="#5a3216"/><path d="'+dia(400,450,205,62)+'" fill="#fffdf7"/>'
 +tiles.map(t=>{const[x,y]=at(t.i,t.j);return '<path d="'+dia(x,y,35,10.2)+'" fill="'+FILL[t.k]+'" stroke="#24573f" stroke-opacity=".45" stroke-width="1.5" stroke-dasharray="4 3"/><g transform="translate('+(x-9)+' '+(y-13)+') scale(.48)">'+TOK[t.k]+'</g>'}).join('');
const back='<path d="M-900 0H1700V600H-900Z" fill="#8a5a33"/>'+Array.from({length:12},(_,i)=>'<path d="M-900 '+(48+i*44)+'H1700" stroke="#5f3a1c" stroke-width="5"/><path d="M-900 '+(56+i*44)+'H1700" stroke="#a8743f" stroke-width="3" opacity=".6"/>').join('')
 +'<path d="M-900 66'+Array.from({length:26},()=>'q50 34 100 0').join('')+'" fill="none" stroke="#1d3a2b" stroke-width="4"/>'+Array.from({length:52},(_,i)=>'<circle cx="'+(-875+i*50)+'" cy="86" r="7" fill="'+['#ffd166','#e5484d','#6fc28d','#7db7f0'][i%4]+'"/>').join('')
 +'<path d="M-900 556H1700V600H-900Z" fill="#43261a"/>';
const table='<path d="M20 388H780L880 500H-80Z" fill="#b5793f"/><path d="M8 404H792M-12 428H812M-36 456H836M-62 482H862" stroke="#8f5b2b" stroke-width="2.5" opacity=".6"/><path d="M-80 500H880V528H-80Z" fill="#7a4a22"/><path d="M-80 500H880V506H-80Z" fill="#d39a5c"/>'+board
 +'<g transform="translate(128 446)"><g fill="#fffdf5" stroke="#b9b3a4" stroke-width="2"><circle cx="0" cy="22" r="13"/><circle cx="24" cy="24" r="13"/><circle cx="12" cy="10" r="13"/></g></g>'
 +'<g transform="translate(640 442) scale(1.25)">'+TOK.cocoa+'</g><g transform="translate(690 466)">'+TOK.cookie+'</g><g transform="translate(66 462) scale(.9)">'+TOK.cookie+'</g>';
const dave='<svg class="gn-dave" width="210" height="220" viewBox="0 0 210 220" style="left:295px;top:220px"><g fill="#fffaf0" stroke="#d6cdb9" stroke-width="3">'+[[40,150,34],[170,150,34],[30,195,34],[180,195,34],[75,125,32],[135,125,32]].map(c=>'<circle cx="'+c[0]+'" cy="'+c[1]+'" r="'+c[2]+'"/>').join('')+'</g><path d="M36 140H174V225H36Z" fill="#fffaf0"/><g class="gn-head"><path d="M58 74Q18 62 14 84 26 104 62 92Z" fill="#4a3b38"/><path d="M152 74Q192 62 196 84 184 104 148 92Z" fill="#4a3b38"/><path d="M58 68Q56 34 105 34T152 68Q156 130 132 150 105 166 78 150 54 130 58 68" fill="#5b4a46"/><path d="M78 122Q105 108 132 122 136 150 105 154 74 150 78 122" fill="#7b6660"/><path d="M97 126Q105 122 113 126L105 133Z" fill="#33272a"/><path class="gn-jaw" d="M92 140Q105 148 118 140" fill="none" stroke="#33272a" stroke-width="4" stroke-linecap="round"/><g class="gn-eyes"><ellipse cx="82" cy="92" rx="13" ry="14" fill="#fff"/><ellipse cx="128" cy="92" rx="13" ry="14" fill="#fff"/><rect x="75" y="90" width="15" height="8" rx="4" fill="#1b1416"/><rect x="121" y="90" width="15" height="8" rx="4" fill="#1b1416"/></g><g fill="#fffaf0" stroke="#d6cdb9" stroke-width="3"><circle cx="76" cy="40" r="18"/><circle cx="134" cy="40" r="18"/><circle cx="105" cy="30" r="22"/></g><path d="M74 34L70-14 83-3 90-20 101-4 111-21 119-4 134-15 137 33Q105 24 74 34Z" fill="#15161a" stroke="#15161a" stroke-width="5" stroke-linejoin="round"/><path d="M84 22L82 2M99 20V4M114 20L113 3" stroke="#3a3c44" stroke-width="2.5" stroke-linecap="round"/></g><path d="M62 160Q105 182 148 160L150 178Q105 200 60 178Z" fill="#d3262e"/></svg>';
const daveFront='<div class="gn-plate">DAVE!</div>';
const css=`
.gn-dave{position:absolute;overflow:visible}.gn-head{transform-origin:105px 150px;animation:gn-nod 4.5s ease-in-out infinite}.gn-eyes{transform-origin:105px 92px;animation:gn-blink 4.2s infinite}.gn-jaw{animation:gn-chew .7s ease-in-out infinite alternate}
@keyframes gn-nod{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(4deg)}}@keyframes gn-blink{0%,94%,100%{transform:none}97%{transform:scaleY(.08)}}@keyframes gn-chew{from{transform:translateX(-4px)}to{transform:translate(4px,2px)}}
.gn-plate{position:absolute;left:348px;top:366px;width:104px;height:27px;border-radius:5px;background:#ffd166;border:3px solid #7a4a22;color:#43261a;text-align:center;font:700 29px/21px Caveat,cursive;letter-spacing:.08em;color:#15161a;-webkit-text-stroke:1.2px #15161a;transform:rotate(-2deg)}
.gn-bits,.gn-p{position:absolute;left:0;top:0}.gn-p svg{display:block;overflow:visible;filter:drop-shadow(0 2px 2px rgba(40,20,0,.4))}
.dn-stage .dn-say.d{left:0;right:0;margin:auto;top:auto;bottom:386px}
.gn-sc{display:flex;justify-content:space-between;padding:0 3px;font-size:21px}.gn-sc i{font-style:normal;color:#ffd166}
:root.diner.game body{background:repeating-linear-gradient(90deg,rgba(255,255,255,.07) 0 26px,transparent 26px 78px),repeating-linear-gradient(0deg,rgba(0,0,0,.16) 0 26px,transparent 26px 78px),#24573f}
@media (prefers-reduced-motion:reduce){.gn-head,.gn-eyes,.gn-jaw{animation:none}}`;
/* ---------- play ---------- */
let el,score,owner,pos,wins=0,sleigh,dice;
try{wins=+localStorage.getItem('dave-wins')||0}catch(e){}
const bits=()=>el.querySelector('.gn-bits');
const piece=(html,w,vb)=>{const d=document.createElement('div');d.className='gn-p';d.innerHTML='<svg width="'+w+'" height="'+w*vb[1]/vb[0]+'" viewBox="0 0 '+vb+'">'.replace(vb+'',vb.join(' '))+html+'</svg>';bits().appendChild(d);d.w=w;d.h=w*vb[1]/vb[0];return d};
const put=(d,x,y,r)=>{d.p=[x,y];d.style.transform='translate('+(x-d.w/2)+'px,'+(y-d.h)+'px) rotate('+(r||0)+'deg)'};
const hop=(d,x,y,ms,up,spin)=>{const q=d.p;return run(ms,t=>put(d,q[0]+(x-q[0])*t,q[1]+(y-q[1])*t-Math.sin(t*Math.PI)*up,(spin||0)*t))};
const HOME={a:[210,372],b:[590,372],d:[400,352]};
const PIPS=[[],[4],[0,8],[0,4,8],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]];
const face=n=>'<rect x="1" y="1" width="32" height="32" rx="7" fill="#fffdf7" stroke="#24573f" stroke-width="2"/>'+PIPS[n].map(p=>'<circle cx="'+(9+p%3*8)+'" cy="'+(9+(p/3|0)*8)+'" r="3.2" fill="#b81c24"/>').join('');
const setFace=(d,n)=>{d.firstChild.innerHTML=face(n)};
const tally=()=>{el.querySelectorAll('[data-sc]').forEach(e=>e.textContent=score[e.dataset.sc]);el.querySelector('.gn-w').textContent=wins};
function build(w,n,from){const[i,j]=ringPath[n],[x,y]=at(i,j);owner[n]=w;score[w]++;const d=piece(cabin(COL[w]),34,[46,54]);d.style.zIndex=2+i+j;put(d,...(from||[x,y+4]));tally();return from?hop(d,x,y+4,650,60):0}
function reset(){bits().innerHTML='';score={a:0,b:0,d:0};owner={};pos=0;
 sleigh=piece('<path d="M4 8Q2 26 14 28H44Q56 26 54 10L46 14Q44 20 34 18L14 16Q12 6 4 8" fill="#d3262e"/><path d="M4 36H48Q58 36 58 28M16 28V36M40 28V36" fill="none" stroke="#e0a93a" stroke-width="4" stroke-linecap="round"/>',38,[62,40]);sleigh.style.zIndex=30;put(sleigh,...at(...ringPath[0]));
 dice=[0,1].map(i=>{const d=piece(face(i+3),25,[34,34]);d.style.zIndex=40;put(d,560+i*30,424+i*10,i*14);return d});tally()}
const SAY={
 a:['I’ll give you two cookies for one wool.','Dave has ALL the wool again.','Is Dave allowed to bank wool?','I need a pine tree. Anybody? Anybody?','Stop looking at my cards, Dave.','Brighton, whose side are you on?'],
 b:['Never trade with a sheep.','Who made Dave the king?','Who invited Dave?','He’s bluffing. Look at that face.','I had a plan. Then Dave happened.','Holland, go distract Dave!','Dave, quit eating the cards.'],
 d:['Baa.','Baa. (He says bow to the king.)','Baa? Baa.','Baaaa-d trade.','No deal. Baa.','Baa. (He says it’s your turn.)','*chews on the rules*'],
 dl:['Baa-m! Cabin.','Baa. (He says thank you.)','*happy sheep noises*']};
const bag={};const line=k=>{if(!bag[k]||!bag[k].length)bag[k]=[...SAY[k]].sort(()=>Math.random()-.5);return bag[k].pop()};
const say=async(w,t)=>{talk(w,t);if(w!=='d'&&window.elfChatter)elfChatter(w);await wait(kit.readMs(t)+250)};
async function nudge(){const h=el.querySelector('.gn-dave');await run(420,t=>h.style.transform='translateY('+Math.sin(t*Math.PI)*16+'px)');h.style.transform=''}
async function roll(w,E){
 if(E){await E.move(E.plate,380);E.take('cup');await E.move(E.hold,380);const p=E.hold;await run(900,t=>E.to([p[0]+Math.sin(t*44)*7,p[1]+Math.cos(t*38)*6]))}else await nudge();
 const n=[1+Math.random()*6|0,1+Math.random()*6|0],s=HOME[w];
 await Promise.all(dice.map(async(d,i)=>{put(d,...s);let last=0;const x=(w==='b'?560:w==='a'?240:470)+i*32+R(-6,6),y=476-i*12;
  const f=setInterval(()=>setFace(d,1+Math.random()*6|0),90);try{await hop(d,x,y,850,70,540+i*180);}finally{clearInterval(f)}setFace(d,n[i])}));
 if(E){await E.move(E.plate,300);E.take(null)}
 await wait(500);return n[0]+n[1]}
async function trade(w){const o=pick(WHOS.filter(x=>x!==w)),k=[pick(KINDS),pick(KINDS)];
 if(w!=='d'){await say(w,line(w));await say('d',line('d'))}else await say(pick(['a','b']),pick(['Dave wants to trade. Hide your cookies.','What does he want? Is that a yes?','That’s not even your card, Dave!']));
 const p=piece(TOK[k[0]],34,[38,38]),q=piece(TOK[k[1]],34,[38,38]);p.style.zIndex=q.style.zIndex=50;put(p,...HOME[w]);put(q,...HOME[o]);
 await Promise.all([hop(p,...HOME[o],900,70),hop(q,...HOME[w],900,30)]);p.remove();q.remove()}
async function turn(w,E){
 const n=await roll(w,E);
 for(let i=0;i<n;i++){pos=(pos+1)%ringPath.length;await hop(sleigh,...at(...ringPath[pos]),230,14)}
 await wait(300);
 if(!owner[pos]){if(E){E.take(w==='a'?'cabA':'cabB');await E.move(E.hold,420);await wait(250);E.take(null)}else await nudge();
  await build(w,pos,HOME[w]);if(w==='d'&&Math.random()<.5)await say('d',line('dl'));
  /* sheep are lucky */
  if(w==='d'&&score.d<5&&Math.random()<.35){const free=ringPath.map((_,i)=>i).filter(i=>!owner[i]);if(free.length){await build('d',pick(free),HOME.d);await say(pick(['a','b']),'TWO cabins?! Is that a rule?')}}}
 else await trade(w);
 if(E){E.take('fan');await E.move(E.hold,520)}}
async function win(w){
 if(w==='d'){wins++;try{localStorage.setItem('dave-wins',wins)}catch(e){}tally()}
 const conf=Array.from({length:36},()=>{const d=piece('<rect width="10" height="14" rx="2" fill="'+pick(['#ffd166','#e5484d','#6fc28d','#7db7f0','#fff'])+'"/>',9,[10,14]);d.style.zIndex=60;const x=R(60,740);put(d,x,R(-40,40));hop(d,x+R(-50,50),R(400,500),R(1800,3400),0,R(-700,700)).catch(()=>{});return d});
 if(w==='d'){await say('d','BAA!');await say('a','King Dave wins. AGAIN.');await say('b','We lost to a sheep.')}else{await say(w,'I WIN! In your face, Dave!');await say('d','Baa. (He wants a rematch.)')}
 conf.forEach(d=>d.remove());await wait(1500);reset()}
async function play(E){
 for(const k of['a','b']){E[k].take('fan');E[k].to(E[k].hold)}
 const eve=new Date();if(eve.getMonth()===11&&eve.getDate()===24)await say('a','One more game, then bed. Santa’s coming!');
 for(let n=0;;n++){const w=WHOS[n%3];await turn(w,E[w]);if(score[w]>=5)await win(w);await wait(900)}}
return{css,back,photoBottom:200,title:'★ Sheep for Sleighs ★',
 html:dave+'<div class="bd"></div><svg width="'+W+'" height="'+H+'">'+table+'</svg>'+daveFront+'<div class="gn-bits"></div><div class="am"></div><div class="dn-tag" style="left:10px">cabins'+WHOS.map(w=>'<span class="gn-sc"><span>'+(w==='b'?'Plaid':w==='a'?'Red':'Dave')+'</span><i data-sc="'+w+'">0</i></span>').join('')+'</div><div class="dn-tag" style="right:10px">games Dave<br>has won<b class="gn-w"></b></div><div class="dn-say a"></div><div class="dn-say b"></div><div class="dn-say d"></div>',
 start(root,A,C,still){el=root;reset();if(still){[[2,'a'],[5,'b'],[7,'d'],[11,'d'],[14,'d']].forEach(([n,w])=>build(w,n));for(const e of[A,C]){e.take('fan');e.to(e.hold)}return}
  play({a:A,b:C}).catch(e=>{if(e!==kit.STOP)console.warn('game',e)})}}};
