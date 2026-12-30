(()=>{
 const key='tm:production:session',bar=document.getElementById('accountBar')
 let user
 try{user=JSON.parse(sessionStorage.getItem(key))}catch{}
 if(!user?.ticket||user.until<=Date.now())return
 const api=action=>fetch('https://khwnixgiutffchuuzrsg.supabase.co/functions/v1/tarkam-tiktok-player',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,ticket:user.ticket}),cache:'no-store',redirect:'error',credentials:'omit',keepalive:action==='logout'})
 function clear(){
  if(sessionStorage.getItem(key)===JSON.stringify(user))sessionStorage.removeItem(key)
  bar.hidden=true
 }
 window.addEventListener('pageshow',()=>{if(!sessionStorage.getItem(key))bar.hidden=true})
 api('view').then(async res=>{
  if(!res.ok){if([401,403].includes(res.status))clear();return}
  const p=await res.json()
  if(!p?.handle||Date.now()>=user.until)return
  bar.innerHTML='<details><summary><i></i><span></span> ▾</summary><div><a href="/pemain/karier/">Dashboard</a><button type="button">Keluar</button></div></details>'
  const menu=bar.firstChild
  menu.querySelector('i').textContent=p.handle[0].toUpperCase()
  menu.querySelector('span').textContent=p.patch?.name||p.base?.name||'@'+p.handle
  bar.hidden=false
  const login=document.querySelector('.season2-sub a[href="/pemain/"]')
  if(login){login.href='/pemain/karier/';login.textContent='Dashboard pemain →'}
  menu.querySelector('button').onclick=()=>{api('logout').catch(()=>{});clear();location.replace('/pemain/')}
  document.addEventListener('click',e=>{if(!menu.contains(e.target))menu.open=false})
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;menu.firstChild.focus()}})
  setTimeout(clear,user.until-Date.now())
 }).catch(()=>{})
})()
