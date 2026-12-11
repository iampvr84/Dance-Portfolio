// ================= WIZARD ACADEMY STORY (73.5 s) =================
const gy=()=>0;
const chadOpts={shirt:'#1c1c22',pants:'#111',hair:'#f0f0f0',hatc:'#1d1d26',band:'#d93a2b',cape:'#15151c'};
const ACOLS=['#e85d75','#59a6e8','#6ccf6c','#f2c94c','#b07cf0'];
function wizHat(c,col='#5b2a8c',band='#ffd23a',h=1.9){const head=c.userData.head;
  box(2.2,.14,2.2,M(col),0,.68,0,head);
  const cone=new THREE.Mesh(new THREE.ConeGeometry(.8,h,6),M(col));cone.position.set(0,.68+h/2,0);cone.rotation.z=.1;cone.castShadow=true;head.add(cone);
  box(1.55,.2,1.55,M(band),0,.8,0,head)}
function makeWiz(o={}){const c=makeChar(o);wizHat(c,o.hatc,o.band);c.userData.cape=box(2.1,2.7,.16,M(o.cape||'#4b2a7a'),0,.8,-.6,c.userData.hips);return c}
function makeWand(c){const arm=c.userData.armR;const w=box(.14,.14,1.9,M('#6b4423'),0,-1.95,.95,arm);const tip=new THREE.Mesh(new THREE.SphereGeometry(.22,10,8),new THREE.MeshBasicMaterial({color:'#fff2a8'}));tip.position.set(0,-1.95,1.95);arm.add(tip);return tip}
function makeMop(){const g=new THREE.Group();box(.22,5,.22,M('#a9753a'),0,2.5,0,g);const head=new THREE.Group();g.add(head);
  box(2,.5,1,M('#ece7d3'),0,.3,0,head);for(let i=-4;i<=4;i++)box(.16,.5,.9,M('#f6f2e2'),i*.22,0,0,head);box(2,.16,.5,M('#888'),0,.62,0,head);
  const mats=[];g.traverse(m=>{if(m.material&&m.material.emissive)mats.push(m.material)});g.userData.mats=mats;return g}
const mopGlow=(g,k)=>g.userData.mats.forEach(m=>{m.emissive.set('#ffd84a');m.emissiveIntensity=k*1.3});
function makeRideMop(){const g=new THREE.Group();box(.26,.26,6.6,M('#a9753a'),0,0,0,g);const head=new THREE.Group();head.position.set(0,-.1,-3.9);g.add(head);
  box(1.8,.55,1.5,M('#ece7d3'),0,.2,0,head);for(let i=-4;i<=4;i++)box(.16,.9,1.3,M('#f6f2e2'),i*.2,-.45,0,head);
  const mats=[];g.traverse(m=>{if(m.material&&m.material.emissive)mats.push(m.material)});g.userData.mats=mats;return g}
function makeHeroSet(scene){const pivot=new THREE.Group();const ch=makeWiz({stripes:true});pivot.add(ch);const hold=makeMop();ch.add(hold);const ride=makeRideMop();ride.visible=false;pivot.add(ride);scene.add(pivot);return{pivot,ch,hold,ride}}
function standPose(hs,face,x=0,ry=0){const ch=hs.ch;setFace(ch,face);pose(ch,{alx:-1.35,arx:-1.35,al:.1,ar:.1,hx:.04});ch.userData.hips.rotation.x=0;ch.rotation.y=ry;ch.position.y=0;hs.hold.visible=true;hs.hold.position.set(1.5,0,1.7);hs.hold.rotation.set(-.08,0,0);hs.ride.visible=false;hs.pivot.rotation.set(0,0,0);hs.pivot.position.set(x,0,0)}
function scrubPose(hs,s,bE,huss,face,lean=.18){const ch=hs.ch;setFace(ch,huss?'open':face);
  pose(ch,{alx:-1.25+Math.sin(s)*.3,arx:-1.25+Math.sin(s)*.3,al:.1,ar:.1,ll:Math.sin(s*.5)*.5,lr:-Math.sin(s*.5)*.5,hx:.2});
  ch.userData.hips.rotation.x=lean+bE*.3;ch.position.y=0;hs.hold.visible=true;hs.hold.position.set(0,0,2.5+Math.sin(s)*.8+bE*.9);hs.hold.rotation.set(-.5-Math.cos(s)*.15,0,0);hs.ride.visible=false}
function seatPose(hs,face,ry){const ch=hs.ch;setFace(ch,face);pose(ch,{alx:-1.25,arx:-1.25,al:.1,ar:.1,ll:-1.45,lr:-1.45,hx:.05});ch.userData.hips.rotation.x=0;ch.position.y=-1.55;ch.rotation.y=ry;hs.hold.visible=false;hs.ride.visible=true;hs.ride.rotation.y=ry;hs.ride.position.set(0,0,0)}

// ---------- WIZARD TOWN ----------
function tower(x,z,h,col){const g=new THREE.Group();const c=new THREE.Mesh(new THREE.CylinderGeometry(2.6,3,h,10),M('#d8cfee'));c.position.y=h/2;c.castShadow=true;g.add(c);
  const r=new THREE.Mesh(new THREE.ConeGeometry(4.4,h*.55,10),M(col));r.position.y=h+h*.275;r.castShadow=true;g.add(r);
  box(1,1.4,.3,M('#ffe27a',{emissive:'#ffcc33',emissiveIntensity:.9}),0,h*.7,2.9,g);g.position.set(x,0,z);town.add(g)}
