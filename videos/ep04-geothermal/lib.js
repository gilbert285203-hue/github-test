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
