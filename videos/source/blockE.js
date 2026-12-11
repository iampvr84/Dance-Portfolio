// ================= ELF FOREST STORY (73.5 s) =================
const Hb=8;
const ACOLS=['#e85d75','#59a6e8','#6ccf6c','#f2c94c','#b07cf0'];
const chadOpts={shirt:'#2b2b3a',pants:'#111',hair:'#f0f0f0',hatc:'#1d1d26'};
function makeElf(o={}){const c=makeChar({...o,hair:null});const head=c.userData.head;const skin=o.skin||'#f6c453';
  [-1,1].forEach(s=>{const e=new THREE.Mesh(new THREE.ConeGeometry(.22,1.1,4),PL(skin));e.position.set(s*.85,.15,0);e.rotation.z=-s*(Math.PI/2-.35);e.castShadow=true;head.add(e)});
  const col=o.hatc||'#2f8f4a';
  if(o.nightcap){const nc=new THREE.Mesh(new THREE.ConeGeometry(.75,2.2,6),M(o.nightcap));nc.position.set(.55,1.25,0);nc.rotation.z=-.9;head.add(nc);box(.45,.45,.45,M('#fff'),1.5,.85,0,head);rbox(1.5,.3,1.5,M('#fff'),0,.62,0,head,.1)}
  else{rbox(1.5,.22,1.5,M(col),0,.62,0,head,.08);const cone=new THREE.Mesh(new THREE.ConeGeometry(.72,1.5,6),M(col));cone.position.set(0,1.4,0);cone.rotation.z=-.12;cone.castShadow=true;head.add(cone);const f=box(.12,.95,.35,M('#fff3b0'),.55,1.35,-.25,head);f.rotation.z=-.5}
  return c}
function makeShroom(sc=1){const g=new THREE.Group();const stemM=new THREE.MeshStandardMaterial({color:'#f3e8d0',roughness:.6,emissive:'#40e0ff',emissiveIntensity:.05});const stem=new THREE.Mesh(new THREE.CylinderGeometry(2.6*sc,3.3*sc,14*sc,16),stemM);stem.position.y=7*sc;stem.castShadow=true;g.add(stem);
  const capM=new THREE.MeshStandardMaterial({color:'#2fb6e8',roughness:.5,emissive:'#25d4ff',emissiveIntensity:.15});
  const cap=new THREE.Mesh(new THREE.SphereGeometry(11*sc,32,16,0,Math.PI*2,0,Math.PI/2),capM);cap.scale.y=.65;cap.position.y=14*sc;cap.castShadow=true;g.add(cap);
  const spM=new THREE.MeshStandardMaterial({color:'#fff',emissive:'#ffffff',emissiveIntensity:.3});
  for(let i=0;i<9;i++){const a=i*2.4,rr=Math.min((3+((i*7)%6))*sc,9*sc);const sp=new THREE.Mesh(new THREE.SphereGeometry(1.2*sc,10,8),spM);sp.position.set(Math.cos(a)*rr,14*sc+Math.sqrt(Math.max(0,1-(rr/(11*sc))**2))*11*sc*.65,Math.sin(a)*rr);sp.scale.y=.35;g.add(sp)}
  const light=new THREE.PointLight('#40e0ff',0,50*sc,1.3);light.position.set(0,12*sc,5*sc);g.add(light);
  g.userData={capM,spM,stemM,light,top:14*sc+11*sc*.65};return g}
