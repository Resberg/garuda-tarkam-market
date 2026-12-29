import {uniform} from './kits.js'
import {stylePlayer} from './looks.js'
import {bevel} from './finish.js'
// Players only. No camera or mayor in this build.
const mayorSkin=0,wearFace=()=>{}
import * as T from './three.module.js'

// One set of models for the gate, career scenes and both match engines.
export function nusaRig(scene){
const navy=0x101932,white=0xfffdf3,gold=0xffb514,black=0x100f1b
const cube=new T.BoxGeometry(),orb=new T.SphereGeometry(1,20,14),mats=new Map()
function add(o,p,x,y,z){p.add(o);o.position.set(x,y,z);return o}
const group=(p,x=0,y=0,z=0)=>add(new T.Group(),p,x,y,z)
function box(p,c,x,y,z,w,h,d,geo=cube){
 if(!c.isMaterial&&!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:c===gold?.32:.73,metalness:c===gold?.23:0}))
 const o=add(new T.Mesh(geo,c.isMaterial?c:mats.get(c)),p,x,y,z);o.scale.set(w,h,d);return o
}
const ball=(...a)=>box(...a,orb)
function label(p,s,c,x,y,z,w,h){
 const cv=document.createElement('canvas');cv.width=512;cv.height=160
 const ctx=cv.getContext('2d');ctx.fillStyle=c;ctx.font='bold 134px Arial';ctx.textAlign='center';ctx.fillText(s,256,129,500)
 const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace
 return add(new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true})),p,x,y,z)
}
function person(mayor,color=0xe21835,number='10',guard=false){
 const root=group(scene,mayor?-.76:.76,0,0),body=group(root,0,.8),head=group(body,0,1.12)
 const skin=mayor?mayorSkin:guard?0xd48b5e:0xe49360,shirt=mayor?white:color
 const eyes=[]
 const hair=guard?0x201726:0x241a2a
 root.rotation.y=mayor?.36:-.42
 if(!mayor)root.scale.setScalar(.91)
 const shadow=ball(root,0x364251,0,.032,0,.68,.014,.36)
 const casual=group(body),shorts=[],cuffs=[]
 const torso=box(body,shirt,0,.32,0,.78,.75,.46,bevel())
 box(body,navy,0,-.025,0,.8,.13,.47)
 const legs=[],arms=[]
 for(const s of [-1,1]){
 const leg=group(root,s*.215,.77);legs.push(leg)
 shorts.push(box(leg,mayor||guard?navy:white,0,-.21,0,.37,.43,.39))
 box(leg,mayor||guard?navy:shirt,0,-.53,0,.3,.3,.32)
 box(leg,mayor||guard?black:0xffbf13,0,-.65,.05,.36,.19,.53)
 const arm=group(body,s*.52,.56);arms.push(arm)
 arm.userData.sleeve=box(arm,shirt,0,-.12,0,.245,.42,.44,bevel(.18))
 cuffs.push(box(arm,mayor?gold:white,0,mayor?.1:-.31,0,.26,.065,.45))
 arm.userData.hand=box(arm,skin,0,-.48,0,.24,.35,.37,bevel(.21))
 if(mayor){
  // Upper arm, forearm and hand for the admin's own movements; hidden until his camera is on.
  arm.userData.live=[box(body,shirt,0,0,0,.25,.4,.27,bevel(.2)),box(body,shirt,0,0,0,.225,.4,.24,bevel(.2)),box(body,skin,0,0,0,.25,.31,.2,bevel(.25))]
  for(const part of arm.userData.live)part.visible=false
 }
 ball(head,skin,s*.449,-.04,.012,.076,.112,.08)
 const eye=group(head,s*.184,.005,.397);eyes.push(eye)
 ball(eye,0x25162a,0,0,0,.045,.073,.021)
 ball(eye,white,-.012,.028,.019,.014,.018,.007)
 box(head,hair,s*.185,.145,.405,.165,.039,.026,bevel(.31)).rotation.z=s*(guard?.16:.05)
 if(!mayor){
  ball(head,guard?0xc77850:0xe68159,s*.268,-.094,.394,.065,.022,.005)
  box(guard?body:casual,white,s*.085,.66,.25,.21,.048,.033,bevel()).rotation.z=s*.43
 }
 if(mayor){
 for(const k of [-1,1]){
 box(head,black,s*.196+k*.144,.021,.43,.026,.224,.034)
 box(head,black,s*.196,.02+k*.11,.43,.31,.026,.034)
 }
 box(head,black,s*.079,-.143,.45,.17,.067,.035).rotation.z=-s*.14
 box(body,0xd7cfc1,s*.195,.34,.237,.23,.04,.014)
 }else if(guard){
 box(head,hair,s*.414,.17,0,.1,.26,.78,bevel(.2))
 box(arm,navy,0,.095,0,.26,.045,.46)
 box(arm,gold,0,.12,.16,.22,.025,.05)
 box(body,0xd6f44d,s*.304,.33,.242,.108,.69,.025)
 box(body,white,s*.304,.26,.26,.11,.07,.015)
 }else{
 box(casual,white,s*.31,.34,.238,.042,.68,.015)

 }
 }
 box(head,skin,0,0,0,.9,.81,.79,bevel(.155))
 box(head,skin,0,-.074,.413,.1,.078,.086,bevel(.32))
 const mouth=box(head,0x582029,0,-.214,.402,.153,.029,.014,bevel(.32))
 if(!guard&&!mayor)for(const side of [-1,1]){
  box(head,0x582029,side*.091,-.199,.402,.062,.026,.014,bevel(.28)).rotation.z=side*.56
 }
 if(mayor){
 box(head,black,0,.02,.43,.1,.028,.02)
 box(head,black,0,.445,0,.97,.35,.86)
 head.userData.badge=box(head,gold,0,.435,.44,.105,.105,.018);head.userData.badge.rotation.z=.785
 box(body,navy,0,.51,.254,.12,.37,.03)
 box(body,0x075d49,0,.34,.278,.177,.93,.042).rotation.z=-.79
 box(body,gold,.085,.27,.307,.021,.91,.02).rotation.z=-.79
 ball(body,gold,.245,.52,.262,.086,.086,.025)
 box(body,black,-.217,.46,.247,.212,.072,.019)
 wearFace(head)
 }else if(guard){
 // Topi dinas, lambang, dan rompi reflektif petugas gerbang.
 box(head,navy,0,.438,0,1.025,.29,.91,bevel(.16))
 box(head,0x254983,0,.575,0,1.075,.128,.96,bevel(.23))
 box(head,gold,0,.347,.461,1.03,.036,.018)
 box(head,black,0,.299,.52,.97,.052,.315,bevel(.28))
 box(head,gold,0,.47,.475,.134,.134,.035).rotation.z=Math.PI/4
 box(head,navy,0,.47,.496,.07,.07,.014).rotation.z=Math.PI/4
 for(const s of [-1,1]){
  box(head,hair,s*.071,-.151,.421,.163,.057,.042,bevel(.33)).rotation.z=-s*.21
  ball(head,gold,s*.44,.392,.451,.026,.026,.016)
 }
 box(body,navy,0,.574,.257,.069,.13,.03,bevel())
 box(body,navy,0,.432,.252,.48,.15,.028)
 label(body,'SATPAM','#ffffff',0,.432,.269,.444,.114)
 box(body,gold,0,.008,.251,.13,.087,.024)
 }else{
 box(casual,gold,.218,.529,.245,.088,.088,.025,bevel()).rotation.z=.785
 box(casual,navy,.218,.529,.261,.05,.05,.013,bevel()).rotation.z=.785
 const digits=label(casual,number,'white',0,.32,.248,.94,.39)
 const back=digits.clone();back.rotation.y=Math.PI;back.position.z=-.247;body.add(back)
 }
 const fabric=[]
 let jersey
 if(!mayor&&!guard)root.traverse(o=>{
  if(o.material===mats.get(shirt))fabric.push(o)
  if(o.material?.map)jersey=o.material.map
 })
 function paint(color){
  if(!mats.has(color))mats.set(color,new T.MeshStandardMaterial({color,roughness:.74}))
  return mats.get(color)
 }
 const style=!mayor&&!guard&&stylePlayer({root,body:casual,head,eyes,skin,hair,group,box,ball,paint})
 if(style)style('Pemain')
 function kit(name,teamColor,requested,identity=name,keeper=false){
  const fresh=style(identity)
  const hash=Array.from(name).reduce((n,ch)=>n+ch.codePointAt(0),name.length)
  const palette=[0xe21835,0x185ce0,0xf28616,0x703cba,0x05865c,0x125294,0xd73378]
  if(fresh)palette.push(0x14a3b8,0x2a2d3e,0xc9a200,0x8c1d3f,0x3f8f2f,0xff5a3c,0x5a6cff)
  const color=teamColor??palette[hash%palette.length]
  const kit=uniform(teamColor,keeper)
  casual.visible=!kit
  for(const o of fabric)o.material=paint(kit?.color??color)
  for(const o of shorts)o.material=paint(kit?.shorts??white)
  for(const o of cuffs)o.material=paint(kit?.cuff??white)
  torso.geometry=kit?.shape??bevel()
  if(kit)torso.material=kit.material
  const ctx=jersey.image.getContext('2d')
  ctx.clearRect(0,0,512,160)
  const number=requested??String(1+hash%99).padStart(2,'0')
  ctx.fillStyle=kit?.number??'white'
  if(kit){
   ctx.lineWidth=10;ctx.lineJoin='round'
   ctx.strokeStyle=kit.number==='#211935'?'#ffffff':'#15132a'
   ctx.strokeText(number,256,129,350)
  }
  ctx.fillText(number,256,129,kit?350:460)
  jersey.needsUpdate=true
 }
 return {root,legs,arms,body,head,mouth,brows:style?style.brows:[],kit,eyes,shadow,fabric,casual}
}
function makeFootball(){
const football=group(scene,-.423,1.574,-.44);football.scale.setScalar(.5)
ball(football,white,0,0,0,.23,.23,.23)
const points=new T.IcosahedronGeometry(1).attributes.position
for(let i=0;i<points.count;i+=3){
 const v=new T.Vector3().fromBufferAttribute(points,i).multiplyScalar(.219)
 const patch=box(football,black,v.x,v.y,v.z,.078,.019,.078,new T.CylinderGeometry(1,1,1,5))
 patch.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize())
}
 return football
}
return {navy,white,gold,black,group,box,ball,label,person,makeFootball}
}
