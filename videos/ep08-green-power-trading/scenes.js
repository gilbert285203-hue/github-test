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
const P={tw:[-239,23.7],eu:[10,49],us:[-98,39],jp:[-222,36.5]};

function s0(t){ // hook: a bucket poured into a reservoir
  sky('#0a2a4d','#1d6a8c');const Y=1120,mix=io(t,.5,3),sf=x=>Y+Math.sin(x*.012+t*3)*12+Math.sin(x*.03-t*4)*5+Math.exp(-(((x-500)/90)**2))*18*Math.sin(t*14);
  poly([[0,1000],[170,880],[330,1010],[520,900],[700,1030],[1080,860],[1080,1300],[0,1300]],'#123f5c');
  const g=ctx.createLinearGradient(0,Y,0,H);g.addColorStop(0,'#2f9fe0');g.addColorStop(1,'#0a3a66');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(-10,H);for(let x=-10;x<=1100;x+=12)ctx.lineTo(x,sf(x));ctx.lineTo(1100,H);ctx.fill();
  for(let i=0;i<150;i++){const a=rnd(i)*TAU,q=Math.pow(rnd(i+50),.6),rx=lerp(60,560,mix)*q,ry=lerp(40,330,mix)*q,x=500+Math.cos(a+t*.5)*rx,y=1180+lerp(40,230,mix)+Math.sin(a+t*.5)*ry;if(y>Y+25)group(lerp(.95,.5,mix),()=>disc(x,y,lerp(24,9,mix)+rnd(i+7)*5,lerpC('#7be08f','#55b9d8',mix*rnd(i+3))))}
  for(let i=0;i<150;i++){const x=rnd(i+200)*W,y=Y+60+rnd(i+300)*(H-Y);group(.45,()=>disc(x+Math.sin(t*2+i)*14,y,6+rnd(i+5)*6,'#7cc9f2'))}
  ctx.strokeStyle='#7be08f';ctx.lineCap='round';ctx.lineWidth=lerp(62,0,lin(t,1.7,2.3));if(t<2.3){ctx.beginPath();ctx.moveTo(655,890);ctx.quadraticCurveTo(505,905,500,Y+30);ctx.stroke();ctx.strokeStyle='#c8f7d2';ctx.lineWidth*=.25;ctx.stroke();for(let i=0;i<16;i++){const u=(t*1.8+rnd(i))%1;disc(500+(rnd(i+4)-.5)*300*u,Y-190*u*(1-u)*(1+rnd(i+8)*2),10*(1-u)+3,'#a5f0b5')}}
  ctx.save();ctx.translate(800,845);ctx.rotate(-1.15+.03*Math.sin(t*9)+.5*io(t,2,2.8));ctx.strokeStyle='#dfe7ee';ctx.lineWidth=11;ctx.beginPath();ctx.arc(0,-100,112,Math.PI*1.05,Math.PI*1.95);ctx.stroke();poly([[-120,-110],[120,-110],[88,130],[-88,130]],'#e4ebf1');poly([[-112,-50],[112,-50],[104,8],[-104,8]],'#3ba866');ctx.fillStyle='#3ba866';ctx.beginPath();ctx.ellipse(0,-110,120,26,0,0,TAU);ctx.fill();ctx.restore();
  group(out(t,1.7,2),()=>{const k=1+.06*Math.sin(t*9);ctx.translate(540,1510);ctx.scale(k,k);glow(0,-60,230,'#ffc53d',.5);text('？',0,0,260,{c:C.yellow})});
  shade(.9,560,800);const z=lerp(1.12,1,out(t,-.1,.25));ctx.save();ctx.translate(540,400);ctx.scale(z,z);ctx.translate(-540,-400);text('一桶水倒進水庫',540,365,126);ctx.restore();group(out(t,.55,.8),()=>text('還找得到你那桶嗎？',540,565,104,{c:C.yellow}));
}
function s1(t){ // everything mixes in the grid
  BG();ctx.fillStyle='#0b2c50';ctx.fillRect(0,1500,W,H);turbine(190,840,140,1060,t*SPIN*1.5);panel(540,1000,1.15);line([[440,1062],[640,1062]],'#8ea9c0',8);
  steam(925,850,t,.7);poly([[850,1062],[872,880],[978,880],[1000,1062]],'#8a98a5');ctx.fillStyle='#6c7a87';ctx.fillRect(866,872,118,18);
  const src=[[190,GREEN],[540,C.yellow],[925,GREY]],mix=[540,1290];src.forEach(([x])=>line([[x,1075],[x,1160],[mix[0]+(x-540)*.35,1240]],'#315b80',12));line([[540,1360],[540,1520]],'#315b80',16);
  for(let i=0;i<54;i++){const[x,c]=src[i%3],u=(rnd(i)+t*.42)%1,x1=mix[0]+(x-540)*.35;if(u<.5)disc(x,lerp(1075,1160,u*2),10,c);else disc(lerp(x,x1,u*2-1),lerp(1160,1240,u*2-1),10,c)}
  glow(540,1290,300,'#3f8fe0',.35);ctx.fillStyle='#061428';rr(250,1215,580,160,80);ctx.fill();ctx.save();rr(250,1215,580,160,80);ctx.clip();for(let i=0;i<110;i++){const a=i*2.4+t*(.9+rnd(i));disc(540+Math.cos(a)*(40+rnd(i+4)*240),1295+Math.sin(a*1.3)*(10+rnd(i+8)*58),10,src[i%3][1])}ctx.restore();ctx.strokeStyle='#7fb3ea';ctx.lineWidth=7;rr(250,1215,580,160,80);ctx.stroke();
  for(let i=0;i<9;i++){const u=(i/9+t*.6)%1;disc(540,lerp(1385,1500,u),10,src[i%3][1])}factory(540,1680,1.25);
  rich([['買綠電，',C.yellow],['就像這樣',C.white]],350,108,t,0);rich([['電一進電網，',C.white],['全混在一起',C.yellow]],485,86,t,.8);
}
function s2(t){ // 1,000 kWh becomes a certificate
  BG();const n=Math.round(1000*io(t,.5,2.6)),p=out(t,2.7,3.2);turbine(270,880,210,1290,t*SPIN*1.5);ctx.fillStyle='#2f7a63';ctx.fillRect(0,1285,W,H);
  for(let i=0;i<10;i++){const u=(i/10+t*.5)%1;group((1-p)*Math.sin(Math.PI*u),()=>disc(lerp(300,690,u),lerp(1250,1000,u)-Math.sin(Math.PI*u)*90,12,C.yellow))}
  group(1-p,()=>{card(560,850,440,230,40);text(n.toLocaleString('en-US')+' 度',780,995,92,{c:C.yellow})});
  if(p>0){glow(780,960,360,GREEN,.4*p);cert(780,970,2.15*p,(1-p)*-.5+Math.sin(t*2)*.02)}
  group(out(t,3.5,3.9),()=>{card(90,1380,900,190,44,C.yellow);text('1,000 度綠電 = 1 張',540,1500,78,{c:C.deep})});
  rich([['怎麼證明？',C.white],['靠一張憑證',C.yellow]],350,98,t,.1);rich([['證明這些電來自綠能',C.white]],485,92,t,2.8);
}
function s3(t){ // Taiwan: bundled
  BG();globe(t,P.jp,P.tw);stat(t,'憑證累計核發','超過 1,500 萬張','截至 2026 年 7 月');
  ctx.fillStyle='#2f7a63';ctx.fillRect(0,1480,W,H);turbine(150,1200,130,1480,t*SPIN*1.5);pylon(400,1480,1.05);pylon(650,1480,1.05);line([[150,1290],[325,1291],[475,1291],[575,1291],[725,1291],[850,1390]],'#b9cbd9',5);
  const u=io((t-1.4)%2.6,0,2.2),x=lerp(200,880,u),y=1200-Math.sin(Math.PI*u)*70,ok=t>1.4;factory(905,1480,1.15,t>3.4?1:lin(u,.9,1));
  if(ok)group(Math.min(1,u*8)*(1-lin(u,.96,1)),()=>{ctx.strokeStyle=C.white;ctx.lineWidth=7;ctx.setLineDash([16,12]);rr(x-130,y-88,260,176,50);ctx.stroke();ctx.setLineDash([]);orb(x-60,y,1,t);cert(x+62,y,.72)});
  rich([['台灣：',C.yellow],['綁在一起買',C.white]],350,112,t,.1);rich([['電和憑證，同一筆交易',C.white]],485,88,t,1);
}
function s4(t){ // Europe: the certificate travels alone
  BG();globe(t,[60,20],P.eu);stat(t,'憑證一年核發','約 10.9 億張','2025 年');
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
function s7(t){ // Taiwan now: demand outlook and price
  BG();const g=io(t,1,2.8);card(60,620,960,640,36);line([[130,1130],[950,1130]],'#5d7f9d',5);
  [[330,47,'2026 年',C.mist],[750,421,'2035 年',C.yellow]].forEach(([x,v,l,c],i)=>{const h=v/421*265*(i?g:out(t,.5,1));const gr=ctx.createLinearGradient(0,1130-h,0,1130);gr.addColorStop(0,c);gr.addColorStop(1,i?'#ff8a3c':'#5d7f9d');ctx.fillStyle=gr;rr(x-105,1130-h,210,h,[14,14,0,0]);ctx.fill();group(i?out(t,1,1.3):out(t,.5,.9),()=>{text(Math.round(v*(i?g:1))+' 億度',x,1105-h,64,{c});text(l,x,1205,48,{w:700})})});
  group(out(t,1.4,1.8),()=>text('企業綠電採購量（推估）',540,705,42,{w:700,c:C.mist}));
  group(out(t,3.3,3.7),()=>{card(60,1295,960,145,36,C.yellow);text('每度約 5.6 至 6 元',540,1390,70,{c:C.deep})});group(out(t,4.2,4.6),()=>{card(60,1470,960,130,36,C.orange);text('太晚買，可能到 10 元',540,1555,56,{c:C.deep})});
  rich([['台灣綠電，',C.white],['越來越搶手',C.yellow]],350,98,t,.1);rich([['採購量估十年增至近 9 倍',C.white]],485,84,t,1);
}
function s8(t){ // Taiwan: certificates for surplus power
  BG();card(60,620,960,420,36);const a=io(t,.6,1.5),b=io(t,1.9,2.6),c=out(t,3.2,3.7);
  group(out(t,.5,.9),()=>text('企業買 10,000 度',540,710,54,{w:800}));ctx.fillStyle='#24456b';rr(110,760,860,120,24);ctx.fill();ctx.save();rr(110,760,860,120,24);ctx.clip();ctx.fillStyle=C.yellow;ctx.fillRect(110,760,688*a,120);ctx.fillStyle=C.orange;ctx.fillRect(798,760,172*b,120);ctx.restore();
  group(out(t,1.3,1.7),()=>text('用掉 8,000 度',420,970,50,{c:C.yellow}));group(out(t,2.3,2.7),()=>text('餘電 2,000 度',820,970,50,{c:C.orange}));
  if(c>0){[0,1].forEach(i=>{const u=io(t,3.1+i*.3,3.9+i*.3);if(t>3.1+i*.3)cert(lerp(884,420+i*240,u),lerp(820,1190,u)-Math.sin(Math.PI*u)*60,1.05*lerp(.3,1,u),(i?.07:-.07)*u)});}
  group(out(t,1.6,2),()=>{card(60,1330,455,230,36);text('以前',287,1410,46,{w:700,c:C.mist});text('效益難認列',287,1500,62)});group(out(t,4,4.4),()=>{card(565,1330,455,230,36,GREEN);text('現在',792,1410,46,{w:700,c:C.deep});text('憑證可轉讓',792,1500,62,{c:C.deep})});
  rich([['台灣新制：',C.yellow],['餘電有憑證',C.white]],350,92,t,.1);rich([['2026 年 11 月底上路',C.white]],485,88,t,.7);
}
function bell(x,y,s,a,c){ctx.save();ctx.translate(x,y-45*s);ctx.rotate(a);ctx.scale(s,s);ctx.translate(0,45);ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(-46,30);ctx.quadraticCurveTo(-32,16,-32,-10);ctx.bezierCurveTo(-32,-58,32,-58,32,-10);ctx.quadraticCurveTo(32,16,46,30);ctx.fill();disc(0,42,11,c);disc(0,-48,8,c);ctx.restore()}
function s9(t){ // recap, then subscribe and share
  const n=io(t,3.1,3.6);BG();for(let i=0;i<14;i++){const u=(rnd(i)+t*.05)%1;group(.16,()=>cert(rnd(i+20)*W,lerp(H+100,500,u),.5+rnd(i+3)*.6,rnd(i+9)-.5))}shade(.8,400,650);
  group(1-n,()=>[['歐洲','憑證分開賣'],['美國','企業簽長約'],['日本','憑證拍賣'],['台灣','電證綁一起']].forEach(([a,b],i)=>{const p=out(t,.4+i*.3,.8+i*.3),y=600+i*205;group(p,()=>{ctx.translate((1-p)*-90,0);card(60,y,960,175,40,'#061428f0');text(a,100,y+112,68,{align:'left',c:C.yellow});text(b,980,y+112,62,{align:'right'})})}));
  group((1-n)*out(t,1.7,2.1),()=>text('各國都有多種做法，這裡只列代表',540,1485,40,{w:600,c:C.mist}));
  rich([['四個市場，',C.yellow],['各有玩法',C.white]],350,108,t,.1,3);rich([['喜歡這一集嗎？',C.white]],350,108,t,3.4);rich([['訂閱',C.yellow],['，分享給朋友',C.white]],485,104,t,3.6);
  const tap=(a)=>1-.08*Math.sin(Math.PI*lin(t,a,a+.3)),btn=(x,at,tp,c,f)=>{const p=out(t,at,at+.45);group(p,()=>{const k=tap(tp)*lerp(.7,1,p);ctx.translate(x,790);ctx.scale(k,k);const r=lin(t,tp+.1,tp+.8);if(r>0&&r<1)group(1-r,()=>{ctx.strokeStyle=c;ctx.lineWidth=8;rr(-220-r*35,-135-r*35,440+r*70,270+r*70,60);ctx.stroke()});ctx.fillStyle=c;rr(-220,-135,440,270,50);ctx.fill();f()})};
  btn(295,3.8,4.9,'#e8402f',()=>{bell(0,-45,1.15,Math.sin(t*16)*.3*Math.max(0,1-Math.abs(t-5.6)/.8),C.white);text('訂閱',0,92,72)});
  btn(785,4.1,5.9,GREEN,()=>{ctx.lineJoin=ctx.lineCap='round';ctx.strokeStyle=C.deep;ctx.lineWidth=17;ctx.beginPath();ctx.moveTo(-52,-15);ctx.quadraticCurveTo(-40,-66,22,-66);ctx.stroke();poly([[16,-106],[66,-66],[16,-26]],C.deep);text('分享',0,92,72,{c:C.deep})});
  group(out(t,4.5,4.9),()=>{card(60,970,960,150,36,C.yellow);text('你願意為綠電多付一點錢嗎？',540,1064,62,{c:C.deep})});
  group(out(t,4.3,4.7),()=>{card(60,1160,960,420,32,'#061428f0');text('資料來源',540,1216,34,{w:700});['歐洲：AIB 2025 年報（1,091 TWh）','美國：BloombergNEF（含核能等潔淨電力）','日本：JEPX 2026 年度第 1 回拍賣','台灣憑證：國家再生能源憑證中心（2026/7）','台灣採購量、價格：中經院 RE100 年報（2026/12）','台灣新制：再生能源憑證實施辦法（2026/11/30）','餘電數字：舉例說明；圖表：示意動畫'].forEach((s,i)=>text(s,540,1268+i*46,32,{w:500}))});
}
const SCENES=[[s0,3.2],[s1,4],[s2,5.5],[s4,6],[s5,7],[s6,5.5],[s3,6],[s7,6.5],[s8,7],[s9,9]],X=.35,TAG='再生能源 EP.8 買綠電';
window.STARTS=SCENES.reduce((a,s)=>[...a,a.at(-1)+s[1]],[0]);window.DURATION=STARTS.at(-1);
window.renderAt=T=>{ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.clearRect(0,0,W,H);
  let i=STARTS.findIndex((s,k)=>T<STARTS[k+1]);if(i<0)i=SCENES.length-1;const t=T-STARTS[i];
  const draw=(k,tt)=>{ctx.save();SCENES[k][0](tt);ctx.restore()};
  if(i>0&&t<X){draw(i-1,SCENES[i-1][1]+t);const y=(1-io(t,0,X))*H;ctx.save();ctx.beginPath();ctx.rect(0,y,W,H);ctx.clip();draw(i,t);ctx.restore()}else draw(i,t);
  ctx.fillStyle='#061428b0';rr(330,150,420,64,32);ctx.fill();text(TAG,540,194,34,{w:700});
  if(T>DURATION-.4){ctx.fillStyle=`rgba(6,20,40,${lin(T,DURATION-.4,DURATION)})`;ctx.fillRect(0,0,W,H)}};
window.ready=fetchFonts();
async function fetchFonts(){const s=[...SCENES.map(s=>s[0]),TAG].join('');for(const w of[500,600,700,800,900])await document.fonts.load(`${w} 40px ${FONT}`,s);return document.fonts.size}
