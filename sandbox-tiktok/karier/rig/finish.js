import * as T from './three.module.js'

// Shared bevels for the toy-like character silhouettes.
const cache=new Map()
export function bevel(radius=.13){
 if(cache.has(radius))return cache.get(radius)
 const g=new T.BoxGeometry(1,1,1,5,5,5)
 const {position,normal}=g.attributes
 const v=new T.Vector3(),core=new T.Vector3(),n=new T.Vector3()
 const edge=.5-radius
 for(let i=0;i<position.count;i++){
  v.fromBufferAttribute(position,i)
  for(const a of ['x','y','z']){
   const s=Math.sign(v[a]),m=Math.abs(v[a])
   v[a]=s*(m>.4?.5:m>.2?edge+radius*.49:edge)
  }
  core.copy(v).clampScalar(-edge,edge)
  n.subVectors(v,core).normalize()
  v.copy(core).addScaledVector(n,radius)
  position.setXYZ(i,v.x,v.y,v.z);normal.setXYZ(i,n.x,n.y,n.z)
 }
 cache.set(radius,g);return g
}
