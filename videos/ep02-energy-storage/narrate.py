"""Speaks narration.json with Kokoro (Apache-2.0, offline) and writes build/voice.wav
plus timeline.js, which stretches each scene so its cues land on the spoken lines.
Usage: python narrate.py <dir of kokoro-multi-lang-v1_1>   (needs: pip install sherpa-onnx numpy)"""
import sherpa_onnx as so,json,sys,numpy as np,wave,os
D=sys.argv[1].rstrip('/')+'/'; VOICE,SPEED=10,1.12; LENGTHS=[5,6.5,14,5.5,6.5,5.5]; GAP=.28
t=so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(kokoro=so.OfflineTtsKokoroModelConfig(model=D+'model.onnx',voices=D+'voices.bin',tokens=D+'tokens.txt',data_dir=D+'espeak-ng-data',dict_dir=D+'dict',lexicon=D+'lexicon-us-en.txt,'+D+'lexicon-zh.txt'),num_threads=4)))
L=json.load(open('narration.json')); os.makedirs('build/lines',exist_ok=True)
def save(p,w,sr):
    with wave.open(p,'wb') as f: f.setnchannels(1);f.setsampwidth(2);f.setframerate(sr);f.writeframes((np.clip(w,-1,1)*32767).astype('<i2').tobytes())
for i,l in enumerate(L):
    a=t.generate(l['text'],sid=VOICE,speed=SPEED); w=np.array(a.samples); k=np.where(abs(w)>.01)[0]
    w=w[max(0,k[0]-480):k[-1]+2400].copy(); w[-1200:]*=np.linspace(1,0,1200); w*=.1/np.sqrt((w[abs(w)>.02]**2).mean()); l['w']=w; l['d']=len(w)/a.sample_rate; save(f'build/lines/{i:02}.wav',w,a.sample_rate)
SR=a.sample_rate; T=0; scenes=[]; placed=[]
for s,old in enumerate(LENGTHS):
    end=0; keys=[[0,0]]
    for l in [l for l in L if l['scene']==s]:
        at=max(.55 if not end and s else .25,end+GAP) if s!=2 else max(l['cue']*.95,.4,end+GAP)
        placed.append((T+at,l['w'])); keys.append([round(at,3),l['cue']]); end=at+l['d']
    d=round(max(end+(2.4 if s==5 else .45),old*.8)*30)/30; keys.append([d,old]); scenes.append(keys); T+=d
v=np.zeros(int(T*SR)+1)
for at,w in placed: i=int(at*SR); v[i:i+len(w)]+=w[:len(v)-i]
save('build/voice.wav',v,SR); open('timeline.js','w').write('window.TIMELINE='+json.dumps(scenes)+'\n'); print('duration',round(T,2)); [print(s) for s in scenes]
