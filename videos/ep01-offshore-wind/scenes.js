// Every frame is a pure function of time: renderAt(seconds).
const W=1080,H=1920,TAU=Math.PI*2,ctx=document.getElementById('c').getContext('2d');
const C={navy:'#0a1f3c',deep:'#061428',blue:'#17477a',sea:'#0f3a66',sea2:'#0b2c50',line:'#3d78ad',
  white:'#f7f3e8',yellow:'#ffc53d',orange:'#ff8a3c',mist:'#a9c8e2',land:'#24566b'};
const FONT='"Noto Sans TC Variable","WenQuanYi Zen Hei",sans-serif';
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), lerp=(a,b,t)=>a+(b-a)*t;
const lin=(t,a,b)=>clamp((t-a)/(b-a));
const out=(t,a,b)=>1-Math.pow(1-lin(t,a,b),3);
const io=(t,a,b)=>{const x=lin(t,a,b);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
const rnd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
function group(a,f){ctx.save();ctx.globalAlpha*=clamp(a);f();ctx.restore()}
function sky(a,b){const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,a);g.addColorStop(1,b);ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
function text(s,x,y,size,o={}){ctx.font=`${o.w||900} ${size}px ${FONT}`;ctx.textAlign=o.align||'center';ctx.textBaseline='alphabetic';ctx.fillStyle=o.c||C.white;ctx.fillText(s,x,y);return ctx.measureText(s).width}
// A line of [text,color] runs that rises out of a mask.
function rich(runs,y,size,t,at,end=1e9){
  const p=out(t,at,at+.5),q=io(t,end-.25,end); if(p<=0||q>=1)return;
  ctx.save();ctx.beginPath();ctx.rect(0,y-size*1.02,W,size*1.32);ctx.clip();ctx.globalAlpha*=p*(1-q);
  ctx.font=`900 ${size}px ${FONT}`;const w=runs.reduce((s,r)=>s+ctx.measureText(r[0]).width,0);let x=(W-w)/2;
  for(const [s,c] of runs){text(s,x,y+(1-p)*size-q*size*.4,size,{align:'left',c});x+=ctx.measureText(s).width}
  ctx.restore()}
function sub(s,y,t,at,end=1e9,size=50){group(out(t,at,at+.4)*(1-lin(t,end-.25,end)),()=>text(s,W/2,y,size,{w:600,c:C.mist}))}
function rr(x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r)}
function waves(y,t,cols=[C.sea,C.sea2],amp=12){cols.forEach((c,k)=>{ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(-20,H+20);
  for(let x=-20;x<=W+20;x+=10)ctx.lineTo(x,y+k*70+Math.sin(x/(95+k*30)+t*(1.3-k*.35)+k*2)*amp+Math.sin(x/47-t*.9)*amp*.35);
  ctx.lineTo(W+20,H+20);ctx.fill()})}
function blade(R){ctx.beginPath();ctx.moveTo(-R*.022,0);ctx.bezierCurveTo(-R*.03,-R*.1,-R*.06,-R*.17,-R*.052,-R*.27);
  ctx.quadraticCurveTo(-R*.03,-R*.7,0,-R);ctx.quadraticCurveTo(R*.022,-R*.6,R*.022,0);ctx.closePath();ctx.fill()}
function rotor(x,y,R,a,c=C.white){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.fillStyle=c;
  for(let i=0;i<3;i++){blade(R);ctx.rotate(TAU/3)}ctx.beginPath();ctx.arc(0,0,R*.055,0,TAU);ctx.fill();
  ctx.fillStyle=C.mist;ctx.beginPath();ctx.arc(0,0,R*.022,0,TAU);ctx.fill();ctx.restore()}
function turbine(x,y,R,base,a,o={}){const c=o.c||C.white;const g=ctx.createLinearGradient(x-R*.05,0,x+R*.05,0);
  g.addColorStop(0,c);g.addColorStop(1,o.c2||'#9db8cf');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(x-R*.022,y);ctx.lineTo(x+R*.022,y);
  ctx.lineTo(x+R*.042,base);ctx.lineTo(x-R*.042,base);ctx.fill();
  if(o.tp){ctx.fillStyle=C.yellow;ctx.fillRect(x-R*.052,base-R*.13,R*.104,R*.3)}
  rotor(x,y,R,a,c)}