[[-24,-26,16,'#6a3fb5'],[24,-26,18,'#3f6fb5'],[-40,-8,13,'#b53f7a'],[42,-6,14,'#3fb58a'],[-12,-46,20,'#6a3fb5'],[14,-48,17,'#b5833f'],[-52,-30,15,'#3f6fb5'],[54,-32,16,'#b53f7a']].forEach(a=>tower(...a));
function makeBroom(){const g=new THREE.Group();box(.2,.2,6,M('#8a5a2b'),0,0,0,g);box(1.3,1.1,2.2,M('#d9b44a'),0,0,-3.6,g);box(.9,.8,.9,M('#a07a2a'),0,0,-2.5,g);return g}
function addWizRider(b,o){const r=makeWiz(o);r.scale.setScalar(.62);r.position.set(0,-.95,.2);b.add(r);const u=r.userData;u.legL.rotation.x=-1.45;u.legR.rotation.x=-1.45;u.armL.rotation.x=-1.2;u.armR.rotation.x=-1.2;setFace(r,'smile');return r}
const flyers=[];const HATC=['#5b2a8c','#2a5b8c','#8c2a5b','#2a8c5b','#8c6a2a'];
for(let i=0;i<8;i++){const b=makeBroom();b.scale.setScalar(1.5);addWizRider(b,{shirt:ACOLS[i%5],hatc:HATC[i%5],hair:['#222','#7a4b1d','#e8c15a'][i%3]});town.add(b);
  flyers.push({d:b,cx:(i%2?8:-8),cz:-18,R:26+i*4.5,h:13+(i%3)*5,w:(i%2?-1:1)*(.3+.05*i),ph:i*1.1})}
const sparkT=[];{const r=rng(5);for(let i=0;i<110;i++){const col=['#ffd84a','#ff7ad9','#6fe3ff','#ffffff'][i%4];const m=new THREE.Mesh(new THREE.BoxGeometry(.4,.4,.4),new THREE.MeshBasicMaterial({color:col}));m.userData={x:(r()-.5)*150,y:4+r()*30,z:-70+r()*100,p:r()*6};town.add(m);sparkT.push(m)}}
const heroSetT=makeHeroSet(town);const chadTB=makeBroom();chadTB.scale.setScalar(1.5);const chadTR=addWizRider(chadTB,chadOpts);town.add(chadTB);
const tTrail=[];for(let i=0;i<34;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.5,.5,.5),new THREE.MeshBasicMaterial({color:['#ffd84a','#ff7ad9','#fff6c0'][i%3],transparent:true}));town.add(m);tTrail.push(m)}
const tRings=[];for(let i=0;i<3;i++){const r=new THREE.Mesh(new THREE.TorusGeometry(1,.24,10,32),new THREE.MeshBasicMaterial({color:'#ffd84a',transparent:true,opacity:0,depthWrite:false}));r.rotation.y=Math.PI/2;r.visible=false;town.add(r);tRings.push(r)}
town.children.forEach(c=>{if(c.isGroup&&c.position.z>15&&Math.abs(c.position.x)<40)c.visible=false});

// ---------- DORM ----------
const dorm=new THREE.Scene();dorm.background=new THREE.Color('#2b2545');
dorm.add(new THREE.HemisphereLight('#ffe9d0','#6b5a7a',1.6));
const dl=new THREE.DirectionalLight('#ffeacc',2.1);dl.position.set(8,24,22);dl.castShadow=true;Object.assign(dl.shadow.camera,{left:-25,right:25,top:25,bottom:-25,near:1,far:90});dl.shadow.mapSize.set(2048,2048);dorm.add(dl);
box(70,1,44,M('#8a5a35'),0,-.5,0,dorm);
const stoneT=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#6d6a88';g.fillRect(0,0,w,h);g.strokeStyle='#55527a';g.lineWidth=4;for(let y=0;y<h;y+=32){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke();for(let x=((y/32)%2)*32;x<w;x+=64){g.beginPath();g.moveTo(x,y);g.lineTo(x,y+32);g.stroke()}}});
stoneT.wrapS=stoneT.wrapT=THREE.RepeatWrapping;stoneT.repeat.set(9,3);
box(70,20,1,new THREE.MeshStandardMaterial({map:stoneT,roughness:.9}),0,10,-9,dorm);
const win=new THREE.Mesh(new THREE.CylinderGeometry(3.2,3.2,.4,24),new THREE.MeshBasicMaterial({color:'#2d3f95'}));win.rotation.x=Math.PI/2;win.position.set(-4,11,-8.4);dorm.add(win);
const moon=new THREE.Mesh(new THREE.SphereGeometry(.9,12,10),new THREE.MeshBasicMaterial({color:'#fff4c9'}));moon.position.set(-3,11.6,-8.1);dorm.add(moon);
box(6.8,.3,.3,M('#3a2a1a'),-4,11,-8.1,dorm);box(.3,6.8,.3,M('#3a2a1a'),-4,11,-8.1,dorm);
box(9,2,12,M('#6a3fb5'),-15,1,-2,dorm);box(9.2,.9,12.2,M('#efe6d0'),-15,2.3,-2,dorm);box(3,.8,5,M('#fff'),-18,3,-2,dorm);
box(8,3,3.5,M('#7a4e2a'),10,1.5,-6,dorm);box(8.4,.3,3.9,M('#8f5d33'),10,3.15,-6,dorm);
box(8,.4,2,M('#7a4e2a'),10,9,-8,dorm);box(8,.4,2,M('#7a4e2a'),10,13,-8,dorm);
const lamp=new THREE.Mesh(new THREE.SphereGeometry(.6,10,8),new THREE.MeshBasicMaterial({color:'#ffd27a'}));lamp.position.set(13,4,-6);dorm.add(lamp);
function makeBook(){const g=new THREE.Group();box(2.6,.4,3.4,M('#5b2a8c'),0,0,0,g);box(2.4,.3,3.2,M('#efe6c8'),.1,.05,0,g);box(.25,.45,3.4,M('#3d1a62'),-1.25,0,0,g);
  const st=box(.9,.05,.9,M('#ffd23a'),0,.23,0,g);st.rotation.y=.78;
  const dust=new THREE.Mesh(new THREE.BoxGeometry(2.5,1,3.3),new THREE.MeshStandardMaterial({color:'#a8a49d',roughness:1,transparent:true,opacity:.9}));g.add(dust);
  const webs=[];[[-1.2,1.6],[1.2,-1.6]].forEach(([x,z])=>{for(let k=0;k<3;k++){const w=box(.04,.04,1.6,new THREE.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.7}),x,.9,z,g);w.rotation.y=k*.5-.5+(x>0?2:0);webs.push(w)}});
  g.userData={dust,webs};return g}
