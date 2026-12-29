import * as T from './rig/three.module.js'
import {nusaRig} from './rig/nusa-rig.js'
import {clubs} from '../plan.js'
export function stage(canvas){
 const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true})
 renderer.setPixelRatio(Math.min(1.6,devicePixelRatio))
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(28,1,.1,30)
 const rig=nusaRig(scene),actor=rig.person(false),ball=rig.makeFootball()
 const {root,body,head,arms,legs,eyes}=actor
 root.position.x=0
 const light=(color,power,x,y,z)=>{
  const l=new T.DirectionalLight(color,power);l.position.set(x,y,z);scene.add(l)
 }
 scene.add(new T.HemisphereLight(0xfffaff,0xa6bbc9,1.65))
 light(0xffebc9,2.1,4,5,5);light(0xffdb85,3,2,3,-4);light(0x90bdff,1.6,-4,1,-2)
 actor.shadow.material=new T.MeshBasicMaterial({color:0x031630,transparent:true,opacity:.44})
 const boots=legs.map(l=>l.children.find(o=>o.position.y===-.65))
 const shoes=new T.MeshStandardMaterial({color:0xffbf13,metalness:.23,roughness:.39})
 const trophy=new T.Group();scene.add(trophy)
 const mat=new T.MeshStandardMaterial({color:0xffba28,metalness:.45,roughness:.24})
 function add(geo,y,m=mat){const o=new T.Mesh(geo,m);trophy.add(o);o.position.y=y;return o}
 add(new T.CylinderGeometry(.49,.58,.23,8),.2,new T.MeshStandardMaterial({color:0x182241}))
 add(new T.CylinderGeometry(.18,.43,.42,12),.52)
 add(new T.CylinderGeometry(.69,.18,.88,24),1.16)
 add(new T.TorusGeometry(.68,.045,8,32),1.6).rotation.x=Math.PI/2
 for(const sign of [-1,1])add(new T.TorusGeometry(.31,.05,10,30),1.24).position.x=sign*.52
 let rotate=-.24,grab,pose='idle',last=0,kit='',visible=true
 canvas.onpointerdown=e=>{grab=e.clientX;canvas.setPointerCapture(e.pointerId)}
 canvas.onpointermove=e=>{if(grab!=null){rotate+=(e.clientX-grab)*.014;grab=e.clientX}}
 canvas.onlostpointercapture=()=>grab=null
 canvas.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){rotate+=e.key==='ArrowRight'?.3:-.3;e.preventDefault()}}
 new ResizeObserver(()=>{
  const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return
  renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()
  camera.position.set(0,1.46,Math.max(6.35,4.6/camera.aspect));camera.lookAt(0,1.19,0)
 }).observe(canvas)
 new IntersectionObserver(([e])=>visible=e.isIntersecting).observe(canvas)
 const room=new T.Group(),unit=new T.BoxGeometry(),colors=new Map()
 scene.add(room)
 let interior=''
 function furnish({decor,level}){
  const key=decor+'-'+level
  if(interior===key)return
  interior=key;room.clear()
  function block(c,x,y,z,w,h,d){
   if(!colors.has(c))colors.set(c,new T.MeshStandardMaterial({color:c}))
   const m=new T.Mesh(unit,colors.get(c));room.add(m);m.scale.set(w,h,d);m.position.set(x,y,z)
   return m
  }
  const accent=[0x1aa784,0xb6532f,0x7741f4][decor],wood=0xa46636,ink=0x14203b,cream=0xffe9ba
  block(wood,0,0,0,2.8,.12,2)
  block(decor===2?ink:cream,0,.84,-.95,2.8,1.6,.1)
  block(accent,-1.36,.84,0,.08,1.6,2)
  block(cream,0,.07,.23,1.8,.02,1.1)
  block(accent,0,.09,.23,1.73,.02,1.03)
  block(ink,-.22,1.01,-.87,1.42,.77,.08)
  block(decor===2?0x11d5ff:0x77ccff,-.22,1.01,-.82,1.34,.69,.03)
  block(0x14995a,-.22,.82,-.795,1.34,.29,.028)
  block(wood,-.22,.25,-.7,1.55,.36,.35)
  for(const x of [-.57,.13]){
   block(accent,x,.28,.52,.68,.37,.55)
   block(ink,x,.43,.78,.68,.66,.11)
   block(cream,x,.49,.57,.65,.08,.32)
  }
  if(decor===0||level>=4){
   block(wood,1,.26,-.48,.39,.4,.39)
   for(let j=-1;j<=1;j++)block(0x138455,1+j*.14,.72,-.48,.15,.65,.2).rotation.z=-j*.4
  }
  if(decor===1||level>=6){
   block(wood,.91,.27,.34,.08,.42,.08);block(cream,.49+.42,.52,.34,.6,.09,.53)
   block(0xffbf34,.91,.68,.34,.12,.24,.12)
  }
  if(decor===2||level>=8){
   for(const x of [-1.12,.68])block(0xff50af,x,1.02,-.81,.065,1.12,.08)
   block(0x54ffff,0,1.59,-.8,2.6,.04,.04)
  }
 }
 const building=new T.Group(),cache=new Map()
 scene.add(building)
 function showHome(n){
  if(!cache.has(n))cache.set(n,import('./rig/GLTFLoader.js').then(async({GLTFLoader})=>{
   const model=(await new GLTFLoader().loadAsync('/sandbox-tiktok/karier/rig/Rumah-'+String(n).padStart(2,'0')+'.glb')).scene
   const bounds=new T.Box3().setFromObject(model),size=bounds.getSize(new T.Vector3())
   const scale=2.1/Math.max(size.x,size.y,size.z)
   model.scale.setScalar(scale)
   model.position.copy(bounds.getCenter(new T.Vector3())).multiplyScalar(-scale)
   return model
  }))
  building.userData.level=n
  cache.get(n).then(model=>{
   if(building.userData.level===n){building.clear();building.add(model)}
  }).catch(()=>{canvas.setAttribute('aria-label','Model rumah gagal dimuat');console.warn('Rumah gagal dimuat')})
 }
 building.position.y=1.24
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 function frame(time){
  requestAnimationFrame(frame)
  if(!visible||document.hidden||time-last<33)return
  last=time
  const t=reduced.matches&&pose==='idle'?0:time*.001
  const jug=pose==='juggle',yay=pose==='goal',run=pose==='run',rest=pose==='rest'
  trophy.visible=pose==='cup';building.visible=pose==='home';building.rotation.set(.22,rotate,0,'XYZ');room.visible=pose==='inside';room.rotation.set(.43,rotate,0,'XYZ');room.position.y=.5;root.visible=!room.visible&&!trophy.visible&&!building.visible;trophy.rotation.y=rotate+.3*Math.sin(t)
  ball.visible=jug
  const u=(t*1.55)%1,side=Math.floor(t*1.55)%2
  const lift=Math.abs(Math.sin(t*5))
  root.position.y=yay?.2*lift:run?.075*lift:0
  root.rotation.y=rotate+.045*Math.sin(t*2)
  head.rotation.y=.13*Math.sin(t*1.55);head.rotation.x=rest?.38:jug?.22:yay?-.2:.04*Math.sin(t*2.2)
  body.position.y=.8+.014*Math.sin(t*3);body.rotation.x=run?.15:jug?-.11:0
  for(let i=0;i<2;i++){
   const s=i?1:-1
   eyes[i].scale.y=rest||t%3.8>3.68?.08:1
   arms[i].rotation.z=s*(yay?2.28+.14*Math.cos(t*10):jug?.5:.16+.045*Math.cos(t*3))
   arms[i].rotation.x=run?s*Math.sin(t*8)*.8:.09*s*Math.sin(t*2)
   legs[i].rotation.x=run?-s*Math.sin(t*8)*.9:jug?-.86*Math.max(0,1-(side===i?u:1-u)*3)**2:0
  }
  ball.position.set((side?1:-1)*.196*Math.cos(Math.PI*u),.52+3.65*u*(1-u),.69)
  ball.rotation.set(t*5,t,0)
  renderer.render(scene,camera)
 }
 requestAnimationFrame(frame)
 return (s,action)=>{
  const stamp=[s.name,s.club,s.number].join(':')
  if(kit!==stamp){
   const tint=clubs.find(c=>c[0]===s.club)?.[3]??('#'+(0x244488+Array.from(s.club).reduce((n,c)=>n*31+c.codePointAt(0)>>>0,0)%0xb08075).toString(16))
   actor.kit(s.name,tint,s.number,s.name,s.role==='GK')
   kit=stamp
  }
  if(s.boot){shoes.color.set(s.boot);for(const boot of boots)boot.material=shoes}
  if(action==='inside')furnish(s)
  if(action==='home')showHome(s.level)
  pose=action
 }
}
