import * as T from '../rig/three.module.js'
import {atlas,southAtlas} from '../../atlas.js'

import {cityLife} from './city-life.js'
import {cityGround} from './garuda.js'
import {residents} from './warga.js?v=registered1'
import {south,southRoads,southSpots,southTrees,southDistrict,garudaDistrict,homes,trees,buildings,parking,towers,pitches,calls,roll,gardens,clubs,districts} from '../../plan.js'

// Miniatur berskala stud. Kamera loket tetap menggunakan model detail jarak dekat.
export function miniature(makeRig){
 const model=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,10,18000)
 const sea=0x125675,night=0x10284a,lit=0xffdc81,white=0xfff5dd,slate=0x304362
 model.background=new T.Color(sea)
 const hemi=new T.HemisphereLight(0xfff5ec,0xa7c1d8,1.5),sun=new T.DirectionalLight(0xffe1b9,2.5)
 model.add(hemi,sun)
 // Arah matahari tetap dan bangunan diam, jadi bayangannya cukup dihitung sekali.
 sun.position.set(-3300,3700,1460);sun.target.position.set(0,0,760);model.add(sun.target)
 sun.castShadow=true
 Object.assign(sun.shadow.camera,{left:-3500,right:3500,top:3500,bottom:-3500,near:500,far:9900})
 sun.shadow.mapSize.set(4096,4096);sun.shadow.normalBias=2.5;sun.shadow.bias=-.0004
 sun.shadow.autoUpdate=false;sun.shadow.needsUpdate=true
 const cube=new T.BoxGeometry(),disc=new T.CylinderGeometry(1,1,1,24),crown=new T.IcosahedronGeometry(1,0),cone=new T.ConeGeometry(1,1,8)
 const pools=new Map(),dummy=new T.Object3D(),color=new T.Color()
 function add(x,y,z,w,h,d,c,ry=0,geo=cube,gloss=false,rx=0){
  const key=geo.uuid+gloss
  if(!pools.has(key))pools.set(key,{geo,gloss,items:[]})
  dummy.position.set(x,y,z);dummy.scale.set(w,h,d);dummy.rotation.set(rx,ry,0,'YXZ');dummy.updateMatrix()
  pools.get(key).items.push([dummy.matrix.clone(),c])
 }
 function lamp(x,y,z,w,h,d,c=lit,ry=0){add(x,y,z,w,h,d,c,ry,cube,true)}
 function disk(x,y,z,r,h,c){add(x,y,z,r,h,r,c,0,disc)}
 function land(svg,w,d,z){
  const image=new Image(),base=new T.Texture(image)
  base.colorSpace=T.SRGBColorSpace;base.anisotropy=8
  image.onload=()=>{base.needsUpdate=true}
  image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)
  const mesh=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:base,alphaTest:.5}))
  const shadows=new T.Mesh(new T.PlaneGeometry(w-112,d-112),new T.ShadowMaterial({color:0x0c2144,opacity:.42,depthWrite:false}))
  shadows.position.y=1.5;shadows.receiveShadow=true
  for(const m of [mesh,shadows]){m.rotation.x=-Math.PI/2;m.position.z=z;model.add(m)}
  return mesh
 }
 const grounds=[land(atlas(false,true),3072,3072,0),land(southAtlas(),2*south.w+140,2*south.d+140,south.z)]
 const islets=[[-1190,-2560,506],[-230,-2760,350],[1040,-2350,260],[1840,-1660,210],[-1650,3420,300],[1690,3460,330],[1950,120,160],[-2300,-230,470]]
 for(const [x,z,r] of islets){
  add(x,8,z,r*.93,14,r*.67,0xffcd81,0,disc)
  for(let j=0;j<13;j++)add(x+(roll()-.5)*r,17,z+(roll()-.5)*r*.57,r*.45,r*(.14+roll()*.65),r*.41,j%3?0x258166:0x185653,roll(),crown)
 }
 // Jembatan gerbang selatan
 add(0,-2,1762,53,4,570,slate)
 for(let i=0;i<10;i++)lamp(0,.4,1550+i*43,2,1,23)
 for(const s of [-1,1]){
  add(s*24,6,1755,4,12,480,white)
  for(let i=0;i<5;i++)lamp(s*25,16,1550+i*96,6,7,7)
  for(const z of [1755]){
   add(s*27,77,z,13,154,16,slate)
   add(0,141,z,63,13,12,white)
   for(const k of [-1,1])for(const j of [46,88,130])
    add(s*27,64,z+k*j/2,3,Math.hypot(116,j),3,white,0,cube,true,-k*Math.atan(j/116))
  }
  for(const z of [-790,-280,210,700]){
   const terminal=s===-1&&z===-280
   add(1570*s,0,z,176,10,terminal?76:23,0xf1b977)
   if(terminal){
    for(let j=-1;j<=1;j++)add(-1522,29,z+j*11,22,5,11,j?0x087d82:white)
    for(const side of [-1,1])add(-1522,15,z+side*15,4,30,4,night)
    for(let j=0;j<8;j++)lamp(-1500-j*20,7,z-36,4,5,4)
   }
   add(1610*s,4,z+39,89,16,39,white)
   add(1610*s,18,z+39,45,15,32,0x2356a8)
  }
 }

 for(const [x,z,r] of [...trees,...southTrees]){
  add(x,r*.65,z,4,r*1.3,4,0x815241)
  add(x,r*1.52,z,r,r*1.16,r,r>22?0x187e53:0x48aa58,x,crown)
 }
 for(const [x,z] of gardens){
  disk(x,4,z,42,7,0x3fc1da);disk(x,21,z,17,39,white)
  add(x,51,z,17,19,17,0xffb33a,0,crown)
 }
 const colors=[0x315e91,0x91607b,0x1e7885,0xba5b38]
 function building(x,z,w,d,h,i){
  const facade=colors[i]
  add(x,h/2,z,w,h,d,facade)
  for(let y=16;y<h-9;y+=26){
   add(x,y,z,w+3,9,d+3,night)
   for(let j=0;j<4;j++)if(roll()>.45)lamp(x+w*(j-1.5)/4,y,z+d/2+2,w*.18,6,1)
  }
  add(x,h,z,w+5,7,d+5,i===3?0xf28342:white)
  add(x,h+5,z,w*.84,5,d*.83,i===3?0xd3461c:facade)
  add(x-w*.15,h+11,z,w*.28,10,d*.37,slate)
  if(h>136)lamp(x+w*.3,h+27,z,4,43,4)
 }
 for(const [x,z,w,d,h,,i] of buildings)building(x,z,w,d,h,i)
 for(const [x,z,w,d,h] of towers)building(x,z,w,d,h,Math.floor(roll()*3))
 for(const [x,z,w,d] of parking)for(let a=-w/2+20;a<w/2-14;a+=23)for(const side of [-1,1]){
  if(roll()<.3)continue
  add(x+a,7,z+side*(d/2-20),15,14,30,roll()>.5?0xffb846:0xe3f4fb)
  add(x+a,16,z+side*(d/2-20),13,5,15,slate)
 }
 for(const [i,[x,z,w,d,c,vertical]] of pitches.entries()){
  if(i<clubs.length){
   const club=cityGround(i,x,z,vertical)
   club.traverse(o=>{if(o.isMesh)o.castShadow=!o.material.transparent})
   model.add(club)
   continue
  }
  const a=vertical?Math.PI/2:0
  for(const s of [-1,1]){
   const dx=vertical?0:s*w*.46,dz=vertical?s*w*.46:0
   add(x+dx,12,z+dz,4,4,d*.29,white,a)
   for(const k of [-1,1])add(x+dx+(vertical?k*d*.14:0),6,z+dz+(vertical?0:k*d*.14),3,13,3,white)
  }
  if(!c)continue
  const primary=w>260,team=parseInt(c.slice(1),16)
  const tiers=primary?7:5
  for(let n=0;n<64;n++){
   const phi=n*Math.PI/32,theta=phi+a
   const r=Math.pow(Math.pow(Math.sin(phi)/(w*.51),4)+Math.pow(Math.cos(phi)/(d*.52),4),-.25)
   const seg=(y,radius,len,h,depth,col,lit=false)=>add(x+Math.sin(theta)*radius,y,z+Math.cos(theta)*radius,len,h,depth,col,theta,cube,lit)
   for(let j=0;j<tiers;j++)seg(5+6*j,r+j*5,r*.148,7,8,n%8===0?white:j===2?night:team)
   seg(tiers*3,r+tiers*5,r*.148,tiers*6,9,night)
   seg(tiers*6+4,r+tiers*5,r*.16,6,14,n%8<6?team:white)
   seg(tiers*6+7,r+tiers*5-5,r*.15,2,3,lit,true)
   if(n%16===8){seg(42,r+tiers*5,5,82,5,night);seg(85,r+tiers*5,26,11,8,0xfffbd4,true)}
  }
 }
 // Monumen pusat kota
 disk(0,5,0,69,9,0x123258)
 disk(0,11,0,55,4,0x51cde0)
 disk(0,37,0,20,58,0xffe8be)

 add(0,93,0,39,39,39,0xffac22,0,new T.IcosahedronGeometry(1,1))
 for(const s of [-1,1]){
  for(let k=0;k<4;k++){
   add(s*182,197+k*12,-163,82-k*15,12,92-k*15,0x24456c)
   lamp(s*182,204+k*12,-163,83-k*15,3,93-k*15)
  }
  lamp(s*182,261,-163,4,46,4)
  for(const u of [-1,1])lamp(s*182+u*40,95,-110,3,188,3)
 }
 add(0,146,-163,303,22,29,slate)
 lamp(0,157,-163,303,3,30)
 lamp(0,135,-163,303,3,30)
 for(let j=0;j<12;j++){
  const a=j*Math.PI/6
  disk(44*Math.cos(a),7,-616+44*Math.sin(a),9,14,white)
  add(34*Math.cos(a),27,-616+34*Math.sin(a),4,24,4,0x97f8ff,0,crown)
 }
 disk(0,22,-616,12,44,white)
 add(0,61,-616,14,36,14,0x78eeff,0,crown)
 for(const [x,z] of calls){add(x,3,z,23,5,23,0x1f75d9);lamp(x,7,z,10,2,10,white)}
 for(let n=0;n<22;n++){
  const a=n*2.4,r=roll()*109
  lamp(Math.sin(a)*r,2,-615+Math.cos(a)*r*1.6,10+roll()*18,2,3,0x80d7eb)
 }
 const lamps=gardens.map(([x,z])=>[x,z,260])
 for(let i=0;i<5;i++)lamps.push([0,1560+i*96,120])
 for(const s of [-1,1]){
  for(let v=-900;v<=900;v+=120)lamps.push([s*284,v],[v,s*284])
  for(const n of [960,1300])for(let v=-n;v<=n;v+=96){
   lamp(s*(n+25),8,v,6,10,6);lamp(v,8,s*(n+25),6,10,6)
   lamps.push([s*(n+25),v],[v,s*(n+25)])
  }
  add(s*52,28,1420,58,56,48,white)
  add(s*52,59,1420,66,9,56,night)
 }
 add(0,70,1420,163,15,36,lit)
 // Pulau Warga: lapangan, balai, warung, bianglala, dan payung pantai.
 for(const [x,z,x2,z2] of southRoads.slice(1)){
  const n=Math.floor(Math.hypot(x2-x,z2-z)/130)
  for(let i=0;i<=n;i++){
   const px=x+(x2-x)*i/n+(x===x2?22:0),pz=z+(z2-z)*i/n+(z===z2?22:0)
   lamp(px,8,pz,5,10,5);lamps.push([px,pz])
  }
 }
 const [field,hall,park]=southSpots
 for(const s of [-1,1]){
  add(field[0]+s*110,12,field[1],3,3,42,white)
  for(const k of [-1,1])add(field[0]+s*110,6,field[1]+k*20,3,13,3,white)
  building(park[0]+s*214,park[1]-60,70,56,40,2)
 }
 building(hall[0],hall[1],hall[2],hall[3],70,1)
 for(let i=0;i<8;i++){
  const x=park[0]+(i<4?-1:1)*(190+i%4%2*52),z=park[1]+30+Math.floor(i%4/2)*48
  add(x,11,z,34,22,24,white);add(x,25,z,42,6,32,[0xe0523b,0xffc24a,0x2fae78,0x4ec4ff][i%4])
 }
 for(let i=0;i<15;i++){
  const x=-980+i*140
  add(x,11,2962,2,22,2,white);add(x,23,2962,19,7,19,[0xe0523b,0xffc24a,0x4ec4ff][i%3],0,cone)
  add(x+24,2,2964,11,2,25,[0xfff5dd,0xff8d6b][i%2])
 }
 for(const s of [-1,1])add(s*17,38,park[1],5,80,5,white,0,cube,false,0)
 for(const pool of pools.values()){
  const mat=pool.gloss?new T.MeshBasicMaterial():new T.MeshLambertMaterial()
  const mesh=new T.InstancedMesh(pool.geo,mat,pool.items.length)
  pool.items.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,color.setHex(c))})
  mesh.castShadow=mesh.receiveShadow=!pool.gloss
  model.add(mesh)
 }
 const wheel=new T.Group(),steel=new T.MeshLambertMaterial({color:white}),cabins=[]
 wheel.position.set(park[0],80,park[1])
 for(const z of [-9,9]){const rim=new T.Mesh(new T.TorusGeometry(58,2.6,6,40),steel);rim.position.z=z;wheel.add(rim)}
 for(let i=0;i<10;i++){
  const a=i*Math.PI/5
  if(i<5){const spoke=new T.Mesh(cube,steel);spoke.scale.set(116,2.4,2.4);spoke.rotation.z=a;wheel.add(spoke)}
  const cabin=new T.Mesh(cube,new T.MeshLambertMaterial({color:[0xff6932,lit,0x4ec4ff,0xd8374a,0x2fae78][i%5]}))
  cabin.scale.set(15,15,15);cabin.position.set(58*Math.cos(a),58*Math.sin(a),0);wheel.add(cabin);cabins.push(cabin)
 }
 model.add(wheel)
 const live=cityLife(model,{grounds,sun,hemi,islets,lamps,cube,floods:pitches.map(([x,z,w,d,,v])=>v?[x,z,d*1.7,w*1.5]:[x,z,w*1.5,d*1.7])})
 const warga=residents(model,{cube,cam,rig:makeRig(model),refreshShadows:()=>{sun.shadow.needsUpdate=true}})
 return {model,cam,warga,update(t){
   wheel.rotation.z=t*.14
   for(const c of cabins)c.rotation.z=-wheel.rotation.z
   live(t,t)
   warga.live(t,0,null)
 }}
}
