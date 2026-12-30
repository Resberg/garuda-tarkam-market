(async () => {
  const endpoint = 'https://khwnixgiutffchuuzrsg.supabase.co/functions/v1/tarkam-tiktok-sandbox';
  const $ = id => document.getElementById(id);
  const key = 'tarkam:sandbox:pending';
  const callback = location.pathname.startsWith('/api/player/callback');
  const params = new URLSearchParams(location.search);
  const mode=params.get('mode')==='player'?'player':'basic';
  function playerView(){
    $('intro').textContent='TikTok membagikan nama tampilan dan @username. Kami mencocokkan @username dengan data pemain LIVE atau Season 2 untuk menampilkan klub, posisi, dan OVR. Profil hanya bisa dibaca. Untuk tautan LIVE, Sandbox menyimpan sidik digital ID TikTok dan username pemain. Hubungi pengelola untuk melepas tautan.';
    $('again').href='/sandbox-tiktok/?mode=player';
    $('switch').href='/sandbox-tiktok/';
    $('switch').textContent='Uji login dasar saja';
    $('login').textContent='Masuk dengan TikTok dan tautkan profil';
    document.querySelector('h1').textContent='Profil pemain LIVE & Season 2';
  }
  if(!callback&&mode==='player')playerView();
  if(callback && sessionStorage.getItem('tm:production:pending') && JSON.parse(sessionStorage.getItem('tm:production:pending')).state===params.get('state')){
    document.querySelector('article').textContent='Memeriksa login TikTok…';
    document.querySelector('header > span').textContent='Liga Season 2';
    await import('/pemain/player.js?v=4');
    return;
  }
  if (callback) history.replaceState(null, '', location.pathname);
  function show(status,info='',again=false) {
    $('status').textContent = status;
    $('info').textContent = info;
    $('again').hidden = !again;
    $('start').hidden = true;
  }
  const errors = new Map([
    ['expired','Waktu login 5 menit sudah habis. Mulai lagi dari tab ini.'],
    ['invalid_grant','TikTok menolak kode otorisasi. Mulai ulang dari halaman uji dan jangan memuat ulang halaman callback.'],
    ['invalid_client','TikTok menolak identitas aplikasi. Pengelola perlu memeriksa pasangan kredensial Sandbox.'],
    ['unauthorized_client','TikTok belum mengizinkan aplikasi ini. Periksa Login Kit dan akun penguji Sandbox.'],
    ['redirect_uri_mismatch','Alamat callback berbeda dari pengaturan Sandbox TikTok.'],
    ['scope','Izin profil dasar tidak tersedia. Periksa user.info.basic di Sandbox.'],
    ['profile_scope','Izinkan akses profil TikTok agar @username bisa dicocokkan. Belum ada profil yang ditautkan.'],
    ['invalid_scope','TikTok belum mengizinkan akses profil untuk akun uji ini.'],
    ['profile_failed','TikTok belum mengembalikan profil dasar. Coba masuk kembali.'],
    ['profile_invalid','Identitas dari profil TikTok tidak dapat diverifikasi.'],
    ['connection','Koneksi ke TikTok terganggu. Silakan coba lagi.'],
    ['rate_limit_exceeded','Terlalu banyak permintaan. Tunggu sebelum mencoba lagi.']
  ]);
  const fail = reason => show('Uji login belum berhasil', errors.get(reason) ||
    'Mulai lagi di tab yang sama. Jika tetap gagal, beri tahu pengelola waktu percobaan tanpa membagikan URL.',true);
  async function request(action, data={}) {
    const res = await fetch(endpoint, {method:'POST',headers:{'Content-Type':'application/json'},
      credentials:'omit',cache:'no-store',redirect:'error',signal:AbortSignal.timeout(34000),
      body: JSON.stringify({action,...data})});
    if (!res.ok) {
      const body=await res.json().catch(()=>({}));
      throw Object.assign(Error(),{reason:body.reason});
    }
    return res.json();
  }
  const openDemo = name => {
    document.querySelector('article').hidden=true;
    $('hub').hidden=false;
    renderDemo($('hub'),name);
    window.scrollTo(0,0);
  };
  window.addEventListener('pagehide',()=>{
    $('hub').replaceChildren();
    $('hub').hidden=true;
    $('dashboard').hidden=true;
    $('dashboard').onclick=null;
    document.querySelector('article').hidden=false;
    show('Hasil uji ditutup','',true);
  });
  try {
    if (window.top !== self) throw Error();
    if (callback) {
      const pending = JSON.parse(sessionStorage.getItem(key) || 'null');
      sessionStorage.removeItem(key);
      if(pending?.mode==='player')playerView();
      if (!pending || params.getAll('state').length!==1 || pending.state!==params.get('state'))
        return show('Tidak ada sesi uji yang cocok','Mulai login dari halaman Sandbox di tab ini.',true);
      if (params.has('error')) return show('Login dibatalkan atau izin tidak diberikan.','',true);
      if (params.getAll('code').length!==1 || !params.get('code')) throw Error();
      show('Memverifikasi akun TikTok…');
      const result = await request('finish',{...pending,code:params.get('code')});
      if (!result.verified) throw Error();
      const name=String(result.name || 'Penguji');
      if(result.player)return showLive(result.player,name);
      $('dashboard').onclick=()=>openDemo(name);
      $('dashboard').hidden=false;
      return show('Login TikTok berhasil','Nama tampilan: '+result.name+'. Pengujian selesai. Tidak ada profil liga yang diubah.',true);
    }
    if(params.get('mode')==='map'){
      document.querySelector('article').hidden=true;
      $('hub').hidden=false;
      $('hub').innerHTML='<a href="?mode=player">← Login untuk melihat rumah saya</a><div id="city"></div>';
      return openCity($('city'),null);
    }
    if(location.hash==='#demo')return openDemo(null);
    if (!(await request('status')).ready)
      return show('Menunggu konfigurasi Sandbox','Backend terhubung. Pengelola perlu melengkapi konfigurasi TikTok di Supabase.',true);
    show('Siap diuji','Masuk melalui halaman resmi TikTok. Jangan bagikan kode atau alamat halaman setelah login.');
    $('start').hidden=false;
    $('age').checked=false;
    $('age').onchange=()=>{$('login').disabled=!$('age').checked;};
    $('login').onclick=async()=>{
      if (!$('age').checked) return;
      show('Membuka TikTok…');
      try {
        const verifier=Array.from(crypto.getRandomValues(new Uint8Array(32)),n=>n.toString(16).padStart(2,'0')).join('');
        const {url,state}=await request('start',{verifier,mode});
        if(new URL(url).origin!=='https://www.tiktok.com'||!state)throw Error();
        sessionStorage.setItem(key,JSON.stringify({verifier,state,mode}));
        // Keep the consent step visible on repeat Sandbox player logins.
        const auth = new URL(url);
        if (mode === 'player') auth.searchParams.set('disable_auto_auth', '1');
        location.assign(auth.href);
      } catch (e) {fail(e.reason);}
    };
  } catch (e) {fail(e.reason);}
})();