const shroomGlow=(s,k)=>{s.userData.capM.emissiveIntensity=.15+k*1.1;s.userData.spM.emissiveIntensity=.3+k*1.5;s.userData.light.intensity=k*260;s.userData.stemM.emissiveIntensity=.05+k*.55};
function makeFlies(scene,n,sx,sy,sz,cx,cz,seed){const r=rng(seed);const a=[];for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.3,.3,.3),new THREE.MeshBasicMaterial({color:i%3?'#fff3a0':'#9dffb0'}));m.userData={x:cx+(r()-.5)*sx,y:1+r()*sy,z:cz+(r()-.5)*sz,p:r()*6};scene.add(m);a.push(m)}return a}
const updFlies=(a,t)=>a.forEach(m=>{const u=m.userData;m.position.set(u.x+Math.sin(t*.8+u.p)*1.6,u.y+Math.sin(t*1.3+u.p)*1,u.z+Math.cos(t*.7+u.p)*1.6);m.scale.setScalar(.6+.5*Math.sin(t*4+u.p*3)**2)});
const zTex=canvasTex(64,64,(g,w,h)=>{g.font='bold 54px Liberation Sans, sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineWidth=8;g.strokeStyle='#223';g.strokeText('Z',w/2,h/2+3);g.fillStyle='#ffe85a';g.fillText('Z',w/2,h/2+3)});
function makeZs(scene){const a=[];for(let i=0;i<3;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:zTex,transparent:true,depthWrite:false}));s.visible=false;scene.add(s);a.push(s)}return a}
function updZs(a,t,base,on){a.forEach((s,i)=>{if(!on){s.visible=false;return}const f=((t*.5+i/3)%1);s.visible=true;s.position.set(base.x+f*1.8,base.y+f*4,base.z);s.scale.setScalar(1+f*1.6);s.material.opacity=Math.sin(f*Math.PI)})}

// ---------- FOREST VILLAGE ----------
const forest=new THREE.Scene();forest.background=new THREE.Color('#3d3f7e');forest.fog=new THREE.Fog('#3d3f7e',90,320);
const hemiF=new THREE.HemisphereLight('#b0b8ff','#40604a',1.0);forest.add(hemiF);
const dirF=new THREE.DirectionalLight('#9fb0ff',1.0);dirF.position.set(-40,60,50);dirF.castShadow=true;Object.assign(dirF.shadow.camera,{left:-90,right:90,top:60,bottom:-30,near:1,far:220});dirF.shadow.mapSize.set(2048,2048);forest.add(dirF);
box(500,1,320,M('#2e6b45'),0,-.5,-80,forest);box(240,.1,6,M('#6a5030'),0,.05,6,forest);
const winF=new THREE.MeshBasicMaterial({color:'#ffd98a'});
const barkM=M('#6b4a2b',{roughness:.9}),leafM=M('#1f5a3a');
function trunk(x,z,h=44){const t=new THREE.Mesh(new THREE.CylinderGeometry(2.4,3.2,h,12),barkM);t.position.set(x,h/2,z);t.castShadow=true;forest.add(t);[[0,0,9],[3,3,7],[-3,2,7]].forEach(([dx,dy,r])=>{const s=new THREE.Mesh(new THREE.SphereGeometry(r,10,8),leafM);s.position.set(x+dx,h+dy,z);forest.add(s)})}
const HOUSEX=[-42,-28,-14,14,28,42];
function treehouse(x,i){trunk(x,-12);
  const wood=M('#8a5a2b');box(9,.6,8,wood,x,11,-6,forest);
  [[-4.3,-2.3],[4.3,-2.3],[-1.5,-2.2],[1.5,-2.2]].forEach(([dx,dz])=>box(.25,1.6,.25,wood,x+dx,11.9,dz,forest));box(9,.2,.25,wood,x,12.7,-2.2,forest);
  const hc=['#c9824a','#b04a5a','#4a7ab0','#6aa84a','#a06ac9','#d9a441'][i%6];
  box(5.5,4,4.2,M(hc),x+1.2,13.3,-9.2,forest);const roof=new THREE.Mesh(new THREE.ConeGeometry(4.6,2.8,4),M('#2f8f4a'));roof.position.set(x+1.2,16.7,-9.2);roof.rotation.y=Math.PI/4;roof.castShadow=true;forest.add(roof);
  const w=new THREE.Mesh(new THREE.PlaneGeometry(1.5,1.5),winF);w.position.set(x+2.4,13.6,-7.05);forest.add(w);
  const l=new THREE.Mesh(new THREE.SphereGeometry(.35,8,6),winF);l.position.set(x-4.3,13,-2.3);forest.add(l);
  [-.6,.6].forEach(d=>box(.14,11,.14,M('#d9c08a'),x+d-3,5.5,-1.9,forest));for(let k=0;k<10;k++)box(1.4,.12,.12,M('#d9c08a'),x-3,.7+k,-1.9,forest)}
