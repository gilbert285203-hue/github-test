"""Original score and effects, synthesised from scratch (no samples, no licensing)."""
import numpy as np, wave, os
SR,DUR=48000,43.0; n=int(SR*DUR); rng=np.random.default_rng(7); L=np.zeros(n); R=np.zeros(n)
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
CH=[(45,[57,60,64,71]),(41,[57,60,65,69]),(48,[55,60,64,67]),(43,[55,59,62,69])]
b=0
while b*bar<DUR:
    at=b*bar; root,ns=CH[b%4]
    for i,m in enumerate(ns): add(pad(m,bar+.6),at,.028,(i-1.5)/3)
    if b>=1:
        for k in (0,1.5,2.5): add(tone(root-0,.9,4,(1,.4)),at+k*beat,.17)
    for k in range(8):
        if b>=1 or k%2==0: add(tone(ns[(k*3)%4]+12,1.2,5),at+k*beat/2,.05,.5 if k%2 else -.5)
    if 2<=b<15:
        for k in range(4):
            t=np.arange(int(.25*SR))/SR
            if k%2==0: add(np.sin(2*np.pi*(48*t+5*(1-np.exp(-t*35))))*np.exp(-t*14),at+k*beat,.32)
            h=np.diff(rng.standard_normal(int(.06*SR)),prepend=0)*np.exp(-np.arange(int(.06*SR))/SR*70); add(h,at+(k+.5)*beat,.022,.2)
    b+=1
# wind bed: loud at the open, in the strait scene, gone when the wind stops
t=np.arange(n)/SR; env=np.interp(t,[0,3,6,10,12,17,18,37,39.5,43],[.16,.09,.05,.07,.14,.12,.03,.04,.0,.0])*(1+.35*np.sin(t*1.3))
L+=band(DUR,150,900)*env; R+=band(DUR,150,900)*env
for s in (5,10.5,17.5,25.5,32.5,37.5):   # transitions
    w=band(.8,500,5000); x=np.linspace(0,1,len(w)); add(w*np.sin(np.pi*x)**2,s-.3,.16)
for i in range(16): add(tone(76+[0,3,5,7,10][i%5],.3,14),10.5+3.8+i*.07,.05,(i%10-4.5)/6)
for s,m in((2.0,64),(2.3,67),(22.5,76),(22.85,83),(34.3,79),(35,84)): add(tone(m,1.5,3.5),s,.12)
for i in range(4): add(tone(72+i*4,.6,7),40.3+i*.3,.1)
mix=np.stack([L,R],1); fade=np.minimum(1,(DUR-t)/1.2)*np.minimum(1,t/.05); mix*=fade[:,None]
mix=np.tanh(mix/np.abs(mix).max()*1.5); mix*=.84/np.abs(mix).max()
os.makedirs('build',exist_ok=True)
with wave.open('build/audio.wav','wb') as w: w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype('<i2').tobytes())
