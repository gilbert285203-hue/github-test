// node render.js            -> build/video.mp4 + audio = ep02-energy-storage.mp4
// node render.js --narrated  -> same with voice-over (run narrate.py and audio.py --narrated first)
// node render.js --stills 1,2.5  -> build/still-*.jpg
const {chromium}=require('playwright'),fs=require('fs'),{spawnSync}=require('child_process'),path=require('path');
const NAR=process.argv.includes('--narrated'),FPS=30,WORKERS=4,arg=process.argv.indexOf('--stills');fs.rmSync('build/f',{recursive:true,force:true});fs.mkdirSync('build/f',{recursive:true});
(async()=>{const b=await chromium.launch();
  const open=async()=>{const p=await b.newPage();p.on('pageerror',e=>{console.error(e);process.exit(1)});await p.goto('file://'+path.resolve('index.html')+(NAR?'?narrated':''));await p.evaluate(()=>ready);return p};
  const shot=async(p,T,f)=>{const d=await p.evaluate(T=>{renderAt(T);return document.getElementById('c').toDataURL('image/jpeg',.95)},T);fs.writeFileSync(f,Buffer.from(d.split(',')[1],'base64'))};
  if(arg>0){const p=await open();for(const T of process.argv[arg+1].split(','))await shot(p,+T,`build/still-${T.padStart(5,'0')}.jpg`);return b.close()}
  let n;await Promise.all([...Array(WORKERS).keys()].map(async w=>{const p=await open();n=Math.round(await p.evaluate(()=>DURATION)*FPS);for(let i=w;i<n;i+=WORKERS)await shot(p,i/FPS,`build/f/${String(i).padStart(5,'0')}.jpg`)}));
  await b.close();
  const r=spawnSync('ffmpeg',['-y','-v','error','-framerate',FPS,'-i','build/f/%05d.jpg','-i',NAR?'build/mix.wav':'build/audio.wav','-frames:v',n,'-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-crf','19','-preset','slow','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',NAR?'ep02-energy-storage-narrated.mp4':'ep02-energy-storage.mp4'],{stdio:'inherit'});process.exit(r.status)})();
