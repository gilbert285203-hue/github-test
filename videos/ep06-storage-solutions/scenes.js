function lerpC(a,b,t){const f=(s,i)=>parseInt(s.slice(1+i*2,3+i*2),16);return '#'+[0,1,2].map(i=>Math.round(lerp(f(a,i),f(b,i),clamp(t))).toString(16).padStart(2,'0')).join('')}
function ramp(cs,u){u=clamp(u)*(cs.length-1);const i=Math.min(cs.length-2,Math.floor(u));return lerpC(cs[i],cs[i+1],u-i)}
function steam(x,y,t,a=1){for(let i=0;i<9;i++){const u=(i/9+t*.28)%1;group(a*.5*Math.sin(Math.PI*u),()=>disc(x+Math.sin(u*5+i)*16+u*34,y-u*190,14+u*36,'#eaf3fa'))}}
function pipe(p,c,w=34){ctx.lineJoin='round';ctx.lineCap='round';line(p,'#16222e',w+14);line(p,c,w)}
function flow(p,t,c,a=1){ctx.save();ctx.globalAlpha*=a;ctx.lineJoin='round';ctx.lineCap='round';ctx.setLineDash([26,46]);ctx.lineDashOffset=-t*210;line(p,c,10);ctx.restore()}
function panel(x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);line([[0,0],[0,60]],'#8ea9c0',10);poly([[-95,10],[55,10],[95,-80],[-55,-80]],'#e4ebf1');poly([[-84,3],[50,3],[84,-73],[-50,-73]],'#1f63b0');for(let i=1;i<4;i++)line([[lerp(-84,50,i/4),3],[lerp(-50,84,i/4),-73]],'#7fb3ea',3);line([[-67,-35],[67,-35]],'#7fb3ea',3);ctx.restore()}
function card(x,y,w,h,r=36,c='#061428d0'){ctx.fillStyle=c;rr(x,y,w,h,r);ctx.fill()}
function wave(x0,x1,y,t,a,base,c){ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(x0,base);for(let x=x0;x<=x1;x+=8)ctx.lineTo(x,y+Math.sin(x*.028+t*3)*a);ctx.lineTo(x1,base);ctx.fill()}