function streak(x,y,len,alpha,w=5,wob=0,ph=0){ctx.strokeStyle=C.mist;ctx.lineWidth=w;ctx.lineCap='round';ctx.globalAlpha*=alpha;ctx.beginPath();
  for(let i=0;i<=16;i++){const u=i/16,px=x+u*len,py=y+Math.sin(u*6+ph)*wob;i?ctx.lineTo(px,py):ctx.moveTo(px,py)}ctx.stroke()}
function bolt(x,y,s,c=C.yellow){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle=c;ctx.beginPath();
  [[8,-50],[-30,8],[-4,8],[-10,50],[30,-12],[4,-12]].forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.fill();ctx.restore()}
const SPIN=.85; // rad/s, about 8 rpm like a real large rotor

function s1(t){ // size
  sky('#0d2f57','#e58a55');
  ctx.fillStyle=C.yellow;ctx.beginPath();ctx.arc(820,1235,95,0,TAU);ctx.fill();
  const R=370,x=540,y=930;
  waves(1370,t);
  const s=lerp(1.25,1,out(t,0,1.4));ctx.save();ctx.translate(x,1380);ctx.scale(s,s);ctx.translate(-x,-1380);
  turbine(x,y,R,1420,t*SPIN+.35,{tp:1});ctx.restore();
  group(out(t,1.5,2),()=>{ctx.strokeStyle=C.yellow;ctx.lineWidth=5;ctx.setLineDash([14,12]);
    for(const d of[-1,1]){ctx.beginPath();ctx.moveTo(x+d*R,y);ctx.lineTo(x+d*R,1480);ctx.stroke()}ctx.setLineDash([])});
  const m=R*2/222,pw=105*m,ph=68*m;
  [-1,1].forEach((d,i)=>{const p=out(t,1.9+i*.25,2.6+i*.25);if(!p)return;
    const px=x+(d<0?-pw:0)+d*(1-p)*700,py=1420;ctx.save();ctx.translate(px,py);
    ctx.fillStyle='#2f9e63';ctx.fillRect(2,0,pw-4,ph);ctx.fillStyle='#38b070';for(let k=0;k<5;k++)ctx.fillRect(2+k*pw/5,0,pw/10,ph);
    ctx.strokeStyle=C.white;ctx.lineWidth=4;ctx.strokeRect(12,10,pw-24,ph-20);ctx.beginPath();ctx.moveTo(pw/2,10);ctx.lineTo(pw/2,ph-10);ctx.stroke();
    ctx.beginPath();ctx.arc(pw/2,ph/2,9.15*m,0,TAU);ctx.stroke();ctx.strokeRect(12,ph/2-20*m,16.5*m,40*m);ctx.strokeRect(pw-12-16.5*m,ph/2-20*m,16.5*m,40*m);ctx.restore()});
  rich([['這支風車',C.white]],330,104,t,-.4);
  rich([['直徑 ',C.white],['222',C.yellow],[' 公尺',C.white]],470,104,t,.25);
  sub('比兩座足球場接起來還長',560,t,2.3,1e9,56);
}
function s2(t){ // sea wind
  sky(C.navy,C.blue);
  rich([['為什麼要蓋在',C.white],['海上',C.yellow],['？',C.white]],340,96,t,.1);
  sub('海上沒有阻擋，風更強、更穩定',440,t,2.2,1e9,54);
  const card=(y,sea,at)=>{const p=out(t,at,at+.6);if(!p)return;ctx.save();ctx.globalAlpha*=p;ctx.translate(0,(1-p)*120);
    rr(70,y,940,470,36);ctx.save();ctx.clip();const g=ctx.createLinearGradient(0,y,0,y+470);g.addColorStop(0,sea?'#1d639c':'#2b4c6b');g.addColorStop(1,sea?'#7fb9d8':'#6d8798');ctx.fillStyle=g;ctx.fillRect(70,y,940,470);
    const n=sea?13:8;for(let i=0;i<n;i++){const sp=sea?620+rnd(i)*160:150+rnd(i)*110,len=sea?240+rnd(i+9)*160:110+rnd(i+9)*70;
      const xx=70-420+((rnd(i+3)*1400+t*sp)%1400);ctx.save();streak(xx,y+45+i*(sea?25:34),len,sea?.75:.55,6,sea?2:15,t*(sea?1:4)+i);ctx.restore()}
    if(sea){turbine(720,y+205,150,y+430,t*SPIN*1.3,{tp:1});ctx.fillStyle=C.sea;ctx.beginPath();ctx.moveTo(60,y+480);for(let x=60;x<=1020;x+=10)ctx.lineTo(x,y+408+Math.sin(x/55+t*2)*8);ctx.lineTo(1020,y+480);ctx.fill()}
    else{ctx.fillStyle='#31566a';ctx.beginPath();ctx.moveTo(70,y+400);ctx.quadraticCurveTo(250,y+140,470,y+390);ctx.lineTo(1010,y+390);ctx.lineTo(1010,y+470);ctx.lineTo(70,y+470);ctx.fill();
      turbine(720,y+205,150,y+430,t*SPIN*.3+Math.sin(t*1.7)*.12);
      ctx.fillStyle='#1c3a50';ctx.fillRect(70,y+410,940,60);[[400,150,90],[500,210,80],[590,120,75],[835,190,85],[925,130,70]].forEach(([x,h,w],i)=>{ctx.fillStyle='#1c3a50';ctx.fillRect(x,y+415-h,w,h);
        ctx.fillStyle='#ffc53d99';for(let a=0;a<3;a++)for(let b=0;b<h/40-1;b++)if(rnd(i*40+a*7+b)>.45)ctx.fillRect(x+12+a*(w-24)/3,y+430-h+b*38,12,16)})}
    ctx.restore();ctx.fillStyle=sea?C.yellow:C.deep;rr(100,y+28,150,76,38);ctx.fill();text(sea?'海上':'陸上',175,y+84,46,{c:sea?C.deep:C.white});ctx.restore()};
  card(530,false,.5);card(1040,true,1.5);
}
// --- Taiwan Strait
const K=165,PX=lon=>540+(lon-119.75)*K*Math.cos(24*Math.PI/180),PY=lat=>890-(lat-24.1)*K;
const rings=k=>{const p=new Path2D();MAP[k].forEach(r=>{r.forEach(([a,b],i)=>i?p.lineTo(PX(a),PY(b)):p.moveTo(PX(a),PY(b)));p.closePath()});return p};
const PM=rings('mainland'),PT=rings('taiwan');
const LANE=[[123.4,27.6,1.0],[122,26.5,.75],[120.75,25.35,.5],[119.9,24.45,.42],[119.1,23.55,.5],[118.2,22.6,.75],[116.6,21.2,1.1]];
function lane(u,off){const f=clamp(u)*(LANE.length-1),i=Math.min(LANE.length-2,Math.floor(f)),v=f-i,g=j=>LANE[clamp(j,0,LANE.length-1)];
  const cr=(k)=>{const a=g(i-1)[k],b=g(i)[k],c=g(i+1)[k],d=g(i+2)[k];return .5*(2*b+(c-a)*v+(2*a-5*b+4*c-d)*v*v+(3*b-a-3*c+d)*v*v*v)};
  const w=cr(2);return[PX(cr(0)-off*w*.75),PY(cr(1)+off*w*.65)]}
