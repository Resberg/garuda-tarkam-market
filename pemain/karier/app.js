import {handle,lookup,project,directory,leagueStats,loadArchive} from './league-profile.mjs?v=3'
import {setup} from './market.js?v=2'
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
 return {source,until:session.until,card:{...base,...patch,tiktok:handle},patch,edited:Object.keys(patch).length>0,synced}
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
const num=n=>Number.isFinite(n)?Math.round(n).toLocaleString('id-ID'):'—'
const nb=v=>num(v)+' NB'
const day=(d,o={weekday:'long',day:'numeric',month:'long'})=>new Date(d).toLocaleDateString('id-ID',{timeZone:'Asia/Jakarta',...o})

let pose='idle',inside=false,draw,online=true,s
let roster=[],stats,titles,model,leagueAt=0
let tab='Beranda'
const picked={Karier:'Umum',Tim:'Info',Dunia:'Jelajah kota',Detail:'Statistik'}
const view=()=>tab==='Karier'&&picked.Karier==='Detail'?picked.Detail:picked[tab]||tab
let visitor,match={}
const leagueOnly=snap.source!=='live'
let leagueState='loading'
// ---- Klaim profil: antrean saja, admin yang menyambungkan
let claim,wanted,claimQuery=''
try{wanted=sessionStorage.getItem('tm:klaim')}catch{}
const market=setup(session.ticket,publicKey,exit)
const actions={idle:'Santai',juggle:'Juggling',goal:'Selebrasi'}
const own=p=>!!handle(snap.card.tiktok)&&handle(p.tiktok)===handle(snap.card.tiktok)
const position=r=>r==='BACK'?'BEK':r||''
let liga
function update(){
 liga=leagueStats(model,snap.card.tiktok)
 match=lookup(model,snap.card.tiktok)
 visitor=snap.source==='visitor'&&!match.player
 const p=project(snap,match)
 s={...p,number:p.number??"–",club:p.club||'Tanpa klub',boot:'#ffbe27'}
}
function broadcast(){
 const {name,role,club,number,level,plot,ovr,tier,routine,pitch}=s
 stream.postMessage({tiktok:s.tiktok,until:snap?.until,name,role,club,number,level,plot,ovr,tier,routine,pitch})
}
stream.onmessage=broadcast
const tour='/sandbox-tiktok/karier/preview.html?v=registered2#'+channel

// ---- Data klub: sumber dan aturan yang sama dengan halaman liga
const maker=createSeasonLeague({slots:seasonSlots,pitch:seasonPitch,normalize:handle})
const member=()=>match.squad?match.player:undefined
const club=()=>{const m=member();return model?.CLUBS.find(c=>m?c.id===m.clubId:c.name===s.club)}
const games=()=>model?.updates.knockout?S2Cup.rounds(model.updates.knockout,model.MATCHES).flatMap(r=>r.games):[]
function status(){
 const m=member(),c=club()
 if(!c)return 'Belum punya klub'
 return m?.clubId!==c.id?'Akademi':c.starters.some(p=>p.id===m.id)?'Pemain inti':'Cadangan'
}
function campaign(c){
 const mine=games().filter(g=>g.home?.id===c.id||g.away?.id===c.id)
 const lost=mine.find(g=>g.winner&&g.winner.id!==c.id)
 const game=mine.find(g=>!g.winner)
 const stage=g=>g.label.split(' · ')[0]
 return {game,lost,stage:lost?'Gugur di '+stage(lost):game?stage(game):mine.length?'Juara':'Belum diundi',
  date:game&&{...S2Cup.planned,...model.updates.news?.dates}[game.id]}
}
// Match records name scorers but not line-ups, so appearances per match are unknown.
function matches(c){
 return model.MATCHES.filter(m=>m.home===c.id||m.away===c.id).map(m=>{
  const home=m.home===c.id
  const us=home?m.hs:m.as,them=home?m.as:m.hs
  return {us,them,home,stage:m.stage,rival:model.CLUBS.find(x=>x.id===(home?m.away:m.home))?.name,
   ...liga.events.get(m)}
 }).reverse()
}
const rank=(n,all)=>'ke-'+num(all.filter(x=>x>n).length+1)+' / '+num(all.length)

