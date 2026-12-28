// Crops Natural Earth outlines (via world-atlas) to the Taiwan Strait.
const fs=require('fs'),t=require('topojson-client');
const w=JSON.parse(fs.readFileSync(require.resolve('world-atlas/countries-10m.json')));
const box=[113,19,126,30],out={};
for(const [k,id] of [['mainland','156'],['taiwan','158']]){
  const g=w.objects.countries.geometries.find(g=>g.id===id), f=t.feature(w,g).geometry;
  const polys=f.type==='Polygon'?[f.coordinates]:f.coordinates;
  out[k]=polys.map(p=>p[0]).filter(r=>r.some(([x,y])=>x>box[0]&&x<box[2]&&y>box[1]&&y<box[3]))
    .map(r=>r.map(([x,y])=>[Math.max(108,Math.min(130,x)),Math.max(15,Math.min(35,y))].map(v=>+v.toFixed(3))));
}
fs.writeFileSync('map.js','window.MAP='+JSON.stringify(out));
console.log(Object.entries(out).map(([k,v])=>k+':'+v.length+' rings '+v.flat().length+' pts').join(', '));
