(async()=>{
 const $=id=>document.getElementById(id)
 const endpoint='https://khwnixgiutffchuuzrsg.supabase.co/functions/v1/tarkam-tiktok-player'
 const key='tm:production:pending',display='tm:production:welcome'
 const callback=location.pathname.startsWith('/api/player/callback')
 async function api(action,data={}){
  const r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},cache:'no-store',credentials:'omit',redirect:'error',signal:AbortSignal.timeout(22000),body:JSON.stringify({action,...data})})
  if(!r.ok)throw Error()
  return r.json()
 }
 if(callback){
  try{
   const params=new URLSearchParams(location.search)
   history.replaceState(null,'',location.pathname)
   const pending=JSON.parse(sessionStorage.getItem(key))
   sessionStorage.removeItem(key)
   if(!pending||params.getAll('state').length!==1||params.get('state')!==pending.state||params.has('error')||params.getAll('code').length!==1)throw Error()
   const result=await api('finish',{...pending,code:params.get('code')})
   if(!result.verified||typeof result.name!=='string')throw Error()
   // Cosmetic greeting only. Never use browser storage for authorization.
   sessionStorage.setItem(display,JSON.stringify({name:result.name,until:Date.now()+3600000}))
   location.replace('/pemain/')
  }catch{location.replace('/pemain/?retry=1')}
  return
 }
 function clear(){
  sessionStorage.removeItem(display);sessionStorage.removeItem(key);location.replace('/pemain/')
 }
 window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
 try{
  const user=JSON.parse(sessionStorage.getItem(display))
  if(user?.until>Date.now()&&typeof user.name==='string'){
   $('title').textContent='Halo, '+user.name+'!'
   $('desc').textContent='Login TikTok berhasil. Cek lawan berikutnya dan ikuti perjalanan timmu di babak gugur.'
   $('notice').textContent='Profil LIVE dan alamat rumah pribadi belum tertaut. TikTok baru mengizinkan akses profil dasar.'
   $('league').hidden=false;$('out').hidden=false
   $('out').onclick=clear
   setTimeout(clear,Math.min(3600000,user.until-Date.now()))
   return
  }
  sessionStorage.removeItem(display)
  if(!(await api('status')).ready){
   $('notice').textContent='Login TikTok belum aktif. Kamu tetap bisa membuka liga di bawah.'
   return
  }
  $('auth').hidden=false
  $('notice').textContent=location.search.includes('retry=1')?'Login dibatalkan atau sesi berakhir. Silakan coba lagi.':'Nama tampilan hanya digunakan di tab ini selama maksimal satu jam.'
  $('age').checked=false
  $('age').onchange=()=>{$('go').disabled=!$('age').checked}
  $('go').onclick=async()=>{
   if(!$('age').checked)return
   $('go').disabled=true
   try{
    const verifier=Array.from(crypto.getRandomValues(new Uint8Array(32)),x=>x.toString(16).padStart(2,'0')).join('')
    const {state,url}=await api('start',{verifier})
    if(!state||new URL(url).origin!=='https://www.tiktok.com')throw Error()
    sessionStorage.setItem(key,JSON.stringify({state,verifier}))
    location.assign(url)
   }catch{$('go').disabled=false;$('notice').textContent='Belum bisa membuka TikTok. Coba lagi.'}
  }
 }catch{$('notice').textContent='Periksa koneksi dan izinkan penyimpanan sesi di browser, lalu muat ulang.'}
})()
