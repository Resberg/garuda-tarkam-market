import {estates} from './rig/estates.js'
import {create,act,tick,gear,attrs,drills,missions,rating,rival,ranks,rank,weights,teams} from './career.js'
import {homes} from '../plan.js'
const $=id=>document.getElementById(id)
const snapshotKey='garuda:career:copy'
const linked=location.search==='?profil'
let snap=null
try{if(linked)snap=JSON.parse(sessionStorage.getItem(snapshotKey))}catch{}
if(linked&&(!snap?.card?.tiktok||!Number.isFinite(snap.until)||snap.until<=Date.now()||!Number.isInteger(snap.card.wallet))){
 sessionStorage.removeItem(snapshotKey);sessionStorage.removeItem('garuda:career:current')
 location.replace('../?mode=player')
 throw Error('Sesi uji berakhir')
}
if(snap){
 const exit=()=>{sessionStorage.removeItem(snapshotKey);sessionStorage.removeItem(key);location.replace('../?mode=player')}
 setTimeout(exit,snap.until-Date.now())
 const close=document.createElement('button')
 close.textContent='Tutup sesi';close.onclick=exit
 document.querySelector('#sandbox div').append(close)
 window.addEventListener('pageshow',()=>{if(Date.now()>=snap.until||!sessionStorage.getItem(snapshotKey))exit()})
}
const storage=snap?sessionStorage:localStorage
const key=snap?'garuda:career:current':'garuda:career:v1:demo'
const esc=v=>String(v??'—').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
const nb=v=>v.toLocaleString('id-ID')+' NB'
const date=n=>new Date(n).toLocaleDateString('id-ID',{timeZone:'Asia/Jakarta',weekday:'short',day:'numeric',month:'short'})
const channel='nb-career-'+crypto.randomUUID()
const stream=new BroadcastChannel(channel)
function broadcast(){
 const {name,role,club,number,boot,level,energy,plot,trophies}=s
 stream.postMessage({name,role,club,number,boot,level,energy,plot,cups:trophies.length,ovr:rating(s),action:job(),pose:s.job?s.job.index>=7?'rest':s.job.index===3?'juggle':'run':pose})
}
stream.onmessage=broadcast
$('preview').href='preview.html#'+channel
let inside=false
let s,pose='idle',tab='Karier',draw,toastId,roster=[],loaded=false
try{s=JSON.parse(storage.getItem(key))}catch{}
if(!s)s=create(snap)
const save=()=>{try{storage.setItem(key,JSON.stringify(s))}catch{toast('Penyimpanan browser tidak tersedia.')}}
function toast(message){
 $('toast').textContent=message;$('toast').hidden=false
 clearTimeout(toastId);toastId=setTimeout(()=>$('toast').hidden=true,3800)
}
const tabs=['Karier','Latihan','Klub','Kalender','Statistik','Bank NB','Sepatu','Rumah','Peta','Transfer','Trofi','Berita','Pesan']
const labels=['Kecepatan','Tembakan','Operan','Dribel','Bertahan','Fisik','Stamina']
const actions={idle:'Santai',juggle:'Juggling',goal:'Selebrasi'}
const btn=(name,a,i=0,primary=false,disabled=false)=>'<button data-action="'+a+'" data-index="'+i+'" class="'+(primary?'primary':'')+'" '+(disabled?'disabled':'')+'>'+esc(name)+'</button>'
const go=(t,label=t)=>'<button data-tab="'+t+'">'+esc(label)+'</button>'
const row=(name,right)=>'<div class="row"><span>'+esc(name)+'</span><b>'+right+'</b></div>'
const card=(heading,body)=>'<section class="card"><h2>'+esc(heading)+'</h2>'+body+'</section>'
const grid=(...items)=>'<div class="grid">'+items.join('')+'</div>'
const meter=(n,max=100,c='')=>'<progress class="'+c+'" max="'+max+'" value="'+n+'"></progress>'
const lines=arr=>arr.map(v=>row(v,'')).join('')
const strip=(items)=>'<div class="flex">'+items.join('')+'</div>'
const remaining=t=>Math.max(0,Math.ceil((t-s.clock)/1000))
const time=t=>'<span data-end="'+t+'">'+clock(t)+'</span>'
function clock(t){const v=remaining(t);return Math.floor(v/60)+':'+String(v%60).padStart(2,'0')}
const job=()=>s.job?drills[s.job.index][0]:s.injured?'Cedera ringan':'Siap bermain'
function homeCard(){
 if(!snap)return ''
 return card('Rumah '+(homes[s.plot]?.[2]??'—')+' · Lv. '+s.level,
 '<small>'+(snap.edited?'Edit admin Sandbox':'Salinan LIVE')+'</small><p>@'+esc(String(snap.card.tiktok).replace(/^@/,''))+' · '+new Date(snap.synced).toLocaleString('id-ID',{timeZone:'Asia/Jakarta'})+' WIB</p>'+strip([go('Rumah','Lihat rumah'),go('Peta','Rute'),go('Bank NB')]))
}
const missionCard=()=>card('Misi harian',missions(s).map(([title,ok,n],i)=>row(title,btn(s.claimed.includes(i)?'Diambil':'+'+n+' NB','claim',i,ok&&!s.claimed.includes(i),!ok||s.claimed.includes(i)))).join(''))
function match(){
 return '<section class="card match"><small>'+date(s.clock)+' · Laga '+s.round+'</small><h2>'+esc(s.club)+' <span class="gold">vs</span> '+esc(rival(s))+'</h2><p>'+esc(job())+(s.job?' · '+time(s.job.end):'')+' · Gaji '+nb(s.salary)+'</p>'+btn('Simulasikan pertandingan →','play',0,true)+'</section>'
}
const log=()=>card('Perjalanan karier',lines(s.events.slice(0,15)))
const details=()=>card('Kontrak',row('Klub',esc(s.club))+row('Gaji per laga',nb(s.salary))+row('Sisa kontrak',s.left+' laga')+strip([s.left?go('Transfer','Lihat tawaran'):btn('Perpanjang','renew')]))
const stats=(data)=>Object.entries(data).map(([k,v])=>row(k,esc(v))).join('')
const metrics=st=>stats({'Main':st.games,'Gol':st.goals,'Assist':st.assists,'Tekel':st.tackles,'Penyelamatan':st.saves,'Pemain terbaik':st.motm})
const journey=()=>card('Jenjang karier',ranks.map((r,i)=>row(r,i<=rank(s)?'<span class="positive">'+(i===rank(s)?'Sekarang':'✓')+'</span>':((i-s.start)*300-s.xp)+' XP lagi')).join(''))
function offer(){
 const o=s.offer
 if(!o)return card('Bursa transfer','<p>Tawaran baru muncul setelah pertandingan simulasi.</p>'+strip([go('Kalender')]))
 return card('Tawaran · '+o.club,stats({'Status':o.status,'Gaji per laga':nb(o.salary),'Durasi':'6 laga','Peran':'Pemain inti'})+strip([o.status==='Menunggu admin'?btn('Simulasi persetujuan admin','approve',0,true):btn('Terima','accept',0,true),o.status==='Baru'?btn('Negosiasi','negotiate'):'',btn('Tolak','reject')])+'<p>Keputusan ini hanya berlaku di simulasi.</p>')
}
function attributeCard(){
 return card('Atribut · '+s.role,attrs.map((v,i)=>row(labels[i]+' · '+v,s.attr[i]+' <span class="sub">× '+weights(s.role)[i]+'</span>')).join('')+'<p>OVR simulasi dihitung dari rata-rata berbobot sesuai posisi. Angka awal diturunkan dari OVR profil.</p>')
}
function club(){
 const real=roster.filter(p=>(p.team||p.club)===s.club)
 return card('Skuad · '+s.club,'<p>Direktori publik saat dibuka. Transfer simulasi terpisah.</p>'+(!loaded?'Memuat…':real.length?real.map(p=>row('#'+p.number+' · '+p.name,esc(p.role)+' · '+esc(p.ovr))).join(''):'Skuad belum tersedia.')+strip(['<a class="link" href="/#klub-s2" target="_blank" rel="noopener">Formasi resmi ↗</a>']))
}
function screen(){
 switch(tab){
 case 'Karier':return '<div class="stats">'+attrs.map((v,i)=>go('Latihan',v).replace('</button>','<strong>'+s.attr[i]+'</strong>'+meter(s.attr[i],120)+'</button>')).join('')+go('Statistik','Detail →')+'</div>'+grid(log(),details())
 case 'Latihan':return '<div class="tiles">'+drills.map(([name,min,k],i)=>card(name,'<p>'+(k!=null?'+1 '+attrs[k]+' · +50 XP · −15 stamina':i===9?'+25 stamina · 40 NB':'Pulihkan stamina dan cedera')+'</p>'+strip([btn(min?'Mulai · '+min+' menit':'Makan sekarang','train',i,false,!!s.job)]) )).join('')+'</div>'
 case 'Klub':return grid(details(),club())
 case 'Kalender':return grid(match(),card('Agenda simulasi',Array.from({length:5},(_,i)=>row('Laga '+(s.round+i),esc(rival({...s,round:s.round+i})))).join('')+strip(['<a class="link" href="/#liga-s2" target="_blank" rel="noopener">Bagan resmi ↗</a>'])))+log()
 case 'Statistik':return grid(attributeCard(),card('Laga simulasi',metrics(s.stats)+row('Kemenangan',s.stats.wins)),card('Rivalitas · Duel gol',row(s.name,s.stats.goals)+row('Rival simulasi · Damar',s.rival)),snap?card('Statistik LIVE · hanya baca',metrics(snap.stats||{})+row('OVR LIVE',esc(snap.originalOvr??snap.card.ovr))+row('Ballon d’Or',esc(snap.titles))):journey())+(snap?journey():'')
 case 'Bank NB':return grid(card('Saldo simulasi · '+nb(s.money),'<p>Saldo awal '+nb(snap?.card.wallet??2450)+'. Semua pemasukan dan belanja di sini hanya berlaku dalam simulasi.</p>'+strip([go('Sepatu'),go('Rumah')])),card('Mutasi rekening',s.book.map(([k,v])=>row(k,'<span class="'+(v>=0?'positive':'gold')+'">'+(v>0?'+':'')+nb(v)+'</span>')).join('')))
 case 'Sepatu':return grid(...gear.map(([name,skill,cost,color,k],i)=>card(name,'<p>'+skill+' · Bonus '+attrs[k]+' saat laga</p>'+strip([s.owned.includes(i)?btn(s.boot===color?'Dipakai':'Pakai','equip',i,true,s.boot===color):s.bid?.index===i?time(s.bid.end)+btn('Batalkan bid','cancel'):btn('Bid '+nb(cost),'bid',i,false,!!s.bid)]))))+'<p>Lelang latihan berdurasi satu menit tanpa pesaing. Sepatu yang dipakai terlihat pada karakter.</p>'
 case 'Rumah':return grid(card('Rumah '+(homes[s.plot]?.[2]||'contoh')+' · Lv. '+s.level,'<p>Bonus tidur +'+4*s.level+' stamina · Interior '+['Tropis','Lounge','Gaming'][s.decor]+'</p>'+strip([btn(s.level===10?'Maksimal':'Upgrade · '+nb(s.level*300),'upgrade',0,true,s.level===10),btn('Ganti interior · 200 NB','decor'),go('Peta')])),card('Rutinitas','<p>'+esc(job())+'</p>'+strip([btn('Tidur · 60 menit','train',7),btn('Makan · 40 NB','train',9)])))
 case 'Peta':return '<div id="city"></div>'
 case 'Transfer':return grid(details(),offer())
 case 'Trofi':return card('Ruang trofi',row('Ballon d’Or LIVE',esc(snap?.titles??'—'))+lines(s.trophies)+'<p>Setiap tiga kemenangan simulasi membuka Piala Nusa. Raih pemain terbaik dan mainkan lima laga untuk penghargaan berikutnya.</p>')
 case 'Berita':return grid(card('Kabar kota',lines(s.news)),card('Rumor transfer',s.offer?lines([s.offer.club+' mengincar '+s.name,'Status · '+s.offer.status]):'<p>Belum ada tawaran baru.</p>'))
 case 'Pesan':return grid(card('Kotak masuk',lines(s.mail)),offer())
 }
}
function display(){
 const visible=['Karier','Latihan','Sepatu','Trofi','Rumah'].includes(tab)
 $('board').hidden=!visible
 $('nav').innerHTML=tabs.map(t=>'<button data-tab="'+t+'" class="'+(tab===t?'active':'')+'">'+t+'</button>').join('')
 const active=$('nav').querySelector('.active')
 $('nav').scrollLeft=active.offsetLeft-$('nav').offsetLeft-70
 $('wallet').textContent=nb(s.money)
 $('source').textContent=(snap?'Simulasi · masuk ulang untuk memuat data terakhir dan memulai ulang':linked?'Profil tidak tersedia · data contoh':'Data contoh · progres di browser ini')+' · '+date(s.clock)+' · Tidak mengubah LIVE'
 const level=rank(s)
 $('identity').innerHTML='<small>'+esc(ranks[level])+' · '+esc(s.role)+'</small><h1 dir="auto">'+esc(s.name)+'</h1><p>#'+esc(s.number)+' · '+esc(s.club)+'</p><div class="ovr">'+rating(s)+' <span>OVR</span></div><div class="meter">Stamina · '+s.energy+'/100'+meter(s.energy)+'Level '+(1+Math.floor(s.xp/100))+' · '+s.xp+' XP'+meter(s.xp%100,100,'xp')+'</div><p>'+esc(job())+(s.job?' · '+time(s.job.end):'')+'</p>'
 $('control').innerHTML=tab==='Rumah'?'<button data-action="interior">'+(inside?'Lihat fasad':'Masuk rumah')+'</button>':tab==='Trofi'?'<b>Piala Nusa · Pratinjau 3D</b>':Object.entries(actions).map(([k,v])=>'<button class="'+(k===pose?'active':'')+'" data-pose="'+k+'">'+v+'</button>').join('')
 $('side').innerHTML=tab==='Karier'?homeCard()+match()+missionCard():tab==='Latihan'?card('Latihan · '+s.trained+'/3',s.job?esc(job())+' · '+time(s.job.end)+strip([btn('Lewati timer','skip')]):'<p>Pilih aktivitas di bawah. Maksimal tiga latihan per hari WIB.</p>')+missionCard():tab==='Rumah'?card(estates[s.level][0],'<p>'+esc(estates[s.level][1])+'</p>'+row('Tingkat',s.level+' / 10')+row('Interior',['Tropis','Lounge','Gaming'][s.decor])+strip([go('Peta')])):tab==='Trofi'?card('Koleksi simulasi',row('Penghargaan',s.trophies.length)+row('Kemenangan',s.stats.wins)+strip([go('Kalender')])):card('Sepatu aktif',gear.find(b=>b[3]===s.boot)[0]+strip([go('Bank NB')]))
 $('screen').innerHTML=screen()
 if(tab==='Peta'){
  const root=$('city')
  import('../map.js').then(({cityMap})=>{if(root.isConnected)cityMap(root,s.plot)}).catch(()=>root.textContent='Peta tidak tersedia.')
 }
 if(tab==='Klub'&&!loaded)loadRoster()
 const motion=tab==='Rumah'?(inside?'inside':'home'):tab==='Trofi'?'cup':s.job?s.job.index>=7?'rest':s.job.index===3?'juggle':'run':pose
 draw?.(s,motion)
 broadcast()
}
let loading=false
async function loadRoster(){
 if(loading)return
 loading=true
 try{
  const r=await fetch('https://khwnixgiutffchuuzrsg.supabase.co/rest/v1/rpc/s2_rosters',{method:'POST',headers:{'Content-Type':'application/json',apikey:'sb_publishable_1wCxI4Rq0GcFoXqKNka6zA_VWieiA69'},body:'{}',signal:AbortSignal.timeout(10000)})
  if(r.ok)roster=await r.json()
 }catch{}finally{loaded=true;loading=false;if(tab==='Klub')display()}
}
let last=Date.now()
function advance(){
 const now=Date.now()
 const old=s.day,bid=s.bid
 const msg=tick(s,s.clock+Math.max(0,now-last));last=now
 if(msg||bid!==s.bid||old!==s.day){persist();display();if(msg)toast(msg)}
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b||b.disabled)return
 advance()
 const {action,tab:t,pose:p,index}=b.dataset
 if(action==='interior')inside=!inside
 else if(t){tab=t;window.scrollTo(0,0)}
 else if(p)pose=p
 else if(action==='reset'){
  if(!confirm('Mulai ulang progres Sandbox ini? Data LIVE tetap utuh.'))return
  s=create(snap);tab='Karier';pose='idle'
 }else if(action){
  const n=s.stats.games
  const oldDecor=s.decor
  toast(act(s,action,Number(index)||0))
  if(oldDecor!==s.decor)inside=true
  if(s.stats.games>n)pose='goal'
  if(action==='train')window.scrollTo(0,0)
 }else return
 persist();display()
})
setInterval(()=>{
 advance()
 document.querySelectorAll('[data-end]').forEach(o=>o.textContent=clock(+o.dataset.end))
},1000)
tick(s,s.clock+Math.max(0,last-(s.updated||last)))
function persist(){s.updated=Date.now();save()}
window.addEventListener('pagehide',persist)
persist();display()
import('./stage.js').then(({stage})=>{draw=stage($('model'));display()}).catch(e=>{console.error(e);$('control').textContent='3D tidak tersedia. Aktifkan WebGL untuk melihat pemain.'})