// ---- Potongan tampilan
const icons={
 Beranda:'M3 11 12 3l9 8v10h-6v-6H9v6H3z',Karier:'m12 2 3 7 7 .6-5.4 4.8 1.7 7.1L12 17.6 5.7 21.5l1.7-7.1L2 9.6 9 9z',
 Tim:'M12 2 3 5v7c0 5 4 8 9 10 5-2 9-5 9-10V5z',Lelang:'m13 3 8 8-3 3-8-8zM9.5 8.5l6 6L6 21l-4-4zM13 20h9v2h-9z',
 Dunia:'m2 6 7-3 6 3 7-3v15l-7 3-6-3-7 3z',Bank:'M2 6h20v13H2zM5 9v7h14V9zm7 1a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5',
 Rumah:'M2 12 12 3l10 9-2 2v7H4v-7zm8 3v4h4v-4z',Bagan:'M3 3h7v5H7v3h7V9h7v6h-7v-2H7v3h3v5H3z',Piala:'M6 2h12v3h4c0 5-2 7-5 8-1 2-2 3-4 3v3h4v3H7v-3h4v-3c-2 0-3-1-4-3-3-1-5-3-5-8h4z',
 Pemain:'M12 2a5 5 0 1 1 0 10 5 5 0 0 1 0-10M3 22c0-6 4-8 9-8s9 2 9 8z'}
const icon=k=>'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="'+icons[k]+'"/></svg>'
const card=(heading,body,extra='')=>'<section class="card '+extra+'">'+(heading?'<h2>'+esc(heading)+'</h2>':'')+body+'</section>'
const row=(name,right)=>'<div class="row"><span>'+esc(name)+'</span><b>'+right+'</b></div>'
const figure=(label,v,tone='')=>'<div><small>'+esc(label)+'</small><b class="'+tone+'">'+v+'</b></div>'
const pill=(label,v,tone='')=>'<div><small>'+esc(label)+'</small><b class="pill '+tone+'">'+v+'</b></div>'
const figures=(...items)=>'<div class="figures">'+items.join('')+'</div>'
const badge=p=>'<i class="pos '+posGroup(position(p)||'-')+'">'+esc(position(p))+'</i>'
const tile=(name,text,to,sub)=>'<button class="tile" data-tab="'+to+'"'+(sub?' data-sub="'+sub+'"':'')+'>'+icon(name)+'<b>'+esc(text)+'</b></button>'
const link=(name,text,href)=>'<a class="tile" href="'+href+'">'+icon(name)+'<b>'+esc(text)+'</b></a>'
const segment=(key,names)=>'<div class="segment">'+names.map(n=>'<button data-pick="'+key+'" data-sub="'+n+'" aria-pressed="'+(picked[key]===n)+'">'+n+'</button>').join('')+'</div>'
const bar=(label,n)=>'<div class="bar"><span>'+esc(label)+'</span><progress max="100" value="'+(Number.isFinite(n)?Math.min(100,n):0)+'" class="'+(n>=70?'high':n>=45?'mid':'low')+'"></progress><b>'+num(n)+'</b></div>'
const ring=(label,n)=>'<div><small>'+label+'</small><svg class="ring '+(n>=70?'high':n>=45?'mid':'low')+'" viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="18"/>'+(n>0?'<circle cx="22" cy="22" r="18" pathLength="100" stroke-dasharray="'+Math.min(100,n)+' 100" transform="rotate(-90 22 22)"/>':'')+'</svg><b>'+(Number.isFinite(n)?Math.round(n)+'%':'—')+'</b></div>'
const waiting=()=>leagueState==='error'?card('Data klub belum bisa dimuat','<p>Periksa koneksi, lalu coba lagi.</p><button data-action="reload">Coba lagi</button>'):card('','<p>Memuat data klub…</p>')

