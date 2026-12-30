function rotorN(x,y,R,a,n,c=C.white,fe=0){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.fillStyle=c;for(let i=0;i<n;i++){ctx.save();ctx.scale(1-.72*fe,1);blade(R);ctx.restore();ctx.rotate(TAU/n)}disc(0,0,R*.06,c);disc(0,0,R*.024,C.mist);ctx.restore()}
function tower(x,y,R,base){const g=ctx.createLinearGradient(x-R*.05,0,x+R*.05,0);g.addColorStop(0,C.white);g.addColorStop(1,'#8fabc4');poly([[x-R*.024,y],[x+R*.024,y],[x+R*.045,base],[x-R*.045,base]],g)}
function cube(x,y,s,p){const h=s*.5,k=s*.866;ctx.save();ctx.translate(x,y);ctx.scale(p,p);poly([[0,-s],[k,-h],[0,0],[-k,-h]],'#ffe08a');poly([[-k,-h],[0,0],[0,s],[-k,h]],'#ffc53d');poly([[k,-h],[0,0],[0,s],[k,h]],'#d98f1f');ctx.strokeStyle='#fff3c4';ctx.lineWidth=3;ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(-k,-h);ctx.lineTo(0,0);ctx.lineTo(k,-h);ctx.moveTo(0,0);ctx.lineTo(0,s);ctx.stroke();ctx.restore()}
function arrow(x0,y0,x1,y1,c,w=18){const a=Math.atan2(y1-y0,x1-x0),L=Math.hypot(x1-x0,y1-y0);if(L<w*2)return;ctx.save();ctx.translate(x0,y0);ctx.rotate(a);poly([[0,-w/2],[L-w*1.8,-w/2],[L-w*1.8,-w*1.25],[L,0],[L-w*1.8,w*1.25],[L-w*1.8,w/2],[0,w/2]],c);ctx.restore()}

