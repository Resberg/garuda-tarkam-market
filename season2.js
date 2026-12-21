// Season 2 uses its own queue. Season 1 and its GitHub owner token stay separate.
(() => {
  const api = 'https://khwnixgiutffchuuzrsg.supabase.co/rest/v1/';
  const apikey = 'sb_publishable_1wCxI4Rq0GcFoXqKNka6zA_VWieiA69';
  const dashboard = 'https://supabase.com/dashboard/project/khwnixgiutffchuuzrsg/editor';
  const $ = id => document.getElementById(id);
  const dialog = $('teamBuilder');
  const form = $('playerEditor');
  const fields = form.elements;
  const draftKey = 'tarkam-s2-draft-v1';
  const options = list => list.map(v => `<option>${v}</option>`).join('');
  const positions = [...new Set(Object.values(FORMATION_SLOTS).flat())];
  $('teamFormation').innerHTML = options(Object.keys(FORMATION_SLOTS));
  fields.pos.innerHTML = options(positions);
  let draft = {};
  try { draft = JSON.parse(localStorage.getItem(draftKey)) || {}; } catch {}
  $('teamName').value = draft.name || '';
  $('teamFormation').value = Object.hasOwn(FORMATION_SLOTS, draft.formation) ? draft.formation : '4-3-3';
  const formation = () => $('teamFormation').value;
  const slots = () => FORMATION_SLOTS[formation()];
  const name = () => $('teamName').value.trim().replace(/\s+/g, ' ');
  let players = Array.isArray(draft.players) ? draft.players.slice(0,99) : [];
  while (players.length < 11) players.push(null);
  let selected = 0, dirty = false, busy = false, submitted = '';
  const firstOpen = () => players.indexOf(null) >= 0 ? players.indexOf(null) : Math.min(players.length,98);
  const sum = list => list.reduce((s,p) => s + Number(p.ovr),0);
  const average = list => list.length ? (sum(list)/list.length).toLocaleString('id-ID',{maximumFractionDigits:2}) : '–';

  async function request(path, { method='GET', data, code }={}) {
    const headers = {apikey};
    if (code) headers['x-s2-admin'] = code;
    if (data) headers['Content-Type'] = 'application/json';
    if (method === 'PATCH') headers.Prefer = 'return=representation';
    let res;
    try {
      res = await fetch(api+path,{method, headers, cache:'no-store', body:JSON.stringify(data), signal:AbortSignal.timeout(15000)});
    } catch {
      throw Error('Koneksi terputus. Periksa internet lalu coba lagi.');
    }
    if (res.status === 409) throw Error('Nama tim sudah terdaftar atau sedang ditinjau. Pilih nama lain.');
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw Error(err.code === 'P0001' ? err.message : 'Gagal mengakses pendaftaran. Coba lagi nanti.');
    }
    return method === 'POST' ? null : res.json();
  }

  function sheet(team, actions='') {
    const rows = team.players.map((p,i) => !p ? '' : `<li>
      <b>#${escapeHtml(p.number)} · ${escapeHtml(p.pos)}</b>
      <span>${escapeHtml(p.name)}${i>=11?' (cadangan)':''}<small>@${escapeHtml(p.tiktok)} · ${escapeHtml(p.style)}</small></span>
      <strong>${escapeHtml(p.ovr)}</strong></li>`).join('');
    return `<details class="team-sheet"><summary>${escapeHtml(team.name || 'Skuad saya')} · ${escapeHtml(team.formation)} · ${team.players.filter(Boolean).length} pemain <b>OVR ${average(team.players.filter(Boolean))}</b></summary>
      <ul>${rows}</ul>${actions}</details>`;
  }

  function persist() {
    submitted = '';
    try {
      localStorage.setItem(draftKey,JSON.stringify({name:$('teamName').value,formation:formation(),players}));
    } catch { $('draftNote').textContent = 'Penyimpanan draf tidak tersedia. Biarkan halaman ini terbuka.'; }
  }

  function totals() {
    const roster = players.filter(Boolean);
    const preview = players.slice();
    if (dirty && fields.ovr.value && fields.ovr.validity.valid) preview[selected] = {ovr:Number(fields.ovr.value)};
    const list = preview.filter(Boolean);
    const excess = sum(list)-88*list.length;
    $('playerCount').textContent = players.slice(0,11).filter(Boolean).length+'/11 inti · '+(players.length-11)+' cadangan';
    $('teamAverage').textContent = average(list);
    $('teamAverage').classList.toggle('over',excess>0);
    $('ovrWarning').textContent = excess>0 ? `Rata-rata melebihi 88. Kurangi total ${excess} poin OVR untuk skuad ini.` : '';
    const remaining = players.slice(0,11).filter(p=>!p).length;
    const reason = busy ? 'Mengirim pengajuan…' : submitted || (!name() ? 'Isi nama tim.' : dirty ? 'Simpan pemain yang sedang diedit.' :
      remaining ? `Lengkapi ${remaining} pemain inti lagi.` : sum(roster)>88*roster.length ? 'Turunkan rata-rata OVR ke 88 atau kurang.' : '');
    $('submissionStatus').textContent = reason || 'Admin meninjau tim sebelum tampil. Pastikan semua pemain setuju nama dan @TikTok mereka ditampilkan.';
    $('submissionStatus').classList.remove('error');
    $('submitTeam').disabled = !!reason;
  }

  function draw() {
    $('teamPitch').innerHTML = slots().map((pos,i)=>{
      const {x,y} = FORMATIONS[formation()][i];
      const p = players[i];
      const label = p ? p.name+' · '+pos+' · OVR '+p.ovr : 'Tambah '+pos;
      return `<button type="button" class="squad-slot ${p?'filled':''}" data-slot="${i}" style="left:${x}%;top:${y}%" aria-pressed="${selected===i}" aria-label="${escapeHtml(label)}" title="${escapeHtml(label)}">
        <strong>${p?escapeHtml(p.number):'+'}</strong><span>${pos}${p?' '+escapeHtml(p.ovr):''}</span></button>`;
    }).join('');
    $('bench').innerHTML = players.slice(11).map((p,i)=>`<button type="button" data-slot="${i+11}" aria-pressed="${selected===i+11}">#${escapeHtml(p.number)} ${escapeHtml(p.pos)}</button>`).join('') +
      (players.length < 99 ? `<button type="button" data-slot="${players.length}" aria-pressed="${selected===players.length}">＋ Cadangan</button>` : '');
    updateReview();
    totals();
  }

  function updateReview() {
    const list = players.filter(Boolean);
    $('teamReview').innerHTML = list.length ? sheet({name:name(),formation:formation(),players}) : '';
  }

  function select(i) {
    selected = i;
    const p = players[i];
    dirty = false;
    form.reset();
    fields.pos.value = slots()[i] || 'GK';
    $('playerError').textContent = '';
    $('slotTitle').textContent = i<11 ? `Pemain inti · ${slots()[i]}` : 'Pemain cadangan';
    $('benchPosition').hidden = i<11;
    $('savePlayer').textContent = p ? 'Simpan perubahan' : 'Tambah pemain';
    $('removePlayer').hidden = !p;
    if (p) {
      fields.player.value = p.name;
      fields.tiktok.value = '@'+p.tiktok;
      fields.number.value = p.number;
      fields.ovr.value = p.ovr;
      fields.style.value = p.style;
      fields.pos.value = p.pos;
    }
    draw();
  }
  const canLeave = () => !dirty || confirm('Buang perubahan pemain yang belum disimpan?');
  dialog.addEventListener('click',e=>{
    const target = e.target.closest('[data-slot]');
    if (!target || busy || !canLeave()) return;
    select(Number(target.dataset.slot));
    form.scrollIntoView({block:'nearest'});
    fields.player.focus({preventScroll:true});
  });
  $('teamName').oninput = () => { persist(); totals(); };
  $('teamName').onchange = updateReview;
  let previous = formation();
  $('teamFormation').onchange = () => {
    if (!canLeave() || (players.slice(0,11).some((p,i)=>p && p.pos!==slots()[i]) && !confirm('Ganti formasi dan sesuaikan posisi pemain inti dengan slot baru?'))) {
      $('teamFormation').value = previous;
      return;
    }
    previous = formation();
    players.slice(0,11).forEach((p,i)=>{ if(p) p.pos=slots()[i]; });
    persist();
    select(selected);
  };
  form.oninput = () => {
    dirty = true;
    submitted = '';
    $('playerError').textContent = '';
    totals();
  };
  form.onsubmit = e=>{
    e.preventDefault();
    const p = {
      name:fields.player.value.trim(), tiktok:fields.tiktok.value.trim().replace(/^@/,''),
      ovr:Number(fields.ovr.value), number:Number(fields.number.value),
      pos:slots()[selected] || fields.pos.value, style:fields.style.value.trim()
    };
    const others = players.filter((v,i)=>v && i!==selected);
    const error = !p.name || !p.style ? 'Isi nama dan cara main.' :
      !/^[A-Za-z0-9_.]{1,24}$/.test(p.tiktok) || p.tiktok.endsWith('.') ? 'Masukkan username TikTok, misalnya @raka.fc.' :
      others.some(v=>v.number===p.number) ? 'Nomor punggung sudah dipakai.' :
      others.some(v=>v.tiktok.toLowerCase()===p.tiktok.toLowerCase()) ? 'Akun TikTok sudah masuk skuad.' : '';
    if (error) { $('playerError').textContent=error; return; }
    players[selected]=p;
    persist();
    select(firstOpen());
    if (selected<11) fields.player.focus();
  };
  $('removePlayer').onclick = () => {
    if (selected<11) players[selected]=null;
    else players.splice(selected,1);
    persist();
    select(firstOpen());
  };
  $('buildTeam').onclick = () => { dialog.showModal(); totals(); };
  $('closeBuilder').onclick = () => dialog.close();
  $('submitTeam').onclick = async () => {
    if (busy || $('submitTeam').disabled) return;
    busy = true;
    dialog.querySelector('.squad-scroll').inert = true;
    totals();
    let error = '';
    try {
      const team = {name:name(),formation:formation(),players};
      await request('season2_teams',{method:'POST',data:team});
      submitted = team.name+' sudah diajukan. Menunggu keputusan admin.';
      players = Array(11).fill(null);
      $('teamName').value = '';
      try { localStorage.removeItem(draftKey); } catch {}
      select(0);
      dialog.querySelector('.squad-scroll').scrollTop=0;
    } catch (err) { error=err.message; }
    finally {
      busy = false;
      dialog.querySelector('.squad-scroll').inert = false;
      totals();
      if (error) {
        $('submissionStatus').textContent=error;
        $('submissionStatus').classList.add('error');
      }
    }
  };
  select(firstOpen());

  let publicVersion = 0;
  async function showTeams() {
    const version = ++publicVersion;
    const target = $('approvedTeams');
    try {
      const teams = await request('season2_teams?status=eq.approved&select=name,formation,players&order=created_at.asc');
      if (version!==publicVersion) return;
      target.hidden = !teams.length;
      target.innerHTML = '<h3>Tim yang lolos seleksi</h3>'+teams.map(t=>sheet(t)).join('');
    } catch {
      if (version!==publicVersion) return;
      target.hidden = false;
      target.innerHTML = '<p>Daftar tim yang lolos belum bisa dimuat. <button type="button" class="s2-back-btn">Coba lagi</button></p>';
      target.querySelector('button').onclick = showTeams;
    }
  }
  // This code is kept in memory only. The GitHub token never goes to Supabase.
  let adminCode = '', filter = 'pending', offset = 0;
  const limit = 20;
  const statusLabel = {pending:'Menunggu',approved:'Diterima',rejected:'Ditolak'};
  async function review(root) {
    root.innerHTML = '<section class="squad-admin"><p role="status">Memuat pengajuan…</p></section>';
    const box = root.firstElementChild;
    if (!adminCode) {
      box.innerHTML = `<form>
        <label>Kode admin Season 2<input type="password" required autocomplete="off" placeholder="Kode dari Supabase"></label>
        <p>Buka <a href="${dashboard}" target="_blank" rel="noopener">Table Editor Supabase</a>, pilih season2_access, lalu salin admin_code. Simpan kode ini untuk admin saja.</p>
        <div class="squad-row"><button type="submit" class="squad-primary">Buka antrean</button></div>
        <p role="alert"></p></form>`;
      const input = box.querySelector('input');
      box.querySelector('form').onsubmit = async e=>{
        e.preventDefault();
        const code = input.value.trim();
        const go = box.querySelector('button');
        go.disabled = true;
        try {
          if (!code || !(await request('season2_access?select=singleton',{code})).length) throw Error('Kode tidak cocok.');
          if (!box.isConnected) return;
          adminCode = code;
          review(root);
        } catch(err) { box.querySelector('[role=alert]').textContent=err.message; go.disabled=false; }
      };
      return;
    }
    box.innerHTML = `<div class="squad-row">${Object.entries(statusLabel).map(([value,label])=>
      `<button type="button" class="${filter===value?'squad-primary':''}" data-filter="${value}">${label}</button>`).join('')}
      <button type="button" id="s2Refresh">Muat ulang</button><button type="button" id="s2Lock">Kunci</button></div>
      <p role="status">Memuat pengajuan…</p><div class="squad-list"></div>`;
    const message = box.querySelector('[role=status]');
    box.querySelectorAll('[data-filter]').forEach(btn=>btn.onclick=()=>{
      filter=btn.dataset.filter; offset=0; review(root);
    });
    $('s2Refresh').onclick=()=>review(root);
    $('s2Lock').onclick=()=>{ adminCode=''; review(root); };
    try {
      const rows=await request(`season2_teams?status=eq.${filter}&order=created_at.asc,id.asc&offset=${offset}&limit=${limit+1}`,{code:adminCode});
      if (!box.isConnected) return;
      if (!rows.length && offset) { offset-=limit; review(root); return; }
      message.textContent=rows.length ? 'Buka nama tim untuk memeriksa skuad dan mengambil keputusan.' : 'Belum ada tim di daftar ini.';
      box.querySelector('.squad-list').innerHTML=rows.slice(0,limit).map((team,i)=>sheet(team,
        `<div class="squad-row"><p>${new Date(team.created_at).toLocaleString('id-ID')}</p>
         ${filter==='pending' ? `<button class="squad-primary" data-index="${i}" data-to="approved">Terima tim</button>
          <button data-index="${i}" data-to="rejected">Tolak</button>` :
          `<button data-index="${i}" data-to="pending">Tinjau ulang</button>`}</div>`)).join('')+
        `<div class="squad-row">${offset?'<button data-page="-1">Sebelumnya</button>':''}${rows.length>limit?'<button data-page="1">Berikutnya</button>':''}</div>`;
      box.querySelectorAll('[data-page]').forEach(b=>b.onclick=()=>{offset+=limit*Number(b.dataset.page);review(root);});
      box.querySelectorAll('[data-to]').forEach(b=>b.onclick=async()=>{
        const team=rows[b.dataset.index];
        if (!confirm(b.textContent+' · '+team.name+'?')) return;
        box.inert=true;
        try {
          const updated=await request(`season2_teams?id=eq.${team.id}&status=eq.${team.status}&select=id`,
            {method:'PATCH',code:adminCode,data:{status:b.dataset.to}});
          if (updated.length!==1) throw Error('Status sudah berubah atau akses berakhir. Muat ulang antrean.');
          showTeams();
          if (box.isConnected) review(root);
        } catch(err) { box.inert=false; message.textContent=err.message; message.scrollIntoView({block:'nearest'}); }
      });
    } catch(err) { message.textContent=err.message; }
  }
  window.season2 = { review, showTeams, lock(){ adminCode=''; offset=0; filter='pending'; } };
})();
