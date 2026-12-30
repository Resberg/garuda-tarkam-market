(async()=>{
 const $=id=>document.getElementById(id)
 const endpoint='https://khwnixgiutffchuuzrsg.supabase.co/functions/v1/tarkam-tiktok-player'
 const key='tm:production:pending',display='tm:production:session'
 const callback=location.pathname.startsWith('/api/player/callback')
 async function api(action,data={}){
  const r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},cache:'no-store',credentials:'omit',redirect:'error',signal:AbortSignal.timeout(22000),body:JSON.stringify({action,...data})})
  if(!r.ok)throw Error((await r.json()).reason||'retry')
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
   if(!result.verified||!result.player?.ticket)throw Error()
   sessionStorage.setItem(display,JSON.stringify({ticket:result.player.ticket,until:Date.now()+3600000}))
   location.replace('/pemain/karier/')
  }catch(e){
   const reason=['profile_scope','permission','conflict'].includes(e.message)?e.message:'retry'
   location.replace('/pemain/?retry='+reason)
  }
  return
 }
 const wanted=new URLSearchParams(location.search).get('akui')
 if(/^[A-Za-z0-9._-]{1,80}$/.test(wanted||''))sessionStorage.setItem('tm:klaim',wanted)
 window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
 try{
  const user=JSON.parse(sessionStorage.getItem(display))
  if(user?.until>Date.now()&&user.ticket)return location.replace('/pemain/karier/')
  sessionStorage.removeItem('tm:production:welcome')
  sessionStorage.removeItem(display)
  if(!(await api('status')).ready){
   $('notice').textContent='Login TikTok belum aktif. Kamu tetap bisa membuka liga di bawah.'
   return
  }
  $('auth').hidden=false
  const retry=new URLSearchParams(location.search).get('retry')
  $('notice').textContent=retry==='conflict'?'Tautan akun perlu diperiksa. Hubungi pengelola melalui halaman Privasi.':retry==='profile_scope'||retry==='permission'?'Izinkan profil TikTok dan username untuk melanjutkan.':retry?'Login belum berhasil atau sesi berakhir. Silakan masuk lagi.':'Kami menyimpan @username dan sidik digital ID TikTok. Sesi berlaku satu jam.'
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
