function lerpC(a,b,t){const f=(s,i)=>parseInt(s.slice(1+i*2,3+i*2),16);return '#'+[0,1,2].map(i=>Math.round(lerp(f(a,i),f(b,i),clamp(t))).toString(16).padStart(2,'0')).join('')}
function steam(x,y,t,a=1){for(let i=0;i<9;i++){const u=(i/9+t*.28)%1;group(a*.5*Math.sin(Math.PI*u),()=>disc(x+Math.sin(u*5+i)*16+u*34,y-u*190,14+u*36,'#eaf3fa'))}}
function panel(x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);line([[0,0],[0,60]],'#8ea9c0',10);poly([[-95,10],[55,10],[95,-80],[-55,-80]],'#e4ebf1');poly([[-84,3],[50,3],[84,-73],[-50,-73]],'#1f63b0');for(let i=1;i<4;i++)line([[lerp(-84,50,i/4),3],[lerp(-50,84,i/4),-73]],'#7fb3ea',3);line([[-67,-35],[67,-35]],'#7fb3ea',3);ctx.restore()}
function card(x,y,w,h,r=36,c='#061428d0'){ctx.fillStyle=c;rr(x,y,w,h,r);ctx.fill()}
const GREEN='#7be08f',GREY='#9aa8b5';
const BG=()=>sky('#0a2a4d','#14506b');
function cert(x,y,s,r=0){ctx.save();ctx.translate(x,y);ctx.rotate(r);ctx.scale(s,s);ctx.fillStyle='#00000040';rr(-64,-82,140,176,14);ctx.fill();ctx.fillStyle='#fbf6e6';rr(-70,-90,140,176,14);ctx.fill();ctx.strokeStyle='#3ba866';ctx.lineWidth=6;rr(-59,-79,118,154,8);ctx.stroke();bolt(0,-32,.7,'#3ba866');line([[-38,20],[38,20]],'#a9b9a5',7);line([[-38,38],[8,38]],'#a9b9a5',7);poly([[24,48],[50,48],[50,100],[37,88],[24,100]],C.orange);disc(37,48,20,C.yellow);ctx.restore()}
function orb(x,y,s,t=0){glow(x,y,95*s,'#ffc53d',.55+.1*Math.sin(t*5));disc(x,y,46*s,'#0b2c50');bolt(x,y,.72*s)}
function factory(x,y,s,on=1){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='#8ea4b6';ctx.fillRect(62,-190,30,90);poly([[-110,0],[-110,-95],[-50,-140],[-50,-95],[10,-140],[10,-95],[110,-95],[110,0]],'#dfe7ee');for(let i=0;i<4;i++){ctx.fillStyle=lerpC('#38546d','#ffc53d',on);ctx.fillRect(-92+i*50,-70,32,34)}ctx.restore()}
function pylon(x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.lineCap='round';const c='#b9cbd9';line([[-45,0],[-12,-210],[12,-210],[45,0]],c,8);line([[-38,-45],[24,-130],[-20,-130],[38,-45]],c,5);[-130,-180].forEach(h=>line([[-75,h],[75,h]],c,8));ctx.restore()}
// The globe turns from the previous market to this one, so the trip reads as one journey.
function globe(t,from,to){const k=io(t,0,1.3),cx=225,cy=795,R=165,lo=lerp(from[0],to[0],k),la=lerp(from[1],to[1],k);glow(cx,cy,R*1.45,'#3f8fe0',.4);
  const pr=d3.geoOrthographic().scale(R).translate([cx,cy]).rotate([-lo,-la*.75]).precision(.5),path=d3.geoPath(pr,ctx);let g=ctx.createRadialGradient(cx-60,cy-60,10,cx,cy,R);g.addColorStop(0,'#3a92d6');g.addColorStop(1,'#0b3466');disc(cx,cy,R,g);ctx.beginPath();path(LAND);ctx.fillStyle='#4fa583';ctx.fill();
  g=ctx.createRadialGradient(cx-70,cy-70,R*.5,cx-40,cy-40,R*1.5);g.addColorStop(0,'#02081400');g.addColorStop(1,'#020814b0');disc(cx,cy,R,g);
  const p=out(t,1.1,1.5),[x,y]=pr(to);group(p,()=>{for(let i=0;i<2;i++){const u=(t*.7+i/2)%1;group(1-u,()=>{ctx.strokeStyle=C.yellow;ctx.lineWidth=5;ctx.beginPath();ctx.arc(x,y,10+u*48,0,TAU);ctx.stroke()})}disc(x,y,14,C.yellow);disc(x,y,6,C.deep)})}
