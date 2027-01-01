"""Original score and effects, synthesised from scratch (no samples, no licensing)."""
import numpy as np, wave, os, subprocess
SR,DUR=48000,65.2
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
CH=[(41,[57,60,65,69]),(43,[55,59,62,67]),(45,[57,60,64,69]),(48,[55,60,64,67])]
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
t=np.arange(n)/SR; env=np.interp(t,[0,6,6.5,20,21,27,28.5,35,37,44,65.2],[.07,.07,.02,.02,.06,.06,.05,.05,.02,.03,.04])*(1+.25*np.sin(t*2.1))  # wind, then liquid and gas flowing
L+=band(DUR,150,1000)*env; R+=band(DUR,150,1000)*env
for s in (6,12.5,19.8,27.8,35.8,44,49.5,56.7):   # transitions
    w=band(.8,500,5000); x=np.linspace(0,1,len(w)); add(w*np.sin(np.pi*x)**2,s-.3,.13)
for i in range(12): add(tone(84+(i*5)%9,.25,16),2.5+i*.25,.035,.6 if i%2 else -.6)      # overflow drips
for i in range(7): add(tone(65+[0,2,4,7,9,12,14][i],.5,8),13.5+i*.36,.06)               # charging up
for i in range(7): add(tone(79-[0,2,4,7,9,12,14][i],.5,8),16.9+i*.36,.045)              # discharging
for i in range(14): add(tone(72+rng.integers(0,12),.2,18),28.8+i*.2,.03,(i%3-1)*.6)     # bubbles
for i in range(7): add(tone(67+[0,2,4,7,9,12,16][i],.5,9),52.6+i*.2,.06)              # containers arriving
for s,m in((7,76),(8.2,79),(9.3,84),(24,72),(25.2,84),(32,79),(39.6,81),(41.2,84),(45,76),(47,88),(50.3,77),(52.2,84),(57.8,77),(58.2,79),(58.6,84),(61,81)): add(tone(m,1.5,3.5),s,.1)
mix=np.stack([L,R],1); fade=np.minimum(1,(DUR-t)/1.2)*np.minimum(1,t/.05); mix*=fade[:,None]
mix=np.tanh(mix/np.abs(mix).max()*1.5); mix*=.84/np.abs(mix).max()
os.makedirs('build',exist_ok=True)
with wave.open('build/audio.wav','wb') as w: w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype('<i2').tobytes())
# music-only mix for the version without voice-over
subprocess.run(['ffmpeg','-y','-v','error','-i','build/audio.wav','-af','loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000','-t',str(DUR),'build/music.wav'],check=True)
