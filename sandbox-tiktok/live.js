// Render only server-selected, publicly synced fields. Never use display name as a lookup key.
function showLive(player, name) {
  const hub=document.getElementById('hub');
  const article=document.querySelector('article');
  const closeLink='<a href="/sandbox-tiktok/?mode=player">Tutup sesi uji ↗</a>';
  function mount(markup){
    article.hidden=true;
    hub.hidden=false;
    hub.innerHTML='<div class="demo-head"><div><h1>Dashboard pemain</h1><div id="identity" dir="auto"></div></div>'+closeLink+'</div>'+markup;
    hub.querySelector('#identity').textContent='Login TikTok berhasil · '+name;
    window.scrollTo(0,0);
  }
  if(player.status!=='linked'){
    const message={
      permission:'TikTok belum memberikan username. Izinkan akses profil saat masuk kembali.',
      missing:'Username TikTok kamu belum ditemukan di data LIVE. Gunakan akun yang terdaftar di Nusa Bintang atau coba lagi setelah sinkronisasi.',
      conflict:'Data akun tidak cocok atau sudah tertaut ke akun lain. Hubungi pengelola untuk pemeriksaan. Tautan lama tetap aman.'
    };
    mount('<section><h2>Profil belum tersedia</h2><p role="status"></p><a href="/sandbox-tiktok/?mode=player">Coba lagi</a> · <a href="/sandbox-tiktok/#demo">Lihat simulasi</a> · <a href="/sandbox-tiktok/karier/">Main Career Mode dengan pemain contoh</a></section>');
    hub.querySelector('[role=status]').textContent=message[player.status]||'Koneksi ke data LIVE terganggu. Coba lagi nanti.';
    return;
  }
  if(player.career?.base){
    const {base,patch,synced}=player.career
    const card={...player.card,...base,...patch}
    const snapshot={card,stats:player.stats||{},plot:card.plot,titles:player.titles,
      originalOvr:base.ovr,until:Date.now()+3600000,synced,edited:Object.keys(patch||{}).length>0}
    sessionStorage.removeItem('garuda:career:current')
    sessionStorage.setItem('garuda:career:copy',JSON.stringify(snapshot))
    location.replace('/sandbox-tiktok/karier/?profil')
    return
  }
  const p=player.card,s=player.stats||{};
  const colors={primary:'#1C2552',secondary:'#121839',accent:'#E8B64A',gk:'#28A478',pattern:'sash'};
  const avatar=renderPlayerSVG({name:'Avatar posisi',number:Number(p.number)||'',pos:p.role==='GK'?'GK':'ST'},colors,{size:178});
  mount(`<p class="notice">Data LIVE · Sinkronisasi terakhir saat login · Hanya baca</p>
    <div class="hero"><div class="portrait">${avatar}</div>
    <div class="bio"><div class="eyebrow"></div><h2 dir="auto"></h2><b dir="auto"></b><em></em></div>
    <div class="ratings"><div class="rating"><span></span><em>OVR</em></div></div></div>
    <div id="content"></div>
    <p>Profil mengikuti data publik LIVE yang tersedia saat login. Saldo NB, rumah dan sepatu belum terhubung.</p>`);
  // No simulated wallet when the private career snapshot is unavailable.
  const map=document.createElement('div');
  hub.querySelector('#content').before(map);
  openCity(map,player.plot);
  function put(selector,value){hub.querySelector(selector).textContent=value??'—';}
  put('.eyebrow',p.tier||'NUSA BINTANG');
  put('.bio h2',p.name);
  put('.bio b','@'+p.tiktok);
  put('.bio em','#'+p.number+' · '+p.role);
  put('.rating span',p.ovr);
  function card(title,rows){
    const box=document.createElement('section');
    box.append(document.createElement('h2'));
    box.firstChild.textContent=title;
    for(const [key,value] of rows){
      const line=document.createElement('div');
      line.className='line';
      line.append(document.createElement('span'),document.createElement('b'));
      line.firstChild.textContent=key;
      line.lastChild.textContent=value?.toLocaleString('id-ID')??'—';
      box.append(line);
    }
    hub.querySelector('#content').append(box);
  }
  card('Profil pemain',[['Tim Season 2',p.team||'Belum masuk tim'],['Klub LIVE',p.club],['Gaya main',p.style],['Ballon d’Or',player.titles]]);
  card('Liga 11 vs 11',[['Main',s.games],['Gol',s.goals],['Assist',s.assists],['Pemain terbaik',s.motm]]);
  card('Statistik lapangan',[['Tekel',s.tackles],['Penyelamatan',s.saves],['Operan',s.passes],['Operan / laga',s.games&&s.passes!=null?Math.round(s.passes*100/s.games)/100:null]]);
  card('Aktivitas LIVE',[['Waktu menonton',s.seconds==null?null:Math.floor(s.seconds/3600)+' jam '+Math.floor(s.seconds/60)%60+' menit'],['Like',s.likes],['Komentar',s.comments],['Gift (koin)',s.coins]]);
}

async function openCity(root,plot){
 root.textContent='Memuat peta Nusa Bintang…';
 try{const {cityMap}=await import('./map.js');cityMap(root,plot)}
 catch{root.textContent='Peta belum bisa dimuat. Coba muat ulang halaman peta.'}
}
try{const entry=document.getElementById('adminCareer');if(entry&&localStorage.getItem('tarkam.s2.device.v1'))entry.hidden=false}catch{}
