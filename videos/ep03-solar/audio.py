"""Original score and effects, synthesised from scratch (no samples, no licensing)."""
import numpy as np, wave, os, sys, json, subprocess
NAR=True; at_=lambda x:x; SR,DUR=48000,43.0
if NAR:  # map original times onto the narrated timeline
    K=json.loads(open('timeline.js').read().split('=',1)[1]); X,Y,o,m=[],[],0,0
    for k in K: X+=[o+p[1] for p in k]; Y+=[m+p[0] for p in k]; o+=k[-1][1]; m+=k[-1][0]
    DUR=m; at_=lambda x:np.interp(x,X,Y)
n=int(SR*DUR); rng=np.random.default_rng(7); L=np.zeros(n); R=np.zeros(n)
hz=lambda m:440*2**((m-69)/12)
def add(sig,at,g=1,pan=0):
    i=int(at*SR)
    if i>=n: return
    sig=sig[:n-i]; L[i:i+len(sig)]+=sig*g*(1-pan)**.5; R[i:i+len(sig)]+=sig*g*(1+pan)**.5
def tone(m,d,dec,h=(1,.35,.12)):
    t=np.arange(int(d*SR))/SR; return sum(a*np.sin(2*np.pi*hz(m)*(k+1)*t)*np.exp(-t*dec*(1+k*.6)) for k,a in enumerate(h))*np.minimum(1,t/.004)
def pad(m,d):
    t=np.arange(int(d*SR))/SR; e=np.minimum(1,t/.7)*np.minimum(1,(d-t)/.7).clip(0)
    return sum(np.sin(2*np.pi*hz(m)*q*t+p)+.25*np.sin(4*np.pi*hz(m)*q*t) for q,p in((.997,0),(1.003,2)))*e
def band(d,lo,hi):
    m=int(d*SR); F=np.fft.rfft(rng.standard_normal(m)); f=np.fft.rfftfreq(m,1/SR)
    x=np.fft.irfft(F*np.exp(-((np.log(f+1)-np.log((lo*hi)**.5))/np.log(hi/lo)*2)**2),m); return x/np.abs(x).max()
beat=60/96; bar=4*beat
CH=[(48,[55,60,64,67]),(45,[57,60,64,71]),(41,[57,60,65,69]),(43,[55,59,62,69])]
b=0
while b*bar<DUR:
    at=b*bar; root,ns=CH[b%4]
    for i,m in enumerate(ns): add(pad(m,bar+.6),at,.028,(i-1.5)/3)
    if b>=1:
        for k in (0,1.5,2.5): add(tone(root-0,.9,4,(1,.4)),at+k*beat,.17)
    for k in range(8):
        if b>=1 or k%2==0: add(tone(ns[(k*3)%4]+12,1.2,5),at+k*beat/2,.05,.5 if k%2 else -.5)
    if 2<=b<DUR/bar-2:
        for k in range(4):
            t=np.arange(int(.25*SR))/SR
            if k%2==0: add(np.sin(2*np.pi*(48*t+5*(1-np.exp(-t*35))))*np.exp(-t*14),at+k*beat,.32)
            h=np.diff(rng.standard_normal(int(.06*SR)),prepend=0)*np.exp(-np.arange(int(.06*SR))/SR*70); add(h,at+(k+.5)*beat,.022,.2)
    b+=1
t=np.arange(n)/SR; env=np.interp(t,at_(np.array([0,1,4.5,5.5,8,9,30,36,38,40])),[.05,.07,.05,.10,.08,.01,.01,.02,.06,.03])  # space hush, then wind over the farm
L+=band(DUR,120,700)*env; R+=band(DUR,120,700)*env
for s in (5,8.5,22.5,28,34):   # transitions
    w=band(.8,500,5000); x=np.linspace(0,1,len(w)); add(w*np.sin(np.pi*x)**2,at_(s)-.3,.13)
for i in range(26): add(tone(84+[0,3,5,7,10][i*3%5],.25,18),at_(11.6+i*.4),.03,(i%7-3)/5)       # electrons popping free
for s,m in((2,79),(7,72),(18.7,76),(19.3,83),(24.8,81),(30.8,79),(36.7,67)): add(tone(m,1.5,3.5),at_(s),.11)
for i in range(22): add(tone(76+[0,3,5,7,10][i%5],.25,16),at_(24.8+i*.05),.03,(i%10-4.5)/6)
mix=np.stack([L,R],1); fade=np.minimum(1,(DUR-t)/1.2)*np.minimum(1,t/.05); mix*=fade[:,None]
mix=np.tanh(mix/np.abs(mix).max()*1.5); mix*=.84/np.abs(mix).max()
os.makedirs('build',exist_ok=True)
with wave.open('build/audio.wav','wb') as w: w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype('<i2').tobytes())
if NAR:  # duck the music under the voice, then level for social platforms
    subprocess.run(['ffmpeg','-y','-v','error','-i','build/audio.wav','-i','build/voice.wav','-filter_complex',
     '[1]aresample=48000,highpass=f=80,acompressor=threshold=-20dB:ratio=3:attack=5:release=120:makeup=2,apad,pan=stereo|c0=c0|c1=c0,asplit[v][k];[0]volume=-12dB[m];[m][k]sidechaincompress=threshold=0.03:ratio=5:attack=30:release=350[d];[d][v]amix=inputs=2:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000','-t',str(DUR),'build/mix.wav'],check=True)
# music-only mix for the version without voice-over
subprocess.run(['ffmpeg','-y','-v','error','-i','build/audio.wav','-af','loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000','-t',str(DUR),'build/music.wav'],check=True)
