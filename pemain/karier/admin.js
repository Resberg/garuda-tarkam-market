import {handle,lookup,project,directory,leagueStats,loadArchive} from './league-profile.mjs?v=3'
let league,expires=0,inflight
async function loadLeague(){
 if(league&&Date.now()<expires)return league
 if(inflight)return inflight
 // Only public endpoints. Never pass the admin credential to the roster loader.
 const get=async path=>{
  const opts=path.startsWith('rpc/')?{method:'POST',body:'{}'}:{}
  const r=await fetch('https://khwnixgiutffchuuzrsg.supabase.co/rest/v1/'+path,{
   ...opts,headers:{apikey:'sb_publishable_1wCxI4Rq0GcFoXqKNka6zA_VWieiA69','Content-Type':'application/json'},
   cache:'no-store',redirect:'error',signal:AbortSignal.timeout(12000)})
  if(!r.ok)throw Error('Liga')
  return r.json()
 }
 const maker=createSeasonLeague({slots:seasonSlots,pitch:seasonPitch,normalize:handle})
 inflight=Promise.all([maker.seed,get('rpc/s2_rosters'),get('season2_teams?select=id,name,formation,status,players&status=eq.approved&order=created_at.desc,id.desc'),get('rpc/s2_league_read'),loadArchive().catch(()=>null)])
  .then(([base,cards,teams,state,archive])=>{
   if(!base||!state?.changes)throw Error('Liga')
   league=maker.build(base,teams,cards,state.changes)
   league.archive=archive;league.directory=directory(league,archive?.ALL_PLAYERS)
   expires=Date.now()+15000
   return league
  }).finally(()=>{inflight=null})
 return inflight
}
const $=id=>document.getElementById(id)
const device='tarkam.s2.device.v1'
let auth='',active='',record,draw,home=false,serial=0,timer,loading=false
const schema={
 name:['Nama karakter'],club:['Klub'],number:['No. punggung',1,99],
 role:['Posisi',['','GK','ST','CAM','CM','CDM','RW','LW','CB','LB','RB','BACK','CF','LM','RM','LWB','RWB']],ovr:['OVR',1,120]
}
const inputs={}
for(const [k,[title,min,max]] of Object.entries(schema)){
 const label=document.createElement('label'),field=document.createElement(Array.isArray(min)?'select':'input')
 inputs[k]=field;field.id='edit-'+k;field.required=k==='name'
 if(Array.isArray(min))min.forEach((x,i)=>field.add(new Option(x,k==='plot'?i:x)))
 else if(!min)field.maxLength=40
 else Object.assign(field,{type:'number',min,max,step:1})
 label.append(title,field,document.createElement('span'));$('fields').append(label)
}
function lock(message='Panel dikunci.'){
 auth='';active='';record=null;serial++;clearTimeout(timer)
 $('find').hidden=$('detail').hidden=true;$('access').hidden=false
 $('results').replaceChildren();$('query').value='';$('msg').textContent=message;$('editor').reset()
 $('attributes').textContent='';$('who').textContent='';$('feedback').textContent=''
 for(const f of Object.values(inputs))f.nextElementSibling.textContent=''
}
$('lock').onclick=()=>lock()
window.addEventListener('storage',e=>{if(e.key===device||e.key===null)lock()})
window.addEventListener('pagehide',()=>lock())
async function rpc(op,target,changes=null,version=null){
 const res=await fetch('https://khwnixgiutffchuuzrsg.supabase.co/rest/v1/rpc/tm_manage',{method:'POST',cache:'no-store',redirect:'error',headers:{apikey:'sb_publishable_1wCxI4Rq0GcFoXqKNka6zA_VWieiA69','Content-Type':'application/json','x-s2-admin':auth},body:JSON.stringify({op,target,changes,version}),signal:AbortSignal.timeout(12000)})
 if(res.status===401||res.status===403){lock('Masukkan kode admin Season 2 yang aktif.');throw Error()}
 if(!res.ok)throw Error()
 return res.json()
}
async function search(){
 const token=++serial
 try{
  const q=$('query').value.trim()
  const rows=await rpc('search',q)
  if(token!==serial)return
  $('msg').textContent='Mencocokkan kartu Season 2…'
  const model=await loadLeague()
  if(token!==serial)return
  // Visitor accounts may be indexed only by their handle on the server.
  const byName=Array.from(model.directory.values(),m=>m.player).filter(p=>p?.name?.trim().toLowerCase()===q.toLowerCase())
  if(q&&byName.length===1&&!rows.some(r=>handle(r.handle)===handle(byName[0].tiktok))){
   const h=handle(byName[0].tiktok)
   const found=(await rpc('search',h)).find(r=>handle(r.handle)===h)
   if(found)rows.unshift(found)
  }
  if(token!==serial)return
  $('access').hidden=true;$('find').hidden=false
  $('results').replaceChildren()
  $('msg').textContent=rows.length===35?'35 hasil pertama · ketik lebih lengkap':rows.length+' hasil'
  for(const p of rows){
   const b=document.createElement('button')
   const match=lookup(model,p.handle)
   const resolved=match.player
   const kind=match.ambiguous?'Periksa username':resolved?match.kind:p.kind
   const label=resolved&&handle(p.name)===handle(p.handle)?match.player.name:p.name
   b.textContent=kind+" · "+label+' · '+(p.handle?'@'+p.handle:'Tanpa TikTok')
   b.onclick=()=>select(p.pid)
   $('results').append(b)
  }
 }catch{if(token===serial)$('msg').textContent='Data admin atau Liga belum bisa dimuat. Periksa koneksi dan coba lagi.'}
}
$('access').onsubmit=e=>{e.preventDefault();auth=$('code').value.trim();$('code').value='';search()}
$('query').oninput=()=>{clearTimeout(timer);timer=setTimeout(search,250)}
const read=()=>Object.fromEntries(Object.entries(inputs).map(([k,f])=>[k,f.type==='number'&&f.value!==''?Number(f.value):f.value.trim()]))
function paint(){
 if(!draw||!record)return
 $('view').hidden=record.source!=='live'
 const p=read()
 if(!p.name||!inputs.number.validity.valid)return
 draw({...p,club:p.club||'',boot:'#ffbe27'},home?'home':'idle')
}
function display(data){
 home=false;$('view').textContent='Lihat rumah'
 const match=lookup(league,data.handle)
 const base=project({source:data.source,card:{...data.base,tiktok:data.handle}},match)
 const source=data.source==='live'?'live':match.player?match.kind:data.source
 record={...data,base,source}
 const a=base.attributes||{}
 const attrs=['pac','sho','pas','dri','def','phy'].filter(k=>Number.isFinite(a[k])).map(k=>k.toUpperCase()+' '+a[k])
 $('attributes').textContent=match.ambiguous?'Username ganda. Periksa kartu Liga sebelum mengedit.':attrs.length?'Atribut · '+attrs.join(' · '):''
 const {total,rows,missing}=leagueStats(league,data.handle)
 const line=r=>r.goals+' gol, '+r.assists+' assist, '+r.motm+' MOTM'
 if(rows.length)$('attributes').textContent+=' · '+(missing?'Liga sementara':'Total Liga')+' '+line(total)+' · '+rows.map(r=>r.label+' '+line(r)).join(' · ')
 $('view').hidden=data.source!=='live'
 $('detail').hidden=false
 $('who').textContent=(data.handle?'@'+data.handle:'Tanpa TikTok')+' · '+(data.patch.club||base.club||'Tanpa klub')+' · '+source+(Object.keys(data.patch).length?' · Edit web':'')
 for(const [k,f] of Object.entries(inputs)){
  f.value=data.patch[k]??base[k]??''
  f.nextElementSibling.textContent='Awal · '+(base[k]??'—')
 }
 paint()
}
async function select(pid){
 if(loading)return
 record=null;active=pid;$('detail').hidden=true;$('feedback').textContent=''
 try{
  const [data]=await Promise.all([rpc('get',pid),loadLeague()])
  if(active!==pid)return
  display(data)
  if(innerWidth<700)$('detail').scrollIntoView()
  if(!draw){draw=()=>{};const {stage}=await import('/sandbox-tiktok/karier/stage.js');draw=stage($('model'));paint()}
 }catch{if(auth)$('msg').textContent='Gagal memuat profil atau pratinjau 3D.'}
}
$('editor').oninput=paint
$('view').onclick=()=>{home=!home;$('view').textContent=home?'Lihat pemain':'Lihat rumah';paint()}
async function save(reset){
 if(loading||!record)return
 const pid=active,changes={}
 if(!reset)for(const [k,v] of Object.entries(read())){
  if(v==='')continue
  if(v!==(inputs[k].type==='number'?Number(record.base[k]):record.base[k]))changes[k]=v
 }
 if(!confirm((reset?'Pulihkan profil awal':'Simpan perubahan web')+' untuk '+record.base.name+'?'))return
 loading=true;$('feedback').textContent='Menyimpan…'
 try{
  const result=await rpc('save',pid,changes,record.rev)
  if(active!==pid)return
  display(result);$('feedback').textContent='Tersimpan. Dashboard akan diperbarui otomatis.'
 }catch{if(auth)$('feedback').textContent='Gagal menyimpan. Pilih ulang pemain untuk memuat versi terbaru.'}
 finally{loading=false}
}
$('editor').onsubmit=e=>{e.preventDefault();save(false)}
$('undo').onclick=()=>save(true)
try{auth=localStorage.getItem(device)||''}catch{}
if(auth)search()
