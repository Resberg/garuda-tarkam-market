// Sandbox only. The authenticated display name is never used to look up a player.
function renderDemo(root, displayName) {
  const colors={primary:'#1C2552',secondary:'#121839',accent:'#E8B64A',pattern:'sash'};
  const avatar=renderPlayerSVG({name:'Pemain contoh',pos:'ST',number:9,
    look:{skin:'#D69561',hair:'curly',hairColor:'#252136',accessory:'headband'}},colors,{size:186});
  const crest=renderClubCrestSVG({shortName:'GAR',emoji:'🦅',colors},40);
  const boots=[
    ['Surya Emas','Tendangan voli','Legendaris','#ffce53'],
    ['Badai Laut','Gerak tipu','Epik','#6ad6ff'],
    ['Bara Senja','Akselerasi','Langka','#ff826d']
  ];
  const bootIcon=color=>`<svg aria-hidden="true" viewBox="0 0 122 72" width="92">
    <path d="M11 52l5 12h8l1-8h8l2 7h7l2-7 32 2 3 7h8l2-7 10-1 2 6h7l3-12" fill="#abbcd4"/>
    <path d="M12 15Q1 39 10 53L103 56Q123 54 112 41L86 34 51 10 40 20Q22 24 12 15" fill="${color}" stroke="#090f26" stroke-width="3"/>
    <path d="M10 43l33-12-6 9 48-3-34 11H10M52 24l7-7m1 12 7-7m1 12 7-7" stroke="#141b36" stroke-width="4" fill="#141b36"/>
    <path d="M9 51Q92 57 114 51" fill="none" stroke="white" stroke-width="4"/></svg>`;
  const stats=(rows)=>`<dl>${rows.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
  const lines=(rows)=>rows.map(([k,v])=>`<div class="line"><span>${k}</span><b>${v}</b></div>`).join('');
  const bank=[['Gaji pertandingan','+500 NB'],['Patungan rumah','−150 NB'],['Bonus gol','+100 NB']];
  const form=[['Menang 3–1','2 gol'],['Seri 1–1','1 assist'],['Menang 2–0','1 gol']];
  const currency=v=>v.toLocaleString('id-ID')+' NB';
  let balance=2450, equipped=0, bid=0;
  root.innerHTML=`
    <div class="demo-head"><div><h1>Dashboard pemain</h1><div id="identity" dir="auto"></div></div>
    <a href="/sandbox-tiktok/">${displayName?'Tutup sesi uji':'Ke uji login'} ↗</a></div>
    <p class="notice">Data contoh · Profil liga belum ditautkan. Semua perubahan hilang saat halaman dimuat ulang.</p>
    <div class="hero">
      <div class="portrait"><span>09</span>${avatar}</div>
      <div class="bio"><div class="eyebrow">SEASON 2 &nbsp; / &nbsp; TIM KOTA</div><h2>Raka Pratama</h2>
      <div class="club">${crest}<div>Garuda Eleven FC<em>#9 · Penyerang tengah</em></div></div>
      <div class="power">Stamina <b>78 / 96</b></div><progress aria-label="Stamina" value="78" max="96"></progress></div>
      <div class="ratings"><div class="rating">88<em>OVR</em></div><div class="money"><em>Saldo Bank NB</em><strong id="balance"></strong></div></div>
    </div>
    <nav aria-label="Dashboard pemain"></nav><div id="content"></div>
    <div role="status" id="feedback"></div>`;
  const $=id=>root.querySelector('#'+id);
  $('identity').textContent=displayName?'Akun TikTok terverifikasi · '+displayName:'Pratinjau tanpa login';
  const card=(title,body)=>`<section><h2>${title}</h2>${body}</section>`;
  const house=`<svg aria-hidden="true" viewBox="0 0 200 120" width="160">
    <ellipse cx="100" cy="105" rx="92" ry="10" fill="#0b1020"/>
    <path fill="#e1b98a" d="M29 45h131v58H29z"/><path fill="#fbe1b1" d="M52 28h76v75H52z"/>
    <path fill="#e17146" d="M15 51l18-28h117l24 28z"/><path fill="#ad4635" d="M37 44L88 6l55 38z"/>
    <path fill="#ffce68" d="M69 43h37v15H69zM35 68h24v22H35zM120 68h31v22h-31z"/>
    <path fill="#334565" d="M73 67h31v36H73z"/><path fill="#58cca6" d="M151 90l20-56 20 56z"/><path stroke="#aa7752" stroke-width="7" d="M171 90v14"/></svg>`;
  const tabs={
    'Ringkasan':()=>card('Statistik musim ini',stats([['Main',12],['Gol',9],['Assist',4],['MOTM',3],['Tekel',11],['Operan / laga',24]]))+
      card('Tiga laga terakhir',lines(form))+
      card('Prestasi',`<div class="prize"><span aria-hidden="true">🏆 🏆</span><b>2 Ballon d’Or</b></div>`+lines([['Pemain terbaik laga','3 kali']]))+
      card('Perlengkapan',`<div class="item">${bootIcon(boots[equipped][3])}<b>${boots[equipped][0]}<em>${boots[equipped][1]}</em></b></div><button data-go="Sepatu">Lihat koleksi →</button>`),
    'Statistik':()=>card('Atribut pemain', [['Kecepatan',92],['Tembakan',91],['Umpan',81],['Dribel',89],['Bertahan',52],['Fisik',84]].map(([k,v])=>`<div class="power">${k}<b>${v}</b></div><progress aria-label="${k}" value="${v}" max="100"></progress>`).join(''))+
      card('Liga 11 vs 11',stats([['Main',12],['Gol',9],['Assist',4],['Tekel',11],['Penyelamatan',0],['MOTM',3]])+lines([['Operan per laga',24],['Kartu kuning',1],['Kartu merah',0]]))+
      card('Aktivitas LIVE',lines([['Waktu menonton','8 jam 42 menit'],['Komentar',124],['Like','3.240'],['Gift','120 koin']]))+
      card('Klub Season 2',lines([['Klub','Garuda Eleven FC'],['Formasi','4-2-3-1'],['Posisi','ST · #9'],['Stadion','Sayap Garuda Emas']])),
    'Bank NB':()=>card('Rekening simulasi',`<h3>${currency(balance)}</h3>`+lines([['Ditahan untuk bid',currency(bid)],['Bisa digunakan',currency(balance-bid)]]))+
      card('Riwayat transaksi',lines(bank)),
    'Rumah':()=>card('Rumah 24 · Nusa Bintang',`<div class="item">${house}<b>Level 4 / 10<em>6 penghuni</em></b></div>`+lines([['Manfaat','Pemulihan stamina lebih cepat']]))+
      card('Patungan level 5',`<h3>${currency(fund)} / 1.000 NB</h3><progress aria-label="Dana patungan" value="${fund}" max="1000"></progress><button data-fund ${fund>=1000?'disabled':''}>${fund>=1000?'Target tercapai':'Simulasi patungan 100 NB'}</button>`),
    'Sepatu':()=>boots.map(([name,skill,grade,color],i)=>card(name,`<div class="item">${bootIcon(color)}<b>${grade}<em>${skill}</em></b></div><button data-equip="${i}" ${i===equipped?'disabled':''}>${i===equipped?'Sedang dipakai':'Pakai sepatu'}</button>`)).join(''),
    'Market':()=>card('Lelang simulasi',`<div class="item">${bootIcon('#b899ff')}<b>Petir Ungu<em>Legendaris · Tendangan kilat</em></b></div>`+lines([['Bid tertinggi',currency(bid||300)],['Saldo tersedia',currency(balance-bid)]])+`
      <form><label for="amount">Bid baru (NB)</label><input id="amount" type="number" required min="${(bid||300)+1}" step="1" value="${(bid||300)+50}"><button>Kirim bid simulasi</button></form>`)+
      card('Status penawaran',`<h3>${bid?'Kamu memimpin':'Belum ikut lelang'}</h3><p>Bid menahan saldo sementara. Bid baru menggantikan bid sebelumnya. Tidak ada transaksi LIVE.</p>${bid?'<button data-cancel>Batalkan bid</button>':''}`)
  };
  let fund=600, current='Ringkasan';
  const nav=root.querySelector('nav');
  nav.innerHTML=Object.keys(tabs).map(k=>`<button data-go="${k}">${k}</button>`).join('');
  function paint(message=''){
    $('balance').textContent=currency(balance);
    for(const b of nav.children)b.setAttribute('aria-pressed',String(b.dataset.go===current));
    $('content').innerHTML=tabs[current]();
    $('feedback').textContent=message;
    $('feedback').className='';
  }
  function error(){
    $('feedback').className='error';
    $('feedback').textContent='Saldo NB tidak cukup. Coba nominal yang lebih kecil atau batalkan bid sebelumnya.';
  }
  root.onclick=e=>{
    const btn=e.target.closest('button');
    if(!btn || btn.disabled)return;
    const d=btn.dataset;
    if(d.go){current=d.go;paint();nav.querySelector('[aria-pressed=true]').focus();}
    if('equip' in d){equipped=Number(d.equip);paint(boots[equipped][0]+' dipakai dalam simulasi.');}
    if('fund' in d && fund<1000){
      if(balance-bid<100)return error();
      balance-=100;fund+=100;bank.unshift(['Patungan rumah','−100 NB']);paint('Patungan tercatat di Bank NB simulasi.');
    }
    if('cancel' in d){bid=0;paint('Saldo yang ditahan sudah kembali.');}
  };
  root.onsubmit=e=>{
    e.preventDefault();
    const amount=$('amount').valueAsNumber;
    if(!Number.isSafeInteger(amount)||amount<=(bid||300)||amount>balance)return error();
    bid=amount;paint('Bid simulasi '+currency(bid)+' tercatat.');
  };
  paint();
}
