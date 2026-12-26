/* Annie and Fredrika: a paper-puppet cowgirl and her paint horse who come out to ride across the board.
   They come out on the days picked in the horseshoe menu (S.ranch = {days:[0-6], from, to}), or during any calendar
   event with Fredrika, horse or riding in its title. Painted on top only; taps go straight through.
   Preview: add #ranch to the address, or #ranch=ride, jump, barrels, lasso, brush, treat, hay, bath, lead, zoom */
(()=>{
const B=window.Board;if(!B)return;
const hash=(location.hash.match(/^#ranch(?:=(\w+))?/)||0),demo=!!hash,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const V='3',$=id=>document.getElementById(id),R=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0],PI=Math.PI,clamp=(v,a,b)=>v<a?a:v>b?b:v,mix=(a,b,t)=>a+(b-a)*t,ease=t=>t<.5?2*t*t:1-2*(1-t)*(1-t);
if(!CanvasRenderingContext2D.prototype.roundRect)CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h,r){r=Math.min(+r||0,w/2,h/2);this.moveTo(x+r,y);this.arcTo(x+w,y,x+w,y+h,r);this.arcTo(x+w,y+h,x,y+h,r);this.arcTo(x,y+h,x,y,r);this.arcTo(x,y,x+w,y,r);this.closePath()};
const testing=()=>demo||+(B.S.ranchTest||0)>Date.now(),EVERY=()=>testing()?[2,5]:[50,110]; /* seconds between activities */

const AP={"ual":[282,329,134,313,108,438,54,125],"fal":[274,537,107,350,643,233,43,140],"uar":[610,329,127,313,166,438,51,125],"far":[635,537,111,349,690,233,44,140],"torso":[309,193,407,502,0,233,163,201],"head":[366,3,283,277,328,438,113,111],"thl":[343,588,170,567,236,0,68,227],"shl":[335,1016,142,513,380,0,57,205],"thr":[509,588,171,567,308,0,68,227],"shr":[546,1016,134,513,441,0,54,205],"torsob":[308,247,404,441,381,233,162,176],"headb":[366,7,287,499,167,233,115,200],"ualb":[283,328,123,314,0,438,49,126],"falb":[273,537,104,351,738,233,42,140],"uarb":[613,327,128,315,53,438,51,126],"farb":[641,537,108,349,784,233,43,140],"thlb":[339,582,173,573,0,0,69,229],"shlb":[334,1016,136,508,631,0,54,203],"thrb":[508,582,169,573,73,0,68,229],"shrb":[546,1016,136,508,689,0,54,203],"torsos":[401,285,231,401,547,233,92,160],"heads":[348,5,320,509,499,0,128,204],"uas":[406,333,123,304,275,438,49,122],"fas":[416,534,125,313,221,438,50,125],"ths":[392,578,218,573,145,0,87,229],"shs":[416,1022,227,496,286,233,91,198]};
const AJ={"SL":[352,378],"EL":[317,588],"HL":[322,838],"SR":[668,378],"ER":[703,588],"HR":[698,838],"PL":[425,705],"KL":[410,1085],"FL":[392,1497],"PR":[592,705],"KR":[610,1085],"FR":[628,1497],"NK":[510,262],"HP":[510,705],"s":{"A":[[462,392],[460,585],[496,800]],"L":[[504,705],[486,1085],[484,1500]]}};
const HP={"body":[471,66,921,556,60,0,387,234],"neck":[287,51,345,386,557,0,145,162],"head":[133,18,244,395,451,0,102,166],"NF1":[609,517,115,265,706,0,48,111],"NF2":[646,709,79,215,264,308,33,90],"NF3":[623,863,102,134,333,308,43,56],"FF1":[527,527,107,258,69,308,45,108],"FF2":[560,712,67,204,301,308,28,86],"FF3":[507,855,112,129,380,308,47,54],"NH1":[1210,499,144,243,200,308,60,102],"NH2":[1275,669,78,252,118,308,33,106],"NH3":[1256,860,93,127,431,308,39,53],"FH1":[1111,477,154,265,0,308,65,111],"FH2":[1166,669,97,251,155,308,41,105],"FH3":[1116,860,115,119,474,308,48,50],"tail":[1321,197,134,724,0,0,56,304]};
const HJ={"NB":[575,240],"PO":[322,185],"TL":[1352,232],"NF":[[668,572],[682,745],[690,893],[662,985]],"FF":[[590,560],[594,748],[592,885],[550,975]],"NH":[[1275,560],[1318,705],[1318,890],[1298,978]],"FH":[[1165,535],[1228,705],[1205,890],[1155,970]]};

/* her right side, from its own picture: used whenever she faces right, so her markings are always the real ones */
const HP2={"body":[525,41,911,579,67,0,383,243],"neck":[297,47,349,410,454,0,147,172],"head":[122,11,243,363,605,0,102,152],"NF1":[685,512,121,285,711,0,51,120],"NF2":[735,724,104,207,233,324,44,87],"NF3":[720,870,119,138,315,324,50,58],"FF1":[601,552,106,250,0,324,45,105],"FF2":[631,729,72,207,281,324,30,87],"FF3":[573,875,126,116,419,324,53,49],"NH1":[1259,494,169,248,49,324,71,104],"NH2":[1340,669,113,267,766,0,47,112],"NH3":[1339,875,110,126,369,324,46,53],"FH1":[1234,518,117,244,124,324,49,102],"FH2":[1222,689,124,242,177,324,52,102],"FH3":[1166,870,128,115,476,324,54,48],"tail":[1372,200,151,763,0,0,63,320]};
const HJ2={"NB":[590,235],"PO":[330,165],"TL":[1395,218],"NF":[[738,565],[768,760],[802,900],[766,998]],"FF":[[655,590],[668,765],[668,905],[616,985]],"NH":[[1330,555],[1398,705],[1415,905],[1382,995]],"FH":[[1275,570],[1310,725],[1268,900],[1206,980]]};

/* ---------- stage ---------- */
const css=document.createElement('style');css.textContent='#ranch{position:fixed;left:0;top:0;width:100vw;height:100vh;pointer-events:none;z-index:9}#ranch[hidden]{display:none}#rnbtn{padding:0;overflow:hidden;width:56px;background:#cfe3c0 url(shift/fredrika.webp?v='+V+') no-repeat;background-size:'+820*.42+'px auto;background-position:'+(6-HP.head[4]*.42)+'px '+(-1-HP.head[5]*.42)+'px}#rnbtn.off{opacity:.55}';document.head.appendChild(css);
const cv=document.createElement('canvas');cv.id='ranch';cv.hidden=true;cv.setAttribute('aria-hidden','true');document.body.appendChild(cv);const g=cv.getContext('2d');
let W=0,H=0,S=1,FL=0;
function size(){W=innerWidth;H=innerHeight;const d=Math.min(devicePixelRatio||1,W>1000?1:2),w=Math.round(W*d),h=Math.round(H*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}g.setTransform(d,0,0,d,0,0);S=Math.min(H*.27,W*.3)/290;FL=H-5}
let gen=0,clock=0;const STOP={},steps=new Set();
const run=(ms,fn)=>{const q=gen;return new Promise((ok,no)=>{let t=0;const f=dt=>{if(q!==gen){steps.delete(f);return no(STOP)}t+=dt*1000;const k=Math.min(1,t/ms);fn(k,dt);if(k>=1){steps.delete(f);ok()}};steps.add(f)})};
const wait=ms=>run(ms,()=>{});
let props=[],bits=[];const put=(z,draw)=>{const p={z,draw};props.push(p);return p},drop=p=>{props=props.filter(x=>x!==p)};
const bit=o=>{if(bits.length<220)bits.push({vx:0,vy:0,ay:0,l:1,d:1,r:4,c:'#fff',...o})};

/* a sheet of puppet parts, with a white paper rim and a darker copy for limbs on the far side */
const RIM=5;function Sheet(src,PART,far){const s={ok:false,rim:{},dim:{}},im=new Image();
 im.onload=()=>{for(const k in PART){const [,,,,x,y,w,h]=PART[k],c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(im,x,y,w,h,0,0,w,h);
   const e=document.createElement('canvas');e.width=w+RIM*2;e.height=h+RIM*2;const q=e.getContext('2d');for(let i=0;i<16;i++)q.drawImage(c,RIM+Math.cos(i*PI/8)*RIM,RIM+Math.sin(i*PI/8)*RIM);q.globalCompositeOperation='source-in';q.fillStyle='#fffdf6';q.fillRect(0,0,e.width,e.height);s.rim[k]=e;
   if(far.includes(k)){const z=c.getContext('2d');z.globalCompositeOperation='source-atop';z.fillStyle='rgba(18,16,30,.32)';z.fillRect(0,0,w,h);s.dim[k]=c}}s.ok=true};
 im.src=src+'?v='+V;
 s.draw=(n,out,dark)=>{const p=PART[n],f=p[2]/p[6];if(out)g.drawImage(s.rim[n],p[0]-RIM*f,p[1]-RIM*f,s.rim[n].width*f,s.rim[n].height*f);else if(dark&&s.dim[n])g.drawImage(s.dim[n],p[0],p[1],p[2],p[3]);else g.drawImage(im,p[4],p[5],p[6],p[7],p[0],p[1],p[2],p[3])};return s}
const FAR=['FF1','FF2','FF3','FH1','FH2','FH3'],HS=Sheet('shift/fredrika.webp',HP,FAR),HS2=Sheet('shift/fredrika2.webp',HP2,FAR);
const norm=a=>{while(a>PI)a-=2*PI;while(a<-PI)a+=2*PI;return a},vec=(a,b)=>({l:Math.hypot(b[0]-a[0],b[1]-a[1]),a:Math.atan2(b[1]-a[1],b[0]-a[0])});

/* ---------- Annie's closet: each outfit has its own sheet, fetched the first time she wears it ---------- */
const FITP={"denim":{"ual":[279,329,120,313,805,233,48,125],"fal":[274,537,93,353,639,233,37,141],"ualb":[279,329,120,313,0,437,48,125],"falb":[274,537,93,353,680,233,37,141],"uar":[621,329,119,313,52,437,48,125],"far":[652,537,94,352,721,233,38,141],"uarb":[621,329,119,313,104,437,48,125],"farb":[652,537,94,352,763,233,38,141],"uas":[428,348,85,291,189,437,34,116],"fas":[435,534,73,312,156,437,29,125],"torso":[312,193,398,498,119,233,159,199],"head":[363,5,289,275,227,437,116,110],"thl":[341,592,171,563,236,0,68,225],"shl":[330,1016,139,508,512,0,56,203],"thr":[508,592,171,563,308,0,68,225],"shr":[546,1016,140,508,572,0,56,203],"torsob":[308,247,404,441,377,233,162,176],"headb":[366,7,287,499,0,233,115,200],"heads":[348,5,320,509,380,0,128,204],"torsos":[401,285,231,401,543,233,92,160],"thlb":[339,582,173,573,0,0,69,229],"shlb":[334,1016,136,508,632,0,54,203],"thrb":[508,582,169,573,73,0,68,229],"shrb":[546,1016,136,508,690,0,54,203],"ths":[392,578,218,573,145,0,87,229],"shs":[416,1022,227,496,282,233,91,198]},"vest":{"ual":[283,329,121,313,0,439,48,125],"fal":[280,537,96,350,640,233,38,140],"ualb":[283,329,121,313,52,439,48,125],"falb":[280,537,96,350,682,233,38,140],"uar":[617,329,119,313,104,439,48,125],"far":[642,537,100,349,724,233,40,140],"uarb":[617,329,119,313,156,439,48,125],"farb":[642,537,100,349,768,233,40,140],"uas":[429,348,92,291,242,439,37,116],"fas":[435,534,76,309,208,439,30,124],"torso":[311,193,401,504,0,233,160,202],"head":[365,5,286,275,283,439,114,110],"thl":[341,598,171,557,236,0,68,223],"shl":[334,1016,133,510,380,0,53,204],"thr":[508,598,169,557,308,0,68,223],"shr":[549,1016,128,509,437,0,51,204],"torsob":[308,247,404,441,378,233,162,176],"headb":[366,7,287,499,164,233,115,200],"heads":[348,5,320,509,492,0,128,204],"torsos":[401,285,231,401,544,233,92,160],"thlb":[339,582,173,573,0,0,69,229],"shlb":[334,1016,136,508,624,0,54,203],"thrb":[508,582,169,573,73,0,68,229],"shrb":[546,1016,136,508,682,0,54,203],"ths":[392,578,218,573,145,0,87,229],"shs":[416,1022,227,496,283,233,91,198]},"rodeo":{"ual":[280,329,124,313,698,233,50,125],"fal":[273,537,98,354,522,233,39,142],"ualb":[280,329,124,313,752,233,50,125],"falb":[273,537,98,354,565,233,39,142],"uar":[614,329,125,313,806,233,50,125],"far":[645,537,102,352,608,233,41,141],"uarb":[614,329,125,313,0,436,50,125],"farb":[645,537,102,352,653,233,41,141],"uas":[424,348,96,291,89,436,38,116],"fas":[430,534,78,313,54,436,31,125],"torso":[309,193,403,498,0,233,161,199],"head":[364,3,287,277,131,436,115,111],"thl":[343,592,169,563,236,0,68,225],"shl":[334,1016,132,511,433,0,53,204],"thr":[508,592,166,563,308,0,66,225],"shr":[549,1016,127,512,378,0,51,205],"torsob":[308,247,404,441,260,233,162,176],"headb":[366,7,287,499,738,0,115,200],"heads":[348,5,320,509,490,0,128,204],"torsos":[401,285,231,401,426,233,92,160],"thlb":[339,582,173,573,0,0,69,229],"shlb":[334,1016,136,508,622,0,54,203],"thrb":[508,582,169,573,73,0,68,229],"shrb":[546,1016,136,508,680,0,54,203],"ths":[392,578,218,573,145,0,87,229],"shs":[416,1022,227,496,165,233,91,198]},"fringe":{"ual":[283,329,141,313,56,443,56,125],"fal":[278,537,126,350,695,233,50,140],"ualb":[283,329,141,313,116,443,56,125],"falb":[278,537,126,350,749,233,50,140],"uar":[597,329,141,313,176,443,56,125],"far":[615,537,130,349,803,233,52,140],"uarb":[597,329,141,313,236,443,56,125],"farb":[615,537,130,349,0,443,52,140],"uas":[424,348,124,291,341,443,50,116],"fas":[436,534,103,309,296,443,41,124],"torso":[310,193,401,521,381,0,160,208],"head":[363,4,287,276,395,443,115,110],"thl":[337,615,175,540,91,0,70,216],"shl":[298,1010,185,516,705,0,74,206],"thr":[508,615,168,540,165,0,67,216],"shr":[525,1010,189,517,545,0,76,207],"torsob":[308,247,404,441,433,233,162,176],"headb":[366,7,287,499,210,233,115,200],"heads":[348,5,320,509,78,233,128,204],"torsos":[401,285,231,401,599,233,92,160],"thlb":[337,615,175,540,236,0,70,216],"shlb":[298,1010,185,516,0,233,74,206],"thrb":[508,615,168,540,310,0,67,216],"shrb":[525,1010,189,517,625,0,76,207],"ths":[392,578,218,573,0,0,87,229],"shs":[394,1022,249,496,329,233,100,198]},"quilt":{"ual":[280,329,136,313,718,233,54,125],"fal":[275,537,103,350,534,233,41,140],"ualb":[280,329,136,313,776,233,54,125],"falb":[275,537,103,350,579,233,41,140],"uar":[605,329,132,313,0,440,53,125],"far":[636,537,108,349,624,233,43,140],"uarb":[605,329,132,313,57,440,53,125],"farb":[636,537,108,349,671,233,43,140],"uas":[424,348,111,291,150,440,44,116],"fas":[432,534,81,309,114,440,32,124],"torso":[307,193,405,511,381,0,162,204],"head":[365,4,285,276,198,440,114,110],"thl":[341,605,171,550,236,0,68,220],"shl":[333,1016,142,510,547,0,57,204],"thr":[508,605,172,550,308,0,69,220],"shr":[547,1016,134,509,608,0,54,204],"torsob":[308,247,404,441,272,233,162,176],"headb":[366,7,287,499,58,233,115,200],"heads":[348,5,320,509,666,0,128,204],"torsos":[401,285,231,401,438,233,92,160],"thlb":[339,582,173,573,0,0,69,229],"shlb":[334,1016,136,508,798,0,54,203],"thrb":[508,582,169,573,73,0,68,229],"shrb":[546,1016,136,508,0,233,54,203],"ths":[392,578,218,573,145,0,87,229],"shs":[416,1022,227,496,177,233,91,198]}};
const FITS=[{k:'sweater',n:'Cream sweater',f:'annie',p:AP},{k:'denim',n:'Denim shirt',f:'annie-denim',p:FITP.denim},{k:'vest',n:'Plaid & vest',f:'annie-vest',p:FITP.vest},{k:'rodeo',n:'Burgundy rodeo',f:'annie-rodeo',p:FITP.rodeo},{k:'fringe',n:'Fringe jacket',f:'annie-fringe',p:FITP.fringe},{k:'quilt',n:'Quilted jacket',f:'annie-quilt',p:FITP.quilt}];
const sheetOf=f=>f.s||(f.s=Sheet('shift/'+f.f+'.webp',f.p,['uas','fas','ths','shs']));let AS=sheetOf(FITS[0]),rack=[],wearing='sweater';
/* change before each activity: the outfit picked in the menu, or the next one off the rack */
async function dress(){const c=plan().outfit;let f=FITS.find(x=>x.k===c);if(!f){if(!rack.length)rack=FITS.map(x=>x.k).filter(k=>k!==wearing).sort(()=>Math.random()-.5);const k=rack.pop();f=FITS.find(x=>x.k===k)}const s=sheetOf(f);for(let i=0;i<40&&!s.ok;i++)await wait(150);if(s.ok){AS=s;wearing=f.k}}

/* ---------- Fredrika. Both pictures are kept facing left; dir 1 mirrors her to face right ---------- */
const right=()=>horse.dir>0,hj=()=>right()?HJ2:HJ,hs=()=>right()?HS2:HS;
/* the two pictures stand differently, so her right legs are first set to the same stance as her left */
const mkLeg=(sh,k,j,off,ref)=>{const f=[0,0,0];if(ref){let was=0;for(let i=0;i<3;i++){const t=norm(vec(ref[i],ref[i+1]).a-vec(j[i],j[i+1]).a);f[i]=t-was;was=t}}return{sh,k,j,off,f}};
const LEGS=[{},{}];for(const k of['NF','FF','NH','FH']){LEGS[0][k]=mkLeg(HS,k,HJ[k],[0,0]);LEGS[1][k]=k==='FH'?mkLeg(HS,k,HJ[k],[92,12]):mkLeg(HS2,k,HJ2[k],[0,0],HJ[k])}
const HO=[930,985],HK=.285;
const horse={x:0,y:0,dir:1,show:false,gait:'stand',ph:0,sp:0,lift:0,pitch:0,neck:0,nod:0,toNeck:0,toNod:0,tail:0,z:4,sag:0,leg:{},chew:0};
for(const k of['NF','FF','NH','FH'])horse.leg[k]=[0,0,0];
/* when each foot lands, how far legs swing and fold, and how much she bounces, for each gait */
const GAIT={walk:{o:{NH:0,NF:.27,FH:.5,FF:.77},a:.34,b:.5,up:3,neck:.05},trot:{o:{NH:0,FF:.02,FH:.5,NF:.52},a:.42,b:.85,up:10,neck:.03},canter:{o:{FH:0,NH:.16,FF:.2,NF:.42},a:.56,b:1.05,up:20,neck:.09}};
const HR=(p,o,a)=>{const c=Math.cos(a),s=Math.sin(a),x=p[0]-o[0],y=p[1]-o[1];return[o[0]+x*c-y*s,o[1]+x*s+y*c]};
function horseStep(dt){const h=horse,G=GAIT[h.gait],e=Math.min(1,dt*7);
 for(const k in h.leg){let t=[0,0,0];if(h.jump){const f=k[1]==='F',j=h.jump;t=f?[.95*j,-1.75*j,-.5*j]:[-.75*j,-.5*j,.35*j]}
  else if(G){const q=(h.ph+G.o[k])*2*PI,s=Math.sin(q),c=Math.max(0,Math.cos(q));t=[G.a*s,-(.05+G.b*Math.pow(c,1.3)),-(.05+.6*G.b*Math.pow(c,1.6))+.12]}
  else if(h.paw&&k==='NF')t=[.42+.2*Math.sin(clock*7),-.9,-.3];else if(h.gait==='stand'&&k==='FH'&&Math.sin(clock*.23)>.4)t=[.1,-.22,.3];
  const z=G||h.jump?Math.min(1,dt*22):e;for(let i=0;i<3;i++)h.leg[k][i]+=(t[i]-h.leg[k][i])*z}
 if(G){h.ph+=dt*h.sp/(4*Math.sin(G.a)*430*HK*S*(h.gait==='canter'?1.35:1))}
 h.neck+=(h.toNeck-h.neck)*Math.min(1,dt*3.2);h.nod+=(h.toNod-h.nod)*Math.min(1,dt*3.2);
 h.tail=Math.sin(clock*1.3)*.05+Math.max(0,Math.sin(clock*.5))**8*Math.sin(clock*9)*.16+(G?-(h.gait==='canter'?.5:h.gait==='trot'?.22:.06):0);
 /* set her down on her lowest hoof */
 let m=0;for(const k in h.leg){const l=LEGS[right()?1:0][k],j=l.j,q=h.leg[k];let p=HR(j[3],j[2],q[2]+l.f[2]);p=HR(p,j[1],q[1]+l.f[1]);p=HR(p,j[0],q[0]+l.f[0]);m=Math.max(m,p[1]+l.off[1])}
 h.sag=m;const bob=G?Math.abs(Math.sin(h.ph*2*PI))*G.up*S:0;h.roll=h.pitch+(G&&h.gait==='canter'?Math.sin(h.ph*2*PI)*.045:0);h.y=FL-h.lift-bob-(m-HO[1])*HK*S}
const nk=()=>{const G=GAIT[horse.gait];return horse.neck+(G?Math.sin(horse.ph*4*PI)*G.neck:Math.sin(clock*.8)*.012)};
/* a point on her, in picture coordinates, to the screen; part 'head' follows the neck and head */
function hp(x,y,part){let p=[x,y];if(part==='head'){if(right())p=[x-13,y-18];p=HR(p,hj().PO,horse.nod)}if(part)p=HR(p,hj().NB,nk());p=HR(p,HO,horse.roll||0);const k=HK*S;return[horse.x-(p[0]-HO[0])*k*horse.dir,horse.y+(p[1]-HO[1])*k]}
function inHorse(fn){const k=HK*S;g.save();g.translate(horse.x,horse.y);g.scale(-horse.dir*k,k);g.rotate(horse.roll||0);g.translate(-HO[0],-HO[1]);fn();g.restore()}
const at=(o,a,fn)=>{g.save();g.translate(...o);g.rotate(a);g.translate(-o[0],-o[1]);fn();g.restore()};
function hleg(k,out,far){const l=LEGS[right()?1:0][k],j=l.j,q=horse.leg[k],f=l.f;g.save();g.translate(...l.off);at(j[0],q[0]+f[0],()=>{at(j[1],q[1]+f[1],()=>{at(j[2],q[2]+f[2],()=>l.sh.draw(k+'3',out,far));l.sh.draw(k+'2',out,far)});l.sh.draw(k+'1',out,far)});g.restore()}
function drawHorse(){if(horse.lift<30*S||1){g.fillStyle='rgba(20,22,40,.2)';g.beginPath();g.ellipse(horse.x,FL,(210-Math.min(60,horse.lift/S*.4))*S*.8,8*S,0,0,7);g.fill()}
 inHorse(()=>{for(const out of[1,0]){at(hj().TL,horse.tail,()=>hs().draw('tail',out));hleg('FF',out,1);hleg('FH',out,1);
  hs().draw('body',out);hleg('NH',out);hleg('NF',out);
  at(hj().NB,nk(),()=>{hs().draw('neck',out);at(hj().PO,horse.nod+(horse.chew?Math.sin(clock*13)*.018:0),()=>{hs().draw('head',out);if(!out&&clock%5.3<.15){if(right())g.translate(-3,-22);g.fillStyle=right()?'#6b3420':'#5a2c1c';g.beginPath();g.ellipse(257,185,15,9,0,0,7);g.fill();g.strokeStyle='#1d0f0a';g.lineWidth=3;g.beginPath();g.arc(257,180,14,.4,2.7);g.stroke()}})})}})}

/* ---------- Annie: three views, like her husband's puppet ---------- */
const lim=(q,a,b,o)=>({s:q[0],m:q[1],e:q[2],u:vec(q[0],q[1]),v:vec(q[1],q[2]),a,b,o:o||q[0]}),al=[AJ.SL,AJ.EL,AJ.HL],ar=[AJ.SR,AJ.ER,AJ.HR],sl=AJ.s.L,sa=AJ.s.A;
const VIEW={f:{t:'torso',h:'head',AL:lim(al,'ual','fal'),AR:lim(ar,'uar','far'),LL:lim([AJ.PL,AJ.KL,AJ.FL],'thl','shl'),LR:lim([AJ.PR,AJ.KR,AJ.FR],'thr','shr')},
 b:{t:'torsob',h:'headb',AL:lim(al,'ualb','falb'),AR:lim(ar,'uarb','farb'),LL:lim([AJ.PL,AJ.KL,AJ.FL],'thlb','shlb'),LR:lim([AJ.PR,AJ.KR,AJ.FR],'thrb','shrb')},
 s:{t:'torsos',h:'heads',AL:lim(sa,'uas','fas',[sa[0][0]+14,sa[0][1]]),AR:lim(sa,'uas','fas'),LL:lim(sl,'ths','shs'),LR:lim(sl,'ths','shs')}};
const AK=275/1520,HIP=AJ.HP,REST={lean:0,head:0,ALs:0,ALe:0,ARs:0,ARe:0,LLs:0,LLe:0,LRs:0,LRe:0};
const annie={x:0,y:0,show:false,view:'f',flip:false,turn:1,dir:1,mode:'idle',t:0,lift:0,ride:false,say:'',z:5,quick:12,speed:1,p:{...REST},to:{...REST},pose(o){Object.assign(this.to,REST,o)}};
const Q=L=>VIEW[annie.view][L],K=()=>AK*S;
function face(v,dir=1){const f=v==='s'&&dir<0;if(annie.view===v&&annie.flip===f)return;annie.view=v;annie.flip=f;annie.turn=0;annie.snap=true}
function reach(L,px,py,bend){const q=Q(L),k=K(),c=Math.cos(-annie.p.lean),s=Math.sin(-annie.p.lean);let x=(px-annie.x)/k*(annie.flip?-1:1),y=(py-annie.y)/k;if(L[0]==='A')[x,y]=[x*c-y*s,x*s+y*c];x+=HIP[0]+q.s[0]-q.o[0];y+=HIP[1]+q.s[1]-q.o[1];
 const d=clamp(Math.hypot(x-q.s[0],y-q.s[1]),Math.abs(q.u.l-q.v.l)+8,q.u.l+q.v.l-2),b0=Math.atan2(y-q.s[1],x-q.s[0]),a=b0+bend*Math.acos(clamp((q.u.l**2+d*d-q.v.l**2)/(2*q.u.l*d),-1,1)),ex=q.s[0]+q.u.l*Math.cos(a),ey=q.s[1]+q.u.l*Math.sin(a),b=Math.atan2(q.s[1]+d*Math.sin(b0)-ey,q.s[0]+d*Math.cos(b0)-ex);
 annie.to[L+'s']=norm(a-q.u.a);annie.to[L+'e']=norm(b-q.v.a-norm(a-q.u.a))}
function tip(L){const q=Q(L),k=K(),a=q.u.a+annie.p[L+'s'],b=q.v.a+annie.p[L+'s']+annie.p[L+'e'];let x=q.o[0]+q.u.l*Math.cos(a)+q.v.l*Math.cos(b)-HIP[0],y=q.o[1]+q.u.l*Math.sin(a)+q.v.l*Math.sin(b)-HIP[1];if(L[0]==='A'){const c=Math.cos(annie.p.lean),s=Math.sin(annie.p.lean);[x,y]=[x*c-y*s,x*s+y*c]}return[annie.x+x*k*(annie.flip?-1:1),annie.y+y*k]}
function plant(){let m=0;for(const L of['LL','LR']){const q=Q(L);m=Math.max(m,q.s[1]-HIP[1]+q.u.l*Math.sin(q.u.a+annie.p[L+'s'])+q.v.l*Math.sin(q.v.a+annie.p[L+'s']+annie.p[L+'e']))}annie.y=FL-annie.lift-(m+22)*K()}
const alimb=(L,out,far)=>{const q=Q(L);g.save();g.translate(...q.o);g.rotate(annie.p[L+'s']);g.translate(-q.s[0],-q.s[1]);at(q.m,annie.p[L+'e'],()=>AS.draw(q.b,out,far));AS.draw(q.a,out,far);g.restore()};
/* part: 0 all of her, 1 only the leg on Fredrika's far side, 2 everything but that leg */
function drawAnnie(part=0){const k=K(),v=VIEW[annie.view],side=annie.view==='s',tn=.2+.8*ease(clamp(annie.turn,0,1));g.save();g.translate(annie.x,annie.y);g.scale(k*tn*(annie.flip?-1:1),k);g.translate(-HIP[0],-HIP[1]);
 for(const out of[1,0]){if(part===1){alimb('LL',out,1);continue}
  if(side)at(HIP,annie.p.lean,()=>alimb('AL',out,1));if(!part)alimb('LL',out,side);alimb('LR',out);
  at(HIP,annie.p.lean,()=>{AS.draw(v.t,out);if(!side){alimb('AL',out);alimb('AR',out)}
   at(AJ.NK,annie.p.head,()=>{AS.draw(v.h,out);if(!out&&annie.view==='f'&&(clock%4.1<.14||clock%9<.12))for(const x of[479,533]){g.fillStyle='#cf9a83';g.beginPath();g.ellipse(x,134,14,8,0,0,7);g.fill();g.strokeStyle='#3d2620';g.lineWidth=3;g.beginPath();g.arc(x,127,14,.5,2.65);g.stroke()}});
   if(side)alimb('AR',out)})}
 g.restore()}
const MODE={
 idle(t){const s=Math.sin(t*1.7);annie.pose({lean:s*.012,head:Math.sin(t*.6)*.07,ALs:.05+s*.02,ARs:-.05-s*.02,ALe:-.05,ARe:.05})},
 walk(t){const v=annie.speed,w=.34+.1*v,a=t*2*PI*(150*(.45+v*.75))/(4*Math.sin(w)*800*AK),s=Math.sin(a),c=Math.cos(a),kn=q=>.1+(.5+.3*v)*Math.pow(Math.max(0,q),1.4);annie.pose({lean:.02+.05*v,head:-.02,LLs:-s*w,LRs:s*w,LLe:kn(c),LRe:kn(-c),ALs:s*w-.1,ARs:-s*w-.1,ALe:-.3-.3*v,ARe:-.3-.3*v})},
 wave(t){MODE.idle(t);annie.to.ARs=-2.3;annie.to.ARe=-.3+Math.sin(t*9)*.35;annie.to.head=.06},
 cheer(t){const s=Math.sin(t*8);annie.pose({ALs:2.5+s*.15,ARs:-2.5+s*.15,head:s*.05});annie.lift=Math.abs(s)*20*S},
 /* in the saddle: thighs forward, knees bent, hands low over the horn */
 ride(t){const G=GAIT[horse.gait],b=G?Math.sin(horse.ph*4*PI):0,c=horse.gait==='canter';annie.pose({lean:(c?.2:.03)+b*.025+(horse.jump||0)*.3-(horse.roll||0)*horse.dir*0,head:-(c?.12:.02)-b*.02,LLs:-.98,LLe:.98+b*.04,LRs:-.94,LRe:.94+b*.05});const r=hp(752-(horse.jump||0)*70,96);reach('AL',r[0],r[1]+4*S,1);reach('AR',r[0]-3*S*horse.dir,r[1]-3*S,1);
  if(annie.wavy){annie.to.ARs=-2.5;annie.to.ARe=-.4+Math.sin(t*8)*.35}if(annie.lasso){annie.to.ARs=-2.75+Math.sin(clock*9)*.12;annie.to.ARe=-.25+Math.cos(clock*9)*.2}},
 free(){}
};
const set=m=>{annie.mode=m;annie.t=0;annie.lift=0;if(m==='walk'||m==='ride')face('s',m==='ride'?horse.dir:annie.dir);else if(m!=='free')face('f')};
const talk=async(s,ms)=>{annie.say=s;await wait(ms||1500+s.length*70);annie.say=''};
async function walk(x,v=1,m='walk'){const d=x-annie.x;if(Math.abs(d)<4)return;annie.dir=Math.sign(d);annie.speed=v;annie.mode='';set('walk');annie.also=m==='walk'?null:MODE[m];const x0=annie.x;await run(Math.abs(d)/(150*S*(.45+v*.75))*1000,k=>annie.x=x0+d*k);annie.also=null;set('idle')}
const stand=x=>{annie.x=x;annie.show=true;annie.ride=false;annie.view='f';annie.flip=false;annie.turn=1;annie.z=5;set('idle')};

/* Fredrika goes somewhere at a gait; speeds in drawing units a second */
const SP={walk:105,trot:215,canter:390};
async function go(x,gait='walk',each){const d=x-horse.x;if(Math.abs(d)<6)return;horse.dir=Math.sign(d);if(annie.ride&&annie.view==='s')annie.flip=horse.dir<0;horse.gait=gait;horse.sp=SP[gait]*S;const x0=horse.x;await run(Math.abs(d)/horse.sp*1000,(k,dt)=>{horse.x=x0+d*k;each&&each(k,dt)})}
const halt=()=>{horse.gait='stand';horse.sp=0};
const mount=()=>{annie.ride=true;annie.show=true;annie.z=4;set('ride');annie.turn=1;annie.snap=true};
const HALF=225; /* from her middle to past her nose, in drawing units */
/* they come in together: riding, or side by side */
async function rideIn(x,gait='walk',from=-1){horse.show=true;horse.toNeck=horse.toNod=0;horse.neck=horse.nod=0;horse.dir=-from;horse.x=from<0?-HALF*S-20:W+HALF*S+20;mount();await go(x,gait)}
async function rideOut(dir=1,gait='trot'){annie.wavy=true;setTimeout(()=>annie.wavy=false,2600);await go(dir>0?W+(HALF+20)*S:-(HALF+20)*S,gait);halt();horse.show=annie.show=annie.ride=false}
async function getOff(){halt();await wait(500);const p=hp(900,150);annie.ride=false;annie.z=6;annie.x=p[0];const y0=annie.y;set('free');face('b');annie.hold=true;annie.pose({ALs:2.2,ARs:-2.2,LLs:.1,LRs:-.1});await run(700,k=>annie.y=mix(y0,FL-817*K(),k*k));annie.hold=false;set('idle');await wait(200)}
async function getOn(){await walk(hp(890,0)[0],1.1);set('free');face('b');annie.pose({ALs:2.5,ARs:-2.5,LLs:.05,LRs:-.3,LRe:.4});await wait(350);const y0=annie.y;annie.hold=true;await run(650,k=>annie.y=mix(y0,hp(890,120)[1],ease(k)));annie.hold=false;mount();await wait(500)}
/* arrive on foot, leading her by the reins */
async function leadIn(x){horse.show=true;horse.neck=horse.nod=horse.toNeck=horse.toNod=0;horse.dir=1;horse.x=-(HALF+140)*S;stand(horse.x+(HALF+38)*S);annie.z=3.5;rope=true;await together(x)}
async function together(x,v=.55){annie.dir=Math.sign(x-horse.x)||1;annie.speed=v;annie.also=()=>{const b=hp(258,345,'head');reach('AL',annie.x-34*S*annie.dir,annie.y-52*S,-1)};set('walk');const sp=150*(.45+v*.75)*S,x0=horse.x,o=annie.x-horse.x;horse.dir=annie.dir;horse.gait='walk';horse.sp=sp;await run(Math.abs(x-x0)/sp*1000,k=>{horse.x=mix(x0,x,k);annie.x=horse.x+o});annie.also=null;halt();set('idle')}
let rope=false;

/* reins: saddle horn or her hands to the bit */
const leather=(a,b,sag,w=4.5,c='#4a2a1c')=>{for(const [lw,col] of[[w+2.6,'rgba(255,253,246,.75)'],[w,c]]){g.strokeStyle=col;g.lineWidth=lw*S;g.lineCap='round';g.beginPath();g.moveTo(...a);g.quadraticCurveTo((a[0]+b[0])/2,(a[1]+b[1])/2+sag*S,...b);g.stroke()}};
function reins(){const bitp=hp(252,342,'head');if(rope&&annie.show&&!annie.ride){leather(tip(annie.view==='s'?'AL':'AL'),bitp,16,5,'#2f6f8f');leather(hp(752,120),bitp,26)}else if(annie.ride&&!annie.wavyBoth)leather(tip('AL'),bitp,24);else leather(hp(745,105),bitp,34)}

/* ---------- props ---------- */
const box=(x,y,w,h,r,c,line='#fffdf6',lw=5)=>{g.beginPath();g.roundRect(x,y,w,h,r);g.strokeStyle=line;g.lineWidth=lw*S;g.stroke();g.fillStyle=c;g.fill()};
const heart=(x,y)=>bit({x,y,vx:R(-14,14),vy:R(-62,-38),r:R(8,14)*S,d:1.8,heart:1,c:pick(['#e0567a','#d3202b','#f08aa5'])});
const dust=()=>{if(Math.random()<.35)bit({x:horse.x-R(60,150)*S*horse.dir,y:FL-R(2,10)*S,vx:-horse.dir*R(10,60)*S,vy:R(-40,-8)*S,r:R(5,13)*S,d:.8,c:'rgba(196,164,120,.6)'})};
function bale(x,y=FL,k=1){const w=120*S*k,h=70*S*k;box(x-w/2,y-h,w,h,8*S,'#dcb654');g.strokeStyle='#b88f2f';g.lineWidth=2*S;for(let i=0;i<16;i++){g.beginPath();const a=x-w/2+8*S+(i*37%104)*S*k,b=y-h+10*S+(i*23%48)*S*k;g.moveTo(a,b);g.lineTo(a+14*S,b-4*S);g.stroke()}g.strokeStyle='#8f5a2a';g.lineWidth=4*S;for(const q of[-.22,.22]){g.beginPath();g.moveTo(x+w*q,y-h);g.lineTo(x+w*q,y);g.stroke()}}
function fence(x){for(const q of[-1,1]){box(x+q*30*S-7*S,FL-104*S,14*S,104*S,3*S,'#f7f3ea','#fffdf6',6);g.fillStyle='#cfc6b4';g.fillRect(x+q*30*S+3*S,FL-104*S,4*S,104*S)}for(const [y,c] of[[82,'#c8232c'],[52,'#2c64b5'],[24,'#c8232c']]){box(x-40*S,FL-y*S,80*S,12*S,5*S,'#fff');g.fillStyle=c;for(let i=0;i<3;i++)g.fillRect(x-36*S+i*28*S,FL-y*S,15*S,12*S)}}
function barrel(x,y=FL,k=1){const w=66*S*k,h=92*S*k;g.fillStyle='rgba(20,22,40,.18)';g.beginPath();g.ellipse(x,y,w*.6,7*S,0,0,7);g.fill();box(x-w/2,y-h,w,h,10*S,'#2c64b5');g.fillStyle='#f7f3ea';g.fillRect(x-w/2,y-h*.62,w,h*.24);g.fillStyle='rgba(255,255,255,.25)';g.fillRect(x-w*.36,y-h,w*.14,h);g.fillStyle='#1e4785';g.fillRect(x-w/2,y-h*.9,w,4*S);g.fillRect(x-w/2,y-h*.12,w,4*S)}

const SAY=['Good girl, Fredrika!','Who’s the prettiest horse in Utah?','Saddle up, kids!','Happy trails!','Did somebody finish their chores?','She thinks she’s a dog.','Just one more lap!'];let said=[];const line=()=>{if(!said.length)said=[...SAY].sort(()=>Math.random()-.5);return said.pop()};
const JOB={
 ride:{name:'🐎 Go for a ride',async go(){const d=pick([-1,1]);await rideIn(W*.5-d*W*.12,'walk',-d);halt();annie.wavy=true;await talk(line(),2600);annie.wavy=false;await wait(500);await go(W*.5+d*W*.12,'walk');await rideOut(d,'trot')}},
 jump:{name:'🚧 Jump the fence',async go(){const f=[W*.4,W*.74],p=put(3,()=>f.forEach(fence));let i=0;horse.show=true;horse.neck=horse.nod=horse.toNeck=horse.toNod=0;horse.dir=1;horse.x=-(HALF+20)*S;mount();
   await go(W+(HALF+20)*S,'canter',()=>{dust();let j=0,pit=0,l=0;for(const q of f){const u=(horse.x-q)/(235*S);if(Math.abs(u)<1){l=(1-u*u)*118*S;j=clamp((1-u*u)*1.6,0,1);pit=u*.3}}horse.lift=l;horse.jump=j;horse.pitch=-pit});
   horse.jump=0;horse.lift=0;horse.pitch=0;halt();await wait(500);horse.x=W+(HALF+20)*S;await go(W*.86,'walk');halt();annie.wavy=true;await talk('Clean round!',2000);annie.wavy=false;await rideOut(1,'trot');drop(p)}},
 barrels:{name:'🛢️ Barrel racing',async go(){const bs=[W*.24,W*.5,W*.76],ps=bs.map((x,i)=>put(5.5,()=>barrel(x,i%2?FL-46*S:FL,i%2?.9:1)));ps[1].z=3;const t0=clock;let on=true;const w=put(8,()=>{if(on)bubble(((clock-t0)).toFixed(1)+' sec',W*.5,FL-430*S)});
   horse.show=true;horse.dir=1;horse.x=-(HALF+20)*S;mount();await go(W*.92,'canter',dust);ps[0].z=ps[2].z=3;ps[1].z=5.5;await go(W*.08,'canter',dust);ps[0].z=ps[2].z=5.5;ps[1].z=3;await go(W*.6,'canter',dust);on=false;halt();annie.wavy=true;await talk('New barn record!',2200);annie.wavy=false;drop(w);await rideOut(1,'trot');ps.forEach(drop)}},
 lasso:{name:'🤠 Lasso practice',async go(){const tx=W*.8;let st=0,k=0;const steer=put(3,()=>{for(const q of[-34,30])box(tx+q*S-5*S,FL-52*S,10*S,52*S,2*S,'#9a6a3a');bale(tx,FL-42*S,.95);g.strokeStyle='#fffdf6';g.lineWidth=15*S;g.lineCap='round';const horn=()=>{g.beginPath();g.moveTo(tx-92*S,FL-128*S);g.quadraticCurveTo(tx-66*S,FL-98*S,tx-44*S,FL-104*S);g.quadraticCurveTo(tx-22*S,FL-98*S,tx+4*S,FL-128*S);g.stroke()};horn();g.strokeStyle='#d9c7a0';g.lineWidth=9*S;horn();box(tx-62*S,FL-118*S,36*S,52*S,10*S,'#7a4a26');g.fillStyle='#fff';for(const q of[-53,-35]){g.beginPath();g.arc(tx+q*S,FL-100*S,4.5*S,0,7);g.fill()}});
   const loop=put(7,()=>{if(!annie.show)return;const h=tip('AR'),hd=[tx-44*S,FL-112*S];g.strokeStyle='#d8b77a';g.lineWidth=5*S;g.lineCap='round';g.beginPath();if(st===1){const a=clock*9;g.moveTo(...h);g.lineTo(h[0]+Math.cos(a)*30*S,h[1]-34*S);g.stroke();g.beginPath();g.ellipse(h[0]+Math.cos(a)*14*S,h[1]-46*S,66*S,17*S,Math.sin(a)*.16,0,7)}else if(st===2){const x=mix(h[0],hd[0],k),y=mix(h[1]-46*S,hd[1],k)-Math.sin(PI*k)*70*S;g.moveTo(...h);g.quadraticCurveTo((h[0]+x)/2,(h[1]+y)/2+20*S,x,y);g.stroke();g.beginPath();g.ellipse(x,y,mix(66,34,k)*S,mix(17,12,k)*S,0,0,7)}g.stroke()});
   await rideIn(tx-470*S,'walk');halt();annie.lasso=true;st=1;await talk('Watch this…',2600);await wait(900);annie.lasso=false;st=2;await run(620,q=>k=ease(q));annie.lasso=false;await wait(250);annie.wavy=false;await talk('Got him!',1800);for(let i=0;i<10;i++)bit({x:tx+R(-60,30)*S,y:FL-R(80,150)*S,r:R(7,14)*S,star:1,c:'#fff3b0',d:R(.7,1.6)});await wait(700);st=0;drop(loop);await rideOut(-1,'trot');drop(steer)}},
 brush:{name:'🪮 Brush Fredrika',async go(){await leadIn(W*.48);rope=false;annie.z=6;await walk(hp(620,0)[0],.9);const br=put(7,()=>{const [x,y]=tip('AR');box(x-17*S,y-9*S,34*S,13*S,4*S,'#8a5a2c');g.fillStyle='#e9d9b0';g.fillRect(x-15*S,y+4*S,30*S,7*S)});
   for(const [q,y] of[[620,300],[1080,290],[1240,300]]){await walk(hp(q,0)[0]-46*S,.9);set('free');face('b');const cx=hp(q,y);await run(3300,k=>{const s=Math.sin(k*22);annie.pose({ALs:.2,lean:s*.03,head:s*.03});reach('AR',cx[0]+s*40*S,cx[1]+Math.abs(s)*14*S,1);if(Math.random()<.035)heart(...hp(280,60,'head'));horse.toNod=.06*s})}
   horse.toNod=0;drop(br);set('idle');for(let i=0;i<8;i++)bit({x:horse.x+R(-140,140)*S,y:FL-R(130,230)*S,r:R(7,14)*S,star:1,c:'#fffbe0',d:R(.8,1.8)});await talk('So shiny!',1700);await getOn();await rideOut(1,'walk')}},
 treat:{name:'🥕 Give her a carrot',async go(){horse.show=true;horse.dir=1;horse.neck=horse.nod=horse.toNeck=horse.toNod=0;horse.x=-(HALF+20)*S;await go(W*.4,'walk');halt();stand(W+90*S);let c=1;const ca=put(7,()=>{if(!c||!annie.show)return;const [x,y]=tip('AR');g.save();g.translate(x,y);g.scale(annie.flip?-1:1,1);g.rotate(-.15);g.fillStyle='#3f9a4a';for(const q of[-.5,0,.5]){g.beginPath();g.ellipse(-12*S,-q*7*S,13*S,4*S,q,0,7);g.fill()}g.beginPath();g.moveTo(-4*S,-7*S);g.lineTo((8+34*c)*S,0);g.lineTo(-4*S,7*S);g.closePath();g.strokeStyle='#fffdf6';g.lineWidth=4*S;g.stroke();g.fillStyle='#f08a24';g.fill();g.restore()});
   const nx=()=>hp(150,370,'head');horse.toNeck=0;await walk(nx()[0]+78*S,1);set('free');face('s',-1);annie.hold=false;MODE.offer=()=>{annie.pose({lean:.05});const n=nx();reach('AR',n[0]+22*S,n[1]+2*S,-1)};annie.mode='offer';await talk('Fredrika! Treat time!',1500);horse.toNeck=-.1;horse.toNod=-.06;await wait(900);horse.chew=1;await run(2200,k=>{c=1-k;if(Math.random()<.06)heart(...hp(280,60,'head'))});c=0;await wait(1200);horse.chew=0;horse.toNeck=horse.toNod=0;
   annie.mode='free';annie.pose({});reach('AR',...hp(230,170,'head'),-1);await wait(400);await run(2200,()=>{const n=hp(215,215,'head');annie.pose({lean:.03});reach('AR',n[0],n[1]+Math.sin(clock*6)*16*S,-1);if(Math.random()<.05)heart(...hp(280,40,'head'))});await talk('Good girl!',1500);drop(ca);await getOn();await rideOut(1,'walk')}},
 hay:{name:'🌾 Hay for dinner',async go(){
   /* the trough stands right where her mouth comes down */
   let q=HR([172,360],HJ2.PO,.28);q=HR(q,HJ2.NB,-.98);const X=W*.4-(q[0]-HO[0])*HK*S,ty=FL+(q[1]-HO[1])*HK*S+2*S,trough=front=>()=>{const w=128*S,h=FL-ty-6*S;if(!front){for(const u of[-1,1])box(X+u*44*S-6*S,FL-h*.7,12*S,h*.7,2*S,'#6e4722');return}g.beginPath();g.moveTo(X-w/2,FL-h);g.lineTo(X+w/2,FL-h);g.lineTo(X+w*.4,FL-h*.42);g.lineTo(X-w*.4,FL-h*.42);g.closePath();g.strokeStyle='#fffdf6';g.lineWidth=6*S;g.lineJoin='round';g.stroke();g.fillStyle='#9a6a3a';g.fill();g.strokeStyle='#7a5128';g.lineWidth=2.5*S;g.beginPath();g.moveTo(X-w*.45,FL-h*.72);g.lineTo(X+w*.45,FL-h*.72);g.stroke()};
   const t1=put(2.8,trough(0)),t2=put(4.2,trough(1));await leadIn(W*.4);rope=false;const bx=()=>X;await walk(W+130*S,1.3);let st=1;const y0=()=>annie.y-34*S;const hb=put(6.5,()=>st===1?bale(annie.x+46*S*(annie.flip?-1:1),y0()+34*S,.8):bale(px,py,.8));let px=0,py=FL;MODE.carry=()=>{const d=annie.flip?-1:1;reach('AR',annie.x+34*S*d,annie.y-12*S,-1);reach('AL',annie.x+30*S*d,annie.y-20*S,-1)};
   await walk(bx()+112*S,.8,'carry');px=X;const a=annie.y;st=2;set('free');face('s',-1);annie.pose({lean:.35,ARs:-1.1,ALs:-1});await run(500,k=>py=mix(a,ty+30*S,k*k));set('idle');hb.z=3.9;horse.toNeck=-.98;horse.toNod=.28;await wait(1500);horse.chew=1;await talk('Dinner is served.',1800);annie.dir=-1;set('wave');await run(4200,()=>{if(Math.random()<.12)bit({x:px+R(-40,40)*S,y:ty-20*S,vx:R(-30,30)*S,vy:R(-70,-20)*S,ay:200*S,r:R(2,4)*S,c:'#e2bf5c',d:.9})});set('idle');horse.chew=0;horse.toNeck=horse.toNod=0;await wait(1300);await getOn();await go(horse.x-60*S,'walk');await rideOut(-1,'walk');drop(hb);drop(t1);drop(t2)}},
 bath:{name:'🫧 Bath time',async go(){await leadIn(W*.5);rope=false;annie.z=6;await walk(hp(1000,0)[0]-46*S,1);const sp=put(7,()=>{const [x,y]=tip('AR');box(x-17*S,y-12*S,34*S,24*S,8*S,'#f6c945')});await talk('You rolled in the mud again?',2000);
   for(const [q,y] of[[1180,300],[560,330]]){await walk(hp(q,0)[0]-52*S,1);set('free');face('b');const c=hp(q,y);await run(3600,k=>{annie.pose({ALs:.2,lean:Math.sin(k*28)*.035});reach('AR',c[0]+Math.cos(k*28)*46*S,c[1]+Math.sin(k*28)*28*S,1);if(Math.random()<.7)bit({x:horse.x+R(-150,150)*S,y:FL-R(110,235)*S,vx:R(-10,10),vy:R(-40,-6),r:R(4,15)*S,d:2,bub:1})})}
   drop(sp);set('idle');await wait(300);annie.say='Uh oh…';await wait(700);await run(1500,k=>{horse.roll2=1;horse.toNod=Math.sin(k*60)*.25;horse.toNeck=Math.sin(k*50)*.12;for(let i=0;i<3;i++)bit({x:horse.x+R(-160,160)*S,y:FL-R(120,240)*S,vx:R(-260,260)*S,vy:R(-240,20)*S,ay:520*S,r:R(2,5)*S,c:'#bfe6f7',d:.8})});horse.toNod=horse.toNeck=0;annie.say='';set('cheer');await talk('Fredrika!!',1700);annie.lift=0;set('idle');await getOn();await rideOut(1,'trot')}},
 lead:{name:'🥾 Walk together',async go(){await leadIn(W*.42);await talk(line());for(let i=0;i<5;i++)heart(...hp(280,50,'head'));await together(W+(HALF+20)*S);rope=false;horse.show=annie.show=false}},
 zoom:{name:'💨 Fredrika gets loose',async go(){horse.show=true;horse.neck=horse.nod=horse.toNeck=horse.toNod=0;horse.dir=1;horse.x=-(HALF+20)*S;await go(W+(HALF+20)*S,'canter',dust);stand(-80*S);annie.say='Fredrika! Come back!';await walk(W*.45,2);annie.say='';await go(-(HALF+20)*S,'canter',dust);await talk('Every. Single. Time.',2000);horse.x=W+(HALF+20)*S;await go(annie.x+(HALF+36)*S,'walk');halt();horse.toNeck=-.18;await wait(600);set('free');face('s',1);await run(2400,()=>{const n=hp(200,200,'head');annie.pose({lean:.04});reach('AR',n[0]-6*S,n[1]+Math.sin(clock*6)*12*S,-1);if(Math.random()<.07)heart(...hp(280,40,'head'))});annie.say='I can’t stay mad at you.';await wait(2400);annie.say='';horse.toNeck=0;await getOn();await rideOut(-1,'trot')}}
};
function bubble(t,x,y){g.font='700 '+Math.max(17,30*S)+'px Caveat,cursive';const w=g.measureText(t).width+26,h=Math.max(28,44*S);x=clamp(x,w/2+6,W-w/2-6);y=Math.max(y,h+8);g.fillStyle='#fffdf7';g.strokeStyle='#1f2340';g.lineWidth=2.5;g.beginPath();g.roundRect(x-w/2,y-h,w,h,h*.45);g.fill();g.stroke();g.beginPath();g.moveTo(x-8,y-2);g.lineTo(x,y+10);g.lineTo(x+8,y-2);g.fill();g.stroke();g.fillRect(x-7,y-5,14,4);g.fillStyle='#1f2340';g.textAlign='center';g.textBaseline='middle';g.fillText(t,x,y-h/2+1)}

/* ---------- frame loop ---------- */
let last=0,raf=0;
function frame(t){raf=requestAnimationFrame(frame);if(t-last<(annie.show||horse.show||props.length?30:120))return;const dt=Math.min(.1,(t-last)/1000||0);last=t;if(busy()){cv.style.visibility='hidden';return}cv.style.visibility='';step(dt)}
function step(dt){clock+=dt;annie.t+=dt;size();[...steps].forEach(f=>f(dt));if(horse.show)horseStep(dt);
 if(annie.ride){const s=hp(898,150);annie.x=s[0];annie.y=s[1]-(GAIT[horse.gait]&&horse.gait==='trot'?Math.max(0,Math.sin(horse.ph*4*PI))*9*S:0)}
 MODE[annie.mode]&&MODE[annie.mode](annie.t);annie.also&&annie.also();annie.turn+=dt/.2;const q=annie.snap?1:Math.min(1,dt*annie.quick);annie.snap=false;for(const k in annie.p)annie.p[k]+=norm(annie.to[k]-annie.p[k])*q;if(!annie.ride&&!annie.hold)plant();
 g.clearRect(0,0,W,H);const all=[...props];
 if(horse.show)all.push({z:horse.z,draw(){if(annie.ride)drawAnnie(1);drawHorse();if(annie.ride)drawAnnie(2);reins()}});
 if(annie.show&&!annie.ride)all.push({z:annie.z,draw(){if(!annie.hold){g.fillStyle='rgba(20,22,40,.2)';g.beginPath();g.ellipse(annie.x,FL,46*S,6*S,0,0,7);g.fill()}drawAnnie()}});
 all.sort((a,b)=>a.z-b.z).forEach(p=>{g.save();try{p.draw()}catch(e){if(!p.bad){p.bad=1;console.warn('drawing',e)}}g.restore()});
 bits=bits.filter(b=>(b.l-=dt/b.d)>0);for(const b of bits){b.vy+=b.ay*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;g.globalAlpha=clamp(b.l*1.5,0,1);g.fillStyle=b.c;
  if(b.heart){const r=b.r;g.strokeStyle='#fffdf6';g.lineWidth=3*S;g.beginPath();g.moveTo(b.x,b.y+r);g.bezierCurveTo(b.x-r*1.7,b.y-r*.2,b.x-r*.8,b.y-r*1.4,b.x,b.y-r*.45);g.bezierCurveTo(b.x+r*.8,b.y-r*1.4,b.x+r*1.7,b.y-r*.2,b.x,b.y+r);g.stroke();g.fill()}
  else if(b.star){const r=b.r*Math.sin(PI*b.l);g.strokeStyle='#d9a521';g.lineWidth=1.5;g.beginPath();for(let i=0;i<8;i++){const a=i*PI/4,z=i%2?r*.32:r;g.lineTo(b.x+Math.cos(a)*z,b.y+Math.sin(a)*z)}g.closePath();g.fill();g.stroke()}
  else{if(b.bub){g.fillStyle='rgba(225,245,255,.65)';g.strokeStyle='rgba(90,160,200,.9)';g.lineWidth=1.5}g.beginPath();g.arc(b.x,b.y,b.r,0,7);g.fill();if(b.bub)g.stroke()}}g.globalAlpha=1;
 if(annie.say&&annie.show)bubble(annie.say,annie.x,annie.y-142*S)}

/* ---------- when they come out ---------- */
const busy=()=>document.hidden||$('scrim').classList.contains('open')||!!document.querySelector('.pe')||['INPUT','TEXTAREA','SELECT'].includes((document.activeElement||{}).tagName);
let until=0; /* "bring them out now" on this screen */
const plan=()=>B.S.ranch&&typeof B.S.ranch==='object'?B.S.ranch:{days:[]};
const due=()=>{if(testing()||Date.now()<until)return true;const p=plan(),n=new Date(),h=n.getHours();return((p.days||[]).includes(n.getDay())&&h>=(p.from??8)&&h<(p.to??21))||!!(B.eventNow&&B.eventNow(/fredrika|\bhorse|\briding\b|\bride\b/i))};
/* he has the board while he is on shift; they wait for their turn */
const taken=()=>{const s=$('shift');return !!(s&&!s.hidden)||!!(window.Diner&&Diner.on())};
function reset(){gen++;steps.clear();props=[];bits=[];annie.say='';annie.also=null;annie.wavy=annie.lasso=annie.hold=false;annie.ride=false;annie.show=horse.show=false;rope=false;horse.jump=0;horse.lift=0;horse.pitch=0;horse.chew=0;horse.toNeck=horse.toNod=horse.neck=horse.nod=0;halt();set('idle')}
let next=null,bag=[];
async function loop(){const q=gen;try{await wait(500);for(;;){let j=next;next=null;if(!j){if(!bag.length)bag=Object.keys(JOB).sort(()=>Math.random()-.5);j=bag.pop()}await dress();await JOB[j].go();annie.show=horse.show=false;await wait(R(...EVERY())*1000)}}
 catch(e){if(e!==STOP){console.warn('lost a stirrup',e);if(q===gen){reset();const k=gen;setTimeout(()=>k===gen&&!cv.hidden&&loop(),15000)}}}}
function sync(){const w=!!(due()&&!taken()&&AS.ok&&HS.ok&&HS2.ok&&!still);if(w===!cv.hidden)return;if(w){cv.hidden=false;size();reset();last=performance.now();raf=requestAnimationFrame(frame);loop()}else{cancelAnimationFrame(raf);reset();cv.hidden=true}}
function start(j){next=j;if(cv.hidden){until=Date.now()+3600e3;sync()}else{reset();loop()}}
window.Ranch={wear:k=>{const f=FITS.find(x=>x.k===k);AS=sheetOf(f);rack=[k]},get wearing(){return wearing},start,step,annie,horse,jobs:Object.keys(JOB)};
window.ranchBtn=()=>'<button class="pill gear" id="rnbtn" aria-label="Annie and Fredrika"></button>';
const DN=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
function menu(){const p=plan(),out=!cv.hidden,wait1=taken();
 B.open('<h2>Annie &amp; Fredrika</h2><p style="color:var(--mute);margin-top:-6px">'+(wait1?'They’ll come out when the board is free.':'Pick something for them to do right now.')+'</p>'+(wait1?'':'<div class="e-menu">'+Object.entries(JOB).map(([k,j])=>'<button type="button" class="btn" data-rn="'+k+'">'+j.name+'</button>').join('')+'</div>')
  +'<p style="margin:14px 0 6px;font-weight:800">Days they come out by themselves</p><div class="chips">'+DN.map((d,i)=>'<button type="button" class="chip'+((p.days||[]).includes(i)?' on':'')+'" style="--c:#7a3d6e" data-rd="'+i+'">'+d+'</button>').join('')+'</div>'
  +'<p style="margin:14px 0 6px;font-weight:800">What Annie wears</p><div class="chips">'+[{k:'',n:'Surprise me'},...FITS].map(f=>'<button type="button" class="chip'+((p.outfit||'')===f.k?' on':'')+'" style="--c:#8a5a2c" data-rf="'+f.k+'">'+f.n+'</button>').join('')+'</div>'
  +'<div class="acts"><button type="button" class="btn" id="rncl">Close</button>'+(out?'<button type="button" class="btn pri" id="rnoff">Back to the barn</button>':'')+'</div>');
 $('rncl').onclick=B.close;if($('rnoff'))$('rnoff').onclick=()=>{until=0;B.close();if(due()){napTo=Date.now()+3600e3}sync()};
 $('modal').querySelectorAll('[data-rn]').forEach(x=>x.onclick=()=>{napTo=0;B.close();start(x.dataset.rn)});
 $('modal').querySelectorAll('[data-rd]').forEach(x=>x.onclick=()=>{const i=+x.dataset.rd,q=plan(),d=new Set(q.days||[]);d.has(i)?d.delete(i):d.add(i);B.S.ranch={...q,days:[...d].sort()};B.save();x.classList.toggle('on')});
 $('modal').querySelectorAll('[data-rf]').forEach(x=>x.onclick=()=>{B.S.ranch={days:[],...plan(),outfit:x.dataset.rf};B.save();$('modal').querySelectorAll('[data-rf]').forEach(y=>y.classList.toggle('on',y===x))})}
let napTo=0;const due0=due;
document.addEventListener('click',e=>{if(e.target.closest('#rnbtn'))menu()});
if(hash[1]&&JOB[hash[1]])next=hash[1];
const go0=sync;setInterval(()=>{if(Date.now()<napTo){if(!cv.hidden){cancelAnimationFrame(raf);reset();cv.hidden=true}return}go0()},1000);B.render();
})();