HOUSEX.forEach((x,i)=>treehouse(x,i));
[-56,56,-70,70].forEach(x=>trunk(x,-12));
for(let k=0;k<3;k++)[[-42,-28],[-28,-14],[14,28],[28,42]].forEach(([a,b])=>{box((b-a)-9,.2,1.2,M('#8a5a2b'),(a+b)/2,11.1+(k?0:0),-6+(k-1)*0,forest)});
const shroomF=makeShroom(.9);shroomF.position.set(0,0,-12);forest.add(shroomF);
{const r=rng(3);for(let i=0;i<26;i++){const m=makeShroom(.12+r()*.1);m.position.set((r()-.5)*110,0,-4+r()*5);shroomGlow(m,.7);m.userData.light.intensity=0;forest.add(m)}}
const fliesF=makeFlies(forest,100,110,22,40,0,-2,11);
// sleepers
const sleepers=[-42,-28,-14,14,28,42].map((x,i)=>{const c=makeElf({shirt:['#7ad0e8','#e8a0c8','#a0e89a','#f2c94c','#e8e07a','#c0a0f0'][i],hatc:'#fff',nightcap:['#f0a0b0','#a0c0f0','#b0e0a0','#f0d090','#d0a0e0','#a0e0d0'][i],pants:'#556'});c.scale.setScalar(1);forest.add(c);
  const pillow=box(1.8,.5,1.6,M('#fff'),x-3.7,11.55,-3.4,forest);const blanket=box(4.2,1.1,2.4,M(['#6a3fb5','#3f6fb5','#b53f7a','#3fb58a','#b5833f','#b54a3f'][i]),x+.3,11.9,-3.2,forest);
  return{c,x,i,zs:makeZs(forest),chad:x===-14,pillow,blanket}});
const heroV=makeElf({stripes:true});forest.add(heroV);
const heroS=makeElf({stripes:true});forest.add(heroS);

// ---------- CLEARING ----------
const clearing=new THREE.Scene();clearing.background=new THREE.Color('#3d3f7e');clearing.fog=new THREE.Fog('#3d3f7e',80,300);
const hemiC=new THREE.HemisphereLight('#b0b8ff','#40604a',1.0);clearing.add(hemiC);
const dirC=new THREE.DirectionalLight('#9fb0ff',1.0);dirC.position.set(-30,40,40);dirC.castShadow=true;Object.assign(dirC.shadow.camera,{left:-45,right:45,top:40,bottom:-20,near:1,far:150});dirC.shadow.mapSize.set(2048,2048);clearing.add(dirC);
box(400,1,260,M('#2a6b4d'),0,-.5,-60,clearing);
for(let i=-7;i<=7;i++){const t=new THREE.Mesh(new THREE.CylinderGeometry(3,4,50,10),barkM);t.position.set(i*14+(i%2)*3,25,-36-(i%3)*6);clearing.add(t)}
const shroomC=makeShroom(1);shroomC.position.set(0,0,-9);clearing.add(shroomC);
{const r=rng(9);for(let i=0;i<16;i++){const m=makeShroom(.1+r()*.12);m.position.set((r()-.5)*70,0,-14+r()*8);m.userData.light.intensity=0;clearing.add(m);shroomGlow(m,.6);m.userData.light.intensity=0}}
const woodB=M('#9a6a3a');box(38,.5,.5,woodB,0,Hb,-.6,clearing);[-18,18].forEach(x=>box(.8,Hb+.6,.8,woodB,x,(Hb+.6)/2,-.6,clearing));
const sunM=new THREE.Mesh(new THREE.SphereGeometry(8,20,14),new THREE.MeshBasicMaterial({color:'#fff2a0',fog:false}));sunM.position.set(-46,-6,-80);clearing.add(sunM);
const stars=[];{const r=rng(2);for(let i=0;i<80;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.5,.5,.5),new THREE.MeshBasicMaterial({color:'#fff',fog:false}));m.position.set((r()-.5)*200,20+r()*50,-90);clearing.add(m);stars.push(m)}}
const fliesC=makeFlies(clearing,90,60,16,30,0,6,13);
const heroC=makeElf({stripes:true});clearing.add(heroC);
const GX=[-12,-6,6,12,18];
const elvesC=GX.map((x,i)=>{const c=makeElf(i===1?chadOpts:{shirt:ACOLS[i%5],hatc:['#2f8f4a','#2a6aa8','#a82a6a','#2fa88a','#a88a2a'][i],hair:['#222','#7a4b1d','#e8c15a','#222','#a3200f'][i]});clearing.add(c);return{c,x,zs:makeZs(clearing),tf:51.8+i*.55+(i===1?.7:0)}});
const zsHero=makeZs(clearing);
const bannerTex=canvasTex(1024,200,(g,w,h)=>{g.fillStyle='#2f8f4a';g.fillRect(0,0,w,h);g.strokeStyle='#ffd23a';g.lineWidth=14;g.strokeRect(10,10,w-20,h-20);g.fillStyle='#fff';g.font='bold 110px Liberation Sans, sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('DAWN GAMES',w/2,h/2+6)});
const banner=new THREE.Mesh(new THREE.PlaneGeometry(34,6.5),new THREE.MeshBasicMaterial({map:bannerTex,side:THREE.DoubleSide}));banner.position.set(0,24.5,.6);clearing.add(banner);
const shockC=new THREE.Mesh(new THREE.RingGeometry(1,1.4,64),new THREE.MeshBasicMaterial({color:'#7af0ff',transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false}));shockC.rotation.x=-Math.PI/2;shockC.position.set(0,.2,-9);shockC.visible=false;clearing.add(shockC);
const sporeC=[];{const r=rng(17);for(let i=0;i<70;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.4,.4,.4),new THREE.MeshBasicMaterial({color:['#7af0ff','#fff','#ffd84a','#ff9ae0'][i%4],transparent:true}));m.userData={a:r()*6.28,r:3+r()*9,p:r()};m.visible=false;clearing.add(m);sporeC.push(m)}}

