const WATER='#2f8fd0',WATER2='#1c6ba6';
function stars(a,h=900){ctx.save();ctx.fillStyle=C.white;const g=ctx.globalAlpha;for(let i=0;i<55;i++){ctx.globalAlpha=g*a*(.3+.6*rnd(i+5));ctx.fillRect(rnd(i)*W,rnd(i+99)*h,4,4)}ctx.restore()}
function disc(x,y,r,c){ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill()}
function poly(p,c){ctx.fillStyle=c;ctx.beginPath();p.forEach((q,i)=>i?ctx.lineTo(...q):ctx.moveTo(...q));ctx.closePath();ctx.fill()}
function house(x,y,s,lit,c='#f7f3e8'){ctx.save();ctx.translate(x,y);ctx.scale(s,s);poly([[-34,0],[-34,-40],[34,-40],[34,0]],c);poly([[-44,-38],[0,-76],[44,-38]],C.orange);
  ctx.fillStyle='#17324f';ctx.fillRect(-20,-30,16,18);ctx.fillRect(5,-30,16,18);group(lit,()=>{ctx.fillStyle=C.yellow;ctx.fillRect(-20,-30,16,18);ctx.fillRect(5,-30,16,18)});ctx.restore()}
function panel(x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.strokeStyle='#c5d6e4';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(0,-20);ctx.lineTo(0,20);ctx.stroke();
  ctx.transform(1,0,-.45,1,0,0);ctx.fillStyle='#dfeaf3';ctx.fillRect(-64,-66,128,52);ctx.fillStyle='#1f5f9e';for(let i=0;i<4;i++)for(let j=0;j<2;j++)ctx.fillRect(-60+i*30.5,-62+j*23,28,20);ctx.restore()}
function pagoda(x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);for(let i=0;i<5;i++){const w=30-i*4,yy=-i*26;ctx.fillStyle=C.white;ctx.fillRect(-w*.6,yy-20,w*1.2,20);poly([[-w,yy-18],[-w*.55,yy-28],[w*.55,yy-28],[w,yy-18]],C.orange)}ctx.fillStyle=C.yellow;ctx.fillRect(-2,-154,4,26);ctx.restore()}
function surface(x0,x1,y,bottom,t,c,amp=5){ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(x0,bottom);for(let x=x0;x<=x1;x+=6)ctx.lineTo(x,y+Math.sin(x/38+t*2)*amp);ctx.lineTo(x1,bottom);ctx.fill()}

