"""Original score and effects, synthesised from scratch (no samples, no licensing)."""
import numpy as np, wave, os, subprocess
SR,DUR=48000,59.5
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
CH=[(38,[57,62,66,69]),(45,[57,61,64,69]),(47,[54,59,62,66]),(43,[55,59,62,67])]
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
t=np.arange(n)/SR; env=np.interp(t,[0,34,35.5,50,59.5],[.09,.09,.04,.03,.08])*(1+.5*np.sin(t*1.1))  # waves
L+=band(DUR,150,1400)*env; R+=band(DUR,150,1400)*env
for s in (6,13.5,20,29,35,42.5,50):   # transitions
    w=band(.8,500,5000); x=np.linspace(0,1,len(w)); add(w*np.sin(np.pi*x)**2,s-.3,.13)
u=np.arange(int(1.2*SR))/SR; add(np.sin(2*np.pi*(42*u+7*(1-np.exp(-u*18))))*np.exp(-u*4),.02,.75)   # opening hit
for i in range(18): add(tone(62+i,.14,24),.05+1.25*(1-(1-i/18)**.45),.07,-.3)   # storeys stacking up
for k in range(10):                                                              # pile hammer, softer once the bubbles are on
    g=.42 if k<4 else .24; u=np.arange(int(.5*SR))/SR
    add(np.sin(2*np.pi*(62*u+4*(1-np.exp(-u*40))))*np.exp(-u*12),6.8+k*.5,g); add(tone(50,.5,14,(1,.6,.5)),6.8+k*.5,g*.25)
bub=np.interp(t,[0,8.2,9,13,13.7,59.5],[0,0,.05,.05,0,0]); L+=band(DUR,700,3500)*bub; R+=band(DUR,700,3500)*bub
for i in range(20): add(tone(74+[0,2,4,7,9][i%5]+12*(i//10),.2,16),35.6+i*.13,.03,(i%3-1)*.5)  # turbines appearing
for s,m in((.35,81),(1.4,86),(3.7,78),(17,62),(17.2,74),(23.5,69),(24.7,71),(25.5,74),(26.2,76),(26.9,78),(27.2,86),(32,81),(32.4,86),(38.2,78),(38.8,83),(43.3,69),(44.1,71),(44.9,78),(46.6,62),(50.6,74),(51,76),(51.4,78),(51.8,81),(55.3,88),(55.45,92),(56.3,85),(56.45,88)): add(tone(m,1.5,3.5),s,.1)
mix=np.stack([L,R],1); fade=np.minimum(1,(DUR-t)/1.2)*np.minimum(1,t/.05); mix*=fade[:,None]
mix=np.tanh(mix/np.abs(mix).max()*1.5); mix*=.84/np.abs(mix).max()
os.makedirs('build',exist_ok=True)
with wave.open('build/audio.wav','wb') as w: w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype('<i2').tobytes())
# music-only mix for the version without voice-over
subprocess.run(['ffmpeg','-y','-v','error','-i','build/audio.wav','-af','loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000','-t',str(DUR),'build/music.wav'],check=True)
