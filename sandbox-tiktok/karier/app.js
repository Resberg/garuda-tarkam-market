import {estates} from './rig/estates.js'
import {homes} from '../plan.js'
const $=id=>document.getElementById(id)
const snapshotKey='garuda:career:copy'
const linked=location.search==='?profil'
let exit, snap=null
try{if(linked)snap=JSON.parse(sessionStorage.getItem(snapshotKey))}catch{}
if(linked&&(!snap?.card?.tiktok||!Number.isFinite(snap.until)||snap.until<=Date.now()||(snap.source!=='s2'&&!Number.isInteger(snap.card.wallet)))){
 sessionStorage.removeItem(snapshotKey);sessionStorage.removeItem('garuda:career:current')
 location.replace('../?mode=player')
 throw Error('Sesi uji berakhir')
}
if(snap){
 exit=()=>{sessionStorage.removeItem(snapshotKey);sessionStorage.removeItem('garuda:career:current');stream.postMessage(null);location.replace('../?mode=player')}
 setTimeout(exit,snap.until-Date.now())
 const close=document.createElement('button')
 close.textContent='Tutup sesi';close.onclick=exit
 document.querySelector('#sandbox div').append(close)
 window.addEventListener('pageshow',()=>{if(Date.now()>=snap.until||!sessionStorage.getItem(snapshotKey))exit()})
}
const esc=v=>String(v??'—').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
const nb=v=>v.toLocaleString('id-ID')+' NB'