function s1(t){ // the biggest battery
  sky('#0d2f57','#17608f');
  const s=lerp(1.12,1,out(t,0,1.2)),X0=310,Y0=690,BW=460,BH=740,lake=io(t,1.7,2.5);
  ctx.save();ctx.translate(540,1060);ctx.scale(s,s);ctx.translate(-540,-1060);
  ctx.fillStyle=C.white;rr(460,628,160,66,18);ctx.fill();rr(X0,Y0,BW,BH,60);ctx.save();ctx.clip();ctx.fillStyle='#061428';ctx.fillRect(X0,Y0,BW,BH);
  for(let i=0;i<5;i++)group(out(t,-.2+i*.28,.1+i*.28),()=>{ctx.fillStyle=C.yellow;rr(X0+36,Y0+BH-36-(i+1)*134+12,BW-72,116,18);ctx.fill()});
  if(lake>0){ctx.save();ctx.beginPath();ctx.rect(X0,Y0+BH*(1-lake),BW,BH);ctx.clip();
    const g=ctx.createLinearGradient(0,Y0,0,Y0+500);g.addColorStop(0,'#5fb0dd');g.addColorStop(1,'#ffe2a8');ctx.fillStyle=g;ctx.fillRect(X0,Y0,BW,BH);disc(640,850,50,C.yellow);
    poly([[300,1180],[300,980],[390,890],[470,1000],[570,900],[680,1020],[780,940],[780,1180]],'#4d8f94');poly([[300,1190],[300,1080],[400,1010],[520,1110],[650,1040],[780,1120],[780,1190]],'#2f7a6d');
    pagoda(655,1062,.8);surface(X0,X0+BW,1150,Y0+BH+10,t,WATER,6);
    ctx.save();ctx.globalAlpha=.35;for(let i=0;i<16;i++){ctx.fillStyle=C.white;const w=40+rnd(i)*70;ctx.fillRect(X0+((rnd(i+4)*BW+t*18)%BW)-w/2,1180+i*15,w,5)}ctx.restore();
    ctx.fillStyle=C.white;ctx.save();ctx.translate(430+t*12,1240);poly([[-50,0],[50,0],[34,22],[-34,22]],C.white);poly([[-24,-4],[-24,-26],[24,-26],[24,-4]],C.orange);ctx.restore();ctx.restore()}
  ctx.restore();ctx.lineWidth=24;ctx.strokeStyle=C.white;rr(X0,Y0,BW,BH,60);ctx.stroke();
  group(1-lake,()=>bolt(540,1065,2.6,C.deep));ctx.restore();
  rich([['台灣最大的',C.white],['充電電池',C.yellow]],350,100,t,-.4);
  rich([['在哪裡？',C.white]],490,104,t,.3,1.8);rich([['就是',C.white],['日月潭',C.yellow]],490,116,t,1.9);
}
// daily curves, illustrative only
const CX=h=>120+(h-5)/19*850,CY=v=>1310-v*560;
const sun=h=>h<6||h>18?0:.55*Math.pow(Math.sin((h-6)/12*Math.PI),1.5);
const use=h=>.5+.22*(1/(1+Math.exp(-(h-8.5)*1.3)))+.13*Math.exp(-Math.pow((h-19)/2.1,2))-.25*(1/(1+Math.exp(-(h-23)*1.2)));
function s2(t){
  sky(C.navy,C.blue);
  rich([['太陽能',C.yellow],['中午最強',C.white]],370,104,t,.1,2.2);
  rich([['但',C.white],['晚上',C.orange],['用電還是很高',C.white]],370,96,t,2.3,4.2);
  rich([['所以要把電',C.white],['存起來',C.yellow]],370,104,t,4.3);
  const p=out(t,.1,.5);group(p,()=>{rr(60,600,960,860,40);ctx.fillStyle='#06142899';ctx.fill();
    ctx.strokeStyle='#5d83a6';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(110,1310);ctx.lineTo(980,1310);ctx.stroke();
    [['早上',7],['中午',12],['晚上',19]].forEach(([s,h])=>text(s,CX(h),1385,44,{w:700,c:C.mist}));text('示意圖',960,1440,30,{w:500,c:C.mist,align:'right'})});
  const h1=lerp(5,18.2,io(t,.4,2.1)),h2=lerp(5,24,io(t,.7,3.1));
  const area=(f,a,b,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(CX(a),CY(0));for(let h=a;h<=b;h+=.1)ctx.lineTo(CX(h),CY(f(h)));ctx.lineTo(CX(b),CY(0));ctx.fill()};
  if(t>.4)area(sun,5,h1,C.yellow);
  group(lin(t,.9,1.4),()=>text('太陽能',CX(12),CY(.2),48,{c:C.deep,w:800}));
  if(t>.7){ctx.strokeStyle=C.white;ctx.lineWidth=10;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();for(let h=5;h<=h2;h+=.1)h===5?ctx.moveTo(CX(h),CY(use(h))):ctx.lineTo(CX(h),CY(use(h)));ctx.stroke();group(lin(t,1.5,2),()=>text('用電量',CX(9.6),CY(.8),48,{w:700}))}
  group(out(t,2.4,2.8),()=>{const y=CY(use(19));disc(CX(19),y,17+4*Math.sin(t*7),C.orange);text('夜尖峰',CX(19),y-42,48,{c:C.orange,w:800})});
  const m=io(t,4.5,5.6);if(m>0)group(lin(t,4.5,4.7),()=>{const x=lerp(CX(12),CX(19),m),y=lerp(CY(.33),CY(.24),m)-Math.sin(Math.PI*m)*170;ctx.fillStyle=C.white;rr(x-48,y-84,40+56,14,6);ctx.fill();ctx.fillStyle=C.deep;ctx.strokeStyle=C.white;ctx.lineWidth=9;rr(x-62,y-70,124,170,22);ctx.fill();ctx.stroke();ctx.fillStyle=C.yellow;rr(x-46,y-52,92,134,12);ctx.fill();bolt(x,y+14,1,C.deep)});
}
const TUN=[[285,850],[470,1400],[560,1440],[690,1395]],CAB=[[470,1470],[470,1530],[905,1530],[905,1300]];
function line(p){ctx.beginPath();p.forEach((q,i)=>i?ctx.lineTo(...q):ctx.moveTo(...q))}
function s3(t){ // pumped storage: day, then night
  const n=io(t,6.6,7.7);sky('#2b86bf','#bfe0ea');group(n,()=>sky('#071830','#1b4a78'));stars(n);
  disc(860,lerp(690,1500,io(t,6.2,7.5)),70,C.yellow);group(n,()=>{disc(860,lerp(1000,690,n),56,'#f3ecd2')});
  const shade=(d,k)=>{ctx.fillStyle=d;return[d,k]};
  poly([[330,1400],[520,960],[640,1090],[790,930],[960,1100],[1090,1000],[1090,1400]],n<.5?'#7fb5bf':'#234e70');
  const pump=io(t,.9,6),gen=io(t,7.9,13.2),lv=pump-gen,up=lerp(785,715,lv),lo=lerp(1325,1372,lv);
  const G=lerpC('#3a8a6c','#1d4a55',n),E=lerpC('#6b5a4a','#33404f',n);
  surface(-10,370,up,900,t,lerpC(WATER,WATER2,n));surface(620,860,lo,1450,t,lerpC(WATER,WATER2,n));
  // terrain with two basins
  const T=[[-10,850],[60,868],[300,868],[340,700],[400,690],[640,1300],[670,1420],[800,1420],[840,1300],[1090,1300],[1090,1930],[-10,1930]];poly(T,E);
  ctx.strokeStyle=G;ctx.lineWidth=22;ctx.lineJoin='round';line([[336,704],[400,690],[640,1300]]);ctx.stroke();line([[838,1300],[1090,1300]]);ctx.stroke();
  for(let i=0;i<7;i++){const x=425+i*31,y=745+i*79;poly([[x-20,y+10],[x+4,y-52],[x+28,y+10]],G)}
  // tunnel
  ctx.lineCap='round';line(TUN);ctx.lineWidth=58;ctx.strokeStyle='#16283a';ctx.stroke();ctx.lineWidth=40;ctx.strokeStyle=lerpC(WATER,WATER2,n*.5);ctx.stroke();
  const fp=lin(t,.9,1.3)*(1-lin(t,5.7,6.1)),fg=lin(t,7.9,8.3)*(1-lin(t,13.4,13.8)),act=Math.max(fp,fg);
  group(act,()=>{ctx.setLineDash([34,54]);ctx.lineDashOffset=(fp>0?1:-1)*t*330;ctx.lineWidth=12;ctx.strokeStyle=C.white;line(TUN);ctx.stroke();ctx.setLineDash([])});
  // cable: grid -> pump by day, generator -> homes by night
  line(CAB);ctx.lineWidth=12;ctx.strokeStyle='#101f30';ctx.stroke();group(act,()=>{ctx.strokeStyle=C.yellow;ctx.lineWidth=9;ctx.stroke();ctx.setLineDash([22,50]);ctx.lineDashOffset=(fp>0?1:-1)*t*330;ctx.strokeStyle='#fff6d8';ctx.lineWidth=6;ctx.stroke();ctx.setLineDash([])});
  // powerhouse with a reversible pump-turbine
  ctx.fillStyle='#dfe9f1';rr(375,1325,190,165,34);ctx.fill();ctx.lineWidth=8;ctx.strokeStyle='#16283a';ctx.stroke();disc(470,1408,66,'#16283a');
  const ang=(Math.min(t,6)-.9)*-4*(t>.9)+(t>7.9?(t-7.9)*4:0);ctx.save();ctx.translate(470,1408);ctx.rotate(ang);for(let i=0;i<8;i++){ctx.rotate(TAU/8);ctx.fillStyle=act>.5?C.yellow:C.mist;ctx.beginPath();ctx.moveTo(8,-6);ctx.quadraticCurveTo(38,-22,56,4);ctx.quadraticCurveTo(32,-4,8,8);ctx.fill()}disc(0,0,14,C.white);ctx.restore();
  group(1-n,()=>{panel(912,1284,.62);panel(1008,1284,.62)});[[895,1.25,1],[1000,1.45,2]].forEach(([x,s,i])=>group(n,()=>house(x,1298,s,out(t,8.4+i*.3,8.8+i*.3))));
  pagoda(362,694,.55);
  // labels
  const lab=(s,x,y,c=C.deep,k=C.white,a=1)=>group(a,()=>{ctx.font=`800 42px ${FONT}`;const w=ctx.measureText(s).width+48;ctx.fillStyle=c;rr(x-w/2,y-50,w,70,35);ctx.fill();text(s,x,y,42,{w:800,c:k})});
  lab('日月潭',165,665);lab('下游水庫',735,1492);lab(n<.5?'抽水機':'發電機',470,1565,C.yellow,C.deep,Math.abs(n-.5)*2);
  group(out(t,2.8,3.2)*(1-lin(t,6.3,6.7)),()=>{ctx.strokeStyle=C.deep;ctx.lineWidth=6;ctx.setLineDash([14,12]);line([[420,735],[680,735]]);ctx.stroke();ctx.setLineDash([]);line([[660,745],[660,1300]]);ctx.stroke();poly([[645,762],[675,762],[660,736]],C.deep);poly([[645,1296],[675,1296],[660,1322]],C.deep);
    text('落差超過',692,940,48,{align:'left',c:C.deep,w:800});text('300 公尺',692,1015,70,{align:'left',c:C.deep})});
  {const g=ctx.createLinearGradient(0,470,0,640);g.addColorStop(0,'#061428e6');g.addColorStop(1,'#06142800');ctx.fillStyle=g;ctx.fillRect(0,0,W,640)}
  rich([['白天',C.yellow],['用太陽能的電',C.white]],350,96,t,.15,6.4);rich([['把水',C.white],['抽上山',C.yellow]],480,104,t,.6,6.4);
  rich([['晚上',C.orange],['把水放下來',C.white]],350,96,t,7.1);rich([['推動機組',C.white],['發電',C.yellow]],480,104,t,7.9);
}
function lerpC(a,b,t){const f=(s,i)=>parseInt(s.slice(1+i*2,3+i*2),16);return '#'+[0,1,2].map(i=>Math.round(lerp(f(a,i),f(b,i),clamp(t))).toString(16).padStart(2,'0')).join('')}
function s4(t){ // how much
  sky('#071830','#1b4a78');stars(1,1100);
  sub('日月潭一天可以存',340,t,.05,1e9,58);
  group(out(t,.1,.4),()=>{const v=Math.round(800*io(t,.2,1.5));ctx.font=`900 230px ${FONT}`;const w=ctx.measureText('800').width;text('近',540-w/2-125,580,92);text(v,540+w/2-20,580,230,{align:'right',c:C.yellow});text('萬度',540+w/2+5,580,92,{align:'left'})});
  group(out(t,1.8,2.2),()=>{ctx.font=`900 60px ${FONT}`;text('約 70 萬戶家庭用一天',540,705,64,{c:C.white})});
  for(let i=0;i<70;i++){const c=i%10,r=Math.floor(i/10);group(out(t,.9+r*.05+c*.02,1.3+r*.05+c*.02),()=>house(540+(c-4.5)*92,850+r*92,.86,out(t,1.9+i*.022,2.1+i*.022),'#c5d6e4'))}
  group(out(t,2,2.4),()=>{text('一間房子代表 1 萬戶',540,1475,40,{w:600,c:C.mist});text('以每戶平均每月用電 345 度估算',540,1528,34,{w:500,c:C.mist})});
}
function s5(t){ // water stores a lot, batteries react fast
  sky(C.navy,C.blue);
  rich([['水',C.yellow],['存得多，',C.white],['電池',C.yellow],['反應快',C.white]],360,92,t,.1);sub('兩種搭配，供電更穩',455,t,3.6,1e9,54);
  const card=(y,at,f)=>{const p=out(t,at,at+.6);group(p,()=>{ctx.translate(0,(1-p)*120);rr(70,y,940,470,36);ctx.save();ctx.clip();f(y);ctx.restore()})};
  const tag=(s,y)=>{ctx.fillStyle=C.yellow;ctx.font=`900 46px ${FONT}`;const w=ctx.measureText(s).width+56;rr(100,y+28,w,76,38);ctx.fill();text(s,100+w/2,y+84,46,{c:C.deep})};
  card(530,.4,y=>{const g=ctx.createLinearGradient(0,y,0,y+470);g.addColorStop(0,'#2b86bf');g.addColorStop(1,'#bfe0ea');ctx.fillStyle=g;ctx.fillRect(70,y,940,470);
    poly([[70,y+400],[70,y+230],[230,y+130],[400,y+270],[560,y+190],[760,y+330],[1010,y+220],[1010,y+400]],'#4d8f94');surface(60,1020,lerp(y+420,y+300,io(t,.8,2)),y+480,t,WATER,7);
    tag('抽蓄水力',y);text('近 800 萬度',540,y+415,84,{});});
  card(1040,1.6,y=>{ctx.fillStyle='#0c2a4a';ctx.fillRect(70,y,940,470);ctx.fillStyle='#33404f';ctx.fillRect(70,y+400,940,80);
    for(let i=0;i<3;i++){const x=110+i*165,on=out(t,2.6,2.7);ctx.fillStyle='#dfe9f1';rr(x,y+215,148,190,10);ctx.fill();for(let k=0;k<4;k++){ctx.fillStyle='#8ea9c0';ctx.fillRect(x+14+k*32,y+235,24,110);group(on,()=>{ctx.fillStyle=C.yellow;ctx.fillRect(x+14+k*32,y+235,24,110)})}bolt(x+74,y+375,.42,C.orange)}
    tag('儲能電池',y);const v=(.4*lin(t,2.2,2.6)).toFixed(1);text('反應只要',800,y+190,50,{w:700,c:C.mist});ctx.font=`900 150px ${FONT}`;text(v,765,y+330,150,{c:C.yellow});text('秒',915,y+330,72);text('台電龍潭儲能系統',800,y+385,34,{w:500,c:C.mist})});
}
function s6(t){ // close + teaser
  const n=io(t,2.3,3);sky('#071830','#17365c');stars(1-n,1200);
  group(1-n,()=>{turbine(790,900,230,1400,.35,{tp:0});poly([[-10,1390],[1090,1390],[1090,1930],[-10,1930]],'#24506a');[[190,2.3],[400,2.8],[600,2.1]].forEach(([x,s],i)=>house(x,1395,s,out(t,.5+i*.2,.8+i*.2)))});
  group(n,()=>{sky('#17608f','#f0a860');const y=lerp(1250,900,n);ctx.save();ctx.translate(540,y);ctx.rotate(t*.15);for(let i=0;i<12;i++){ctx.rotate(TAU/12);ctx.fillStyle=C.yellow;rr(-9,-235,18,60,9);ctx.fill()}ctx.restore();disc(540,y,145,C.yellow);
    poly([[-10,1240],[1090,1240],[1090,1930],[-10,1930]],'#123050');[230,540,850].forEach(x=>panel(x,1235,2.2))});
  rich([['風停了，天黑了',C.white]],350,100,t,.1,2.3);rich([['電還在',C.yellow]],485,116,t,.8,2.3);
  rich([['下一集',C.white]],350,92,t,2.6);rich([['陽光',C.yellow],['怎麼變成電？',C.white]],485,108,t,2.8);
  group(out(t,3,3.5),()=>{text('資料來源',540,1375,34,{w:700,c:C.mist});['台灣電力公司，經公視、中央社（2023）、數位時代報導','每戶用電：台電 2025 年統計；70 萬戶為本片估算'].forEach((s,i)=>text(s,540,1427+i*48,32,{w:500,c:C.mist}))});
}
// With narration, each scene's clock is stretched so its cues meet the spoken lines.
const warp=k=>t=>{let i=k.findIndex(p=>t<p[0]);if(i<0)return k.at(-1)[1]+t-k.at(-1)[0];i=Math.max(1,i);const[a,b]=k[i-1],[c,d]=k[i];return b+(t-a)/(c-a)*(d-b)};
const PLAIN=[[s1,5],[s2,6.5],[s3,14],[s4,5.5],[s5,6.5],[s6,5.5]],NARRATED=location.search==='?narrated';
const SCENES=NARRATED?PLAIN.map(([f],i)=>{const w=warp(TIMELINE[i]);return[t=>f(w(t)),TIMELINE[i].at(-1)[0]]}):PLAIN,X=.35,TAG='再生能源 EP.2 儲能';
window.STARTS=SCENES.reduce((a,s)=>[...a,a.at(-1)+s[1]],[0]);window.DURATION=STARTS.at(-1);
window.renderAt=T=>{ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.clearRect(0,0,W,H);
  let i=STARTS.findIndex((s,k)=>T<STARTS[k+1]);if(i<0)i=SCENES.length-1;const t=T-STARTS[i];
  const draw=(k,tt)=>{ctx.save();SCENES[k][0](tt);ctx.restore()};
  if(i>0&&t<X){draw(i-1,SCENES[i-1][1]+t);const y=(1-io(t,0,X))*H;ctx.save();ctx.beginPath();ctx.rect(0,y,W,H);ctx.clip();draw(i,t);ctx.restore()}else draw(i,t);
  ctx.fillStyle='#061428b0';rr(330,150,420,64,32);ctx.fill();text(TAG,540,194,34,{w:700});
  if(T>DURATION-.4){ctx.fillStyle=`rgba(6,20,40,${lin(T,DURATION-.4,DURATION)})`;ctx.fillRect(0,0,W,H)}};
window.ready=fetchFonts();
async function fetchFonts(){const s=[...PLAIN.map(s=>s[0]),TAG].join('');for(const w of[500,600,700,800,900])await document.fonts.load(`${w} 40px ${FONT}`,s);return document.fonts.size}