function s1(t){ // the grid as a glass that overflows
  sky('#16508a','#f2b56b');glow(850,720,420,'#ffd873',.75);disc(850,720,70,'#fff3c4');waves(1500,t,['#2f7a63','#1f5a4c'],6);
  turbine(160,1010,210,1500,t*SPIN*1.5+.4);[[860,1430,1.15],[960,1500,1.3]].forEach(p=>panel(...p));
  const X0=330,X1=750,T=850,B=1400,f=io(t,.2,2.6),y=lerp(B-70,T+6,f),spill=out(t,2.5,3);
  // incoming power
  ctx.save();ctx.lineCap='round';ctx.setLineDash([30,34]);ctx.lineDashOffset=-t*330;line([[200,800],[330,690],[470,690],[470,y]],'#bfe9ff',16);line([[800,1330],[800,690],[610,690],[610,y]],'#ffd35c',16);ctx.restore();
  ctx.save();rr(X0,T-20,X1-X0,B-T+20,[6,6,46,46]);ctx.fillStyle='#06142870';ctx.fill();ctx.clip();const g=ctx.createLinearGradient(0,T,0,B);g.addColorStop(0,'#ffe27a');g.addColorStop(1,'#ff9f2e');wave(X0,X1,y,t,7,B,g);ctx.restore();
  if(spill>0)for(let i=0;i<46;i++){const u=(rnd(i)+t*.75)%1,s=i%2?1:-1,x=(s>0?X1:X0)+s*(8+u*(40+rnd(i+4)*80)),yy=T-20+u*u*560;group(spill*(1-u*u),()=>{glow(x,yy,26,'#ffc53d',.5);disc(x,yy,9*(1-u*.5),'#ffe08a')})}
  ctx.strokeStyle='#f7f3e8';ctx.lineWidth=9;ctx.beginPath();ctx.moveTo(X0,T-20);ctx.lineTo(X0,B-46);ctx.arcTo(X0,B,X0+46,B,46);ctx.lineTo(X1-46,B);ctx.arcTo(X1,B,X1,B-46,46);ctx.lineTo(X1,T-20);ctx.stroke();
  {const c=lerpC('#f7f3e8','#061428',lin(y,1230,1110));text('電網',540,1160,96,{c});text('用得完的量有限',540,1235,44,{c,w:800})}
  shade(.85,420,660);rich([['綠電',C.yellow],['發太多',C.white]],350,112,t,-.4);rich([['反而會',C.white],['浪費掉',C.orange]],485,112,t,2.5);
}
const ICON={li(x,y,s,t){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='#e4ebf1';rr(-24,-92,48,20,6);ctx.fill();rr(-52,-76,104,160,18);ctx.fill();ctx.fillStyle='#16324f';rr(-40,-64,80,136,10);ctx.fill();for(let i=0;i<4;i++){ctx.fillStyle=(t*1.6%5)>i?'#7be08f':'#2b4f72';rr(-32,42-i*32,64,24,5);ctx.fill()}ctx.restore()},
 flow(x,y,s,t){ctx.save();ctx.translate(x,y);ctx.scale(s,s);[[-62,'#b48cff'],[62,'#5cc8ff']].forEach(([q,c],i)=>{ctx.save();rr(q-44,-70,88,150,20);ctx.fillStyle='#16324f';ctx.fill();ctx.clip();wave(q-44,q+44,-30,t+i,4,90,c);ctx.restore();ctx.strokeStyle='#e4ebf1';ctx.lineWidth=7;rr(q-44,-70,88,150,20);ctx.stroke()});line([[-62,-70],[-62,-96],[62,-96],[62,-70]],'#e4ebf1',7);ctx.restore()},
 h2(x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);const g=ctx.createRadialGradient(-25,-30,8,0,0,90);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#7fd6c2');line([[-50,50],[-62,96]],'#8ea9c0',10);line([[50,50],[62,96]],'#8ea9c0',10);disc(0,0,80,g);ctx.restore();text('H₂',x,y+20*s,58*s,{c:C.deep})}};
function s2(t){ // choose by duration
  sky('#0d2f57','#0a1f3c');rich([['儲能',C.yellow],['不只一種',C.white]],350,112,t,.1);rich([['先看要',C.white],['存多久',C.yellow]],485,112,t,.5);
  const p=io(t,.8,4.2);line([[150,660],[150,1560]],'#2b5580',16);ctx.lineCap='round';line([[150,660],[150,lerp(660,1560,p)]],C.yellow,16);glow(150,lerp(660,1560,p),90,'#ffc53d',.8);
  [['幾小時','鋰鐵電池','li','#7be08f',1],['半天以上','液流、抽蓄水力','flow','#8fb8ff',2.1],['幾週到跨季','氫能','h2','#7fd6c2',3.2]].forEach(([d,n,k,c,at],i)=>{const q=out(t,at,at+.5),y=750+i*330;disc(150,y,24*q,c);group(q,()=>{ctx.translate((1-q)*140,0);card(230,y-140,780,280,40);ICON[k](370,y,1,t);text(d,520,y-10,76,{align:'left',c});text(n,520,y+75,54,{align:'left',w:700})})});
}
function s3(t){ // lithium iron phosphate
  sky('#103a63','#1d5f7c');rich([['存',C.white],['幾小時',C.yellow]],350,108,t,.1);rich([['鋰鐵電池','#7be08f'],['最成熟',C.white]],485,108,t,.5);
  ctx.fillStyle='#153f4f';ctx.fillRect(0,1060,W,H);poly([[110,660],[970,660],[1000,620],[140,620]],'#ffffff');card(110,660,860,400,16,'#dfe8ef');ctx.fillStyle='#b9c9d6';ctx.fillRect(110,1030,860,30);
  const ch=t<4?io(t,.9,3.6):1-io(t,4.3,6.9);glow(540,850,560,'#7be08f',.28*ch);
  for(let i=0;i<5;i++){ctx.fillStyle='#16324f';rr(140+i*163,695,148,310,12);ctx.fill();for(let j=0;j<7;j++){const on=clamp(ch*7-(6-j)-i*.06);ctx.fillStyle=lerpC('#2b4f72','#7be08f',on);rr(154+i*163,709+j*41,120,31,5);ctx.fill()}}
  // ions shuttle between the electrodes
  card(110,1130,860,330,40);ctx.fillStyle='#4f6f8c';rr(150,1170,150,250,16);ctx.fill();ctx.fillStyle='#3c4752';rr(780,1170,150,250,16);ctx.fill();text('正極',225,1308,46);text('負極',855,1308,46);for(let i=0;i<8;i++)line([[540,1175+i*31],[540,1192+i*31]],'#8fb0cc',6);
  const dir=t<4?1:-1;for(let i=0;i<12;i++){let u=(i*5%12/12+rnd(i)*.06+t*.45)%1;const x=dir>0?lerp(325,755,u):lerp(755,325,u),y=1195+(i*67%205);group(Math.sin(Math.PI*u)*(1-.9*Math.max(0,1-Math.abs(t-4)*3)),()=>{disc(x,y,23,'#7be08f');text('Li⁺',x,y+10,25,{c:C.deep})})}
  group(1-lin(t,3.8,4),()=>chip('充電：鋰離子往右跑',540,1555,'#7be08f',C.deep,50));group(lin(t,4,4.2),()=>chip('放電：鋰離子跑回來',540,1555,C.yellow,C.deep,50));
}
function s4(t){ // flow battery
  sky('#141f4d','#2c3f86');rich([['存',C.white],['半天以上',C.yellow]],350,108,t,.1,3.9);rich([['液流電池',C.yellow],['把電存在液體裡',C.white]],485,84,t,.5,3.9);rich([['桶子越大',C.yellow]],350,112,t,4.1);rich([['存得',C.white],['越久',C.yellow]],485,112,t,4.3);
  const k=io(t,4.1,5.3),w=lerp(210,300,k),h=lerp(420,690,k),B=1470;ctx.fillStyle='#101a40';ctx.fillRect(0,B,W,H);
  const L=200,Rr=880,top=B-h;pipe([[L,top+10],[L,690],[450,690],[450,860]],'#7a5fd0',26);pipe([[Rr,top+10],[Rr,690],[630,690],[630,860]],'#3187c4',26);flow([[L,top+10],[L,690],[450,690],[450,860]],t,'#e6dcff');flow([[Rr,top+10],[Rr,690],[630,690],[630,860]],t,'#d8f2ff');
  pipe([[450,1060],[450,1420],[L+w/2-20,1420]],'#7a5fd0',26);pipe([[630,1060],[630,1420],[Rr-w/2+20,1420]],'#3187c4',26);flow([[450,1060],[450,1420],[L+w/2-20,1420]],t,'#e6dcff');flow([[630,1060],[630,1420],[Rr-w/2+20,1420]],t,'#d8f2ff');
  [[L,'#b48cff','#7a5fd0'],[Rr,'#5cc8ff','#2b7fbd']].forEach(([x,a,b],i)=>{ctx.save();rr(x-w/2,top,w,h,34);ctx.fillStyle='#0d1738';ctx.fill();ctx.clip();const g=ctx.createLinearGradient(0,top,0,B);g.addColorStop(0,a);g.addColorStop(1,b);wave(x-w/2,x+w/2,top+50,t+i*2,7,B,g);for(let j=0;j<12;j++)group(.35,()=>disc(x-w/2+rnd(j+i*20)*w,B-((rnd(j+5)*h+t*50)%(h-60)),5+rnd(j)*7,'#fff'));ctx.restore();ctx.strokeStyle='#e4ebf1';ctx.lineWidth=8;rr(x-w/2,top,w,h,34);ctx.stroke();text('電解液',x,B-130,52);});
  glow(540,960,240,'#ffc53d',.5);ctx.fillStyle='#e4ebf1';rr(405,850,270,220,22);ctx.fill();for(let i=0;i<9;i++){ctx.fillStyle=i%2?'#5cc8ff':'#b48cff';ctx.fillRect(427+i*25,875,14,170)}bolt(540,960,1.25,C.yellow);
  group(out(t,1,1.4),()=>chip('在這裡充放電',540,1135,'#061428e8',C.white,42));group(out(t,5.4,5.8),()=>chip('水性電解液，不易燃',540,1590,C.yellow,C.deep,50));
}
function s5(t){ // hydrogen
  sky('#0c3a4a','#14606a');rich([['存',C.white],['幾週到跨季',C.yellow]],350,104,t,.1);rich([['把電變成',C.white],['氫氣','#7fe6d0']],485,108,t,.5);
  const a=out(t,.9,1.4),b=out(t,1.9,2.4),c=out(t,2.9,3.4),d=out(t,4.1,4.6);
  ctx.lineCap='round';pipe([[330,820],[430,820]],'#2f7f86',24);pipe([[650,820],[750,820]],'#2f7f86',24);flow([[300,820],[440,820]],t,'#d9fff6',b);flow([[650,820],[760,820]],t,'#d9fff6',c);
  group(a,()=>{card(70,670,260,300,34,'#e4ebf1');card(95,695,210,190,20,'#16324f');ctx.save();rr(95,695,210,190,20);ctx.clip();wave(95,305,745,t,5,890,'#3aa0e0');for(let i=0;i<14;i++){const u=(rnd(i)+t*.6)%1;disc(120+rnd(i+3)*160,880-u*130,5+rnd(i+6)*6,'#dffcff')}ctx.restore();bolt(200,790,.9);text('電解水',200,945,46,{c:C.deep})});
  group(b,()=>{glow(540,800,210,'#7fe6d0',.5);ICON.h2(540,800,1.35);text('儲存',540,990,46)});
  group(c,()=>{card(750,670,260,300,34,'#e4ebf1');glow(880,790,130,'#ffc53d',.5);ctx.save();ctx.translate(880,785);ctx.rotate(t*4);for(let i=0;i<8;i++){ctx.rotate(TAU/8);poly([[-6,-16],[6,-16],[20,-82],[-12,-82]],'#1f7a80')}disc(0,0,20,C.yellow);ctx.restore();text('再發電',880,945,46,{c:C.deep})});
  group(d,()=>{card(70,1070,940,440,40);text('存 100 度電，能拿回多少？',540,1145,52,{w:800});const g=io(t,4.5,5.8);[['抽蓄水力','約 80 度',80,80,'#8fb8ff'],['氫能','約 25～45 度',25,45,'#7fe6d0']].forEach(([n,v,lo,hi,col],i)=>{const y=1185+i*155;text(n,110,y+50,46,{align:'left',w:700});text(v,970,y+50,50,{align:'right',c:col});ctx.fillStyle='#2b4f72';rr(110,y+72,860,44,22);ctx.fill();ctx.save();rr(110,y+72,860,44,22);ctx.clip();ctx.globalAlpha*=.45;ctx.fillStyle=col;ctx.fillRect(110,y+72,8.6*hi*g,44);ctx.globalAlpha/=.45;ctx.fillRect(110,y+72,8.6*lo*g,44);ctx.restore()})});
}
function s6(t){ // solar plus storage over one day
  const n=io(t,3.2,4.6);sky(lerpC('#2c7cb8','#0b1a3c',n),lerpC('#bfe0ea','#3a2f63',n));if(n>0)group(n,()=>stars(900,t));
  rich([['光電',C.yellow],['＋',C.white],['儲能','#7be08f']],350,116,t,.1);rich([['中午先存起來',C.white]],485,104,t,.5,3.5);rich([['晚上',C.yellow],['再拿出來用',C.white]],485,104,t,3.7);
  const X0=110,X1=970,B=1130,A=430,x=h=>lerp(X0,X1,h/24),cur=lerp(5,24,io(t,.6,5.6)),sol=h=>h<6||h>18?0:Math.pow(Math.sin((h-6)/12*Math.PI),1.3),cap=.5;card(60,620,960,620,44,'#061428c8');
  ctx.save();ctx.beginPath();ctx.rect(X0,600,x(cur)-X0,560);ctx.clip();const area=(f,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(X0,B);for(let h=0;h<=24;h+=.1)ctx.lineTo(x(h),B-A*f(h));ctx.lineTo(X1,B);ctx.fill()};area(sol,'#7be08f');area(h=>Math.min(sol(h),cap),'#ffc53d');
  // the stored slab is released from six to ten
  const g=ctx.createLinearGradient(0,B-A*.5,0,B);g.addColorStop(0,'#a8f5b6');g.addColorStop(1,'#4fbf68');ctx.fillStyle=g;rr(x(18),B-A*cap,x(22)-x(18),A*cap,[14,14,0,0]);ctx.fill();ctx.restore();line([[X0,B],[X1,B]],'#7fa3c4',5);line([[x(cur),660],[x(cur),B]],'#ffffffaa',4);
  [0,6,12,18,24].forEach(h=>text(h+' 時',x(h)+(h===0?20:h===24?-20:0),1190,36,{w:600,c:C.mist}));
  group(lin(cur,14,15.5),()=>text('存起來',x(12),B-A*.66,52,{c:C.deep}));group(lin(cur,14,15.5),()=>text('直接用',x(12),B-90,52,{c:C.deep}));group(lin(cur,21.5,22.5),()=>{text('放電',x(20),B-90,52,{c:C.deep});arrow(x(14.6),B-A*.9,x(18.4),B-A*.62,'#7be08f',20)});
  text('示意圖',970,675,32,{align:'right',w:500,c:C.mist});
  group(out(t,5.3,5.7),()=>{card(60,1290,960,230,44,'#7be08f');text('台南一座光儲案場',540,1365,52,{c:C.deep,w:800});text('每天約可存 9.3 萬度',540,1465,82,{c:C.deep})});
}
function arrow(x0,y0,x1,y1,c,w=18){const a=Math.atan2(y1-y0,x1-x0),L=Math.hypot(x1-x0,y1-y0);ctx.save();ctx.translate(x0,y0);ctx.rotate(a);poly([[0,-w/2],[L-w*1.8,-w/2],[L-w*1.8,-w*1.25],[L,0],[L-w*1.8,w*1.25],[L-w*1.8,w/2],[0,w/2]],c);ctx.restore()}
// 100 windows, so the lit share is literally the percentage
const WIN=(()=>{const b=[[70,850,4,6],[290,690,4,8],[510,770,4,7],[730,930,2,4],[850,730,2,8]];let o=[];b.forEach(([x,y,c,r])=>{for(let j=0;j<r;j++)for(let i=0;i<c;i++)o.push([x+18+i*48,y+28+j*72])});return{b,w:o}})();
function s7(t){ // California evening
  sky('#0b1338','#d8683f');stars(700,t);glow(540,1480,700,'#ff9a4c',.5);const {b,w}=WIN,N=w.length,p=36*io(t,.9,3);
  b.forEach(([x,y,c])=>{ctx.fillStyle='#0c1730';ctx.fillRect(x,y,c*48+20,1400-y)});const rank=w.map((_,i)=>i).sort((i,j)=>rnd(i+50)-rnd(j+50));
  rank.forEach((i,k)=>{const on=k<p/100*N,[x,y]=w[i];if(on)glow(x+15,y+22,46,'#7be08f',.5);ctx.fillStyle=on?'#8ff0a2':'#caa76a55';ctx.fillRect(x,y,32,46)});
  ctx.fillStyle='#0a1228';ctx.fillRect(0,1400,W,H);card(60,1330,960,210,44,'#061428f0');text('電池供電',110,1455,62,{align:'left',w:800});text('約 '+Math.round(p)+'%',970,1475,124,{align:'right',c:'#8ff0a2'});
  shade(.85,430,660);rich([['美國加州的晚上',C.white]],350,104,t,.1);rich([['電池','#8ff0a2'],['撐起超過三分之一',C.white]],485,84,t,.9);sub('2026 年 7 月 9 日晚間的紀錄',575,t,1.6,1e9,48);
}
function s8(t){ // no single winner
  const n=io(t,3.7,4.3);sky('#12386a','#ffab66');glow(540,1150,720,'#ffb347',.6);turbine(170,1060,170,1500,t*SPIN*1.3);turbine(930,1040,180,1500,t*SPIN*1.3+1);poly([[-10,1450],[1090,1430],[1090,1930],[-10,1930]],'#1f4a3c');shade(.8,400,680);
  rich([['沒有萬能的電池',C.white]],350,100,t,.1,3.6);rich([['搭配',C.yellow],['才是解答',C.white]],485,112,t,.5,3.6);
  group(1-n,()=>[['li','每天晚上','鋰鐵電池','#7be08f',1],['flow','整夜到隔天','液流、抽蓄水力','#8fb8ff',1.4],['h2','換季備用','氫能','#7fd6c2',1.8]].forEach(([k,a,b,c,at],i)=>{const p=out(t,at,at+.4),y=735+i*245;group(p,()=>{ctx.translate((1-p)*-90,0);card(90,y-105,900,210,44,'#061428e4');ICON[k](215,y,.78,t);text(a,360,y-8,60,{align:'left',c});text(b,360,y+66,52,{align:'left',w:700})})}));
  rich([['你覺得台灣',C.white]],350,96,t,4.1);rich([['最需要',C.white],['哪一種？',C.yellow]],485,112,t,4.3);
  group(n,()=>{ICON.li(250,860,1.15,t);ICON.flow(540,860,1.15,t);ICON.h2(840,860,1.05)});
  group(out(t,4.5,4.9),()=>{card(60,1130,960,410,32,'#061428e8');text('資料來源',540,1186,34,{w:700});['適用時間：美國桑迪亞國家實驗室（2026）','抽蓄效率：美國西北太平洋國家實驗室','氫能效率：Sierra Club 整理','台南案場：中央社（2024）','加州紀錄：美國太陽能產業協會（2026）','台灣容量：核能研究所（2018）、經濟部能源署（2025）','效率與適用時間為概略值・畫面為示意動畫'].forEach((s,i)=>text(s,540,1236+i*46,32,{w:500}))});
}
function s9(t){ // Taiwan today: what exists, what is being added
  sky('#0d2f57','#14506b');rich([['那',C.white],['台灣',C.yellow],['呢？',C.white]],350,112,t,.1);rich([['新蓋的多是',C.white],['鋰電池','#7be08f']],485,104,t,2.6);
  const a=out(t,.6,1.1),b=out(t,2.5,3);
  group(a,()=>{card(60,610,960,360,44);ctx.save();rr(90,640,290,300,28);ctx.clip();ctx.fillStyle='#8cc6e0';ctx.fillRect(90,640,290,300);poly([[90,760],[170,690],[250,720],[330,850],[380,870],[380,940],[90,940]],'#3f7d5a');poly([[120,735],[215,712],[240,745],[140,760]],'#2f8fd0');line([[225,745],[310,880]],'#e4ebf1',14);ctx.save();ctx.setLineDash([12,16]);ctx.lineDashOffset=-t*60;line([[225,745],[310,880]],'#2f8fd0',7);ctx.restore();wave(280,380,885,t,3,940,'#2f8fd0');ctx.restore();
    text('現有最大',420,710,48,{align:'left',w:700,c:C.mist});text('抽蓄水力',420,800,72,{align:'left',c:'#8fb8ff'});text('約 2.6 GW',420,905,84,{align:'left'})});
  group(b,()=>{card(60,1005,960,515,44);ctx.strokeStyle='#7be08f';ctx.lineWidth=7;rr(60,1005,960,515,44);ctx.stroke();ICON.li(225,1160,1.45,t);
    text('這幾年新增',420,1095,48,{align:'left',w:700,c:C.mist});text('併網型儲能',420,1185,72,{align:'left',c:'#7be08f'});text('約 1.7 GW',420,1290,84,{align:'left'});
    for(let i=0;i<7;i++){const p=out(t,3.1+i*.2,3.4+i*.2);group(p,()=>{const x=100+i*127,y=1345+(1-p)*40;ctx.fillStyle='#e4ebf1';rr(x,y,116,86,8);ctx.fill();for(let j=0;j<4;j++){ctx.fillStyle=(t*2+i)%5>j?'#7be08f':'#16324f';ctx.fillRect(x+10+j*25,y+14,19,56)}})}
    text('2025 年底台電向民間採購的合格容量',540,1488,38,{w:600,c:C.mist})});
}
const SCENES=[[s1,6],[s2,6.5],[s3,7.3],[s4,8],[s5,8],[s6,8.2],[s7,5.5],[s9,7.2],[s8,8.5]],X=.35,TAG='再生能源 EP.6 儲能方案';
window.STARTS=SCENES.reduce((a,s)=>[...a,a.at(-1)+s[1]],[0]);window.DURATION=STARTS.at(-1);
window.renderAt=T=>{ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.clearRect(0,0,W,H);
  let i=STARTS.findIndex((s,k)=>T<STARTS[k+1]);if(i<0)i=SCENES.length-1;const t=T-STARTS[i];
  const draw=(k,tt)=>{ctx.save();SCENES[k][0](tt);ctx.restore()};
  if(i>0&&t<X){draw(i-1,SCENES[i-1][1]+t);const y=(1-io(t,0,X))*H;ctx.save();ctx.beginPath();ctx.rect(0,y,W,H);ctx.clip();draw(i,t);ctx.restore()}else draw(i,t);
  ctx.fillStyle='#061428b0';rr(330,150,420,64,32);ctx.fill();text(TAG,540,194,34,{w:700});
  if(T>DURATION-.4){ctx.fillStyle=`rgba(6,20,40,${lin(T,DURATION-.4,DURATION)})`;ctx.fillRect(0,0,W,H)}};
window.ready=fetchFonts();
async function fetchFonts(){const s=[...SCENES.map(s=>s[0]),TAG].join('');for(const w of[500,600,700,800,900])await document.fonts.load(`${w} 40px ${FONT}`,s);return document.fonts.size}
