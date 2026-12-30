"""Original score and effects, synthesised from scratch (no samples, no licensing)."""
import numpy as np, wave, os, subprocess
SR,DUR=48000,45.0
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
CH=[(45,[57,60,64,69]),(48,[55,60,64,67]),(43,[55,59,62,67]),(41,[57,60,65,69])]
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
t=np.arange(n)/SR; env=np.interp(t,[0,1.8,2.2,5.5,7,13,14.5,20,21.5,27,28.5,31,34,36.5,38,45],[.05,.05,.12,.10,.06,.06,.02,.02,.06,.05,.08,.30,.38,.34,.03,.03])*(1+.3*np.sin(t*1.9))  # wind, swelling into the typhoon
L+=band(DUR,120,900)*env; R+=band(DUR,120,900)*env
for s in (6.2,14.2,20.7,28,37.5):   # transitions
    w=band(.8,500,5000); x=np.linspace(0,1,len(w)); add(w*np.sin(np.pi*x)**2,s-.3,.13)
for i in range(7): add(tone(67+[0,2,4,7,9,12,16][i],.6,8),2.45+i*.13,.09)     # cubes stacking
for a,g in((30.6,.5),(34.2,.35)):                                              # thunder
    w=band(2.5,35,160); add(w*np.exp(-np.arange(len(w))/SR*1.6),a,g)
for s,m in((3.3,88),(11.1,79),(11.3,84),(17.6,81),(24.2,79),(31.4,67),(34.6,76),(40.8,79)): add(tone(m,1.5,3.5),s,.11)
mix=np.stack([L,R],1); fade=np.minimum(1,(DUR-t)/1.2)*np.minimum(1,t/.05); mix*=fade[:,None]
mix=np.tanh(mix/np.abs(mix).max()*1.5); mix*=.84/np.abs(mix).max()
os.makedirs('build',exist_ok=True)
with wave.open('build/audio.wav','wb') as w: w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype('<i2').tobytes())
# music-only mix for the version without voice-over
subprocess.run(['ffmpeg','-y','-v','error','-i','build/audio.wav','-af','loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000','-t',str(DUR),'build/music.wav'],check=True)
