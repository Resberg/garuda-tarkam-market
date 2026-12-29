import {homes} from '../plan.js'
const $=id=>document.getElementById(id)
const device='tarkam.s2.device.v1'
let auth='',active='',record,draw,home=false,serial=0,timer,loading=false
const schema={
 name:['Nama karakter'],number:['No. punggung',1,99],role:['Posisi',['ST','GK','BACK','CAM','CM','CDM','RW','LW','CB','LB','RB']],
 tier:['Tingkat',['Akademi','Tim Kota','Timnas']],ovr:['OVR',1,120],wallet:['Saldo NB',0,999999999],salary:['Gaji NB',0,999999],level:['Level rumah',1,10],plot:['Alamat rumah',homes.map(h=>h[2])]
}
const inputs={}
for(const [k,[title,min,max]] of Object.entries(schema)){
 const label=document.createElement('label'),field=document.createElement(Array.isArray(min)?'select':'input')
 inputs[k]=field;field.id='edit-'+k;field.required=true
 if(Array.isArray(min))min.forEach((x,i)=>field.add(new Option(x,k==='plot'?i:x)))
 else if(k==='name')field.maxLength=32
 else Object.assign(field,{type:'number',min,max,step:1})
 label.append(title,field,document.createElement('span'));$('fields').append(label)
}
function lock(message='Panel dikunci.'){
 auth='';active='';record=null;serial++;clearTimeout(timer)
 $('find').hidden=$('detail').hidden=true;$('access').hidden=false
 $('results').replaceChildren();$('query').value='';$('msg').textContent=message;$('editor').reset()
 $('who').textContent='';$('feedback').textContent=''
 for(const f of Object.values(inputs))f.nextElementSibling.textContent=''
}
$('lock').onclick=()=>lock()
window.addEventListener('storage',e=>{if(e.key===device||e.key===null)lock()})
window.addEventListener('pagehide',()=>lock())
async function rpc(op,target,changes=null,version=null){
 const res=await fetch('https://khwnixgiutffchuuzrsg.supabase.co/rest/v1/rpc/sb_manage',{method:'POST',cache:'no-store',redirect:'error',headers:{apikey:'sb_publishable_1wCxI4Rq0GcFoXqKNka6zA_VWieiA69','Content-Type':'application/json','x-s2-admin':auth},body:JSON.stringify({op,target,changes,version}),signal:AbortSignal.timeout(12000)})
 if(res.status===401||res.status===403){lock('Masukkan kode admin Season 2 yang aktif.');throw Error()}
 if(!res.ok)throw Error()
 return res.json()
}
async function search(){
 const token=++serial
 try{
  const rows=await rpc('search',$('query').value.trim())
  if(token!==serial)return
  $('access').hidden=true;$('find').hidden=false
  $('results').replaceChildren()
  $('msg').textContent=rows.length===35?'35 hasil pertama · ketik lebih lengkap':rows.length+' hasil'
  for(const p of rows){
   const b=document.createElement('button')
   b.textContent=p.name+' · '+(p.handle?'@'+p.handle:'Tanpa TikTok')
   b.onclick=()=>select(p.pid)
   $('results').append(b)
  }
 }catch{if(token===serial)$('msg').textContent='Pencarian gagal. Periksa akses dan koneksi.'}
}
$('access').onsubmit=e=>{e.preventDefault();auth=$('code').value.trim();$('code').value='';search()}
$('query').oninput=()=>{clearTimeout(timer);timer=setTimeout(search,250)}
const read=()=>Object.fromEntries(Object.entries(inputs).map(([k,f])=>[k,f.type==='number'||k==='plot'?Number(f.value):f.value.trim()]))
function paint(){
 if(!draw||!record)return
 const p=read()
 if(!p.name||!inputs.number.validity.valid||!inputs.level.validity.valid)return
 draw({...p,club:record.base.club||'',boot:'#ffbe27'},home?'home':'idle')
}
function display(data){
 record=data
 $('detail').hidden=false
 $('who').textContent=(data.handle?'@'+data.handle:'Tanpa TikTok')+' · '+(data.base.club||'Tanpa klub')+' · '+(Object.keys(data.patch).length?'Edit Sandbox':'Salinan LIVE')
 for(const [k,f] of Object.entries(inputs)){
  f.value=data.patch[k]??data.base[k]
  f.nextElementSibling.textContent='LIVE · '+(k==='plot'?homes[data.base.plot][2]:data.base[k])
 }
 paint()
}
async function select(pid){
 if(loading)return
 active=pid;$('detail').hidden=true;$('feedback').textContent=''
 try{
  const data=await rpc('get',pid)
  if(active!==pid)return
  display(data)
  if(innerWidth<700)$('detail').scrollIntoView()
  if(!draw){draw=()=>{};const {stage}=await import('./stage.js');draw=stage($('model'));paint()}
 }catch{if(auth)$('msg').textContent='Gagal memuat profil atau pratinjau 3D.'}
}
$('editor').oninput=paint
$('view').onclick=()=>{home=!home;$('view').textContent=home?'Lihat pemain':'Lihat rumah';paint()}
async function save(reset){
 if(loading||!record)return
 const pid=active,changes={}
 if(!reset)for(const [k,v] of Object.entries(read())){
  if(v===''){$('feedback').textContent='Lengkapi semua kolom.';return}
  if(v!==(k==='number'?Number(record.base[k]):record.base[k]))changes[k]=v
 }
 if(!confirm((reset?'Pulihkan dari LIVE':'Simpan perubahan Sandbox')+' untuk '+record.base.name+'?'))return
 loading=true;$('feedback').textContent='Menyimpan…'
 try{
  const result=await rpc('save',pid,changes,record.rev)
  if(active!==pid)return
  display(result);$('feedback').textContent='Tersimpan. Pemain dapat login ulang di Sandbox.'
 }catch{if(auth)$('feedback').textContent='Gagal menyimpan. Pilih ulang pemain untuk memuat versi terbaru.'}
 finally{loading=false}
}
$('editor').onsubmit=e=>{e.preventDefault();save(false)}
$('undo').onclick=()=>save(true)
try{auth=localStorage.getItem(device)||''}catch{}
if(auth)search()
