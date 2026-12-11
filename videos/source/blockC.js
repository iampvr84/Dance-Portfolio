// ================= STORY v2 (73.5 s) =================
const gy=x=>x*tanA;
const TOPX=20.75;
const chadOpts={shirt:'#1c1c22',pants:'#111',hair:'#f0f0f0'};
function rideChar(d,opts,pos=[0,.55,-.3]){const r=makeChar(opts);r.scale.setScalar(.62);r.position.set(...pos);d.add(r);const u=r.userData;u.legL.rotation.x=-1.45;u.legR.rotation.x=-1.45;u.armL.rotation.x=-1.2;u.armR.rotation.x=-1.2;return r}
const flapB=(d,t,base,amp=.15,sp=3)=>{const f=base+Math.sin(t*sp)*amp;d.userData.wL.rotation.z=-f;d.userData.wR.rotation.z=f};

town.children.forEach(c=>{if(c.isGroup&&c.position.z>15&&Math.abs(c.position.x)<40)c.visible=false});
// town extras
const heroT=makeChar({stripes:true});town.add(heroT);
const chadTD=makeDragon('#1b1b22','#ff4a4a');chadTD.scale.setScalar(1.2);const chadTR=rideChar(chadTD,chadOpts);town.add(chadTD);
const bigT=makeDragon('#37a85a','#ffe19a');bigT.scale.setScalar(2.4);const heroRT=rideChar(bigT,{stripes:true});town.add(bigT);
const tRings=[];for(let i=0;i<3;i++){const r=new THREE.Mesh(new THREE.TorusGeometry(1,.24,10,32),new THREE.MeshBasicMaterial({color:'#f6f6fa',transparent:true,opacity:0,depthWrite:false}));r.rotation.y=Math.PI/2;r.visible=false;town.add(r);tRings.push(r)}

