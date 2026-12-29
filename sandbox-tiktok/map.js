import {atlas,southAtlas} from './atlas.js'
import {homes,southRoads} from './plan.js'
const area=i=>i<8?'Melati':i<16?'Kenanga':i<64?'Pulau Warga':'Taman Garuda'
const address=i=>area(i)+' · '+homes[i][2]
export function directions(i){
 const [x,z]=homes[i], sign=Math.sign(x)
 const line=[[0,0]]
 if(i<16)line.push([-610,0],[-610,Math.sign(z)*760])
 else{
  line.push([sign*260,0],[sign*260,960],[0,960],[0,2130])
  const street=southRoads.filter(r=>r[1]===r[3]).map(r=>r[1]).sort((a,b)=>Math.abs(a-z)-Math.abs(b-z))[0]
  if(street>2130){
   const lane=sign*(street<=2830?330:1265)
   line.push([lane,2130],[lane,street])
  }
 }
 line.push([x,line.at(-1)[1]],[x,z])
 return line
}
export function cityMap(root,plot){
 const own=Number.isInteger(plot)&&!!homes[plot]
 let target=own?plot:null
 root.className='nbmap'
 root.innerHTML=`<header><div><small>NUSA BINTANG · PETA LIVE</small><h2></h2></div>
 <form><input aria-label="Kode rumah" maxlength="4" placeholder="K01, W08, G12" autocomplete="off"><button>Cari</button></form></header>
 <div class="viewport" tabindex="0" aria-label="Peta kota, geser dengan jari atau tombol panah">
 <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" role="img" aria-label="Denah Nusa Bintang">
 <g class="land"></g><g class="trail" fill="none" stroke-linejoin="round" stroke-linecap="round"><polyline stroke="white" stroke-width="9" vector-effect="non-scaling-stroke"/><polyline stroke="#1468ff" stroke-width="5" vector-effect="non-scaling-stroke"/></g>
 <g class="start"><circle r="8" fill="#1468ff" stroke="white" stroke-width="3"/></g>
 <g class="pin"><g transform="translate(0 -12)"><path d="M0 0 Q-18 -19 -18 -30 A18 18 0 1 1 18 -30 Q18 -19 0 0" fill="#ef3948" stroke="white" stroke-width="2"/><path fill="white" d="M-10 -30L0 -39L10 -30H7V-22H2V-28H-2V-22H-7V-30Z"/></g></g></svg>
 <div class="north">↑ U</div><div class="zoom"><button aria-label="Perbesar">+</button><button aria-label="Perkecil">−</button></div></div>
 <div class="tools"><button>Rumah saya</button><button>Rute</button><button>Seluruh kota</button></div>
 <p role="status"></p><details><summary>Petunjuk dari Alun-alun</summary><ol></ol></details>`
 const $=s=>root.querySelector(s),v=$('.viewport'),svg=$('svg'),hint=$('p')
 const [home,route,all]=root.querySelectorAll('.tools button')
 const inner=s=>s.slice(s.indexOf('>')+1,s.lastIndexOf('</svg>'))
 $('.land').innerHTML=inner(atlas(true))+'<rect x="-25" y="1536" width="50" height="590" fill="#344358"/><path d="M0 1536V2110" stroke="#ffda84" stroke-width="3" stroke-dasharray="21 17"/>'+inner(southAtlas())+
 homes.slice(16).map(([x,y,id])=>'<text x="'+x+'" y="'+(y+10)+'" text-anchor="middle" fill="#142441" font-size="28" font-weight="bold">'+id+'</text>').join('')
 let x=0,y=1200,k=1
 const minimum=()=>Math.min(v.clientWidth/3300,v.clientHeight/5900)
 function draw(){
  k=Math.min(3,Math.max(minimum(),k))
  x=Math.max(-1540,Math.min(1540,x));y=Math.max(-1540,Math.min(3940,y))
  const w=v.clientWidth/k,h=v.clientHeight/k
  svg.setAttribute('viewBox',[x-w/2,y-h/2,w,h].join(' '))
  $('.pin').setAttribute('transform','translate('+(target===null?'0 0':homes[target].slice(0,2).join(' '))+') scale('+1/k+')')
  $('.start').setAttribute('transform','scale('+1/k+')')
 }
 function fit(line){
  const xs=line.map(p=>p[0]),ys=line.map(p=>p[1])
  x=(Math.min(...xs)+Math.max(...xs))/2;y=(Math.min(...ys)+Math.max(...ys))/2
  k=Math.min((v.clientWidth-64)/(Math.max(...xs)-Math.min(...xs)||1),(v.clientHeight-122)/(Math.max(...ys)-Math.min(...ys)||1))
  y-=18/k;draw()
 }
 function select(i){
  target=i
  const [a,b]=homes[i],line=directions(i)
  $('h2').textContent=(i===plot?'Rumah saya · ':'')+address(i)
  $('.pin').removeAttribute('display')
  route.disabled=false;$('details').hidden=false
  for(const path of svg.querySelectorAll('polyline'))path.setAttribute('points',line.join(' '))
  const steps=line.slice(1).map(([u,w],j)=>{
   const dx=u-line[j][0],dy=w-line[j][1]
   return [(dx>0?'timur':dx<0?'barat':dy>0?'selatan':'utara'),Math.abs(dx+dy),w===2130&&!u]
  })
  hint.textContent='Alun-alun → '+(i>=16?'Jembatan Selatan → ':'')+address(i)+' · '+steps.reduce((s,r)=>s+r[1],0).toLocaleString('id-ID')+' stud'
  $('ol').innerHTML=steps.map(([dir,d,bridge])=>'<li>Ke '+dir+' sejauh '+d+' stud'+(bridge?' melewati Jembatan Selatan':'')+'.</li>').join('')
  x=a;y=b;k=Math.min(1.1,v.clientWidth/510);draw()
 }
 home.disabled=!own;home.onclick=()=>select(plot)
 route.onclick=()=>{fit(directions(target));$('details').open=true}
 all.onclick=()=>fit([[-1536,-1536],[1536,3940]])
 if(own)select(plot)
 else{
  $('h2').textContent='Jelajah kota';$('.pin').setAttribute('display','none')
  route.disabled=true;$('details').hidden=true
  hint.textContent='Cari kode rumah atau ketuk rumah di peta. Alamat pribadi muncul setelah login jika tersedia.'
  all.click()
 }
 $('form').onsubmit=e=>{
  e.preventDefault()
  const id=$('input').value.trim().toUpperCase().replace(/^([KWG])(\d)$/,'$10$2')
  const i=homes.findIndex(p=>p[2]===id)
  if(i<0){hint.textContent='Kode tidak ditemukan. Coba K01–K16, W01–W48 atau G01–G64.';return}
  select(i)
 }
 function zoom(f,a=0,b=0){
  const old=k;k=Math.min(3,Math.max(minimum(),k*f))
  x+=a*(1/old-1/k);y+=b*(1/old-1/k);draw()
 }
 $('.zoom button').onclick=()=>zoom(1.6)
 $('.zoom button:last-child').onclick=()=>zoom(1/1.6)
 svg.onwheel=e=>{e.preventDefault();const r=svg.getBoundingClientRect();zoom(e.deltaY<0?1.22:1/1.22,e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2)}
 const touches=new Map()
 let tap
 const distance=()=>{const [a,b]=touches.values();return Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)}
 svg.onpointerdown=e=>{svg.setPointerCapture(e.pointerId);touches.set(e.pointerId,e);tap=touches.size===1?e:null}
 svg.onpointermove=e=>{
  const prev=touches.get(e.pointerId);if(!prev)return
  if(tap&&Math.hypot(e.clientX-tap.clientX,e.clientY-tap.clientY)>5)tap=null
  const d=touches.size===2?distance():0
  touches.set(e.pointerId,e)
  if(d)zoom(distance()/d)
  else{x-=(e.clientX-prev.clientX)/k;y-=(e.clientY-prev.clientY)/k;draw()}
 }
 svg.onpointercancel=e=>{touches.delete(e.pointerId);tap=null}
 svg.onpointerup=e=>{
  touches.delete(e.pointerId);if(!tap)return
  const pt=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse())
  const i=homes.findIndex(([u,w])=>Math.abs(pt.x-u)<62&&Math.abs(pt.y-w)<62)
  if(i>=0)select(i)
  tap=null
 }
 v.onkeydown=e=>{
  if(!e.key.startsWith('Arrow'))return
  e.preventDefault();x+=((e.key==='ArrowRight')-(e.key==='ArrowLeft'))*60/k;y+=((e.key==='ArrowDown')-(e.key==='ArrowUp'))*60/k;draw()
 }
 const resize=new ResizeObserver(()=>{if(root.isConnected)draw();else resize.disconnect()})
 resize.observe(v)
}