function ridge(pts,t){pts.forEach(([lo,la,s])=>{const x=PX(lo),y=PY(la);ctx.fillStyle='#3d7a86';ctx.beginPath();ctx.moveTo(x-34*s,y+24*s);ctx.lineTo(x,y-34*s);ctx.lineTo(x+34*s,y+24*s);ctx.fill();
  ctx.fillStyle='#8fc0bf';ctx.beginPath();ctx.moveTo(x-12*s,y-13*s);ctx.lineTo(x,y-34*s);ctx.lineTo(x+12*s,y-13*s);ctx.fill()})}
function s3(t){
  ctx.fillStyle='#0c335c';ctx.fillRect(0,0,W,H);
  ctx.save();const z=lerp(1,1.06,lin(t,0,7));ctx.translate(540,930);ctx.scale(z,z);ctx.translate(-540,-930);
  ctx.lineWidth=4;ctx.strokeStyle='#4f93a3';ctx.fillStyle=C.land;ctx.fill(PM);ctx.stroke(PM);ctx.fillStyle='#2f7a6d';ctx.fill(PT);ctx.strokeStyle='#8fd0b8';ctx.stroke(PT);
  ridge([[118.9,26.3,1.1],[118.1,25.75,1.2],[117.3,25.1,1.1],[118.3,26.7,1],[117.4,26.1,1.1],[116.7,24.5,1]]);
  ridge([[121.35,24.45,.85],[121.2,23.95,1],[121.0,23.45,1.05],[120.85,22.95,.85]]);
  for(let i=0;i<70;i++){const off=rnd(i)*2-1,ph=(rnd(i+50)+t*(.2+.06*rnd(i+7)))%1;const warp=x=>x+.07*Math.sin(TAU*x)*-1;
    const L=.075;ctx.lineCap='round';for(let k=0;k<8;k++){const a=ph-L*(1-k/8),b=ph-L*(1-(k+1)/8);if(a<0)continue;
      const p=lane(warp(a),off),q=lane(warp(b),off),mid=1-Math.abs(ph-.5)*2;
      ctx.globalAlpha=(k+1)/8*.95*lin(t,.2,1);ctx.strokeStyle=mid>.62?C.yellow:C.white;ctx.lineWidth=3+k*.5;ctx.beginPath();ctx.moveTo(...p);ctx.lineTo(...q);ctx.stroke()}}
  ctx.globalAlpha=1;text('台灣',PX(121)+130,PY(23.4),46,{c:'#d9f2e4'});
  ctx.restore();
  let g=ctx.createLinearGradient(0,0,0,720);g.addColorStop(0,'#061428');g.addColorStop(.72,'#061428e8');g.addColorStop(1,'#06142800');ctx.fillStyle=g;ctx.fillRect(0,0,W,720);
  g=ctx.createLinearGradient(0,1190,0,1325);g.addColorStop(0,'#06142800');g.addColorStop(1,'#061428f2');ctx.fillStyle=g;ctx.fillRect(0,1190,W,H);
  rich([['台灣海峽',C.yellow],['是風的',C.white]],330,96,t,.1);rich([['天然加速道',C.white]],455,96,t,.3);
  sub('東北季風被兩側山脈夾住，越吹越快',545,t,1.1,1e9,52);
  group(out(t,3,3.4),()=>text('全球風況最好的 20 處離岸風場',540,1350,50,{w:700}));
  for(let i=0;i<20;i++){const p=out(t,3.1+i*.03,3.4+i*.03),on=i<16?out(t,3.8+i*.07,4+i*.07):0,x=540+(i%10-4.5)*82,y=1420+(i>9?82:0);
    group(p,()=>{ctx.fillStyle='#2a5580';ctx.beginPath();ctx.arc(x,y,29,0,TAU);ctx.fill();ctx.globalAlpha*=on;ctx.fillStyle=C.yellow;ctx.beginPath();ctx.arc(x,y,29+5*Math.sin(Math.PI*on),0,TAU);ctx.fill();ctx.save();ctx.beginPath();ctx.restore();rotor(x,y+2,23,i+t,C.deep)})}
  rich([['台灣海峽占 ',C.white],['16 處',C.yellow]],1615,66,t,5);
}
function s4(t){ // how it works
  sky('#0a2747','#1c5a8a');
  const zoom=io(t,2.1,3.1);
  if(zoom<1){for(let i=0;i<16;i++){ctx.save();const xx=-500+((rnd(i)*1900+t*700)%1900);streak(xx,640+i*52,260,.4*(1-zoom),6,3,i+t);ctx.restore()}
    ctx.save();const s=1+zoom*zoom*14;ctx.translate(540,1000);ctx.scale(s,s);ctx.translate(-540,-1000);ctx.globalAlpha=1-lin(zoom,.6,1);turbine(540,1000,400,1960,t*SPIN*1.2);ctx.restore()}
  const g=lin(zoom,.45,1);if(g>0){ctx.save();ctx.translate(540,1000);const s=lerp(.25,1,out(zoom,.45,1));ctx.scale(s,s);ctx.globalAlpha=g;
    const a=t*.85;ctx.fillStyle='#061a33';ctx.beginPath();ctx.arc(0,0,425,0,TAU);ctx.fill();
    ctx.lineWidth=26;ctx.strokeStyle=C.white;ctx.beginPath();ctx.arc(0,0,412,0,TAU);ctx.stroke();
    const N=12;for(let i=0;i<N;i++){ctx.fillStyle=i%2?C.orange:'#58a6e8';const b=a+i*TAU/N;ctx.beginPath();ctx.arc(0,0,396,b+.03,b+TAU/N-.03);ctx.arc(0,0,318,b+TAU/N-.03,b+.03,true);ctx.fill();
      ctx.save();ctx.rotate(b+TAU/N/2);ctx.translate(357,0);ctx.rotate(Math.PI/2);text(i%2?'N':'S',0,17,46,{c:C.deep});ctx.restore()}
    const act=out(t,5,5.6);ctx.fillStyle='#35597c';ctx.beginPath();ctx.arc(0,0,175,0,TAU);ctx.fill();
    for(let i=0;i<9;i++){const b=i*TAU/9;const rel=((b-a)%(TAU/N)+TAU/N)%(TAU/N)/(TAU/N);const glow=act*(.3+.7*Math.pow(Math.abs(Math.cos(rel*Math.PI)),2));
      ctx.save();ctx.rotate(b);ctx.fillStyle='#4a7196';ctx.fillRect(160,-24,140,48);
      for(let k=0;k<5;k++){ctx.fillStyle='#b8743a';rr(182+k*21,-42,16,84,8);ctx.fill();ctx.save();ctx.globalAlpha*=glow;ctx.fillStyle=C.yellow;rr(182+k*21,-42,16,84,8);ctx.fill();ctx.restore()}ctx.restore()}
    ctx.fillStyle='#0a2747';ctx.beginPath();ctx.arc(0,0,128,0,TAU);ctx.fill();
    ctx.save();ctx.globalAlpha*=act;bolt(0,0,1.7+.1*Math.sin(t*9));ctx.restore();
    const lab=out(t,3.4,3.8)*(1-lin(t,7.6,7.9));ctx.globalAlpha=g*lab;ctx.fillStyle=C.orange;rr(-300,470,280,86,43);ctx.fill();text('外圈：磁鐵',-160,529,44,{c:C.deep,w:800});
    ctx.globalAlpha=g*out(t,5,5.4);ctx.fillStyle=C.yellow;rr(20,470,280,86,43);ctx.fill();text('內圈：線圈',160,529,44,{c:C.deep,w:800});ctx.restore()}
  rich([['風推動',C.white],['葉片',C.yellow]],370,104,t,.1,2.6);
  rich([['葉片帶著',C.white],['磁鐵',C.orange],['一起轉',C.white]],370,96,t,2.8,4.9);
  rich([['磁鐵掃過線圈',C.white]],330,100,t,5);rich([['電就產生了',C.yellow]],465,100,t,5.35);
}
function s5(t){ // cable to shore; world is 2700px wide
  sky('#071830','#123a63');for(let i=0;i<60;i++){ctx.globalAlpha=.3+.6*rnd(i+5);ctx.fillStyle=C.white;ctx.fillRect(rnd(i)*W,rnd(i+99)*1000,4,4)}ctx.globalAlpha=1;
  const head=lerp(150,2560,io(t,.6,5.6)),cam=clamp(head-560,0,1620),SEA=1110,BED=1440;ctx.save();ctx.translate(-cam,0);
  const path=[[250,900],[250,1400],[760,1400],[760,1010],[860,1010],[860,1455],[1650,1470],[1860,1250],[1990,1130],[1990,1020],[2110,1020],[2110,1105],[2560,1105]];
  const seg=[];let tot=0;for(let i=1;i<path.length;i++){const d=Math.hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]);seg.push(d);tot+=d}
  const g=ctx.createLinearGradient(0,SEA,0,BED);g.addColorStop(0,'#1a5a8c');g.addColorStop(1,'#0a2b4d');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(-20,1500);for(let x=-20;x<=1960;x+=12)ctx.lineTo(x,SEA+Math.sin(x/70+t*1.8)*7);ctx.lineTo(1960,1500);ctx.fill();
  ctx.fillStyle='#2b4358';ctx.beginPath();ctx.moveTo(-20,1920);ctx.lineTo(-20,BED);ctx.quadraticCurveTo(900,BED+50,1600,BED+10);ctx.quadraticCurveTo(1800,1330,1930,1090);ctx.lineTo(2750,1080);ctx.lineTo(2750,1920);ctx.fill();
  [[60,820,120],[480,850,110]].forEach(([x,y,R],i)=>{turbine(x,y,R,1430,t*SPIN+i,{c:'#c5d6e4'})});
  turbine(250,800,165,1440,t*SPIN+.5,{});
  ctx.fillStyle='#8ea9c0';[710,900].forEach(x=>ctx.fillRect(x-9,1000,18,450));ctx.lineWidth=7;ctx.strokeStyle='#8ea9c0';ctx.beginPath();ctx.moveTo(710,1130);ctx.lineTo(900,1280);ctx.moveTo(900,1130);ctx.lineTo(710,1280);ctx.moveTo(710,1290);ctx.lineTo(900,1430);ctx.moveTo(900,1290);ctx.lineTo(710,1430);ctx.stroke();
  ctx.fillStyle=C.yellow;ctx.fillRect(670,985,270,26);ctx.fillStyle=C.white;ctx.fillRect(690,880,230,105);ctx.fillStyle='#58a6e8';for(let k=0;k<4;k++)ctx.fillRect(712+k*50,905,32,40);ctx.fillStyle='#8ea9c0';ctx.fillRect(880,800,8,80);
  ctx.fillStyle='#c5d6e4';ctx.fillRect(1960,990,180,95);ctx.fillStyle='#6d8798';for(let k=0;k<3;k++){ctx.fillRect(1985+k*50,935,14,55);ctx.fillRect(1978+k*50,950,28,8);ctx.fillRect(1978+k*50,968,28,8)}
  [[2190,230,90],[2290,360,110],[2410,280,95],[2515,430,115],[2640,250,90]].forEach(([x,h,w],i)=>{ctx.fillStyle='#1d3d5e';ctx.fillRect(x,1085-h,w,h);
    const on=out(head,x-40,x+30);for(let a=0;a<3;a++)for(let b=0;b<Math.floor(h/48)-0;b++){const lit=rnd(i*50+a*9+b)>.2;ctx.fillStyle='#0f2741';ctx.fillRect(x+13+a*(w-20)/3,1100-h+b*48,17,26);if(lit)group(on,()=>{ctx.fillStyle=C.yellow;ctx.fillRect(x+13+a*(w-20)/3,1100-h+b*48,17,26)})}});
  const trace=len=>{ctx.beginPath();ctx.moveTo(...path[0]);let l=len;for(let i=0;i<seg.length&&l>0;i++){const u=Math.min(1,l/seg[i]);ctx.lineTo(lerp(path[i][0],path[i+1][0],u),lerp(path[i][1],path[i+1][1],u));l-=seg[i]}ctx.stroke()};
  ctx.lineJoin='round';ctx.lineCap='round';ctx.lineWidth=12;ctx.strokeStyle='#071525';trace(tot);
  // length along the path at which x reaches the pulse head
  const u=io(t,.6,5.6)*tot;ctx.strokeStyle='#ffc53d44';ctx.lineWidth=26;trace(u);ctx.strokeStyle=C.yellow;ctx.lineWidth=11;trace(u);
  ctx.setLineDash([26,60]);ctx.lineDashOffset=-t*300;ctx.strokeStyle='#fff6d8';ctx.lineWidth=6;trace(u);ctx.setLineDash([]);
  const tag=(s,x,y)=>{const p=out(head,x-150,x+20);group(p,()=>{ctx.font=`700 42px ${FONT}`;const w=ctx.measureText(s).width+52;ctx.fillStyle='#061428dd';rr(x-w/2,y-52,w,74,37);ctx.fill();text(s,x,y,42,{w:700})})};
  tag('海上變電站',805,765);tag('海底電纜',1420,1390);tag('陸上變電站',2050,890);ctx.restore();
  rich([['先到海上變電站',C.white],['升壓',C.yellow]],370,92,t,.1,2.5);
  rich([['再走',C.white],['海底電纜',C.yellow],['上岸',C.white]],370,92,t,2.6,4.5);
  rich([['點亮',C.white],['城市的燈',C.yellow]],370,104,t,4.6);
}
function s6(t){ // Taiwan now
  sky('#123c68','#f0a060');
  [[130,1210,95],[330,1190,115],[560,1165,140],[815,1190,115],[990,1215,90]].forEach(([x,y,R],i)=>turbine(x,y+(1-out(t,.1+i*.1,.8+i*.1))*500,R,1480,t*SPIN+i*1.3,{tp:1}));waves(1440,t);
  sub('台灣離岸風電，已裝設',340,t,.05,1e9,58);
  const v=(4.99*io(t,.2,1.8)).toFixed(2);group(out(t,.1,.4),()=>{ctx.font=`900 230px ${FONT}`;const w=ctx.measureText('4.99').width;text(v,540-70-w/2,580,230,{align:'left',c:C.yellow});text('GW',540-40+w/2,580,96,{align:'left'})});
  sub('10 座離岸風場・截至 2026 年 9 月底',670,t,1.6,1e9,46);
  const p=out(t,2.4,2.9);group(p,()=>{ctx.save();ctx.translate(540,830);ctx.scale(lerp(.8,1,p),lerp(.8,1,p));ctx.fillStyle=C.deep;rr(-330,-75,660,150,75);ctx.fill();ctx.font=`900 74px ${FONT}`;text('規模全球',-110,27,74);text('第 5',160,31,88,{c:C.yellow});ctx.restore()});
}
function s7(t){ // teaser
  sky('#071830','#17365c');for(let i=0;i<50;i++){ctx.globalAlpha=.3+.6*rnd(i+5);ctx.fillStyle=C.white;ctx.fillRect(rnd(i)*W,rnd(i+99)*1200,4,4)}ctx.globalAlpha=1;
  const tt=Math.min(t,2),ang=SPIN*(tt-tt*tt/4)*1.6;group(1-io(t,2.2,2.8),()=>turbine(540,960,300,1500,ang+.2,{tp:1}));waves(1470,t*.4,['#0d2f52','#092440'],5);
  rich([['那',C.white],['風停了',C.yellow],['怎麼辦？',C.white]],370,104,t,.15,2.4);
  rich([['下一集：把電',C.white],['存起來',C.yellow]],370,96,t,2.5);
  const p=out(t,2.4,2.9);group(p,()=>{ctx.save();ctx.translate(540,930);ctx.scale(lerp(.85,1,p),lerp(.85,1,p));ctx.fillStyle=C.white;rr(-60,-300,120,50,14);ctx.fill();ctx.lineWidth=20;ctx.strokeStyle=C.white;ctx.fillStyle='#061428';rr(-160,-255,320,520,46);ctx.fill();ctx.stroke();
    for(let i=0;i<4;i++)group(out(t,2.8+i*.3,3.1+i*.3),()=>{ctx.fillStyle=C.yellow;rr(-128,133-i*116,256,100,16);ctx.fill()});bolt(0,5,1.9,C.deep);ctx.restore()});
  group(out(t,2.8,3.3),()=>{text('資料來源',540,1335,34,{w:700,c:C.mist});['經濟部能源署（2026/9）・GWEC 2026 年報告','4C Offshore（2014 年發布）・Siemens Gamesa','地圖：Natural Earth'].forEach((s,i)=>text(s,540,1385+i*46,32,{w:500,c:C.mist}))});
}
const SCENES=[[s1,5],[s2,5.5],[s3,7],[s4,8],[s5,7],[s6,5],[s7,5.5]],X=.35;
window.STARTS=SCENES.reduce((a,s)=>[...a,a.at(-1)+s[1]],[0]);window.DURATION=STARTS.at(-1);
window.renderAt=T=>{ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.clearRect(0,0,W,H);
  let i=STARTS.findIndex((s,k)=>T<STARTS[k+1]);if(i<0)i=SCENES.length-1;const t=T-STARTS[i];
  const draw=(k,tt)=>{ctx.save();SCENES[k][0](tt);ctx.restore()};
  if(i>0&&t<X){draw(i-1,SCENES[i-1][1]+t);const y=(1-io(t,0,X))*H;ctx.save();ctx.beginPath();ctx.rect(0,y,W,H);ctx.clip();draw(i,t);ctx.restore()}else draw(i,t);
  ctx.fillStyle='#061428b0';rr(330,150,420,64,32);ctx.fill();text('再生能源 EP.1 離岸風電',540,194,34,{w:700});
  if(T>DURATION-.4){ctx.fillStyle=`rgba(6,20,40,${lin(T,DURATION-.4,DURATION)})`;ctx.fillRect(0,0,W,H)}};
window.ready=fetchFonts();
async function fetchFonts(){const s=[s1,s2,s3,s4,s5,s6,s7,renderAt].join('');for(const w of[500,600,700,800,900])await document.fonts.load(`${w} 40px ${FONT}`,s);return document.fonts.size}
