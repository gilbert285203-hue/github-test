const GREEN='#7be08f';
function lerpC(a,b,t){const f=(s,i)=>parseInt(s.slice(1+i*2,3+i*2),16);return '#'+[0,1,2].map(i=>Math.round(lerp(f(a,i),f(b,i),clamp(t))).toString(16).padStart(2,'0')).join('')}
function card(x,y,w,h,r=36,c='#061428d0'){ctx.fillStyle=c;rr(x,y,w,h,r);ctx.fill()}
function arrow(x0,y0,x1,y1,c,w=18){const a=Math.atan2(y1-y0,x1-x0),L=Math.hypot(x1-x0,y1-y0);ctx.save();ctx.translate(x0,y0);ctx.rotate(a);poly([[0,-w/2],[L-w*1.8,-w/2],[L-w*1.8,-w*1.25],[L,0],[L-w*1.8,w*1.25],[L-w*1.8,w/2],[0,w/2]],c);ctx.restore()}
// Objects live in "build" coordinates: sea bed at y=1400, still water at 850, centred on x=540.
function at(x,y,z,f){ctx.save();ctx.translate(x,y);ctx.scale(z,z);ctx.translate(-540,-1400);f();ctx.restore()}
function water(t,ys,yb,top='#2b79b0',bot='#f0c08a'){sky(top,bot);const g=ctx.createLinearGradient(0,ys,0,yb);g.addColorStop(0,'#1f78a8');g.addColorStop(1,'#08304f');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(-10,H);for(let x=-10;x<=1100;x+=15)ctx.lineTo(x,ys+Math.sin(x*.012+t*1.6)*8+Math.sin(x*.031-t)*4);ctx.lineTo(1100,H);ctx.fill();
  for(let i=0;i<5;i++)group(.07,()=>poly([[120+i*210,ys+10],[200+i*210,ys+10],[120+i*210-150,yb],[-20+i*210-150,yb]],'#bfeaff'));
  ctx.fillStyle='#7a6244';ctx.beginPath();ctx.moveTo(-10,H+10);for(let x=-10;x<=1100;x+=20)ctx.lineTo(x,yb+Math.sin(x*.01)*7);ctx.lineTo(1100,H+10);ctx.fill();ctx.fillStyle='#5b4833';ctx.fillRect(-10,yb+120,1100,H);for(let i=0;i<60;i++)group(.25,()=>disc(rnd(i)*W,yb+25+rnd(i+70)*(H-yb),3+rnd(i+9)*7,i%2?'#3f3122':'#a98a62'))}
const LEG=[390,540,690];
function pile(x,top){const g=ctx.createLinearGradient(x-24,0,x+24,0);g.addColorStop(0,'#dfe8ef');g.addColorStop(1,'#6f8799');ctx.fillStyle=g;ctx.fillRect(x-24,top,48,400);ctx.fillStyle='#415564';ctx.fillRect(x-24,top,48,9)}
function jacket(dy=0){ctx.save();ctx.translate(0,dy);ctx.lineCap='round';const Y=1370,T=800,L=k=>lerp(390,478,k),R=k=>lerp(690,602,k),y=k=>lerp(Y,T,k);line([[540,Y],[540,T]],'#b98a1e',20);
  for(let i=0;i<4;i++){const a=i/4,b=(i+1)/4;line([[L(a),y(a)],[R(b),y(b)]],'#d9a326',12);line([[R(a),y(a)],[L(b),y(b)]],'#d9a326',12);line([[L(b),y(b)],[R(b),y(b)]],'#d9a326',12)}
  line([[390,Y+28],[478,T]],C.yellow,28);line([[690,Y+28],[602,T]],C.yellow,28);poly([[462,T+8],[618,T+8],[585,T-50],[495,T-50]],C.yellow);ctx.fillStyle='#f2b52c';ctx.fillRect(500,T-95,80,50);ctx.fillStyle='#e4ebf1';ctx.fillRect(455,T-55,170,12);for(let i=0;i<6;i++)line([[460+i*32,T-55],[460+i*32,T-82]],'#e4ebf1',4);line([[458,T-82],[622,T-82]],'#e4ebf1',4);ctx.restore()}