function stat(t,a,b,c){group(out(t,1.3,1.7),()=>{card(425,650,595,300,36);text(a,722,722,46,{w:700,c:C.mist});text(b,722,830,70,{c:C.yellow});text(c,722,906,40,{w:600,c:C.mist})})}
const P={tw:[121,23.7],eu:[10,49],us:[-98,39],jp:[-222,36.5],cn:[-255,35]};

function s1(t){ // everything mixes in the grid
  BG();ctx.fillStyle='#0b2c50';ctx.fillRect(0,1500,W,H);turbine(190,840,140,1060,t*SPIN*1.5);panel(540,1000,1.15);line([[440,1062],[640,1062]],'#8ea9c0',8);
  steam(925,850,t,.7);poly([[850,1062],[872,880],[978,880],[1000,1062]],'#8a98a5');ctx.fillStyle='#6c7a87';ctx.fillRect(866,872,118,18);
  const src=[[190,GREEN],[540,C.yellow],[925,GREY]],mix=[540,1290];src.forEach(([x])=>line([[x,1075],[x,1160],[mix[0]+(x-540)*.35,1240]],'#315b80',12));line([[540,1360],[540,1520]],'#315b80',16);
  for(let i=0;i<54;i++){const[x,c]=src[i%3],u=(rnd(i)+t*.42)%1,x1=mix[0]+(x-540)*.35;if(u<.5)disc(x,lerp(1075,1160,u*2),10,c);else disc(lerp(x,x1,u*2-1),lerp(1160,1240,u*2-1),10,c)}
  glow(540,1290,300,'#3f8fe0',.35);ctx.fillStyle='#061428';rr(250,1215,580,160,80);ctx.fill();ctx.save();rr(250,1215,580,160,80);ctx.clip();for(let i=0;i<110;i++){const a=i*2.4+t*(.9+rnd(i));disc(540+Math.cos(a)*(40+rnd(i+4)*240),1295+Math.sin(a*1.3)*(10+rnd(i+8)*58),10,src[i%3][1])}ctx.restore();ctx.strokeStyle='#7fb3ea';ctx.lineWidth=7;rr(250,1215,580,160,80);ctx.stroke();
  for(let i=0;i<9;i++){const u=(i/9+t*.6)%1;disc(540,lerp(1385,1500,u),10,src[i%3][1])}factory(540,1680,1.25);
  rich([['買綠電，',C.yellow],['怎麼證明？',C.white]],350,102,t,-.4);rich([['電進了電網，',C.white],['全混在一起',C.yellow]],485,86,t,2.3);
}
function s2(t){ // 1,000 kWh becomes a certificate
  BG();const n=Math.round(1000*io(t,.5,2.6)),p=out(t,2.7,3.2);turbine(270,880,210,1290,t*SPIN*1.5);ctx.fillStyle='#2f7a63';ctx.fillRect(0,1285,W,H);
  for(let i=0;i<10;i++){const u=(i/10+t*.5)%1;group((1-p)*Math.sin(Math.PI*u),()=>disc(lerp(300,690,u),lerp(1250,1000,u)-Math.sin(Math.PI*u)*90,12,C.yellow))}
  group(1-p,()=>{card(560,850,440,230,40);text(n.toLocaleString('en-US')+' 度',780,995,92,{c:C.yellow})});
  if(p>0){glow(780,960,360,GREEN,.4*p);cert(780,970,2.15*p,(1-p)*-.5+Math.sin(t*2)*.02)}
  group(out(t,3.5,3.9),()=>{card(90,1380,900,190,44,C.yellow);text('1,000 度綠電 = 1 張',540,1500,78,{c:C.deep})});
  rich([['答案是',C.white],['一張憑證',C.yellow]],350,112,t,.1);rich([['證明這些電來自綠能',C.white]],485,92,t,2.8);
}
function s3(t){ // Taiwan: bundled
  BG();globe(t,[60,20],P.tw);stat(t,'憑證累計核發','超過 1,500 萬張','截至 2026 年 7 月');
  ctx.fillStyle='#2f7a63';ctx.fillRect(0,1480,W,H);turbine(150,1200,130,1480,t*SPIN*1.5);pylon(400,1480,1.05);pylon(650,1480,1.05);line([[150,1290],[325,1291],[475,1291],[575,1291],[725,1291],[850,1390]],'#b9cbd9',5);
  const u=io((t-1.4)%2.6,0,2.2),x=lerp(200,880,u),y=1200-Math.sin(Math.PI*u)*70,ok=t>1.4;factory(905,1480,1.15,t>3.4?1:lin(u,.9,1));
  if(ok)group(Math.min(1,u*8)*(1-lin(u,.96,1)),()=>{ctx.strokeStyle=C.white;ctx.lineWidth=7;ctx.setLineDash([16,12]);rr(x-130,y-88,260,176,50);ctx.stroke();ctx.setLineDash([]);orb(x-60,y,1,t);cert(x+62,y,.72)});
  rich([['台灣：',C.yellow],['綁在一起買',C.white]],350,112,t,.1);rich([['電和憑證，同一筆交易',C.white]],485,88,t,1);
}
function s4(t){ // Europe: the certificate travels alone
  BG();globe(t,P.tw,P.eu);stat(t,'憑證一年核發','約 10.9 億張','2025 年');
  ctx.fillStyle='#2f7a63';ctx.fillRect(0,1480,595,H);ctx.fillStyle='#3a6f86';ctx.fillRect(595,1480,W,H);ctx.save();ctx.setLineDash([26,20]);line([[595,1010],[595,1900]],'#f7f3e8aa',7);ctx.restore();
  turbine(130,1210,130,1480,t*SPIN*1.5);const c=(t-1.5)%2.4,u=io(c,0,1.9),on=t>1.5;factory(430,1480,1,1);factory(880,1480,1.1,1);
  if(on){group(Math.min(1,u*8)*(1-lin(u,.93,1)),()=>orb(lerp(160,420,u),lerp(1290,1340,u),.85,t));group(Math.min(1,u*8)*(1-lin(u,.96,1)),()=>cert(lerp(170,880,u),lerp(1230,1260,u)-Math.sin(Math.PI*u)*150,.85,Math.sin(t*3)*.1))}
  group(out(t,2,2.4),()=>{chip('電留在當地',300,1590,'#061428e0',C.white,46);chip('憑證跨國賣',835,1590,C.yellow,C.deep,46)});
  rich([['歐洲：',C.yellow],['可以分開賣',C.white]],350,112,t,.1);rich([['電歸電，憑證歸憑證',C.white]],485,92,t,1);
}
function s5(t){ // United States: virtual PPA settles the difference
  BG();globe(t,P.eu,P.us);stat(t,'企業簽約量','29.5 GW','2025 年，創新高');card(60,1000,960,420,36);
  const K=1215,f=x=>K-Math.sin((x-110)/860*TAU*1.25+.25)*105-Math.sin((x-110)/90)*13,e=lerp(110,970,io(t,1.5,4.8));
  for(let x=110;x<e;x+=5){const y=f(x);ctx.fillStyle=y<K?'#7be08fb0':'#ff8a3cb0';ctx.fillRect(x,Math.min(y,K),5.5,Math.abs(y-K))}
  ctx.save();ctx.setLineDash([24,16]);line([[110,K],[970,K]],C.yellow,7);ctx.restore();const p=[];for(let x=110;x<=e;x+=6)p.push([x,f(x)]);if(p.length>1)line(p,C.white,9);if(p.length)disc(...p.at(-1),14,C.white);
  group(out(t,1.5,1.9),()=>{text('約定價',880,1060,40,{c:C.yellow});text('市場價',620,1060,40)});
  group(out(t,2.8,3.2),()=>{card(60,1445,960,105,30,GREEN);text('市場價高：電廠補給企業',540,1515,54,{c:C.deep})});group(out(t,3.8,4.2),()=>{card(60,1570,960,105,30,C.orange);text('市場價低：企業補給電廠',540,1640,54,{c:C.deep})});
  rich([['美國：',C.yellow],['企業簽長約',C.white]],350,112,t,.1);rich([['電不必送到公司',C.white]],485,100,t,1,4.3);rich([['補差價，',C.white],['拿憑證',C.yellow]],485,104,t,4.5);
}
function s6(t){ // Japan: auction
  BG();globe(t,P.us,P.jp);stat(t,'固定收購類最低價','每度 0.4 日圓','2026 年 8 月拍賣');
  ctx.fillStyle='#0b2c50';ctx.fillRect(0,1500,W,H);[0,1,2,3].forEach(i=>cert(230+i*75,1330-i*10,1.15,-.12+i*.07));ctx.fillStyle='#8a5a35';rr(130,1445,480,60,16);ctx.fill();
  const k=t<1.6?0:Math.pow(Math.max(0,1-Math.abs(((t-1.6)%1.5)-.35)/.3),.7),a=lerp(.55,-.08,k);ctx.fillStyle='#5d3a20';rr(700,1452,250,50,18);ctx.fill();ctx.save();ctx.translate(1010,1420);ctx.rotate(a);ctx.fillStyle='#a06a3e';rr(-230,-16,240,32,16);ctx.fill();ctx.fillStyle='#c08850';rr(-265,-88,100,140,18);ctx.fill();ctx.fillStyle=C.yellow;ctx.fillRect(-265,-62,100,14);ctx.fillRect(-265,14,100,14);ctx.restore();glow(790,1445,170,'#ffc53d',k*.8);
  group(out(t,2.2,2.6),()=>chip('一年拍賣 4 次',540,1620,C.yellow,C.deep,56));
  rich([['日本：',C.yellow],['憑證拿來拍賣',C.white]],350,104,t,.1);rich([['電力公司和企業來競標',C.white]],485,88,t,1);
}
function s7(t){ // China: both routes
  BG();globe(t,P.jp,P.cn);stat(t,'綠電交易量','2,492 億度','2026 年 1–9 月');
  [[1000,'綠電交易','電和憑證一起買',1.5,1],[1290,'單買綠證','每張約 5.7 元人民幣',2.5,0]].forEach(([y,a,b,s,both],i)=>group(out(t,s,s+.4),()=>{card(60,y,960,260,36);text(a,110,y+92,62,{align:'left',c:i?GREEN:C.yellow});text(b,110,y+190,44,{align:'left',w:700});
    const u=((t-s)*.45)%1;factory(925,y+215,.72);group(Math.sin(Math.PI*u),()=>{const x=lerp(600,800,u);if(both)orb(x-45,y+130,.75,t);cert(x+(both?40:0),y+130,.6)})}));
  rich([['中國：',C.yellow],['兩條路都有',C.white]],350,112,t,.1);rich([['一起買，或只買憑證',C.white]],485,92,t,1);
}
function s8(t){ // hourly matching
  sky('#10284d','#3a3563');card(60,620,960,620,36);const q=io(t,.6,2.2),h=io(t,2.4,3.4);
  for(let i=0;i<24;i++){const x=105+i*36.6,use=300+40*Math.sin(i/24*TAU-2)+30*rnd(i),sun=Math.max(0,Math.sin((i-5.5)/13*Math.PI))*420*(i>5&&i<19),H1=use*q,g=Math.min(H1,sun*q);ctx.fillStyle=lerpC('#5d7f9d','#ff8a3c',h);rr(x,1150-H1,28,H1,6);ctx.fill();if(g>2){ctx.fillStyle=C.yellow;ctx.fillRect(x,1150-g,28,g)}}
  ['0 時','12 時','24 時'].forEach((s,i)=>text(s,[130,545,950][i],1210,38,{w:700,c:C.mist}));
  group(out(t,1.6,2),()=>{disc(250,690,16,C.yellow);text('有太陽能',285,705,46,{align:'left',w:700})});group(h,()=>{disc(620,690,16,C.orange);text('缺綠電',655,705,46,{align:'left',w:700})});
  group(out(t,3.6,4),()=>{card(60,1290,960,250,36,C.yellow);text('國際標準還在研擬',540,1390,64,{c:C.deep});text('預計 2028 年底定案',540,1490,64,{c:C.deep})});
  rich([['下一步：',C.yellow],['每小時對帳？',C.white]],350,96,t,.1);rich([['晚上用電，也要有綠電',C.white]],485,90,t,.8);
}
function s9(t){ // recap, question, sources
  const n=io(t,3.5,4);BG();for(let i=0;i<14;i++){const u=(rnd(i)+t*.05)%1;group(.16,()=>cert(rnd(i+20)*W,lerp(H+100,500,u),.5+rnd(i+3)*.6,rnd(i+9)-.5))}
  turbine(540,830,170,1160,t*SPIN*1.5);shade(.8,400,650);
  group(1-n,()=>[['台灣','電證綁一起'],['歐洲','憑證分開賣'],['美國','企業簽長約'],['日本','憑證拍賣'],['中國','兩種都有']].forEach(([a,b],i)=>{const p=out(t,.4+i*.3,.8+i*.3),y=540+i*185;group(p,()=>{ctx.translate((1-p)*-90,0);card(60,y,960,160,40,'#061428f0');text(a,100,y+102,64,{align:'left',c:C.yellow});text(b,980,y+102,60,{align:'right'})})}));
  group((1-n)*out(t,2,2.4),()=>text('各國都有多種做法，這裡只列代表',540,1530,40,{w:600,c:C.mist}));
  rich([['五個市場，',C.yellow],['各有玩法',C.white]],350,108,t,.1,3.4);rich([['你願意為綠電',C.white]],350,104,t,3.9);rich([['多付一點錢',C.yellow],['嗎？',C.white]],485,112,t,4.1);
  group(out(t,4.3,4.7),()=>{card(60,1180,960,420,32,'#061428f0');text('資料來源',540,1236,34,{w:700});['台灣：國家再生能源憑證中心季刊（2026/7）','歐洲：AIB 2025 年報（1,091 TWh）','美國：BloombergNEF（含核能等潔淨電力）','日本：JEPX 2026 年度第 1 回拍賣','中國：國家能源局（2026/9、2026/11）','每小時對帳：GHG Protocol 範疇二修訂','圖表：示意動畫，非實際比例'].forEach((s,i)=>text(s,540,1288+i*46,32,{w:500}))});
}
const SCENES=[[s1,6.5],[s2,6],[s3,6.5],[s4,6.5],[s5,7.5],[s6,6],[s7,6.5],[s8,6.5],[s9,7.5]],X=.35,TAG='再生能源 EP.8 買綠電';
window.STARTS=SCENES.reduce((a,s)=>[...a,a.at(-1)+s[1]],[0]);window.DURATION=STARTS.at(-1);
window.renderAt=T=>{ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.clearRect(0,0,W,H);
  let i=STARTS.findIndex((s,k)=>T<STARTS[k+1]);if(i<0)i=SCENES.length-1;const t=T-STARTS[i];
  const draw=(k,tt)=>{ctx.save();SCENES[k][0](tt);ctx.restore()};
  if(i>0&&t<X){draw(i-1,SCENES[i-1][1]+t);const y=(1-io(t,0,X))*H;ctx.save();ctx.beginPath();ctx.rect(0,y,W,H);ctx.clip();draw(i,t);ctx.restore()}else draw(i,t);
  ctx.fillStyle='#061428b0';rr(330,150,420,64,32);ctx.fill();text(TAG,540,194,34,{w:700});
  if(T>DURATION-.4){ctx.fillStyle=`rgba(6,20,40,${lin(T,DURATION-.4,DURATION)})`;ctx.fillRect(0,0,W,H)}};
window.ready=fetchFonts();
async function fetchFonts(){const s=[...SCENES.map(s=>s[0]),TAG].join('');for(const w of[500,600,700,800,900])await document.fonts.load(`${w} 40px ${FONT}`,s);return document.fonts.size}
