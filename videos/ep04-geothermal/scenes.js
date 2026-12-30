function lerpC(a,b,t){const f=(s,i)=>parseInt(s.slice(1+i*2,3+i*2),16);return '#'+[0,1,2].map(i=>Math.round(lerp(f(a,i),f(b,i),clamp(t))).toString(16).padStart(2,'0')).join('')}
function ramp(cs,u){u=clamp(u)*(cs.length-1);const i=Math.min(cs.length-2,Math.floor(u));return lerpC(cs[i],cs[i+1],u-i)}
function embers(t,n,y0,y1,a=1){for(let i=0;i<n;i++){const u=(rnd(i)+t*(.12+.1*rnd(i+5)))%1;group(a*Math.sin(Math.PI*u),()=>{const x=rnd(i+9)*W+Math.sin(t*2+i)*16,y=lerp(y0,y1,u);glow(x,y,24,'#ffb347',.8);disc(x,y,3+rnd(i+3)*5,'#ffe2a0')})}}
function steam(x,y,t,a=1){for(let i=0;i<9;i++){const u=(i/9+t*.28)%1;group(a*.5*Math.sin(Math.PI*u),()=>disc(x+Math.sin(u*5+i)*16+u*34,y-u*190,14+u*36,'#eaf3fa'))}}

