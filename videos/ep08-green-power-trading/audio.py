"""Original score and effects, synthesised from scratch (no samples, no licensing)."""
import numpy as np, wave, os, subprocess
SR,DUR=48000,59.7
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
CH=[(40,[56,59,64,68]),(45,[57,61,64,69]),(37,[56,61,64,68]),(47,[54,59,63,66])]
b=0
while b*bar<DUR:
    at=b*bar; root,ns=CH[b%4]
    for i,m in enumerate(ns): add(pad(m,bar+.6),at,.028,(i-1.5)/3)
    if b>=0:
        for k in (0,1.5,2.5): add(tone(root-0,.9,4,(1,.4)),at+k*beat,.17)
    for k in range(8):
        if True: add(tone(ns[(k*3)%4]+12,1.2,5),at+k*beat/2,.05,.5 if k%2 else -.5)
    if b<DUR/bar-2:
        for k in range(4):
            t=np.arange(int(.25*SR))/SR
            if k%2==0: add(np.sin(2*np.pi*(48*t+5*(1-np.exp(-t*35))))*np.exp(-t*14),at+k*beat,.32)
            h=np.diff(rng.standard_normal(int(.06*SR)),prepend=0)*np.exp(-np.arange(int(.06*SR))/SR*70); add(h,at+(k+.5)*beat,.022,.2)
    b+=1
t=np.arange(n)/SR
u=np.arange(int(1.2*SR))/SR; add(np.sin(2*np.pi*(44*u+7*(1-np.exp(-u*18))))*np.exp(-u*4),.02,.75)   # opening hit
w=band(2.6,400,4200); x=np.linspace(0,1,len(w)); add(w*np.minimum(1,x*40)*(1-x)**1.2*(1+.4*np.sin(x*90)),0,.3)   # pouring water
add(tone(64,1.2,4),.55,.16); add(tone(76,1.2,4),.55,.14); add(tone(83,1.4,3.5),1.7,.16)
for s in (3.2, 7.2, 12.7, 18.7, 25.7, 31.2, 37.2, 43.7, 50.7):   # transitions
    w=band(.8,500,5000); x=np.linspace(0,1,len(w)); add(w*np.sin(np.pi*x)**2,s-.3,.13)
for i in range(16): add(tone(76+[0,2,4,7,9][i%5],.15,22),7.7+i*.13,.03,(i%3-1)*.5)   # meter counting up
for s in (27.6,29.1,30.6):                                        # auction gavel
    u=np.arange(int(.2*SR))/SR; add(np.sin(2*np.pi*190*u)*np.exp(-u*45)+.5*np.sin(2*np.pi*430*u)*np.exp(-u*70),s,.3,.3)
for s,m in((8.7,83),(8.9,88),(12.8,80),(13.5,76),(18.8,80),(20.3,76),(21.3,73),(22,83),(25.8,81),(26.7,80),(31.3,80),(31.7,83),(37,76),(39.3,83),(40.2,73),(44.4,76),(45.6,80),(45.9,83),(46.5,88),(49.9,76),(50.2,78),(50.5,80),(50.8,83),(53,80),(54.4,88),(54.55,92),(55.4,85),(55.55,88)): add(tone(m,1.5,3.5),s+1.2,.1)
mix=np.stack([L,R],1); fade=np.minimum(1,(DUR-t)/1.2)*np.minimum(1,t/.05); mix*=fade[:,None]
mix=np.tanh(mix/np.abs(mix).max()*1.5); mix*=.84/np.abs(mix).max()
os.makedirs('build',exist_ok=True)
with wave.open('build/audio.wav','wb') as w: w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype('<i2').tobytes())
# music-only mix for the version without voice-over
subprocess.run(['ffmpeg','-y','-v','error','-i','build/audio.wav','-af','loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000','-t',str(DUR),'build/music.wav'],check=True)