// ---------- poses ----------
function hangPose(c,k,face,t,o={}){const phi=lerp(.12,1.12,k);const by=Hb-1.95-2*Math.cos(phi)-2;setFace(c,face);
  pose(c,{al:Math.PI-phi,ar:Math.PI-phi,by:by+(o.by||0),ll:.1+k*.5+Math.sin(t*3)*.05,lr:.1+k*.4,hx:-.25*k+(o.hx||0),hz:Math.sin(t*40)*(o.jit||0)});c.rotation.set(0,0,0)}
const tri=(t,c,w)=>sstep(1-Math.abs(t-c)/w);
const kRep=(t,times,w=.4)=>times.reduce((m,c)=>Math.max(m,tri(t,c,w)),0);
const repsA=[26,27,28],repsB=[31,32,33,34,35];const repsC=[];for(let b=37.5;b<=41.5;b+=.25)repsC.push(b);
const repsG=[51.5,52.5,53.5,54.5,55.5,56.5,57.5];
const allReps=[...repsB,...repsC,...repsG];
const repCount=(t)=>allReps.filter(b=>b<=t).length;

// ---------- timeline ----------
const HUSS=[26,27,28,32,33,34,39,40,41,55.5,56.5,57.5];
const hussCaps=HUSS.map(b=>[b,b+.85,'<span class=y>HUP</span>']);
const caps=[
 [.2,1.7,'In this town,'],[1.7,4,'everyone sleeps in treehouses<br>until <span class=y>noon</span>...'],[4.1,6.5,'...except <span class=y>me.</span>'],
 [6.6,8.3,'Every morning,<br>I\'m up at <span class=y>5 AM</span>.'],[8.3,10.9,'And everyone else?<br><span class=y>Zzz</span>.'],
 [11.1,12.9,'"Why so <span class=y>loud</span>,<br>early bird?"'],[12.9,14.5,'I just kept<br><span class=y>training</span>.'],
 [14.6,16.4,'Then I found a<br><span class=y>giant mushroom</span>.'],[16.5,18.2,'With a branch<br>too high to <span class=y>reach</span>.'],[18.3,19.9,'So I <span class=y>jumped</span>.'],
 [20.6,22.2,'And I wouldn\'t<br><span class=y>let go</span>.'],[22.3,23.5,'I made a<br><span class=y>promise</span>.'],
 [24,25.9,'I couldn\'t do<br><span class=y>one</span> pull-up.'],[29.6,30.7,'Everyone else:<br>still <span class=y>asleep</span>.'],[30.8,31.95,'Day 30:<br><span class=y>five</span> reps.'],[34.9,36,'I didn\'t <span class=y>quit</span>.'],
 [36.1,37.2,'Noon? Not even<br><span class=y>close</span>.'],[37.4,38.95,'Then I couldn\'t<br><span class=y>stop</span>.'],[41.9,43.4,'Before the <span class=y>sun</span><br>was even up.'],
 [43.2,45.4,'Then came the<br><span class=y>Dawn Games</span>.'],[45.6,47.4,'"Pull-ups at<br><span class=y>sunrise</span>?"'],
 [47.5,48.4,'<span class=b>3</span>'],[48.5,49.4,'<span class=b>2</span>'],[49.5,50.4,'<span class=b>1</span>'],[50.5,51.3,'<span class=b><span class=y>GO!</span></span>'],
 [51.4,53.2,'Everyone was<br>still <span class=y>half asleep</span>.'],[53.4,55.2,'Except <span class=y>me</span>.'],
 [58.2,59.8,'My arms were<br><span class=y>shaking</span>.'],[59.9,61.8,'But the <span class=y>mushroom</span>...'],
 [62.3,64.6,'...lit up the<br><span class=y>whole forest</span>.'],
 [65.2,68.8,'Turns out the forest was<br>just waiting for<br><span class=y>someone to start</span>.'],
 [69.2,71,'In this town,<br>everyone sleeps until noon...'],[71,73.5,'...and now nobody<br><span class=y>does.</span>'],
 ...hussCaps];
