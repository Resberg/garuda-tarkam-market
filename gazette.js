window.Gazette=(()=>{
 const $=id=>document.getElementById(id),esc=v=>escapeHtml(String(v??'')),fmt=n=>Number(n).toLocaleString('id-ID')
 const day=()=>new Date(Date.now()+25200000).toISOString().slice(0,10)
 const date=(d,opts={day:'numeric',month:'long',year:'numeric'})=>new Date(d+'T12:00:00Z').toLocaleDateString('id-ID',opts)
 const editions=()=>{$('edition').textContent='Hari ke-'+(1+Math.floor((Date.parse(day())-Date.UTC(2026,11,16))/86400000))+', '+date(day(),{weekday:'long',day:'numeric',month:'long',year:'numeric'})}
 $('oldLeague').onclick=()=>$('s2BackToS1Btn').click()
 editions();setInterval(editions,30000)
 let followers,config={},giftRows,sawerRows=[],stats=[],signature=''
 function population(x){
  if(x?.followers)followers=x
  const newer=config.asOf&&(!followers||Date.parse(config.asOf)>Date.parse(followers.synced))
  const n=newer?config.count:followers?.followers
  $('leagueStats').innerHTML=[['Pengikut @garudafc.id',n?fmt(n):'≈12,7 rb'],...stats].map(([k,v])=>'<div class="kpi-chip"><div class="kpi-label">'+k+'</div><div class="kpi-value">'+v+'</div></div>').join('')
 }
 function board(id,rows,unit,empty,note){
  $(id).innerHTML=(rows?.length?'<ol>'+rows.slice(0,5).map(([name,n],i)=>'<li><span>'+(i+1)+'</span><b dir="auto">'+esc(name)+'</b><strong>'+unit(n)+'</strong></li>').join('')+'</ol>':'<p>'+empty+'</p>')+note
 }
 // Rekap admin covers donations from before the webhook, so both totals add up per name.
 function mergeSawer(manual,auto){
  const all=new Map()
  for(const [name,n] of [...manual,...auto]){
   const key=name.trim().toLowerCase(),row=all.get(key)
   all.set(key,[row?.[0]||name.trim(),(row?.[1]||0)+Number(n)])
  }
  return [...all.values()].sort((a,b)=>b[1]-a[1])
 }
 function rank(){
  board('sawerList',mergeSawer(config.support||[],sawerRows),n=>'Rp'+fmt(n),'Belum ada sawer tercatat. Jadilah yang pertama.','<a class="more" href="https://saweria.co/garudafc" target="_blank" rel="noopener noreferrer">Sawer sekarang</a>')
  board('giftList',giftRows,n=>fmt(n)+' koin',giftRows===null?'Data gift belum dapat dimuat.':giftRows?'Belum ada gift tercatat.':'Memuat peringkat…','<a class="more" href="#hall-of-fame">Lihat Hall of Fame</a>')
 }
 const rounds=m=>m.updates.knockout?S2Cup.rounds(m.updates.knockout,m.MATCHES):[]
 const planned={'32-14':'2026-12-31','32-16':'2027-01-01',...Object.fromEntries(Array.from({length:8},(_,i)=>['16-'+(i+1),'2027-01-0'+(i+2)]))}
 const pending=m=>rounds(m).flatMap(r=>r.games).filter(g=>!g.winner&&g.home&&g.away&&!g.bye)
 const reader=$('readStory')
 const art=new Set(['32-2','32-4','32-6','32-8','32-10','32-12'])
 const short=g=>g.label.split(' · ')[0]
 let stories=[]
 $('press').onclick=e=>{
  const button=e.target.closest('button[data-story]')
  if(!button)return
  reader.querySelector('div').innerHTML=stories[button.dataset.story].full
  reader.showModal()
  reader.scrollTop=0
 }
 function update(m){
  const key=JSON.stringify([day(),m.updates.news,m.updates.knockout,m.MATCHES])
  if(signature===key)return
  config=m.updates.news||{}
  const all=rounds(m).flatMap(r=>r.games)
  const completed=all.filter(g=>g.winner&&!g.bye)
  const out=new Set(completed.map(g=>(g.winner===g.home?g.away:g.home).id))
  const goals=m.MATCHES.filter(x=>x.tie).reduce((n,x)=>n+x.hs+x.as,0)
  stats=[['Klub bertahan',(m.CLUBS.length-out.size)+' dari '+m.CLUBS.length],['Duel selesai',completed.length],['Gol tercipta',goals],['Pemain terdaftar',fmt(m.CLUBS.reduce((n,c)=>n+c.starters.length+c.subs.length,0))]]
  population();rank()
  const schedule={...planned,...config.dates}
  const games=pending(m).sort((a,b)=>a.round-b.round||(schedule[a.id]||'z').localeCompare(schedule[b.id]||'z'))
  const when=(g,opts={weekday:'short',day:'numeric',month:'short'})=>schedule[g.id]>=day()?date(schedule[g.id],opts):'Jadwal menyusul'
  const sides=g=>g.first?[g.away,g.home]:[g.home,g.away]
  const star=t=>{
   const c=m.CLUBS.find(c=>c.id===t.id),p=[...c?.starters||[]].filter(p=>p.pos!=='GK').sort((a,b)=>b.ovr-a.ovr)[0]
   return p?'<figure>'+renderPlayerSVG({name:esc(p.name),number:esc(p.number),pos:p.pos,look:p.look,featured:true},seasonCrest.kit(t.name),{size:190,uid:'home-'+esc(t.id)})+'<figcaption>'+esc(p.name)+'</figcaption></figure>':'<figure></figure>'
  }
  const [next]=games
  if(next){
   const [a,b]=sides(next),club=t=>'<div>'+seasonCrest(t.name,72)+'<b>'+esc(t.name)+'</b></div>'
   $('fixture').innerHTML=star(a)+'<div class="versus"><p>'+esc(short(next))+', leg '+(next.first?2:1)+'</p><div>'+club(a)+'<i>VS</i>'+club(b)+'</div>'+
    (next.first?'<p>Leg 1: '+esc(next.home.name)+' '+next.first.hs+'–'+next.first.as+' '+esc(next.away.name)+'</p>':'')+
    '<strong>'+when(next,{weekday:'long',day:'numeric',month:'long'})+'</strong><a href="https://www.tiktok.com/@garudafc.id" target="_blank" rel="noopener noreferrer">Tonton di TikTok</a></div>'+star(b)
  }else $('fixture').innerHTML='<p>Belum ada pertandingan berikutnya.</p>'
  $('upcoming').innerHTML=games.slice(1,4).map(g=>{
   const [a,b]=sides(g)
   return '<a class="fixture" href="#liga-s2"><small>'+esc(short(g))+' <span>'+when(g)+'</span></small>'+[a,b].map(t=>'<div>'+seasonCrest(t.name,30)+'<b>'+esc(t.name)+'</b></div>').join('')+'</a>'
  }).join('')||'<p>Belum ada jadwal lain.</p>'
  const recent=[...new Set([...m.MATCHES].reverse().map(x=>x.tie))].map(id=>completed.find(g=>g.id===id)).filter(Boolean)
  const image=g=>art.has(g.id)?'<img src="kabar/'+g.id+'.webp" width="960" height="540" alt="">':'<span class="noArt">'+seasonCrest(g.home.name,64)+seasonCrest(g.away.name,64)+'</span>'
  const score=g=>esc(g.home.name)+' '+g.score.hs+'–'+g.score.as+' '+esc(g.away.name)+(g.score.penHome!=null?' (penalti '+g.score.penHome+'–'+g.score.penAway+')':'')
  const leg=(i,x,y,r)=>{
   if(!r)return ''
   const scorers=k=>(r.goals?.[k]||[]).map(s=>esc(s.player)+' '+esc(s.min)).join(', ')
   return '<div class="leg"><small>Leg '+i+'</small><b>'+esc(x.name)+'</b><strong>'+r.hs+'–'+r.as+'</strong><b>'+esc(y.name)+'</b><span>'+scorers('home')+'</span><i></i><span>'+scorers('away')+'</span></div>'
  }
  stories=recent.map(g=>{
   const ojol=g.id==='32-12'&&g.winner.name==='FOMO'&&g.score.hs===5&&g.score.as===4
   const title=ojol?'Gol Yafiq dianulir, FOMO lolos tipis':esc(g.winner.name)+' lolos '+(g.score.penHome!=null?'lewat adu penalti':'dengan agregat '+Math.max(g.score.hs,g.score.as)+'–'+Math.min(g.score.hs,g.score.as))
   const lead=ojol?'Yafiq sempat merayakan hat-trick pada menit 90+3. VAR membatalkannya karena offside. Persatuan Ojol menang 4–3 di leg kedua, tetapi FOMO unggul agregat 5–4.':'Agregat '+score(g)+'.'
   const more=ojol?'<p>RooL! dan CLIF membawa FOMO menang 2–0 di leg pertama. Di pertemuan kedua, dua gol Yafiq serta gol Fatir dan Muzaki membuat Ojol menyamakan agregat.</p><p>Umpan CLIF mengenai pinggul pemain nomor 75 pada menit 73. Gol itu menentukan langkah FOMO ke babak 16 besar menghadapi Elang Jawa FC.</p>':''
   return {title,lead,image:image(g),meta:esc(short(g))+' · '+score(g),full:image(g)+'<h2 id="storyTitle">'+title+'</h2><p>'+lead+'</p>'+more+leg(1,g.home,g.away,g.first)+leg(2,g.away,g.home,g.second)}
  })
  if(config.headline)stories.unshift({title:esc(config.headline),lead:esc(config.body),image:'<img src="kabar/stadion.webp" width="1080" height="850" alt="">',meta:'Dari redaksi',full:'<h2 id="storyTitle">'+esc(config.headline)+'</h2><p>'+esc(config.body)+'</p>'})
  $('press').innerHTML=stories.slice(0,5).map((s,i)=>'<article>'+s.image+'<div><h3><button type="button" data-story="'+i+'">'+s.title+'</button></h3>'+(i?'':'<p>'+s.lead+'</p>')+'<small>'+s.meta+'</small></div></article>').join('')||'<p>Menunggu hasil pertama Season 2.</p>'
  $('homeClubs').innerHTML=[...m.CLUBS].sort((a,b)=>out.has(a.id)-out.has(b.id)).map(c=>{
   const game=games.find(g=>g.home.id===c.id||g.away.id===c.id),won=completed.some(g=>g.winner.id===c.id)
   const status=out.has(c.id)?'Gugur':game?'Main '+when(game).replace('Jadwal menyusul','menyusul'):won?'Lolos':'Menunggu lawan'
   return '<a class="club-pill-btn'+(out.has(c.id)?' out':'')+'" href="#klub-s2" data-club="'+esc(c.id.startsWith('s2-')?c.id:'old-'+c.id)+'">'+seasonCrest(c.name,40)+'<div class="club-pill-meta"><div class="club-pill-name">'+esc(c.name)+'</div><div class="club-pill-val">'+status+'</div></div></a>'
  }).join('')
  signature=key
 }
 function editor(root,m,save){
  const c=m.updates.news||{},dates={...planned,...c.dates}
  root.innerHTML=`<form class="desk"><h3>Redaksi Season 2</h3>
  <label>Judul kabar utama<input name="headline" maxlength="125"></label>
  <label>Isi kabar<textarea name="body" rows="4" maxlength="1800"></textarea></label>
  <label>Pengikut @garudafc.id · cadangan manual<input type="number" name="count" min="1" max="3000000000" placeholder="Otomatis saat LIVE jika tersedia"></label>
  <label>Sawer sebelum pencatatan otomatis · satu nama publik dan total rupiah per baris<textarea name="support" rows="6" placeholder="Nama publik;15000"></textarea></label>
  <p>Sawer baru masuk otomatis dari Saweria dan ditambahkan ke total ini. Jangan tulis ulang sawer yang sudah otomatis. Hanya nama yang diizinkan untuk publik. Jangan masukkan email, pesan, atau nomor transaksi.</p>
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
 return {update,editor,population,mergeSawer,sawer(rows){sawerRows=Array.isArray(rows)?rows:[];rank()},gift(cards){giftRows=cards?.filter(c=>c.coins>0).sort((a,b)=>b.coins-a.coins).map(c=>[c.name?.trim()||c.tiktok||'Anonim',c.coins])??null;rank()}}
})()

