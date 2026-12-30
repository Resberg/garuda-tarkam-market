const items=[
 ['Sayap Senja','#fd8052','✵'],['Bintang Utara','#78daff','✦'],['Mahkota Emas','#ffda68','♛'],
 ['Kilat Selatan','#b69cff','ϟ'],['Ombak Nusa','#53e4c1','≈'],['Bara Garuda','#ff7987','✹'],['Elang Malam','#9daffd','✧']
]
const item=d=>items[Math.floor(Date.parse(d)/86400000)%items.length]
const num=n=>n.toLocaleString('id-ID')
const nb=n=>n==null?'—':num(n)+' NB'
const categories={likes:'Liken d’Or',comments:'Komen d’Or',watchMs:'Watch Time',coins:'Giften d’Or'}
const badge=d=>{const [name,color,mark]=item(d);return `<div class="crest c${items.findIndex(x=>x[1]===color)}" aria-hidden="true"><small>GARUDA</small><strong>${mark}</strong><small>★ S2 ★</small></div>`}
export function setup(ticket,key,exit){
 let data,delta=0,timeout,serial=0,busy=false
 const el=id=>document.getElementById(id)
 const active=()=>el('auction')||el('honors')
 const say=t=>{if(el('bidMsg'))el('bidMsg').textContent=t}
 function paint(){
  if(!data)return
  const {day,high,mine,balance,history,awards}=data
  if(el('honors')){
   el('honors').innerHTML=Object.entries(categories).map(([k,name])=>{
    const won=awards.filter(a=>a[1]===k)
    return `<article class="card prize ${won.length?'won':''}"><span>★</span><h2>${name}</h2><b>${won.length} gelar</b>${won.map(([month,,n])=>'<p>'+month+' · '+(k==='watchMs'?num(Math.floor(n/1000))+' detik':num(n)+' '+({likes:'like',comments:'komentar',coins:'koin'})[k])+'</p>').join('')}</article>`
   }).join('')
   return
  }
  if(!el('auction'))return
  if(el('auction').dataset.day!==day){
   el('auction').dataset.day=day
   el('art').innerHTML=badge(day)+'<small>LENCANA KOLEKSI • '+day+'</small><h2>'+item(day)[0]+'</h2>'
   el('amount').value=''
  }
  const min=Math.max(10,high+1)
  el('cash').textContent=nb(balance)
  el('high').textContent=high?nb(high):'Belum ada'
  el('mine').textContent=mine?nb(mine)+(mine===high?' · Teratas':' · Tersalip'):'—'
  const field=el('amount')
  field.min=min;field.placeholder='Min. '+num(min)+' NB'
  el('bid').disabled=field.disabled=busy||balance==null||balance<min||mine===high
  el('hint').textContent=balance==null?'Bid khusus akun yang terhubung ke LIVE.':mine===high?'Kamu memimpin.':balance<min?'Saldo NB tidak cukup.':'Bid minimal '+nb(min)
  el('history').innerHTML=history.map(x=>'<div class="row">'+badge(x.day)+'<span>'+item(x.day)[0]+'<br><small>'+x.day+' · '+nb(x.amount)+'</small></span><b>'+x.status+'</b></div>').join('')||'<p>Belum ada lelang yang kamu ikuti sebelumnya.</p>'
  tick()
 }
 function tick(){
  if(!data||!el('clock'))return
  const left=Math.ceil((Date.parse(data.day+'T00:00:00+07:00')+86400000-Date.now()-delta)/1000)
  el('clock').textContent=left>0?[Math.floor(left/3600),Math.floor(left/60)%60,left%60].map(x=>String(x).padStart(2,'0')).join(':'):'Ditutup'
  if(left<=0)el('bid').disabled=true
 }
 setInterval(tick,1000)
 async function load(offer){
  clearTimeout(timeout)
  if(!active()||busy)return
  if(document.hidden&&!offer){timeout=setTimeout(()=>load(),6000);return}
  const id=++serial
  busy=offer!=null
  if(busy){el('bid').disabled=true;say('Mengirim bid…')}
  try{
   const res=await fetch('https://khwnixgiutffchuuzrsg.supabase.co/rest/v1/rpc/tm_market',{method:'POST',headers:{apikey:key,'Content-Type':'application/json'},redirect:'error',cache:'no-store',body:JSON.stringify({ticket,lot:offer?data.day:null,offer}),signal:AbortSignal.timeout(8500)})
   if(!res.ok)throw Error()
   const state=await res.json()
   if(id!==serial)return
   if(!state)return exit()
   if(state.day!==data?.day)say('')
   data=state;delta=data.now-Date.now()
   if(offer){say(state.error||'Bid '+nb(offer)+' diterima.');if(el('amount'))el('amount').value=''}
  }catch{
   if(id!==serial)return
   say('Koneksi terputus. Periksa bid kamu setelah tersambung lagi.')
   if(el('honors')&&!data)el('honors').textContent='Penghargaan belum bisa dimuat.'
  }finally{
   if(id===serial){
    busy=false;paint()
    if(active())timeout=setTimeout(()=>load(),el('auction')?6000:60000)
   }
  }
 }
 document.addEventListener('submit',e=>{
  if(e.target.id!=='bidForm')return
  e.preventDefault()
  const n=Number(el('amount').value)
  if(!data||busy||el('bid').disabled||!Number.isSafeInteger(n))return
  if(n>data.balance)return say('Saldo NB tidak cukup.')
  if(confirm('Tawar '+item(data.day)[0]+' seharga '+nb(n)+' dari saldo LIVE? Bid tidak bisa dibatalkan.'))load(n)
 })
 return {mount(){clearTimeout(timeout);if(active()){paint();load()}},
 trophies:titles=>`<section class="card"><h2>Ballon d’Or</h2><strong class="goldCount">${Number.isInteger(titles)?titles+' gelar':'—'}</strong><p>Pemenang peringkat LIVE bulanan mendapat gelar setelah akhir bulan WIB. Nilai seri berbagi gelar. Perhitungan dimulai saat fitur aktif.</p></section><div class="grid" id="honors">Memuat prestasi…</div>`,
 market:()=>`<div class="grid" id="auction"><section class="card showcase"><div id="art"></div><small>BERAKHIR PUKUL 00.00 WIB</small><strong id="clock">--:--:--</strong></section>
 <section class="card"><h2>Market · Lelang harian</h2><div class="row">Saldo LIVE <b id="cash">—</b></div><div class="row">Bid tertinggi <b id="high">—</b></div><div class="row">Bid kamu <b id="mine">—</b></div>
 <form id="bidForm"><input type="number" inputmode="numeric" aria-label="Jumlah bid dalam NB" id="amount" max="1000000000" required disabled><button class="primary" disabled id="bid">Bid NB</button></form>
 <b id="hint"></b><p id="bidMsg" role="status"></p><p>Item berganti setiap 24 jam. Saldo belum dikunci. Saat penutupan, server LIVE memotong NB dari penawar tertinggi yang saldonya cukup. Jika offline, penyelesaian menunggu koneksi LIVE. Lencana koleksi tidak menambah OVR.</p></section></div>
 <section class="card"><h2>Koleksi & riwayat bid</h2><div id="history">Memuat…</div></section>`}
}
