import * as T from '../rig/three.module.js'
import {lap} from './warga.js'
import {south} from '../../plan.js'

// Laut, awan, kapal, lalu lintas, dan siang-malam untuk tampilan seluruh kota.
export const DAY=240
const smooth=(a,b,v)=>T.MathUtils.smoothstep(v,a,b)
// Satu putaran: siang 0-120, senja 120-150, malam 150-210, fajar 210-240 detik.
export function moods(time){
 const t=time%DAY
 const night=smooth(132,152,t)*(1-smooth(210,230,t))
 const gold=Math.max(smooth(112,132,t)*(1-smooth(140,154,t)),smooth(208,220,t)*(1-smooth(226,239,t)))
 return {night,gold}
}
const C=v=>new T.Color(v)
const pal={
 deep:[C(0x0f5577),C(0x51507f),C(0x0a1c40)],shallow:[C(0x45bdb8),C(0xe09a86),C(0x1d5c7d)],foam:[C(0xf4fffb),C(0xffe6c4),C(0x86b4d6)],
 base:[C(0xffffff),C(0xffc9a0),C(0x6078b4)],sun:[C(0xffe6c0),C(0xff9a55),C(0x7f9cff)],sky:[C(0xfff5ec),C(0xffc7b0),C(0x6f8ae0)],land:[C(0xa7c1d8),C(0x9a7fa8),C(0x26365f)]
}
const blend=(out,[day,gold,night],m)=>out.copy(day).lerp(gold,m.gold).lerp(night,m.night)