const book=makeBook();book.position.set(10,3.5,-5.8);book.rotation.y=.3;dorm.add(book);
function setDust(l){const d=book.userData.dust;d.scale.y=.05+l*1.6;d.position.y=.2+d.scale.y/2;d.material.opacity=.35+l*.6;book.userData.webs.forEach(w=>{w.material.opacity=clamp((l-.4)*1.6,0,.9)})}
const clutter=[];{const r=rng(77);const cols=['#e85d75','#59a6e8','#f2c94c','#6ccf6c','#b07cf0','#ff8a3d','#d9d9d9','#7a4e2a'];
  for(let i=0;i<22;i++){const w=.7+r()*1.2,h=.5+r()*1.2,d=.7+r()*1.1;const m=box(w,h,d,M(cols[i%8]),(r()-.5)*18,h/2,-3+r()*10,dorm);m.rotation.y=r()*3;
    m.userData={p0:m.position.clone(),r0:m.rotation.y,p1:new THREE.Vector3(-10+(i%11)*2+.5*(i>10?1:0),h/2+(i>10?1.6:0)+.0,-7.6),spin:r()*6+3};clutter.push(m)}}
const heroSetD=makeHeroSet(dorm);
const chadD=makeWiz(chadOpts);const chadTip=makeWand(chadD);dorm.add(chadD);
const sparkD=[];{const r=rng(8);for(let i=0;i<48;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.3,.3,.3),new THREE.MeshBasicMaterial({color:['#ffd84a','#ff7ad9','#6fe3ff','#fff'][i%4],transparent:true}));m.userData={v:new THREE.Vector3((r()-.5)*14,(r()*9)-1,(r()-.2)*10)};m.visible=false;dorm.add(m);sparkD.push(m)}}
const tmpV=new THREE.Vector3();

