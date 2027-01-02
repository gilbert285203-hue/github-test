// Bilingual edition: same scenes, with English added under or beside the Chinese as it is drawn.
(()=>{
const H2=(...r)=>r.map((s,i)=>typeof s==='string'?[s,C.white]:[s[0],C.yellow]);
const HEAD={'這麼大的鋼架，':H2('A steel frame this big:'),'怎麼蓋在海上？':H2(['how do you build it at sea?']),'喜歡這一集嗎？':H2('Enjoyed this episode?'),'訂閱，分享給朋友':H2(['Subscribe'],' and share with friends'),'第 1 步：打樁':H2(['Step 1: '],'drive the piles'),'把鋼管打進海床':H2('Steel pipes into the seabed'),'氣泡幕擋住噪音':H2(['Bubble curtain'],' dampens noise'),
'第 2 步：放下基礎':H2(['Step 2: '],'lower the foundation'),'三隻腳對準鋼管樁':H2('Three legs meet three piles'),'灌漿，牢牢固定':H2(['Grouted'],' firmly in place'),'第 3 步：裝風機':H2(['Step 3: '],'install the turbine'),'安裝船先站起來':H2('The ship ',['stands up'],' first'),'塔筒':H2('Tower'),'機艙':H2('Nacelle'),'葉片，一片一片裝':H2('Blades, one by one'),'開始轉動':H2('It starts to ',['spin']),
'第 4 步：鋪海底電纜':H2(['Step 4: '],'lay the subsea cable'),'把電送上岸':H2('Bring the power ',['ashore']),'台灣現在蓋了多少？':H2(['Taiwan'],' so far'),'2026 年 12 月':H2('December 2026'),'離 2035 年目標':H2('The ',['2035 target']),'還有一大段路':H2('is still a long way off'),'四步驟，蓋出一支風機':H2(['Four steps'],' to one turbine')};
const SUB={};
const CHIP={'約 94 公尺':['about 94 m',20],'重約 2,000 噸':['about 2,000 tonnes',20],'減少對鯨豚的干擾':['Less disturbance for dolphins',0],'灌漿固定':['Grouted',30],'船腳撐在海床上':['Legs rest on the seabed',10]};
const SIDE={'離岸風機':'offshore turbines','超過 5 GW':'Over','全球第 5':'in world','現在':'Now','2027 年第一季目標':'Q1 2027','2035 年目標':'2035 target','打樁':'Piling','放下基礎':'Foundation','裝風機':'Turbine','鋪海底電纜':'Cable','資料來源':'Sources','畫面為示意動畫，未依比例':'Illustrative, not to scale','30 層樓為每層約 3 公尺換算':'1 storey = 3 m'};
const STACK={'風機藏在海裡的腳':["A turbine's hidden leg",0,114,62,50],'竟有 30 層樓高！':['is 30 storeys tall!',0,118,64,52],'你親眼看過離岸風機嗎？':['Have you ever seen an offshore turbine?',-26,62,26,40],'訂閱':['Subscribe',-16,60,26,38],'分享':['Share',-16,60,26,38],'超過 5 GW':['over 5 GW',-28,62,28,38],'全球第 5':['5th in the world',-26,64,28,38],'一點代表一支，位置為示意':['1 dot = 1 turbine, positions illustrative',-14,30,22,25],'離岸風機':['offshore turbines',-4,50,34,34],
'卡在哪裡？':['What is in the way?',-28,46,6,30],'海況不穩，施工延後':['Rough seas delayed construction',-18,40,13,28],'部分新風場融資不順':['Some new projects struggle with financing',-13,40,18,28]};
const keep=s=>s===TAG||!/[\u3000-\u9fff\uff00-\uffef]/.test(s)||/^\d+ 時$|^約 \d+%$|^\d+ [支樓]$|：/.test(s);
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
