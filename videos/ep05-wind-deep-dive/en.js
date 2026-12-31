// English and bilingual editions: same scenes and timing, translated as text is drawn and shrunk to fit.
(()=>{
const LANG=location.search.slice(6),TAG_ZH='再生能源 EP.5 風力的祕密';
const T={ // whole string (runs joined) -> text, or [text,color] runs; optional max width
'再生能源 EP.5 風力的祕密':['Renewables EP.5 · Wind',380],
'風速變 2 倍':[[['Wind speed ',C.white],['×2',C.yellow]]],'發電會變幾倍？':[[['How much more power?',C.white]]],'發電最多變 8 倍':[[['Power up to ',C.white],['×8',C.yellow]]],
'風速 1 倍':['Wind ×1',400],'風速 2 倍':['Wind ×2',400],'發電 1 倍':['Power ×1',400],'發電 8 倍':['Power ×8',400],
'葉片不是被風推著轉':[[["Blades aren't ",C.white],['pushed',C.orange]]],'是被升力拉著轉':[[['Lift',C.yellow],[' pulls them',C.white]]],
'祕密在葉片的形狀':['The secret is in their shape'],'兩側壓力不一樣':['Pressure differs on each side'],
'葉片剖面':['Blade cross-section',320],'這側風快，壓力低':['Faster air, lower pressure',610],'這側風慢，壓力高':['Slower air, higher pressure',610],'升力':['LIFT',300],
'為什麼是 3 片葉片？':[[['Why ',C.white],['3',C.yellow],[' blades?',C.white]]],
'2 片':['2 blades',530],'比較省材料':['Less material',530],'要轉得更快':['Must spin faster',530],
'3 片':['3 blades',530],'受力平衡、運轉穩':['Balanced and steady',530],'效率與成本兼顧':['Efficient for the cost',530],
'更多片':['More blades',530],'更重、更貴':['Heavier, costlier',530],'多賺的電有限':['Little extra power',530],
'風的能量':[[["You can't capture",C.white]]],'不能全部拿走':[[['all of the wind',C.yellow]]],'全拿走，風就停住，後面的風也進不來':['Take it all, and the wind stops flowing'],
'風進來：快':['Wind in: fast',340],'離開：變慢':['Wind out: slower',380],'理論上限':['Theoretical limit',540],
'颱風來了怎麼辦？':[[['Typhoon!',C.orange],[' Now what?',C.white]]],'超過每秒 25 公尺':[[['Above ',C.white],['25 m/s',C.yellow]]],'葉片轉側面，停機':[[['Turn edge-on, ',C.white],['shut down',C.yellow]]],
'台灣標準：要耐得住':[[["Taiwan's rule: withstand",C.white]]],'每秒 57 公尺':[[['57 m/s winds',C.yellow]]],'25 停機':['25 shutdown',260],'57 耐風標準':['57 standard',250],
'小小的風，大大的學問':[[['Simple ',C.white],['wind',C.yellow],[', big science',C.white]]],
'風速 2 倍，發電最多 8 倍':['Wind ×2, power up to ×8',700],'靠升力轉動，不是被推著轉':['Lift turns the blades, not a push',700],'颱風天會自動停機':['Shuts down in typhoons',700],
'還想看哪種能源？':[[['Which energy ',C.white],['next?',C.yellow]]],'留言告訴我':[[['Tell me in the comments',C.white]]],
'資料來源':['Sources'],'風速立方關係：賓州州立大學、倫敦瑪麗王后大學':['Cube law: Penn State, Queen Mary Univ. of London',890],'理論上限 59.3%：伊利諾大學課程講義':['59.3% limit: University of Illinois lecture notes',890],
'停機與耐風標準：經濟部、標準檢驗局':['Shutdown, wind standard: Taiwan MOEA and BSMI',890],'8 倍為達額定功率前的理論值・畫面為示意動畫':['×8 is theoretical, below rated power. Illustrative only.',890]};
const cjk=/[\u3000-\u9fff\uff00-\uffef]/,get=s=>{const m=s.match(/^風速 (\d+) 公尺／秒$/);if(m)return[`Wind speed ${m[1]} m/s`,820];if(T[s])return T[s];if(cjk.test(s))throw Error('Untranslated: '+s);return[s]};
const fit=(s,size,w,max)=>{ctx.font=`${w} ${size}px ${FONT}`;return size*Math.min(1,max/ctx.measureText(s).width)};
const t0=text,r0=rich,c0=chip;
if(LANG==='en'){
window.text=(s,x,y,size,o={})=>{const[e,max=980]=get(s);return t0(e,x,y,e===s?size:fit(e,size,o.w||900,max),o)};
window.rich=(runs,y,size,...a)=>{const[e]=get(runs.map(r=>r[0]).join(''));return r0(e,y,fit(e.map(r=>r[0]).join(''),size,900,960),...a)};
window.chip=(s,x,y,bg,fg,size=42)=>{const[e,max=900]=get(s);return c0(e,x,y,bg,fg,fit(e,size,800,max-size*1.2))};
}else bilingual();

// Chinese leads, English sits underneath (headlines, labels) or alongside (short captions).
function bilingual(){
const B={ // shorter English, or bespoke wording, where the two share a line
'葉片剖面':'Blade section','受力平衡、運轉穩':'Balanced','效率與成本兼顧':'Cost-efficient','多賺的電有限':'Little gain','25 停機':'Stop','57 耐風標準':'Standard'};
const LIST=['風速 2 倍，發電最多 8 倍','靠升力轉動，不是被推著轉','颱風天會自動停機'];
const only={'資料來源':'資料來源 Sources・示意動畫 Illustrative','8 倍為達額定功率前的理論值・畫面為示意動畫':'8 倍為達額定功率前的理論值 ×8 is theoretical, below rated power'};
const same=new Set([TAG_ZH,'風速立方關係：賓州州立大學、倫敦瑪麗王后大學','理論上限 59.3%：伊利諾大學課程講義','停機與耐風標準：經濟部、標準檢驗局']);
const wid=(s,size,w)=>{ctx.font=`${w} ${size}px ${FONT}`;return ctx.measureText(s).width};
window.text=(s,x,y,size,o={})=>{
  if(only[s])return t0(only[s],x,y,fit(only[s],size,o.w||900,880),o);
  if(!cjk.test(s)||same.has(s))return t0(s,x,y,size,o);
  const[e0,max=980]=get(s),e=B[s]||e0,w=o.w||900;
  if(LIST.includes(s)){t0(s,x,y-24,40,o);return t0(e,x,y+13,30,{...o,w:600,c:C.mist})}
  const a=wid(s,size,w),b=wid(e,size*.72,w),gap=size*.3,k=Math.min(1,max/(a+gap+b)),W0=(a+gap+b)*k;
  const l=x-(o.align==='left'?0:o.align==='right'?W0:W0/2);t0(s,l,y,size*k,{...o,align:'left'});return t0(e,l+(a+gap)*k,y,size*.72*k,{...o,align:'left'})};
const zh=(f)=>{const k=window.text;window.text=t0;f();window.text=k}; // draw as is
const row=y=>y<400?300:464;
window.rich=(runs,y,size,...a)=>zh(()=>{const Y=row(y),[e]=get(runs.map(r=>r[0]).join('')),z=Math.min(84,size*.82);r0(runs,Y,z,...a);r0(e,Y+52,44,...a)});
window.sub=(s,y,t,at,end=1e9,size=50)=>group(out(t,at,at+.4)*(1-lin(t,end-.25,end)),()=>{const Y=y>500?574:448;t0(s,W/2,Y,Math.min(size,48),{w:600,c:C.mist});t0(get(s)[0],W/2,Y+42,34,{w:600,c:C.mist})});
window.chip=(s,x,y,bg,fg=C.deep,size=42)=>{const[e]=get(s),es=size*.72,w=Math.max(wid(s,size,800),wid(e,es,800))+size*1.2,up=size*.86;
  ctx.fillStyle=bg;rr(x-w/2,y-size*1.2-up,w,size*1.72+up,size*.7);ctx.fill();t0(s,x,y-up,size,{w:800,c:fg});t0(e,x,y+size*.06,es,{w:800,c:fg})};
}
})();
