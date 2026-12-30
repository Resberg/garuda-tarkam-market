import {tintOf} from './uniform.js'
import * as T from './rig/three.module.js'
import {miniature} from './city/minicity.js?v=registered1'
import {nusaRig} from './rig/nusa-rig.js'
import {homes,clubs,districts,plots,southPlots,pitches} from '../plan.js'
const $=id=>document.getElementById(id),canvas=$('town')
const channel=new BroadcastChannel(location.hash.slice(1)||'empty-tour')
let player=null,validUntil=0
channel.onmessage=({data})=>{player=data?.name?data:null;validUntil=data?.until||0}
channel.postMessage('ready')
function start(){
 const renderer=new T.WebGLRenderer({canvas,antialias:true})
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.4))
 const {model,cam,warga,update}=miniature(nusaRig)
 let lastRoster=''
 async function loadPeople(){
  try{
   const r=await fetch('https://khwnixgiutffchuuzrsg.supabase.co/rest/v1/rpc/s2_rosters',{method:'POST',headers:{'Content-Type':'application/json',apikey:'sb_publishable_1wCxI4Rq0GcFoXqKNka6zA_VWieiA69'},body:'{}',signal:AbortSignal.timeout(12000)})
   if(!r.ok)throw Error()
   const rows=await r.json()
   const members=rows.filter(p=>p.name&&p.tiktok&&p.number!=null).map(p=>({
    name:p.name,number:p.number,role:p.role,tiktok:p.tiktok.replace(/^@/,'').toLowerCase(),tint:tintOf(p.club)
   }))
   const key=JSON.stringify(members)
   if(key!==lastRoster){warga.roster(members);lastRoster=key}
  }catch{}finally{setTimeout(loadPeople,lastRoster?120000:15000)}
 }
 loadPeople()
 const cityHouses=homes.map((h,i)=>({plot:i,color:clubs[i%8][3],name:h[2],ovr:55+i%43}))
 warga.set(cityHouses)
 const rig=nusaRig(model),p=rig.person(false),ball=rig.makeFootball()
 const fill=new T.PointLight(0xfff3d7,4600,86);model.add(fill)
 p.root.scale.setScalar(11);ball.scale.setScalar(10)
 const marker=new T.Mesh(new T.RingGeometry(10,12,40),new T.MeshBasicMaterial({color:0xffcc29,side:T.DoubleSide}))
 marker.rotation.x=-Math.PI/2;model.add(marker)
 const tour=[...districts.slice(0,2),clubs[1],['Pelabuhan',-1500,-280],clubs[4],['Pulau Warga',0,2480],['Taman Garuda',0,3370],...clubs]
 let mode='auto',stamp='',x=0,z=0,zoom=550,last=0,pan,angle=.25
 const select=m=>{mode=m;for(const b of document.querySelectorAll('button'))b.classList.toggle('active',b.id===m)}
 for(const m of ['auto','follow','home','free'])$(m).onclick=()=>select(m)
 function scale(f){select('free');zoom=T.MathUtils.clamp(zoom*f,55,2400)}
 $('plus').onclick=()=>scale(.72);$('minus').onclick=()=>scale(1.4)
 canvas.onwheel=e=>{e.preventDefault();scale(e.deltaY>0?1.13:.88)}
 canvas.onpointerdown=e=>{select('free');pan=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)}
 canvas.onlostpointercapture=()=>pan=null
 canvas.onpointermove=e=>{
  if(!pan)return
  const k=zoom*2/canvas.clientHeight,dx=(pan[0]-e.clientX)*k,dz=(pan[1]-e.clientY)*k*1.42
  x=T.MathUtils.clamp(x+dx*Math.cos(angle)+dz*Math.sin(angle),-1700,1700)
  z=T.MathUtils.clamp(z+dz*Math.cos(angle)-dx*Math.sin(angle),-1750,4050)
  pan=[e.clientX,e.clientY]
 }
 new ResizeObserver(()=>renderer.setSize(canvas.clientWidth,canvas.clientHeight,false)).observe(canvas)
 const labels={gym:'Gym',makan:'Warung',latihan:'Lapangan latihan',mobil:'Berkendara',nonton:'Tribun',toko:'Belanja',rumah:'Di rumah',jalan:'Jalan kaki',rs:'Rumah sakit',balai:'Balai kota',atap:'Atap'}
 const spots={gym:[-783,211],makan:[-183,223],rs:[-492,131],toko:[790,235],nonton:[535,-839],balai:[0,-180]}
 function frame(ms){
  requestAnimationFrame(frame)
  // A hidden iframe is 0px wide: dividing by its aspect would break zoom for good.
  if(document.hidden||!canvas.clientWidth||!canvas.clientHeight||ms-last<40)return
  const dt=Math.min(.2,(ms-last)/1000);last=ms
  const t=Date.now()/1000%86400,asp=canvas.clientWidth/Math.max(1,canvas.clientHeight)
  if(validUntil&&Date.now()>=validUntil)player=null
  const s=player,h=homes[s?.plot],r=s?.routine,active=r?.until>Date.now()&&labels[r.action]
  const a=active?r.action:'rumah',pitch=pitches[r?.pitch??s?.pitch]||pitches[1]
  const side=!h?1:s.plot<plots.length?(Math.abs(h[1])>760?-Math.sign(h[1]):Math.sign(h[1])):s.plot<plots.length+southPlots.length?[-1,1,-1,1][Math.floor((s.plot-plots.length)/12)]:[3105,3455].includes(h[1])?-1:1
  const [hx,hz]=h||[0,0]
  let [px,pz]=spots[a]||[hx,hz+side*49],py=a==='nonton'?34:4
  if(a==='latihan'){px=pitch[0]+Math.sin(t*.65)*30;pz=pitch[1];py=6}
  if(a==='jalan'){px=295;pz=240*Math.sin(t*.126)}
  if(a==='mobil'){const v=t*108%2080,i=Math.floor(v/520),u=v%520;px=[-260+u,260,260-u,-260][i];pz=[-260,-260+u,260,260-u][i]}
  warga.exclude(s?.tiktok||"")
  const show=!!h&&(mode==='follow'||mode==='home'||mode==='free')
  if(mode==='home'){px=hx;pz=hz+side*49;py=4}
  window.trackedPlot=show?s.plot:null;p.root.visible=marker.visible=show;ball.visible=show&&a==='latihan'&&mode!=='home'
  if(s&&stamp!==JSON.stringify([s.name,s.number,s.club,s.plot,s.level])){
   stamp=JSON.stringify([s.name,s.number,s.club,s.plot,s.level]);warga.set(cityHouses.map(item=>item.plot===s.plot?{...item,name:s.name,ovr:s.level>=8?92:s.level>=4?75:55,color:'#fbc131'}:item))
   p.kit(s.name,tintOf(s.club),s.number,s.name,s.role==='GK')
  }
  const walk=mode!=='home'&&['latihan','jalan','mobil'].includes(a)
  fill.visible=show;fill.position.set(px+Math.sin(angle)*27,py+30,pz+Math.cos(angle)*27)
  p.root.position.set(px,py+(walk?Math.abs(Math.sin(t*6)):0),pz)
  p.root.rotation.y=angle+.14*Math.sin(t*2)
  p.arms.forEach((o,i)=>{o.rotation.x=(i?1:-1)*Math.sin(t*6)*(walk?.65:.12);p.legs[i].rotation.x=-o.rotation.x})
  marker.position.set(px,py+.5,pz);ball.position.set(px+7,py+4+Math.abs(Math.sin(t*4))*6,pz+9)
  let title='Kamera bebas',tx=x,tz=z,size=zoom
  if(mode==='auto'){
   const stops=h?[['Rumah '+h[2],hx,hz],...tour]:tour
   const n=Math.floor(t/11)%stops.length
   ;[title,tx,tz]=stops[n];size=(n===0&&h?170:390)+52*Math.sin(t*.28);angle=.32*Math.sin(.14*t)
  }else if(mode!=='free'){
   title=h?(mode==='home'||!active?'Rumah '+h[2]:active):s?'Belum punya rumah':'Buka dari dashboard'
   tx=px;tz=pz;size=mode==='home'?140:53;angle=(px===hx&&side<0?Math.PI:0)+.18*Math.sin(t*.4)
  }
  if(mode!=='free'){
   const k=1-Math.exp(-dt*2.8)
   x+=(tx-x)*k;z+=(tz-z)*k;zoom+=(size/Math.min(1,asp)-zoom)*k
  }
  $('state').textContent=mode==='follow'?(active?'Aktivitas LIVE · ilustrasi':'Aktivitas offline · alamat terakhir'):mode==='auto'?'Tur otomatis · Nusa Bintang':'Nusa Bintang'
  $('place').textContent=title
  $('actor').textContent=s?[s.name,s.ovr!=null?s.ovr+' OVR':'',s.tier].filter(Boolean).join(' · '):''
  const y=mode==='follow'?py+12:10
  Object.assign(cam,{left:-zoom*asp,right:zoom*asp,top:zoom,bottom:-zoom})
  cam.position.set(x+Math.sin(angle)*3500,mode==='follow'?3900:4800,z+Math.cos(angle)*3500)
  cam.lookAt(x,y,z);cam.updateProjectionMatrix()
  update(t);renderer.render(model,cam)
 }
 requestAnimationFrame(frame)
}
try{start()}catch(e){console.error(e);$('state').textContent='Kota 3D tidak tersedia. Coba aktifkan WebGL.'}
