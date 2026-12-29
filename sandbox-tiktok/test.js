(async () => {
  const endpoint = 'https://khwnixgiutffchuuzrsg.supabase.co/functions/v1/tarkam-tiktok-sandbox';
  const $ = id => document.getElementById(id);
  const key = 'tarkam:sandbox:pending';
  const callback = location.pathname.startsWith('/api/player/callback');
  const params = new URLSearchParams(location.search);
  if (callback) history.replaceState(null, '', location.pathname);
  function show(status,info='',again=false) {
    $('status').textContent = status;
    $('info').textContent = info;
    $('again').hidden = !again;
    $('start').hidden = true;
  }
  const fail = () => show('Uji login belum berhasil','Periksa akun penguji, izin profil dasar, dan konfigurasi Sandbox. Mulai lagi dari halaman uji.',true);
  async function request(action, data={}) {
    const res = await fetch(endpoint, {method:'POST',headers:{'Content-Type':'application/json'},
      credentials:'omit',cache:'no-store',redirect:'error',signal:AbortSignal.timeout(23000),
      body: JSON.stringify({action,...data})});
    if (!res.ok) throw Error();
    return res.json();
  }
  window.addEventListener('pagehide',()=>show('Hasil uji ditutup','',true));
  try {
    if (window.top !== self) throw Error();
    if (callback) {
      const pending = JSON.parse(sessionStorage.getItem(key) || 'null');
      sessionStorage.removeItem(key);
      if (!pending || params.getAll('state').length!==1 || pending.state!==params.get('state'))
        return show('Tidak ada sesi uji yang cocok','Mulai login dari halaman Sandbox di tab ini.',true);
      if (params.has('error')) return show('Login dibatalkan atau izin tidak diberikan.','',true);
      if (params.getAll('code').length!==1 || !params.get('code')) throw Error();
      show('Memverifikasi akun TikTok…');
      const result = await request('finish',{...pending,code:params.get('code')});
      if (!result.verified) throw Error();
      return show('Login TikTok berhasil','Nama tampilan: '+result.name+'. Pengujian selesai. Tidak ada profil liga yang diubah.',true);
    }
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
        const {url,state}=await request('start',{verifier});
        if(new URL(url).origin!=='https://www.tiktok.com'||!state)throw Error();
        sessionStorage.setItem(key,JSON.stringify({verifier,state}));
        location.assign(url);
      } catch {fail();}
    };
  } catch {fail();}
})();