const channel='nb-career-'+crypto.randomUUID()
const stream=new BroadcastChannel(channel)
let tab='Karier',pose='idle',inside=false,draw,roster=[],loaded=false,loading=false,online=true
const sample={name:'Arga',club:'Garuda Eleven FC',role:'ST',tier:'Tim Kota',number:10,ovr:82,wallet:2450,level:1,plot:87,life:{fisik:76,skill:87,stamina:84,energi:79,kompak:70}}
let s
function update(){
 const p=snap?.card||sample
 s={...p,club:p.team||p.club||'Tanpa klub',boot:'#ffbe27'}
}
function broadcast(){
 const {name,role,club,number,level,plot,ovr,tier,routine,pitch}=s
 stream.postMessage({until:snap?.until,name,role,club,number,level,plot,ovr,tier,routine,pitch})
}
stream.onmessage=broadcast
$('preview').href='preview.html#'+channel
const leagueOnly=snap?.source==='s2'
const tabs=leagueOnly?['Karier','Jelajah Kota','Klub','Statistik']:['Karier','Jelajah Kota','Rumah','Peta','Klub','Statistik','Bank NB','Trofi']
const actions={idle:'Santai',juggle:'Juggling',goal:'Selebrasi'}
const row=(name,right)=>'<div class="row"><span>'+esc(name)+'</span><b>'+right+'</b></div>'
const card=(heading,body)=>'<section class="card"><h2>'+esc(heading)+'</h2>'+body+'</section>'
const grid=(...items)=>'<div class="grid">'+items.join('')+'</div>'
const go=(t,label=t)=>'<button data-tab="'+t+'">'+esc(label)+'</button>'
const strip=items=>'<div class="flex">'+items.join('')+'</div>'
const meter=n=>'<progress max="100" value="'+Number(n)+'"></progress>'
const value=n=>Number.isFinite(n)?Math.round(n):'—'
const address=()=>homes[s.plot]?.[2]??'—'
const source=()=>leagueOnly?'Kartu Season 2':!snap?'Contoh · Arga':(snap.edited?'Edit admin Sandbox':'Salinan LIVE')+' · '+new Date(snap.synced).toLocaleString('id-ID',{timeZone:'Asia/Jakarta'})+' WIB'
function fitness(){
 if(leagueOnly)return card('Atribut Season 2',Object.entries(s.attributes||{}).map(([k,v])=>row(k.toUpperCase(),value(v))).join(''))
 return card('Kondisi pemain',Object.entries({fisik:'Fisik',skill:'Skill',stamina:'Stamina',energi:'Energi',kompak:'Kekompakan'}).map(([key,label])=>{
  const n=s.life?.[key];return row(label,value(n))+(Number.isFinite(n)?meter(n):'')
 }).join(''))
}
function summary(){
 if(leagueOnly)return card('@'+s.tiktok,'<small>Username TikTok cocok · Season 2</small><p>Saldo NB, stamina dan rumah tersedia setelah akun ini terdaftar sebagai warga LIVE.</p>'+strip([go('Jelajah Kota'),go('Klub'),'<a class="link" href="/#liga-s2">Liga S2 ↗</a>']))
 return card('Rumah '+address()+' · Lv. '+s.level,'<small>'+esc(source())+'</small><p>'+esc(snap?'@'+s.tiktok.replace(/^@/,''):'Profil contoh')+'</p>'+strip([go('Rumah','Lihat rumah'),go('Peta','Rute'),go('Jelajah Kota')]))
}
function bank(){if(leagueOnly)return '';return card('Bank NB',row('Saldo',nb(s.wallet))+row('Gaji',Number.isFinite(s.salary)?nb(s.salary):'—')+'<p>Transaksi dan latihan dilakukan di LIVE.</p>')}
function metrics(){
 if(leagueOnly)return card('Profil liga',row('Klub',esc(s.club))+row('Posisi',esc(s.role))+row('Nomor',esc(s.number))+row('OVR',Number(s.ovr)))
 const a=snap?.stats||{},b=s.games||{}
 return card('Statistik pertandingan',Object.entries({'Main':b.matches??a.games,'Gol':b.goals??a.goals,'Assist':b.assists??a.assists,'Menang':b.wins,'Tekel':a.tackles,'Penyelamatan':a.saves,'Pemain terbaik':a.motm}).map(([k,v])=>row(k,value(v))).join(''))
}
function club(){
 const real=roster.filter(p=>(p.team||p.club)===s.club)
 if(leagueOnly)real.unshift(s)
 return card('Skuad · '+s.club,'<p>Direktori publik saat dibuka.</p>'+(!loaded?'Memuat…':real.length?real.map(p=>row('#'+p.number+' · '+p.name,esc(p.role)+' · '+esc(p.ovr))).join(''):'Skuad belum tersedia.')+strip(['<a class="link" href="/#klub-s2" target="_blank" rel="noopener">Formasi resmi ↗</a>']))
}
function screen(){
 switch(tab){
 case 'Karier':return grid(metrics(),bank())
 case 'Jelajah Kota':return grid(summary(),card('Kamera kota','<p>Tur otomatis tetap berjalan. Pilih Ikuti saya untuk melihat ilustrasi aktivitas LIVE yang tersedia. Kalau offline, kamera mengarah ke rumah. Geser untuk menjelajah bebas.</p>'))
 case 'Rumah':return ''
 case 'Peta':return '<div id="city"></div>'
 case 'Klub':return grid(club(),card('Kompetisi','<a class="link" href="/#liga-s2" target="_blank" rel="noopener">Bagan resmi ↗</a>'))
 case 'Statistik':return grid(metrics(),fitness())
 case 'Bank NB':return bank()
 case 'Trofi':return ''
 }
}
function display(){
 $('board').hidden=!['Karier','Rumah','Trofi'].includes(tab)
 $('tour').hidden=tab!=='Jelajah Kota'
 if(tab==='Jelajah Kota'&&!$('tour').src)$('tour').src=$('preview').href
 $('nav').innerHTML=tabs.map(t=>'<button data-tab="'+t+'" class="'+(tab===t?'active':'')+'">'+t+'</button>').join('')
 const active=$('nav').querySelector('.active')
 $('nav').scrollLeft=active.offsetLeft-$('nav').offsetLeft-70
 $('wallet').textContent=leagueOnly?'Season 2':nb(s.wallet)
 const matchLabel=snap?'TikTok @'+s.tiktok.replace(/^@/,'')+' cocok dengan profil pemain · ':''
 $('source').textContent=matchLabel+source()+' · '+(online?'Hanya baca':'Koneksi terputus · menampilkan salinan terakhir')
 $('identity').innerHTML='<small>'+esc(s.tier)+' · '+esc(s.role)+'</small><h1 dir="auto">'+esc(s.name)+'</h1><p>'+(s.number==='–'?'':'#'+esc(s.number)+' · ')+esc(s.club)+'</p><div class="ovr">'+Number(s.ovr)+' <span>OVR</span></div><div class="meter">Stamina · '+value(s.life?.stamina)+(Number.isFinite(s.life?.stamina)?meter(s.life.stamina):'')+'</div>'
 if(leagueOnly)$('identity').querySelector('.meter').remove()
 $('control').innerHTML=tab==='Rumah'?'<button data-action="interior">'+(inside?'Lihat fasad':'Masuk rumah')+'</button>':tab==='Trofi'?'<b>Piala Nusa · Pratinjau 3D</b>':Object.entries(actions).map(([k,v])=>'<button class="'+(k===pose?'active':'')+'" data-pose="'+k+'">'+v+'</button>').join('')
 $('side').innerHTML=tab==='Rumah'?summary()+card(estates[s.level][0],'<p>'+esc(estates[s.level][1])+'</p>'):tab==='Trofi'?card('Ruang trofi',row('Ballon d’Or',value(snap?.titles))+'<p>Pratinjau piala 3D</p>'):summary()+fitness()
 $('screen').innerHTML=screen()
 if(tab==='Peta'){
  const root=$('city')
  import('../map.js').then(({cityMap})=>{if(root.isConnected)cityMap(root,s.plot)}).catch(()=>root.textContent='Peta tidak tersedia.')
 }
 if(tab==='Klub'&&!loaded)loadRoster()
 draw?.(s,tab==='Rumah'?(inside?'inside':'home'):tab==='Trofi'?'cup':pose)
 broadcast()
}
async function loadRoster(){
 if(loading)return
 loading=true
 try{
  const r=await fetch('https://khwnixgiutffchuuzrsg.supabase.co/rest/v1/rpc/s2_rosters',{method:'POST',headers:{'Content-Type':'application/json',apikey:'sb_publishable_1wCxI4Rq0GcFoXqKNka6zA_VWieiA69'},body:'{}',signal:AbortSignal.timeout(10000)})
  if(r.ok)roster=await r.json()
 }catch{}finally{loaded=true;loading=false;if(tab==='Klub')display()}
}

