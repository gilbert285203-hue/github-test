function glow(x,y,r,c,a=1){ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha*=a;const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,c);g.addColorStop(.35,c+'66');g.addColorStop(1,c+'00');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r);ctx.restore()}
function disc(x,y,r,c){ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill()}
function poly(p,c){ctx.fillStyle=c;ctx.beginPath();p.forEach((q,i)=>i?ctx.lineTo(...q):ctx.moveTo(...q));ctx.closePath();ctx.fill()}
function line(p,c,w){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();p.forEach((q,i)=>i?ctx.lineTo(...q):ctx.moveTo(...q));ctx.stroke()}
function stars(h,t=0){ctx.save();const g=ctx.globalAlpha;for(let i=0;i<140;i++){ctx.globalAlpha=g*(.2+.6*rnd(i+5))*(.75+.25*Math.sin(t*2+i));disc(rnd(i)*W,rnd(i+99)*h,1+rnd(i+31)*2,C.white)}ctx.restore()}
function chip(s,x,y,bg,fg=C.deep,size=42){ctx.font=`800 ${size}px ${FONT}`;const w=ctx.measureText(s).width+size*1.2;ctx.fillStyle=bg;rr(x-w/2,y-size*1.2,w,size*1.72,size*.86);ctx.fill();text(s,x,y,size,{w:800,c:fg})}
function shade(a=.9,y0=420,y1=640){const g=ctx.createLinearGradient(0,y0,0,y1);g.addColorStop(0,`rgba(6,20,40,${a})`);g.addColorStop(1,'rgba(6,20,40,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,y1)}

function s1(t){ // Earth from space
  ctx.fillStyle='#030a18';ctx.fillRect(0,0,W,H);glow(200,1500,900,'#12305c',.6);stars(H,t);
  const cx=560,cy=1130,R=lerp(300,335,io(t,0,5)),sx=40,sy=700;
  glow(sx,sy,900,'#ff9a3c',.55);glow(sx,sy,420,'#ffd35c',.9);disc(sx,sy,150+3*Math.sin(t*3),'#fff1c2');
  const dx=cx-sx,dy=cy-sy,D=Math.hypot(dx,dy),ux=dx/D,uy=dy/D;
  ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<46;i++){const o=(rnd(i)-.5)*2*R*.95,p=(rnd(i+40)+t*.55)%1,e=D-Math.sqrt(Math.max(0,R*R-o*o)),s=170+p*(e-170),l=Math.min(70,e-s);if(l<0)continue;
    const k=Math.min(1,.35+s/D);ctx.globalAlpha=.75*Math.sin(Math.PI*Math.min(1,p+.1));line([[sx+ux*s-uy*o*k,sy+uy*s+ux*o*k],[sx+ux*(s+l)-uy*o*k,sy+uy*(s+l)+ux*o*k]],'#ffd97a',4)}ctx.restore();
  glow(cx,cy,R*1.32,'#3f8fe0',.55);
  const pr=d3.geoOrthographic().scale(R).translate([cx,cy]).rotate([lerp(-88,-117,io(t,0,5)),-20]).precision(.4),path=d3.geoPath(pr,ctx);
  let g=ctx.createRadialGradient(cx-R*.5,cy-R*.4,R*.1,cx,cy,R);g.addColorStop(0,'#3a92d6');g.addColorStop(1,'#0c3c74');disc(cx,cy,R,g);
  ctx.save();ctx.beginPath();ctx.arc(cx,cy,R,0,TAU);ctx.clip();ctx.beginPath();path(LAND);ctx.fillStyle='#4fa583';ctx.fill();ctx.strokeStyle='#8fd0b0';ctx.lineWidth=1.5;ctx.stroke();ctx.beginPath();path(TW);ctx.fillStyle=C.yellow;ctx.fill();
  for(let i=0;i<9;i++){const a=rnd(i)*TAU,q=pr([rnd(i)*160+40+t*3,rnd(i+8)*90-40]);if(q){ctx.globalAlpha=.22;for(let k=0;k<4;k++){ctx.fillStyle=C.white;ctx.beginPath();ctx.ellipse(q[0]+k*26-40,q[1]+Math.sin(k+i)*8,38,10,-.2,0,TAU);ctx.fill()}}}ctx.globalAlpha=1;
  g=ctx.createRadialGradient(cx-ux*R*.75,cy-uy*R*.75,R*.5,cx-ux*R*.75,cy-uy*R*.75,R*1.85);g.addColorStop(0,'rgba(255,226,150,.18)');g.addColorStop(.45,'rgba(2,8,20,0)');g.addColorStop(.85,'rgba(2,8,20,.82)');ctx.fillStyle=g;ctx.fillRect(cx-R,cy-R,2*R,2*R);ctx.restore();
  ctx.save();ctx.globalAlpha=.6;ctx.strokeStyle='#9fd2ff';ctx.lineWidth=4;ctx.beginPath();const la=Math.atan2(-uy,-ux);ctx.arc(cx,cy,R+2,la-1.25,la+1.25);ctx.stroke();ctx.restore();
  group(out(t,.3,.8),()=>{const x=880,y=1470,p=io(t,.4,2);disc(x,y,96,'#061428');ctx.lineWidth=16;ctx.strokeStyle='#2a5580';ctx.beginPath();ctx.arc(x,y,80,0,TAU);ctx.stroke();ctx.strokeStyle=C.yellow;ctx.lineCap='round';ctx.beginPath();ctx.arc(x,y,80,-TAU/4,-TAU/4+Math.max(.01,p*TAU));ctx.stroke();text('1 小時多',x,y+13,34,{w:800})});
  shade(.8,300,640);rich([['太陽照地球',C.white],['一個多小時',C.yellow]],350,96,t,-.4);rich([['約夠全人類用',C.white],['一年',C.yellow]],485,104,t,1.95);
}
function s2(t){ // flight over a solar farm
  sky('#1a4f86','#ffb867');const hz=860,cam=t*3.2,f=900,ch=2.5;glow(650,790,800,'#ff9a3c',.7);glow(650,790,300,'#ffe08a',.9);disc(650,790,82,'#fff4d0');
  const ridge=(o,h,c,s)=>{const p=[[-10,hz+4]];for(let x=-10;x<=1090;x+=30)p.push([x,hz-h*(.45+.55*Math.abs(Math.sin(x*.0043*s+o)+.5*Math.sin(x*.011*s+o*2))/1.5)]);p.push([1090,hz+4]);poly(p,c)};
  ridge(1+t*.01,150,'#b8845e',1);ridge(3+t*.02,90,'#6d6a6a',1.4);
  let g=ctx.createLinearGradient(0,hz,0,H);g.addColorStop(0,'#c98f5c');g.addColorStop(.12,'#4d6b52');g.addColorStop(1,'#16362f');ctx.fillStyle=g;ctx.fillRect(0,hz,W,H-hz);
  const P=(X,Y,Z)=>[540+X*f/Z,hz+(ch-Y)*f/Z],S=2.9;
  for(let k=22;k>=0;k--){const z=1.7+k*S-(cam%S);if(z<1.35)continue;const id=k+Math.floor(cam/S),fade=clamp((52-z)/18);
    for(let c=-9;c<9;c++){const x=c*2.3+.12;if(Math.abs((x+1)*f/z)>950)continue;const a=P(x,.35,z),b=P(x+2.1,.35,z),d=P(x+2.1,1.15,z+1.35),e=P(x,1.15,z+1.35),mx=(a[0]+d[0])/2,ref=Math.exp(-Math.pow((mx-650)/170,2))*clamp(1.25-z/40);
      group(fade,()=>{if(z<16){line([P(x+1,0,z+.7),P(x+1,.75,z+.7)],'#a9b8c4',36/z)}poly([a,b,d,e],'#163f73');const G=ctx.createLinearGradient(0,d[1],0,a[1]);G.addColorStop(0,'#6fa9dd');G.addColorStop(1,'#174a86');poly([a,b,d,e],G);
        if(z<24){ctx.save();ctx.globalAlpha*=clamp((24-z)/8)*.75;const L=(p,q,u)=>[lerp(p[0],q[0],u),lerp(p[1],q[1],u)];for(let i=1;i<6;i++)line([L(a,b,i/6),L(e,d,i/6)],'#cfe3f5',Math.max(1,6/z));for(let i=1;i<4;i++)line([L(a,e,i/4),L(b,d,i/4)],'#cfe3f5',Math.max(1,6/z));ctx.restore()}
        if(ref>.03){ctx.save();ctx.globalAlpha*=ref*.75;poly([a,b,d,e],'#ffe2a0');ctx.restore()}ctx.strokeStyle='#e6eef5';ctx.lineWidth=Math.max(1,11/z);ctx.beginPath();[a,b,d,e].forEach((q,i)=>i?ctx.lineTo(...q):ctx.moveTo(...q));ctx.closePath();ctx.stroke()})}}
  g=ctx.createLinearGradient(0,hz-50,0,hz+130);g.addColorStop(0,'rgba(255,196,120,0)');g.addColorStop(.4,'rgba(255,196,120,.55)');g.addColorStop(1,'rgba(255,196,120,0)');ctx.fillStyle=g;ctx.fillRect(0,hz-50,W,180);
  shade(.75,280,640);rich([['陽光',C.yellow],['怎麼',C.white]],350,108,t,.15);rich([['變成電',C.yellow],['？',C.white]],490,116,t,.45);
}
// inside a silicon cell. All particles are functions of t.
const X0=90,X1=800,YT=800,YJ=1010,YB=1330,WX=930;
function ball(x,y,r,c,s,fg){glow(x,y,r*2.4,c,.5);disc(x,y,r,c);disc(x-r*.3,y-r*.35,r*.22,'#ffffffaa');ctx.fillStyle=fg;ctx.fillRect(x-r*.5,y-r*.12,r,r*.24);if(s==='+')ctx.fillRect(x-r*.12,y-r*.5,r*.24,r)}
function s3(t){
  sky('#0a2344','#0b1a30');glow(400,560,620,'#ffb43c',.35);
  const zi=lerp(1.12,1,out(t,0,1));ctx.save();ctx.translate(540,1080);ctx.scale(zi,zi);ctx.translate(-540,-1080);
  // slab with depth
  const d=70;poly([[X0,YT],[X0+d,YT-54],[X1+d,YT-54],[X1,YT]],'#9cc9ea');poly([[X1,YT],[X1+d,YT-54],[X1+d,YB-10],[X1,YB+44]],'#0f2b4a');
  let g=ctx.createLinearGradient(0,YT,0,YJ);g.addColorStop(0,'#3b8fd6');g.addColorStop(1,'#1f5d9c');ctx.fillStyle=g;ctx.fillRect(X0,YT,X1-X0,YJ-YT);g=ctx.createLinearGradient(0,YJ,0,YB);g.addColorStop(0,'#8a4a34');g.addColorStop(1,'#b5613a');ctx.fillStyle=g;ctx.fillRect(X0,YJ,X1-X0,YB-YJ);
  ctx.fillStyle='#c5d0da';ctx.fillRect(X0,YB,X1-X0,44);for(let i=0;i<6;i++){ctx.fillStyle='#e4ebf1';ctx.fillRect(X0+40+i*125,YT-20,26,22);poly([[X0+40+i*125,YT-20],[X0+40+i*125+d,YT-72],[X0+66+i*125+d,YT-72],[X0+66+i*125,YT-20]],'#f7fafc')}
  ctx.save();ctx.globalAlpha=.2;for(let r=0;r<9;r++)for(let c=0;c<12;c++){const x=X0+32+c*59,y=YT+30+r*59;if(y>YB-10)continue;if(c<11)line([[x,y],[x+59,y]],C.white,3);if(y+59<YB)line([[x,y],[x,y+59]],C.white,3);disc(x,y,11,C.white)}ctx.restore();
  const fld=out(t,6.4,7);group(fld,()=>{ctx.save();ctx.globalAlpha*=.35+.15*Math.sin(t*6);ctx.fillStyle='#ffffff';ctx.fillRect(X0,YJ-16,X1-X0,32);ctx.restore();for(let i=0;i<6;i++){const x=X0+75+i*112,y=YJ-lin((t*.9+i*.13)%1,0,1)*34+17;ctx.save();ctx.globalAlpha*=.9;poly([[x-20,y+13],[x,y-15],[x+20,y+13]],C.white);ctx.restore()}});
  chip('N 型矽',X0+105,YT+68,'#0a2344cc',C.white,36);chip('P 型矽',X0+105,YB-26,'#0a2344cc',C.white,36);
  // photons and the charges they free
  const cur=out(t,10.2,10.8);
  for(let i=0;i<70;i++){const l=.1+i*.2,x=X0+190+rnd(i+3)*490,yh=YT+60+rnd(i+17)*(YB-YT-150),h=l+.75,x0=x-120;if(t<l)continue;
    if(t<h){const u=(t-l)/.75,px=lerp(x0,x,u),py=lerp(560,yh,u);ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';for(let k=0;k<14;k++){const v=k*11,a=1-k/14,ax=px-v*.26+Math.sin(v*.16)*9,ay=py-v;ctx.globalAlpha=a*.8*Math.min(1,u*4);disc(ax,ay,7*a+2,'#ffd35c')}ctx.restore();glow(px,py,52,'#ffc53d',.9);disc(px,py,13,'#fff3c4');continue}
    const age=t-h;if(age<.35)glow(x,yh,70+age*190,'#ffe9a8',1-age/.35);
    if(h<3)continue;const st=Math.max(h+.15,6.6),m=io(t,st,st+1.1),jx=Math.sin(t*5+i)*13*(1-m*.6),jy=Math.cos(t*6+i*2)*13*(1-m*.6),pop=out(age,0,.3);
    const gone=t>10?lin(t,Math.max(10.2,st+1.1),Math.max(10.2,st+1.1)+.9):0;if(gone>=1)continue;
    const ey=lerp(yh-26,YT+62+rnd(i+60)*100,m),ex=lerp(x+26,X1-12,gone*gone);
    group((1-gone*.3)*pop,()=>ball(ex+jx,ey+jy,17,'#63dcff','-',C.deep));group((1-gone)*pop,()=>ball(x-24-jx*.6,lerp(yh+18,YJ+110+rnd(i+80)*170,m)+jy*.5,15,'#ff9a5c','+',C.deep))}
  // outside circuit: electrons run from the N side through the lamp to the P side
  group(out(t,9.8,10.3),()=>{ctx.lineJoin='round';const w=[[X1-20,YT-12],[WX,YT-12],[WX,YB+22],[X1-10,YB+22]];line(w,'#e4ebf1',12);const LL=w.slice(1).map((q,i)=>Math.hypot(q[0]-w[i][0],q[1]-w[i][1])),T=LL.reduce((a,b)=>a+b);
    for(let k=0;k<11;k++){let s=((k/11+t*.32)%1)*T,i=0;while(s>LL[i]){s-=LL[i];i++}const u=s/LL[i];group(cur,()=>ball(lerp(w[i][0],w[i+1][0],u),lerp(w[i][1],w[i+1][1],u),14,'#63dcff','-',C.deep))}
    const on=out(t,10.7,11.3),by=1065;glow(WX,by,330,'#ffc53d',on*(.75+.1*Math.sin(t*11)));disc(WX,by,72,lerpC('#38526d','#ffe08a',on));ctx.fillStyle='#8ea9c0';rr(WX-32,by+62,64,52,10);ctx.fill();line([[WX-26,by+24],[WX-14,by-16],[WX,by+14],[WX+14,by-16],[WX+26,by+24]],on>.5?C.orange:'#6d8798',6)});
  ctx.restore();
  group(out(t,3.6,4),()=>{ball(230,1487,20,'#63dcff','-',C.deep);text('電子',265,1502,44,{align:'left',w:700});ball(465,1487,20,'#ff9a5c','+',C.deep);text('電洞',500,1502,44,{align:'left',w:700})});
  group(1-lin(t,2.7,3),()=>{group(out(t,.6,1),()=>{glow(230,1487,45,'#ffc53d',.9);disc(230,1487,13,'#fff3c4');text('光子',265,1502,44,{align:'left',w:700})})});
  rich([['陽光裡有無數',C.white],['光子',C.yellow]],380,100,t,.1,2.9);
  rich([['光子打進矽晶片',C.white]],335,96,t,3,6.4);rich([['撞出',C.white],['電子',C.yellow]],465,108,t,3.5,6.4);
  rich([['內部電場把電子',C.white]],335,96,t,6.5,9.9);rich([['推往同一邊',C.yellow]],465,104,t,6.9,9.9);
  rich([['接上電線',C.white]],335,100,t,10);rich([['電子流動，',C.white],['就有電',C.yellow]],465,100,t,10.7);
}
function lerpC(a,b,t){const f=(s,i)=>parseInt(s.slice(1+i*2,3+i*2),16);return '#'+[0,1,2].map(i=>Math.round(lerp(f(a,i),f(b,i),clamp(t))).toString(16).padStart(2,'0')).join('')}
function s4(t){ // efficiency
  sky('#0d2f57','#0a1f3c');rich([['每 ',C.white],['100',C.yellow],[' 份陽光',C.white]],345,104,t,.1);rich([['約 ',C.white],['20 多份',C.yellow],['變成電',C.white]],480,104,t,2.2);
  for(let i=0;i<100;i++){const c=i%10,r=Math.floor(i/10),x=540+(c-4.5)*88,y=640+r*84,p=out(t,.2+(c+r)*.05,.6+(c+r)*.05),k=i>=78,q=out(t,2.3+(i-78)*.05,2.6+(i-78)*.05),dim=out(t,2.2,2.8);
    group(p*(k?1:1-.62*dim),()=>{ctx.save();ctx.translate(x,y);ctx.scale(p,p);if(k&&q>0){glow(0,0,60,'#ffc53d',.55*q);disc(0,0,34,C.yellow);bolt(0,0,.48,C.deep)}else{ctx.fillStyle='#e8a33a';for(let j=0;j<8;j++){ctx.rotate(TAU/8);rr(-3,-33,6,11,3);ctx.fill()}disc(0,0,18,'#e8a33a')}ctx.restore()})}
  sub('其餘多半變成熱，或被反射',1530,t,3.4,1e9,46);
}
function rooftop(x,y,w,h,c,p,i){ // simple oblique building with panels on the roof
  const d=w*.34;poly([[x,y],[x+w,y],[x+w,y-h],[x,y-h]],c[0]);poly([[x+w,y],[x+w+d,y-d*.6],[x+w+d,y-h-d*.6],[x+w,y-h]],c[1]);poly([[x,y-h],[x+w,y-h],[x+w+d,y-h-d*.6],[x+d,y-h-d*.6]],c[2]);
  for(let a=0;a<3;a++)for(let b=0;b<Math.floor((h-20)/52);b++){ctx.fillStyle=rnd(i*31+a*5+b)>.4?'#ffd98a':'#35597c';ctx.fillRect(x+w*(.14+a*.27),y-h+24+b*52,w*.17,26)}
  if(p>0)for(let a=0;a<3;a++)group(p,()=>{const u=.07+a*.3,o=(1-p)*-60,Q=(s,v)=>[x+s*w+v*d,y-h-v*d*.6-10+o];poly([Q(u,.14),Q(u+.25,.14),Q(u+.25,.84),Q(u,.84)],'#1f66ab');line([Q(u,.14),Q(u+.25,.14),Q(u+.25,.84),Q(u,.84),Q(u,.14)],'#e6eef5',3);line([Q(u+.125,.14),Q(u+.125,.84)],'#a9cdec',2);line([Q(u,.5),Q(u+.25,.5)],'#a9cdec',2)})}
function s5(t){ // Taiwan now
  sky('#1b5c98','#ffc98a');glow(860,930,520,'#ffd35c',.55);disc(860,930,70,'#fff1c2');shade(.72,500,900);
  sub('台灣太陽能，已裝設約',330,t,.05,1e9,56);const v=(16.4*io(t,.2,1.7)).toFixed(1);
  group(out(t,.1,.4),()=>{ctx.font=`900 220px ${FONT}`;const w=ctx.measureText('16.4').width;text(v,540-70+w/2,560,220,{align:'right',c:C.yellow});text('GW',540-45+w/2,560,96,{align:'left'})});sub('1,640 萬瓩・2026 年 12 月',645,t,1.3,1e9,46);
  const p=io(t,2.8,3.7);group(out(t,2.6,3),()=>{ctx.save();rr(90,700,900,96,48);ctx.clip();ctx.fillStyle='#2f6ea8';ctx.fillRect(90,700,900,96);ctx.fillStyle=C.yellow;ctx.fillRect(90,700,900*.61*p,96);ctx.restore();group(p,()=>text('屋頂 超過 10 GW',365,766,52,{c:C.deep}));text('地面等',820,764,46,{w:700})});
  const cs=[['#dfe7ee','#a9bccb','#c9d6e0'],['#e8c9a4','#b8946d','#d8b890'],['#9fc3cf','#6d97a6','#8ab3c1']];
  [[-40,1330,190,250],[215,1340,170,330],[455,1330,200,220],[735,1340,180,300]].forEach(([x,y,w,h],i)=>rooftop(x,y,w,h,cs[(i+1)%3],out(t,3.1+i*.12,3.6+i*.12),i));
  [[60,1560,230,200],[370,1580,210,260],[680,1560,240,180]].forEach(([x,y,w,h],i)=>rooftop(x,y,w,h,cs[i],out(t,2.9+i*.15,3.4+i*.15),i+9));
  let g=ctx.createLinearGradient(0,1530,0,1700);g.addColorStop(0,'#1c4a4a00');g.addColorStop(.4,'#1c4a4a');ctx.fillStyle=g;ctx.fillRect(0,1530,W,400);
}
function s6(t){ // all three, then the underground teaser
  const n=io(t,2.4,3.3);ctx.save();ctx.translate(0,-n*900);
  let g=ctx.createLinearGradient(0,0,0,1500);g.addColorStop(0,'#153a6b');g.addColorStop(1,'#ff9d5c');ctx.fillStyle=g;ctx.fillRect(0,0,W,2600);glow(300,1090,700,'#ffb347',.7);disc(300,1090,90,'#fff1c2');
  poly([[-10,1320],[180,1130],[360,1250],[560,1040],[760,1260],[930,1130],[1090,1240],[1090,1500],[-10,1500]],'#7a5a6a');
  [[770,1020,150,1.1],[950,1060,120,2],[600,1090,105,.4]].forEach(([x,y,R,o])=>turbine(x,y,R,1400,t*SPIN*1.4+o));
  poly([[-10,1390],[1090,1360],[1090,2700],[-10,2700]],'#24503f');ctx.fillStyle='#3f9ad8';ctx.beginPath();ctx.ellipse(800,1475,250,42,0,0,TAU);ctx.fill();group(.5,()=>{for(let i=0;i<6;i++){ctx.fillStyle=C.white;ctx.fillRect(620+((rnd(i)*340+t*20)%340),1452+i*9,46,4)}});
  for(let i=0;i<3;i++){const x=70+i*165,y=1500;poly([[x,y],[x+140,y],[x+175,y-80],[x+35,y-80]],'#1f66ab');for(let k=1;k<4;k++)line([[x+k*35,y],[x+35+k*35,y-80]],'#a9cdec',2);line([[x+17,y-40],[x+157,y-40]],'#a9cdec',2);line([[x,y],[x+140,y],[x+175,y-80],[x+35,y-80],[x,y]],'#e6eef5',4)}
  // underground
  g=ctx.createLinearGradient(0,1570,0,2800);g.addColorStop(0,'#5a4436');g.addColorStop(.5,'#5c2b22');g.addColorStop(1,'#c2401f');ctx.fillStyle=g;ctx.fillRect(-10,1580,1100,1400);
  for(let k=0;k<3;k++){ctx.save();ctx.globalAlpha=.25;ctx.beginPath();ctx.moveTo(-10,1720+k*150);for(let x=-10;x<=1090;x+=30)ctx.lineTo(x,1700+k*150+Math.sin(x*.007+k*2)*22);ctx.lineTo(1090,3000);ctx.lineTo(-10,3000);ctx.fillStyle='#2a0f0c';ctx.globalAlpha=.12;ctx.fill();ctx.restore()}
  group(n,()=>{glow(540,2600,760,'#ff6a2a',.8+.1*Math.sin(t*4));for(let i=0;i<34;i++){const u=(rnd(i)+t*.22)%1;group(Math.sin(Math.PI*u),()=>{const x=rnd(i+9)*W+Math.sin(t*2+i)*14,y=2620-u*900;glow(x,y,26,'#ffb347',.8);disc(x,y,4+rnd(i+3)*5,'#ffe2a0')})}});ctx.restore();
  shade(.72,330,660);group(n,()=>shade(.93,400,650));rich([['風、水、',C.white],['陽光',C.yellow]],350,108,t,.1,2.4);rich([['都能變成電',C.white]],485,104,t,.7,2.4);
  rich([['下一集',C.white]],350,92,t,2.8);rich([['地底的熱',C.orange],['也能發電？',C.white]],485,104,t,3);
  group(out(t,3.2,3.7),()=>{ctx.fillStyle='#061428c8';rr(90,1235,900,225,32);ctx.fill();text('資料來源',540,1290,34,{w:700});['台灣裝置容量：經濟部能源署（中央社 2026/12 報導）','日照能量：美國能源部數據・效率：EnergySage、Solar.com','地圖：Natural Earth・畫面為示意動畫'].forEach((s,i)=>text(s,540,1340+i*46,31,{w:500}))});
}
const warp=k=>t=>{let i=k.findIndex(p=>t<p[0]);if(i<0)return k.at(-1)[1]+t-k.at(-1)[0];i=Math.max(1,i);const[a,b]=k[i-1],[c,d]=k[i];return b+(t-a)/(c-a)*(d-b)};
const FN=[s1,s2,s3,s4,s5,s6],SCENES=FN.map((f,i)=>{const w=warp(TIMELINE[i]);return[t=>f(w(t)),TIMELINE[i].at(-1)[0]]}),X=.35,TAG='再生能源 EP.3 太陽能';
window.STARTS=SCENES.reduce((a,s)=>[...a,a.at(-1)+s[1]],[0]);window.DURATION=STARTS.at(-1);
window.renderAt=T=>{ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.clearRect(0,0,W,H);
  let i=STARTS.findIndex((s,k)=>T<STARTS[k+1]);if(i<0)i=SCENES.length-1;const t=T-STARTS[i];
  const draw=(k,tt)=>{ctx.save();SCENES[k][0](tt);ctx.restore()};
  if(i>0&&t<X){draw(i-1,SCENES[i-1][1]+t);const y=(1-io(t,0,X))*H;ctx.save();ctx.beginPath();ctx.rect(0,y,W,H);ctx.clip();draw(i,t);ctx.restore()}else draw(i,t);
  ctx.fillStyle='#061428b0';rr(330,150,420,64,32);ctx.fill();text(TAG,540,194,34,{w:700});
  if(T>DURATION-.4){ctx.fillStyle=`rgba(6,20,40,${lin(T,DURATION-.4,DURATION)})`;ctx.fillRect(0,0,W,H)}};
window.ready=fetchFonts();
async function fetchFonts(){const s=[...FN,TAG].join('');for(const w of[500,600,700,800,900])await document.fonts.load(`${w} 40px ${FONT}`,s);return document.fonts.size}
