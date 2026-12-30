window.Gazette=(()=>{
 const $=id=>document.getElementById(id),esc=v=>escapeHtml(String(v??'')),fmt=n=>Number(n).toLocaleString('id-ID')
 const day=()=>new Date(Date.now()+25200000).toISOString().slice(0,10)
 const date=(d,opts={day:'numeric',month:'long',year:'numeric'})=>new Date(d+'T12:00:00Z').toLocaleDateString('id-ID',opts)
 const editions=()=>{$('edition').textContent='S2   /   DAY '+(1+Math.floor((Date.parse(day())-Date.UTC(2026,11,16))/86400000))+'   ·   '+date(day(),{weekday:'long',day:'numeric',month:'long',year:'numeric'})}
 $('oldLeague').onclick=()=>$('s2BackToS1Btn').click()
 $('paperSupport').onclick=()=>$('floatingSupportBtn').click()
 $('paperRules').onclick=()=>{$('s2BackToS1Btn').click();location.hash='aturan'}
 editions();setInterval(editions,30000)
 let followers,config={},giftRows,donors=false,signature=''
 function population(x){
  if(x?.followers)followers=x
  const newer=config.asOf&&(!followers||Date.parse(config.asOf)>Date.parse(followers.synced))
  const n=newer?config.count:followers?.followers
  const when=newer?config.asOf:followers?.synced
  $('population').innerHTML='<a href="https://www.tiktok.com/@garudafc.id" target="_blank" rel="noopener">Populasi <b>'+(n?fmt(n):'≈12,7 rb')+'</b> · @garudafc.id ↗</a> <small>'+esc(when?new Date(when).toLocaleDateString('id-ID',{timeZone:'Asia/Jakarta',day:'numeric',month:'short'}):'30 Des 2026')+'</small>'
 }
 function rank(){
  const rows=donors?config.support||[]:giftRows
  const buttons=$('fanTabs').children
  Array.from(buttons).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===Number(donors))))
  const html=rows?.length?'<ol>'+rows.slice(0,10).map(([name,n],i)=>'<li><span>'+String(i+1).padStart(2,'0')+'</span><b dir="auto">'+esc(name)+'</b><strong>'+(donors?'Rp'+fmt(n):fmt(n)+' koin')+'</strong></li>').join('')+'</ol>':'<p>'+(donors?'Belum ada rekap Saweria yang diterbitkan.':rows===null?'Data Gift belum dapat dimuat.':rows?'Belum ada gift tercatat.':'Memuat peringkat…')+'</p>'
  $('fanList').innerHTML=html+'<small>'+(donors?'Total Saweria dari rekap admin'+(config.report?' · '+esc(date(config.report)):''):'Total koin LIVE pemain terdaftar · Hall of Fame')+'</small>'
 }
 Array.from($('fanTabs').children).forEach((b,i)=>b.onclick=()=>{donors=!!i;rank()})
 const rounds=m=>m.updates.knockout?S2Cup.rounds(m.updates.knockout,m.MATCHES):[]
 const planned={'32-14':'2026-12-31','32-16':'2027-01-01',...Object.fromEntries(Array.from({length:8},(_,i)=>['16-'+(i+1),'2027-01-0'+(i+2)]))}
 const pending=m=>rounds(m).flatMap(r=>r.games).filter(g=>!g.winner&&g.home&&g.away&&!g.bye)
 const strip=$('press'),reader=$('readStory')
 function arrows(){
  if(strip.clientWidth&&strip.firstElementChild){
   const page=1+Math.round(strip.scrollLeft/(strip.firstElementChild.offsetWidth+12))
   $('pageNews').textContent=page+' / '+strip.childElementCount
  }
  $('newsPrev').disabled=strip.scrollLeft<2
  $('newsNext').disabled=strip.scrollLeft+strip.clientWidth>=strip.scrollWidth-2
 }
 strip.onscroll=arrows
 new ResizeObserver(arrows).observe(strip)
 for(const [id,dir] of [['newsNext',1],['newsPrev',-1]]){
  $(id).onclick=()=>strip.scrollBy({left:dir*(strip.firstElementChild.offsetWidth+12),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
 }
 function update(m){
  const key=JSON.stringify([day(),m.updates.news,m.updates.knockout,m.MATCHES])
  if(signature===key)return
  config=m.updates.news||{}
  population();rank()
  const schedule={...planned,...config.dates}
  const open=pending(m),stage=open[0]?.round
  const games=open.filter(g=>g.round===stage||schedule[g.id]>=day()).sort((a,b)=>a.round-b.round||(schedule[a.id]||'z').localeCompare(schedule[b.id]||'z'))
  const completed=rounds(m).flatMap(r=>r.games).filter(g=>g.winner&&!g.bye)
  const club=t=>'<div>'+seasonCrest(t.name,47)+'<b>'+esc(t.name)+'</b></div>'
  $('fixture').innerHTML=games.slice(0,3).map((g,i)=>{
   const d=schedule[g.id]
   const a=g.first?g.away:g.home,b=g.first?g.home:g.away
   return '<a class="fixture" href="#liga-s2"><small>'+esc(g.label.split(' · ')[0])+' · '+(g.first?'Leg 2 · ':'')+(d&&d>=day()?date(d,{weekday:'short',day:'numeric',month:'short'}):'Jadwal menyusul')+'</small>'+(i?'<p>'+esc(a.name)+' <i>vs</i> '+esc(b.name)+'</p>':'<div>'+club(a)+'<i>VS</i>'+club(b)+'</div>')+'</a>'
  }).join('')+(games.length?'<small>Rencana tayang · WIB</small>':'<p>Belum ada pertandingan berikutnya.</p>')+'<a class="more" href="#liga-s2">Lihat bagan lengkap →</a>'
  const last=[...m.MATCHES].reverse().map(x=>completed.find(g=>g.id===x.tie)).find(Boolean)
  const ojol=completed.find(g=>g.id==='32-12'&&g.winner.name==='FOMO'&&g.score.hs===5&&g.score.as===4)
  const main=config.headline
  const title=g=>esc(g.winner.name)+' lolos '+(g.score.penHome!=null?'lewat adu penalti':'dengan agregat '+Math.max(g.score.hs,g.score.as)+'–'+Math.min(g.score.hs,g.score.as))
  function story(g){
   const a=esc(g.home.name),b=esc(g.away.name)
   const leg=(i,x,y,r)=>r?'<div class="leg"><small>Leg '+i+'</small><b>'+x+'</b><strong>'+r.hs+'–'+r.as+'</strong><b>'+y+'</b></div>':''
   const outcome=g.score.penHome!=null?'Adu penalti '+g.score.penHome+'–'+g.score.penAway:'Agregat'
   return '<article><small>'+esc(g.label.split(' · ')[0])+'</small><h3>'+title(g)+'</h3>'+
    '<div class="duel">'+club(g.home)+'<strong>'+g.score.hs+'–'+g.score.as+'<small>'+outcome+'</small></strong>'+club(g.away)+'</div>'+
    '<p>'+a+' menjamu '+b+' pada leg pertama.'+(g.second?' Di kandang '+b+', leg kedua berakhir '+g.second.hs+'–'+g.second.as+'.':'')+'</p>'+
    leg(1,a,b,g.first)+leg(2,b,a,g.second)+'</article>'
  }
  const lead=last&&last===ojol
  $('press').innerHTML=(main?'<article class="editorial"><small>Dari redaksi</small><h2>'+esc(main)+'</h2><p>'+esc(config.body)+'</p></article>':'')+
   (lead?'<article class="splash"><small>Sorotan · 32 besar</small><h2>Gol Yafiq dianulir, FOMO lolos tipis</h2><figure><img src="kabar-ojol.webp" width="1080" height="684" alt="Yafiq memprotes keputusan wasit di depan pendukung Persatuan Ojol"><figcaption>Persatuan Ojol vs FOMO &nbsp; / &nbsp; Garuda FC</figcaption></figure><p>Yafiq sempat merayakan hat-trick pada menit 90+3. VAR membatalkannya karena offside. Persatuan Ojol menang 4–3 di leg kedua, tetapi FOMO unggul agregat 5–4.</p><details><summary>Baca selengkapnya</summary><p>RooL! dan CLIF membawa FOMO menang 2–0 di leg pertama. Di pertemuan kedua, dua gol Yafiq serta gol Fatir dan Muzaki membuat Ojol menyamakan agregat.</p><p>Umpan CLIF mengenai pinggul pemain nomor 75 pada menit 73. Gol itu menentukan langkah FOMO ke babak 16 besar menghadapi Elang Jawa FC.</p></details></article>':last?story(last):'<p>Menunggu hasil pertama Season 2.</p>')+
   completed.filter(x=>x!==last).reverse().map(story).join('')
  for(const item of [...strip.children]){
   const heading=item.querySelector('h2,h3')
   if(!heading)continue
   const page=Array.from(strip.children).indexOf(item)+1
   item.insertAdjacentHTML('afterbegin','<header class="mast">Tarkam Sport</header><div class="imprint"><span>Garuda FC · Musim 02</span><span>Hal. '+String(page).padStart(2,'0')+'</span></div>')
   item.querySelector('details')?.replaceWith(...item.querySelectorAll('details p'))
   const full=item.cloneNode(true)
   full.querySelector('h2,h3').id='storyTitle'
   full.querySelector('details')?.setAttribute('open','')
   full.querySelector('summary')?.remove()
   const button=document.createElement('button')
   button.type='button'
   button.textContent=heading.textContent
   button.onclick=()=>{
    reader.querySelector('div').replaceChildren(full)
    reader.showModal()
    reader.scrollTop=0
   }
   heading.replaceChildren(button)
   item.insertAdjacentHTML('beforeend','<footer>LIHAT EDISI PENUH ↗</footer>')
  }
  requestAnimationFrame(arrows)
  signature=key
 }
 function editor(root,m,save){
  const c=m.updates.news||{},dates={...planned,...c.dates}
  root.innerHTML=`<form class="desk"><h3>Redaksi Season 2</h3>
  <label>Judul kabar utama<input name="headline" maxlength="125"></label>
  <label>Isi kabar<textarea name="body" rows="4" maxlength="1800"></textarea></label>
  <label>Pengikut @garudafc.id · cadangan manual<input type="number" name="count" min="1" max="3000000000" placeholder="Otomatis saat LIVE jika tersedia"></label>
  <label>Top Sawer · satu nama publik dan total rupiah per baris<textarea name="support" rows="6" placeholder="Nama publik;15000"></textarea></label>
  <p>Ganti seluruh rekap dengan total terbaru. Hanya nama yang diizinkan untuk publik. Jangan masukkan email, pesan, atau nomor transaksi.</p>
  <h3>Rencana tayang WIB</h3>`+pending(m).map(g=>'<label>'+esc(g.home.name)+' vs '+esc(g.away.name)+'<input type="date" name="'+g.id+'" value="'+esc(dates[g.id])+'"></label>').join('')+'<p role="alert"></p><button class="squad-primary">Simpan & terbitkan</button></form>'
  const f=root.firstChild
  for(const k of ['headline','body','count'])f.elements[k].value=c[k]||''
  f.elements.support.value=(c.support||[]).map(x=>x.join(';')).join('\n')
  f.onsubmit=e=>{
   e.preventDefault()
   const {headline,body,support,count,...dates}=Object.fromEntries(new FormData(f))
   const names=new Set(),rows=[]
   const fail=t=>f.querySelector('[role=alert]').textContent=t
   if(!!headline.trim()!==!!body.trim())return fail('Isi judul dan kabar atau kosongkan keduanya.')
   for(const line of support.split('\n').filter(l=>l.trim())){
    const [n,v,...extra]=line.split(';').map(x=>x.trim())
    if(extra.length||!n||n.length>40||!/^\d{1,12}$/.test(v||'')||!Number(v)||names.has(n.toLowerCase())||rows.length>=100||/\S@\S/.test(n))return fail('Gunakan Nama;15000, maksimal 100 nama unik tanpa alamat email.')
    names.add(n.toLowerCase());rows.push([n,Number(v)])
   }
   rows.sort((a,b)=>b[1]-a[1])
   save(p=>{p.news={headline:headline.trim(),body:body.trim(),count:Number(count),asOf:count?(Number(count)===c.count?c.asOf:new Date().toISOString()):null,dates:{...c.dates,...dates},support:rows,report:JSON.stringify(rows)===JSON.stringify(c.support)?c.report:day()}})
  }
 }
 return {update,editor,population,gift(cards){giftRows=cards?.filter(c=>c.coins>0).sort((a,b)=>b.coins-a.coins).map(c=>[c.name?.trim()||c.tiktok||'Anonim',c.coins])??null;rank()}}
})()