const tagText=t=>{if(t>=23.5&&t<29.5)return 'DAY 1<br><span class=s>REPS: 0</span>';if(t>=29.5&&t<36)return 'DAY 30<br><span class=s>REPS: '+Math.min(5,repsB.filter(b=>b<=t).length)+'</span>';if(t>=36&&t<43)return 'DAY 100<br><span class=s>REPS: '+(5+repsC.filter(b=>b<=t).length)+'</span>';if(t>=72&&t<73.5)return 'PART 2 &rarr;';return ''};
const CUTS=[4,6.5,11,14.5,20.5,23.5,29.5,36,43,45.5,47.5,50.5,58,62,65,69];
const capEl=document.getElementById('cap'),tagEl=document.getElementById('tag'),flashEl=document.getElementById('flash');let lastCap=-1,lastTag='';
const look=(px,py,pz,tx,ty,tz)=>{camera.position.set(px,py,pz);camera.lookAt(tx,ty,tz)};
const E=(t,b)=>t>b?Math.exp(-(t-b)*7):0;
const pulse=t=>HUSS.reduce((m,b)=>Math.max(m,E(t,b)),0);
function lerp3(a,b,f){return '#'+new THREE.Color(a).lerp(new THREE.Color(b),f).getHexString()}
function applySky(t){let bg,hi,dc,di,sun;
  if(t<23.5){bg='#3d3f7e';hi=1.1;dc='#9fb0ff';di=1.1}
  else if(t<30){bg=lerp3('#3d3f7e','#6b4f98',(t-23.5)/6.5);hi=1.2;dc='#b0a8ff';di=1.3}
  else if(t<37){bg=lerp3('#6b4f98','#d9788f',(t-30)/7);hi=1.4;dc='#ffb3a0';di=1.7}
  else if(t<43){bg=lerp3('#d9788f','#ffb36b',(t-37)/6);hi=1.6;dc='#ffd09a';di=2.1}
  else if(t<62){bg=lerp3('#ffb36b','#ffd9a0',(t-43)/19);hi=1.8;dc='#ffe2b0';di=2.3}
  else{bg=lerp3('#ffd9a0','#8fd8ff',sstep((t-62)/3));hi=1.9;dc='#fff0d0';di=2.4}
  [forest,clearing].forEach(s=>{s.background.set(bg);s.fog.color.set(bg)});hemiF.intensity=hemiC.intensity=hi;dirF.color.set(dc);dirC.color.set(dc);dirF.intensity=dirC.intensity=di;
  sunM.position.y=lerp(-12,24,clamp((t-23.5)/38,0,1));stars.forEach(m=>m.visible=t<30);
  winF.color.set(t>=62?'#fffbe0':'#ffd98a')}