// ---------- GREAT HALL ----------
const great=new THREE.Scene();great.background=new THREE.Color('#1a1530');great.fog=new THREE.Fog('#1a1530',70,230);
const gh=new THREE.HemisphereLight('#a8b0ff','#4a3a5a',1.4);great.add(gh);
const gdl=new THREE.DirectionalLight('#cfe0ff',2);gdl.position.set(30,45,32);gdl.target.position.set(20,0,0);great.add(gdl.target);gdl.castShadow=true;Object.assign(gdl.shadow.camera,{left:-90,right:90,top:50,bottom:-50,near:1,far:160});gdl.shadow.mapSize.set(2048,2048);great.add(gdl);
const glowL=new THREE.PointLight('#ffd84a',0,40,1.5);great.add(glowL);
const tileT=canvasTex(128,128,(g,w,h)=>{g.fillStyle='#34304a';g.fillRect(0,0,w,h);g.fillStyle='#2b2740';g.fillRect(0,0,64,64);g.fillRect(64,64,64,64);g.strokeStyle='#1b1830';g.lineWidth=3;g.strokeRect(0,0,w,h)});
tileT.wrapS=tileT.wrapT=THREE.RepeatWrapping;tileT.repeat.set(110,24);
box(400,1,80,new THREE.MeshStandardMaterial({map:tileT,roughness:.7}),30,-.5,0,great);
const stripM=new THREE.MeshStandardMaterial({color:'#e9efff',roughness:.15,metalness:.1,emissive:'#ffffff',emissiveIntensity:.12});
const strip=new THREE.Mesh(new THREE.BoxGeometry(1,.1,7.5),stripM);strip.position.y=.06;strip.receiveShadow=true;great.add(strip);
{const r=rng(12);for(let i=0;i<26;i++)box(2+r()*2.5,.06,1.2+r()*1.8,M('#18130f'),-36+i*3.1+r(),.04,(r()-.5)*5,great)}
const winMat=new THREE.MeshBasicMaterial({color:'#bcd8ff'});
for(let x=-80;x<=160;x+=16){box(2.6,24,2.6,M('#5a5778'),x,12,-14,great);const w=new THREE.Mesh(new THREE.BoxGeometry(6,13,.3),winMat);w.position.set(x+8,13,-14.7);great.add(w);box(.6,.6,.6,new THREE.MeshBasicMaterial({color:'#ff9a3c'}),x+1.7,6,-12.6,great);box(2.2,8,.2,M('#6a2fa8'),x-2.5,16,-12.6,great).material.emissive.set('#2a0a50')}
box(400,30,1,new THREE.MeshStandardMaterial({map:stoneT,roughness:.9}),30,15,-15,great);
const heroSetG=makeHeroSet(great);
const lineZ=[-9,-4.5,4.5,9,13.5];const wizG=lineZ.map((z,i)=>{const c=makeWiz(i===1?chadOpts:{shirt:ACOLS[i%5],hatc:HATC[i%5],hair:['#222','#7a4b1d','#e8c15a','#222','#a3200f'][i]});c.scale.setScalar(1.12);const tip=makeWand(c);great.add(c);return{c,z,tip}});
const bannerTex=canvasTex(1024,200,(g,w,h)=>{g.fillStyle='#4b1d8c';g.fillRect(0,0,w,h);g.strokeStyle='#ffd23a';g.lineWidth=14;g.strokeRect(10,10,w-20,h-20);g.fillStyle='#fff';g.font='bold 98px Liberation Sans, sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('GRAND INSPECTION',w/2,h/2+6)});
const banner=new THREE.Group();banner.position.set(-39,0,0);great.add(banner);
box(1.2,13,1.2,M('#f3e6c4'),0,6.5,-17,banner);box(1.2,13,1.2,M('#f3e6c4'),0,6.5,17,banner);
const bs=new THREE.Mesh(new THREE.PlaneGeometry(34,6.5),new THREE.MeshBasicMaterial({map:bannerTex,side:THREE.DoubleSide}));bs.rotation.y=Math.PI/2;bs.position.set(0,11,0);banner.add(bs);
const bolts=wizG.map((w,i)=>{const b=new THREE.Mesh(new THREE.SphereGeometry(.45,8,6),new THREE.MeshBasicMaterial({color:['#ff7ad9','#6fe3ff','#ffd84a','#a0ff8a','#ffffff'][i]}));b.visible=false;great.add(b);return b});
const smokes=wizG.map(()=>[0,1,2,3,4,5].map(k=>{const m=new THREE.Mesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshBasicMaterial({color:'#9a94a8',transparent:true,opacity:0,depthWrite:false}));m.visible=false;great.add(m);return m}));
const sparkG=[];{const r=rng(21);for(let i=0;i<60;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.28,.28,.28),new THREE.MeshBasicMaterial({color:['#ffd84a','#ff7ad9','#6fe3ff','#fff'][i%4],transparent:true}));m.userData={v:new THREE.Vector3((r()-.5)*8,2+r()*6,(r()-.5)*8),p:r()*6};m.visible=false;great.add(m);sparkG.push(m)}}
const shock=new THREE.Mesh(new THREE.RingGeometry(1,1.3,64),new THREE.MeshBasicMaterial({color:'#ffd84a',transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false}));shock.rotation.x=-Math.PI/2;shock.position.y=.15;shock.visible=false;great.add(shock);

// ---------- timeline data ----------
const HUSS=[26,27,28,32,33,34,39,40,41,55.5,56.5,57.5];
const hussCaps=HUSS.map(b=>[b,b+.85,'<span class=y>SCRUB</span>']);
const caps=[
 [.2,1.7,'In this town,'],[1.7,4,'everyone uses a <span class=y>spell</span><br>to clean their room...'],[4.1,6.5,'...except <span class=y>me.</span>'],
 [6.6,8.3,'Every morning,<br>I <span class=y>mop</span> my room.'],[8.3,10.9,'And every morning,<br><span class=y>Chad</span> just flicks.'],
 [11.1,12.9,'"Nice <span class=y>mop</span>,<br>sweeper."'],[12.9,14.5,'I just kept<br><span class=y>scrubbing</span>.'],
 [14.6,16.4,'My <span class=y>spellbook</span>?<br>Gathering dust.'],[16.5,18.2,'Everyone said,<br>"Just <span class=y>cast</span> it."'],[18.3,19.9,'But I wanted<br>to <span class=y>earn</span> it.'],
 [20.6,22.2,'So I picked<br>up the <span class=y>mop</span>.'],[22.3,23.5,'And made a<br><span class=y>promise</span>.'],
 [24,25.9,'I couldn\'t clean<br><span class=y>one tile</span>.'],[29.6,30.7,'The book kept<br><span class=y>gathering dust</span>.'],[30.8,31.95,'Everyone said<br><span class=y>quit</span>.'],[34.9,36,'I <span class=y>didn\'t</span>.'],
 [36.1,37.2,'Still <span class=y>untouched</span>.'],[37.4,38.95,'Then I could<br><span class=y>sprint</span>.'],[41.9,43.4,'The floor: <span class=y>spotless</span>.'],
 [43.2,45.4,'Then came the<br><span class=y>Grand Inspection</span>.'],[45.6,47.4,'"Mopping?<br><span class=y>Seriously?</span>"'],
 [47.5,48.4,'<span class=b>3</span>'],[48.5,49.4,'<span class=b>2</span>'],[49.5,50.4,'<span class=b>1</span>'],[50.5,51.3,'<span class=b><span class=y>CAST!</span></span>'],
 [51.4,53.2,'The Great Hall floor<br>was <span class=y>spell-proof</span>.'],[53.4,55.2,'So I did it<br>the <span class=y>old way</span>.'],
 [58.2,59.8,'My arms were<br><span class=y>shaking</span>.'],[59.9,61.8,'But the <span class=y>mop</span>...'],
 [62.3,64.6,'...started to <span class=y>glow</span>.'],
 [65.2,68.8,'Turns out the real spell<br>was <span class=y>the scrubbing</span><br>the whole time.'],
 [69.2,71,'In this town,<br>everyone uses a spell...'],[71,73.5,'...and now so does<br><span class=y>my mop.</span>'],
 ...hussCaps];