function s1(t){ // the cube law
  sky('#0b2c55','#e58a55');glow(820,1330,620,'#ff9a3c',.5);
  const I=t+Math.max(0,t-1.9)+0; // wind clock runs twice as fast after the jump
  for(let i=0;i<26;i++){const x=-420+((rnd(i)*1700+I*430)%1700);ctx.save();streak(x,620+i*31,170+rnd(i+4)*170,.5,5,3,i);ctx.restore()}
  tower(300,1000,250,1500);rotorN(300,1000,250,I*SPIN*1.1+.3,3);
  waves(1480,I);
  const cx=775,cy=1170,s=112;glow(cx,cy,430,'#ffc53d',.25+.25*out(t,2.3,3));
  // eight unit cubes make a cube with doubled sides
  const k=s*.866,h=s*.5,order=[];for(let z=0;z<2;z++)for(let a=0;a<2;a++)for(let b=0;b<2;b++)order.push([a,b,z]);
  order.sort((p,q)=>(p[0]+p[1]+p[2])-(q[0]+q[1]+q[2]));
  order.forEach(([a,b,z])=>{const first=a===1&&b===1&&z===0,at=2.3+order.findIndex(o=>o[0]===a&&o[1]===b&&o[2]===z)*.13,p=first?out(t,.1,.5):out(t,at,at+.35);if(p>0)cube(cx+(a-b)*k,cy+(a+b-1)*h-z*s,s*.985,p)});
  const two=io(t,1.8,2.2);group(1-two,()=>chip('風速 1 倍',300,1605,'#061428e0',C.white,46));group(two,()=>chip('風速 2 倍',300,1605,C.white,C.deep,46));
  const eight=out(t,3.2,3.5);group(1-eight,()=>chip('發電 1 倍',cx,1605,'#061428e0',C.white,46));group(eight,()=>chip('發電 8 倍',cx,1605,C.yellow,C.deep,52));
  shade(.55,420,640);rich([['風速變 ',C.white],['2 倍',C.yellow]],350,112,t,-.4);
  rich([['發電會變幾倍？',C.white]],490,104,t,.4,2.9);rich([['發電最多變 ',C.white],['8 倍',C.yellow]],490,112,t,3.1);
}
// Potential flow past a Joukowski aerofoil, so speeds above and below are computed, not drawn by eye.
const cx_=(a,b)=>[a,b],mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],div=(a,b)=>{const d=b[0]*b[0]+b[1]*b[1];return[(a[0]*b[0]+a[1]*b[1])/d,(a[1]*b[0]-a[0]*b[1])/d]},add=(a,b)=>[a[0]+b[0],a[1]+b[1]],sb=(a,b)=>[a[0]-b[0],a[1]-b[1]],ex=a=>[Math.cos(a),Math.sin(a)];
const csqrt=a=>{const r=Math.hypot(...a),s=Math.sqrt((r+a[0])/2),i=Math.sqrt(Math.max(0,(r-a[0])/2));return[s,a[1]<0?-i:i]};
const AL=9*Math.PI/180,CC=[-.11,.09],RR=Math.hypot(1-CC[0],CC[1]),BE=Math.asin(CC[1]/RR),GM=4*Math.PI*RR*Math.sin(AL+BE);
const toZ=q=>mul(add(q,div([1,0],q)),ex(-AL));
const toQ=z=>{const w=mul(z,ex(AL)),r=csqrt(sb(mul(w,w),[4,0]));const a=[(w[0]+r[0])/2,(w[1]+r[1])/2],b=[(w[0]-r[0])/2,(w[1]-r[1])/2];return Math.hypot(...a)>Math.hypot(...b)?a:b};
const vel=q=>{const d=sb(q,CC),W=add(sb(ex(-AL),div([RR*RR*Math.cos(AL),RR*RR*Math.sin(AL)],mul(d,d))),div([0,GM/(2*Math.PI)],d)),dz=sb([1,0],div([1,0],mul(q,q))),w=div(W,dz);return{sp:Math.hypot(...w),dq:div([w[0],-w[1]],dz)}};
const DT=.02,STREAM=[];for(let i=0;i<27;i++){let q=toQ([-3.7,-2.35+i*.165]);const p=[];for(let n=0;n<900;n++){const z=toZ(q);if(z[0]>3.7)break;const v=vel(q);p.push([z[0],z[1],v.sp]);const m=vel(add(q,[v.dq[0]*DT/2,v.dq[1]*DT/2]));q=add(q,[m.dq[0]*DT,m.dq[1]*DT])}STREAM.push(p)}
const FOIL=[];for(let i=0;i<=160;i++){const a=i/160*TAU-BE;FOIL.push(toZ(add(CC,[RR*Math.cos(a),RR*Math.sin(a)])))}
function s2(t){ // lift
  sky('#0a2344','#134b78');const S=175,cy=1050,X=p=>[540+p[0]*S,cy-p[1]*S];
  const pr=out(t,3,3.8);glow(470,cy-150,330,'#3fb8ff',pr*.65);glow(520,cy+190,300,'#ff8a3c',pr*.5);
  STREAM.forEach((p,i)=>{ctx.save();ctx.globalAlpha=.16;ctx.strokeStyle=C.mist;ctx.lineWidth=3;ctx.beginPath();p.forEach((q,j)=>{const a=X(q);j?ctx.lineTo(...a):ctx.moveTo(...a)});ctx.stroke();ctx.restore();
    for(let k=0;k<5;k++){const pos=((t*85+k*74+rnd(i)*74)%370);for(let j=0;j<9;j++){const a=p[Math.floor(pos-j*1.7)],b=p[Math.floor(pos-j*1.7)+2];if(!a||!b)continue;const f=clamp((a[2]-.75)/.75);ctx.save();ctx.globalAlpha=(1-j/9)*.95;ctx.lineCap='round';line([X(a),X(b)],lerpC('#ff9a5c','#7fe3ff',f),6);ctx.restore()}}});
  const F=FOIL.map(X);let g=ctx.createLinearGradient(0,cy-90,0,cy+80);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#a9bfd2');poly(F,g);ctx.strokeStyle='#5d7f9e';ctx.lineWidth=5;ctx.stroke();
  group(out(t,.5,1)*(1-out(t,4.6,4.9)),()=>text('葉片剖面',400,cy-32,40,{w:800,c:'#2b4a68'}));
  group(out(t,2.9,3.3),()=>chip('這側風快，壓力低',745,cy-300,'#7fe3ff',C.deep,44));group(out(t,3.3,3.7),()=>chip('這側風慢，壓力高',745,cy+330,'#ff9a5c',C.deep,44));
  const l=out(t,4.9,5.6);if(l>0){glow(430,cy-150,200,'#ffc53d',.6*l);arrow(430,cy-55,430,lerp(cy-60,cy-430,l),C.yellow,38);group(l,()=>chip('升力',250,cy-395,C.yellow,C.deep,56))}
  rich([['葉片不是被風',C.white],['推著轉',C.orange]],350,96,t,.15,4.6);sub('祕密在葉片的形狀',455,t,1,2.8,54);sub('兩側壓力不一樣',455,t,2.9,4.6,54);
  rich([['是被',C.white],['升力',C.yellow],['拉著轉',C.white]],370,116,t,4.8);
}
function lerpC(a,b,t){const f=(s,i)=>parseInt(s.slice(1+i*2,3+i*2),16);return '#'+[0,1,2].map(i=>Math.round(lerp(f(a,i),f(b,i),clamp(t))).toString(16).padStart(2,'0')).join('')}
function s3(t){ // why three
  sky('#0d2f57','#1f6a96');rich([['為什麼是 ',C.white],['3 片',C.yellow],['葉片？',C.white]],370,102,t,.1);
  const row=(y,n,at,h,a,b,sp,win)=>{const p=out(t,at,at+.5),w=win*out(t,3.4,3.9);group(p*(1-(1-win)*.45*out(t,3.4,3.9)),()=>{ctx.translate((1-p)*160,0);ctx.fillStyle='#061428a8';rr(70,y-165,940,330,40);ctx.fill();if(w>0){ctx.save();ctx.globalAlpha*=w;ctx.strokeStyle=C.yellow;ctx.lineWidth=8;rr(70,y-165,940,330,40);ctx.stroke();glow(250,y,230,'#ffc53d',.4);ctx.restore()}
    rotorN(250,y,140,t*sp+n,n,win?C.white:'#c5d6e4');text(h,450,y-38,76,{align:'left',c:win?C.yellow:C.white});text(a,450,y+38,48,{align:'left',w:700});text(b,450,y+102,48,{align:'left',w:700,c:C.mist})})};
  row(700,2,.6,'2 片','比較省材料','要轉得更快',2.1,0);row(1070,3,1.3,'3 片','受力平衡、運轉穩','效率與成本兼顧',1.3,1);row(1440,5,2,'更多片','更重、更貴','多賺的電有限',.8,0);
}
function s4(t){ // Betz limit
  sky('#0a2344','#0f3e66');const cy=960,xr=500,r=x=>{const u=1/(1+Math.exp(-(x-xr)/75));return lerp(205,335,u)};
  const top=[],bot=[];for(let x=-10;x<=1090;x+=20){top.push([x,cy-r(x)]);bot.unshift([x,cy+r(x)])}let g=ctx.createLinearGradient(0,0,W,0);g.addColorStop(0,'#5cc8ff55');g.addColorStop(.46,'#5cc8ff40');g.addColorStop(1,'#5cc8ff12');poly([...top,...bot],g);line(top,'#8fdcff88',4);line(bot,'#8fdcff88',4);
  // particles: slow to one third of the incoming speed behind an ideal rotor
  const xs=[0],V=x=>lerp(1,1/3,1/(1+Math.exp(-(x-xr)/75)));for(let x=-200,T=0;x<1300;x+=5){T+=5/(V(x)*430);xs.push(T)}const total=xs.at(-1),at=T=>{let a=0,b=xs.length-1;while(b-a>1){const m=(a+b)>>1;xs[m]<T?a=m:b=m}return-200+a*5+(T-xs[a])/(xs[b]-xs[a])*5};
  for(let i=0;i<120;i++){const x=at((rnd(i)*total+t)%total),o=rnd(i+200)*2-1,y=cy+o*r(x)*.93,L=70*V(x);ctx.save();ctx.globalAlpha=.9;ctx.lineCap='round';line([[x-L,y],[x,y]],lerpC('#7fa9c8','#d9f4ff',(V(x)-.33)/.67),6);ctx.restore()}
  // rotor seen side-on
  const sq=Math.abs(Math.cos(t*2.2));ctx.fillStyle='#8fabc4';ctx.fillRect(xr+22,cy,26,560);ctx.fillStyle=C.white;rr(xr-6,cy-24,110,48,20);ctx.fill();[0,TAU/3,2*TAU/3].forEach(a=>{const y=Math.cos(t*2.2+a)*262;poly([[xr-14,cy],[xr+10,cy],[xr+2,cy+y],[xr-6,cy+y]],C.white)});disc(xr-6,cy,22,C.white);
  group(out(t,.6,1),()=>{chip('風進來：快',185,cy+300,'#061428d0',C.white,42);chip('離開：變慢',880,cy+400,'#061428d0',C.white,42)});
  const v=59.3*io(t,2.3,3.6);group(out(t,.2,.5),()=>{ctx.fillStyle='#0a1d38';rr(90,1385,900,190,44);ctx.fill();ctx.save();rr(130,1480,820,54,27);ctx.fillStyle='#2a5580';ctx.fill();ctx.clip();ctx.fillStyle=C.yellow;ctx.fillRect(130,1480,820*v/100,54);ctx.restore();text('理論上限',130,1450,44,{align:'left',w:700});text(v.toFixed(1)+'%',950,1456,68,{align:'right',c:C.yellow})});
  rich([['風的能量',C.white]],345,100,t,.1);rich([['不能全部拿走',C.yellow]],480,108,t,.4);sub('全拿走，風就停住，後面的風也進不來',575,t,3.7,1e9,46);
}
function s5(t){ // typhoon
  const st=io(t,.2,2.2);sky(lerpC('#2f6d9c','#101c2b',st),lerpC('#a9cfe0','#3b5266',st));
  const v=lerp(10,48,io(t,.8,6)),off=3.35,fe=io(t,off,off+1.1);
  for(let i=0;i<16;i++){const x=-300+((rnd(i)*1700+t*(150+v*7))%1700),y=560+rnd(i+20)*240;group(st*.55,()=>{const g=ctx.createRadialGradient(x,y,0,x,y,230);g.addColorStop(0,'#0b1420');g.addColorStop(1,'#0b142000');ctx.fillStyle=g;ctx.fillRect(x-230,y-230,460,460)})}
  const fl=(a)=>t>a&&t<a+.3?(1-(t-a)/.3):0,F=Math.max(fl(2.6),fl(2.78)*.7,fl(6.2));if(F>0){ctx.fillStyle=`rgba(210,230,255,${F*.4})`;ctx.fillRect(0,0,W,H)}
  const sway=Math.sin(t*2.4)*6*st;tower(540+sway*.4,960,330,1420);const td=Math.min(t,off),dec=clamp((t-off)/1.3);const ang=.2+td*SPIN*1.9+(dec-dec*dec/2)*1.3*SPIN*1.9;rotorN(540+sway,960,330,ang,3,C.white,fe);
  ctx.save();ctx.lineCap='round';for(let i=0;i<150;i++){const sp=900+v*22,x=-300+((rnd(i)*1700+t*sp*.75)%1700),y=520+((rnd(i+70)*1000+t*sp*.55)%1000);ctx.globalAlpha=st*.4;line([[x,y],[x+46,y+34]],'#cfe6f7',3)}ctx.restore();
  waves(1330,t*(1+st),['#1d4561','#12304a'],12+30*st);
  // wind speed bar
  const B=u=>110+u/60*860;ctx.fillStyle='#061428e0';rr(60,1395,960,205,44);ctx.fill();ctx.save();rr(110,1500,860,40,20);ctx.fillStyle='#2a4a66';ctx.fill();ctx.clip();ctx.fillStyle=lerpC('#5cc8ff','#ff5a3c',clamp((v-15)/14));ctx.fillRect(110,1500,B(v)-110,40);ctx.restore();
  ctx.fillStyle=C.yellow;ctx.fillRect(B(25)-3,1488,6,64);text('25 停機',B(25),1588,36,{w:800,c:C.yellow});ctx.fillStyle=C.white;ctx.fillRect(B(57)-3,1488,6,64);text('57 耐風標準',B(57)-55,1588,36,{w:800});
  text(`風速 ${Math.round(v)} 公尺／秒`,110,1466,52,{align:'left',w:800});
  ctx.fillStyle='rgba(6,20,40,.35)';ctx.fillRect(0,0,W,0);shade(.8,430,650);
  rich([['颱風來了',C.orange],['怎麼辦？',C.white]],370,108,t,.1,3.1);
  rich([['超過每秒 ',C.white],['25 公尺',C.yellow]],345,100,t,3.3,6.1);rich([['葉片轉側面，',C.white],['停機',C.yellow]],475,104,t,3.8,6.1);
  rich([['台灣標準：要耐得住',C.white]],345,88,t,6.3);rich([['每秒 57 公尺',C.yellow]],480,116,t,6.6);
}
function s6(t){ // recap and teaser
  sky('#12386a','#ffab66');const n=io(t,3,3.6);glow(540,1150,760,'#ffb347',.7);disc(540,1150,120,'#fff1c2');
  [[150,1060,130,.2],[930,1040,140,1.1],[540,960,240,.6]].forEach(([x,y,R,o])=>{tower(x,y,R,1420);rotorN(x,y,R,t*SPIN*1.3+o,3)});waves(1390,t);shade(.75,380,680);
  rich([['小小的',C.white],['風',C.yellow],['，大大的學問',C.white]],370,96,t,.1,2.9);
  group(1-n,()=>[['風速 2 倍，發電最多 8 倍',.5],['靠升力轉動，不是被推著轉',.9],['颱風天會自動停機',1.3]].forEach(([s,a],i)=>{const p=out(t,a,a+.4);group(p,()=>{ctx.translate((1-p)*-80,0);ctx.fillStyle='#061428d8';rr(120,1175+i*118,840,96,48);ctx.fill();disc(178,1223+i*118,24,C.yellow);text(String(i+1),178,1237+i*118,38,{c:C.deep});text(s,225,1240+i*118,48,{align:'left',w:700})})}));
  rich([['還想看',C.white],['哪種能源？',C.yellow]],350,104,t,3.2);rich([['留言告訴我',C.white]],485,104,t,3.5);
  group(out(t,3.6,4),()=>{ctx.fillStyle='#061428d8';rr(70,1235,940,275,32);ctx.fill();text('資料來源',540,1290,34,{w:700});['風速立方關係：賓州州立大學、倫敦瑪麗王后大學','理論上限 59.3%：伊利諾大學課程講義','停機與耐風標準：經濟部、標準檢驗局','8 倍為達額定功率前的理論值・畫面為示意動畫'].forEach((s,i)=>text(s,540,1340+i*46,32,{w:500}))});
}
const SCENES=[[s1,6.2],[s2,8],[s3,6.5],[s4,7.3],[s5,9.5],[s6,7.5]],X=.35,TAG='再生能源 EP.5 風力的祕密';
window.STARTS=SCENES.reduce((a,s)=>[...a,a.at(-1)+s[1]],[0]);window.DURATION=STARTS.at(-1);
window.renderAt=T=>{ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.clearRect(0,0,W,H);
  let i=STARTS.findIndex((s,k)=>T<STARTS[k+1]);if(i<0)i=SCENES.length-1;const t=T-STARTS[i];
  const draw=(k,tt)=>{ctx.save();SCENES[k][0](tt);ctx.restore()};
  if(i>0&&t<X){draw(i-1,SCENES[i-1][1]+t);const y=(1-io(t,0,X))*H;ctx.save();ctx.beginPath();ctx.rect(0,y,W,H);ctx.clip();draw(i,t);ctx.restore()}else draw(i,t);
  ctx.fillStyle='#061428b0';rr(330,150,420,64,32);ctx.fill();text(TAG,540,194,34,{w:700});
  if(T>DURATION-.4){ctx.fillStyle=`rgba(6,20,40,${lin(T,DURATION-.4,DURATION)})`;ctx.fillRect(0,0,W,H)}};
window.ready=fetchFonts();
async function fetchFonts(){const s=[...SCENES.map(s=>s[0]),TAG].join('');for(const w of[500,600,700,800,900])await document.fonts.load(`${w} 40px ${FONT}`,s);return document.fonts.size}