function s1(t){ // the furnace under our feet
  ctx.fillStyle='#040b19';ctx.fillRect(0,0,W,H);stars(H,t);const cx=540,cy=1090,R=lerp(380,410,io(t,0,6)),op=io(t,1.2,2.6);
  glow(cx,cy,R*1.35,'#3f8fe0',.45);const pr=d3.geoOrthographic().scale(R).translate([cx,cy]).rotate([lerp(-95,-128,io(t,0,6)),-18]).precision(.4),path=d3.geoPath(pr,ctx);
  let g=ctx.createRadialGradient(cx-R*.5,cy-R*.5,R*.1,cx,cy,R);g.addColorStop(0,'#3a92d6');g.addColorStop(1,'#0b3466');disc(cx,cy,R,g);ctx.beginPath();path(LAND);ctx.fillStyle='#4fa583';ctx.fill();ctx.strokeStyle='#8fd0b0';ctx.lineWidth=1.5;ctx.stroke();
  g=ctx.createRadialGradient(cx-R*.45,cy-R*.45,R*.4,cx-R*.3,cy-R*.3,R*1.5);g.addColorStop(0,'#02081400');g.addColorStop(1,'#020814c8');disc(cx,cy,R,g);
  if(op>0){const h=op*.95,mid=.55,wedge=r=>{ctx.beginPath();ctx.moveTo(cx,cy);ctx.arc(cx,cy,r,mid-h,mid+h);ctx.closePath()};
    [[1,'#7a4a35'],[.975,'#a33d1f'],[.8,'#c94f1d'],[.55,'#f07a1f'],[.36,'#ffab35'],[.2,'#fff0b8']].forEach(([k,c],i)=>{wedge(R*k);if(i===2||i===1){const q=ctx.createRadialGradient(cx,cy,R*.5,cx,cy,R*k);q.addColorStop(0,'#e0641d');q.addColorStop(1,c);ctx.fillStyle=q}else ctx.fillStyle=c;ctx.fill()});
    glow(cx,cy,R*.95,'#ff9a2c',.75*op+.08*Math.sin(t*4));disc(cx,cy,R*.2*op,'#fff6d6');
    ctx.save();ctx.globalAlpha=op*.5;[mid-h,mid+h].forEach(a=>line([[cx,cy],[cx+Math.cos(a)*R,cy+Math.sin(a)*R]],'#ffd9a0',4));ctx.restore()}
  group(out(t,3,3.5),()=>{line([[cx,cy],[cx-215,cy+455]],'#fff0b8',5);chip('地心：約 5,000°C',cx-120,cy+500,'#fff0b8',C.deep,52)});
  shade(.75,380,640);rich([['我們腳下',C.white]],350,108,t,-.4);rich([['藏著一座',C.white],['大火爐',C.orange]],485,112,t,.6);
}
function s2(t){ // drilling down: depth and temperature move together
  const d=4*io(t,.7,6),px=560,top=960-d*px; // d in km
  sky('#2b7fb8','#bfe3ee');poly([[-10,top-60],[180,top-250],[330,top-120],[520,top-330],[760,top-110],[920,top-220],[1090,top-90],[1090,top+5],[-10,top+5]],'#5d9a86');
  const cs=['#6d5140','#5b3f36','#6b3428','#8c351f','#c2461d'];for(let k=0;k<16;k++){const y=top+k*px*.32;if(y>H||y+px*.34<0)continue;ctx.fillStyle=ramp(cs,k/14);ctx.beginPath();ctx.moveTo(-10,H+10);ctx.lineTo(-10,y);for(let x=-10;x<=1110;x+=30)ctx.lineTo(x,y+(k?Math.sin(x*.008+k*1.7)*22:0));ctx.lineTo(1090,H+10);ctx.fill();
    for(let i=0;i<9;i++)group(.22,()=>{ctx.fillStyle=i%2?'#ffffff':'#000000';ctx.beginPath();ctx.ellipse(rnd(k*20+i)*W,y+40+rnd(k*31+i)*px*.24,18+rnd(i+k)*26,9+rnd(i*3+k)*10,rnd(i)*2,0,TAU);ctx.fill()})}
  ctx.fillStyle='#3f7d5a';ctx.fillRect(-10,top-6,1100,22);glow(540,1850,900,'#ff6a2a',.75*d/4);embers(t,26,1900,900,d/4);
  // rig, pipe and bit
  if(top>300){poly([[470,top],[525,top-250],[555,top-250],[610,top]],'#c5d0da00');[[470,525],[610,555]].forEach(([a,b])=>line([[a,top],[b,top-250]],'#e4ebf1',9));for(let i=0;i<4;i++){const u=i/4,v=(i+1)/4;line([[lerp(470,525,u),top-250*u],[lerp(610,555,v),top-250*v]],'#e4ebf1',6)}}
  ctx.fillStyle='#1b2734';ctx.fillRect(500,top,80,960-top+230);ctx.fillStyle='#c5d0da';ctx.fillRect(524,Math.min(top-200,960),32,Math.max(0,1160-Math.min(top-200,960)));for(let y=0;y<12;y++)group(.5,()=>{ctx.fillStyle='#7d93a6';const yy=600+((y*60+t*170)%720);if(yy>top&&yy<1150)ctx.fillRect(524,yy,32,8)});
  glow(540,1210,190,'#ff8a3c',.3+.5*d/4);for(let i=0;i<3;i++){const o=Math.sin(t*14+i*2.1)*26;disc(540+o,1190,30,'#e4ebf1')}poly([[495,1170],[585,1170],[566,1232],[540,1252],[514,1232]],'#aebdca');
  const T=Math.round(25+d*30);const P=(x,a,v,u,c)=>{ctx.fillStyle='#061428e0';rr(x,1010,340,190,40);ctx.fill();text(a,x+170,1066,42,{w:700,c:C.mist});ctx.font=`900 88px ${FONT}`;text(v,x+150,1160,88,{c,align:'center'});text(u,x+290,1156,42,{w:700})};
  P(70,'深度',d.toFixed(1),'公里',C.white);P(670,'溫度約',String(T),'°C',ramp(['#ffd35c','#ff8a3c','#ff5a3c'],d/4));
  shade(.97,500,680);rich([['越往地下，',C.white],['越熱',C.orange]],350,108,t,.1);sub('平均每深 1 公里，大約升高 30 度',470,t,.9,1e9,54);
}
function pipe(p,c,w=34){ctx.lineJoin='round';ctx.lineCap='round';line(p,'#16222e',w+14);line(p,c,w)}
function flow(p,t,c,a=1){ctx.save();ctx.globalAlpha*=a;ctx.lineJoin='round';ctx.lineCap='round';ctx.setLineDash([26,46]);ctx.lineDashOffset=-t*210;line(p,c,10);ctx.restore()}
function s3(t){ // how a binary plant works
  sky('#2f86bd','#d3ecf0');const G=900;poly([[-10,800],[200,690],[380,780],[620,640],[860,770],[1090,680],[1090,G],[-10,G]],'#7fb5a5');
  const g=ctx.createLinearGradient(0,G,0,1700);g.addColorStop(0,'#6d5140');g.addColorStop(.55,'#6b3428');g.addColorStop(1,'#a83a1a');ctx.fillStyle=g;ctx.fillRect(0,G,W,H-G);ctx.fillStyle='#3f7d5a';ctx.fillRect(0,G-4,W,24);
  for(let k=0;k<3;k++)group(.16,()=>{ctx.fillStyle='#1a0a08';ctx.beginPath();ctx.moveTo(0,1050+k*130);for(let x=0;x<=W;x+=30)ctx.lineTo(x,1050+k*130+Math.sin(x*.007+k*2)*24);ctx.lineTo(W,1120+k*130);ctx.lineTo(0,1120+k*130);ctx.fill()});
  glow(540,1560,760,'#ff5a1f',.65+.06*Math.sin(t*3));ctx.save();ctx.beginPath();ctx.ellipse(540,1500,480,95,0,0,TAU);ctx.fillStyle='#ff8a3c';ctx.globalAlpha=.85;ctx.fill();ctx.clip();for(let i=0;i<40;i++)group(.7,()=>disc(rnd(i)*W+Math.sin(t+i)*20,1410+((rnd(i+8)*190-t*30)%190+190)%190,5+rnd(i+2)*8,'#ffe2a0'));ctx.restore();chip('地下熱水',540,1518,'#061428d8',C.white,46);
  const hot=[[190,1450],[190,830],[330,830]],cold=[[520,830],[890,830],[890,1450]],loop=[[380,770],[380,670],[620,670]],back=[[700,700],[700,770],[470,770]];
  const a=out(t,.3,1),b=out(t,3.7,4.4),c=out(t,7.4,8.1);
  pipe(hot,'#5a2a20');pipe(cold,'#24405a');group(a,()=>{pipe(hot,'#e8551f');flow(hot,t,'#ffe2a0')});group(c,()=>{pipe(cold,'#2f8fd0');flow(cold,t,'#e0f4ff')});
  pipe(loop,lerpC('#51616f','#ffc53d',b),22);pipe(back,lerpC('#51616f','#7fc8e8',b),22);flow(loop,t*1.6,'#fff',b);flow(back,t*1.4,'#fff',b);
  ctx.fillStyle='#e4ebf1';rr(325,745,200,125,20);ctx.fill();ctx.strokeStyle='#16222e';ctx.lineWidth=6;ctx.stroke();ctx.lineCap='round';const co=[];for(let i=0;i<=8;i++)co.push([345+i*20,i%2?775:842]);line(co,lerpC('#8ea9c0','#ff7a2c',a),11);
  glow(660,670,150,'#ffc53d',.5*b);disc(660,670,66,'#e4ebf1');disc(660,670,54,'#16222e');const an=t>3.7?(t-3.7)*(t<4.7?(t-3.7)*2.6:5.2)-(t<4.7?0:2.6):0;ctx.save();ctx.translate(660,670);ctx.rotate(an);for(let i=0;i<8;i++){ctx.rotate(TAU/8);poly([[-5,-10],[5,-10],[15,-50],[-9,-50]],b>.5?C.yellow:C.mist)}disc(0,0,13,C.white);ctx.restore();
  ctx.fillStyle='#c5d0da';ctx.fillRect(722,660,40,20);ctx.fillStyle='#e4ebf1';rr(760,615,130,110,18);ctx.fill();bolt(825,670,.75,b>.5?C.orange:'#8ea9c0');ctx.fillStyle='#8ea9c0';ctx.fillRect(775,725,14,175);ctx.fillRect(861,725,14,175);
  ctx.lineCap='round';line([[890,670],[985,670],[985,775]],'#16222e',8);group(b,()=>flow([[890,670],[985,670],[985,775]],t*1.5,C.yellow));poly([[925,815],[985,762],[1045,815]],C.orange);ctx.fillStyle=C.white;ctx.fillRect(938,812,94,88);ctx.fillStyle=lerpC('#17324f','#ffc53d',b);ctx.fillRect(952,836,26,28);ctx.fillRect(992,836,26,28);
  group(a,()=>chip('抽上來',190,1130,'#e8551f',C.white,46));group(b,()=>{chip('熱交換',425,930,'#061428e0',C.white,40);chip('渦輪',610,585,'#061428e0',C.white,40);chip('發電機',838,585,'#061428e0',C.white,40)});group(c,()=>chip('送回去',890,1130,'#2f8fd0',C.white,46));
  const q=ctx.createLinearGradient(0,400,0,560);q.addColorStop(0,'#061428ea');q.addColorStop(1,'#06142800');ctx.fillStyle=q;ctx.fillRect(0,0,W,560);
  rich([['把',C.white],['地下熱水',C.orange],['抽上來',C.white]],355,100,t,.15,3.5);
  rich([['用熱',C.orange],['推動渦輪',C.white],['發電',C.yellow]],355,100,t,3.6,7.2);
  rich([['降溫後',C.white],['送回地下',C.yellow]],355,104,t,7.3);sub('循環使用，維持地下水壓',460,t,8.2,1e9,52);
}
function s4(t){ // round the clock
  sky('#0d2f57','#0a1f3c');rich([['不看天氣',C.white]],350,108,t,.1);rich([['24 小時',C.yellow],['都能發電',C.white]],485,108,t,.5);
  const cur=io(t,.9,3.6),row=(y,n,f,c,i)=>group(out(t,.3+i*.15,.7+i*.15),()=>{ctx.fillStyle='#061428b0';rr(70,y,940,270,36);ctx.fill();const X0=300,X1=960,B=y+215,A=150;ctx.save();ctx.beginPath();ctx.rect(X0,y,(X1-X0)*cur,270);ctx.clip();const g=ctx.createLinearGradient(0,B-A,0,B);g.addColorStop(0,c);g.addColorStop(1,c+'55');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(X0,B);for(let h=0;h<=24;h+=.2)ctx.lineTo(lerp(X0,X1,h/24),B-A*f(h));ctx.lineTo(X1,B);ctx.fill();ctx.restore();line([[X0,B],[X1,B]],'#5d83a6',4);line([[lerp(X0,X1,cur),y+40],[lerp(X0,X1,cur),B]],'#ffffff99',4);text(n,185,y+155,58,{c})});
  row(610,'太陽能',h=>h<6||h>18?0:.95*Math.pow(Math.sin((h-6)/12*Math.PI),1.4),'#ffc53d',0);row(910,'風力',h=>.5+.28*Math.sin(h*.55+1)+.14*Math.sin(h*1.7),'#7fd0f5',1);row(1210,'地熱',h=>.86+.01*Math.sin(h*2),'#ff8a3c',2);
  group(out(t,.6,1),()=>{['0 時','12 時','24 時'].forEach((s,i)=>text(s,[315,630,945][i],1530,38,{w:600,c:C.mist}));text('示意圖',185,1530,34,{w:500,c:C.mist})});
  const w=out(t,3.8,4.2);group(w,()=>{ctx.strokeStyle='#ff8a3c';ctx.lineWidth=8;rr(70,1210,940,270,36);ctx.stroke()});
}
const TK=205,TX=lo=>305+(lo-120.95)*TK*Math.cos(23.7*Math.PI/180),TY=la=>1030-(la-23.65)*TK;
const PT=(()=>{const p=new Path2D();MAP.taiwan.forEach(r=>{r.forEach(([a,b],i)=>i?p.lineTo(TX(a),TY(b)):p.moveTo(TX(a),TY(b)));p.closePath()});return p})();
function s5(t){ // Taiwan's potential against what is built
  sky('#0a2344','#3a1a1e');glow(270,1000,560,'#ff6a2a',.3);ctx.fillStyle='#2c5f58';ctx.fill(PT);ctx.strokeStyle='#8fd0b8';ctx.lineWidth=4;ctx.stroke(PT);
  [['大屯山',121.55,25.17,-1],['宜蘭清水',121.64,24.61,-1],['花蓮瑞穗',121.37,23.49,-1],['台東金崙',120.96,22.53,-1]].forEach(([s,a,b],i)=>{const p=out(t,.5+i*.2,.9+i*.2),x=TX(a),y=TY(b);group(p,()=>{glow(x,y,70,'#ff7a2c',.9);const u=(t*.8+i*.25)%1;ctx.save();ctx.globalAlpha*=1-u;ctx.strokeStyle='#ffb347';ctx.lineWidth=5;ctx.beginPath();ctx.arc(x,y,14+u*44,0,TAU);ctx.stroke();ctx.restore();disc(x,y,13,'#ffe2a0');text(s,x-28,y+14,38,{align:'right',w:800})})});
  const p=out(t,1.8,2.8),R=205,cx=800,cy=905;group(Math.min(1,p*2),()=>{glow(cx,cy,R*1.5*p,'#ff7a2c',.5);const g=ctx.createRadialGradient(cx-60,cy-70,20,cx,cy,R);g.addColorStop(0,'#ffc56b');g.addColorStop(1,'#e8551f');disc(cx,cy,R*p,g)});group(out(t,2.4,2.8),()=>{text('估計蘊藏',cx,cy-52,50,{c:C.deep,w:800});text('約 40 GW',cx,cy+46,78,{c:C.deep})});
  const q=out(t,4.2,4.7);group(q,()=>{const y=1240;ctx.strokeStyle=C.white;ctx.lineWidth=4;ctx.beginPath();ctx.arc(cx,y,30+4*Math.sin(t*5),0,TAU);ctx.stroke();disc(cx,y,R*Math.sqrt(.014/40),C.yellow);text('已裝設',cx,y+100,50,{w:800});text('約 0.014 GW',cx,y+182,72,{c:C.yellow});text('圓的面積依實際比例',cx,y+245,34,{w:500,c:C.mist})});
  rich([['台灣的',C.white],['地熱潛力',C.orange],['很大',C.white]],350,100,t,.1);rich([['但才剛',C.white],['起步',C.yellow]],485,108,t,4.1);
}
function s6(t){ // what makes it hard, then the wind teaser
  const n=io(t,3.4,4.1);sky('#16304f','#7a3a2c');poly([[-10,1180],[220,980],[420,1140],[660,900],[880,1110],[1090,1000],[1090,1930],[-10,1930]],'#1f3a42');glow(540,1900,900,'#ff6a2a',.8*(1-n));[[250,1500,1],[560,1560,1.3],[850,1480,.9]].forEach(([x,y,k],i)=>{glow(x,y,130,'#ff8a3c',.7*(1-n));steam(x,y,t*k+i,1.5*(1-n))});
  group(1-n,()=>[['鑽井又深又貴',.7],['地下看不見，可能鑽不到熱水',1.1],['土地與法規的限制',1.5]].forEach(([s,a],i)=>{const p=out(t,a,a+.4);group(p,()=>{ctx.translate((1-p)*-80,0);ctx.fillStyle='#061428e0';rr(90,680+i*160,900,126,63);ctx.fill();disc(165,743+i*160,34,C.orange);text(String(i+1),165,761+i*160,50,{c:C.deep});text(s,228,762+i*160,52,{align:'left',w:700})})}));
  group(n,()=>{sky('#12386a','#ffab66');glow(540,1100,700,'#ffb347',.6);[[140,1080,130,.2],[940,1060,140,1.1],[540,960,290,.6]].forEach(([x,y,R,o])=>turbine(x,y,R,1500,t*SPIN*1.3+o));poly([[-10,1470],[1090,1450],[1090,1930],[-10,1930]],'#1f4a3c')});
  shade(.8,380,660);rich([['為什麼',C.white],['蓋得慢？',C.orange]],370,112,t,.1,3.3);rich([['下一集',C.white]],350,92,t,3.8);rich([['葉片',C.yellow],['為什麼會轉？',C.white]],485,108,t,4);
  group(out(t,4.2,4.6),()=>{ctx.fillStyle='#061428dc';rr(70,1290,940,275,32);ctx.fill();text('資料來源',540,1345,34,{w:700});['蘊藏量：經濟部地質調查及礦業管理中心估計','裝置容量：能源署 2026/10 統計，經媒體報導','地溫為全球平均概估，火山區會更熱','地圖：Natural Earth・畫面為示意動畫'].forEach((s,i)=>text(s,540,1395+i*46,32,{w:500}))});
}
const SCENES=[[s1,6],[s2,7.5],[s3,11],[s4,6],[s5,7.5],[s6,8.5]],X=.35,TAG='再生能源 EP.4 地熱';
window.STARTS=SCENES.reduce((a,s)=>[...a,a.at(-1)+s[1]],[0]);window.DURATION=STARTS.at(-1);
window.renderAt=T=>{ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.clearRect(0,0,W,H);
  let i=STARTS.findIndex((s,k)=>T<STARTS[k+1]);if(i<0)i=SCENES.length-1;const t=T-STARTS[i];
  const draw=(k,tt)=>{ctx.save();SCENES[k][0](tt);ctx.restore()};
  if(i>0&&t<X){draw(i-1,SCENES[i-1][1]+t);const y=(1-io(t,0,X))*H;ctx.save();ctx.beginPath();ctx.rect(0,y,W,H);ctx.clip();draw(i,t);ctx.restore()}else draw(i,t);
  ctx.fillStyle='#061428b0';rr(330,150,420,64,32);ctx.fill();text(TAG,540,194,34,{w:700});
  if(T>DURATION-.4){ctx.fillStyle=`rgba(6,20,40,${lin(T,DURATION-.4,DURATION)})`;ctx.fillRect(0,0,W,H)}};
window.ready=fetchFonts();
async function fetchFonts(){const s=[...SCENES.map(s=>s[0]),TAG].join('');for(const w of[500,600,700,800,900])await document.fonts.load(`${w} 40px ${FONT}`,s);return document.fonts.size}