export function cityLife(model,{grounds,sun,hemi,islets,lamps,floods,cube}){
 const uniforms={time:{value:0},deep:{value:C(0)},shallow:{value:C(0)},foam:{value:C(0)},
  islets:{value:islets.map(([x,z,r])=>new T.Vector3(x,z,r))}}
 const sea=new T.Mesh(new T.PlaneGeometry(20000,20000),new T.ShaderMaterial({uniforms,
  vertexShader:'varying vec2 p;void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xz;gl_Position=projectionMatrix*viewMatrix*w;}',
  fragmentShader:`varying vec2 p;uniform float time;uniform vec3 deep,shallow,foam,islets[${islets.length}];
float hash(vec2 v){return fract(sin(dot(v,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 v){vec2 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
void main(){
 vec2 q=abs(p)-1227.;
 float d=length(max(q,0.))+min(max(q.x,q.y),0.)-257.;
 vec2 s=abs(p-vec2(0.,${south.z}.))-vec2(${south.w-176}.,${south.d-176}.);
 d=min(d,length(max(s,0.))+min(max(s.x,s.y),0.)-190.);
 for(int i=0;i<${islets.length};i++){vec2 v=(p-islets[i].xy)/vec2(1.,.72);d=min(d,(length(v)-islets[i].z*.93)*.86);}
 float swell=noise(p*.006+time*.07);
 vec3 c=mix(shallow,deep,smoothstep(0.,150.+90.*swell,d));
 c=mix(c,deep*.82,.45*smoothstep(.35,.8,noise(p*.0016-time*.018)));
 float streak=noise(vec2(p.x*.009+time*.12,p.y*.055+3.*swell-time*.22));
 c=mix(c,foam,.13*smoothstep(.74,.92,streak)*smoothstep(60.,200.,d));
 float wash=fract(time*.11+swell*.7);
 float ring=smoothstep(10.,0.,abs(d-62.*(1.-wash)-7.))*wash;
 c=mix(c,foam,max(.8*ring,.85*smoothstep(13.+6.*swell,5.,d)));
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
}`}))
 sea.rotation.x=-Math.PI/2;sea.position.y=-6;model.add(sea)

 const spot=document.createElement('canvas');spot.width=spot.height=64
 const g=spot.getContext('2d'),fade=g.createRadialGradient(32,32,0,32,32,32)
 fade.addColorStop(0,'#fff');fade.addColorStop(.35,'#ffffff70');fade.addColorStop(1,'#fff0')
 g.fillStyle=fade;g.fillRect(0,0,64,64)
 const soft=new T.CanvasTexture(spot),flat=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2)
 const glowing=color=>new T.MeshBasicMaterial({map:soft,color,transparent:true,depthWrite:false,blending:T.AdditiveBlending})
 const dummy=new T.Object3D(),color=new T.Color()
 function put(mesh,i,x,y,z,w,h,d,ry=0){
  dummy.position.set(x,y,z);dummy.scale.set(w,h,d);dummy.rotation.y=ry;dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix)
 }
 function many(geo,mat,n,colors){
  const mesh=new T.InstancedMesh(geo,mat,n)
  mesh.frustumCulled=false
  if(colors)for(let i=0;i<n;i++)mesh.setColorAt(i,color.setHex(colors[i%colors.length]))
  model.add(mesh);return mesh
 }
 const lampGlow=many(flat,glowing(0xffb54e),lamps.length),floodGlow=many(flat,glowing(0xdff2ff),floods.length)
 lamps.forEach(([x,z,s=105],i)=>put(lampGlow,i,x,15,z,s,1,s))
 floods.forEach(([x,z,w,d],i)=>put(floodGlow,i,x,60,z,w,1,d))

 const lambert=()=>new T.MeshLambertMaterial(),N=90,loops=[960,1300,260].map(r=>[0,0,r,r])
 loops.push([0,2480,1265,350],[0,3360,1265,350],[0,1768,2,350])
 const bodies=many(cube,lambert(),N,[0xff6932,0xfff5dd,0x4ec4ff,0xffdc81,0xd8374a]),cabins=many(cube,lambert(),N,[0x1b3154])
 const beams=many(flat,glowing(0xffe2a0),N)

 // [tengah x, tengah z, lebar, dalam, awal, arah]: jalurnya menghindari jembatan dan pulau kecil.
 const routes=[[810,1762,500,74,0,1],[810,1762,500,74,Math.PI,1],[-800,1762,480,72,1,-1],[0,3330,1250,95,2,1],[0,-1860,1080,165,2,1],[0,-1860,1080,165,5,1]]
 const hulls=many(cube,lambert(),routes.length,[0xfff5dd,0xe0523b,0xffc24a]),decks=many(cube,lambert(),routes.length,[0x2356a8,0xfff5dd])
 const tri=new T.BufferGeometry()
 tri.setAttribute('position',new T.Float32BufferAttribute([0,0,0,-.5,0,-1,.5,0,-1],3))
 const wakes=many(tri,new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.17,depthWrite:false,side:T.DoubleSide}),routes.length)
 const bow=many(new T.CylinderGeometry(1,1,1,3),lambert(),routes.length,[0xfff5dd,0xe0523b,0xffc24a])

 // Awan lewat di atas laut saja; di atas kota hanya bayangannya, jadi kota tetap terbaca.
 const clouds=[[-1500,3760,1],[300,3900,1.25],[1500,3800,.8],[-900,-1950,1.1],[900,-2150,1.3]],puffs=[[0,0,1],[-.95,.14,.66],[.95,.1,.74],[.38,-.4,.7],[-.42,-.36,.62]]
 const puff=many(new T.IcosahedronGeometry(1,2),new T.MeshLambertMaterial({color:0xffffff,emissive:0xaebfd6,emissiveIntensity:.35}),clouds.length*puffs.length)
 const shades=[[-900,-700,1500],[800,300,1750],[-300,1000,1350],[500,2500,1500]]
 const shade=many(flat,new T.MeshBasicMaterial({map:soft,color:0x0b2340,transparent:true,opacity:.3,depthWrite:false,depthTest:false}),shades.length)
 shade.renderOrder=1
 const wrap=(v,n)=>((v+n)%(2*n)+2*n)%(2*n)-n

 return function live(t,time){
  const m=moods(time)
  uniforms.time.value=t
  for(const k of ['deep','shallow','foam'])blend(uniforms[k].value,pal[k],m)
  for(const g of grounds)blend(g.material.color,pal.base,m);blend(sun.color,pal.sun,m);blend(hemi.color,pal.sky,m);blend(hemi.groundColor,pal.land,m)
  sun.intensity=2.5-.25*m.gold-1.55*m.night
  hemi.intensity=1.5-.25*m.gold-.35*m.night
  lampGlow.material.opacity=.85*Math.max(m.night,.4*m.gold)
  floodGlow.material.opacity=.4*m.night
  beams.material.opacity=.9*Math.max(m.night,.35*m.gold)
  puff.material.emissiveIntensity=.35*(1-m.night)
  shade.material.opacity=.3*(1-m.night)
  for(let i=0;i<N;i++){
   const k=[0,1,2,0,1,2,3,3,4][i%9],way=k===4||i%2?1:-1,[cx,cz,hw,hd]=loops[k]
   const [x,z,face]=lap([cx,cz,hw+way*9,hd+way*9],i*577+way*t*(58+i%5*7)),ry=face+(way<0?Math.PI:0)
   put(bodies,i,x,8,z,14,9,29,ry);put(cabins,i,x,15,z,12,7,15,ry)
   put(beams,i,x+Math.sin(ry)*34,14,z+Math.cos(ry)*34,34,1,62,ry)
  }
  routes.forEach(([cx,cz,w,d,start,way],i)=>{
   const a=start+way*t*.045,x=cx+Math.cos(a)*w,z=cz+Math.sin(a)*d
   const ry=Math.atan2(-Math.sin(a)*w*way,Math.cos(a)*d*way),y=2.5*Math.sin(t*1.3+i),sx=Math.sin(ry),sz=Math.cos(ry)
   put(hulls,i,x,6+y,z,44,24,104,ry);put(decks,i,x-sx*12,27+y,z-sz*12,31,22,46,ry)
   put(bow,i,x+sx*62,6+y,z+sz*62,25,24,25,ry)
   put(wakes,i,x+sx*40,-3,z+sz*40,105,1,300,ry)
  })
  clouds.forEach(([x,z,s],i)=>puffs.forEach(([a,b,k],j)=>put(puff,i*puffs.length+j,wrap(x+t*(17+i*3),2900)+a*150*s,430+i*30,z+b*150*s,150*k*s,62*k*s,105*k*s)))
  shades.forEach(([x,z,s],i)=>put(shade,i,wrap(x+t*(20+i*4),2900),1,z,s,1,s*.6))
  for(const mesh of [bodies,cabins,beams,hulls,decks,bow,wakes,puff,shade])mesh.instanceMatrix.needsUpdate=true
  return m
 }
}
