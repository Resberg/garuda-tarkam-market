import * as T from '../rig/three.module.js'
import {homes,plots,southPlots,houseLevel,clubs} from '../../plan.js'
import {viewerName} from './moderation.mjs'

// Titik dan arah pada jarak d di keliling jalur persegi [x,z,setengah lebar,setengah panjang].
export function lap([cx,cz,hw,hd],d){
 const w=2*hw,h=2*hd,all=2*(w+h)
 d=(d%all+all)%all
 if(d<w)return [cx-hw+d,cz-hd,Math.PI/2]
 d-=w
 if(d<h)return [cx+hw,cz-hd+d,0]
 d-=h
 if(d<w)return [cx+hw-d,cz+hd,-Math.PI/2]
 return [cx-hw,cz+hd-(d-w),Math.PI]
}
function oval([cx,cz,rx,rz],d){
 const a=d/((rx+rz)/2)
 return [cx+Math.cos(a)*rx,cz+Math.sin(a)*rz,Math.atan2(-Math.sin(a)*rx,Math.cos(a)*rz)]
}
// Trotoar, taman, danau, alun-alun, dan pantai. Angka terakhir jumlah pejalannya.
const strolls=[
 [lap,[0,0,296,296],16],[lap,[0,0,926,926],20],[lap,[0,0,1270,1270],22],
 [oval,[0,-615,191,267],12],[oval,[0,0,99,99],10],[lap,[0,743,184,133],10],[lap,[-435,121,94,55],6],
 [lap,[-610,-423,273,93],7],[lap,[-610,423,273,93],7],
 [lap,[0,2130,1236,25],12],[lap,[0,2480,1236,25],16],[lap,[0,2830,1236,25],12],
 [oval,[0,2655,150,104],14],[lap,[0,2934,1050,16],10]
]
const skins=[0xf1bd8c,0xc98a58,0x8d5a3a,0xe2a472],hairs=[0x241c1b,0x3b2a22,0x141a2b,0x6b3b22]
const tops=[0xff6932,0xfff5dd,0x4ec4ff,0xffdc81,0xd8374a,0x2fae78,0x8f62d6,0xf27ba8],pants=[0x24344f,0x5b4636,0x3f4a5c,0x1d2438]
const team=Object.fromEntries(clubs.map(c=>[c[3],parseInt(c[3].slice(1),16)]))
const hex=c=>team[c]??parseInt(String(c).slice(1),16)
// Arah pintu menghadap jalan terdekat.
const front=i=>i<plots.length?(Math.abs(plots[i][1])>760?-Math.sign(plots[i][1]):Math.sign(plots[i][1])):i<plots.length+southPlots.length?[-1,1,-1,1][Math.floor((i-plots.length)/12)]:homes[i][1]===3105||homes[i][1]===3455?-1:1

