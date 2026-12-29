// Render only server-selected, publicly synced fields. Never use display name as a lookup key.
function showLive(player, name, request) {
  const hub=document.getElementById('hub');
  const article=document.querySelector('article');
  const closeLink='<a href="/sandbox-tiktok/">Tutup sesi uji ↗</a>';
  function mount(markup){
    article.hidden=true;
    hub.hidden=false;
    hub.innerHTML='<div class="demo-head"><div><h1>Dashboard pemain</h1><div id="identity" dir="auto"></div></div>'+closeLink+'</div>'+markup;
    hub.querySelector('#identity').textContent='Login TikTok berhasil · '+name;
    window.scrollTo(0,0);
  }
  if(player.status!=='linked'){
    const canLink=player.status==='unlinked' && player.ticket;
    mount(`<section><h2>${canLink?'Belum terhubung':'Profil belum tersedia'}</h2>
      <p>${canLink?'Sudah menjadi pemain LIVE? Minta admin memverifikasi akunmu dan mengirim kode pribadi. Jika belum punya pemain, daftar dulu di LIVE Nusa Bintang.':'Data belum bisa dibaca. Coba login ulang atau hubungi admin jika username TikTok berubah.'}</p>
      ${canLink?`<form id="link-player" autocomplete="off">
        <label for="invite">Kode pribadi dari admin</label>
        <input type="password" id="invite" required maxlength="32" minlength="32" pattern="[0-9a-fA-F]{32}" autocomplete="off" placeholder="32 karakter" aria-describedby="details">
        <p id="details">Kode berlaku 15 menit dan hanya bisa dipakai sekali. Masukkan dalam 5 menit setelah login. Jangan bagikan di komentar.</p>
        <p>Dengan menautkan akun, kamu menyimpan sidik digital ID TikTok dan referensi pemain untuk login berikutnya di Sandbox. Hubungi admin untuk memutus tautan.</p>
        <button>Tautkan pemain saya</button><p role="status"></p>
      </form>`:''}
      <a href="/sandbox-tiktok/#demo">Lihat simulasi dengan data contoh →</a></section>`);
    if(!canLink)return;
    const form=hub.querySelector('form');
    form.onsubmit=async e=>{
      e.preventDefault();
      const btn=form.querySelector('button'), input=form.querySelector('input');
      const msg=form.querySelector('[role=status]');
      if(btn.disabled)return;
      btn.disabled=true;
      msg.textContent='Memeriksa kode…';
      try{
        const invite=input.value.trim().toLowerCase();
        input.value='';
        const result=await request('claim',{ticket:player.ticket,invite});
        if(form.isConnected)showLive(result.player,name,request);
      }catch(err){
        msg.textContent=err.reason==='invite'?'Kode atau sesi tidak valid. Login ulang bila sudah lewat 5 menit, atau minta kode baru.':'Koneksi terganggu. Login ulang untuk memeriksa status tautan.';
        btn.disabled=false;
      }
    };
    return;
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
