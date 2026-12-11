import numpy as np, wave
SR=44100; DUR=73.5; N=int(SR*DUR)
L=np.zeros(N); R=np.zeros(N)
rng=np.random.default_rng(4)
def add(buf,start,sig,vol=1.0,pan=0.0):
    i=int(start*SR)
    if i>=N: return
    sig=sig[:N-i]
    l=vol*(1-max(0,pan)); r=vol*(1+min(0,pan))
    buf[0][i:i+len(sig)]+=sig*l; buf[1][i:i+len(sig)]+=sig*r
B=(L,R)
def t_(d): return np.arange(int(d*SR))/SR
def env(n,a=.005,d=.1,s=.6,r=.1):
    e=np.ones(n); na=int(a*SR); nd=int(d*SR); nr=int(r*SR)
    e[:na]=np.linspace(0,1,max(na,1));
    if nd>0 and na+nd<n: e[na:na+nd]=np.linspace(1,s,nd); e[na+nd:]=s
    if nr>0 and nr<n: e[-nr:]*=np.linspace(1,0,nr)
    return e
def tone(f,d,wave_='tri',a=.005,dec=.1,s=.6,r=.08):
    t=t_(d); ph=2*np.pi*f*t
    if wave_=='sin': x=np.sin(ph)
    elif wave_=='sq': x=np.sign(np.sin(ph))*.6
    elif wave_=='saw': x=2*((f*t)%1)-1
    else: x=2*np.abs(2*((f*t)%1)-1)-1
    return x*env(len(t),a,dec,s,r)
def kick(vol=1):
    t=t_(.28); f=45+110*np.exp(-t*28); ph=2*np.pi*np.cumsum(f)/SR
    return np.sin(ph)*np.exp(-t*11)*vol
def snare(vol=1):
    t=t_(.22); n=rng.standard_normal(len(t)); return (n*np.exp(-t*22)*.7+np.sin(2*np.pi*190*t)*np.exp(-t*30)*.5)*vol
def hat(vol=1,open_=False):
    d=.18 if open_ else .05; t=t_(d); n=np.diff(rng.standard_normal(len(t)+1)); return n*np.exp(-t*(18 if open_ else 70))*vol*.5
def lp(x,k):
    return np.convolve(x,np.ones(k)/k,mode='same')
def breath(d=.4,vol=1,center=1500):
    t=t_(d); n=rng.standard_normal(len(t)); n=n-lp(n,int(SR/center)*2); x=lp(n,6)
    e=np.minimum(t/.03,1)*np.exp(-t*7); return x*e*vol*1.6
def whoosh(d=.5,vol=1,up=True):
    t=t_(d); n=rng.standard_normal(len(t)); x=lp(n,40)*3; f=np.linspace(0,1,len(t)); e=np.sin(np.pi*f)**1.5
    return x*e*vol
def riser(d,vol=1):
    t=t_(d); n=rng.standard_normal(len(t)); f=np.linspace(0,1,len(t))
    tonal=np.sin(2*np.pi*(180+700*f**2)*t)*.3
    return (n*.25*f**2+tonal*f)*vol
def ding(f,d=1.2,vol=1):
    t=t_(d); return (np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*2.01*t))*np.exp(-t*3)*vol