const TB=705,HUB=60;
function towerB(dx=0,dy=0){ctx.save();ctx.translate(dx,dy);const g=ctx.createLinearGradient(505,0,575,0);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#93adc4');poly([[518,HUB+25],[562,HUB+25],[578,TB],[502,TB]],g);ctx.restore()}
function nacelle(dx=0,dy=0){ctx.save();ctx.translate(540+dx,HUB+dy);ctx.fillStyle='#e9eff4';rr(-44,-34,88,66,16);ctx.fill();disc(0,0,32,C.white);disc(0,0,13,C.mist);ctx.restore()}
function bladeB(a,dx=0,dy=0,R=400){ctx.save();ctx.translate(540+dx,HUB+dy);ctx.rotate(a);ctx.fillStyle=C.white;blade(R);ctx.restore()}
function unit(a=0){LEG.forEach(x=>pile(x,1345));jacket();towerB();[0,1,2].forEach(i=>bladeB(a+i*TAU/3));nacelle()}
function ship(x,y,s,f=1){ctx.save();ctx.translate(x,y);ctx.scale(s*f,s);poly([[-230,-40],[240,-40],[200,45],[-200,45]],'#c8452f');ctx.fillStyle='#f7f3e8';ctx.fillRect(-215,-60,440,22);ctx.fillRect(-200,-150,100,92);ctx.fillStyle='#1b3c5c';for(let i=0;i<3;i++)ctx.fillRect(-188+i*30,-132,20,24);ctx.restore()}
function whale(x,y,s,t){ctx.save();ctx.translate(x,y+Math.sin(t*1.5)*8);ctx.scale(s,s);ctx.fillStyle='#f3c9cf';ctx.beginPath();ctx.moveTo(-95,5);ctx.bezierCurveTo(-60,-48,40,-45,90,0);ctx.bezierCurveTo(40,30,-50,34,-95,5);ctx.fill();poly([[82,-4],[130,-34+Math.sin(t*4)*6],[116,0],[132,30+Math.sin(t*4)*6]],'#f3c9cf');poly([[0,-34],[30,-62],[34,-30]],'#e9b5bd');disc(-62,-6,5,'#3a2b33');ctx.restore()}

function s1(t){ // hook: the hidden leg next to a 30-storey building, lit from the first frame
  const y0=1480,hh=491,n=Math.round(lerp(6,30,out(t,0,1.3))),fl=hh/30,q=io(t,3.1,3.6);water(t,1020,1480);glow(600,1230,520,'#8fe3ff',.38);
  const z=lerp(1.07,1,out(t,-.1,.5));ctx.save();ctx.translate(540,1230);ctx.scale(z,z);ctx.translate(-540,-1230);
  ctx.save();ctx.translate(110,0);at(540,y0,.756,()=>unit2(t));ctx.restore();
  ctx.fillStyle='#173f5c';ctx.fillRect(120,y0-n*fl,230,n*fl);for(let k=0;k<n;k++){const y=y0-(k+1)*fl;ctx.fillStyle='#e9eff4';ctx.fillRect(116,y+fl-3,238,3);for(let c=0;c<7;c++){ctx.fillStyle=rnd(k*7+c)>.3?'#ffc53d':'#4d7390';ctx.fillRect(130+c*31,y+3,21,fl-8)}}
  const top=y0-n*fl;ctx.save();ctx.setLineDash([16,12]);line([[355,top],[560,top]],C.white,5);ctx.restore();group(1,()=>text(n+' 樓',235,top-24,76,{c:C.yellow}));ctx.restore();
  group(out(t,1.4,1.7),()=>chip('重約 2,000 噸',898,1130,C.yellow,C.deep,40));
  shade(.9,520,700);const k=lerp(1.12,1,out(t,-.1,.25));group(1-q,()=>{ctx.save();ctx.translate(540,400);ctx.scale(k,k);ctx.translate(-540,-400);text('風機藏在海裡的腳',540,365,114);ctx.restore();group(out(t,.35,.6),()=>text('竟有 30 層樓高！',540,565,118,{c:C.yellow}))});
  rich([['這麼大的鋼架，',C.white]],350,112,t,3.4);rich([['怎麼蓋在海上？',C.yellow]],485,112,t,3.7);
}
function unit2(t){LEG.forEach(x=>pile(x,1345));jacket();ctx.save();ctx.translate(540,705);ctx.scale(.44,.44);ctx.translate(-540,-705);towerB();[0,1,2].forEach(i=>bladeB(t*SPIN+i*TAU/3));nacelle();ctx.restore()}
const HIT=t=>{let s=0;for(let k=0;k<10;k++)s+=out(t,.8+k*.5,.95+k*.5);return s/10};
function s2(t){ // piling behind a bubble curtain
  water(t,790,1400);const top=lerp(960,1345,HIT(t)),hit=t>.8&&t<5.8?Math.pow(1-((t-.8)%.5)/.5,2):0;
  [[0,1]].forEach(()=>{for(let k=0;k<4;k++){const u=((t-.8)%.5+.5*k)/2;if(t>.8&&t<6.2)group((1-u)*.6,()=>{ctx.strokeStyle='#ff9a5c';ctx.lineWidth=7;const r=40+u*330;[0,Math.PI].forEach(a=>{ctx.beginPath();ctx.arc(540,1180,r,a-.55,a+.55);ctx.stroke()})})}});
  pile(LEG[0],1345);pile(LEG[2],1345);pile(540,top);ctx.fillStyle='#7a6244';ctx.fillRect(480,1402,120,125);ctx.fillStyle='#5b4833';ctx.fillRect(480,1527,120,300);
  // a cut-away shows the pile inside the sea bed
  LEG.forEach((x,i)=>{const b=(i===1?top:1345)+400;group(.55,()=>{ctx.fillStyle='#c3d0da';ctx.fillRect(x-24,1400,48,Math.max(0,b-1400))})});
  line([[540,top-150],[540,700]],'#1b2734',8);ctx.fillStyle='#e8551f';rr(492,top-160+(-hit*26),96,165,16);ctx.fill();ctx.fillStyle='#1b2734';ctx.fillRect(492,top-60-hit*26,96,16);glow(540,top,130,'#ffc53d',hit*.9);
  ship(330,775,1.05);line([[420,712],[540,610],[540,700]],C.yellow,14);
  const b=out(t,2.2,3);[170,815].forEach((x,k)=>{for(let i=0;i<70;i++){const u=(rnd(i+k*80)+t*.35)%1,yy=lerp(1400,800,u);group(b*.8*Math.min(1,(1-u)*8),()=>{ctx.strokeStyle='#dff6ff';ctx.lineWidth=3;ctx.fillStyle='#dff6ff55';ctx.beginPath();ctx.arc(x+Math.sin(i+t*3)*14+(rnd(i+3)-.5)*52,yy,4+rnd(i+6)*12,0,TAU);ctx.fill();ctx.stroke()})}});
  group(b,()=>whale(955,1130,.8,t));
  shade(.7,420,620);rich([['第 1 步：',C.yellow],['打樁',C.white]],350,112,t,.1);rich([['把鋼管打進海床',C.white]],485,96,t,.5,3.1);rich([['氣泡幕','#9fe6ff'],['擋住噪音',C.white]],485,100,t,3.3);
  group(out(t,3.6,4),()=>chip('減少對鯨豚的干擾',540,1590,'#061428e8',C.white,48));
}
function s3(t){ // lowering the jacket
  water(t,790,1400);LEG.forEach(x=>pile(x,1345));const d=io(t,.4,3.4),dy=lerp(-720,0,d)+Math.sin(t*2)*6*(1-d);const gone=io(t,3.9,4.6);
  ctx.save();ctx.beginPath();ctx.rect(0,560,W,H);ctx.clip();jacket(dy);group(1-gone,()=>{line([[540,500],[462,745+dy]],'#1b2734',6);line([[540,500],[618,745+dy]],'#1b2734',6)});ctx.restore();
  ctx.fillStyle='#e4ebf1';LEG.forEach(x=>{ctx.fillStyle='#8fa5b5';ctx.fillRect(x-26,1362,52,40)});
  ship(170,775,.72);const g=out(t,3.5,4.2);LEG.forEach(x=>{glow(x,1385,100,'#ffc53d',g*(.6+.2*Math.sin(t*5)))});
  shade(.97,500,640);rich([['第 2 步：',C.yellow],['放下基礎',C.white]],350,108,t,.1);rich([['三隻腳對準鋼管樁',C.white]],485,96,t,.5,3.4);rich([['灌漿',C.yellow],['，牢牢固定',C.white]],485,104,t,3.6);
  group(out(t,3.9,4.3),()=>chip('灌漿固定',540,1520,C.yellow,C.deep,48));
}
function s4(t){ // jack-up vessel and the lifts
  water(t,1175,1450);const leg=io(t,.3,1.3),up=io(t,1.3,2.1),hull=lerp(1165,1085,up),z=.5;
  [770,855,940,1010].forEach((x,i)=>{const b=lerp(1190,1470,leg);ctx.fillStyle=i%2?'#8ea4b6':'#c9d6e0';ctx.fillRect(x-9,lerp(880,960,leg),18,b-lerp(880,960,leg));});
  poly([[735,hull-30],[1060,hull-30],[1040,hull+42],[750,hull+42]],'#c8452f');ctx.fillStyle=C.white;ctx.fillRect(735,hull-42,325,14);ctx.fillRect(960,hull-110,80,70);ctx.fillStyle='#1b3c5c';for(let i=0;i<2;i++)ctx.fillRect(970+i*32,hull-95,22,20);
  const ph=[[2.1,3.5],[3.7,4.7],[4.9,5.5],[5.6,6.2],[6.3,6.9]],q=ph.map(([a,b])=>io(t,a,b));
  const off=(u)=>[lerp(520,0,u),-190*Math.sin(Math.PI*Math.min(1,u))*(1-u*.2)];
  const run=Math.max(0,t-7.1),ang=run*run/(run+.8)*1.4;
  at(540,1450,z,()=>{LEG.forEach(x=>pile(x,1345));jacket();if(t>2.1){const[a,b]=off(q[0]);group(out(t,2.1,2.3),()=>towerB(a,b))}
    [0,1,2].forEach(i=>{const k=q[i+2];if(t>ph[i+2][0])group(out(t,ph[i+2][0],ph[i+2][0]+.2),()=>{const[a,b]=off(k);bladeB(ang+i*TAU/3,a,b,400)})});if(t>3.7)group(out(t,3.7,3.9),()=>nacelle(...off(q[1])))});
  // the crane follows whatever is being lifted
  let j=ph.findIndex(([a,b])=>t>=a&&t<b+.1);const tipT=j<0?0:off(q[j])[0];const tx=j<0?790:Math.min(820,540+tipT*.5),ty=j===0?760:j<0?720:700;const away=io(t,7,7.6);line([[885,hull-40],[lerp(tx,900,away),lerp(ty-60,700,away)]],C.yellow,13);disc(885,hull-44,22,C.yellow);if(j>=0)line([[tx,ty-60],[tx,ty+40]],'#1b2734',4);
  shade(.75,430,620);rich([['第 3 步：',C.yellow],['裝風機',C.white]],350,112,t,.1);rich([['安裝船先',C.white],['站起來',C.yellow]],485,104,t,.5,2.2);rich([['塔筒',C.white]],485,104,t,2.3,3.7);rich([['機艙',C.white]],485,104,t,3.8,4.9);rich([['葉片，一片一片裝',C.white]],485,100,t,5,7);rich([['開始',C.white],['轉動',C.yellow]],485,104,t,7.1);
  group(out(t,1.2,1.6)*(1-lin(t,3.2,3.5)),()=>chip('船腳撐在海床上',790,1580,'#061428e8',C.white,44));
}
function s5(t){ // cable to shore
  water(t,1130,1450);const u=io(t,.5,3),on=out(t,3,3.6);poly([[800,1470],[870,1180],[930,1095],[1090,1070],[1090,1930],[800,1930]],'#3f7d5a');
  [[170,.34],[440,.4]].forEach(([x,z],i)=>at(x,1450,z,()=>unit(t*SPIN*1.4+i)));
  const P=[[170,1462],[440,1470],[640,1478],[790,1462],[850,1300],[900,1120]],seg=P.slice(1).map((p,i)=>Math.hypot(p[0]-P[i][0],p[1]-P[i][1])),Lg=seg.reduce((a,b)=>a+b);ctx.save();ctx.lineJoin='round';ctx.lineCap='round';ctx.setLineDash([Lg*u,Lg*2]);line(P,'#111c27',22);line(P,'#ffb52e',9);ctx.restore();
  group(on,()=>{ctx.save();ctx.lineCap='round';ctx.setLineDash([24,50]);ctx.lineDashOffset=-t*260;line(P,'#fff6d0',9);ctx.restore()});
  if(u<1){let r=Lg*u,k=0;while(k<seg.length-1&&r>seg[k])r-=seg[k++];const px=lerp(P[k][0],P[k+1][0],r/seg[k]);if(px<800)ship(px,1115,.42)}
  [[905,1095,60,90],[975,1085,50,130],[1035,1075,50,100]].forEach(([x,y,w,h],i)=>{ctx.fillStyle='#dfe7ee';ctx.fillRect(x-w/2,y-h,w,h);for(let a=0;a<2;a++)for(let b=0;b<Math.floor(h/32);b++){ctx.fillStyle=lerpC('#38546d','#ffc53d',clamp(on*3-b*.3-i*.3));ctx.fillRect(x-w/2+9+a*(w/2-4),y-h+10+b*30,14,18)}});glow(970,1020,200,'#ffc53d',on*.5);
  shade(.75,430,640);rich([['第 4 步：',C.yellow],['鋪海底電纜',C.white]],350,104,t,.1);rich([['把電',C.white],['送上岸',C.yellow]],485,112,t,2.9);
}
const TK=265,TX=lo=>640+(lo-120.7)*TK*.916,TY=la=>1030-(la-23.65)*TK;
const PT=(()=>{const p=new Path2D();MAP.taiwan.filter(r=>r[0][0]>119).forEach(r=>{r.forEach(([a,b],i)=>i?p.lineTo(TX(a),TY(b)):p.moveTo(TX(a),TY(b)));p.closePath()});return p})();
const DOT=(()=>{const o=[];const add=(n,c,x,y,d)=>{for(let i=0;i<n;i++)o.push([x+(i%c)*d+(Math.floor(i/c)%2)*d/2,y+Math.floor(i/c)*d])};add(69,9,535,712,11);add(368,23,205,874,11);add(80,8,395,1068,10);return o})(); // 517 in all
function s6(t){ // where things stand
  sky('#0a2a4d','#0f4a6e');ctx.fillStyle='#2f7a63';ctx.fill(PT);ctx.strokeStyle='#a5e0c8';ctx.lineWidth=4;ctx.stroke(PT);
  const p=io(t,.6,3.2),n=Math.round(DOT.length*p);glow(330,945,260,'#ffc53d',.35*p);for(let i=0;i<n;i++){const[x,y]=DOT[i];disc(x,y,4.2,C.yellow)}
  text(n+' 支',75,725,128,{align:'left',c:C.yellow});text('離岸風機',80,800,54,{align:'left',w:800});
  group(out(t,3.1,3.5),()=>{card(60,1190,440,150,36);text('超過 5 GW',280,1288,72)});group(out(t,3.7,4.1),()=>{card(60,1365,440,150,36,C.yellow);text('全球第 5',280,1463,76,{c:C.deep})});
  group(out(t,1,1.4),()=>text('一點代表一支，位置為示意',780,1575,32,{w:500,c:C.mist}));
  rich([['台灣',C.yellow],['現在蓋了多少？',C.white]],350,100,t,.1);rich([['2026 年 12 月',C.white]],470,72,t,.5);
}
function s7(t){ // the road ahead
  sky('#10284d','#3a3563');rich([['離',C.white],[' 2035 年目標',C.yellow]],350,104,t,.1);rich([['還有一大段路',C.white]],485,108,t,.5);
  [['現在','超過 5 GW',5,'#7fd0f5',.7],['2027 年第一季目標','5.3 GW',5.3,'#7be08f',1.5],['2035 年目標','18.4 GW',18.4,C.yellow,2.3]].forEach(([a,b,v,c,s],i)=>{const q=out(t,s,s+.4),g=io(t,s,s+1.1),y=630+i*205;group(q,()=>{card(60,y,960,185,36);text(a,100,y+66,50,{align:'left',w:700});text(b,980,y+70,64,{align:'right',c});ctx.fillStyle='#24456b';rr(100,y+100,880,50,25);ctx.fill();ctx.save();rr(100,y+100,880,50,25);ctx.clip();ctx.fillStyle=c;rr(100,y+100,880*v/18.4*g,50,25);ctx.fill();ctx.restore()})});
  group(out(t,4,4.5),()=>{card(60,1265,960,300,36,'#ff8a3c');text('卡在哪裡？',540,1345,58,{c:C.deep});text('海況不穩，施工延後',540,1433,50,{c:C.deep,w:800});text('部分新風場融資不順',540,1521,50,{c:C.deep,w:800})});
}
function bell(x,y,s,a,c){ctx.save();ctx.translate(x,y-45*s);ctx.rotate(a);ctx.scale(s,s);ctx.translate(0,45);ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(-46,30);ctx.quadraticCurveTo(-32,16,-32,-10);ctx.bezierCurveTo(-32,-58,32,-58,32,-10);ctx.quadraticCurveTo(32,16,46,30);ctx.fill();disc(0,42,11,c);disc(0,-48,8,c);ctx.restore()}
function s8(t){ // recap, question, sources
  const n=io(t,3.4,4);water(t,1260,1900,'#173f73','#ffb066');ctx.fillStyle='#08304f';ctx.fillRect(0,1290,W,H);glow(540,1180,620,'#ffb347',.6);
  [[200,1300,.24],[880,1300,.27],[540,1330,.4]].forEach(([x,y,z],i)=>{ctx.save();ctx.beginPath();ctx.rect(0,0,W,1262);ctx.clip();ctx.globalAlpha=1-n;at(x,y+150*z*2,z,()=>{towerB();jacket();[0,1,2].forEach(k=>bladeB(t*SPIN*1.2+i+k*TAU/3));nacelle()});ctx.restore()});
  shade(.8,400,650);rich([['四步驟',C.yellow],['，蓋出一支風機',C.white]],350,92,t,.1,3.3);
  group(1-n,()=>['打樁','放下基礎','裝風機','鋪海底電纜'].forEach((s,i)=>{const p=out(t,.5+i*.4,.9+i*.4),y=640+i*205;group(p,()=>{ctx.translate((1-p)*-90,0);card(120,y-60,840,165,44,'#061428e4');disc(215,y+22,46,C.yellow);text(String(i+1),215,y+44,62,{c:C.deep});text(s,310,y+46,70,{align:'left'})})}));
  rich([['喜歡這一集嗎？',C.white]],350,108,t,3.8);rich([['訂閱',C.yellow],['，分享給朋友',C.white]],485,104,t,4);
  const tap=(a)=>1-.08*Math.sin(Math.PI*lin(t,a,a+.3)),btn=(x,at,tp,c,f)=>{const p=out(t,at,at+.45);group(p,()=>{const k=tap(tp)*lerp(.7,1,p);ctx.translate(x,790);ctx.scale(k,k);const r=lin(t,tp+.1,tp+.8);if(r>0&&r<1)group(1-r,()=>{ctx.strokeStyle=c;ctx.lineWidth=8;rr(-220-r*35,-135-r*35,440+r*70,270+r*70,60);ctx.stroke()});ctx.fillStyle=c;rr(-220,-135,440,270,50);ctx.fill();f()})};
  btn(295,4.2,5.3,'#e8402f',()=>{bell(0,-45,1.15,Math.sin(t*16)*.3*Math.max(0,1-Math.abs(t-6)/.8),C.white);text('訂閱',0,92,72)});
  btn(785,4.5,6.3,GREEN,()=>{ctx.lineJoin=ctx.lineCap='round';ctx.strokeStyle=C.deep;ctx.lineWidth=17;ctx.beginPath();ctx.moveTo(-52,-15);ctx.quadraticCurveTo(-40,-66,22,-66);ctx.stroke();poly([[16,-106],[66,-66],[16,-26]],C.deep);text('分享',0,92,72,{c:C.deep})});
  group(out(t,4.9,5.3),()=>{card(60,970,960,150,36,C.yellow);text('你親眼看過離岸風機嗎？',540,1064,66,{c:C.deep})});
  group(out(t,4.7,5.1),()=>{card(60,1160,960,420,32,'#061428e8');text('資料來源',540,1216,34,{w:700});['水下基礎：海龍離岸風電計畫','施工流程：台電離岸二期、標準檢驗局','氣泡幕：公視、商業週刊等報導','517 支、超過 5 GW：能源署（2026/12）','5.3 GW 與進度：環境資訊中心、自由財經','30 層樓為每層約 3 公尺換算','畫面為示意動畫，未依比例'].forEach((s,i)=>text(s,540,1268+i*46,32,{w:500}))});
}
const SCENES=[[s1,6],[s2,7.5],[s3,6.5],[s4,9],[s5,6],[s6,7.5],[s7,7.5],[s8,9.5]],X=.35,TAG='再生能源 EP.7 蓋風機';
window.STARTS=SCENES.reduce((a,s)=>[...a,a.at(-1)+s[1]],[0]);window.DURATION=STARTS.at(-1);
window.renderAt=T=>{ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.clearRect(0,0,W,H);
  let i=STARTS.findIndex((s,k)=>T<STARTS[k+1]);if(i<0)i=SCENES.length-1;const t=T-STARTS[i];
  const draw=(k,tt)=>{ctx.save();SCENES[k][0](tt);ctx.restore()};
  if(i>0&&t<X){draw(i-1,SCENES[i-1][1]+t);const y=(1-io(t,0,X))*H;ctx.save();ctx.beginPath();ctx.rect(0,y,W,H);ctx.clip();draw(i,t);ctx.restore()}else draw(i,t);
  ctx.fillStyle='#061428b0';rr(330,150,420,64,32);ctx.fill();text(TAG,540,194,34,{w:700});
  if(T>DURATION-.4){ctx.fillStyle=`rgba(6,20,40,${lin(T,DURATION-.4,DURATION)})`;ctx.fillRect(0,0,W,H)}};
window.ready=fetchFonts();
async function fetchFonts(){const s=[...SCENES.map(s=>s[0]),TAG].join('');for(const w of[500,600,700,800,900])await document.fonts.load(`${w} 40px ${FONT}`,s);return document.fonts.size}