// hill extras
const chadHD=makeDragon('#1b1b22','#ff4a4a');chadHD.scale.setScalar(1.7);const chadHR=rideChar(chadHD,chadOpts);hill.add(chadHD);
const gBaby=makeDragon('#37a85a','#ffe19a',true);gBaby.userData.head.scale.setScalar(1.7);gBaby.scale.setScalar(.5);gBaby.position.set(-40,gy(-40),0);hill.add(gBaby);
[[-3.6,1.4,-2.4],[3.8,1.1,-2.6],[-1.2,.9,-3.2],[1.2,1.8,-3.6]].forEach(([x,h,z])=>{const r=box(2+h*.4,h*1.6,2,M('#8c8f9a'),-40+x,gy(-40)+h*.7,z,hill);r.rotation.y=x})
hill.children.forEach(c=>{if(c.isGroup&&c.position.z>3&&c.position.x>-70&&c.position.x<45)c.visible=false});
const bannerTex=canvasTex(1024,200,(g,w,h)=>{g.fillStyle='#b3261e';g.fillRect(0,0,w,h);g.strokeStyle='#ffd23a';g.lineWidth=14;g.strokeRect(10,10,w-20,h-20);g.fillStyle='#fff';g.font='bold 110px Liberation Sans, sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('DRAGON DERBY',w/2,h/2+6)});
const banner=new THREE.Group();banner.position.set(-39,gy(-39),0);hill.add(banner);
box(1.2,11,1.2,M('#f3e6c4'),0,5.5,-17,banner);box(1.2,11,1.2,M('#f3e6c4'),0,5.5,17,banner);
const bs=new THREE.Mesh(new THREE.PlaneGeometry(34,6.5),new THREE.MeshBasicMaterial({map:bannerTex,side:THREE.DoubleSide}));bs.rotation.y=Math.PI/2;bs.position.set(0,9.6,0);banner.add(bs);
const lanes=[-15,-9,4,9,15];const derby=lanes.map((z,i)=>{const [c,b]=dcols[i%6];const d=makeDragon(c,b);d.scale.setScalar(1.7);rideChar(d,{shirt:['#e85d75','#59a6e8','#6ccf6c','#f2c94c','#b07cf0'][i],hair:['#222','#7a4b1d','#e8c15a','#222','#a3200f'][i]});d.rotation.y=Math.PI/2;hill.add(d);return{d,z}});
const bigH=makeDragon('#37a85a','#ffe19a');bigH.scale.setScalar(2.2);bigH.visible=false;hill.add(bigH);
baby.traverse(m=>{if(m.material&&m.material.emissive)m.material=m.material.clone()});

// ---------- timeline data ----------
const HUSS=[26,27,28,32,33,34,39,40,41,55.5,56.5,57.5];
const hussCaps=HUSS.map(b=>[b,b+.85,'<span class=y>HUSS</span>']);
const caps=[
 [.2,1.7,'In this town,'],[1.7,4,'everyone rides their<br><span class=y>dragon</span> to work...'],[4.1,6.5,'...except <span class=y>me.</span>'],
 [6.6,8.3,'Every morning,<br>I <span class=y>walk</span> to work.'],[8.3,10.9,'And every morning,<br><span class=y>Chad</span> flies by...'],
 [11.1,12.9,'"Nice <span class=y>legs</span>,<br>walker."'],[12.9,14.5,'I just kept<br><span class=y>walking</span>.'],
 [14.6,16.4,'Then one day,<br>I found <span class=y>him</span>.'],[16.5,18.2,'Too small to <span class=y>fly</span>.'],[18.3,19.9,'Too weak to <span class=y>walk</span>.'],
 [20.6,22.2,'So I picked<br>him <span class=y>up</span>.'],[22.3,23.5,'And made a<br><span class=y>promise</span>.'],
 [24,25.9,'I couldn\'t make it<br><span class=y>ten steps</span>.'],[30,31.8,'Everyone said<br><span class=y>quit</span>.'],[34.9,36,'I <span class=y>didn\'t</span>.'],
 [36.4,38.8,'Then I could<br><span class=y>sprint</span>.'],[41.9,43.4,'Top of the <span class=y>hill</span>.'],
 [43.2,45.4,'Then came the<br><span class=y>Dragon Derby</span>.'],[45.6,47.4,'"Racing a<br><span class=y>walker</span>?"'],
 [47.5,48.4,'<span class=b>3</span>'],[48.5,49.4,'<span class=b>2</span>'],[49.5,50.4,'<span class=b>1</span>'],[50.5,51.3,'<span class=b><span class=y>GO!</span></span>'],
 [51.4,53.2,'They left me<br>in the <span class=y>dust</span>.'],[53.4,55.2,'Then the <span class=y>fog</span><br>rolled in.'],
 [58.2,59.8,'I couldn\'t see<br>a thing.'],[59.9,61.8,'But <span class=y>he</span> could.'],
 [62.3,64.6,'He wasn\'t a baby<br><span class=y>anymore</span>.'],
 [65.2,68.8,'Turns out the dragon<br>was <span class=y>carrying me</span><br>the whole time.'],
 [69.2,71,'In this town,<br>everyone rides a dragon...'],[71,73.5,'...and now<br><span class=y>so do I.</span>'],
 ...hussCaps];
const tags=[[23.5,29.5,'DAY 1'],[29.5,36,'DAY 30'],[36,43,'DAY 100'],[72,73.5,'PART 2 &rarr;']];
const CUTS=[4,6.5,11,14.5,20.5,23.5,29.5,36,43,45.5,47.5,50.5,58,62,65,69];
const capEl=document.getElementById('cap'),tagEl=document.getElementById('tag'),flashEl=document.getElementById('flash');let lastCap=-1,lastTag=-1;
const look=(px,py,pz,tx,ty,tz)=>{camera.position.set(px,py,pz);camera.lookAt(tx,ty,tz)};
const E=(t,b)=>t>b?Math.exp(-(t-b)*7):0;
const pulse=t=>HUSS.reduce((m,b)=>Math.max(m,E(t,b)),0);
const hussNow=t=>HUSS.some(b=>t>b-.03&&t<b+.5);
const setSky=(bg,fc,near,far)=>{hill.background.set(bg);hill.fog.color.set(fc);hill.fog.near=near;hill.fog.far=far};
const growth=t=>t<24?.36:t<30?lerp(.36,.42,(t-24)/6):t<36?lerp(.42,.55,(t-30)/6):t<43?lerp(.55,.72,(t-36)/7):.75;
function holdBaby(g){baby.visible=true;baby.scale.setScalar(g);baby.position.set(0,1.0,1.1);baby.rotation.set(0,0,0)}
function runPose(s,bE,huss,face){setFace(heroChar,huss?'open':face);pose(heroChar,{alx:-1.35,arx:-1.35,al:.1,ar:.1,ll:Math.sin(s),lr:-Math.sin(s),by:Math.abs(Math.sin(s))*.35+bE*1.6,hx:.18-bE*.1,hz:Math.sin(s)*.05});heroChar.userData.hips.rotation.x=0}
function walkPose(c,t,sp=8){const s=t*sp;const u=c.userData;u.legL.rotation.x=Math.sin(s)*.6;u.legR.rotation.x=-Math.sin(s)*.6;u.armL.rotation.x=-Math.sin(s)*.6;u.armR.rotation.x=Math.sin(s)*.6}
function heroAt(x,ry,lean=0){hero.position.set(x,gy(x),0);hero.rotation.set(0,0,lean);heroChar.rotation.y=ry}
const bigPos=t=>{const x=t<69?-60+(t-65)*30:60+(t-69)*9;return new THREE.Vector3(x,16+Math.sin(t*1.7)*1.2,-14)};

function updateTown(t){
  flyers.forEach(f=>{const d=f.d;if(f.park){flap(d,t+f.ph,2,.12);d.position.y=2.2;return}
    const phi=f.ph+t*f.w;d.position.set(f.cx+f.R*Math.cos(phi),f.h+Math.sin(t*1.8+f.ph)*1.2,f.cz+f.R*Math.sin(phi)*.7);
    d.rotation.y=Math.atan2(-f.R*Math.sin(phi)*Math.sign(f.w),f.R*Math.cos(phi)*.7*Math.sign(f.w));d.rotation.z=-.15*Math.sign(f.w);flap(d,t,6,.5)});
  walkers.forEach((w,i)=>{w.position.x=-14+i*14+t*(i%2?-1:1)*2.2;w.rotation.y=(i%2?-1:1)*Math.PI/2;walkPose(w,t);w.position.z=2.5});
}

function renderFrame(t){
  let scene;camera.fov=45;
  const bE=pulse(t);
  heroT.visible=false;chadTD.visible=false;bigT.visible=false;tRings.forEach(r=>r.visible=false);
  if(t<4||(t>=6.5&&t<14.5)||t>=65){scene=town;updateTown(t);
    if(t<4){const u=sstep(t/4);look(lerp(-8,14,u),lerp(44,15,u),lerp(60,26,u),lerp(0,6,u),lerp(6,10,u),-12)}
    else if(t<14.5){
      heroT.visible=true;chadTD.visible=true;
      const xh=t<10.8?-13+(t-6.5)*3:-.1;heroT.position.set(xh,0,3);heroT.rotation.y=Math.PI/2;
      if(t<10.8)walkPose(heroT,t,9);else{pose(heroT,{});}
      setFace(heroT,'flat');
      // chad
      let cx,cy,cr=Math.PI/2;
      if(t<8.2){cx=-60;cy=10}
      else if(t<9.6){const k=sstep((t-8.2)/1.4);cx=lerp(-45,6,k);cy=lerp(9,4.2,k)}
      else if(t<14){cx=6;cy=4.2+Math.sin(t*2)*.25;cr=lerp(Math.PI/2,-Math.PI/2,sstep((t-9.6)/.7))}
      else{const k=t-14;cx=6+k*k*70;cy=4.2+k*6;cr=Math.PI/2}
      chadTD.position.set(cx,cy,3);chadTD.rotation.set(0,cr,0);flap(chadTD,t,6,.55);setFace(chadTR,t>11&&t<14?'smile':'smile');
      if(t<11){const xc=xh+1.5+(t>10.2?1.5:0)*sstep((t-10.2)/.8);look(xc,4.2,22,xc,3.8,3)}
      else look(3,4.4,25,3,4,3)}
    else{ // flight
      bigT.visible=true;chadTD.visible=true;
      const bp=bigPos(t);bigT.position.copy(bp);bigT.rotation.set(0,Math.PI/2,Math.sin(t*3)*.08);flap(bigT,t,7,.7);setFace(heroRT,'smile');
      chadTD.position.set(2,13,-24);chadTD.rotation.set(0,Math.PI/2,0);flap(chadTD,t,8,.8);setFace(chadTR,'open');
      camera.fov=52;if(t<69)look(bp.x-8,bp.y+5,bp.z+36,bp.x+3,bp.y+3,bp.z);
      else look(bp.x+16,bp.y+11,bp.z+10,bp.x+.5,bp.y+7.8,bp.z);
      [0,1,2].forEach(i=>{const ts=69.6+i*.45,a=t-ts;if(a>0&&a<2){const r=tRings[i];r.visible=true;const sp=bigPos(ts);r.position.set(sp.x+11+a*9,sp.y+5.2,sp.z);r.scale.setScalar(.5+a*2.6);r.material.opacity=.95*(1-a/2)}})}
  }
  else{scene=hill;
    setSky('#7fcdf2','#cdeefa',70,220);
    skyD.forEach(s=>{const x=((s.x0+s.v*t+80)%160+160)%160-80;s.d.position.set(x,s.y+Math.sin(t*1.5+s.ph),s.z);s.d.rotation.y=s.v>0?Math.PI/2:-Math.PI/2;flap(s.d,t,5.5,.5)});
    baby.visible=false;gBaby.visible=false;bigH.visible=false;chadHD.visible=false;derby.forEach(o=>o.d.visible=false);hero.visible=true;
    banner.visible=(t>=43&&t<58);
    const hb=heroChar.userData.hips;
    if(t<6.5){ // deadpan
      heroAt(0,0);setFace(heroChar,'flat');pose(heroChar,{al:.1,ar:.1,hx:.04});look(0,4.45,lerp(9,6.6,(t-4)/2.5),0,4.4,0)}
    else if(t<23.5){ // find baby
      const bx=-40,by0=gy(bx);
      if(t<20.5){
        if(t<19.6){gBaby.visible=true;gBaby.rotation.set(0,0,Math.sin(t*30)*.03);flap(gBaby,t,1.5,.05);gBaby.position.y=by0+Math.sin(t*30)*.02}
        if(t<16.5){hero.visible=false;look(bx,by0+2.2,lerp(7,5.6,(t-14.5)/2),bx,by0+1.6,0)}
        else if(t<18.3){const x=lerp(-52,-44,sstep((t-16.5)/1.8));heroAt(x,Math.PI/2);setFace(heroChar,'smile');pose(heroChar,{al:.1,ar:.1});walkPose(heroChar,t,8);look(bx-2,by0+3.2,20,bx-2,by0+2.8,0)}
        else{heroAt(-44,Math.PI/2);const k=sstep((t-18.3)/.7),k2=sstep((t-19.5)/.8);setFace(heroChar,'smile');pose(heroChar,{alx:-1.7*k,arx:-1.7*k,al:.1,ar:.1});hb.rotation.x=1.0*k*(1-k2);
          if(t>=19.6){gBaby.visible=false;holdBaby(.36)}
          look(bx-2,by0+3.2,16,bx-2,by0+2.6,0)}
      } else {
        heroAt(-43,0);holdBaby(.36);setFace(heroChar,t<22.2?'smile':'angry');pose(heroChar,{alx:-1.35,arx:-1.35,al:.1,ar:.1,hx:.05});
        const gyx=gy(-43);look(-43,gyx+4.3,lerp(10,6.8,(t-20.5)/3),-43,gyx+4.2,0)}
    }
    else if(t<43){ // training montage
      let x,x0,sp,t0,face='angry',lean=-.12,hu=hussNow(t);
      if(t<29.5){setSky('#7fcdf2','#cdeefa',70,220);t0=23.5;x0=-34;sp=3.2}
      else if(t<36){setSky('#8e9eac','#aab6c2',50,150);t0=29.5;x0=-30;sp=5}
      else{setSky('#ffb98a','#ffd3b0',60,190);t0=36;x0=-30;sp=7}
      x=x0+sp*(t-t0);
      const g=growth(t);holdBaby(g);
      const s=(t-t0)*(t<29.5?8:t<36?10:12);
      if(t<29.5){const tc=28.6;if(t>tc){x=x0+sp*(tc-t0)}
        runPose(s,bE,hu,face);
        if(t>tc){const f=sstep((t-tc)/.45);lean=-.12-1.35*f;setFace(heroChar,'sad');pose(heroChar,{alx:-1.35,arx:-1.35,al:.1,ar:.1})}
        heroAt(x,Math.PI/2,lean);
        const sh=bE*.25;look(x+7+Math.sin(t*90)*sh,gy(x)+5+Math.cos(t*80)*sh,23,x+2.4,gy(x)+3.4,0)}
      else if(t<36){runPose(s,bE,hu,face);heroAt(x,Math.PI/2,lean);
        const sh=bE*.25;look(x+10+Math.sin(t*90)*sh,gy(x+10)+1.4+Math.cos(t*80)*sh,12,x,gy(x)+3.6,0)}
      else{
        if(t<41.8){runPose(s,bE,hu,face);heroAt(x,Math.PI/2,lean)}
        else{x=x0+sp*(41.8-t0);heroAt(x,Math.PI/2,0);setFace(heroChar,'smile');pose(heroChar,{alx:-2.9,arx:-2.9,al:.1,ar:.1});baby.position.set(0,3.9,.4)}
        const sh=bE*.25;if(t<41.8)look(x+5.5+Math.sin(t*90)*sh,gy(x)+3.5+Math.cos(t*80)*sh,12,x+1.8,gy(x)+3.6,0);else look(x+9,gy(x)+4.5,10,x,gy(x)+4.6,0)}
      camera.fov=45-bE*7;
    }
    else if(t<58){ // derby
      setSky('#7fcdf2','#cdeefa',70,220);derby.forEach(o=>o.d.visible=true);chadHD.visible=true;holdBaby(.75);
      const lx=-30,ly=gy(lx);
      const race=t>=50.5,u=Math.max(0,t-50.5);
      const dxf=u=>-30+26*u+4*u*u;
      derby.forEach((o,i)=>{const x=race?dxf(u+i*.03):lx;o.d.position.set(x,gy(x)+3.6+Math.sin(t*2+i)*.3,o.z);if(race)flap(o.d,t+i,8,.6);else flapB(o.d,t+i,1.15,.15,3)});
      const cx=race?dxf(u+.1):lx;chadHD.position.set(cx,gy(cx)+3.6+Math.sin(t*2.4)*.3,-3.5);chadHD.rotation.y=Math.PI/2;if(race)flap(chadHD,t,8,.6);else flapB(chadHD,t,1.15,.15,3);
      setFace(chadHR,'smile');
      if(t<45.5){const k=(t-43)/2.5;const z=lerp(-14,14,k);look(-12,gy(-30)+7.5,z,-30,gy(-30)+5.5,z);heroAt(-28,Math.PI/2);setFace(heroChar,'flat');pose(heroChar,{alx:-1.35,arx:-1.35,al:.1,ar:.1})}
      else if(t<47.5){heroAt(-28,Math.PI/2);setFace(heroChar,'flat');pose(heroChar,{alx:-1.35,arx:-1.35,al:.1,ar:.1});look(-17,ly+9.2,1.5,-30.5,ly+9.4,-3.5)}
      else if(t<50.5){heroAt(-28,Math.PI/2);setFace(heroChar,'angry');pose(heroChar,{alx:-1.35,arx:-1.35,al:.1,ar:.1});const k=(t-47.5)/3;look(lerp(-36.5,-34.5,k),ly+5,0,-20,gy(-20)+3.6,0)}
      else{
        const x=-28+u*6.5;const hu=hussNow(t);const s=u*12;runPose(s,bE,hu,'angry');heroAt(x,Math.PI/2,-.12);camera.fov=50-bE*7;
        const f=sstep((t-53.4)/1.6);setSky(lerp3('#7fcdf2','#e8edf0',f),'#e8edf0',lerp(70,2,f),lerp(220,26,f));
        const sh=bE*.25;look(x+6+Math.sin(t*90)*sh,gy(x)+5+Math.cos(t*80)*sh,20,x+4,gy(x)+3.5,0)}
    }
    else if(t<65){ // top / reveal
      const x=TOPX,yy=gy(x);
      const fog=t<62?1:1-sstep((t-62)/2);
      setSky(lerp3('#7fcdf2','#e8edf0',fog),'#e8edf0',lerp(70,2,fog),lerp(220,26,fog));
      if(t<62){heroAt(x,0);const g=lerp(.7,.78,(t-58)/4);holdBaby(g);baby.position.set(0,.5,1.0);baby.rotation.z=Math.sin(t*50)*.05*(t-58)/4;
        const gl=sstep((t-58.5)/3.2);baby.traverse(m=>{if(m.material&&m.material.emissive){m.material.emissive.set('#ffcf3a');m.material.emissiveIntensity=gl*.65}});
        setFace(heroChar,t<59.9?'nervous':'open');pose(heroChar,{alx:-1.35,arx:-1.35,al:.1,ar:.1,hx:.1,hz:Math.sin(t*3)*.05});
        camera.fov=52;look(x,yy+4.6,lerp(14,12,(t-58)/4),x,yy+4.1,0)}
      else{
        bigH.visible=true;bigH.position.set(x,yy,-2);bigH.rotation.y=0;
        const wk=sstep((t-62.3)/1.2);flapB(bigH,t,lerp(1.3,-.05,wk),lerp(.05,.5,wk),lerp(2,7,wk));bigH.userData.head.rotation.x=-.35*Math.sin(clamp((t-62.4)/1.6,0,1)*Math.PI);
        heroAt(x-8,0);setFace(heroChar,'open');pose(heroChar,{al:2.6,ar:2.6,hx:-.1,by:Math.abs(Math.sin(t*8))*.4});
        const k=sstep((t-62)/3);camera.fov=55;look(x-3,yy+lerp(4,7,k),29,x-3,yy+lerp(7,9.5,k),0)}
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
function lerp3(a,b,f){return '#'+new THREE.Color(a).lerp(new THREE.Color(b),f).getHexString()}
window.renderFrame=renderFrame;window.ready=true;
</script></body></html>
