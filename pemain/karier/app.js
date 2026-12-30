import {setup} from './market.js'
import {estates} from '/sandbox-tiktok/karier/rig/estates.js'
import {homes} from '/sandbox-tiktok/plan.js'
const $=id=>document.getElementById(id)
const publicKey='sb_publishable_1wCxI4Rq0GcFoXqKNka6zA_VWieiA69'
const key='tm:production:session'
const channel='nb-career-'+crypto.randomUUID()
const stream=new BroadcastChannel(channel)
let session,snap,closing=false
try{session=JSON.parse(sessionStorage.getItem(key))}catch{}
function exit(){
 if(closing)return
 closing=true
 sessionStorage.removeItem(key)
 stream.postMessage(null)
 document.querySelector('main').hidden=true
 location.replace('/pemain/')
}
async function request(action){
 return fetch('https://khwnixgiutffchuuzrsg.supabase.co/functions/v1/tarkam-tiktok-player',{
 method:'POST',headers:{'Content-Type':'application/json'},cache:'no-store',credentials:'omit',redirect:'error',
 body:JSON.stringify({action,ticket:session.ticket}),signal:AbortSignal.timeout(12000),keepalive:action==='logout'})
}
$('logout').onclick=()=>{request('logout').catch(()=>{});exit()}
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
if(!session?.ticket||!(session.until>Date.now())){
 exit()
 throw Error('Sesi berakhir')
}
setTimeout(exit,Math.min(3600000,session.until-Date.now()))
async function read(){
 const r=await request('view')
 if(r.status===401||r.status===403)exit()
 if(!r.ok||closing)throw Error()
 const {handle,base,source,patch,synced}=await r.json()
 return {source,until:session.until,card:{...base,...patch,tiktok:handle},edited:Object.keys(patch).length>0,synced}
}
try{snap=await read();$('status').hidden=true}
catch{
 $('status').textContent='Profil belum bisa dimuat. '
 const retry=document.createElement('button')
 retry.textContent='Coba lagi';retry.onclick=()=>location.reload()
 $('status').append(retry)
 throw Error('Profil tidak tersedia')
}
const esc=v=>String(v??'—').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
const nb=v=>v.toLocaleString('id-ID')+' NB'