function fixture(c){
 const {game,lost,stage,date}=campaign(c)
 if(!game)return card(lost?'Perjalanan selesai':'Pertandingan','<p>'+esc(stage)+'.</p><a class="more" href="/#liga-s2">Lihat bagan</a>')
 if(!game.home||!game.away)return card('Laga berikutnya','<p>'+esc(stage)+'. Menunggu lawan dari pertandingan lain.</p><a class="more" href="/#liga-s2">Lihat bagan</a>')
 const sides=game.first?[game.away,game.home]:[game.home,game.away]
 const today=new Date(Date.now()+25200000).toISOString().slice(0,10)
 return card('Laga berikutnya','<p>'+esc(stage)+', leg '+(game.first?2:1)+'</p><div class="versus">'+sides.map(t=>'<div>'+seasonCrest(t.name,58)+'<b>'+esc(t.name)+'</b></div>').join('<i>VS</i>')+'</div>'+
  (game.first?'<p>Leg 1: '+esc(game.home.name)+' '+game.first.hs+'–'+game.first.as+' '+esc(game.away.name)+'</p>':'')+
  '<strong class="when">'+(date>=today?day(date+'T12:00:00+07:00'):'Jadwal menyusul')+'</strong><a class="main" href="https://www.tiktok.com/@garudafc.id" target="_blank" rel="noopener noreferrer">Tonton di TikTok</a>','next')
}
const letters=v=>String(v||'').normalize('NFKD').toLowerCase().replace(/[^a-z0-9]/g,'')
function claimable(){
 const free=model.MARKET_PLAYERS.filter(p=>!p.tiktok&&!claim.rejected.includes(p.id)),q=claimQuery.trim().toLowerCase()
 if(q)return free.filter(p=>(p.name+' '+(p.clubName||'Free Agent')).toLowerCase().includes(q)).slice(0,8)
 const mine=[s.tiktok,s.name].map(letters)
 return free.filter(p=>{const n=letters(p.name);return n.length>2&&mine.some(m=>m.includes(n)||m.length>2&&n.includes(m))}).slice(0,3)
}
const person=(p,button)=>'<div class="player claim">'+badge(p.pos)+'<span dir="auto"><b>'+esc(p.name)+'</b><small>'+esc(p.clubName||'Free Agent')+', OVR '+num(Number(p.ovr))+'</small></span>'+button+'</div>'
const claimRows=()=>claimable().map(p=>person(p,'<button data-action="claim" data-player="'+esc(p.id)+'">Ini saya</button>')).join('')||(claimQuery.trim()?'<p>Tidak ada pemain tanpa akun dengan nama itu.</p>':'')
function claimCard(){
 if(!model||!claim||member())return ''
 if(model.MARKET_PLAYERS.some(p=>own(p)&&model.updates.playerEdits[p.id]?.claimed))return ''
 const find=id=>model.MARKET_PLAYERS.find(p=>p.id===id),open=find(claim.wait)
 const error=claim.error?'<p class="warn" role="alert">'+esc(claim.error)+'</p>':''
 if(claim.wait)return card('Menunggu admin',(open?person(open,'<button data-action="unclaim">Batalkan</button>'):'<button data-action="unclaim">Batalkan klaim</button>')+'<p>Admin akan mengecek apakah @'+esc(handle(s.tiktok))+' benar pemain ini. Dashboard berubah sendiri setelah disetujui.</p>'+error,'claimbox')
 const pick=find(wanted)
 if(pick&&!pick.tiktok&&!claim.rejected.includes(pick.id))return card('Ini profil kamu?',person(pick,'')+error+'<div class="choice"><button class="primary" data-action="claim" data-player="'+esc(pick.id)+'">Ya, akui profil ini</button><button data-action="other">Bukan</button></div>','claimbox')
 return card('Ini profil kamu? Coba akui','<p>Beberapa pemain klub belum tersambung ke TikTok. Kalau salah satunya kamu, ajukan di sini.</p>'+(claim.rejected.length?'<p class="warn">Klaim sebelumnya ditolak admin.</p>':'')+error+
  '<input id="claimFind" type="search" maxlength="40" autocomplete="off" placeholder="Cari nama pemain atau klub" aria-label="Cari nama pemain atau klub" value="'+esc(claimQuery)+'"><div id="claimRows">'+claimRows()+'</div>','claimbox')
}
async function sendClaim(pick){
 try{
  const r=await fetch('https://khwnixgiutffchuuzrsg.supabase.co/rest/v1/rpc/tm_claim',{method:'POST',cache:'no-store',redirect:'error',headers:{'Content-Type':'application/json',apikey:publicKey},body:JSON.stringify({ticket:session.ticket,...(pick==null?{}:{pick})}),signal:AbortSignal.timeout(12000)})
  const next=r.ok&&await r.json()
  if(!next)throw Error()
  if(pick==null&&JSON.stringify(next)===JSON.stringify(claim))return
  claim=next
  if(claim.wait){wanted=null;try{sessionStorage.removeItem('tm:klaim')}catch{}}
 }catch{if(pick!=null&&claim)claim.error='Belum terkirim. Periksa koneksi lalu coba lagi.'}
 display()
}
document.addEventListener('input',e=>{if(e.target.id==='claimFind'){claimQuery=e.target.value;$('claimRows').innerHTML=claimRows()}})
function leagueCard(){
 if(!model)return waiting()
 const {total,rows,missing}=liga
 if(!rows.length)return missing?card('Liga','<p>Arsip Season 1 belum tersedia.</p>'):''
 return card(missing?'Performa Season 2':'Total Liga',figures(figure('Gol',num(total.goals)),figure('Assist',num(total.assists)),figure('MOTM',num(total.motm)))+
  '<button class="main" data-tab="Karier" data-sub="Statistik">Statistik per musim</button>')
}
function performance(){
 const a=stats||{},b=s.games||{}
 return figures(figure('Main',num(b.matches??a.games)),figure('Gol',num(b.goals??a.goals)),figure('Assist',num(b.assists??a.assists)))
}
function home(){
 if(visitor&&!model)return waiting()
 if(visitor&&match.ambiguous)return card('Username terdaftar di beberapa kartu','<p>Hubungi admin untuk memeriksa kartu Season 2 kamu.</p>')
 if(visitor)return claimCard()+card('Mulai kariermu','<ol class="steps"><li>Tonton LIVE @garudafc.id dengan akun TikTok ini.</li><li>Ketik <b>!profil</b> di komentar LIVE.</li><li>Masuk lagi ke sini setelah pemainmu terdaftar.</li></ol><a class="main" href="https://www.tiktok.com/@garudafc.id" target="_blank" rel="noopener noreferrer">Buka TikTok Garuda FC</a>')+
  '<div class="tiles">'+tile('Dunia','Jelajah kota','Dunia','Jelajah kota')+link('Bagan','Bagan liga','/#liga-s2')+link('Pemain','Daftar pemain','/#daftar-pemain')+'</div>'
 const c=club(),l=s.life
 return claimCard()+(c?fixture(c):leagueState==='ready'?card('Belum punya klub','<p>Pemain tanpa klub bisa direkrut oleh pemilik tim Season 2.</p><a class="more" href="/#klub-s2">Lihat 24 klub</a>'):waiting())+
  (match.player?card('Kartu '+match.kind,row('Pemain',esc(match.player.name))+row('Klub',esc(match.player.clubName||'Tanpa klub'))+row('Posisi',badge(match.player.pos))+row('OVR',num(Number(match.player.ovr)))+'<button class="main" data-tab="Karier" data-sub="Atribut">Lihat atribut</button>'):'')+
  leagueCard()+(leagueOnly?'':card('Performa LIVE',performance()))+
  (l?card('Kondisi',figures(ring('Energi',l.energi),ring('Stamina',l.stamina),ring('Kompak',l.kompak))):'')+
  '<div class="tiles">'+(leagueOnly?'':tile('Bank','Gaji & saldo','Karier','Gaji')+tile('Rumah','Rumah','Dunia','Rumah'))+tile('Lelang','Lelang hari ini','Lelang')+tile('Piala','Penghargaan','Karier','Penghargaan')+link('Bagan','Bagan liga','/#liga-s2')+tile('Dunia','Jelajah kota','Dunia','Jelajah kota')+'</div>'
}
function career(){
 const c=club(),m=member(),ovrs=roster.map(p=>Number(p.ovr))
 switch(view()){
 case 'Umum':return leagueCard()+(leagueOnly?'':card('Statistik LIVE',performance()+'<div class="figures">'+figure('Menang',num(s.games?.wins))+figure('Tekel',num(stats?.tackles))+figure('Pemain terbaik',num(stats?.motm))+'</div>'))+
  card('Status pemain',row('Status',esc(visitor?'Pengunjung':status()))+row('Kasta',esc(s.tier))+(m?.injury?row('Cedera',esc(m.injury)):'')+(m?.redCard?row('Kartu merah',esc(m.redCard)):'')+(ovrs.length&&s.ovr?row('Peringkat OVR',rank(s.ovr,ovrs)):'')+(m?.ciri?'<p>'+esc(m.ciri)+'</p>':''))
 case 'Atribut':{
  const names={pac:'Kecepatan',sho:'Tembakan',pas:'Operan',dri:'Dribel',def:'Pertahanan',phy:'Fisik'}
  const a=s.attributes,l=s.life
  return (a?card('Keterampilan',Object.entries(names).map(([k,v])=>bar(v,a[k])).join('')+'<p>Atribut dari kartu pemain yang terdaftar di Liga.</p>'):leagueState!=='ready'?waiting():'')+
   (l?card('Kondisi LIVE',Object.entries({fisik:'Fisik',skill:'Skill',stamina:'Stamina',energi:'Energi',kompak:'Kekompakan'}).map(([k,v])=>bar(v,l[k])).join('')+'<p>Berubah mengikuti latihan dan pertandingan di LIVE.</p>'):'')||card('Atribut','<p>Belum ada atribut untuk akun ini.</p>')}
 case 'Gaji':return card('Klub',(c?'<div class="clubline">'+seasonCrest(c.name,44)+'<b>'+esc(c.name)+'</b><span>'+esc(status())+'</span></div>':'<p>Belum punya klub.</p>')+
   (leagueOnly?'':figures(pill('Gaji',nb(s.salary)),pill('Saldo',nb(s.wallet),'good')))+(m?.value!=null?figures(pill('Nilai pasar',formatRupiah(m.value),'good')):''))+
   (leagueOnly?card('Bank NB','<p>Gaji dan saldo NB terbuka setelah akun ini terdaftar sebagai pemain LIVE.</p>'):card('Bank NB','<p>Transaksi dan latihan dilakukan di LIVE. Saldo ini juga dipakai untuk lelang.</p><div class="tiles two">'+tile('Lelang','Buka lelang','Lelang')+tile('Rumah','Lihat rumah','Dunia','Rumah')+'</div>'))
 }
 const list=c?matches(c):[]
 switch(view()){
 case 'Statistik':{
  const {rows,total,missing}=liga,a=stats||{}
  const line=(label,r)=>'<tr><td>'+label+'</td><td>'+[r.goals,r.assists,r.motm].map(num).join('</td><td>')+'</td></tr>'
  return (!model?waiting():card('Statistik Liga',(rows.length?'<table><thead><tr><th>Musim</th><th>Gol</th><th>Assist</th><th>MOTM</th></tr></thead><tbody>'+
   rows.map(r=>line(r.label,r)).join('')+'</tbody><tfoot>'+line(missing?'Sementara':'Total Liga',total)+'</tfoot></table>':'<p>Belum ada statistik Liga yang cocok.</p>')+
   (missing?'<p>Arsip Season 1 belum tersedia.</p>':'')))+
   (leagueOnly?'':card('Statistik LIVE',performance()+row('Pemain terbaik',num(a.motm))+row('Tekel',num(a.tackles))+row('Operan',num(a.passes))+row('Penyelamatan',num(a.saves))))}
 case 'Hasil':return leagueState!=='ready'?waiting():list.length?card('Hasil '+c.name,list.map(x=>{
   const r=x.us>x.them?'M':x.us<x.them?'K':'S',mine=[x.goals?x.goals+' gol':'',x.assists?x.assists+' assist':'',x.motm?'Pemain terbaik':''].filter(Boolean).join(', ')
   return '<div class="result"><i class="'+r+'" title="'+{M:'Menang',K:'Kalah',S:'Seri'}[r]+'">'+r+'</i>'+seasonCrest(x.rival,34)+'<div><b>'+esc(x.rival)+'</b><small>'+(x.home?'Kandang':'Tandang')+(x.stage?', '+esc(x.stage.split(' · ').filter((_,i)=>i!==1).join(', ')):'')+'</small>'+(mine?'<em>'+mine+'</em>':'')+'</div><strong>'+x.us+'–'+x.them+'</strong></div>'}).join('')):card('Hasil','<p>Belum ada pertandingan klub yang tercatat.</p>')
 case 'Penghargaan':return market.trophies(titles)
 case 'Transfer':{
  if(leagueState!=='ready')return waiting()
  const moves=(model?.TRANSFERS||[]).filter(t=>t.playerId===m?.id),name=id=>model.CLUBS.find(x=>x.id===id)?.name||'Pemain bebas'
  return moves.map(t=>card('','<div class="move"><b>'+esc(name(t.from))+'</b><span aria-label="ke">→</span><b>'+esc(name(t.to))+'</b></div><strong class="when">'+(Number(t.fee)?formatRupiah(t.fee):'Gratis')+'</strong><small>'+esc(t.period)+'</small>')).join('')||card('Transfer','<p>Belum ada riwayat transfer di Season 2.</p>')}
 }
}
function team(){
 const c=club()
 if(!model)return waiting()
 if(!c)return card('Belum punya klub','<p>Kalau pemilik tim memasukkanmu ke skuad, info klub, daftar pemain dan susunan tampil di sini.</p><a class="main" href="/#klub-s2">Lihat 24 klub</a>')
 const squad=[...c.starters,...c.subs],mean=list=>list.length?Math.round(list.reduce((n,p)=>n+Number(p.ovr),0)/list.length):null
 if(view()==='Info'){
  const {stage}=campaign(c),all=model.CLUBS.map(x=>mean([...x.starters,...x.subs])||0)
  return card('',figures(pill('OVR skuad',num(mean(squad))),pill('OVR inti',num(mean(c.starters))),pill('Pemain',squad.length)))+
   card('',figures(pill('Nilai skuad',formatRupiah(c.totalValue),'good'),pill('Kas klub',formatRupiah(c.cash),'good')))+
   card('',figures(pill('Posisi di piala',esc(stage)),pill('Peringkat OVR',rank(mean(squad),all))))+
   (c.stadium?card('Kandang','<p>'+esc(c.stadium)+'</p>'):'')+fixture(c)
 }
 if(view()==='Pemain'){
  const order=['GK','DEF','MID','FWD'],line=p=>'<div class="player'+(own(p)?' me':'')+'">'+badge(p.pos)+'<span dir="auto"><b>'+esc(p.name)+'</b>'+(own(p)?'<small>Kamu</small>':p.injury?'<small>Cedera</small>':p.redCard?'<small>Kartu merah</small>':'')+'</span><span>'+(Number(p.number)?'#'+esc(p.number):'')+'</span><strong class="pill">'+num(Number(p.ovr))+'</strong></div>'
  const sort=l=>[...l].sort((a,b)=>order.indexOf(posGroup(a.pos))-order.indexOf(posGroup(b.pos))||b.ovr-a.ovr)
  return card('Inti',sort(c.starters).map(line).join(''))+(c.subs.length?card('Cadangan',sort(c.subs).map(line).join('')):'')
 }
 const spots=seasonPitch[c.formation]||[]
 return '<section class="pitch" aria-label="Susunan '+esc(c.formation)+'"><svg viewBox="0 0 100 130" preserveAspectRatio="none" aria-hidden="true"><path d="M3 3H97V127H3ZM3 65H97M27 3V20H73V3M27 127V110H73V127M39 3V9H61V3M39 127V121H61V127"/><ellipse cx="50" cy="65" rx="14" ry="13"/></svg>'+
  c.starters.map((p,i)=>spots[i]?'<div class="spot'+(own(p)?' me':'')+'" data-x="'+spots[i].x+'" data-y="'+spots[i].y+'"><span>'+badge(seasonSlots[c.formation]?.[i]||p.pos)+num(Number(p.ovr))+'</span><b dir="auto">'+esc(p.name)+'</b></div>':'').join('')+'</section><p class="note">Formasi '+esc(c.formation)+'. '+(status()==='Pemain inti'?'Kartumu ditandai emas.':'')+'</p>'
}
function world(){
 const place=view()==='Rumah'?card(estates[s.level]?.[0]||'Rumah','<p>'+esc(estates[s.level]?.[1])+'</p>'+row('Alamat',esc(homes[s.plot]?.[2]))+row('Level rumah',num(s.level))):view()==='Peta kota'?'<div id="city"></div>':''
 return place+'<div class="tiles">'+link('Bagan','Bagan liga','/#liga-s2')+link('Tim','Semua klub','/#klub-s2')+link('Pemain','Daftar pemain','/#daftar-pemain')+link('Piala','Hall of Fame','/#hall-of-fame')+link('Karier','Arsip Season 1','/#season1')+link('Beranda','Beranda situs','/#season2')+'</div>'
}
const source=()=>(snap.edited?'Diedit admin. ':'')+(visitor?'Profil pengunjung':leagueOnly?'Data '+(match.kind||'Season 2'):'Data LIVE '+new Date(snap.synced).toLocaleString('id-ID',{timeZone:'Asia/Jakarta',dateStyle:'medium',timeStyle:'short'})+' WIB')
function display(){
 const now=view(),c=club(),typing=document.activeElement?.id==='claimFind'&&document.activeElement.selectionStart
 $('nav').innerHTML=['Beranda','Karier','Tim','Lelang','Dunia'].map(t=>'<button data-tab="'+t+'"'+(t===tab?' aria-current="page"':'')+'>'+icon(t)+t+'</button>').join('')
 $('wallet').textContent=visitor?'Pengunjung':leagueOnly?(match.kind||'Season 2'):nb(s.wallet)
 $('source').textContent=source()+(online?'':'. Koneksi terputus, menampilkan salinan terakhir')
 $('title').innerHTML=tab==='Tim'&&c?seasonCrest(c.name,52)+'<div><h1>'+esc(c.name)+'</h1><p>'+esc(status())+'. '+esc(campaign(c).stage)+'</p></div>':
  tab==='Lelang'||tab==='Dunia'?'<div><h1>'+(tab==='Dunia'?'Nusa Bintang':'Lelang harian')+'</h1><p>'+(tab==='Dunia'?'Kota tempat para pemain tinggal':'Satu lencana baru setiap hari')+'</p></div>':
  (visitor?'':'<strong class="ovr"><small>OVR</small>'+num(s.ovr)+'</strong>')+'<div><h1 dir="auto">'+esc(s.name)+'</h1><p>'+(visitor?'':badge(s.role)+' ')+'@'+esc(handle(s.tiktok))+'</p></div>'
 $('tabs').innerHTML=tab==='Karier'?segment('Karier',['Umum','Atribut','Gaji','Detail'])+(picked.Karier==='Detail'?segment('Detail',['Statistik','Hasil','Penghargaan','Transfer']):''):
  tab==='Tim'&&c?segment('Tim',['Info','Pemain','Susunan']):tab==='Dunia'&&!leagueOnly?segment('Dunia',['Jelajah kota','Rumah','Peta kota']):''
 const scene={Umum:pose,Rumah:inside?'inside':'home',Penghargaan:'cup'}[tab==='Karier'||tab==='Dunia'?now:'']
 $('scene').hidden=!scene
 $('scene').className=now==='Umum'?'':'wide'
 $('identity').innerHTML=now==='Umum'?figures(figure('Posisi',visitor?'—':badge(s.role)),figure('Nomor',s.number==='–'?'—':'#'+esc(s.number)))+'<div class="clubline">'+(c?seasonCrest(c.name,38):'')+'<b>'+esc(c?.name||s.club)+'</b></div>'+figures(figure('Kasta',esc(s.tier))):''
 $('control').innerHTML=now==='Rumah'?'<button data-action="interior">'+(inside?'Lihat dari luar':'Masuk rumah')+'</button>':now==='Umum'?Object.entries(actions).map(([k,v])=>'<button data-pose="'+k+'" aria-pressed="'+(k===pose)+'">'+v+'</button>').join(''):''
 $('tour').hidden=now!=='Jelajah kota'||tab!=='Dunia'
 if(!$('tour').hidden&&!$('tour').src)$('tour').src=tour
 // Rebuilding the auction would wipe a bid that is being typed.
 if(tab!=='Lelang'||!$('auction'))$('screen').innerHTML={Beranda:home,Karier:career,Tim:team,Lelang:market.market,Dunia:world}[tab]()
 if(typing!==false&&$('claimFind')){$('claimFind').focus({preventScroll:true});$('claimFind').setSelectionRange(typing,typing)}
 $('screen').className=tab==='Lelang'?'':now==='Susunan'?'single':'columns'
 for(const el of document.querySelectorAll('.spot')){el.style.left=el.dataset.x+'%';el.style.top=el.dataset.y+'%'}
 market.mount()
 if($('city')){
  const root=$('city')
  import('/sandbox-tiktok/map.js').then(({cityMap})=>{if(root.isConnected)cityMap(root,s.plot)}).catch(()=>root.textContent='Peta tidak tersedia.')
 }
 if(scene)draw?.(c&&member()?.clubId===c.id?{...s,club:c.name}:s,scene)
 broadcast()
}
async function get(path,options={}){
 const r=await fetch('https://khwnixgiutffchuuzrsg.supabase.co/rest/v1/'+path,{headers:{'Content-Type':'application/json',apikey:publicKey},signal:AbortSignal.timeout(15000),...options})
 if(!r.ok)throw Error()
 return r.json()
}
const publicRow=name=>get('rpc/'+name,{method:'POST',body:'{}'})
async function loadLeague(){
 if(Date.now()-leagueAt<60000)return
 leagueAt=Date.now()
 try{
  const [base,cards,teams,state,archive]=await Promise.all([maker.seed,publicRow('s2_rosters'),get('season2_teams?select=id,name,formation,status,players&status=eq.approved&order=created_at.desc,id.desc'),publicRow('s2_league_read'),loadArchive().catch(()=>null)])
  if(!base||!state)throw Error()
  model=maker.build(base,teams,cards,state.changes);model.archive=archive;model.directory=directory(model,archive?.ALL_PLAYERS);roster=cards;leagueState='ready';update()
 }catch(e){console.warn('Data klub gagal dimuat',e);leagueAt=0;if(!model)leagueState='error'}
 display()
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b)return
 const {action,tab:t,pose:p,pick,sub}=b.dataset
 if(action==='interior')inside=!inside
 else if(action==='claim'){b.disabled=true;sendClaim(b.dataset.player);return}
 else if(action==='unclaim'){b.disabled=true;sendClaim('');return}
 else if(action==='other'){wanted=null;try{sessionStorage.removeItem('tm:klaim')}catch{}}
 else if(action==='reload'){leagueState='loading';loadLeague()}
 else if(t){
  tab=t
  if(sub&&t==='Karier'&&!['Umum','Atribut','Gaji'].includes(sub)){picked.Karier='Detail';picked.Detail=sub}
  else if(sub)picked[t]=sub
  window.scrollTo(0,0);loadLeague()
 }
 else if(pick)picked[pick]=sub
 else if(p&&Object.hasOwn(actions,p))pose=p
 else return
 display()
 const same=t?'[data-tab="'+t+'"]':pick?'[data-pick="'+pick+'"][data-sub="'+sub+'"]':p?'[data-pose="'+p+'"]':'[data-action="'+action+'"]'
 document.querySelector((t?'#nav ':'')+same)?.focus({preventScroll:true})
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
 if(leagueState==='ready'&&tab!=='Lelang'&&tab!=='Dunia')void loadLeague()
 busy=true;lastRead=Date.now()
 try{
  const next=await read()
  if(next.source!==snap.source)return location.reload()
  if(claim?.wait)sendClaim()
  if(!online||JSON.stringify(next)!==JSON.stringify(snap)){
   const prior=s.plot
   snap=next;online=true;update()
   if(claim?.wait){leagueAt=0;loadLeague()}
   if(view()!=='Peta kota'||prior!==s.plot)display()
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
  send('realtime:s2-roster','phx_join',{config:{broadcast:{ack:false,self:false},presence:{enabled:false},postgres_changes:[],private:false}})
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
  if((msg.topic===topic||msg.topic==='realtime:s2-roster')&&msg.event==='broadcast'&&msg.payload?.event==='updated'){
   if(Date.now()-leagueAt>3000){leagueAt=0;void loadLeague()}
  }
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
loadLeague();sendClaim()
if(!visitor){
 Promise.all(['s2_hall_stats','s2_ballon_hall'].map(name=>publicRow(name).catch(()=>null))).then(([rows,awards])=>{
  stats=rows?.find(own);titles=awards?(awards.find(own)?.titles??0):undefined
  display()
 })
}
import('/sandbox-tiktok/karier/stage.js?v=registered1').then(({stage})=>{draw=stage($('model'));display()}).catch(e=>{console.error(e);$('control').textContent='3D tidak tersedia. Aktifkan WebGL untuk melihat pemain.'})