const tags=[[23.5,29.5,'DAY 1'],[29.5,36,'DAY 30'],[36,43,'DAY 100'],[72,73.5,'PART 2 &rarr;']];
const CUTS=[4,6.5,11,14.5,20.5,23.5,29.5,36,43,45.5,47.5,50.5,58,62,65,69];
const capEl=document.getElementById('cap'),tagEl=document.getElementById('tag'),flashEl=document.getElementById('flash');let lastCap=-1,lastTag=-1;
const look=(px,py,pz,tx,ty,tz)=>{camera.position.set(px,py,pz);camera.lookAt(tx,ty,tz)};
const E=(t,b)=>t>b?Math.exp(-(t-b)*7):0;
const pulse=t=>HUSS.reduce((m,b)=>Math.max(m,E(t,b)),0);
const hussNow=t=>HUSS.some(b=>t>b-.03&&t<b+.5);
const TOPX=20.75;
const bigPos=t=>{const x=t<69?-60+(t-65)*30:60+(t-69)*9;return new THREE.Vector3(x,16+Math.sin(t*1.7)*1.2,-14)};
function lerp3(a,b,f){return '#'+new THREE.Color(a).lerp(new THREE.Color(b),f).getHexString()}
function setHall(mode){const m={A:['#bcd8ff','#cfe0ff',1.4],B:['#7f93ad','#9fb0c6',1.1],C:['#ffcf8a','#ffd9a0',1.6]}[mode];winMat.color.set(m[0]);gdl.color.set(m[1]);gh.intensity=m[2]}
function sparksAt(arr,pos,t0,t,life=1.1,scale=1){arr.forEach((m,i)=>{const a=t-t0-(i%6)*.02;if(a>0&&a<life){m.visible=true;const v=m.userData.v;m.position.set(pos.x+v.x*a*scale,pos.y+v.y*a*scale-4*a*a,pos.z+v.z*a*scale);m.material.opacity=1-a/life;m.scale.setScalar(1-a/life*.6)}else m.visible=false})}
function updateTown(t){
  flyers.forEach(f=>{const d=f.d;const phi=f.ph+t*f.w;d.position.set(f.cx+f.R*Math.cos(phi),f.h+Math.sin(t*1.8+f.ph)*1.2,f.cz+f.R*Math.sin(phi)*.7);
    d.rotation.y=Math.atan2(-f.R*Math.sin(phi)*Math.sign(f.w),f.R*Math.cos(phi)*.7*Math.sign(f.w));d.rotation.z=-.15*Math.sign(f.w)});
  sparkT.forEach(m=>{const u=m.userData;m.position.set(u.x+Math.sin(t+u.p)*1.5,u.y+Math.sin(t*1.3+u.p)*1.2,u.z);m.rotation.set(t+u.p,t*1.3,0)});
  walkers.forEach((w,i)=>{w.position.x=-14+i*14+t*(i%2?-1:1)*2.2;w.rotation.y=(i%2?-1:1)*Math.PI/2;const s=t*8,u=w.userData;u.legL.rotation.x=Math.sin(s)*.6;u.legR.rotation.x=-Math.sin(s)*.6;w.position.z=2.5})}

