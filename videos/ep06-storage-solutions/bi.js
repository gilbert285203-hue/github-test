// Bilingual edition: same scenes, with English added under or beside the Chinese as it is drawn.
(()=>{
const HEAD={'綠電發太多':[['Too much',C.white],[' green power',C.yellow]],'反而會浪費掉':[['and it goes to ',C.white],['waste',C.orange]],'儲能不只一種':[['Storage',C.yellow],[' comes in many kinds',C.white]],'先看要存多久':[['First ask: ',C.white],['how long?',C.yellow]],
'存幾小時':[['For ',C.white],['hours',C.yellow]],'鋰鐵電池最成熟':[['LFP batteries',"#7be08f"],[' are the most mature',C.white]],'存半天以上':[['For ',C.white],['half a day or more',C.yellow]],'液流電池把電存在液體裡':[['Flow batteries',C.yellow],[' store power in liquid',C.white]],'桶子越大':[['Bigger tanks',C.yellow]],'存得越久':[['store for ',C.white],['longer',C.yellow]],
'存幾週到跨季':[['For ',C.white],['weeks to seasons',C.yellow]],'把電變成氫氣':[['Turn power into ',C.white],['hydrogen','#7fe6d0']],'光電＋儲能':[['Solar',C.yellow],[' + ',C.white],['storage','#7be08f']],'中午先存起來':[['Store it at noon',C.white]],'晚上再拿出來用':[['Use it ',C.white],['at night',C.yellow]],
'美國加州的晚上':[['An evening in California',C.white]],'電池撐起超過三分之一':[['Batteries','#8ff0a2'],[' met over a third of demand',C.white]],'那台灣呢？':[['What about ',C.white],['Taiwan',C.yellow],['?',C.white]],'新蓋的多是鋰電池':[['New builds are mostly ',C.white],['lithium','#7be08f']],
'沒有萬能的電池':[['No battery does it all',C.white]],'搭配才是解答':[['The answer is a ',C.white],['mix',C.yellow]],'你覺得台灣':[['Which one does',C.white]],'最需要哪一種？':[['Taiwan need ',C.white],['most?',C.yellow]]};
const SUB={'2026 年 7 月 9 日晚間的紀錄':'Record set on 9 July 2026'};
const CHIP={'充電：鋰離子往右跑':['Charging: ions move right',32],'放電：鋰離子跑回來':['Discharging: ions move back',32],'在這裡充放電':['Power stack',30],'水性電解液，不易燃':['Water-based, non-flammable',0]};
const SIDE={ // English on the same line
'幾小時':'Hours','半天以上':'Half-day+','幾週到跨季':'Weeks+','鋰鐵電池':'LFP battery','液流、抽蓄水力':'Flow / hydro','氫能':'Hydrogen','抽蓄水力':'Pumped hydro','約 80 度':'kWh','約 25～45 度':'kWh','示意圖':'Illustrative','台南一座光儲案場':'One site in Tainan',
'每天晚上':'Every evening','整夜到隔天':'Overnight +','換季備用':'Seasonal','現有最大':'Largest today','這幾年新增':'Recently added','併網型儲能':'Grid storage','資料來源':'Sources','效率與適用時間為概略值・畫面為示意動畫':'Approximate; illustrative'};
const STACK={ // [English, Chinese dy, Chinese size, English dy, English size]
'電網':['Grid',-34,84,18,48],'用得完的量有限':['It can only use so much',-4,44,40,32],'正極':['Cathode',-8,46,32,32],'負極':['Anode',-8,46,32,32],'電解液':['Electrolyte',-4,50,38,33],'電解水':['Electrolysis',-20,38,12,28],'儲存':['Store',0,44,38,32],'再發電':['Generate',-20,38,12,28],
'存 100 度電，能拿回多少？':['Store 100 kWh, how much comes back?',-20,48,24,32],'存起來':['Store',-8,46,26,32],'直接用':['Use now',-8,48,30,34],'放電':['Release',-8,48,30,32],'每天約可存 9.3 萬度':['stores about 93,000 kWh a day',-22,74,28,40],'電池供電':['Battery share',-18,58,32,38],
'2025 年底台電向民間採購的合格容量':['Qualified private capacity, end of 2025 (Taipower)',-16,34,20,27]};
const keep=s=>s===TAG||!/[\u3000-\u9fff\uff00-\uffef]/.test(s)||/^\d+ 時$|^約 \d+%$|^約 [\d.]+ GW$|：/.test(s);
const t0=text,r0=rich,need=(D,s)=>{if(!D[s])throw Error('Untranslated: '+s);return D[s]};
const wid=(s,size,w)=>{ctx.font=`${w} ${size}px ${FONT}`;return ctx.measureText(s).width};
window.text=(s,x,y,size,o={})=>{
  if(STACK[s]){const[e,d1,z1,d2,z2]=STACK[s];t0(s,x,y+d1,z1,o);return t0(e,x,y+d2,z2,{...o,w:Math.min(o.w||900,800)})}
  if(keep(s))return t0(s,x,y,size,o);
  const e=need(SIDE,s),w=o.w||900,L=o.align==='left',a=wid(s,size,w),b=wid(e,size*.72,w),gap=size*.28,k=Math.min(1,(L?985-x:900)/(a+gap+b)),W0=(a+gap+b)*k,l=x-(L?0:o.align==='right'?W0:W0/2);
  t0(s,l,y,size*k,{...o,align:'left'});return t0(e,l+(a+gap)*k,y,size*.72*k,{...o,align:'left'})};
window.rich=(runs,y,size,...a)=>{const e=need(HEAD,runs.map(r=>r[0]).join('')),T=window.text,Y=y<400?300:464;window.text=t0;r0(runs,Y,Math.min(84,size*.82),...a);r0(e,Y+52,44,...a);window.text=T};
window.sub=(s,y,t,at,end=1e9)=>group(out(t,at,at+.4)*(1-lin(t,end-.25,end)),()=>{t0(s,W/2,574,46,{w:600,c:C.mist});t0(need(SUB,s),W/2,614,33,{w:600,c:C.mist})});
window.chip=(s,x,y,bg,fg=C.deep,size=42)=>{const[e,dy]=need(CHIP,s),es=size*.72,w=Math.max(wid(s,size,800),wid(e,es,800))+size*1.2,up=size*.86;y+=dy;
  ctx.fillStyle=bg;rr(x-w/2,y-size*1.2-up,w,size*1.72+up,size*.7);ctx.fill();t0(s,x,y-up,size,{w:800,c:fg});t0(e,x,y+size*.06,es,{w:800,c:fg})};
})();