function sleepersUpdate(t,awakeAll){sleepers.forEach(s=>{const c=s.c;const wake=awakeAll||(s.chad&&t>=11&&t<14.5);
  if(!wake){c.rotation.set(0,0,Math.PI/2);c.position.set(s.x+3.2,12.3,-3.4);setFace(c,'sleep');pose(c,{al:.1,ar:.1,by:0});c.userData.hips.rotation.x=0;s.pillow.visible=s.blanket.visible=true;updZs(s.zs,t+s.i,new THREE.Vector3(s.x-3.5,14,-3),true)}
  else{c.rotation.set(0,0,0);c.position.set(s.chad?s.x:s.x+(s.i%2?2:-2),11.3,s.chad?-3.2:-4);updZs(s.zs,t,c.position,false);
    if(s.chad){setFace(c,'smile');pose(c,{al:.1,ar:.1,by:0,hx:.1});c.userData.hips.rotation.x=.25}
    else{const hop=Math.abs(Math.sin(t*8+s.i))*.6;setFace(c,'open');pose(c,{al:2.5+Math.sin(t*9+s.i)*.3,ar:2.5+Math.cos(t*9+s.i)*.3,by:hop});c.userData.hips.rotation.x=0;c.position.y=11.3}
    s.pillow.visible=s.blanket.visible=!awakeAll&&!s.chad?true:false;if(s.chad){s.pillow.visible=s.blanket.visible=true}}})}

