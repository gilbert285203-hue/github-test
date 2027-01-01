// Bilingual edition: same scenes, with English added under or beside the Chinese as it is drawn.
(()=>{
const H2=(...r)=>r.map(s=>typeof s==='string'?[s,C.white]:[s[0],C.yellow]);
const HEAD={'台灣綠電，越來越搶手':H2("Taiwan's green power: ",['in demand']),'採購量估十年增至近 9 倍':H2('Purchases may reach nearly 9x by 2035'),'台灣新制：餘電有憑證':H2(['New in Taiwan: '],'proof for surplus'),'2026 年 11 月底上路':H2('In force since 30 November 2026'),'四個市場，各有玩法':H2(['Four markets, '],'four approaches'),'喜歡這一集嗎？':H2('Enjoyed this episode?'),'訂閱，分享給朋友':H2(['Subscribe'],' and share with friends'),'買綠電，就像這樣':H2(['Buying green power'],' is like that'),'電一進電網，全混在一起':H2('On the grid, it ',['all mixes together']),'怎麼證明？靠一張憑證':H2('How to prove it? ',['A certificate']),'證明這些電來自綠能':H2('Proof the power came from renewables'),
'台灣：綁在一起買':H2(['Taiwan: '],'sold as a bundle'),'電和憑證，同一筆交易':H2('Power and certificate in one deal'),'歐洲：可以分開賣':H2(['Europe: '],'sold separately'),'電歸電，憑證歸憑證':H2('Power is one thing, proof is another'),'美國：企業簽長約':H2(['US: '],'long-term corporate deals'),'電不必送到公司':H2('Power need not reach the company'),'補差價，拿憑證':H2('Settle the gap, ',['get the certificate']),
'日本：憑證拿來拍賣':H2(['Japan: '],'certificates at auction'),'電力公司和企業來競標':H2('Utilities and companies place bids'),
};
const SUB={};
const CHIP={'電留在當地':['Power stays local',20],'憑證跨國賣':['Proof crosses borders',20],'一年拍賣 4 次':['4 auctions a year',20]};
const SIDE={'約定價':'Agreed','市場價':'Market','台灣':'Taiwan','歐洲':'Europe','美國':'US','日本':'Japan','電證綁一起':'Bundled','憑證分開賣':'Split','企業簽長約':'Long deals','憑證拍賣':'Auction','資料來源':'Sources'};
const A=e=>[e,-26,42,12,31],B=e=>[e,-20,64,24,36],D=e=>[e,-10,36,26,28];
const STACK={'一桶水倒進水庫':['Pour a bucket into a reservoir',0,126,64,50],'還找得到你那桶嗎？':['Can you find your water again?',0,104,62,50],'？':['',0,260,0,1],'企業綠電採購量（推估）':['Corporate green power purchases (estimate)',-20,42,20,32],'421 億度':['42.1 billion kWh',-38,60,0,34],'47 億度':['4.7 billion kWh',-38,60,0,34],'2026 年':['',0,48,0,1],'2035 年':['',0,48,0,1],'每度約 5.6 至 6 元':['about NT$5.6 to 6 per kWh',-28,62,26,40],'太晚買，可能到 10 元':['Late buyers could pay up to NT$10',-22,52,24,36],'企業買 10,000 度':['A company buys 10,000 kWh',-28,50,14,34],'用掉 8,000 度':['8,000 kWh used',-20,48,24,34],'餘電 2,000 度':['2,000 kWh surplus',-20,48,24,34],'以前':['Before',-14,42,26,32],'效益難認列':['Hard to claim',-2,56,42,36],'現在':['Now',-14,42,26,32],'憑證可轉讓':['Certificates can be sold',-2,56,42,34],'訂閱':['Subscribe',-16,60,26,38],'分享':['Share',-16,60,26,38],'你願意為綠電多付一點錢嗎？':['Would you pay a little more for green power?',-26,58,26,38],'1,000 度綠電 = 1 張':['1,000 kWh of green power = 1 certificate',-28,70,36,40],'憑證累計核發':A('Certificates issued to date'),'超過 1,500 萬張':B('over 15 million'),'截至 2026 年 7 月':D('as of July 2026'),'憑證一年核發':A('Certificates issued in a year'),'約 10.9 億張':B('about 1.09 billion'),'2025 年':D('in 2025'),'企業簽約量':A('Corporate deals signed'),'2025 年，創新高':D('2025, a record'),'固定收購類最低價':A('Floor price, feed-in type'),'每度 0.4 日圓':B('0.4 yen per kWh'),'2026 年 8 月拍賣':D('August 2026 auction'),
'市場價高：電廠補給企業':['Market above: generator pays company',-24,46,16,32],'市場價低：企業補給電廠':['Market below: company pays generator',-24,46,16,32],
'各國都有多種做法，這裡只列代表':['Each market has several routes; one example shown',-10,38,28,28]};
const keep=s=>s===TAG||!/[\u3000-\u9fff\uff00-\uffef]/.test(s)||/^\d+ 時$|^約 \d+%$|^[\d,]+ 度$|^(?!47 )\d+ 億度$|：/.test(s);
const t0=text,r0=rich,need=(D,s)=>{if(!D[s])throw Error('Untranslated: '+s);return D[s]};
const wid=(s,size,w)=>{ctx.font=`${w} ${size}px ${FONT}`;return ctx.measureText(s).width};
window.text=(s,x,y,size,o={})=>{
  if(STACK[s]&&o.align!=='right'){const[e,d1,z1,d2,z2]=STACK[s];t0(s,x,y+d1,z1,o);return t0(e,x,y+d2,z2,{...o,w:Math.min(o.w||900,800)})}
  if(keep(s)||(STACK[s]&&o.align==='right'))return t0(s,x,y,size,o);
  const e=need(SIDE,s),w=o.w||900,L=o.align==='left',a=wid(s,size,w),b=wid(e,size*.72,w),gap=size*.28,k=Math.min(1,(L?985-x:900)/(a+gap+b)),W0=(a+gap+b)*k,l=x-(L?0:o.align==='right'?W0:W0/2);
  t0(s,l,y,size*k,{...o,align:'left'});return t0(e,l+(a+gap)*k,y,size*.72*k,{...o,align:'left'})};
window.rich=(runs,y,size,...a)=>{const e=need(HEAD,runs.map(r=>r[0]).join('')),T=window.text,Y=y<400?300:464;window.text=t0;r0(runs,Y,Math.min(84,size*.82),...a);r0(e,Y+52,44,...a);window.text=T};
window.sub=(s,y,t,at,end=1e9)=>group(out(t,at,at+.4)*(1-lin(t,end-.25,end)),()=>{t0(s,W/2,574,46,{w:600,c:C.mist});t0(need(SUB,s),W/2,614,33,{w:600,c:C.mist})});
window.chip=(s,x,y,bg,fg=C.deep,size=42)=>{const[e,dy]=need(CHIP,s),es=size*.72,w=Math.max(wid(s,size,800),wid(e,es,800))+size*1.2,up=size*.86;y+=dy;
  ctx.fillStyle=bg;rr(x-w/2,y-size*1.2-up,w,size*1.72+up,size*.7);ctx.fill();t0(s,x,y-up,size,{w:800,c:fg});t0(e,x,y+size*.06,es,{w:800,c:fg})};
})();