export function residents(model,{cube,refreshShadows}){
 let list=[],group,stamp,rotation=-1,pinned,occupied=new Map()
 const board=document.createElement('canvas');board.width=2048;board.height=1024
 const ink=board.getContext('2d'),paper=new T.CanvasTexture(board)
 paper.colorSpace=T.SRGBColorSpace;paper.anisotropy=8
 // 128 papan dalam satu tekstur, tanpa menambah draw call.
 ink.scale(.5,.5)
 const signs=new T.BufferGeometry(),pos=[],uv=[],index=[]
 homes.forEach(([x,z],i)=>{
  const c=i%8,r=Math.floor(i/8),n=i*4,y=122
  for(const [a,b] of [[-1,1],[1,1],[1,-1],[-1,-1]]){
   pos.push(x+a*62,y+b*11.6,z-b*10.4)
   uv.push((c+(a+1)/2)/8,1-(r+(1-b)/2)/16)
  }
  index.push(n,n+3,n+1,n+1,n+3,n+2)
 })
 signs.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 signs.setAttribute('uv',new T.Float32BufferAttribute(uv,2));signs.setIndex(index)
 const names=new T.Mesh(signs,new T.MeshBasicMaterial({map:paper,transparent:true,depthWrite:false,depthTest:false,toneMapped:false}))
 names.frustumCulled=false;names.renderOrder=3;model.add(names)
 function paint(){
  ink.clearRect(0,0,4096,2048)
  for(const h of list){
   const x=h.plot%8*512,y=Math.floor(h.plot/8)*128
   const member=h.current
   dress(crowd.length+h.plot,hex(member.color))
   ink.fillStyle='#0c2147';ink.beginPath();ink.roundRect(x+6,y+6,500,116,26);ink.fill()
   ink.fillStyle=member.color;ink.beginPath();ink.roundRect(x+18,y+20,14,88,7);ink.fill()
   ink.textBaseline='middle';ink.textAlign='left';ink.fillStyle='#fff5dd';ink.font='800 58px Nunito,sans-serif'
   ink.fillText(member.name,x+42,y+64,260)
   ink.fillStyle='#9fd7ff';ink.font='800 36px Nunito,sans-serif'
   ink.fillText((member.seat+1)+'/'+h.members.length,x+312,y+65,78)
   ink.fillStyle='#ffd34d';ink.textAlign='right';ink.font='800 66px Barlow,sans-serif'
   ink.fillText(String(member.ovr),x+486,y+68,85)
  }
  // Papan menempel di atas atap, setinggi rumahnya, supaya baris belakang tidak tertutup.
  const at=signs.getAttribute('position'),by=new Map(list.map(h=>[h.plot,h]))
  homes.forEach((_,i)=>{for(let k=0;k<4;k++)at.setY(i*4+k,(by.has(i)&&houseLevel(by.get(i).ovr)?101:77)+(k<2?11.6:-11.6))})
  at.needsUpdate=true
  paper.needsUpdate=true
  for(const m of Object.values(parts))if(m.instanceColor)m.instanceColor.needsUpdate=true
 }
 function build(){
  const solid=[],glow=[],dummy=new T.Object3D(),color=new T.Color(),by=new Map(list.map(h=>[h.plot,h]))
  homes.forEach(([x,z],i)=>{
   const f=front(i),h=by.get(i)
   const put=(to,a,y,b,w,t,d,c,rx=0)=>{
    dummy.position.set(x+a,y,z+b*f);dummy.scale.set(w,t,d);dummy.rotation.set(rx,0,0);dummy.updateMatrix()
    to.push([dummy.matrix.clone(),c])
   }
   for(const s of [-1,1]){put(solid,s*58,6,0,3,11,116,0xfff5dd);put(solid,s*39,6,58,38,11,3,0xfff5dd)}
   put(solid,0,6,-58,116,11,3,0xfff5dd)
   if(!h){
    put(solid,0,12,18,4,24,4,0x815241);put(solid,0,32,18,46,20,4,0xffc64d);put(solid,0,32,20.5,34,4,1,0x10284a)
    return
   }
   const kit=hex(h.color),level=houseLevel(h.ovr),wide=level?86:78,top=level?66:40
   put(solid,0,20,0,wide,40,60,0xfff5dd)
   if(level){put(solid,0,41,0,wide+5,4,65,kit);put(solid,0,55,-3,wide-12,26,50,0xffe9c8)}
   for(const s of [-1,1])put(solid,0,top+9,s*16-(level?3:0),(level?wide-4:wide+12),6,40,level===2?0x24456c:kit,s*.45)
   put(solid,0,top+11,level?-3:0,(level?wide-16:wide-14),12,24,level===2?0x24456c:kit)
   put(solid,0,13,31,15,26,2,0x6d432c)
   for(const s of [-1,1]){
    put(glow,s*26,23,30.6,17,14,1.5,0xffdc81)
    if(level)put(glow,s*21,55,22.6,20,12,1.5,0xffdc81)
   }
   put(solid,0,2,46,14,2,26,0xe1ceb1)
   if(level===2){
    put(glow,0,top+18,-3,wide-14,3,5,0xffcd48)
    put(solid,-38,2.5,46,30,3,18,0xfff5dd);put(glow,-38,4.2,46,25,1,13,0x46cfe8)
    put(solid,40,8,45,13,9,24,kit);put(solid,40,14,43,11,6,12,0x1b3154)
   }
  })
  if(group){model.remove(group);group.children.forEach(m=>{m.material.dispose();m.dispose()})}
  group=new T.Group()
  for(const [items,mat] of [[solid,new T.MeshLambertMaterial()],[glow,new T.MeshBasicMaterial()]]){
   const mesh=new T.InstancedMesh(cube,mat,Math.max(1,items.length))
   mesh.count=items.length
   items.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,color.setHex(c))})
   mesh.castShadow=mesh.receiveShadow=mat.isMeshLambertMaterial
   group.add(mesh)
  }
  model.add(group);refreshShadows()
 }

 // Pejalan umum dahulu, lalu pemilik rumah yang mondar-mandir di depan pagarnya.
 const crowd=strolls.flatMap(([path,at,n],k)=>Array.from({length:n},(_,i)=>{
  const long=path===lap?4*(at[2]+at[3]):Math.PI*(at[2]+at[3])
  return {path,at,from:long*(i+.37*(i*7%5))/n,speed:(11+(i*5+k)%7)*(i%2?1:-1),side:i%3*4-4}
 }))
 const N=crowd.length+homes.length,tint=new T.Color(),d=new T.Object3D();d.rotation.order='YXZ'
 const parts=Object.fromEntries(['body','head','hair','leg0','leg1','shade'].map(key=>{
  const mat=key==='shade'?new T.MeshBasicMaterial({color:0x0b2340,transparent:true,opacity:.28,depthWrite:false}):new T.MeshLambertMaterial()
  const mesh=new T.InstancedMesh(cube,mat,N);mesh.frustumCulled=false;model.add(mesh);return [key,mesh]
 }))
 function dress(i,shirt){
  for(const [key,c] of [['body',shirt],['head',skins[i%4]],['hair',hairs[i*3%4]],['leg0',pants[i*5%4]],['leg1',pants[i*5%4]]])parts[key].setColorAt(i,tint.setHex(c))
 }
 crowd.forEach((_,i)=>dress(i,tops[i*3%tops.length]))
 function person(i,x,z,ry,step,size=1){
  const s=Math.sin(ry),c=Math.cos(ry),bob=Math.abs(Math.sin(step))*.9
  const part=(key,a,y,b,w,h,t,rx=0)=>{
   d.position.set(x+(a*c+b*s)*size,y*size,z+(b*c-a*s)*size);d.scale.set(w*size,h*size,t*size)
   d.rotation.set(rx,ry,0);d.updateMatrix();parts[key].setMatrixAt(i,d.matrix)
  }
  part('body',0,14+bob,0,9.5,11,6);part('head',0,23.5+bob,0,8,8,8);part('hair',0,28+bob,-.6,8.8,3,9)
  for(const j of [0,1]){
   const a=(j?-1:1)*.62*Math.sin(step)
   part('leg'+j,j?2.4:-2.4,9-4.5*Math.cos(a),-4.5*Math.sin(a),3.8,9,4.2,a)
  }
  part('shade',2,2,1,14,.3,10)
 }
 let turn=0
 return {
  set(next){
   list=next.filter(h=>homes[h.plot]).map(h=>{
    const members=(h.members?.length?h.members:[{...h,seat:0}]).map(p=>({...p,name:viewerName(p.name)}))
    return {...h,members,current:members[0]}
   })
   occupied=new Map(list.map(h=>[h.plot,h]))
   const geometry=JSON.stringify(list.map(h=>[h.plot,h.color,houseLevel(h.ovr)]))
   if(stamp!==geometry){build();stamp=geometry}
   rotation=-1
   document.fonts?.ready.then(()=>{rotation=-1})
  },
  of:plot=>occupied.get(plot)?.current,
  next(){return list.length?list[turn++%list.length]:null},
  live(t,labels,dest){
   names.material.opacity=labels;names.visible=labels>.02
   const tick=Math.floor(t/5),pin=dest?.home===undefined?'':dest.home+'-'+dest.seat
   if(names.visible&&(rotation!==tick||pinned!==pin)){
    rotation=tick;pinned=pin
    for(const h of list){
     const guest=h.plot===dest?.home&&h.members.find(p=>p.seat===dest.seat)
     h.current=guest||h.members[tick%h.members.length]
    }
    paint()
   }
   crowd.forEach((p,i)=>{
    const [x,z,ry]=p.path(p.at,p.from+t*p.speed),back=p.speed<0?Math.PI:0
    person(i,x+Math.cos(ry)*p.side*.7,z-Math.sin(ry)*p.side*.7,ry+back,t*Math.abs(p.speed)*.42+i)
   })
   homes.forEach(([x,z],k)=>{
    const i=crowd.length+k
    if(!occupied.has(k)||window.trackedPlot===k)return person(i,x,z,0,0,0)
    const a=t*.23+k*1.7,go=Math.cos(a)
    person(i,x+44*Math.sin(a),z+front(k)*66,go>0?Math.PI/2:-Math.PI/2,44*Math.sin(a)*.42)
   })
   for(const m of Object.values(parts))m.instanceMatrix.needsUpdate=true
  }
 }
}