function renderFrame(t){
  let scene;camera.fov=45;
  const bE=pulse(t);
  tRings.forEach(r=>r.visible=false);
  const inDorm=(t>=4&&t<23.5)||(t>=29.5&&t<30.7)||(t>=36&&t<37.2);
  const inTown=t<4||t>=65;
  if(inTown){scene=town;updateTown(t);
    const hs=heroSetT;hs.pivot.visible=false;chadTB.visible=false;tTrail.forEach(m=>m.visible=false);
    if(t<4){const u=sstep(t/4);look(lerp(-8,14,u),lerp(44,15,u),lerp(60,26,u),lerp(0,6,u),lerp(6,10,u),-12)}
    else{
      hs.pivot.visible=true;chadTB.visible=true;
      const bp=bigPos(t);hs.pivot.position.copy(bp);hs.pivot.scale.setScalar(1.5);hs.pivot.rotation.set(0,0,Math.sin(t*3)*.06);
      seatPose(hs,'smile',Math.PI/2);hs.ride.scale.setScalar(1);mopGlow(hs.ride,1);
      chadTB.position.set(2,13,-24);chadTB.rotation.set(0,Math.PI/2,0);setFace(chadTR,'open');
      tTrail.forEach((m,i)=>{const a=i*.045;const p=bigPos(t-a);m.visible=true;m.position.set(p.x-5.2-i*.35+Math.sin(i*2.1)*.5,p.y-.6+Math.cos(i*1.7)*.9,p.z+Math.sin(i*3.1)*1.2);m.scale.setScalar(1-i/tTrail.length);m.material.opacity=1-i/tTrail.length});
      camera.fov=52;
      if(t<69)look(bp.x-8,bp.y+5,bp.z+34,bp.x+3,bp.y+2,bp.z);
      else look(bp.x+16,bp.y+9,bp.z+10,bp.x+.5,bp.y+3.2,bp.z);
      [0,1,2].forEach(i=>{const ts=69.6+i*.45,a=t-ts;if(a>0&&a<2){const r=tRings[i];r.visible=true;const sp=bigPos(ts);r.position.set(sp.x+7+a*9,sp.y+1.5,sp.z);r.scale.setScalar(.5+a*2.6);r.material.opacity=.95*(1-a/2)}})}
  }
  else if(inDorm){scene=dorm;
    const hs=heroSetD;hs.pivot.visible=true;chadD.visible=false;sparkD.forEach(m=>m.visible=false);
    let dust=.3;if(t>=29.5&&t<30.7)dust=.62;else if(t>=36)dust=.95;else if(t>=16)dust=.45;setDust(t<14.5?.3:dust);
    book.visible=!(t>=8.3&&t<14.5);
    // clutter
    const chadRoom=t>=8.3&&t<14.5;
    clutter.forEach((m,i)=>{const u=m.userData;const k=chadRoom?sstep((t-9.5-i*.03)/1.0):0;m.position.lerpVectors(u.p0,u.p1,k);m.position.y+=Math.sin(Math.PI*k)*5;m.rotation.y=u.r0*(1-k)+Math.sin(k*Math.PI)*u.spin});
    if(t<6.5){standPose(hs,'flat',0,0);hs.pivot.position.set(0,0,2);look(0,4.9,lerp(13,10.5,(t-4)/2.5),0,4.9,2)}
    else if(t<8.3){const x=lerp(-7,2,(t-6.5)/1.8);scrubPose(hs,t*8,0,false,'flat');hs.ch.rotation.y=Math.PI/2;hs.pivot.position.set(x,0,2);look(x+1.5,4.8,23,x+1.5,3.8,2)}
    else if(t<11){hs.pivot.visible=false;chadD.visible=true;chadD.position.set(0,0,0);chadD.rotation.y=0;setFace(chadD,t<9.4?'smile':'open');
      const f=clamp((t-9.3)/.35,0,1);pose(chadD,{ar:.2,arx:-1.2-(f<1?f*1.2:1.2-sstep((t-9.65)/.4)*.8),al:.1,hx:-.05});
      chadD.updateMatrixWorld(true);chadTip.getWorldPosition(tmpV);
      sparkD.forEach((m,i)=>{const a=t-9.55-(i%8)*.015;if(a>0&&a<1.2){m.visible=true;const v=m.userData.v;m.position.set(tmpV.x+v.x*a,tmpV.y+v.y*a-3*a*a,tmpV.z+v.z*a);m.material.opacity=1-a/1.2}});
      look(0,5,lerp(17,12.5,(t-8.3)/2.7),0,4.6,0)}
    else if(t<14.5){chadD.visible=true;chadD.position.set(6.5,0,3);chadD.rotation.y=-Math.PI/2;setFace(chadD,'smile');pose(chadD,{ar:.15,al:.1,hx:.05,hz:.08});
      standPose(hs,'flat',0,Math.PI/2);hs.pivot.position.set(-.5,0,3);
      look(-4.5,4.6,9.5,3.5,5.2,3)}
    else if(t<16.5){hs.pivot.visible=false;look(10,lerp(4.9,4.3,(t-14.5)/2),lerp(2.2,.4,(t-14.5)/2),10,3.7,-5.8)}
    else if(t<20.5){const x=t<18.3?lerp(-6,2,sstep((t-16.5)/1.8)):2;
      if(t<18.3){scrubPose(hs,t*8,0,false,'sad',.05);hs.hold.rotation.set(-.1,0,0);hs.hold.position.set(0,0,2.2);hs.ch.userData.hips.rotation.x=0;pose(hs.ch,{alx:-1.2,arx:-1.2,al:.1,ar:.1,ll:Math.sin(t*8)*.6,lr:-Math.sin(t*8)*.6})}
      else standPose(hs,t<19.9?'sad':'angry',x,Math.PI/2);
      hs.ch.rotation.y=Math.PI/2;hs.pivot.position.set(x,0,0);look(6,5,22,6,3.8,-1)}
    else if(t<23.5){standPose(hs,t<22.2?'smile':'angry',0,0);hs.pivot.position.set(0,0,2);look(0,4.9,lerp(11,8,(t-20.5)/3),0,4.9,2)}
    else{hs.pivot.visible=false;look(10,4.7,.2,10,3.7,-5.8)} // dust inserts
  }
  else{scene=great;
    const hs=heroSetG;hs.pivot.visible=true;hs.pivot.scale.setScalar(1);
    wizG.forEach(w=>w.c.visible=false);banner.visible=false;bolts.forEach(b=>b.visible=false);smokes.forEach(a=>a.forEach(m=>m.visible=false));shock.visible=false;sparkG.forEach(m=>m.visible=false);glowL.intensity=0;
    const mode=t<30?'A':t<37?'B':'C';setHall(mode);stripM.emissive.set('#ffffff');stripM.emissiveIntensity=.12;
    let x0=-34;
    if(t<43){ // montage
      let t0,sp,sc,face='angry';const hu=hussNow(t);
      if(t<29.5){t0=23.5;x0=-34;sp=3.2;sc=8}else if(t<37){t0=30.7;x0=-30;sp=5;sc=10}else{t0=37.2;x0=-30;sp=7;sc=12}
      let x=x0+sp*Math.max(0,t-t0);let lean=0;
      const s=Math.max(0,t-t0)*sc;
      if(t<29.5){const tc=28.6;if(t>tc)x=x0+sp*(tc-t0);scrubPose(hs,s,bE,hu,face);
        if(t>tc){const f=sstep((t-tc)/.45);lean=-1.35*f;setFace(hs.ch,'sad');hs.hold.position.set(0,0,2.5+f*1.2);hs.hold.rotation.x=-.5-f*.9}
        hs.pivot.position.set(x,0,0);hs.pivot.rotation.set(0,0,lean);hs.ch.rotation.y=Math.PI/2;
        strip.scale.x=Math.max(.01,x-x0+3);strip.position.x=(x0+x+3)/2-.0;
        const sh=bE*.25;look(x+7+Math.sin(t*90)*sh,5+Math.cos(t*80)*sh,23,x+2.4,3.4,0)}
      else if(t<37){
        if(t<36){scrubPose(hs,s,bE,hu,face);hs.pivot.position.set(x,0,0);hs.ch.rotation.y=Math.PI/2;strip.scale.x=Math.max(.01,x-x0+3);strip.position.x=(x0+x+3)/2;
          const sh=bE*.25;look(x+10+Math.sin(t*90)*sh,1.4+Math.cos(t*80)*sh,12,x,3.6,0)}
        else{hs.pivot.visible=false}
      }
      else{
        if(t<41.8){scrubPose(hs,s,bE,hu,face);hs.pivot.position.set(x,0,0);hs.ch.rotation.y=Math.PI/2}
        else{x=x0+sp*(41.8-t0);standPose(hs,'smile',x,Math.PI/2);pose(hs.ch,{alx:-2.9,arx:-2.9,al:.1,ar:.1});hs.hold.position.set(0,2.8,.4);hs.hold.rotation.set(0,0,0)}
        strip.scale.x=Math.max(.01,x-x0+3);strip.position.x=(x0+x+3)/2;
        const sh=bE*.25;if(t<41.8)look(x+5.5+Math.sin(t*90)*sh,3.5+Math.cos(t*80)*sh,12,x+1.8,3.6,0);else look(x+9,4.5,10,x,4.6,0)}
      camera.fov=45-bE*7;
      if(hs.pivot.visible){hs.pivot.updateMatrixWorld(true);const hp=new THREE.Vector3(x+2.7,.4,0);HUSS.forEach(b=>sparksAt(sparkG.slice(0,0),hp,b,t));
        sparkG.forEach((m,i)=>{const b=HUSS.filter(b=>b<=t).pop();if(b===undefined)return;const a=t-b-(i%6)*.015;if(a>0&&a<.7){m.visible=true;const v=m.userData.v;m.position.set(hp.x+v.x*a*.8,hp.y+v.y*a-6*a*a,hp.z+v.z*a*.6);m.material.opacity=1-a/.7}})}
    }
    else if(t<58){ // inspection
      setHall('A');banner.visible=true;strip.scale.x=.01;
      const race=t>=50.5,u=Math.max(0,t-50.5);
      wizG.forEach((w,i)=>{w.c.visible=true;const c=w.c;c.position.set(-30,0,w.z);c.rotation.y=Math.PI/2;
        if(!race){pose(c,{ar:2.0,al:.1,hx:0,hz:Math.sin(t*2+i)*.04});setFace(c,i===1?'smile':'smile')}
        else{const f=sstep((t-50.5-i*.06)/.25);pose(c,{ar:lerp(2.0,.9,f),al:.1,hx:u>2?.2:0});setFace(c,u>2.3?'sad':'open')}
        // bolt+fizzle
        const tau=t-(50.5+i*.06);const b=bolts[i];
        if(tau>0&&tau<.55){const k=tau/.55;b.visible=true;b.position.set(-30+1.5+k*7.5,lerp(5.2,.4,k*k),w.z);}
        if(tau>.55&&tau<1.7){const a=(tau-.55);smokes[i].forEach((m,j)=>{m.visible=true;m.position.set(-21+Math.sin(j*2)*.9+a*.5,.5+a*2.4+j*.15,w.z+Math.cos(j*3)*.9);m.scale.setScalar(.5+a*1.8+j*.1);m.material.opacity=.8*(1-a/1.15)})}});
      wizG[1].c.userData.armR.rotation.x=0;
      if(t<45.5){const k=(t-43)/2.5;const z=lerp(-14,14,k);look(-12,5.5,z,-30,4.8,z);standPose(hs,'flat',-28,Math.PI/2);hs.pivot.position.set(-28,0,0)}
      else if(t<47.5){standPose(hs,'flat',-28,Math.PI/2);look(-22.5,5.2,-1.0,-30.4,4.9,-4.5)}
      else if(t<50.5){standPose(hs,'angry',-28,Math.PI/2);const k=(t-47.5)/3;look(lerp(-36.5,-34.5,k),6.2,0,-20,4.2,0)}
      else{
        const x=-28+u*6.5;const hu=hussNow(t);const s=u*12;scrubPose(hs,s,bE,hu,'angry');hs.pivot.position.set(x,0,0);hs.ch.rotation.y=Math.PI/2;
        strip.scale.x=Math.max(.01,x+28+3);strip.position.x=(-28+x+3)/2;
        if(t<53.4){camera.fov=62;look(-1,6,0,-30,4,0)}
        else{camera.fov=50-bE*7;const sh=bE*.25;look(x+6+Math.sin(t*90)*sh,5+Math.cos(t*80)*sh,20,x+4,3.5,0)}
        // bring everyone toward the top later
      }
    }
    else { // reveal
      setHall('C');const x=TOPX;strip.scale.x=x+28+4;strip.position.x=(-28+x+4)/2;
      wizG.forEach((w,i)=>{const c=w.c;c.visible=true;const px=[x-13,x-7,x+7,x+13,x][i],pz=[-7,-9,-9,-7,-12][i];c.position.set(px,0,pz);c.rotation.y=.0;setFace(c,t<62?'nervous':'open');pose(c,{al:t<62?.1:2.3+Math.sin(t*9+i)*.3,ar:t<62?.1:2.3+Math.cos(t*9+i)*.3,by:t<62?0:Math.abs(Math.sin(t*8+i))*.5})});
      if(t<62){standPose(hs,t<59.9?'nervous':'open',x,0);hs.pivot.position.set(x,0,0);
        const gl=sstep((t-58.5)/3.2);mopGlow(hs.hold,gl);glowL.intensity=gl*110;glowL.position.set(x,4.5,3);
        hs.ch.userData.armL.rotation.z=-.1+Math.sin(t*50)*.03*gl;
        camera.fov=52;look(x,4.6,lerp(14,12,(t-58)/4),x,4.1,0)}
      else{const k=sstep((t-62.2)/1.2);mopGlow(hs.ride,1);mopGlow(hs.hold,1);seatPose(hs,'open',.9);hs.pivot.position.set(x,k*4.5+Math.sin(t*3)*.15,1);hs.pivot.rotation.set(0,0,0);
        glowL.intensity=180;glowL.position.set(x,6,4);stripM.emissive.set('#ffd84a');stripM.emissiveIntensity=lerp(.12,1.1,sstep((t-62)/1.5));
        shock.visible=true;shock.position.x=x;const a=t-62;shock.scale.setScalar(1+a*24);shock.material.opacity=Math.max(0,.8*(1-a/3));
        sparkG.forEach((m,i)=>{const a2=((t-62)*.7+m.userData.p)%1;m.visible=true;m.position.set(x+Math.cos(i*1.3)*(2+a2*6),.5+a2*9,1+Math.sin(i*1.3)*(2+a2*6));m.material.opacity=1-a2});
        camera.fov=55;const kk=sstep((t-62)/3);look(x,lerp(6,8,kk),27,x,lerp(7,8.5,kk),0)}
    }
  }
  // overlays
  let ci=caps.findIndex(c=>t>=c[0]&&t<c[1]);
  if(ci!==lastCap){capEl.innerHTML=ci>=0?caps[ci][2]:'';lastCap=ci}
  if(ci>=0){const k=clamp((t-caps[ci][0])/.18,0,1);const s=.7+.3*(1-Math.pow(1-k,3))+Math.sin(k*Math.PI)*.08;capEl.style.transform=`scale(${s})`;capEl.style.opacity=k}
  let ti=tags.findIndex(c=>t>=c[0]&&t<c[1]);
  if(ti!==lastTag){tagEl.innerHTML=ti>=0?tags[ti][2]:'';lastTag=ti}
  tagEl.style.opacity=ti>=0?1:0;
  let fl=0;CUTS.forEach(c=>{if(t>c&&t<c+.35)fl=Math.max(fl,.85*Math.exp(-(t-c)*14))});
  if(t>62&&t<63.6)fl=Math.max(fl,1*Math.exp(-(t-62)*2.2));
  flashEl.style.opacity=fl;
  camera.updateProjectionMatrix();
  renderer.render(scene,camera);
}
window.renderFrame=renderFrame;window.ready=true;
</script></body></html>