let tab='Karier',pose='idle',inside=false,draw,roster=[],loaded=false,loading=false,online=true
let s,team,stats,titles
function update(){
 const p=snap.card
 s={...p,number:p.number??"–",club:p.club||'Tanpa klub',boot:'#ffbe27'}
}
function broadcast(){
 const {name,role,club,number,level,plot,ovr,tier,routine,pitch}=s
 stream.postMessage({tiktok:s.tiktok,until:snap?.until,name,role,club,number,level,plot,ovr,tier,routine,pitch})
}
stream.onmessage=broadcast
$('preview').href='/sandbox-tiktok/karier/preview.html?v=registered1#'+channel
const visitor=snap.source==='visitor',leagueOnly=snap.source!=='live'
const market=setup(session.ticket,publicKey,exit)
const tabs=['Karier','Prestasi','Market','Statistik','Klub','Jelajah Kota',...(leagueOnly?[]:['Rumah','Peta','Bank NB'])]
const actions={idle:'Santai',juggle:'Juggling',goal:'Selebrasi'}
const row=(name,right)=>'<div class="row"><span>'+esc(name)+'</span><b>'+right+'</b></div>'
const card=(heading,body)=>'<section class="card"><h2>'+esc(heading)+'</h2>'+body+'</section>'
const grid=(...items)=>'<div class="grid">'+items.join('')+'</div>'
const go=(t,label=t)=>'<button data-tab="'+t+'">'+esc(label)+'</button>'
const strip=items=>'<div class="flex">'+items.join('')+'</div>'
const meter=n=>'<progress max="100" value="'+Number(n)+'"></progress>'
const value=n=>Number.isFinite(n)?Math.round(n):'—'
const address=()=>homes[s.plot]?.[2]??'—'
const source=()=> (snap.edited?'Diedit admin · ':'')+(visitor?'Pengunjung':leagueOnly?'Season 2':'Data LIVE · '+new Date(snap.synced).toLocaleString('id-ID',{timeZone:'Asia/Jakarta'})+' WIB')
function fitness(){
 if(visitor)return card('Mulai karier','<p>Ikuti LIVE Garuda FC dengan akun TikTok yang sama. Setelah data pemain tersedia, masuk kembali untuk melihat progresmu.</p>')
 if(leagueOnly)return card('Atribut Season 2',Object.entries(s.attributes||{}).map(([k,v])=>row(k.toUpperCase(),value(v))+(Number.isFinite(v)?meter(v):'')).join('')||'Belum tersedia')
 return card('Kondisi pemain',Object.entries({fisik:'Fisik',skill:'Skill',stamina:'Stamina',energi:'Energi',kompak:'Kekompakan'}).map(([key,label])=>{
  const n=s.life?.[key];return row(label,value(n))+(Number.isFinite(n)?meter(n):'')
 }).join(''))
}
function summary(){
 if(visitor)return card('@'+s.tiktok,'<p>Profil pengunjung aktif. Belum ada pemain LIVE atau Season 2 yang cocok.</p>'+strip([go('Jelajah Kota'),'<a class="link" href="/#liga-s2">Liga S2 ↗</a>']))
 if(leagueOnly)return card('@'+s.tiktok,'<small>Username TikTok cocok · Season 2</small><p>Saldo NB, stamina dan rumah tersedia setelah akun ini terdaftar sebagai warga LIVE.</p>'+strip([go('Jelajah Kota'),go('Klub'),'<a class="link" href="/#liga-s2">Liga S2 ↗</a>']))
 return card('Rumah '+address()+' · Lv. '+s.level,'<small>'+esc(source())+'</small><p>'+esc(snap?'@'+s.tiktok.replace(/^@/,''):'Profil contoh')+'</p>'+strip([go('Rumah','Lihat rumah'),go('Peta','Rute'),go('Jelajah Kota')]))
}
function bank(){if(leagueOnly)return '';return card('Bank NB',row('Saldo',nb(s.wallet))+row('Gaji',Number.isFinite(s.salary)?nb(s.salary):'—')+'<p>Transaksi dan latihan dilakukan di LIVE.</p>')}
function metrics(){
 if(leagueOnly)return card('Profil liga',row('Klub',esc(s.club))+row('Posisi',esc(s.role))+row('Nomor',esc(s.number))+row('OVR',value(s.ovr)))
 const a=stats||{},b=s.games||{}
 return card('Statistik pertandingan',(team?row('Tim Season 2',esc(team)):'')+Object.entries({'Main':b.matches??a.games,'Gol':b.goals??a.goals,'Assist':b.assists??a.assists,'Menang':b.wins,'Tekel':a.tackles,'Penyelamatan':a.saves,'Pemain terbaik':a.motm}).map(([k,v])=>row(k,value(v))).join(''))
}
function club(){
 const clubName=team||s.club
 const real=roster.filter(p=>(p.team||p.club)===clubName)
 if(leagueOnly&&!visitor&&!real.some(own))real.unshift(s)
 return card('Skuad · '+clubName,'<p>Direktori publik saat dibuka.</p>'+(!loaded?'Memuat…':real.length?real.map(p=>row('#'+(p.number??'–')+' · '+p.name,esc(p.role)+' · '+esc(p.ovr))).join(''):'Skuad belum tersedia.')+strip(['<a class="link" href="/#klub-s2">Formasi resmi ↗</a>']))
}
function screen(){
 switch(tab){
 case 'Karier':return grid(metrics(),visitor?'':bank()||club())
 case 'Jelajah Kota':return grid(summary(),card('Kamera kota','<p>Tur otomatis tetap berjalan. Pilih Ikuti saya untuk melihat ilustrasi aktivitas LIVE yang tersedia. Kalau offline, kamera mengarah ke rumah. Geser untuk menjelajah bebas.</p>'))
 case 'Rumah':return ''
 case 'Peta':return '<div id="city"></div>'
 case 'Klub':return grid(club(),card('Kompetisi','<a class="link" href="/#liga-s2">Bagan resmi ↗</a>'))
 case 'Statistik':return grid(metrics(),fitness())
 case 'Bank NB':return bank()
 case 'Prestasi':return '<div id="honors" class="grid">Memuat prestasi…</div>'
 case 'Market':return market.market()
 }
}
function display(){
 $('board').hidden=!['Karier','Rumah','Prestasi'].includes(tab)
 $('tour').hidden=tab!=='Jelajah Kota'
 if(tab==='Jelajah Kota'&&!$('tour').src)$('tour').src=$('preview').href
 $('nav').innerHTML=tabs.map(t=>'<button data-tab="'+t+'" class="'+(tab===t?'active':'')+'">'+t+'</button>').join('')
 const active=$('nav').querySelector('.active')
 $('nav').scrollLeft=active.offsetLeft-$('nav').offsetLeft-70
 $('wallet').textContent=visitor?'Pengunjung':leagueOnly?'Season 2':nb(s.wallet)
 const matchLabel=!visitor?'TikTok @'+s.tiktok.replace(/^@/,'')+' cocok dengan profil pemain · ':''
 $('source').textContent=matchLabel+source()+' · '+(online?(tab==='Market'?'Lelang aktif':'Hanya baca'):'Koneksi terputus · menampilkan salinan terakhir')
 $('identity').innerHTML='<small>'+esc(s.tier)+' · '+esc(s.role)+'</small><h1 dir="auto">'+esc(s.name)+'</h1><p>'+(s.number==='–'?'':'#'+esc(s.number)+' · ')+esc(s.club)+'</p><div class="ovr">'+value(s.ovr)+' <span>OVR</span></div><div class="meter">Stamina · '+value(s.life?.stamina)+(Number.isFinite(s.life?.stamina)?meter(s.life.stamina):'')+'</div>'
 if(leagueOnly)$('identity').querySelector('.meter').remove()
 $('control').innerHTML=tab==='Rumah'?'<button data-action="interior">'+(inside?'Lihat fasad':'Masuk rumah')+'</button>':tab==='Prestasi'?'<b>Piala Nusa · Pratinjau 3D</b>':Object.entries(actions).map(([k,v])=>'<button class="'+(k===pose?'active':'')+'" data-pose="'+k+'">'+v+'</button>').join('')
 $('side').innerHTML=tab==='Rumah'?summary()+card(estates[s.level][0],'<p>'+esc(estates[s.level][1])+'</p>'):tab==='Prestasi'?market.trophies(titles):summary()+fitness()
 if(tab!=='Market'||!$('auction'))$('screen').innerHTML=screen()
 market.mount()
 if(visitor&&!s.ovr)$('identity').querySelector('.ovr').remove()
 if(tab==='Peta'){
  const root=$('city')
  import('/sandbox-tiktok/map.js').then(({cityMap})=>{if(root.isConnected)cityMap(root,s.plot)}).catch(()=>root.textContent='Peta tidak tersedia.')
 }
 if((tab==='Klub'||tab==='Karier'&&leagueOnly&&!visitor)&&!loaded)loadRoster()
 draw?.(s,tab==='Rumah'?(inside?'inside':'home'):tab==='Prestasi'?'cup':pose)
 broadcast()
}
const own=p=>p.tiktok?.replace(/^@/,'').toLowerCase()===snap.card.tiktok
async function publicRow(name){
 const r=await fetch('https://khwnixgiutffchuuzrsg.supabase.co/rest/v1/rpc/'+name,{method:'POST',headers:{'Content-Type':'application/json',apikey:publicKey},body:'{}',signal:AbortSignal.timeout(10000)})
 if(!r.ok)throw Error()
 return r.json()
}
async function loadRoster(){
 if(loading)return
 loading=true
 try{
  roster=await publicRow('s2_rosters')
  team=roster.find(own)?.team
  if(tab==='Karier'){loaded=true;display()}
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
// Notifications are untrusted hints. Only read() supplies player data.
let socket,heartbeat,retry,timer,joined=false,busy=false,pending=false,lastRead=0,backoff=1000
function schedule(delay=0){
 clearTimeout(timer)
 if(closing||document.hidden)return
 timer=setTimeout(refresh,Math.max(delay,750-(Date.now()-lastRead)))
}
async function refresh(){
 if(closing||document.hidden)return
 if(busy){pending=true;return}
 busy=true;lastRead=Date.now()
 try{
  const next=await read()
  if(next.source!==snap.source)return location.reload()
  if(!online||JSON.stringify(next)!==JSON.stringify(snap)){
   const prior=s.plot
   snap=next;online=true;update()
   if(tab!=='Peta'||prior!==s.plot)display()
   else broadcast()
  }
 }catch{online=false;$('source').textContent=source()+' · Terputus, mencoba lagi…'}
 finally{
  busy=false
  schedule(pending?0:!joined||!online?3500:leagueOnly?30000:15000)
  pending=false
 }
}
function disconnect(){
 clearTimeout(retry);clearInterval(heartbeat);clearTimeout(timer)
 const ws=socket
 socket=null;joined=false
 ws?.close()
}
function connect(){
 if(closing||document.hidden||socket||!window.WebSocket)return
 const endpoint=new URL('wss://khwnixgiutffchuuzrsg.supabase.co/realtime/v1/websocket')
 endpoint.search=new URLSearchParams({apikey:publicKey,vsn:'1.0.0'})
 let ws
 try{ws=socket=new WebSocket(endpoint)}catch{return}
 const topic='realtime:tm-dashboard-v1'
 let ref=0,lastReply=Date.now()
 const send=(topic,event,payload)=>ws.send(JSON.stringify({topic,event,payload,ref:String(++ref)}))
 const timeout=setTimeout(()=>{if(ws===socket&&!joined)ws.close()},9000)
 ws.onopen=()=>{
  if(socket!==ws)return ws.close()
  send(topic,'phx_join',{config:{broadcast:{ack:false,self:false},presence:{enabled:false},postgres_changes:[],private:false}})
  heartbeat=setInterval(()=>{
   if(Date.now()-lastReply>50000)return ws.close()
   if(ws.readyState===1)send('phoenix','heartbeat',{})
  },20000)
 }
 ws.onmessage=({data})=>{
  if(ws!==socket)return
  let msg
  try{msg=JSON.parse(data)}catch{return}
  if(msg.event==='phx_error'||msg.event==='phx_close'||msg.payload?.status==='error')return ws.close()
  if(msg.event==='phx_reply')lastReply=Date.now()
  if(msg.topic!==topic)return
  if(msg.event==='phx_reply'&&msg.payload?.status==='ok'){
   joined=true;backoff=1000;clearTimeout(timeout);schedule()
  }
  if(msg.event==='broadcast'&&msg.payload?.event==='updated')schedule()
 }
 ws.onclose=()=>{
  clearTimeout(timeout)
  if(ws!==socket)return
  disconnect()
  if(closing||document.hidden)return
  schedule(1000)
  retry=setTimeout(connect,backoff)
  backoff=Math.min(30000,backoff*2)
 }
}
function resume(){
 if(document.hidden)return disconnect()
 schedule();connect()
}
document.addEventListener('visibilitychange',resume)
window.addEventListener('pagehide',disconnect)
window.addEventListener('online',resume)
update();display();schedule(3500);connect()
if(!visitor){
 loadRoster()
 Promise.all(['s2_hall_stats','s2_ballon_hall'].map(name=>publicRow(name).catch(()=>null))).then(([rows,awards])=>{
  stats=rows?.find(own);titles=awards?(awards.find(own)?.titles??0):undefined
  if(['Karier','Prestasi','Statistik'].includes(tab))display()
 })
}
import('/sandbox-tiktok/karier/stage.js?v=registered1').then(({stage})=>{draw=stage($('model'));display()}).catch(e=>{console.error(e);$('control').textContent='3D tidak tersedia. Aktifkan WebGL untuk melihat pemain.'})
