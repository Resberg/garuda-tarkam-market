// Season 2 uses its own queue. Season 1 and its GitHub owner token stay separate.
(() => {
  const api = 'https://khwnixgiutffchuuzrsg.supabase.co/rest/v1/';
  const apikey = 'sb_publishable_1wCxI4Rq0GcFoXqKNka6zA_VWieiA69';
  const dashboard = 'https://supabase.com/dashboard/project/khwnixgiutffchuuzrsg/editor';
  const $ = id => document.getElementById(id);
  const dialog = $('teamBuilder');
  const form = $('playerEditor');
  const draftKey = 'tarkam-s2-draft-v1';
  const options = list => list.map(v => `<option>${v}</option>`).join('');
  // Keep Season 1's formation picker unchanged.
  const seasonSlots = {
    ...FORMATION_SLOTS,
    '4-2-4': ['GK','RB','CB','CB','LB','CM','CM','LW','ST','ST','RW']
  };
  const seasonPitch = {
    ...FORMATIONS,
    '4-2-4': [
      {x:50,y:89},
      {x:85,y:66},{x:62,y:69},{x:38,y:69},{x:15,y:66},
      {x:65,y:45},{x:35,y:45},
      {x:15,y:22},{x:38,y:15},{x:62,y:15},{x:85,y:22}
    ]
  };
  $('teamFormation').innerHTML = options(Object.keys(seasonSlots));
  let draft = {};
  try { draft = JSON.parse(localStorage.getItem(draftKey)) || {}; } catch {}
  $('teamName').value = draft.name || '';
  $('teamFormation').value = Object.hasOwn(seasonSlots, draft.formation) ? draft.formation : '4-3-3';
  const formation = () => $('teamFormation').value;
  const slots = () => seasonSlots[formation()];
  const name = () => $('teamName').value.trim().replace(/\s+/g, ' ');
  let players = Array.isArray(draft.players) ? draft.players.slice(0,99) : [];
  while (players.length < 11) players.push(null);
  let selected = 0, dirty = false, busy = false, submitted = '';
  const firstOpen = () => players.indexOf(null) >= 0 ? players.indexOf(null) : Math.min(players.length,98);
  const sum = list => list.reduce((s,p) => s + Number(p.ovr),0);
  const average = list => list.length ? (sum(list)/list.length).toLocaleString('id-ID',{maximumFractionDigits:2}) : '–';

  async function request(path, { method='GET', data, code, signal }={}) {
    const headers = {apikey};
    if (code) headers['x-s2-admin'] = code;
    if (data) headers['Content-Type'] = 'application/json';
    if (method === 'PATCH') headers.Prefer = 'return=representation';
    let res;
    try {
      res = await fetch(api+path,{method, headers, cache:'no-store', body:JSON.stringify(data), signal:signal ? AbortSignal.any([signal,AbortSignal.timeout(10000)]) : AbortSignal.timeout(15000)});
    } catch {
      throw Error('Koneksi terputus. Periksa internet lalu coba lagi.');
    }
    if (res.status === 409) throw Error('Nama tim sudah terdaftar atau sedang ditinjau. Pilih nama lain.');
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw Error(err.code === 'P0001' ? err.message : 'Gagal mengakses pendaftaran. Coba lagi nanti.');
    }
    return method === 'POST' && !path.startsWith('rpc/') ? null : res.json();
  }

  const takenMessage = p => '@'+p.tiktok+' sudah masuk tim '+p.team+'. Pilih pemain lain.';
  function sheet(team, actions='') {
    const rows = team.players.map((p,i) => !p ? '' : `<li>
      <b>#${escapeHtml(p.number)} · ${escapeHtml(p.pos)}</b>
      <span>${escapeHtml(p.name)}${i>=11?' (cadangan)':''}<small>@${escapeHtml(p.tiktok)} · ${p.role?escapeHtml(liveRole(p.role))+' (LIVE) · ':''}${escapeHtml(p.style)}</small>${p.team ? `<small class="taken-player">Sudah masuk ${escapeHtml(p.team)}</small>` : ''}</span>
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
    if (dirty && candidate) preview[selected] = candidate;
    const list = preview.filter(Boolean);
    const excess = sum(list)-88*list.length;
    $('playerCount').textContent = players.slice(0,11).filter(Boolean).length+'/11 inti · '+(players.length-11)+' cadangan';
    $('teamAverage').textContent = average(list);
    $('teamAverage').classList.toggle('over',excess>0);
    $('ovrWarning').textContent = excess>0 ? `Rata-rata melebihi 88. Ganti pemain agar total OVR turun ${excess} poin.` : '';
    const remaining = players.slice(0,11).filter(p=>!p).length;
    const taken = roster.find(p=>p.team);
    const duplicate = roster.find((p,i)=>roster.slice(0,i).some(v=>Number(v.number)===Number(p.number) || v.tiktok===p.tiktok));
    const reason = busy ? 'Mengirim pengajuan…' : submitted || (!name() ? 'Isi nama tim.' : dirty ? 'Pilih pemain LIVE, lalu tekan Tambah atau Ganti.' :
      taken ? takenMessage(taken) : duplicate ? 'Pemain atau nomor ganda. Periksa #'+duplicate.number+'.' : remaining ? `Lengkapi ${remaining} pemain inti lagi.` : sum(roster)>88*roster.length ? 'Turunkan rata-rata OVR ke 88 atau kurang.' : '');
    $('submissionStatus').textContent = reason || 'Admin meninjau tim sebelum tampil. Pastikan semua pemain setuju nama dan @TikTok mereka ditampilkan.';
    $('submissionStatus').classList.toggle('error',!!taken && !busy && !dirty);
    $('submitTeam').disabled = !!reason;
  }

  function draw() {
    $('teamPitch').innerHTML = slots().map((pos,i)=>{
      const {x,y} = seasonPitch[formation()][i];
      const p = players[i];
      const label = p?.team ? takenMessage(p) : p ? p.name+' · '+pos+' · OVR '+p.ovr : 'Tambah '+pos;
      return `<button type="button" class="squad-slot ${p?'filled':''} ${p?.team?'taken':''}" data-slot="${i}" style="left:${x}%;top:${y}%" aria-pressed="${selected===i}" aria-label="${escapeHtml(label)}" title="${escapeHtml(label)}">
        <strong>${p?escapeHtml(p.number):'+'}</strong><span>${p?.team?'Ganti':pos}${p&&!p.team?' '+escapeHtml(p.ovr):''}</span></button>`;
    }).join('');
    $('bench').innerHTML = players.slice(11).map((p,i)=>`<button type="button" class="${p.team?'taken':''}" data-slot="${i+11}" aria-pressed="${selected===i+11}">#${escapeHtml(p.number)} ${escapeHtml(p.pos)}</button>`).join('') +
      (players.length < 99 ? `<button type="button" data-slot="${players.length}" aria-pressed="${selected===players.length}">＋ Cadangan</button>` : '');
    updateReview();
    totals();
  }

  function updateReview() {
    const list = players.filter(Boolean);
    $('teamReview').innerHTML = list.length ? sheet({name:name(),formation:formation(),players}) : '';
  }

  const handle = $('liveHandle');
  const suggestions = $('liveSuggestions');
  const hint = $('lookupHint');
  let candidate = null, results = [], active = -1, timer, pending;
  const normalize = s => String(s||'').trim().toLowerCase().replace(/^@/,'');
  const liveRole = role => role === 'BACK' ? 'Bek' : role;

  function hideResults() {
    results = [];
    active = -1;
    suggestions.hidden = true;
    suggestions.replaceChildren();
    handle.setAttribute('aria-expanded','false');
    handle.removeAttribute('aria-activedescendant');
  }
  function cancelSearch() {
    clearTimeout(timer);
    pending?.abort();
    hideResults();
  }
  function profile(p) {
    candidate = p;
    $('liveCard').hidden = !p;
    if (p) {
      $('liveName').textContent = p.name;
      $('liveUsername').textContent = '@'+p.tiktok;
      $('liveOvr').textContent = p.ovr;
      $('liveShirt').textContent = p.number;
      $('liveRole').textContent = liveRole(p.role)+' · LIVE';
      $('liveStyle').textContent = p.style;
    }
    const others = players.filter((v,i)=>v && i!==selected);
    const used = p && others.find(v=>Number(v.number)===Number(p.number));
    const problem = !p ? '' : p.team ? takenMessage(p) : others.some(v=>v.tiktok===p.tiktok) ? 'Pemain sudah ada di skuad.' :
      used ? 'Nomor '+p.number+' sudah dipakai @'+used.tiktok+'. Pilih pemain lain.' : '';
    $('playerError').textContent = problem;
    $('savePlayer').disabled = !p || !!problem || !dirty;
    $('cancelLookup').hidden = !dirty;
    totals();
  }
  function choose(p,complete=true) {
    hideResults();
    if (complete || normalize(handle.value)===p.tiktok) handle.value = '@'+p.tiktok;
    hint.textContent = 'Profil dari LIVE @garudafc.id';
    profile(p);
  }
  function search() {
    cancelSearch();
    submitted = '';
    dirty = !!players[selected] || !!handle.value.trim();
    profile(null);
    const prefix = normalize(handle.value);
    if (!prefix) { hint.textContent='Ketik minimal 2 karakter setelah @.'; return; }
    if (!/^[a-z0-9_.]{1,24}$/.test(prefix)) { hint.textContent='Masukkan username TikTok tanpa spasi.'; return; }
    if (prefix.length<2) { hint.textContent='Ketik satu karakter lagi.'; return; }
    hint.textContent = 'Mencari pemain LIVE…';
    const controller = pending = new AbortController();
    timer = setTimeout(async()=>{
      try {
        const rows = await request('rpc/s2_search_live',{method:'POST',data:{prefix},signal:controller.signal});
        if (controller.signal.aborted) return;
        if (!rows.length) { hint.textContent='Pemain tidak ditemukan. Cek ejaan atau daftar dulu di LIVE @garudafc.id.'; return; }
        if (rows.length===1) { choose(rows[0],false); return; }
        if (rows[0].tiktok===prefix) profile(rows[0]);
        results=rows;
        suggestions.innerHTML = results.map((p,i)=>`<div role="option" aria-selected="false" id="match-${i}" data-result="${i}">
          <b>@${escapeHtml(p.tiktok)}</b><small>${escapeHtml(p.name)} · #${escapeHtml(p.number)} · ${escapeHtml(liveRole(p.role))}${p.team?`<span class="taken-player">Sudah masuk ${escapeHtml(p.team)}</span>`:''}</small>
          <strong>${escapeHtml(p.ovr)} OVR</strong></div>`).join('');
        suggestions.hidden=false;
        suggestions.scrollTop=0;
        handle.setAttribute('aria-expanded','true');
        hint.textContent='Pilih pemain atau lanjutkan mengetik.';
      } catch(err) {
        if (!controller.signal.aborted) hint.textContent=err.message;
      }
    },220);
  }
  suggestions.onclick = e => {
    const item=e.target.closest('[data-result]');
    if (item) choose(results[item.dataset.result]);
  };
  handle.oninput=search;
  handle.onkeydown=e=>{
    if (!results.length) return;
    if (e.key==='Escape') { e.preventDefault(); hideResults(); return; }
    if (e.key==='Enter' && (active>=0 || candidate)) {
      e.preventDefault(); choose(results[active]||candidate); return;
    }
    if (!['ArrowDown','ArrowUp'].includes(e.key)) return;
    e.preventDefault();
    active = active===-1 ? (e.key==='ArrowDown'?0:results.length-1) :
      (active+(e.key==='ArrowDown'?1:-1)+results.length)%results.length;
    [...suggestions.children].forEach((el,i)=>el.setAttribute('aria-selected',String(i===active)));
    handle.setAttribute('aria-activedescendant','match-'+active);
    suggestions.children[active].scrollIntoView({block:'nearest'});
  };

  function select(i) {
    cancelSearch();
    selected=i;
    dirty=false;
    const p=players[i];
    handle.value = p ? '@'+p.tiktok : '';
    $('slotTitle').textContent = i<11 ? 'Pemain inti · '+slots()[i] : 'Pemain cadangan';
    $('savePlayer').textContent = p ? 'Ganti pemain' : 'Tambah pemain';
    $('removePlayer').hidden = !p;
    hint.textContent = p ? 'Profil dari LIVE @garudafc.id' : 'Ketik minimal 2 karakter setelah @.';
    profile(p);
    draw();
  }
  $('cancelLookup').onclick=()=>select(selected);
  const canLeave = () => !dirty || !candidate || confirm('Batal menambahkan pemain ini?');
  dialog.addEventListener('click',e=>{
    const target=e.target.closest('[data-slot]');
    if (!target || busy || !canLeave()) return;
    select(Number(target.dataset.slot));
    form.scrollIntoView({block:'nearest'});
    handle.focus({preventScroll:true});
    handle.select();
  });
  $('teamName').oninput = () => { persist(); totals(); };
  $('teamName').onchange = updateReview;
  let previous = formation();
  $('teamFormation').onchange = () => {
    if (!canLeave() || (players.slice(0,11).some((p,i)=>p && p.pos!==slots()[i]) && !confirm('Sesuaikan slot dengan formasi baru? Posisi asli di LIVE tetap sama.'))) {
      $('teamFormation').value = previous;
      return;
    }
    previous = formation();
    players.slice(0,11).forEach((p,i)=>{ if(p) p.pos=slots()[i]; });
    persist();
    select(selected);
  };
  form.onsubmit = e=>{
    e.preventDefault();
    if (!candidate || $('savePlayer').disabled || busy) return;
    players[selected]={...candidate,pos:slots()[selected]||candidate.role};
    persist();
    select(firstOpen());
    if (selected<11) handle.focus();
  };
  $('removePlayer').onclick = () => {
    if (selected<11) players[selected]=null;
    else players.splice(selected,1);
    persist();
    select(firstOpen());
  };
  async function refreshRoster() {
    const roster=players.filter(Boolean);
    if (!roster.length) return false;
    const rows=await request('rpc/s2_refresh_live',{method:'POST',data:{handles:roster.map(p=>normalize(p.tiktok))}});
    const byUser=new Map(rows.map(p=>[p.tiktok,p]));
    let changed=0, missing=0;
    const next=players.map((old,i)=>{
      if (!old) return null;
      const p=byUser.get(normalize(old.tiktok));
      if (!p) { missing++; return null; }
      if (Object.keys(p).some(k=>(old[k]??null)!==p[k])) changed++;
      return {...p,pos:slots()[i]||p.role};
    });
    if (!changed && !missing) return false;
    players=next.slice(0,11).concat(next.slice(11).filter(Boolean));
    persist();
    const blocked=players.findIndex(p=>p?.team);
    select(blocked<0?firstOpen():blocked);
    $('liveNotice').textContent=[changed && changed+' kartu diperbarui dari LIVE.',missing && missing+' pemain tidak lagi ditemukan. Pilih penggantinya.'].filter(Boolean).join(' ');
    return true;
  }
  $('buildTeam').onclick = async () => {
    dialog.showModal();
    totals();
    if (busy || dirty || !players.some(Boolean)) return;
    busy=true;
    dialog.querySelector('.squad-scroll').inert=true;
    $('submitTeam').disabled=true;
    $('submissionStatus').textContent='Memeriksa draf dengan data LIVE…';
    try { await refreshRoster(); }
    catch { $('liveNotice').textContent='Draf belum diperbarui. Koneksi akan dicek lagi saat dikirim.'; }
    finally {
      busy=false;
      dialog.querySelector('.squad-scroll').inert=false;
      totals();
    }
  };

  $('closeBuilder').onclick = () => dialog.close();
  $('submitTeam').onclick = async () => {
    if (busy || $('submitTeam').disabled) return;
    busy = true;
    dialog.querySelector('.squad-scroll').inert = true;
    totals();
    let error = '';
    try {
      if (await refreshRoster()) {
        const taken=players.find(p=>p?.team);
        throw Error(taken ? takenMessage(taken) : 'Data LIVE berubah. Periksa skuad, lalu ajukan lagi.');
      }
      const team = {name:name(),formation:formation(),players};
      await request('season2_teams',{method:'POST',data:team});
      submitted = team.name+' sudah diajukan. Menunggu keputusan admin.';
      $('liveNotice').textContent='';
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
      if (filter==='pending' && rows.length) {
        const approved=await request('season2_teams?status=eq.approved&select=name,players');
        if (!box.isConnected) return;
        const owners=new Map(approved.flatMap(t=>t.players.map(p=>[normalize(p.tiktok),t.name])));
        rows.forEach(t=>t.players.forEach(p=>{p.team=owners.get(normalize(p.tiktok));}));
      }
      message.textContent=rows.length ? 'Buka nama tim untuk memeriksa skuad dan mengambil keputusan.' : 'Belum ada tim di daftar ini.';
      box.querySelector('.squad-list').innerHTML=rows.slice(0,limit).map((team,i)=>sheet(team,
        `<div class="squad-row"><p>${new Date(team.created_at).toLocaleString('id-ID')}</p>
         ${filter==='pending' ? `<button class="squad-primary" data-index="${i}" data-to="approved" ${team.players.some(p=>p.team)?'disabled':''}>Terima tim</button>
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
