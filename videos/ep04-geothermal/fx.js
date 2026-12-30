function glow(x,y,r,c,a=1){ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha*=a;const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,c);g.addColorStop(.35,c+'66');g.addColorStop(1,c+'00');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r);ctx.restore()}
function disc(x,y,r,c){ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill()}
function poly(p,c){ctx.fillStyle=c;ctx.beginPath();p.forEach((q,i)=>i?ctx.lineTo(...q):ctx.moveTo(...q));ctx.closePath();ctx.fill()}
function line(p,c,w){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();p.forEach((q,i)=>i?ctx.lineTo(...q):ctx.moveTo(...q));ctx.stroke()}
function stars(h,t=0){ctx.save();const g=ctx.globalAlpha;for(let i=0;i<140;i++){ctx.globalAlpha=g*(.2+.6*rnd(i+5))*(.75+.25*Math.sin(t*2+i));disc(rnd(i)*W,rnd(i+99)*h,1+rnd(i+31)*2,C.white)}ctx.restore()}
function chip(s,x,y,bg,fg=C.deep,size=42){ctx.font=`800 ${size}px ${FONT}`;const w=ctx.measureText(s).width+size*1.2;ctx.fillStyle=bg;rr(x-w/2,y-size*1.2,w,size*1.72,size*.86);ctx.fill();text(s,x,y,size,{w:800,c:fg})}
function shade(a=.9,y0=420,y1=640){const g=ctx.createLinearGradient(0,y0,0,y1);g.addColorStop(0,`rgba(6,20,40,${a})`);g.addColorStop(1,'rgba(6,20,40,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,y1)}