BPM=120; beat=60/BPM
roots=[110,87.31,130.81,98.0]
chords=[[220,261.63,329.63],[174.61,220,261.63],[261.63,329.63,392],[196,246.94,293.66]]
def bar_of(t): return int(t//(beat*4))%4

# sections (start,end,level)
def lvl(t):
    if t<4: return 0
    if t<23.5: return 1
    if t<43: return 3
    if t<47.5: return 1
    if t<50.5: return 2
    if t<58: return 4
    if t<62: return 0
    if t<69: return 5
    return 4
beats=np.arange(0,DUR,beat)
for bi,tb in enumerate(beats):
    lv=lvl(tb); bar=bar_of(tb); k=bi%4
    if lv==0 and tb>=58: # heartbeat
        if k in (0,1): add(B,tb,kick(.6)*(1+bi%2*0.0),1)
        continue
    if lv>=1:
        # bass
        if lv>=1:
            f=roots[bar]*(2 if k%2 else 1)
            add(B,tb,tone(f,beat*.9,'sq',.003,.1,.5,.05),.22*(1 if lv>1 else .8))
    if lv>=1 and k in (0,2) and lv<3: add(B,tb,kick(.5),.9)
    if lv>=3:
        add(B,tb,kick(1),1)
        if k in (1,3): add(B,tb,snare(.9),.8)
        add(B,tb,hat(.8),.5); add(B,tb+beat/2,hat(.9,True),.45)
        if lv>=4:
            for q in (.25,.75): add(B,tb+q*beat,hat(.6),.35)
    if lv==2:
        add(B,tb,snare(.7),.6)
        for q in (.25,.5,.75): add(B,tb+q*beat,snare(.5),.35)
    if lv==1 and k in (1,3): add(B,tb,hat(.8),.4)
    # arp / lead
    ch=chords[bar]
    if lv>=1:
        for q in range(4 if lv<3 else 8):
            n=ch[(q+ (bi%2))%3]*(2 if lv>=3 and q%4==3 else 1)
            st=tb+q*beat/(4 if lv<3 else 8)*(1 if lv<3 else 1)*(1 if lv>=3 else 1)
            if lv<3: st=tb+q*beat/4
            add(B,st,tone(n,beat/ (4 if lv<3 else 8)*1.5,'tri',.002,.05,.4,.05),.16 if lv<3 else .14,pan=(-.3 if q%2 else .3))
    if lv==5:
        for n in ch: add(B,tb,tone(n,beat*.95,'saw',.02,.1,.7,.1),.07)
        add(B,tb,tone(ch[2]*2 if k%2 else ch[0]*2,beat*.5,'sq',.003,.1,.5,.05),.1)
        add(B,tb,kick(1.1),1.1)
    if lv==4 and tb>=69:
        for n in ch: add(B,tb,tone(n,beat*.95,'saw',.02,.1,.7,.1),.05)
# riser 58-62, boom at 62
add(B,58,riser(4,1),.8)
add(B,62,kick(1.6),1.3); add(B,62,np.sin(2*np.pi*40*t_(1.8))*np.exp(-t_(1.8)*2.2),1.2); add(B,62,whoosh(1.2,1),.9)
# cymbal at 62
t=t_(1.6); add(B,62,np.diff(rng.standard_normal(len(t)+1))*np.exp(-t*2.5),.4)
# huss reps
HUSS=[26,27,28,32,33,34,39,40,41,55.5,56.5,57.5]
for h in HUSS:
    add(B,h,breath(.4,1,1400),.9); add(B,h,kick(.9),1.0)
    add(B,h,tone(220,.12,'sq',.002,.05,.5,.04),.18)
# countdown
for i,h in enumerate([47.5,48.5,49.5]):
    add(B,h,kick(1),1); add(B,h,tone(440*(1.12**i),.25,'sq',.003,.1,.5,.1),.22)
add(B,50.5,whoosh(.7,1),1.0); add(B,50.5,kick(1.3),1.2); add(B,50.5,tone(880,.5,'sq',.003,.2,.4,.2),.25)
# cuts: whooshes / hits
for c in [4,6.5,11,14.5,20.5,23.5,29.5,36,43,45.5,47.5,58,65,69]:
    add(B,c-.25,whoosh(.35,1),.55)
# chad swoop, collapse thud, pickup squeak
add(B,8.2,whoosh(1.5,1),.8); add(B,28.6,kick(1.3),1.0); add(B,28.6,breath(.5,1,500),.5)
for tt in [19.6]: add(B,tt,tone(900,.12,'sin',.002,.05,.5,.05),.2); add(B,tt+.1,tone(1300,.1,'sin',.002,.05,.5,.05),.2)
# smoke ring chimes
for i,tt in enumerate([69.6,70.05,70.5]): add(B,tt,ding([784,988,1175][i],1.3,1),.35)
# final chord tail
for n in [220,261.63,329.63,440]: add(B,69,tone(n,4.4,'saw',.05,.3,.6,1.5),.05)
add(B,72.6,whoosh(.9,1),.4)
# master
M_=np.stack([L,R],1)
peak=np.max(np.abs(M_)); M_=np.tanh(M_/peak*1.4)*.85
fade=np.minimum(1,(DUR-np.arange(N)/SR)/1.0); M_*=fade[:,None]
pcm=(M_*32767).astype(np.int16)
with wave.open('music.wav','wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
print('ok',peak)