document.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b)return
 const {action,tab:t,pose:p}=b.dataset
 if(action==='interior')inside=!inside
 else if(t&&tabs.includes(t)){tab=t;window.scrollTo(0,0)}
 else if(p&&Object.hasOwn(actions,p))pose=p
 else return
 display()
})
async function refresh(){
 if(!snap?.ticket||Date.now()>=snap.until)return
 try{
  const r=await fetch('https://khwnixgiutffchuuzrsg.supabase.co/functions/v1/tarkam-tiktok-sandbox',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'view',ticket:snap.ticket}),redirect:'error',signal:AbortSignal.timeout(9000)})
  if(r.status===401||r.status===403)return exit()
  if(!r.ok)throw Error()
  const {base,patch,synced}=await r.json()
  const next={...snap,card:{team:snap.card.team,tiktok:snap.card.tiktok,style:snap.card.style,...base,...patch},plot:patch.plot??base.plot,synced,edited:Object.keys(patch).length>0}
  if(sessionStorage.getItem(snapshotKey)&&Date.now()<snap.until){
   sessionStorage.setItem(snapshotKey,JSON.stringify(next))
   const changed=!online||JSON.stringify(next.card)!==JSON.stringify(snap.card)
   const prior=s.plot
   online=true;snap=next;update()
   if(changed&&(tab!=='Peta'||prior!==s.plot))display()
   else broadcast()
  }
 }catch{online=false;$('source').textContent=source()+' · Terputus, mencoba lagi…'}
 setTimeout(refresh,15000)
}
update();display();refresh()
if(snap?.card?.tiktok?.replace(/^@/,'').toLowerCase()==='garudafc.id'){
 const access=document.createElement('a')
 access.className='link';access.href='admin.html';access.textContent='Panel admin S2 · verifikasi akses'
 $('nav').after(access);access.style.cssText='display:inline-block;margin:0 0 14px 3%;'
}
import('./stage.js').then(({stage})=>{draw=stage($('model'));display()}).catch(e=>{console.error(e);$('control').textContent='3D tidak tersedia. Aktifkan WebGL untuk melihat pemain.'})
