const RB=(w,h,d,r=.09)=>new RoundedBoxGeometry(w,h,d,3,r);
function rbox(w,h,d,mat,x,y,z,parent,r){const m=new THREE.Mesh(RB(w,h,d,r),mat);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;if(parent)parent.add(m);return m}
const PL=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.36,metalness:0,...o});
const faceCache={};
function getFace(skin,k){const key=skin+k;if(faceCache[key])return faceCache[key];
  const src=faces[k].image;const c=document.createElement('canvas');c.width=1004;c.height=320;const g=c.getContext('2d');
  g.fillStyle=skin;g.fillRect(0,0,1004,320);g.drawImage(src,502-165,-10,330,340);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return faceCache[key]=t}
function makeChar(o={}){
  const skin=o.skin||'#f6c453';
  const shirt=o.stripes?new THREE.MeshStandardMaterial({map:stripeTex,roughness:.45}):PL(o.shirt||'#3b82f6');
  const skinM=PL(skin);const pants=PL(o.pants||'#2a4d9b');
  const root=new THREE.Group();
  const hips=new THREE.Group();hips.position.y=2;root.add(hips);
  const torso=rbox(2,2,1,shirt,0,1,0,hips,.12);
  const legL=new THREE.Group();legL.position.set(-.5,0,0);hips.add(legL);rbox(.98,2,1,pants,0,-1,0,legL,.1);
  const legR=new THREE.Group();legR.position.set(.5,0,0);hips.add(legR);rbox(.98,2,1,pants,0,-1,0,legR,.1);
  const armL=new THREE.Group();armL.position.set(-1.5,1.95,0);hips.add(armL);rbox(.98,2,1,shirt,0,-.95,0,armL,.1);rbox(.99,.45,.99,skinM,0,-1.75,0,armL,.08);
  const armR=new THREE.Group();armR.position.set(1.5,1.95,0);hips.add(armR);rbox(.98,2,1,shirt,0,-.95,0,armR,.1);rbox(.99,.45,.99,skinM,0,-1.75,0,armR,.08);
  const head=new THREE.Group();head.position.set(0,2.7,0);hips.add(head);
  const faceMat=new THREE.MeshStandardMaterial({map:getFace(skin,'smile'),roughness:.4});
  const hm=new THREE.Mesh(new THREE.CylinderGeometry(.66,.66,1.25,40,1,false,Math.PI,Math.PI*2),[faceMat,skinM,skinM]);hm.castShadow=true;hm.receiveShadow=true;head.add(hm);
  const hairM=M(o.hair||'#a3200f',{roughness:.6});
  if(o.hair!==null){
    rbox(1.4,.4,1.4,hairM,0,.62,0,head,.15);rbox(1.4,1,.35,hairM,0,.2,-.5,head,.1);
    const r=rng(7);
    for(let i=0;i<9;i++){const s=new THREE.Mesh(new THREE.ConeGeometry(.28,.9,4),hairM);s.position.set((r()-.5)*1.0,1.0,(r()-.5)*1.0);s.rotation.set((r()-.5)*.6,r()*3,(r()-.5)*.6);s.castShadow=true;head.add(s)}
  }
  if(o.hat){box(1.8,.18,1.8,M('#8a7a62'),0,.75,0,head);box(1.2,.5,1.2,M('#8a7a62'),0,1.05,0,head)}
  root.userData={hips,legL,legR,armL,armR,head,face:hm,faceMat,torso,skin};
  root.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});
  return root;
}
const setFace=(c,k)=>{const m=c.userData.faceMat;m.map=getFace(c.userData.skin,k);m.needsUpdate=true};
