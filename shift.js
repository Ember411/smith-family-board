/* Firefighter Dad: Jeremy as a jointed paper puppet who works on the board whenever the calendar says he is on shift.
   Everything is painted on one see-through canvas on top. Nothing here saves anything, and taps go straight through.
   Preview any time: add #shift to the address, or #shift=fire, ladder, ambulance, climb, pole, wash, jacks, water, nap */
(()=>{
const B=window.Board;if(!B)return;
const hash=(location.hash.match(/^#shift(?:=(\w+))?/)||0),demo=!!hash,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* a test run: S.shiftTest holds the time it ends, so every screen shows him until then, whatever the calendar says */
const testing=()=>demo||+(B.S.shiftTest||0)>Date.now();
const EVERY=()=>testing()?[3,6]:[45,100]; /* seconds between jobs in the daytime */
const NIGHT=[22,6],TONES=[1500,2700]; /* he sleeps between these hours; seconds between night calls */
const V='4',$=id=>document.getElementById(id),R=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0];
/* the TV's browser is an older one without rounded rectangles; without this, drawing stops at the first one */
if(!CanvasRenderingContext2D.prototype.roundRect)CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h,r){r=Math.min(+r||0,w/2,h/2);this.moveTo(x+r,y);this.arcTo(x+w,y,x+w,y+h,r);this.arcTo(x+w,y+h,x,y+h,r);this.arcTo(x,y+h,x,y,r);this.arcTo(x,y,x+w,y,r);this.closePath()};
const PI=Math.PI,D=PI/180,clamp=(v,a,b)=>v<a?a:v>b?b:v,mix=(a,b,t)=>a+(b-a)*t,ease=t=>t<.5?2*t*t:1-2*(1-t)*(1-t);

/* ---------- the puppet: part = [x,y,w,h in the photo, then x,y,w,h in the picture sheet] ---------- */
const J={"SL":[362,482],"EL":[309,640],"HL":[316,890],"SR":[674,482],"ER":[718,640],"HR":[716,890],"PL":[425,885],"KL":[405,1150],"FL":[378,1488],"PR":[600,885],"KR":[614,1150],"FR":[640,1478],"HP":[515,885]};
/* two sets of gear, each cut from real pictures of the front, back and side */
const GEAR={"turnout":{"s":{"A":[[483.9,485.3],[474.7,646.3],[527.8,884.2]],"L":[[509.5,884.2],[493.0,1151.4],[482.1,1469.8]]},"p":{"ual":[253,420,161,282,294,427,68,118],"fal":[251,581,118,377,540,252,50,158],"uar":[615,421,151,281,366,427,63,118],"far":[646,581,130,376,594,252,55,158],"coat":[323,323,398,577,180,0,167,242],"head":[395,100,233,315,0,427,98,132],"thl":[320,817,199,405,95,252,84,170],"shl":[320,1079,162,421,558,0,68,177],"thr":[508,817,195,405,183,252,82,170],"shr":[529,1079,183,409,705,0,77,172],"ualb":[255,420,150,282,433,427,63,118],"falb":[251,581,123,375,653,252,52,158],"uarb":[626,421,142,281,500,427,60,118],"farb":[649,581,130,374,709,252,55,157],"coatb":[306,305,418,591,0,0,176,248],"headb":[401,102,227,244,564,427,95,102],"thlb":[325,817,191,405,269,252,80,170],"shlb":[309,1079,168,432,483,0,71,181],"thrb":[505,817,192,405,353,252,81,170],"shrb":[535,1079,169,414,630,0,71,174],"uas":[408,418,161,284,222,427,68,119],"fas":[415,593,178,361,768,252,75,152],"coats":[374,313,304,570,351,0,128,239],"heads":[384,98,275,312,102,427,116,131],"ths":[404,811,217,408,0,252,91,171],"shs":[402,1086,234,399,438,252,98,168]},"nk":[515,372],"eye":[489.5,539,271],"back":"#4a3a22"},"station":{"s":{"A":[[490.3,437.7],[491.2,607.0],[545.2,844.9]],"L":[[515.0,884.2],[494.9,1151.4],[481.1,1462.5]]},"p":{"ual":[268,419,132,283,727,245,55,119],"fal":[271,581,95,375,415,245,40,158],"uar":[635,419,118,283,786,245,50,119],"far":[657,581,105,375,459,245,44,158],"coat":[309,318,415,554,285,0,174,233],"head":[436,96,159,275,129,419,67,116],"thl":[334,817,175,405,0,245,74,170],"shl":[323,1079,152,422,463,0,64,177],"thr":[513,817,174,405,78,245,73,170],"shr":[546,1079,149,411,599,0,63,173],"ualb":[264,419,150,283,0,419,63,119],"falb":[274,581,88,361,575,245,37,152],"uarb":[620,419,139,283,67,419,58,119],"farb":[664,581,94,359,616,245,39,151],"coatb":[307,299,419,573,0,0,176,241],"headb":[437,97,155,237,296,419,65,100],"thlb":[335,817,179,405,155,245,75,170],"shlb":[319,1079,153,418,531,0,64,176],"thrb":[507,817,178,405,234,245,75,170],"shrb":[540,1079,150,407,666,0,63,171],"uas":[421,358,153,305,659,245,64,128],"fas":[441,554,152,374,507,245,64,157],"coats":[397,303,240,569,180,0,101,239],"heads":[435,102,218,254,200,419,92,107],"ths":[425,811,185,408,733,0,78,171],"shs":[419,1086,234,399,313,245,98,168]},"nk":[514,322],"eye":[484,541,204],"back":"#17181d"}};
const vec=(a,b)=>({l:Math.hypot(b[0]-a[0],b[1]-a[1]),a:Math.atan2(b[1]-a[1],b[0]-a[0])});
/* three views of him: f = facing us, b = his back, s = side on. o is where a side-on limb hangs from */
const limbOf=(q,a,b,o)=>({s:q[0],m:q[1],e:q[2],u:vec(q[0],q[1]),v:vec(q[1],q[2]),a,b,o:o||q[0]});
const AL=[J.SL,J.EL,J.HL],AR=[J.SR,J.ER,J.HR],LL=[J.PL,J.KL,J.FL],LR=[J.PR,J.KR,J.FR];
for(const k in GEAR){const q=GEAR[k],A=q.s.A,L=q.s.L;q.V={f:{coat:'coat',head:'head',AL:limbOf(AL,'ual','fal'),AR:limbOf(AR,'uar','far'),LL:limbOf(LL,'thl','shl'),LR:limbOf(LR,'thr','shr')},
 b:{coat:'coatb',head:'headb',AL:limbOf(AL,'ualb','falb'),AR:limbOf(AR,'uarb','farb'),LL:limbOf(LL,'thlb','shlb'),LR:limbOf(LR,'thrb','shrb')},
 s:{coat:'coats',head:'heads',AL:limbOf(A,'uas','fas',[A[0][0]+14,A[0][1]]),AR:limbOf(A,'uas','fas'),LL:limbOf(L,'ths','shs'),LR:limbOf(L,'ths','shs')}}}
let G=GEAR.station,worn='station';
const Q=L=>G.V[man.view][L];
const TALL=1390,HIP=J.HP;
/* white paper edge around a picture, so everything reads as cut out and stuck on */
function edge(img,w,h,r){const c=document.createElement('canvas');c.width=w+r*2;c.height=h+r*2;const g=c.getContext('2d');
 for(let i=0;i<16;i++)g.drawImage(img,r+Math.cos(i*PI/8)*r,r+Math.sin(i*PI/8)*r,w,h);g.globalCompositeOperation='source-in';g.fillStyle='#fffdf6';g.fillRect(0,0,c.width,c.height);return c}
const RIM=5;
function bakeRim(img,PART){const o={};for(const k in PART){const [,,,,sx,sy,w,h]=PART[k],c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(img,sx,sy,w,h,0,0,w,h);o[k]=edge(c,w,h,RIM)}return o}
/* the far arm and leg are a shade darker when he is side on */
function bakeDim(img,PART){const o={};for(const k of['uas','fas','ths','shs']){const [,,,,sx,sy,w,h]=PART[k],c=document.createElement('canvas');c.width=w;c.height=h;const q=c.getContext('2d');q.drawImage(img,sx,sy,w,h,0,0,w,h);q.globalCompositeOperation='source-atop';q.fillStyle='rgba(18,16,30,.36)';q.fillRect(0,0,w,h);o[k]=c}return o}

/* ---------- vehicles, drawn right here ---------- */
const svg=(w,h,s)=>{const i=new Image();i.src='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+s+'</svg>');i.W=w;i.H=h;return i};
const rc=(x,y,w,h,f,r=0,e='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" '+e+'/>';
const pa=(d,f,e='')=>'<path d="'+d+'" fill="'+f+'" '+e+'/>';
const tx=(x,y,s,t,f,e='')=>'<text x="'+x+'" y="'+y+'" font-family="Georgia,serif" font-weight="700" font-size="'+s+'" fill="'+f+'" '+e+'>'+t+'</text>';
const DEFS='<defs><linearGradient id="r" x2="0" y2="1"><stop stop-color="#c3252b"/><stop offset=".55" stop-color="#9f161d"/><stop offset="1" stop-color="#7b0f15"/></linearGradient><linearGradient id="w" x2="0" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#dfe3e8"/></linearGradient><linearGradient id="c" x2="0" y2="1"><stop stop-color="#f4f7f9"/><stop offset=".5" stop-color="#9aa5ae"/><stop offset="1" stop-color="#dbe1e5"/></linearGradient><linearGradient id="g" x2="1" y2="1"><stop stop-color="#cfeaf6" stop-opacity=".55"/><stop offset=".5" stop-color="#8fc3dc" stop-opacity=".25"/><stop offset="1" stop-color="#e8f6fb" stop-opacity=".45"/></linearGradient></defs>';
const arch=x=>pa('M'+(x-76)+' 332a76 76 0 0 1 152 0z','#1b1d24');
const roll=(x,y,w,h)=>rc(x,y,w,h,'url(#c)',5,'stroke="#6b757d" stroke-width="2"')+Array.from({length:Math.floor(h/12)-1},(_,i)=>pa('M'+(x+4)+' '+(y+12+i*12)+'h'+(w-8),'none','stroke="#7d878f" stroke-width="1.500"')).join('')+rc(x+w/2-14,y+h-9,28,4,'#4b535a',2);
/* fire cab: the driver's window (x+118..x+214, 92..176) is a real hole he sits behind */
const cab=(x,unit)=>pa('M'+x+' 62q0-14 14-14H'+(x+262)+'q14 0 20 16l24 118v128q0 10-10 10H'+x+'z M'+(x+118)+' 92v84h96v-84z','url(#r)','fill-rule="evenodd"')
 +pa('M'+x+' 62q0-14 14-14H'+(x+262)+'q14 0 20 16l4 18H'+x+'z','url(#w)')
 +rc(x+16,92,84,84,'#22303c',6)+pa('M'+(x+22)+' 170l40-74h22l-40 74z','#5f8296','opacity=".6"')
 +pa('M'+(x+232)+' 92h48l17 84h-65z','#22303c')+pa('M'+(x+240)+' 172l22-76h14l-20 76z','#5f8296','opacity=".6"')
 +rc(x+118,92,96,84,'none',6,'stroke="#30343a" stroke-width="6"')
 +rc(x,206,306,22,'url(#w)')+rc(x,212,306,3,'#c9992e')
 +pa('M'+(x+108)+' 84v232M'+(x+222)+' 84v232','none','stroke="#5f0b10" stroke-width="2.500"')+rc(x+192,190,20,6,'#e6eaee',3)+rc(x+80,190,20,6,'#e6eaee',3)
 +tx(x+165,250,21,'SANTAQUIN','#e9bd4f','text-anchor="middle" stroke="#3a0508" stroke-width=".7"')
 +tx(x+58,262,30,unit,'#fff','text-anchor="middle"')
 +rc(x+282,238,24,26,'url(#c)',4)+rc(x+287,243,16,16,'#fff6cf',4)+rc(x+286,268,18,12,'#f0a52c',3)
 +rc(x+252,300,82,26,'url(#c)',6,'stroke="#6b757d" stroke-width="2"')+'<circle cx="'+(x+318)+'" cy="313" r="9" fill="#aeb8bf" stroke="#59636b" stroke-width="2"/>'
 +rc(x+288,120,10,46,'#22262c',4,'transform="rotate(-6 '+(x+290)+' 140)"')+rc(x+60,32,150,16,'#dfe6ec',6,'stroke="#8a949c" stroke-width="2"');
const IMG={
 engine:svg(1000,390,DEFS+rc(20,96,640,236,'url(#r)',8)+rc(20,96,640,18,'url(#c)',4)+rc(20,206,640,22,'url(#w)')+rc(20,212,640,3,'#c9992e')
  +pa('M44 96V70h470v26','none','stroke="#9aa5ae" stroke-width="7"')+pa('M50 84h460M50 74h460','none','stroke="#e9d58d" stroke-width="9" stroke-dasharray="26 5"')
  +roll(40,126,96,72)+roll(40,236,86,80)+roll(300,126,110,190)+roll(422,126,100,190)+roll(146,126,142,72)
  +rc(534,104,118,216,'url(#c)',6,'stroke="#6b757d" stroke-width="2"')+[[560,138],[593,138],[626,138],[576,172],[610,172]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="13" fill="#fff" stroke="#3b434a" stroke-width="3"/><path d="M'+x+' '+y+'l6-7" stroke="#c3252b" stroke-width="2.500"/>').join('')
  +[[562,226,'#d8322f'],[593,226,'#2c64b5'],[624,226,'#e3b72e']].map(([x,y,c])=>rc(x-10,y-14,20,28,c,4)).join('')+[[566,282],[618,282]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="18" fill="#d5dbe0" stroke="#4b535a" stroke-width="5"/><circle cx="'+x+'" cy="'+y+'" r="7" fill="#6b757d"/>').join('')
  +cab(660,'E145')+arch(215)+arch(838)+rc(6,312,30,16,'url(#c)',3)+rc(22,238,10,40,'#e8372c',3)),
 truck:svg(1180,390,DEFS+rc(20,150,820,182,'url(#r)',8)+rc(20,140,820,16,'url(#c)',4)+rc(20,206,820,22,'url(#w)')+rc(20,212,820,3,'#c9992e')
  +roll(40,236,70,80)+roll(400,164,120,152)+roll(532,164,120,152)+roll(664,164,150,152)+rc(250,96,150,50,'#2b3138',10)+rc(268,84,114,18,'url(#c)',6)
  +tx(255,196,30,'SANTAQUIN FIRE','#e9bd4f','text-anchor="middle" stroke="#3a0508" stroke-width=".8"')
  +cab(840,'T141')+arch(190)+arch(334)+arch(1018)+rc(6,312,30,16,'url(#c)',3)+rc(22,238,10,40,'#e8372c',3)),
 ambo:svg(760,390,DEFS+rc(16,44,500,284,'url(#w)',12,'stroke="#b9c1c8" stroke-width="2"')+rc(16,196,500,34,'url(#r)')+rc(16,236,500,5,'#c9992e')
  +pa('M516 104h112q18 0 28 18l34 76q46 8 50 28l6 96q0 6-8 6H516z M540 122v72h112l-32-66q-4-6-12-6z','url(#w)','fill-rule="evenodd" stroke="#b9c1c8" stroke-width="2"')
  +pa('M516 196h174q46 8 50 28v6H516z','url(#r)')+pa('M540 122v72h112l-32-66q-4-6-12-6z','none','stroke="#30343a" stroke-width="6" stroke-linejoin="round"')
  +pa('M530 110v206M664 200v120','none','stroke="#a4adb5" stroke-width="2.500"')+rc(548,212,20,6,'#fff',3)
  +[0,60,120].map(a=>rc(127,72,22,104,'#2359a8',2,'transform="rotate('+a+' 138 124)"')).join('')+pa('M138 82v84M138 92q14 6 0 16t0 16 0 16 0 14','none','stroke="#fff" stroke-width="5" stroke-linecap="round"')
  +tx(340,108,34,'AMBULANCE','#9f161d','text-anchor="middle"')+tx(340,150,27,'SANTAQUIN','#1f2f55','text-anchor="middle"')+tx(340,180,22,'FIRE &amp; EMS','#1f2f55','text-anchor="middle"')
  +tx(420,276,34,'A141','#9f161d','text-anchor="middle"')+rc(250,252,90,70,'none',5,'stroke="#a4adb5" stroke-width="2.500"')
  +rc(724,234,18,24,'#fff6cf',5,'stroke="#8a949c" stroke-width="2"')+rc(690,300,64,22,'url(#c)',6)+rc(20,56,8,130,'#8a949c',3)+arch(170)+arch(610)+rc(0,314,40,14,'url(#c)',3)+rc(18,250,9,40,'#e8372c',3)
  +rc(430,30,70,16,'#dfe6ec',6)+rc(40,30,60,16,'#dfe6ec',6)),
 wheel:svg(124,124,'<circle cx="62" cy="62" r="60" fill="#1a1b20"/><circle cx="62" cy="62" r="52" fill="none" stroke="#34363e" stroke-width="5" stroke-dasharray="9 6"/><circle cx="62" cy="62" r="36" fill="#cfd6dc" stroke="#6b757d" stroke-width="3"/><circle cx="62" cy="62" r="12" fill="#8a949c"/>'+Array.from({length:8},(_,i)=>'<circle cx="'+(62+24*Math.cos(i*PI/4))+'" cy="'+(62+24*Math.sin(i*PI/4))+'" r="4.500" fill="#5c666e"/>').join('')),
 gurney:svg(330,170,'<g stroke="#5c666e" stroke-width="8" stroke-linecap="round" fill="none"><path d="M70 82 240 148M240 82 70 148M50 82h226"/><path d="M286 78h20q12 0 12-14V44M42 78H26q-12 0-12-14V44" stroke="#e3b72e"/></g>'+rc(44,54,240,26,'#23408a',10)+rc(44,50,240,12,'#f6f8fb',6)+pa('M282 58l-54-6 40-38q8-6 14 2z','#f6f8fb','stroke="#cfd6dc" stroke-width="2"')+[70,240].map(x=>'<circle cx="'+x+'" cy="154" r="14" fill="#1a1b20"/><circle cx="'+x+'" cy="154" r="5" fill="#cfd6dc"/>').join('')),
 bear:svg(150,170,'<g stroke="#6b3f1c" stroke-width="3"><circle cx="40" cy="30" r="17" fill="#a86a35"/><circle cx="110" cy="30" r="17" fill="#a86a35"/><ellipse cx="75" cy="118" rx="42" ry="44" fill="#a86a35"/><ellipse cx="32" cy="108" rx="14" ry="25" fill="#a86a35" transform="rotate(25 32 108)"/><ellipse cx="118" cy="108" rx="14" ry="25" fill="#a86a35" transform="rotate(-25 118 108)"/><ellipse cx="46" cy="154" rx="21" ry="14" fill="#b87a42"/><ellipse cx="104" cy="154" rx="21" ry="14" fill="#b87a42"/><circle cx="75" cy="52" r="40" fill="#b87a42"/></g><ellipse cx="75" cy="120" rx="25" ry="28" fill="#dcae78"/><ellipse cx="75" cy="66" rx="18" ry="14" fill="#ecc896"/><path d="M75 62v8M66 75q9 7 18 0" stroke="#4a2a12" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="75" cy="60" rx="7" ry="5" fill="#3a200d"/><circle cx="59" cy="48" r="4.500" fill="#2a170a"/><circle cx="91" cy="48" r="4.500" fill="#2a170a"/><path d="M38 36Q74 6 112 34l-2 12Q74 20 38 48z" fill="#fff" stroke="#d6d6d6" stroke-width="2"/><path d="M96 20v14M89 27h14" stroke="#d3202b" stroke-width="4.500"/>'),
 cat:svg(130,120,'<g stroke="#8a4a12" stroke-width="3"><path d="M100 104q32-6 22-44" fill="none" stroke="#e8913a" stroke-width="12" stroke-linecap="round"/><ellipse cx="66" cy="88" rx="38" ry="28" fill="#f0a04a"/><path d="M26 34 30 4l20 16zM88 34 84 4 64 20z" fill="#f0a04a"/><circle cx="57" cy="44" r="33" fill="#f0a04a"/></g><path d="M50 14v12M58 12v14M66 14v12" stroke="#c96d1c" stroke-width="4" stroke-linecap="round"/><circle cx="45" cy="42" r="7" fill="#fff"/><circle cx="70" cy="42" r="7" fill="#fff"/><circle cx="45" cy="43" r="4" fill="#23301c"/><circle cx="70" cy="43" r="4" fill="#23301c"/><path d="M54 53h7l-3.500 4zM57.500 57q-5 7-10 3M57.500 57q5 7 10 3" fill="#c2506a" stroke="#7a3a12" stroke-width="2"/><ellipse cx="42" cy="112" rx="13" ry="7" fill="#fbd3a0"/><ellipse cx="78" cy="112" rx="13" ry="7" fill="#fbd3a0"/>')
};
/* where things sit on each vehicle, in its own drawing units */
const VEH={engine:{wheels:[215,838],win:[778,92,96,84],door:870,top:[[725,34],[845,34]],rear:30,head:[950,250]},truck:{wheels:[190,334,1018],win:[958,92,96,84],door:1050,top:[[905,34],[1025,34]],rear:30,piv:[325,84],head:[1130,250]},ambo:{wheels:[170,610],win:[540,122,112,72],door:600,top:[[465,30],[70,30]],rear:16,head:[735,246]}};

/* ---------- stage ---------- */
const css=document.createElement('style');css.textContent='#shift{position:fixed;left:0;top:0;width:100vw;height:100vh;pointer-events:none;z-index:9}#shift[hidden]{display:none}#ffbtn{padding:0;overflow:hidden;width:56px;background:#f3d9a4 url(shift/jeremy-turnout.webp?v='+V+') no-repeat;background-size:'+860*.44+'px auto;background-position:'+(6-GEAR.turnout.p.head[4]*.44)+'px '+(2-GEAR.turnout.p.head[5]*.44)+'px}';
document.head.appendChild(css);
const cv=document.createElement('canvas');cv.id='shift';cv.hidden=true;cv.setAttribute('aria-hidden','true');document.body.appendChild(cv);
const g=cv.getContext('2d');let W=0,H=0,S=1,FL=0; /* S: screen pixels per drawing unit; he is 290 units tall */
function size(){W=innerWidth;H=innerHeight;const d=Math.min(devicePixelRatio||1,W>1000?1:2);if(cv.width!==Math.round(W*d)||cv.height!==Math.round(H*d)){cv.width=Math.round(W*d);cv.height=Math.round(H*d)}g.setTransform(d,0,0,d,0,0);S=Math.min(H*.27,W*.3)/290;FL=H-5}
const box=(sel,f)=>{const e=document.querySelector(sel);if(!e)return f;const r=e.getBoundingClientRect();return r.width&&r.bottom>60&&r.top<H-60?{x:r.left,y:r.top,w:r.width,h:r.height,r:r.right,b:r.bottom}:f};

let gen=0;const STOP={};
const steps=new Set();
const run=(ms,fn)=>{const q=gen;return new Promise((ok,no)=>{let t=0;const f=dt=>{if(q!==gen){steps.delete(f);return no(STOP)}t+=dt*1000;const k=Math.min(1,t/ms);fn(k,dt);if(k>=1){steps.delete(f);ok()}};steps.add(f)})};
const wait=ms=>run(ms,()=>{});
let props=[];const put=(z,draw,o={})=>{const p={z,draw,...o};props.push(p);return p},drop=p=>{props=props.filter(x=>x!==p)};

/* ---------- him ---------- */
const REST={lean:0,head:0,ALs:0,ALe:0,ARs:0,ARe:0,LLs:0,LLe:0,LRs:0,LRe:0};
const man={x:0,y:0,lift:0,rot:0,k:1,show:true,p:{...REST},to:{...REST},mode:'idle',t:0,dir:1,say:'',sayT:0,z:5,quick:12,plant:true,view:'f',flip:false,turn:1,len:{LL:1,LR:1},
 pose(o){Object.assign(this.to,REST,o)}};
const K=()=>S*290/TALL*man.k;
const norm=a=>{while(a>PI)a-=2*PI;while(a<-PI)a+=2*PI;return a};
/* bend an arm or leg so its end lands on a screen point */
function reach(L,px,py,bend,now){const q=Q(L),k=K();let x=(px-man.x)/k*(man.flip?-1:1),y=(py-man.y)/k;if(L[0]==='L'&&man.view==='b'){x+=HIP[0]-q.o[0];y+=HIP[1]-q.o[1];const full=q.u.l+q.v.l,d=Math.hypot(x,y),e=(1-clamp(d/full,.6,1))*.5*bend;man.len[L]=clamp(d/full,.6,1.02);man.to[L+'s']=norm(Math.atan2(y,x)-Math.atan2(q.e[1]-q.s[1],q.e[0]-q.s[0]))+e*.5;man.to[L+'e']=-e;if(now){man.p[L+'s']=man.to[L+'s'];man.p[L+'e']=-e}return}if(L[0]==='A'){const c=Math.cos(-man.p.lean),s=Math.sin(-man.p.lean);[x,y]=[x*c-y*s,x*s+y*c]}x+=HIP[0]+q.s[0]-q.o[0];y+=HIP[1]+q.s[1]-q.o[1];
 const d=clamp(Math.hypot(x-q.s[0],y-q.s[1]),Math.abs(q.u.l-q.v.l)+6,q.u.l+q.v.l-2),base=Math.atan2(y-q.s[1],x-q.s[0]),
 a=base+bend*Math.acos(clamp((q.u.l**2+d*d-q.v.l**2)/(2*q.u.l*d),-1,1)),ex=q.s[0]+q.u.l*Math.cos(a),ey=q.s[1]+q.u.l*Math.sin(a),
 b=Math.atan2(q.s[1]+d*Math.sin(base)-ey,q.s[0]+d*Math.cos(base)-ex),s=norm(a-q.u.a),e=norm(b-q.v.a-s);man.to[L+'s']=s;man.to[L+'e']=e;if(now){man.p[L+'s']=s;man.p[L+'e']=e}}
/* where the end of a limb is on screen right now */
function tip(L){const q=Q(L),k=K(),a=q.u.a+man.p[L+'s'],b=q.v.a+man.p[L+'s']+man.p[L+'e'];let x=q.o[0]+q.u.l*Math.cos(a)+q.v.l*Math.cos(b)-HIP[0],y=q.o[1]+q.u.l*Math.sin(a)+q.v.l*Math.sin(b)-HIP[1];
 if(L[0]==='A'){const c=Math.cos(man.p.lean),s=Math.sin(man.p.lean);[x,y]=[x*c-y*s,x*s+y*c]}return[man.x+x*k*(man.flip?-1:1),man.y+y*k]}
const hipUp=()=>603*K(); /* hip height when standing */
function plant(){let m=0;for(const L of['LL','LR']){const q=Q(L);m=Math.max(m,q.s[1]-HIP[1]+q.u.l*Math.sin(q.u.a+man.p[L+'s'])+q.v.l*Math.sin(q.v.a+man.p[L+'s']+man.p[L+'e']))}man.y=FL-man.lift-m*K()}
function piece(n,out,far){const p=G.p[n],f=p[2]/p[6];if(out){const c=G.rim[n];g.drawImage(c,p[0]-RIM*f,p[1]-RIM*f,c.width*f,c.height*f)}else if(far)g.drawImage(G.dim[n],p[0],p[1],p[2],p[3]);else g.drawImage(G.img,p[4],p[5],p[6],p[7],p[0],p[1],p[2],p[3])}
function limb(L,out,far){const q=Q(L);g.save();g.translate(...q.o);g.rotate(man.p[L+'s']);if(L[0]==='L'&&man.len[L]!==1)g.scale(1,man.len[L]);g.translate(-q.s[0],-q.s[1]);g.save();g.translate(...q.m);g.rotate(man.p[L+'e']);g.translate(-q.m[0],-q.m[1]);piece(q.b,out,far);g.restore();piece(q.a,out,far);g.restore()}
/* turn him to a view, like flipping a paper puppet round on its stick */
function face(v,dir=1){const f=v==='s'&&dir<0;if(man.view===v&&man.flip===f)return;man.view=v;man.flip=f;man.turn=0;man.snap=true;man.len.LL=man.len.LR=1}
function figure(bust){const k=K(),v=G.V[man.view],side=man.view==='s',tn=bust?1:.2+.8*ease(clamp(man.turn,0,1));g.save();g.translate(man.x,man.y);g.rotate(man.rot);g.scale(k*tn*(man.flip?-1:1),k);g.translate(-HIP[0],-HIP[1]);
 const upper=fn=>{g.save();g.translate(...HIP);g.rotate(man.p.lean);g.translate(-HIP[0],-HIP[1]);fn();g.restore()};
 const head=out=>{g.save();g.translate(...G.nk);g.rotate(man.p.head);g.translate(-G.nk[0],-G.nk[1]);piece(v.head,out);const ex=G.eye[0]-489.5,ey=G.eye[2]-271;if(!out&&man.view==='f'&&!man.mask&&(clock%4.3<.14||clock%11<.12)){for(const x of[G.eye[0],G.eye[1]]){g.fillStyle='#b9806a';g.beginPath();g.ellipse(x,G.eye[2],12.5,7,0,0,7);g.fill();g.strokeStyle='#4a2c22';g.lineWidth=2.6;g.beginPath();g.arc(x,G.eye[2]-6,12,.55,2.6);g.stroke()}}if(!out&&man.mask){g.fillStyle='#27356b';g.beginPath();g.roundRect(448+ex,252+ey,132,40,18);g.fill();g.strokeStyle='#8fa0dd';g.lineWidth=4;g.beginPath();g.arc(485+ex,268+ey,11,.3,2.8);g.moveTo(557+ex,271+ey);g.arc(546+ex,268+ey,11,.3,2.8);g.stroke()}g.restore()};
 for(const out of[1,0]){
  if(side)upper(()=>limb('AL',out,1));
  if(!bust){limb('LL',out,side);limb('LR',out)}
  upper(()=>{if(!out&&man.view==='f'){g.fillStyle=G.back;g.beginPath();g.ellipse(G.nk[0],G.nk[1],G===GEAR.station?52:60,G===GEAR.station?26:42,0,0,7);g.fill()}
   const bk=man.view==='b'; /* from behind, his arms are on the far side of his coat */
   if(bk){limb('AL',out);limb('AR',out)}head(out);piece(v.coat,out);if(!bk){if(!side)limb('AL',out);limb('AR',out)}})}
 g.restore()}
/* what his body does in each mode; it eases toward these every frame */
const MODE={
 idle(t){const s=Math.sin(t*1.7);man.pose({lean:s*.012,head:Math.sin(t*.6)*.07,ALs:.05+s*.02,ARs:-.05-s*.02,ALe:-.05,ARe:.05})},
 walk(t){const v=man.speed||1,w=.34+.1*v,a=t*2*PI*(150*(.45+v*.75))/(4*Math.sin(w)*600*.2086),s=Math.sin(a),c=Math.cos(a),kn=q=>.1+(.55+.3*v)*Math.pow(Math.max(0,q),1.4);
  /* angles are for facing right; he is mirrored to go left */
  man.pose({lean:.03+.05*v,head:-.02-.03*v,LLs:-s*w,LRs:s*w,LLe:kn(c),LRe:kn(-c),ALs:s*w*1.05-.1,ARs:-s*w*1.05-.1,ALe:-.3-.35*v+s*.12,ARe:-.3-.35*v-s*.12})},
 wave(t){MODE.idle(t);man.to.ARs=-2.35;man.to.ARe=-.25+Math.sin(t*9)*.35;man.to.head=.08},
 salute(t){MODE.idle(t);man.to.ALs=1.35;man.to.ALe=1.95},
 cheer(t){const s=Math.sin(t*8);man.pose({ALs:2.5+s*.15,ARs:-2.5+s*.15,ALe:.1,ARe:-.1,head:s*.06});man.lift=Math.abs(s)*26*S},
 jacks(t){const s=.5-.5*Math.cos(t*6.4);man.pose({ALs:.1+s*2.55,ARs:-.1-s*2.55,ALe:.12,ARe:-.12,LLs:s*.36,LRs:-s*.36});man.lift=Math.abs(Math.sin(t*6.4))*24*S},
 look(t){MODE.idle(t);man.to.head=Math.sin(t*.7)*.12;reach('AL',man.x-37*S,man.y-12*S,1);reach('AR',man.x+37*S,man.y-12*S,-1)},
 free(){}
};
const SIDE=new Set(['walk','hose','lug','cat','push']);
const set=(m,o)=>{man.mode=m;man.t=0;man.lift=0;man.len.LL=man.len.LR=1;if(SIDE.has(m))face('s',man.dir);else if(m==='look')face('b');else if(m!=='free')face('f');if(o)Object.assign(man,o)};
async function walk(x,v=1){const d=x-man.x;if(Math.abs(d)<4)return;man.dir=Math.sign(d);man.speed=v;const m=man.carry||'walk';if(man.mode!==m)set(m);const x0=man.x;await run(Math.abs(d)/(150*S*(.45+v*.75))*1000,k=>man.x=x0+d*k);set('idle')}
async function talk(s,ms){man.say=s;man.sayT=0;await wait(ms||1500+s.length*70);man.say=''}
const stand=x=>{man.view='f';man.flip=false;man.turn=1;man.len.LL=man.len.LR=1;man.x=x;man.show=true;man.k=1;man.rot=0;man.plant=true;man.z=5};

/* ladders: from (x,y) running up at an angle; a point part way up; and one hand-and-foot climbing cycle */
function ladder(x,y,ang,len,w,c1='#dfe5ea',c2='#79848d'){const u=[Math.cos(ang),Math.sin(ang)],n=[-u[1],u[0]];g.lineCap='round';
 const ln=(a,b,s,lw,c)=>{g.strokeStyle=c;g.lineWidth=lw;g.beginPath();g.moveTo(x+u[0]*a+n[0]*s,y+u[1]*a+n[1]*s);g.lineTo(x+u[0]*b+n[0]*s,y+u[1]*b+n[1]*s);g.stroke()};
 const gap=26*S;for(let d=gap/2;d<len;d+=gap)for(const [lw,c] of[[7*S,c2],[4*S,c1]]){g.strokeStyle=c;g.lineWidth=lw;g.beginPath();g.moveTo(x+u[0]*d-n[0]*w,y+u[1]*d-n[1]*w);g.lineTo(x+u[0]*d+n[0]*w,y+u[1]*d+n[1]*w);g.stroke()}
 for(const s of[-w,w]){ln(0,len,s,11*S,c2);ln(0,len,s,7*S,c1)}}
const grip=(v,r,ph)=>{const q=v/r+ph,i=Math.floor(q);return(i-ph+ease(clamp((q-i-.35)/.65,0,1)))*r};
function onLadder(L,s,now){const u=[Math.cos(L.ang),Math.sin(L.ang)],n=[-u[1],u[0]],r=46*S;man.x=L.x+u[0]*s;man.y=L.y+u[1]*s;const lean=(L.ang+PI/2)*.8;man.to.lean=lean+Math.sin(s/r*PI)*.03;man.to.head=-lean*.6;man.p.lean+=(man.to.lean-man.p.lean)*.3;
 const at=(a,q)=>[L.x+u[0]*a+n[0]*q,L.y+u[1]*a+n[1]*q],w=L.w*.95;
 const pts={AL:[at(grip(s,r,0)+165*S,-w),1],AR:[at(grip(s,r,.5)+165*S,w),-1],LL:[at(grip(s,r,.5)-101*S,-w*.62),1],LR:[at(grip(s,r,0)-101*S,w*.62),-1]};
 for(const k in pts){if(L.free===k)continue;reach(k,pts[k][0][0],pts[k][0][1],pts[k][1],now)}}
async function climb(L,a,b){set('free');face('b');man.plant=false;man.quick=22;await run(Math.abs(b-a)/(105*S)*1000,k=>onLadder(L,mix(a,b,k)));man.quick=12}

/* ---------- vehicles on the move ---------- */
let bright=()=>{const h=new Date().getHours();return h>=NIGHT[0]||h<NIGHT[1]?.45:1};
const RIMV={};const rimOf=n=>RIMV[n]||(IMG[n].complete&&IMG[n].naturalWidth?RIMV[n]=edge(IMG[n],IMG[n].W,IMG[n].H,6):null);
function sticker(n,x,y,s,rot=0){const i=IMG[n],r=rimOf(n);if(!r)return;g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);g.drawImage(r,-6,-6);g.drawImage(i,0,0);g.restore()}
function vehicle(n,x){const v={n,x,lights:false,driver:true,roll:0,bob:0,wave:false,z:4,...VEH[n]};const h=390;
 v.at=(a,b)=>[v.x+a*S,FL-(h-b)*S-v.bob];
 v.draw=()=>{const [ox,oy]=v.at(0,0),i=IMG[n],r=rimOf(n);if(!r)return;g.save();g.translate(ox,oy);g.scale(S,S);
  g.fillStyle='rgba(20,22,40,.2)';g.beginPath();g.ellipse(i.W/2,388,i.W*.5,9,0,0,7);g.fill();g.drawImage(r,-6,-6);
  const w=v.win;g.fillStyle='#141b26';g.fillRect(w[0],w[1],w[2],w[3]);g.restore();
  if(v.driver){const s={x:man.x,y:man.y,k:man.k,p:man.p,rot:man.rot,view:man.view,flip:man.flip},[wx,wy]=v.at(w[0],w[1]);g.save();g.beginPath();g.rect(wx,wy,w[2]*S,w[3]*S);g.clip();man.view=v.wave?'f':'s';man.flip=false;man.k=1.32;man.rot=0;man.x=wx+w[2]*S*.45;man.y=wy+(w[3]*S)+510*K();man.p={...REST,head:Math.sin(clock*2.2)*.06,ARs:v.wave?-2.75:-.75,ARe:v.wave?-.1+Math.sin(clock*9)*.3:-.9,ALs:v.wave?.2:-.7,ALe:v.wave?0:-.9};figure(true);g.restore();Object.assign(man,s)}
  g.save();g.translate(ox,oy);g.scale(S,S);g.drawImage(i,0,0);g.fillStyle='rgba(190,225,240,.16)';g.fillRect(w[0],w[1],w[2],w[3]);
  for(const q of v.wheels){g.save();g.translate(q,328+v.bob/S);g.rotate(v.roll);g.drawImage(IMG.wheel,-58,-58,116,116);g.restore()}g.restore();
  if(v.lights){const f=Math.floor(clock*3)%2,b=bright();g.save();g.globalCompositeOperation='source-over';v.top.forEach((q,j)=>{const [lx,ly]=v.at(q[0],q[1]+4),on=(j+f)%2,c=on?'255,40,40':'60,110,255',rr=95*S;const gr=g.createRadialGradient(lx,ly,2,lx,ly,rr);gr.addColorStop(0,'rgba('+c+','+.75*b+')');gr.addColorStop(1,'rgba('+c+',0)');g.fillStyle=gr;g.fillRect(lx-rr,ly-rr,rr*2,rr*2);g.fillStyle='rgb('+c+')';g.beginPath();g.roundRect(lx-22*S,ly-9*S,44*S,14*S,5*S);g.fill()});g.restore()}};
 v.go=async(x1,ms,e=ease)=>{const x0=v.x;let last=x0;await run(ms,k=>{v.x=mix(x0,x1,e(k));v.roll+=(v.x-last)/(58*S);v.bob=Math.abs(v.x-last)>.4?Math.abs(Math.sin(clock*13))*2.2*S:0;last=v.x});v.bob=0};
 props.push(v);return v}
const slow=t=>1-(1-t)*(1-t),fast=t=>t*t;
async function arrive(n,x,lights=true,rig){const v=vehicle(n,-IMG[n].W*S-60);if(rig)rig(v);v.lights=lights;man.show=false;await v.go(x,Math.max(2600,(x-v.x)/(430*S)*1000),slow);return v}
/* hop down from the cab, or back up into it */
async function getOut(v){await wait(400);const x=v.at(v.door,0)[0];v.driver=false;stand(x);set('free');man.pose({ALs:.7,ARs:-.7,LLs:.25,LRs:-.25});Object.assign(man.p,man.to);await run(480,k=>man.lift=(1-k*k)*120*S);man.lift=0;set('idle');await wait(250)}
async function getIn(v){await walk(v.at(v.door,0)[0],1.2);set('free');face('b');man.pose({ALs:2.3,ARs:-2.3,LLs:.3,LRs:-.1,LRe:-.5});await run(480,k=>man.lift=ease(k)*120*S);man.lift=0;man.show=false;v.driver=true;await wait(300)}
async function leave(v){v.wave=true;await v.go(W+80,Math.max(2600,(W-v.x)/(430*S)*1000),fast);drop(v)}

/* water, foam, smoke, sparkle */
let bits=[];const bit=o=>{if(bits.length<260)bits.push({vx:0,vy:0,ay:0,l:1,d:1,r:4,c:'#fff',grow:0,...o})};
const puff=(x,y,c='rgba(235,240,245,.75)')=>bit({x,y,vx:R(-20,20),vy:R(-70,-35),r:R(8,16)*S,grow:22*S,d:1.4,c});
function flame(x,y,s){if(s<=.02)return;for(const [q,c] of[[1,'#e8431f'],[.7,'#f99a1f'],[.4,'#ffe27a']]){const w=34*S*s*q,h=(92+Math.sin(clock*11+x)*12)*S*s*q,b=Math.sin(clock*8+x*3)*9*S*q;g.fillStyle=c;g.beginPath();g.moveTo(x-w,y);g.bezierCurveTo(x-w*1.3,y-h*.5,x-w*.2+b,y-h*.55,x+b*1.4,y-h);g.bezierCurveTo(x+w*.3+b,y-h*.6,x+w*1.35,y-h*.45,x+w,y);g.quadraticCurveTo(x,y+w*.35,x-w,y);g.fill()}}
const hose=(pts,w=9)=>{for(const [lw,c] of[[w+4,'#fffdf6'],[w,'#d9a521'],[w*.3,'#f7dc83']]){g.strokeStyle=c;g.lineWidth=lw*S;g.lineCap='round';g.beginPath();g.moveTo(pts[0],pts[1]);g.bezierCurveTo(...pts.slice(2));g.stroke()}};

/* ---------- the jobs ---------- */
const HI=['Tones dropped. Gotta go!','Who’s cooking at the station tonight?','Hydrate! Then heroics.','Smoke detectors: check those batteries!','Stay low and go!','Everybody goes home.','Stop, drop and roll!','Don’t mind me. Just checking hydrants.','Who parked in front of the hydrant?','See you all after shift!','Station’s clean. Is your room?','Has anyone fed the dogs?'];
let said=[];const line=()=>{if(!said.length)said=[...HI].sort(()=>Math.random()-.5);return said.pop()};
const off=async()=>{if(man.show&&man.x>-90*S&&man.x<W+90*S)await walk(man.x<W/2?-110*S:W+110*S,1.7);man.show=false};

/* turnouts go on for fire calls and ladder work; around the station, and on the ambulance, he is in uniform.
   He only ever changes out of sight. S.shiftFit can hold him to one or the other */
const CALL=new Set(['fire','ladder','climb']);
const wear=j=>{const f=B.S.shiftFit,k=f==='turnout'||f==='station'?f:CALL.has(j)?'turnout':'station';if(GEAR[k].rim){worn=k;G=GEAR[k];man.snap=true}};
const doJob=async j=>{const f=B.S.shiftFit;if(!man.show)wear(j);else if(!f&&(CALL.has(j)?'turnout':'station')!==worn){await off();wear(j)}await JOB[j].go()};
const JOB={
 fire:{name:'🚒 Put out a fire',async go(){
  await off();const b=box('#board .mgrid',{x:W*.05,y:H*.4,w:W*.6,h:H*.4,b:H*.8,r:W*.65});
  const fx=[.68,.8,.92].map((q,i)=>({x:W*q,y:i%2?FL-150*S:FL-20*S,s:0}));const top=clamp(b.b-6,H*.5,FL-60*S);fx[1].y=top;
  const f=put(2,()=>fx.forEach(q=>flame(q.x,q.y,q.s*1.25)));await run(1500,k=>fx.forEach((q,i)=>q.s=clamp(k*2-i*.35,0,1)));
  const v=await arrive('engine',W*.44-1000*S);await getOut(v);
  const port=()=>v.at(618,282);let on=false;
  const hs=put(6,()=>{const [hx,hy]=tip('AR'),[px,py]=port();hose([px,py,px+30*S,FL+30*S,hx-150*S,FL+20*S,hx-22*S,hy+4*S]);g.save();g.translate(hx,hy);g.rotate(aim());g.fillStyle='#22262c';g.beginPath();g.roundRect(-24*S,-8*S,52*S,16*S,5*S);g.fill();g.fillStyle='#d3202b';g.fillRect(-4*S,-8*S,8*S,16*S);g.restore()});
  let tgt=fx[0];const aim=()=>{const [hx,hy]=tip('AR');return on?Math.atan2(tgt.y-120*S-hy,tgt.x-hx)*.7-.12:-.1};
  const grab=()=>{const d=man.flip?-1:1;reach('AR',man.x+92*S*d,man.y-86*S,-1);reach('AL',man.x+50*S*d,man.y-52*S,-1)};MODE.hose=t=>{MODE.walk(t);grab()};man.carry='hose';await walk(W*.5,.9);man.carry='';
  MODE.brace=t=>{man.pose({lean:.1+Math.sin(t*22)*(on?.008:0),head:-.04,LLs:.42,LLe:.06,LRs:-.42,LRe:.42});grab()};SIDE.add('brace');man.dir=1;set('brace');await talk('Water on!',900);on=true;
  const wt=put(7,()=>{if(!on)return;const [hx,hy]=tip('AR'),a=aim(),x0=hx+30*S*Math.cos(a),y0=hy+30*S*Math.sin(a),mx=(x0+tgt.x)/2,my=Math.min(y0,tgt.y)-90*S;for(const [w,c] of[[19,'rgba(120,195,235,.55)'],[10,'rgba(200,235,250,.85)'],[4,'#fff']]){g.strokeStyle=c;g.lineWidth=w*S;g.lineCap='round';g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo(mx,my,tgt.x,tgt.y-26*S);g.stroke()}
   if(Math.random()<.8)bit({x:tgt.x+R(-14,14)*S,y:tgt.y-24*S,vx:R(-130,130)*S,vy:R(-220,-60)*S,ay:620*S,r:R(2,5)*S,c:'#bfe6f7',d:.7});if(Math.random()<.3)puff(tgt.x,tgt.y-40*S)});
  for(const q of fx){tgt=q;await run(1900,k=>q.s=1-ease(k));await run(300,()=>{})}
  on=false;drop(f);for(let i=0;i<8;i++)puff(pick(fx).x,FL-40*S);set('cheer');await talk('Fire’s out!',2000);set('idle');man.lift=0;
  man.carry='hose';await walk(v.at(640,0)[0]+60*S,1);man.carry='';drop(hs);drop(wt);await getIn(v);v.lights=false;await leave(v)}},

 ladder:{name:'🐱 Ladder truck cat rescue',async go(){
  await off();const ph=box('#photo',{x:W*.66,y:H*.22,w:W*.32});
  const cx=clamp(ph.x+ph.w*.45,W*.55,W-90*S),cy=clamp(ph.y+4,H*.16,H*.42);let held=false,meow=0;
  const cat=put(3,()=>{let x=cx,y=cy;if(held){[x,y]=tip('AR');y+=26*S;x+=14*S*(man.flip?-1:1)}sticker('cat',x-60*S,y-116*S,S*.95,held?0:Math.sin(clock*3)*.04);if(!held&&Math.sin(clock*1.6)>.2)bubble('Meow!',x,y-130*S)});
  await wait(900);
  let v;
  const L={x:0,y:0,ang:0,w:19*S,len:500*S},stop=clamp(cx-820*S,-420*S,W-1240*S);const piv=()=>{const p=v.at(...v.piv);L.x=p[0];L.y=p[1]};
  const lad=put(4.5,()=>{if(!v)return;piv();if(L.len>520*S)ladder(L.x,L.y,L.ang,L.len,L.w*.8,'#eef2f5','#8a949c');ladder(L.x,L.y,L.ang,Math.min(L.len,500*S),L.w,'#dfe5ea','#69747d');g.fillStyle='#2b3138';g.beginPath();g.arc(L.x,L.y,26*S,0,7);g.fill();g.fillStyle='#e3b72e';g.beginPath();g.arc(L.x,L.y,11*S,0,7);g.fill()});
  await arrive('truck',stop,true,q=>v=q);await getOut(v);await talk('Hang on, kitty!',1300);
  piv();const a1=Math.atan2(cy+20*S-L.y,cx-34*S-L.x),l1=Math.max(420*S,Math.hypot(cy+20*S-L.y,cx-34*S-L.x));
  await walk(L.x-0*S,1.3);const up=clamp(a1,-1.45,-.35);
  await run(2600,k=>L.ang=ease(k)*up);const l0=L.len;await run(Math.max(700,Math.abs(l1-l0)/(260*S)*1000),k=>L.len=mix(l0,l1,ease(k)));
  /* step up beside the turntable, then climb */
  set('free');face('b');man.pose({ALs:2.4,ARs:-2.4,LLs:.4,LLe:-.7});const y0=man.y,x0=man.x,s0=70*S;man.plant=false;await run(700,k=>{man.x=mix(x0,L.x+Math.cos(L.ang)*s0,ease(k));man.y=mix(y0,L.y+Math.sin(L.ang)*s0,ease(k))});
  const s1=Math.max(s0+40*S,L.len-150*S);await climb(L,s0,s1);L.free='AR';reach('AR',cx,cy-40*S,-1);await wait(500);held=true;cat.z=6;await wait(250);
  man.to.ARs=-1.5;man.to.ARe=-1.1;await talk('Gotcha!',1300);await climb(L,s1,s0);L.free='';
  const x2=man.x,y2=man.y;await run(600,k=>{man.x=mix(x2,L.x,k);man.y=mix(y2,FL-hipUp(),fast(k))});man.plant=true;set('cat');
  const hug=()=>{const d=man.flip?-1:1,q=man.view==='s';reach('AR',man.x+58*S*d,man.y-62*S,q?-1:1);reach('AL',man.x+(q?52:6)*S*d,man.y-(q?40:34)*S,-1)};MODE.cat=t=>{MODE.walk(t);hug()};MODE.hold=t=>{MODE.idle(t);hug()};set('hold');
  const lw=L.len;await run(900,k=>L.len=mix(lw,l0,ease(k)));await run(1800,k=>L.ang=up*(1-ease(k)));
  man.carry='cat';await walk(v.at(v.door,0)[0]+40*S,1.1);man.carry='';set('hold');await talk('Safe and sound.',1700);drop(cat);man.z=5;await getIn(v);v.lights=false;await leave(v);drop(lad)}},

 ambulance:{name:'🚑 Ambulance and gurney',async go(){
  await off();let bx=W*.13,by=FL-2,ride=false;const gy={x:0,y:FL,in:true,roll:0};
  const bear=put(6.5,()=>{const x=ride?gy.x+150*S:bx,y=ride?gy.y-108*S:by;if(gy.in&&ride)return;sticker('bear',x-60*S,y-(ride?118:134)*S,S*(ride?.72:.82),ride?0:Math.sin(clock*4)*.03);if(!ride&&Math.sin(clock*1.5)>.1)bubble('Ouch!',x,y-150*S)});
  await wait(900);const v=await arrive('ambo',clamp(W*.56,W*.13+520*S,W-800*S));await getOut(v);await talk('EMS is here!',1100);
  const rear=()=>v.at(v.rear,0)[0];man.z=6;await walk(rear()-60*S,1.5);
  gy.x=rear()+20*S;gy.y=FL-74*S;const gp=put(3.9,()=>{if(gy.in)return;sticker('gurney',gy.x,gy.y-170*S,S)});gy.in=false;
  set('free');face('s',1);man.pose({ALs:-1,ARs:-1.2,ALe:-.3,ARe:-.2});await wait(400);
  const hx=()=>gy.x+318*S,lx=()=>gy.x+14*S,hy=()=>gy.y-120*S;
  /* roll it out of the back, then get behind it */
  const g0=gy.x,m0=man.x;await run(1300,k=>{gy.x=mix(g0,rear()-360*S,ease(k));gy.y=mix(FL-74*S,FL,ease(clamp(k*1.6-.6,0,1)));man.x=mix(m0,rear()-400*S,ease(k));MODE.walk(man.t);man.to.lean=-.06;reach('AR',lx(),hy(),-1);reach('AL',lx()-4*S,hy()+4*S,-1)});gp.z=6;
  const push=async(x,side,sp)=>{MODE.push=t=>{MODE.walk(t);const q=side<0?hx():lx();reach('AL',q-6*S,hy()+4*S,-1);reach('AR',q+4*S,hy(),-1)};man.dir=Math.sign(x-man.x);man.speed=sp;set('push');const x0=man.x,o=gy.x-man.x;await run(Math.abs(x-x0)/(190*S*sp)*1000,k=>{man.x=mix(x0,x,k);gy.x=man.x+o});set('idle')};
  man.z=5;await walk(gy.x+372*S,1.2);man.z=5.5;await push(bx+372*S+90*S,-1,1);
  await talk('We’ve got you, buddy.',1500);const b0=bx,b1=gy.x+150*S;await run(800,k=>{bx=mix(b0,b1,k);by=FL-2-Math.sin(PI*k)*150*S-k*106*S});ride=true;
  man.z=5;await walk(gy.x-44*S,1.4);man.z=5.5;await push(rear()-376*S,1,1.15);
  /* up and in: the ambulance body hides it as it slides inside */
  set('free');face('s',1);const q0=gy.x,mm=man.x;gp.z=3.9;bear.z=3.95;await run(1700,k=>{gy.x=mix(q0,rear()+30*S,ease(k));gy.y=FL-ease(clamp(k*2.2,0,1))*74*S;man.x=mix(mm,rear()-70*S,ease(k));MODE.walk(man.t);reach('AR',lx()+6*S,hy(),-1);reach('AL',lx()-6*S,hy(),-1)});gy.in=true;
  await wait(300);set('cheer');await talk('All loaded!',1300);set('idle');man.z=5;await getIn(v);await leave(v);drop(gp);drop(bear)}},

 climb:{name:'🪜 Climb a ladder',async go(){
  const b=box('#board',{x:W*.05,y:H*.25,w:W*.6});const top=clamp(b.y+30*S,H*.2,H*.5),bx=clamp(b.x+b.w*R(.3,.75),150*S,W-150*S);
  await off();man.x=-110*S;man.show=true;stand(-110*S);
  const ang=-1.36,len=(FL-top)/Math.sin(-ang)+30*S,L={x:bx,y:FL,ang,len,w:27*S};let st=0,a=-.12;
  const lad=put(4.5,()=>{if(st===0){const hx=man.x+6*S,hy=man.y-104*S;ladder(hx-len*.45*Math.cos(a),hy-len*.45*Math.sin(a),a,len,14*S,'#f3dc8c','#9a7a1e')}else ladder(L.x,L.y,a,len,L.w,'#f3dc8c','#9a7a1e')});lad.z=6;
  MODE.lug=t=>{MODE.walk(t);reach('AR',man.x+50*S*(man.flip?-1:1),man.y-108*S,-1)};man.carry='lug';await walk(bx-70*S,.9);man.carry='';
  st=1;lad.z=4.5;set('free');face('b');man.pose({ALs:2.2,ARs:-1.7,ARe:-.4});await run(1300,k=>a=mix(-.12,ang,ease(k)));await wait(250);await walk(bx,.8);
  const s0=hipUp(),s1=Math.max(s0+60*S,len-160*S);await climb(L,s0,s1);
  L.free='AR';const [px,py]=[man.x+120*S,man.y-190*S];await run(3600,k=>{onLadder(L,s1);reach('AR',px+Math.sin(k*32)*44*S,py+Math.cos(k*32)*20*S,-1);if(Math.random()<.25)bit({x:px+R(-60,60)*S,y:py+R(-40,40)*S,r:R(3,8)*S,c:'#fff3b0',d:.7,star:1});if(k>.12&&!man.say&&k<.8)man.say='Nice view up here!'});man.say='';
  man.to.ARs=-2.6;await run(1500,()=>{onLadder(L,s1);man.to.ARs=-2.5;man.to.ARe=Math.sin(clock*9)*.35});L.free='';await climb(L,s1,s0);man.plant=true;set('idle');
  await walk(bx-70*S,1);set('free');face('b');man.pose({ALs:2.2,ARs:-1.7,ARe:-.4});await run(1100,k=>a=mix(ang,-.12,ease(k)));st=0;lad.z=6;man.carry='lug';await walk(W+len*.6,1.1);man.carry='';drop(lad);man.show=false}},

 pole:{name:'🔔 Slide down the pole',async go(){
  await off();const px=W*R(.3,.6);let h=0;const pl=put(4,()=>{const t=FL-h;const gr=g.createLinearGradient(px-9*S,0,px+9*S,0);gr.addColorStop(0,'#8c6414');gr.addColorStop(.35,'#ffeeb0');gr.addColorStop(1,'#a87a1c');g.fillStyle='#fffdf6';g.fillRect(px-13*S,-10,26*S,h);g.fillStyle=gr;g.fillRect(px-9*S,-10,18*S,h)});
  await run(700,k=>h=FL*ease(k));stand(px);man.say='Tones dropped!';set('free');face('s',1);man.plant=false;man.quick=30;const hold=y=>{man.x=px-48*S;man.y=y;reach('AL',px,y-182*S,-1);reach('AR',px,y-142*S,-1);man.to.LLs=-.95;man.to.LLe=1.0;man.to.LRs=-.75;man.to.LRe=1.05;man.to.lean=.06};
  hold(-60*S);Object.assign(man.p,man.to);await run(1500,k=>hold(mix(-60*S,FL-hipUp()+20*S,k*k*.6+k*.4)));man.quick=12;man.plant=true;set('idle');await wait(250);man.say='';await walk(W+120*S,2.1);man.show=false;
  await run(500,k=>h=FL*(1-ease(k)));drop(pl);const v=vehicle(pick(['engine','truck','ambo']),-1250*S);v.lights=true;v.wave=true;if(v.n==='truck'){const L=put(4.5,()=>{const p=v.at(...v.piv);ladder(p[0],p[1],0,500*S,19*S,'#dfe5ea','#69747d')});await v.go(W+80,5200,t=>t);drop(L)}else await v.go(W+80,4600,t=>t);drop(v)}},

 wash:{name:'🧽 Wash the engine',async go(){
  await off();const v=await arrive('engine',W*.5-540*S,false);await getOut(v);man.z=6;await talk('She’s a little dusty.',1400);
  const sp=put(5.9,()=>{const [x,y]=tip('AR');g.fillStyle='#f6c945';g.strokeStyle='#fffdf6';g.lineWidth=4*S;g.beginPath();g.roundRect(x-20*S,y-14*S,40*S,28*S,8*S);g.stroke();g.fill()});
  for(const q of[720,470,240]){await walk(v.at(q,0)[0],1.1);set('free');face('b');man.pose({ALs:.25,LLs:.1,LRs:-.1});const cx=man.x+92*S,cy=FL-235*S;await run(3000,k=>{reach('AR',cx+Math.cos(k*26)*40*S,cy+Math.sin(k*26)*42*S,-1);man.to.lean=Math.sin(k*26)*.04;if(Math.random()<.55)bit({x:cx+R(-80,80)*S,y:cy+R(-60,60)*S,vx:R(-12,12),vy:R(-45,-8),r:R(4,13)*S,d:1.7,bub:1})})}
  drop(sp);set('idle');for(let i=0;i<22;i++)bit({x:v.x+R(60,960)*S,y:FL-R(120,330)*S,r:R(8,18)*S,c:'#fffbe0',d:R(.8,2),star:1});await talk('Look at that shine!',1900);await getIn(v);await leave(v)}},

 jacks:{name:'💪 Work out',async go(){if(!man.show){stand(-110*S)}await walk(W*R(.25,.6),1);await talk('Station workout. Join me!',1500);set('jacks');let n=0;await run(10800,k=>{const c=Math.floor(k*10.8*6.4/(2*PI))+1;if(c!==n){n=c;man.say=String(n);man.sayT=1}});man.say='';set('idle');man.lift=0;await talk('Whew! Who wants pancakes?',2200)}},

 water:{name:'💧 Water break',async go(){if(!man.show)stand(W+110*S);await walk(W*R(.3,.75),.8);
  let sip=0;const c=put(6,()=>{const [x,y]=tip('AR');g.save();g.translate(x-3*S,y-2*S);g.rotate(-sip*1.05);
   const bottle=()=>{g.beginPath();g.roundRect(-12*S,-34*S,24*S,52*S,7*S);g.roundRect(-6*S,-45*S,12*S,14*S,3*S)};
   g.strokeStyle='#fffdf6';g.lineWidth=6*S;bottle();g.stroke();g.fillStyle='#d9f1fb';bottle();g.fill();g.fillStyle='#5db7e4';g.beginPath();g.roundRect(-10*S,-20*S,20*S,36*S,5*S);g.fill();g.fillStyle='#2359a8';g.fillRect(-12*S,-12*S,24*S,14*S);g.fillStyle='#fff';g.fillRect(-12*S,-7*S,24*S,3*S);if(sip<.3){g.fillStyle='#d3202b';g.beginPath();g.roundRect(-7*S,-49*S,14*S,8*S,2*S);g.fill()}g.restore()});
  MODE.cup=t=>{MODE.idle(t);const s=sip=ease(clamp(Math.sin(t*.9)*2.4-1,0,1));reach('AR',man.x+mix(66,47,s)*S,man.y-mix(72,G===GEAR.station?106:93,s)*S,1);man.to.head=s*-.1};set('cup');await wait(3600);man.say=pick(['Hydrate!','Hydrate, people!','Water break! Hydrate!']);await wait(3400);man.say='';await wait(4600);drop(c);set('idle')}},

 nap:{name:'😴 Night shift nap',async go(ms=16000){await off();const cx=W*.5,y=FL-84*S;
  const cot=put(4,()=>{g.lineCap='round';for(const [w,c] of[[15,'#fffdf6'],[9,'#6b4a26']]){g.strokeStyle=c;g.lineWidth=w*S;g.beginPath();for(const q of[-1,1]){g.moveTo(cx+q*160*S-30*S,FL-4*S);g.lineTo(cx+q*160*S+30*S,y+18*S);g.moveTo(cx+q*160*S+30*S,FL-4*S);g.lineTo(cx+q*160*S-30*S,y+18*S)}g.stroke()}g.fillStyle='#fffdf6';g.beginPath();g.roundRect(cx-204*S,y+6*S,408*S,26*S,11*S);g.fill();g.fillStyle='#4c6b3f';g.beginPath();g.roundRect(cx-200*S,y+10*S,400*S,18*S,8*S);g.fill();g.fillStyle='#f6f8fb';g.beginPath();g.roundRect(cx-196*S,y-26*S,96*S,38*S,17*S);g.fill()});
  const bl=put(6,()=>{const b=Math.sin(clock*1.5)*4*S;g.fillStyle='#fffdf6';g.beginPath();g.moveTo(cx-66*S,y+16*S);g.bezierCurveTo(cx-66*S,y-82*S-b,cx-10*S,y-84*S-b,cx+60*S,y-70*S);g.bezierCurveTo(cx+130*S,y-72*S,cx+206*S,y-104*S,cx+202*S,y+16*S);g.fill();g.fillStyle='#a3262b';g.beginPath();g.moveTo(cx-61*S,y+14*S);g.bezierCurveTo(cx-61*S,y-77*S-b,cx-10*S,y-79*S-b,cx+60*S,y-65*S);g.bezierCurveTo(cx+128*S,y-67*S,cx+200*S,y-98*S,cx+197*S,y+14*S);g.fill();g.fillStyle='#e9bd4f';g.fillRect(cx-60*S,y-8*S,256*S,7*S);
   for(let i=0;i<3;i++){const t=(clock*.32+i/3)%1;g.globalAlpha=Math.sin(PI*t);g.fillStyle='#fffdf6';g.strokeStyle='#27356b';g.lineWidth=5*S;g.font='900 '+(20+t*26)*S+'px Archivo,sans-serif';const zx=cx-150*S+t*46*S,zy=y-70*S-t*105*S;g.strokeText('Z',zx,zy);g.fillText('Z',zx,zy)}g.globalAlpha=1});
  stand(cx);man.mask=true;man.plant=false;man.rot=-PI/2;man.z=5;set('free');man.pose({});man.x=cx+14*S;man.y=y-26*S;try{await run(ms,()=>{})}finally{man.mask=false;man.rot=0}
  drop(bl);drop(cot);stand(cx);set('idle');await talk('I’m up! I’m up!',1500)}}
};
function bubble(t,x,y){g.font='700 '+Math.max(17,30*S)+'px Caveat,cursive';const w=g.measureText(t).width+26,h=Math.max(28,44*S);x=clamp(x,w/2+6,W-w/2-6);y=Math.max(y,h+8);g.fillStyle='#fffdf7';g.strokeStyle='#1f2340';g.lineWidth=2.5;g.beginPath();g.roundRect(x-w/2,y-h,w,h,h*.45);g.fill();g.stroke();g.beginPath();g.moveTo(x-8,y-2);g.lineTo(x,y+10);g.lineTo(x+8,y-2);g.fill();g.stroke();g.fillRect(x-7,y-5,14,4);g.fillStyle='#1f2340';g.textAlign='center';g.textBaseline='middle';g.fillText(t,x,y-h/2+1)}

/* ---------- frame loop, about 30 a second; 12 when he is just standing or asleep ---------- */
let clock=0,last=0,raf=0,gapMs=30;
function frame(t){raf=requestAnimationFrame(frame);const busyNow=props.length||bits.length||man.mode!=='idle';if(t-last<(busyNow?(man.mask?80:gapMs):80))return;const dt=Math.min(.1,(t-last)/1000||0);last=t;
 if(busy()){cv.style.visibility='hidden';return}cv.style.visibility='';step(dt)}
function step(dt){clock+=dt;man.t+=dt;size();MODE[man.mode]&&MODE[man.mode](man.t);[...steps].forEach(f=>f(dt));
 man.turn+=dt/.2;const q=man.snap?1:Math.min(1,dt*man.quick);man.snap=false;for(const k in man.p)man.p[k]+=norm(man.to[k]-man.p[k])*q;if(man.plant)plant();
 g.clearRect(0,0,W,H);const all=[...props];if(man.show)all.push({z:man.z,draw(){if(man.plant){g.fillStyle='rgba(20,22,40,.2)';g.beginPath();g.ellipse(man.x,FL,62*S,7*S,0,0,7);g.fill()}figure()}});
 all.sort((a,b)=>a.z-b.z).forEach(p=>{g.save();try{p.draw()}catch(e){if(!p.bad){p.bad=1;console.warn('drawing',e)}}g.restore()});
 bits=bits.filter(b=>(b.l-=dt/b.d)>0);for(const b of bits){b.vy+=b.ay*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.r+=b.grow*dt;g.globalAlpha=clamp(b.l*1.4,0,1);
  if(b.star){const r=b.r*Math.sin(PI*b.l);g.fillStyle=b.c;g.strokeStyle='#d9a521';g.lineWidth=1.5;g.beginPath();for(let i=0;i<8;i++){const a=i*PI/4,q=i%2?r*.32:r;g.lineTo(b.x+Math.cos(a)*q,b.y+Math.sin(a)*q)}g.closePath();g.fill();g.stroke()}
  else if(b.bub){g.fillStyle='rgba(225,245,255,.65)';g.strokeStyle='rgba(90,160,200,.9)';g.lineWidth=1.5;g.beginPath();g.arc(b.x,b.y,b.r,0,7);g.fill();g.stroke()}else{g.fillStyle=b.c;g.beginPath();g.arc(b.x,b.y,b.r,0,7);g.fill()}}g.globalAlpha=1;
 if(man.say&&man.show){const lx=man.mask?0:Math.sin(man.p.lean)*160*S;bubble(man.say,man.x+lx,man.y-185*S)}}

/* ---------- on and off ---------- */
const busy=()=>document.hidden||$('scrim').classList.contains('open')||!!document.querySelector('.pe')||['INPUT','TEXTAREA','SELECT'].includes((document.activeElement||{}).tagName);
let rest=0; /* "take a break" lasts until this time, on this screen only */
const onShift=()=>testing()||!!(B.onShift&&B.onShift()),dinerOn=()=>!!(window.Diner&&Diner.on()),want=()=>onShift()&&!dinerOn()&&Date.now()>rest;
const asleep=()=>{const h=new Date().getHours();return h>=NIGHT[0]||h<NIGHT[1]};
function reset(){gen++;steps.clear();props=[];bits=[];man.say='';man.carry='';man.mask=false;man.rot=0;man.plant=true;man.quick=12;man.lift=0;set('idle');man.z=5}
let bag=[],next=null;
async function shift(first){const q=gen;
 try{await wait(400);if(next){const j=next;next=null;await doJob(j)}
  else if(first&&!testing()){wear('');stand(-110*S);await walk(W*.2,1);set('wave');await talk('On shift. I’ve got the board!',2600);set('idle')}
  for(;;){
   if(asleep()&&!testing()){await off();wear('nap');await JOB.nap.go(R(...TONES)*1000);await doJob(pick(['pole','fire','ambulance']));continue}
   const end=clock+R(...EVERY());if(!man.show){wear('');const l=Math.random()<.5;stand(l?-110*S:W+110*S);await walk(W*(l?R(.1,.4):R(.6,.9)),1)}
   while(clock<end){const k=Math.random();if(k<.35)await walk(clamp(W*R(.08,.92),90*S,W-90*S),R(.6,1.1));else if(k<.6){set('wave');await talk(line());set('idle')}else if(k<.7){set('salute');await wait(2200);set('idle')}await wait(R(1200,2600));set('look');await wait(R(4000,9000));set('idle')}
   if(!bag.length)bag=Object.keys(JOB).filter(j=>testing()||j!=='nap').sort(()=>Math.random()-.5);await doJob(bag.pop())}
 }catch(e){if(e!==STOP){console.warn('dropped the hose',e);if(q===gen){reset();man.show=false;setTimeout(()=>q+1===gen&&shift(),20000)}}}}
function sync(){const w=!!(want()&&GEAR.station.rim&&GEAR.turnout.rim);if(w===!cv.hidden)return;
 if(w){cv.hidden=false;size();reset();man.show=false;last=performance.now();
  if(still){wear('');stand(W*.12);man.p={...REST};step(.03);return}
  raf=requestAnimationFrame(frame);shift(true)}
 else{cancelAnimationFrame(raf);reset();cv.hidden=true}
 B.render()}
function start(j){if(cv.hidden||still)return;next=j;reset();man.show=false;shift()}
window.shiftOn=()=>onShift()&&!dinerOn();
window.ShiftDad={get worn(){return worn},blink:()=>clock%4.3<.14||clock%11<.12,start,step,man,jobs:Object.keys(JOB)};
document.addEventListener('click',e=>{if(!e.target.closest('#ffbtn'))return;const o=Date.now()>rest;
 B.open('<h2>On shift</h2><p style="color:var(--mute);margin-top:-6px">'+(o?'Pick a job, or let him find his own work.':'He’s on a break.')+'</p>'+(o?'<div class="e-menu">'+Object.entries(JOB).map(([k,j])=>'<button type="button" class="btn" data-ffjob="'+k+'">'+j.name+'</button>').join('')+'</div>':'')+'<p style="margin:14px 0 6px;font-weight:800">What he wears</p><div class="chips">'+[['','Fits the job'],['station','Station uniform'],['turnout','Turnouts']].map(f=>'<button type="button" class="chip'+((B.S.shiftFit||'')===f[0]?' on':'')+'" style="--c:#a3262b" data-ffit="'+f[0]+'">'+f[1]+'</button>').join('')+'</div><div class="acts"><button type="button" class="btn" id="ffcl">Close</button><button type="button" class="btn pri" id="ffoff">'+(o?'Take an hour off':'Back to work')+'</button></div>');
 $('ffcl').onclick=B.close;$('ffoff').onclick=()=>{rest=o?Date.now()+3600e3:0;B.close();sync()};
 $('modal').querySelectorAll('[data-ffit]').forEach(x=>x.onclick=()=>{B.S.shiftFit=x.dataset.ffit;B.save();$('modal').querySelectorAll('[data-ffit]').forEach(y=>y.classList.toggle('on',y===x))});
 $('modal').querySelectorAll('[data-ffjob]').forEach(x=>x.onclick=()=>{B.close();start(x.dataset.ffjob)})});
for(const k in GEAR){const im=new Image();im.onload=()=>{const q=GEAR[k];q.img=im;q.dim=bakeDim(im,q.p);q.rim=bakeRim(im,q.p);if(GEAR.station.rim&&GEAR.turnout.rim){if(hash[1]&&JOB[hash[1]])next=hash[1];sync();setInterval(sync,2000)}};im.src='shift/jeremy-'+k+'.webp?v='+V}
})();
