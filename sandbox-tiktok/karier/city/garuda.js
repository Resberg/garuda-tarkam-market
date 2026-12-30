import * as T from '../rig/three.module.js'
import {MB,makeGround} from './garuda/grounds.js'

// Order follows plan.mjs. Last four values frame each ground's distinctive facade.
const grounds=[
 ['macan',88,0,11.6,37,43],
 ['garuda',105,5,6,45,55],
 ['elang',70,0,17.5,24,42],
 ['banteng',92,18,9,44,46],
 ['real',100,0,13,37,60],
 ['cimol',90,8.5,8,44,58],
 ['ojol',92,-9,6.3,39,63],
 ['kampret',80,0,11.5,38,45]
]
// Bake static meshes into vertex-coloured buffers. Keep signs, nets and crests textured.
function batch(root,kind){
 root.updateMatrixWorld(true)
 const out=new T.Group(),buckets=new Map()
 root.traverse(o=>{
  if(!o.isMesh)return
  const {geometry:g,material:m}=o
  const [x,y,z]=o.matrixWorld.elements.slice(12,15)
  const terrain=g.type==='PlaneGeometry'&&g.parameters.width>=200
  const full=terrain||(kind==='kampret'&&y>24)||
   (kind==='garuda'&&(Math.abs(x)>69||Math.abs(z)>50))
  if(m.map||m.transparent||terrain){
   const mesh=new T.Mesh(g,m)
   o.matrixWorld.decompose(mesh.position,mesh.quaternion,mesh.scale)
   mesh.userData.full=full
   out.add(mesh)
   return
  }
  const key=m.type+':'+m.side+':'+full
  if(!buckets.has(key))buckets.set(key,{m,items:[],count:0,size:0,full})
  const b=buckets.get(key)
  b.items.push(o)
  b.count+=g.attributes.position.count
  b.size+=g.index?.count??g.attributes.position.count
 })
 for(const {m,items,count,size,full} of buckets.values()){
  const g=new T.BufferGeometry(),idx=new Uint32Array(size)
  const positions=new Float32Array(count*3),normals=new Float32Array(count*3),colors=new Float32Array(count*3)
  const v=new T.Vector3(),normal=new T.Matrix3()
  let n=0,i=0
  for(const o of items){
   const {index,attributes:a}=o.geometry
   normal.getNormalMatrix(o.matrixWorld)
   for(let j=0;j<(index?.count??a.position.count);j++)idx[i++]=n+(index?index.getX(j):j)
   for(let j=0;j<a.position.count;j++,n++){
    v.fromBufferAttribute(a.position,j).applyMatrix4(o.matrixWorld).toArray(positions,3*n)
    v.fromBufferAttribute(a.normal,j).applyNormalMatrix(normal).toArray(normals,3*n)
    o.material.color.toArray(colors,3*n)
   }
  }
  g.setIndex(new T.BufferAttribute(idx,1))
  for(const [name,buffer] of Object.entries({position:positions,normal:normals,color:colors}))g.setAttribute(name,new T.BufferAttribute(buffer,3))
  const mat=m.clone()
  mat.color.set(0xffffff)
  mat.vertexColors=true
  const mesh=new T.Mesh(g,mat)
  mesh.userData.full=full
  out.add(mesh)
 }
 return out
}
const cache=new Map()
function getGround(index){
 const kind=grounds[index][0]
 if(!cache.has(index))cache.set(index,batch(makeGround(kind),kind))
 return cache.get(index)
}
// The league arena draws its own pitch and goals, so the club ground comes without its chalk lines and goals.
const league=new Map()
export function leagueGround(index){
 if(!grounds[index])return null
 if(!league.has(index)){
  const [kind,L]=grounds[index],root=makeGround(kind),drop=[],p=new T.Vector3()
  let W=0
  root.updateMatrixWorld(true)
  root.traverse(o=>{
   if(!o.isMesh)return
   p.setFromMatrixPosition(o.matrixWorld)
   const g=o.geometry,line=g.type==='PlaneGeometry'&&g.parameters.height===.18&&p.y<.1
   if(line)W=Math.max(W,Math.abs(p.z)*2)
   if(line||(g.type==='RingGeometry'&&p.y<.1)||(Math.abs(Math.abs(p.x)-L/2-1)<2.6&&Math.abs(p.z)<6.5&&p.y<4.5))drop.push(o)
  })
  drop.forEach(o=>o.removeFromParent())
  league.set(index,{model:batch(root,kind),L,W})
 }
 return league.get(index)
}
export function cityGround(i,x,z,vertical){
 const model=new T.Group()
 // Omit the endless terrain and cave ceiling in the aerial view.
 for(const child of getGround(i).children)if(!child.userData.full)model.add(child.clone())
 model.rotation.y=vertical?Math.PI/2:Math.PI
 if(i===2)model.scale.set(2.35,2.45,2.5)
 else if(i===7)model.scale.set(1.38,1.45,1.29)
 else model.scale.set(1.66,1.9,1.52)
 model.position.set(x,1,z)
 return model
}
const sky=new T.Color(MB.sky),night=new T.Color(MB.night)
const fog=new T.Fog(MB.skyLo,67,135)
const intro=new T.Scene(),camera=new T.PerspectiveCamera(56,9/16,.2,230)
const sun=new T.DirectionalLight(0xffffff,2.2)
sun.position.set(-30,60,-40)
intro.add(new T.HemisphereLight(0xffffff,0x5ccb4e,1.4),sun)
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
let active
function mount(scene,index){
 const arena=getGround(index)
 if(active!==arena||arena.parent!==scene){
  active?.removeFromParent()
  active=arena
  scene.add(arena)
  scene.background=index===7?night:sky
  scene.fog=fog
 }
 return arena
}
export function arrive(renderer,index,time){
 const g=mount(intro,index)
 g.rotation.y=0
 g.scale.setScalar(1)
 g.position.set(0,0,0)
 const [,,x,y,z,d]=grounds[index]
 const u=reduce?1:T.MathUtils.clamp(time,0,1),k=1-(1-u)**2
 camera.position.set(x+19-26*k,19-13*k+y*.46,z-d-10+10*k)
 camera.lookAt(x,y-1,z)
 renderer.render(intro,camera)
}
export function setGround(field,index){
 if(!grounds[index]){
  active?.removeFromParent()
  active=null
  return
 }
 const g=mount(field,index)
 // Garuda Engine attacks +X. The LIVE animation targets (0, 0, -7).
 g.rotation.y=Math.PI/2
 g.scale.setScalar(.84)
 g.position.set(0,0,.42*grounds[index][1]-7)
}