function renderFrame(t){
  let scene;camera.fov=45;applySky(t);
  const bE=pulse(t);
  const inForest=t<4||(t>=4&&t<6.5)||(t>=6.5&&t<14.5)||(t>=29.5&&t<30.7)||(t>=36&&t<37.2)||t>=65;
  if(inForest){scene=forest;updFlies(fliesF,t);
    const awakeAll=t>=62;sleepersUpdate(t,awakeAll);
    heroV.visible=false;heroS.visible=false;shroomGlow(shroomF,t>=62?1.3:.5);
    if(t<4){const u=sstep(t/4);look(lerp(-22,12,u),lerp(52,18,u),lerp(66,34,u),lerp(0,2,u),lerp(10,11,u),-10)}
    else if(t<6.5){heroV.visible=true;heroV.position.set(0,0,10);heroV.rotation.set(0,0,0);setFace(heroV,'flat');pose(heroV,{al:.1,ar:.1,hx:.04});look(0,4.9,lerp(13.5,10.8,(t-4)/2.5)+10-0,0,4.9,10)}
    else if(t<14.5){heroV.visible=true;
      const xh=t<11?lerp(-34,-14.6,sstep((t-6.5)/4.5)):-14.6;heroV.position.set(xh,0,6);heroV.rotation.y=t<11?Math.PI/2:0.5;
      if(t<11){setFace(heroV,'flat');const s=t*9,u=heroV.userData;pose(heroV,{al:.1,ar:.1,ll:Math.sin(s)*.6,lr:-Math.sin(s)*.6,alx:-Math.sin(s)*.5,arx:Math.sin(s)*.5})}
      else{setFace(heroV,'flat');pose(heroV,{al:.1,ar:.1,hx:-.5})}
      if(t<11)look(xh+2,5.5,28,xh+1.5,6.2,0);
      else{camera.fov=56;look(-18.5,2.6,20,-14.3,7,-1)}}
    else{ // aerial finale + inserts
      if(t>=29.5&&t<30.7){look(-7,9,26,-7,11.5,-5)}
      else if(t>=36&&t<37.2){look(9,9,26,9,11.5,-5)}
      else{heroS.visible=true;const top=shroomF.userData.top;
        heroS.position.set(0,top,-12);heroS.rotation.set(0,0,0);heroS.scale.setScalar(1.15);setFace(heroS,'open');pose(heroS,{al:2.7,ar:2.7,by:Math.abs(Math.sin(t*6))*.25});
        if(t<69){const u=(t-65)/4;look(lerp(-50,2,sstep(u)),lerp(24,22,u),lerp(44,38,u),0,lerp(14,16,u),-12)}
        else{look(lerp(7,3,(t-69)/4.5),top+2.2,lerp(4,.5,(t-69)/4.5),0,top+3.6,-12)}
        if(t<62)heroS.visible=false}}
    stars; }
  else{scene=clearing;updFlies(fliesC,t);
    const hs=heroC;hs.visible=true;elvesC.forEach(e=>{e.c.visible=false;updZs(e.zs,t,e.c.position,false)});updZs(zsHero,t,hs.position,false);
    banner.visible=false;shockC.visible=false;sporeC.forEach(m=>m.visible=false);hs.rotation.set(0,0,0);hs.position.set(0,0,0);
    const glowBase=Math.min(.15+repCount(t)*.03,.6);
    let gl=glowBase;if(t>=58&&t<62)gl=lerp(glowBase,1.6,sstep((t-58.5)/3));if(t>=62)gl=1.7;shroomGlow(shroomC,t<23.5?.35:gl);
    if(t<23.5){ // discovery
      if(t<16.5){hs.visible=false;look(0,3,lerp(24,19,(t-14.5)/2),0,lerp(9,11,(t-14.5)/2),-9)}
      else if(t<18.3){const x=lerp(-14,0,sstep((t-16.5)/1.8));hs.position.set(x,0,0);hs.rotation.y=t<18?Math.PI/2*(1-sstep((t-17.6)/.4)):0;setFace(hs,'flat');pose(hs,{al:.1,ar:.1,ll:Math.sin(t*9)*(x<0?.6:0),lr:-Math.sin(t*9)*(x<0?.6:0),hx:-.3});look(0,6,28,0,8,0)}
      else if(t<20.5){const a=sstep((t-18.4)/.6);const jump=Math.sin(Math.PI*clamp((t-18.5)/.7,0,1))*1.2;setFace(hs,'angry');const phi=.12;
        pose(hs,{al:lerp(.1,Math.PI-phi,a),ar:lerp(.1,Math.PI-phi,a),by:lerp(0,Hb-1.95-2*Math.cos(phi)-2,sstep((t-18.8)/.4))+jump*(1-sstep((t-19.2)/.3)),hx:-.3*(1-a)});
        look(0,7,lerp(22,16,(t-18.3)/2),0,7.5,0)}
      else{hangPose(hs,0,t<22.2?'smile':'angry',t);look(0,Hb-2.5,lerp(13,9,(t-20.5)/3),0,Hb-3,0)}
    }
    else if(t<43){ // montage
      let k=0,face='angry',cam;
      if(t<29.5){k=kRep(t,repsA,.4)*.35;if(t>28.6){/*dropped*/}}
      else if(t<36)k=kRep(t,repsB,.4);else k=kRep(t,repsC,.11);
      const hu=HUSS.some(b=>t>b-.03&&t<b+.5);if(hu)face='open';
      if(t<29.5&&t>28.6){const f=t-28.6;const fall=Math.min(2.07,15*f*f);setFace(hs,'sad');pose(hs,{al:.1,ar:.1,hx:.1});hs.position.y=-fall;
        if(fall>=2.07){const r=sstep((t-28.95)/.3);hs.rotation.x=-1.4*r;hs.position.y=-2.07+.6*r}}
      else hangPose(hs,k,face,t,{jit:t<29.5?.04:.0});
      if(t<29.5)look(0+Math.sin(t*90)*bE*.25,Hb-1+Math.cos(t*80)*bE*.25,18,0,Hb-2,0);
      else if(t<36)look(-9+Math.sin(t*90)*bE*.25,3+Math.cos(t*80)*bE*.25,14,0,Hb-1,0);
      else look(0+Math.sin(t*90)*bE*.25,Hb-1.2+Math.cos(t*80)*bE*.25,lerp(15,10,(t-37.2)/5.8),0,Hb-1.6,0);
      camera.fov=45-bE*7;
    }
    else if(t<58){ // dawn games
      banner.visible=true;const race=t>=50.5,u=Math.max(0,t-50.5);
      const kh=race?kRep(t,repsG,.4):0;hangPose(hs,kh,t<50.5?'smile':(t>=55.5&&t<58?'open':'angry'),t,{jit:0});
      elvesC.forEach((e,i)=>{const c=e.c;c.visible=true;c.rotation.set(0,0,0);c.position.set(e.x,0,0);
        if(t<e.tf){const k=race?Math.max(0,Math.sin((t-50.5)*3+i)*.25):0;hangPose(c,k,race&&u>.9?'sleep':'smile',t,{hx:race?.2*u/2:0});if(race&&u>1.3)setFace(c,'sleep');updZs(e.zs,t,new THREE.Vector3(e.x+1,Hb+1,0),race&&u>1.3)}
        else{const f=t-e.tf;const fall=Math.min(2.07,15*f*f);setFace(c,'sleep');pose(c,{al:.1,ar:.1,hx:.1});c.position.y=-fall;if(fall>=2.07){const r=sstep((f-.2)/.3);c.rotation.x=-1.4*r;c.position.y=-2.07+.6*r;c.position.z=0}updZs(e.zs,t,new THREE.Vector3(e.x,2.5,1),fall>=2.07)}});
      if(t<45.5){const k=(t-43)/2.5;const x=lerp(-24,26,k);look(x-14,7.5,18,x,7.5,0)}
      else if(t<47.5){look(-10.5,7.6,7.5,-6.2,7.8,0)}
      else if(t<50.5){const k=(t-47.5)/3;look(lerp(-3,0,k),Hb-1.5,lerp(15,12,k),0,Hb-1.8,0)}
      else if(t<53.4){camera.fov=64;look(3,7,13,3,7.6,0)}
      else{camera.fov=50-bE*7;const sh=bE*.25;look(Math.sin(t*90)*sh,Hb-1+Math.cos(t*80)*sh,lerp(15,11,(t-53.4)/4.6),0,Hb-1.5,0)}
    }
    else{ // reveal
      banner.visible=false;elvesC.forEach((e,i)=>{const c=e.c;c.visible=true;
        if(t<62){c.position.set(e.x,.6-.0,0);c.rotation.set(-1.4,0,0);setFace(c,'sleep');pose(c,{al:.1,ar:.1});updZs(e.zs,t,new THREE.Vector3(e.x,2.5,1),true)}
        else{c.rotation.set(0,0,0);c.position.set(e.x,0,1.5+Math.abs(i-2)*0);updZs(e.zs,t,c.position,false);const hop=Math.abs(Math.sin(t*8+i))*.7;setFace(c,'open');pose(c,{al:2.5+Math.sin(t*9+i)*.3,ar:2.5+Math.cos(t*9+i)*.3,by:hop});c.userData.hips.position.y=2+hop}});
      if(t<62){hangPose(hs,.85,t<59.9?'nervous':'open',t,{jit:.05});camera.fov=62;look(0,Hb+.8,lerp(22,17,(t-58)/4),0,11.5,-5)}
      else{const k=sstep((t-62.2)/1.5);setFace(hs,'open');pose(hs,{al:1.5,ar:1.5,by:k*4+Math.sin(t*3)*.2,ll:.1,lr:.1});hs.position.y=0;hs.rotation.y=Math.sin(t*1.5)*.4*k;
        shockC.visible=true;const a=t-62;shockC.scale.setScalar(1+a*26);shockC.material.opacity=Math.max(0,.8*(1-a/3));
        sporeC.forEach((m,i)=>{const f=((t-62)*.35+m.userData.p)%1;m.visible=true;m.position.set(Math.cos(m.userData.a+t*.5)*(m.userData.r*(.5+f)),12+f*22,-9+Math.sin(m.userData.a+t*.5)*m.userData.r*(.5+f));m.material.opacity=1-f});
        camera.fov=56;const kk=sstep((t-62)/3);look(0,lerp(10,13,kk),lerp(36,30,kk),0,lerp(12,14,kk),-4)}
    }
  }
  // overlays
  let ci=caps.findIndex(c=>t>=c[0]&&t<c[1]);
  if(ci!==lastCap){capEl.innerHTML=ci>=0?caps[ci][2]:'';lastCap=ci}
  if(ci>=0){const k=clamp((t-caps[ci][0])/.18,0,1);const s=.7+.3*(1-Math.pow(1-k,3))+Math.sin(k*Math.PI)*.08;capEl.style.transform=`scale(${s})`;capEl.style.opacity=k}
  const tg=tagText(t);if(tg!==lastTag){tagEl.innerHTML=tg;lastTag=tg}tagEl.style.opacity=tg?1:0;
  let fl=0;CUTS.forEach(c=>{if(t>c&&t<c+.35)fl=Math.max(fl,.85*Math.exp(-(t-c)*14))});
  if(t>62&&t<63.6)fl=Math.max(fl,1*Math.exp(-(t-62)*2.2));
  flashEl.style.opacity=fl;
  camera.updateProjectionMatrix();
  renderer.render(scene,camera);
}
window.renderFrame=renderFrame;window.ready=true;
</script></body></html>
