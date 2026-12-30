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

  async function request(path, { method='GET', data, code, editCode, signal, count=false }={}) {
    const headers = {apikey};
    if (count) headers.Prefer = 'count=exact';
    if (code) headers['x-s2-admin'] = code;
    if (editCode) headers['x-s2-edit'] = editCode;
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
    if (count) {
      const total = res.headers.get('Content-Range')?.split('/')[1];
      return { rows: await res.json(), total: total && total !== '*' ? Number(total) : null };
    }
    return method === 'POST' && !path.startsWith('rpc/') ? null : res.json();
  }

  const takenMessage = p => '@'+p.tiktok+' sudah masuk tim '+p.team+'. Pilih pemain lain.';
  function playerRows(list) {
    return list.map((p,i) => !p ? '' : `<li>
      <b>#${escapeHtml(p.number)} · ${escapeHtml(p.pos)}</b>
      <span>${escapeHtml(p.name)}${i>=11?' (cadangan)':''}<small>@${escapeHtml(p.tiktok)} · ${p.role?escapeHtml(liveRole(p.role))+' (LIVE) · ':''}${escapeHtml(p.style)}</small>${p.team ? `<small class="taken-player">Sudah diterima di ${escapeHtml(p.team)}. Cari pemain pengganti.</small>` : ''}</span>
      <strong>${escapeHtml(p.ovr)}</strong></li>`).join('');
  }
  function sheet(team, actions='', summary='') {
    return `<details class="team-sheet"><summary>${summary || `${escapeHtml(team.name || 'Skuad saya')} · ${escapeHtml(team.formation)} · ${team.players.filter(Boolean).length} pemain <b>OVR ${average(team.players.filter(Boolean))}</b>`}</summary>
      <ul>${playerRows(team.players)}</ul>${actions}</details>`;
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
    $('submissionStatus').textContent = reason || 'Nama dan @TikTok akan tampil saat tim diajukan. Pastikan semua pemain setuju.';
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
  const linkHint = 'Akun belum terhubung. Ketik !profil di LIVE @garudafc.id dari akun pemain.';
  const lookupTerm = value => {
    const text=value.trim().replace(/[\u200B-\u200D\uFEFF]/g,'');
    const link=/^(?:https?:\/\/)?(?:www\.|m\.)?tiktok\.com\/@([a-z0-9_.]+)/i.exec(text);
    return link?'@'+link[1]:text.replace(/^@+\s*/,'@').trim();
  };
  const lookupPlayers = (prefix,signal) => request('rpc/s2_lookup_players',{method:'POST',data:{prefix},signal});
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
    if (!p.tiktok) { profile(null); hint.textContent=linkHint; return; }
    if (complete || normalize(handle.value)===p.tiktok) handle.value = '@'+p.tiktok;
    hint.textContent = 'Profil dari LIVE @garudafc.id';
    profile(p);
  }
  function search() {
    cancelSearch();
    submitted = '';
    dirty = !!players[selected] || !!handle.value.trim();
    profile(null);
    const term = lookupTerm(handle.value);
    const prefix = normalize(term);
    if (!prefix) { hint.textContent='Ketik nama pemain atau @username TikTok.'; return; }
    hint.textContent = 'Mencari pemain LIVE…';
    const controller = pending = new AbortController();
    timer = setTimeout(async()=>{
      try {
        const rows = await lookupPlayers(term,controller.signal);
        if (controller.signal.aborted) return;
        if (!rows.length) { hint.textContent='Belum ditemukan. Coba nama tampilan, @username lengkap, atau ketik !profil di LIVE @garudafc.id.'; return; }
        if (rows.length===1 && rows[0].tiktok?.startsWith(prefix)) { choose(rows[0],false); return; }
        if (rows[0].tiktok===prefix) profile(rows[0]);
        results=rows;
        suggestions.innerHTML = results.map((p,i)=>`<div role="option" aria-selected="false" id="match-${i}" data-result="${i}">
          <b>${p.tiktok?'@'+escapeHtml(p.tiktok):'Akun belum terhubung'}</b><small>${escapeHtml(p.name)} · #${escapeHtml(p.number)} · ${escapeHtml(liveRole(p.role))}${p.team?`<span class="taken-player">Sudah masuk ${escapeHtml(p.team)}</span>`:''}</small>
          <strong>${escapeHtml(p.ovr)} OVR</strong></div>`).join('');
        suggestions.hidden=false;
        suggestions.scrollTop=0;
        handle.setAttribute('aria-expanded','true');
        hint.textContent=rows.every(p=>!p.tiktok)?linkHint:'Pilih pemain atau lanjutkan mengetik.';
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
    hint.textContent = p ? 'Profil dari LIVE @garudafc.id' : 'Ketik nama pemain atau @username TikTok.';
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

  $('closeBuilder').onclick = () => { if (!busy) dialog.close(); };
  dialog.oncancel=e=>{ if (busy) e.preventDefault(); };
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
      const editCode=crypto.randomUUID();
      await request('season2_teams',{method:'POST',data:team,editCode});
      dialog.close();
      showCode(team,editCode);
      boardFilter='all';
      boardSearch.value='';
      showTeams();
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

  const statusLabel = {pending:'Menunggu',approved:'Diterima',rejected:'Ditolak'};
  let publicVersion = 0, teams = [], boardFilter = 'all';
  const board = $('boardTeams');
  const boardSort = $('boardSort');
  let boardRows = [], ovrAscending = false;
  const boardMessage = $('boardMessage');
  const boardFilters = $('boardFilters');
  const boardSearch = $('boardSearch');

  // Keep edit codes out of URLs, public rosters and saved drafts.
  const editDialog=$('ownerDialog');
  const editBody=$('ownerBody');
  $('closeOwner').onclick=()=>editDialog.close();
  editDialog.addEventListener('keydown',e=>{if(e.key==='Escape') e.stopPropagation();});
  editDialog.onclose=()=>editBody.replaceChildren();
  function openOwner(title,markup) {
    $('ownerTitle').textContent=title;
    editBody.innerHTML=markup;
    if (!editDialog.open) editDialog.showModal();
    editDialog.scrollTop=0;
  }
  function showCode(team,code,issued=false) {
    openOwner('Kode edit pribadi',`<p><strong>${escapeHtml(team.name)}</strong> · Menunggu</p>
      <p>${issued?'Berikan kode ini lewat pesan pribadi hanya kepada pengaju yang sudah kamu verifikasi. Kode sebelumnya tidak berlaku lagi.':'Pengajuan berhasil. Simpan kode ini untuk mengatur skuad selama tim masih menunggu keputusan admin. Jangan bagikan kode ini.'}</p>
      <input aria-label="Kode edit pribadi" readonly type="password" autocomplete="off">
      <div class="squad-row"><button type="button" data-view>Tampilkan</button>
      <button type="button" data-copy class="squad-primary">Salin kode</button></div>
      <p role="status">Kode hanya ditampilkan kali ini. Simpan sebelum menutup.</p>`);
    const input=editBody.querySelector('input');
    input.value=code;
    const view=editBody.querySelector('[data-view]');
    view.onclick=()=>{
      input.type=input.type==='password'?'text':'password';
      view.textContent=input.type==='password'?'Tampilkan':'Sembunyikan';
    };
    const msg=editBody.querySelector('[role=status]');
    editBody.querySelector('[data-copy]').onclick=async()=>{
      try {
        await navigator.clipboard.writeText(code);
        msg.textContent='Kode disalin. Simpan di tempat pribadi.';
      } catch {
        msg.textContent='Tekan Tampilkan, lalu salin kode secara manual.';
      }
    };
  }

  function markConflicts(rows,approved,moves=league.current?.moves) {
    const owners=new Map(approved.flatMap(t=>t.players.map(p=>[normalize(p.tiktok),t.name])));
    for(const [h,team] of Object.entries(moves||{})){
      if(team)owners.set(h,team);else owners.delete(h);
    }
    for (const t of rows) if(t.status==='pending') {
      for(const p of t.players) p.team=owners.get(normalize(p.tiktok));
    }
  }

  function unlockSwaps(team) {
    openOwner('Kelola skuad',`<form><strong>${escapeHtml(team.name)}</strong>
      <label>Kode edit pribadi<input type="password" required maxlength="50" autocomplete="off" placeholder="Tempel kode tim ini"></label>
      <p role="alert"></p><div class="squad-row"><button type="submit" class="squad-primary">Buka skuad</button>
      <a class="code-request" href="https://www.tiktok.com/@garudafc.id" target="_blank" rel="noopener">Minta kode lewat DM</a></div>
      <p role="status">Kode hilang? Tekan Minta kode. Pesan ini disalin, lalu tempel di DM @garudafc.id:<br><strong class="code-message"></strong></p></form>`);
    const form=editBody.querySelector('form');
    const message='Butuh Kode ('+team.name+') ingin ganti pemain';
    form.querySelector('.code-message').textContent=message;
    // TikTok links cannot prefill a DM, so the text goes to the clipboard while the profile opens.
    form.querySelector('.code-request').onclick=()=>{
      const note=form.querySelector('[role=alert]');
      navigator.clipboard.writeText(message).then(
        ()=>{note.className='ok';note.textContent='Pesan disalin. Buka Pesan di profil @garudafc.id, lalu tempel.';},
        ()=>{note.textContent='Pesan belum tersalin. Salin teks di bawah secara manual.';});
    };
    form.onsubmit=async e=>{
      e.preventDefault();
      const editCode=form.querySelector('input').value.trim().toLowerCase();
      form.inert=true;
      try {
        const valid=await request('rpc/s2_can_replace',{method:'POST',data:{target:team.id},editCode});
        if (!valid) throw Error('Kode tidak cocok atau tim sudah selesai ditinjau.');
        if (form.isConnected) await swapForm(team.id,editCode,form);
      } catch(err) {
        form.inert=false;
        form.querySelector('[role=alert]').className='';
        form.querySelector('[role=alert]').textContent=err.message;
      }
    };
  }

  async function swapForm(id,editCode,unlock) {
    const [team]=await request(`season2_teams?id=eq.${id}&status=eq.pending&select=id,name,formation,players,squad_revision`);
    if(!team) throw Error('Tim sudah selesai ditinjau.');
    const live=await request('rpc/s2_refresh_live',{method:'POST',data:{handles:team.players.map(p=>normalize(p.tiktok))}});
    if(!unlock.isConnected || !editDialog.open)return;
    const cards=new Map(live.map(p=>[p.tiktok,p]));
    const rows=team.players.map(p=>{
      const card=cards.get(normalize(p.tiktok));
      return card?{...card,number:p.number}:{...p,missing:true};
    });
    openOwner('Kelola skuad · '+team.name,`<form class="owner-editor">
      <p>Tukar posisi pemain inti dan cadangan, ganti pemain, atau ubah nomor punggung. OVR mengikuti LIVE. Tim tetap menunggu keputusan admin.</p>
      <label>Formasi <select data-shape>${options(Object.keys(seasonSlots))}</select></label>
      <div data-rows></div>
      <button type="button" data-add>＋ Tambah cadangan</button>
      <div data-extra></div>
      <div class="swap-footer"><div role="status"></div>
        <button type="submit" class="squad-primary">Simpan untuk ditinjau admin</button></div></form>`);
    const form=editBody.querySelector('form'), shape=form.querySelector('[data-shape]');
    shape.value=team.formation;
    const list=form.querySelector('[data-rows]'), add=form.querySelector('[data-add]');
    const status=form.querySelector('[role=status]'), save=form.querySelector('[type=submit]');
    const payload=()=>({formation:shape.value,players:rows.map(({tiktok,number})=>({tiktok,number:String(number)}))});
    const initial=JSON.stringify(payload());
    function check(){
      const bad=rows.find(p=>p.missing||p.team);
      const problem=bad?'Ganti @'+bad.tiktok+(bad.team?' · sudah masuk '+bad.team:' · tidak ditemukan di LIVE'):
        rows.some(p=>!/^\d{1,2}$/.test(p.number)||Number(p.number)<1)?'Isi nomor 1–99.':editProblem(rows);
      status.textContent=rows.length+' pemain · OVR '+average(rows)+' / 88'+(problem?' · '+problem:'');
      status.classList.toggle('swap-warning',!!problem);
      save.disabled=!!problem||JSON.stringify(payload())===initial;
    }
    function render(){
      const labels=rows.map((p,i)=>(i<11?(i+1)+' · '+seasonSlots[shape.value][i]:'Cad. '+(i-10))+' · '+escapeHtml(p.name));
      list.innerHTML=rows.map((p,i)=>`<fieldset><legend>${i<11?'Inti '+(i+1)+' · '+seasonSlots[shape.value][i]:'Cadangan '+(i-10)}</legend>
        <div class="owner-player"><div><strong>${escapeHtml(p.name)}</strong> · OVR ${escapeHtml(p.ovr)}
        <small>@${escapeHtml(p.tiktok)} · ${escapeHtml(liveRole(p.role))} · ${escapeHtml(p.style)}</small>
        ${p.team||p.missing?'<span class="swap-warning">'+(p.team?'Sudah masuk '+escapeHtml(p.team):'Tidak ditemukan di LIVE')+'</span>':''}</div>
        <label>No.<input inputmode="numeric" maxlength="2" required aria-label="Nomor punggung ${escapeHtml(p.name)}" value="${escapeHtml(p.number)}"></label></div>
        <div class="owner-actions"><button type="button" data-pick>Ganti</button>
        <select aria-label="Tukar posisi ${escapeHtml(p.name)}"><option value="">Tukar dengan…</option>
        ${labels.map((label,j)=>i===j?'':'<option value="'+j+'">'+label+'</option>').join('')}</select>
        ${i>=11?'<button type="button" data-remove>Hapus</button>':''}</div>
        <div data-picker></div></fieldset>`).join('');
      form.querySelector('[data-extra]').replaceChildren();
      add.disabled=rows.length>=99;
      [...list.children].forEach((el,i)=>{
        el.querySelector('input').oninput=e=>{rows[i].number=e.target.value;check();};
        el.querySelector('select').onchange=e=>{
          if(!e.target.value)return;
          const j=Number(e.target.value);
          [rows[i],rows[j]]=[rows[j],rows[i]];
          render();
        };
        el.querySelector('[data-pick]').onclick=()=>picker(el.querySelector('[data-picker]'),i);
        if(i>=11)el.querySelector('[data-remove]').onclick=()=>{rows.splice(i,1);render();};
      });
      check();
    }
    function picker(host,i){
      form.querySelectorAll('[data-picker],[data-extra]').forEach(x=>x.replaceChildren());
      host.innerHTML='<input type="search" aria-label="Cari pemain" placeholder="Nama atau @TikTok" autocomplete="off" maxlength="100"><div class="swap-results" aria-live="polite"></div><button type="button">Batal</button>';
      const input=host.querySelector('input'),results=host.querySelector('div');
      host.querySelector('button').onclick=()=>host.replaceChildren();
      let timer,controller;
      input.oninput=()=>{
        clearTimeout(timer);controller?.abort();
        const term=lookupTerm(input.value);
        results.textContent=term?'Mencari…':'';
        if(!term)return;
        const current=controller=new AbortController();
        timer=setTimeout(async()=>{
          if(!input.isConnected)return;
          try{
            const matches=await lookupPlayers(term,current.signal);
            if(current.signal.aborted||!input.isConnected)return;
            results.textContent=matches.length?'':'Pemain tidak ditemukan.';
            for(const p of matches){
              const note=!p.tiktok?linkHint:p.team?'Sudah masuk '+p.team:
                rows.some(r=>r.tiktok===p.tiktok)?'Sudah di skuad. Gunakan Tukar.':'';
              const btn=document.createElement('button');
              btn.type='button';btn.disabled=!!note;
              btn.textContent=p.name+(p.tiktok?' · @'+p.tiktok:'')+' · '+liveRole(p.role)+' · OVR '+p.ovr+(note?' · '+note:'');
              btn.onclick=()=>{
                rows[i]={...p,number:rows[i]?.number??p.number};
                render();
                list.children[i].scrollIntoView({block:'nearest'});
              };
              results.append(btn);
            }
          }catch(err){if(!current.signal.aborted)results.textContent=err.message;}
        },250);
      };
      input.focus();
    }
    shape.onchange=render;
    add.onclick=()=>picker(form.querySelector('[data-extra]'),rows.length);
    form.onsubmit=async e=>{
      e.preventDefault();check();
      if(save.disabled||!confirm('Kirim susunan terbaru '+team.name+' untuk ditinjau admin?'))return;
      form.inert=true;
      try{
        const updated=await request(`season2_teams?id=eq.${id}&status=eq.pending&squad_revision=eq.${team.squad_revision}&select=id`,
          {method:'PATCH',editCode,data:payload()});
        if(updated.length!==1)throw Error('Kode, status, atau skuad berubah. Buka ulang tim.');
        if(form.isConnected)openOwner('Menunggu keputusan admin','<p>Skuad '+escapeHtml(team.name)+' sudah diperbarui. Cek hasilnya di Pengajuan Tim S2.</p>');
        showTeams();
      }catch(err){form.inert=false;status.textContent=err.message;}
    };
    render();
  }

  function publicLineup(team) {
    const pitch = seasonPitch[team.formation];
    const starters = team.players.slice(0,11);
    const bench = team.players.slice(11);
    const field = starters.map((p,i)=>{
      const {x,y} = pitch[i];
      return `<span class="squad-slot filled${p.team?' taken':''}" style="left:${x}%;top:${y}%" title="${escapeHtml(p.name)} · ${escapeHtml(p.pos)}">
        <strong>${escapeHtml(p.number)}</strong><span>${escapeHtml(p.name)}</span></span>`;
    }).join('');
    const conflicts=team.players.filter(p=>p.team);
    return `${team.status==='pending'?`<div class="swap-banner${conflicts.length?'':' calm'}"><span>Hanya pemilik tim dengan kode edit yang bisa mengubah skuad.</span><button type="button" data-swap>Kelola skuad</button></div>`:''}<div class="board-lineup">
      <div class="board-pitch" aria-hidden="true">${field}</div>
      <div class="board-players">
        <h4>Pemain inti · 11 <span>OVR</span></h4><ul>${playerRows(starters)}</ul>
        ${bench.length?`<h4>Cadangan · ${bench.length}</h4><ul>${playerRows(bench)}</ul>`:''}
      </div></div>`;
  }

  function filterBoard() {
    const query=normalize(lookupTerm(boardSearch.value));
    let count=0;
    teams.forEach((team,i)=>{
      const match=(!query || team.name.toLowerCase().includes(query) ||
        team.players.some(p=>p.name.toLowerCase().includes(query) || normalize(p.tiktok).includes(query)));
      const show=match && (boardFilter==='all' || team.status===boardFilter);
      boardRows[i].hidden=!show;
      if (show) count++;
    });
    board.hidden=!count;
    for (const btn of boardFilters.children) btn.setAttribute('aria-pressed',String(btn.dataset.status===boardFilter));
    boardMessage.textContent=count ? '' : !teams.length ? 'Belum ada tim yang mengajukan.' :
      query ? 'Tidak ada pengajuan tim yang cocok dengan pencarian dan filter ini.' : 'Belum ada tim yang '+statusLabel[boardFilter].toLowerCase()+'.';
  }

  // Moves the rows only, so open lineups stay open. Equal OVR keeps the newest first.
  function sortBoard() {
    const ovr=team=>team.players.length?sum(team.players)/team.players.length:0;
    const order=teams.map((team,i)=>({row:boardRows[i],ovr:ovr(team)}));
    order.sort((a,b)=>ovrAscending?a.ovr-b.ovr:b.ovr-a.ovr);
    board.append(...order.map(o=>o.row));
    boardSort.closest('th').ariaSort=ovrAscending?'ascending':'descending';
    boardSort.querySelector('span').textContent=ovrAscending?'▲':'▼';
  }
  boardSort.onclick=()=>{ovrAscending=!ovrAscending;sortBoard();};

  function renderBoard(rows,moves) {
    const open = new Set(boardRows.filter(row=>!row.rows[1].hidden).map(row=>row.dataset.id));
    markConflicts(rows,rows.filter(t=>t.status==='approved'),moves);
    teams=rows;
    boardFilters.innerHTML=Object.entries({all:'Semua',...statusLabel}).map(([key,label])=>{
      const n=key==='all'?teams.length:teams.filter(t=>t.status===key).length;
      return `<button type="button" data-status="${key}">${label} <b>${n}</b></button>`;
    }).join('');
    for (const row of boardRows) row.remove();
    boardRows=teams.map(team=>{
      const row=document.createElement('tbody');
      const swaps=team.players.filter(p=>p.team).length;
      row.dataset.id=team.id;
      row.innerHTML=`<tr>
        <th scope="row"><button type="button" class="board-name" aria-expanded="false">${escapeHtml(team.name)}</button>
          <small class="board-mini">${escapeHtml(team.formation)} · ${team.players.length} pemain</small>
          ${swaps?`<small class="swap-warning">${swaps} pemain perlu diganti</small>`:''}</th>
        <td class="board-wide">${escapeHtml(team.formation)}</td>
        <td class="board-wide">${team.players.length}</td>
        <td class="board-ovr">${average(team.players)}</td>
        <td><span class="board-badge ${escapeHtml(team.status)}">${statusLabel[team.status]}</span></td>
      </tr><tr hidden><td colspan="5"><div class="team-sheet"></div></td></tr>`;
      const [head,detail]=row.rows;
      const sheet=detail.querySelector('.team-sheet');
      head.onclick=()=>{
        detail.hidden=!detail.hidden;
        head.querySelector('button').ariaExpanded=String(!detail.hidden);
        if (detail.hidden || sheet.childElementCount) return;
        sheet.innerHTML=publicLineup(team);
        if(team.status==='approved'){
          sheet.insertAdjacentHTML('afterbegin','<p class="book-note">Susunan saat pendaftaran · OVR mengikuti LIVE. Perubahan transfer dan Starting XI ada di skuad aktif.</p><a class="s2-queue-link" data-view-club href="#klub-s2">Lihat skuad aktif →</a>');
          sheet.querySelector('[data-view-club]').onclick=()=>{drawClubs('s2-'+team.id);};
        }
        const swap=sheet.querySelector('[data-swap]');
        if (swap) swap.onclick=()=>unlockSwaps(team);
      };
      if (open.has(String(team.id))) head.click();
      return row;
    });
    sortBoard();
    filterBoard();
  }

  const categories={
    titles:['Ballon d’Or','gelar','Total gelar dari gala LIVE.'],
    goals:['Gol','gol','Total gol di profil pemain, termasuk hasil seleksi.'],
    assists:['Assist','assist','Total assist di profil pemain, termasuk hasil seleksi.'],
    tackles:['Tekel','tekel','Tekel dari laga 11vs11 yang tercatat sejak 22 Desember 2026.'],
    saves:['Saves Kiper','save','Penyelamatan saat bermain sebagai kiper di 11vs11.'],
    passes:['Operan per Laga','operan/laga','Total operan dibagi jumlah laga 11vs11 yang tercatat sejak 22 Desember 2026.'],
    motm:['Man of the Match','MOTM','Total penghargaan pemain terbaik di profil.'],
    coins:['Gift','koin','Total koin gift yang tercatat untuk pemain terdaftar.'],
    comments:['Komentar','komentar','Komentar pemain terdaftar yang tercatat sejak 22 Desember 2026.'],
    seconds:['Watch Time','','Perkiraan waktu tonton dari aktivitas LIVE sejak 22 Desember 2026.'],
    likes:['Like','like','Total like pemain terdaftar yang tercatat sejak 22 Desember 2026.']
  };
  const formatStat=n=>n.toLocaleString('id-ID',{maximumFractionDigits:2});
  const duration=n=>[Math.floor(n/3600)+'j',Math.floor(n/60)%60+'m',n%60+'dtk'].filter(v=>!v.startsWith('0')).join(' ')||'0dtk';
  let champions=[],statCards=[],hallVersion=0,metric='titles',hallErrors=[];
  const groups=$('hallCategories');
  for(const [key,[title]] of Object.entries(categories)){
    const button=document.createElement('button');
    button.type='button';button.textContent=title;button.dataset.metric=key;
    button.setAttribute('aria-pressed',String(key===metric));
    button.onclick=()=>{metric=key;renderHall();};
    groups.append(button);
  }
  function renderHall(keepScroll=false){
    const list=$('hallWinners'),scroll=keepScroll?list.scrollTop:0;
    const query=normalize(lookupTerm($('hallSearch').value));
    const [title,unit,note]=categories[metric];
    const cups=metric==='titles',average=metric==='passes';
    for(const b of groups.children)b.setAttribute('aria-pressed',String(b.dataset.metric===metric));
    $('hallTitle').textContent=title;
    $('hallNote').textContent=note;
    list.setAttribute('aria-label','Peringkat '+title);
    const ranked=(cups?champions:statCards).filter(p=>p[metric]>0&&(!average||p.games>0))
      .map(p=>({...p,value:average?Math.round(p.passes*100/p.games)/100:p[metric]}))
      .sort((a,b)=>b.value-a.value);
    hallRows=ranked;
    const total=ranked.reduce((sum,p)=>sum+p[metric],0);
    const sumLabel=average?'Total operan':metric==='seconds'?'Total waktu':'Total '+unit;
    const display=n=>metric==='seconds'?duration(n):formatStat(n);
    $('hallTotals').innerHTML=`<span><b>${display(total)}</b>${sumLabel}</span><span><b>${ranked.length}</b>${cups?'Pemenang':'Pemain'}</span>`;
    let rank=0;
    const rows=ranked.map(({name,tiktok,value,games,passes},i)=>{
      if(!i||ranked[i-1].value!==value)rank=i+1;
      if(query&&!normalize(name).includes(query)&&!normalize(tiktok).includes(query))return '';
      const icons=cups?`<span class="hall-cups" aria-hidden="true">${'<svg viewBox="0 0 80 94"><use href="#hallCup"/></svg>'.repeat(Math.min(12,value))}</span>`:'';
      return `<li class="${rank===1?'hall-first':''}">
        <span class="hall-rank">#${rank}</span>
        <div><button type="button" class="hall-player" data-profile="${i}" aria-haspopup="dialog"><strong>${escapeHtml(name)}</strong></button>${tiktok?`<small>@${escapeHtml(tiktok)}</small>`:''}</div>
        <b>${icons}${display(value)} ${unit}${average?`<small>${passes} operan · ${games} laga</small>`:''}</b></li>`;
    }).join('');
    list.innerHTML=rows;list.scrollTop=scroll;
    $('hallMessage').textContent=hallErrors[cups?0:1]?'Pembaruan gagal. Coba muat ulang.':rows?'':ranked.length?'Pemain tidak ditemukan.':'Belum ada catatan untuk kategori ini.';
  }
  async function loadHall(){
    const version=++hallVersion;
    $('hallRefresh').disabled=true;
    const results=await Promise.allSettled(['s2_ballon_hall','s2_hall_stats'].map(path=>request('rpc/'+path,{method:'POST',data:{}})));
    if(version!==hallVersion)return;
    hallErrors=results.map(r=>!Array.isArray(r.value));
    if(!hallErrors[0])champions=results[0].value;
    if(!hallErrors[1])statCards=results[1].value;
    window.Gazette?.gift(hallErrors[1]?null:statCards);
    $('hallRefresh').disabled=false;
    renderHall(true);
    renderProfile();
  }
  $('hallSearch').oninput=()=>renderHall();
  $('hallRefresh').onclick=loadHall;
  const hallDialog=$('hallProfile');
  let hallRows=[],selectedPlayer=null;
  $('hallWinners').addEventListener('click',event=>{
    const btn=event.target.closest('[data-profile]');
    if(!btn)return;
    selectedPlayer=hallRows[Number(btn.dataset.profile)];
    renderProfile();
    hallDialog.showModal();
    hallDialog.scrollTop=0;
  });
  $('hallClose').onclick=()=>hallDialog.close();
  hallDialog.addEventListener('close',()=>{selectedPlayer=null;});
  hallDialog.onclick=e=>{
    if(e.target===hallDialog){
      const r=hallDialog.getBoundingClientRect();
      if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)hallDialog.close();
    }
  };
  function renderProfile(){
    if(!selectedPlayer)return;
    const {name,tiktok}=selectedPlayer;
    const current=league.current,raw=normalize(tiktok);
    const handle=current?.aliases.get(raw)||raw;
    const original=current?.original.get(current.members.get(handle)?.id)||raw;
    // A display name alone cannot establish membership. Only join unnamed accounts
    // to a unique unlinked card, never to a TikTok account with a similar name.
    function unique(rows){
      const found=rows.filter(p=>handle?normalize(p.tiktok)===original:!p.tiktok&&p.name===name);
      return found.length===1?found[0]:null;
    }
    const exact=current?.ALL_PLAYERS.filter(p=>raw&&normalize(p.tiktok)===raw)||[];
    const leagueCard=exact.length===1?exact[0]:null;
    const card=unique(liveCards)|| (leagueCard&&{...leagueCard,role:leagueCard.pos,club:leagueCard.clubName,tier:'Season 2',style:leagueCard.ciri}),stats=unique(statCards)||('games' in selectedPlayer?selectedPlayer:null);
    const titles=unique(champions)?.titles??(hallErrors[0]?null:0);
    const picked=current?.members.get(handle);
    const owner=picked&&current.CLUBS.find(c=>c.id===picked.clubId);
    const team=current?(owner&&{...owner,players:[...owner.starters,...owner.subs]}):handle&&teams.find(t=>t.status==='approved'&&t.players.some(p=>normalize(p.tiktok)===handle));
    const slot=team?team.players.findIndex(p=>normalize(p.tiktok)===handle):-1;
    const member=team?.players[slot];
    const club=CLUBS.find(c=>card?.club===c.name);
    const art=card?renderPlayerSVG({name:safe(card.name),number:safe(card.number),pos:card.role,
      look:CLUBS[0].starters[Number(card.number)%11]?.look},
      club?.colors||{primary:'#137873',secondary:'#101d3d',accent:'#ffd666',gk:'#b53333',pattern:'sash'},{size:68}):'';
    const meta=card?['#'+card.number,liveRole(card.role),card.tier,card.club].filter(Boolean).join(' · '):
      $('rosterRefresh').disabled?'Memuat kartu LIVE…':'Kartu LIVE belum tersedia';
    const teamName=team?.name||(!boardTime&&card?.team)||'';
    const status=!handle?'Akun TikTok belum terhubung':teamName||
      (boardTime?'Belum masuk tim yang diterima':$('boardRefresh').disabled?'Memuat tim…':'Status tim belum tersedia');
    const role=slot<(team?.starters?.length??11)?seasonSlots[team?.formation]?.[slot]:member?.pos;
    const detail=team?[team.formation,slot<(team?.starters?.length??11)?'Inti':'Cadangan',role,member.number?'#'+member.number:''].filter(Boolean).join(' · '):'';
    const stat=(key)=>{
      const value=key==='titles'?titles:stats?.[key];
      if(value==null)return '—';
      if(key==='seconds')return duration(value);
      if(key==='passes')return stats.games?formatStat(Math.round(value*100/stats.games)/100):'—';
      return formatStat(value);
    };
    const tiles=[...Object.keys(categories).filter(k=>k!=='passes'),'passes'].map(key=>{
      const label=key==='coins'?'Gift (koin)':categories[key][0];
      const context=key==='passes'&&stats?`<small>${formatStat(stats.passes)} operan · ${formatStat(stats.games)} laga</small>`:'';
      return `<div data-stat="${key}"><dt>${label}</dt><dd>${stat(key)}${context}</dd></div>`;
    }).join('');
    $('hallProfileBody').innerHTML=`<div class="hp-identity">${art}<div>
      <h2 id="hpName">${safe(card?.name||name)}</h2>
      ${handle?'<span>@'+safe(handle)+'</span>':''}<p>${safe(meta)}</p></div>
      ${card?'<b><small>OVR</small>'+safe(card.ovr)+'</b>':''}</div>
      ${card?.style?'<p class="hp-style">'+safe(card.style)+'</p>':''}
      <div class="hp-team"><div><small>Tim Season 2</small><strong>${safe(status)}</strong>
      ${detail?'<span>'+safe(detail)+'</span>':''}</div>
      ${team?'<a href="#klub-s2">Lihat skuad →</a>':''}</div>
      ${leagueCard?.stats?'<p class="hp-style">Atribut S2 · '+safe(attributeText(leagueCard))+'</p>':''}
      <dl>${tiles}</dl>
      <p class="hp-note">${hallErrors.some(Boolean)?'Sebagian data belum bisa diperbarui. ':''}Tekel, operan, komentar, like dan estimasi waktu tonton tercatat sejak 22 Desember 2026.</p>`;
    const link=hallDialog.querySelector('.hp-team a');
    if(link)link.onclick=()=>{hallDialog.close();drawClubs(current?(team.id.startsWith('s2-')?team.id:'old-'+team.id):'s2-'+team.id);};
  }
  const snapshots=new WeakMap();
  const safe=v=>escapeHtml(String(v??''));
  let rosterTime='',boardTime='';
  const timeLabel=()=>new Date().toLocaleTimeString('id-ID',{hour12:false});
  function drawClubs(selected=''){
    const book=$('bookClub');
    const clubKey=selected||book.dataset.key;
    const current=league.current;
    if(!current)return;
    const groupsByClub=current.CLUBS.map(c=>{
      const official=c.id.startsWith('s2-');
      return {key:official?c.id:'old-'+c.id,name:c.name,formation:c.formation,official,badge:c,
        roster:[...c.starters,...c.subs],starters:c.starters.length};
    });
    const options=groupsByClub.filter(c=>c.official),legacy=groupsByClub.filter(c=>!c.official);
    const club=options.find(o=>o.key===clubKey)||legacy.find(o=>o.key===clubKey)||legacy[0]||options[0];
    if(!club)return;
    $('acceptedTitle').textContent='Tim diterima admin'+(boardTime?' · '+options.length:'');
    for(const [choices,group] of [[$('archiveChoices'),legacy],[$('bookChoices'),options]]){
      const buttons=group.map(o=>`<button type="button" data-club="${safe(o.key)}">${o.official?'✓ ':''}${safe(o.name)}</button>`).join('');
      if(choices.dataset.state!==buttons){choices.innerHTML=buttons;choices.dataset.state=buttons;}
      for(const b of choices.children)b.setAttribute('aria-pressed',String(b.dataset.club===club.key));
    }
    const {roster,formation,badge,official}=club;
    const academy=current.academy(badge).map(p=>({...p,pos:liveRole(p.role)}));
    const stamp=JSON.stringify([club.key,roster,formation,academy,club.name,badge.cash]);
    if(stamp===snapshots.get(book))return;
    const same=book.dataset.key===club.key;
    const scroll=same?book.querySelector('.book-list')?.scrollTop:0;
    const tab=same?book.querySelector('[data-tab][aria-pressed=true]')?.dataset.tab:null;
    const open=same?book.querySelector('details[open]')?.dataset.person:null;
    const kit=badge||{shortName:club.name.replace(/[^a-zA-Z0-9]/g,'').slice(0,3).toUpperCase()||'S2',emoji:'⚽',
      colors:{primary:'#137873',secondary:'#101d3d',accent:'#ffd666',gk:'#b53333',pattern:'sash'}};
    const avatar=(p,size)=>renderPlayerSVG({name:safe(p.name),number:safe(p.number),pos:p.pos,look:p.look||CLUBS[0].starters[(Number(p.number)||0)%11]?.look},kit.colors,{size});
    const coords=seasonPitch[formation];
    const field=roster.slice(0,club.starters).map((p,i)=>{
      const {x,y}=coords[i];
      return `<button type="button" class="pitch-token" data-slot-index="${i}" style="left:${x}%;top:${y}%" title="${safe(p.name)}">
        ${avatar(p,54)}<span class="token-plate"><span class="token-name">${safe(p.name)}</span>
        <span class="token-price">${safe(seasonSlots[formation]?.[i]||p.pos)} · ${safe(p.ovr)}</span></span></button>`;
    }).join('');
    const groups={inti:roster.slice(0,club.starters),cadangan:roster.slice(club.starters),akademi:academy};
    const labels={inti:'Inti',cadangan:'Cadangan',akademi:'Akademi'};
    const average=Math.round(roster.reduce((a,p)=>a+Number(p.ovr),0)/roster.length);
    book.innerHTML=`<div class="club-hero" style="--club-primary:${kit.colors.primary}">
      <div class="club-hero-left">${seasonCrest(club.name,60)}<div>
      <div class="club-hero-title-row"><h4 class="club-hero-title">${safe(club.name)}</h4>
      <span class="tagline-badge">${official?'✓ Diterima · Season 2':'Klub lama · Season 2'}</span>
      <span class="formation-pill">${safe(formation)}</span></div>
      <p class="club-hero-desc">${'Skuad Season 2 · '+safe(badge.stadium)}</p>
      </div></div>
      <div class="club-hero-metrics">
      ${[['Kas klub',formatRupiah(badge.cash)],['Nilai skuad',formatRupiah(badge.totalValue)],['Rata-rata OVR',average],['Total skuad',roster.length],['Akademi',academy.length]].map(([k,v])=>`<div class="hero-stat-box"><small>${k}</small><strong>${v}</strong></div>`).join('')}
      </div></div>
      <div class="club-stage-grid">
       <div class="pitch-card"><div class="pitch-topbar"><span class="stadium-sign">${safe(badge?.tagline||club.name)}</span>
       <span class="formation-pill">${safe(formation)}</span></div>
       <div class="tarkam-pitch">${document.querySelector('#tarkamPitch .pitch-lines-svg').outerHTML}<div class="pitch-players">${field}</div></div></div>
       <div class="roster-card"><h4>Daftar pemain</h4>
       <div class="book-tabs">${Object.keys(groups).map(key=>`<button type="button" data-tab="${key}">${labels[key]} · ${groups[key].length}</button>`).join('')}</div>
       <p class="book-note"></p><div class="book-list"></div></div>
      </div>`;
    const list=book.querySelector('.book-list');
    function switchTab(key){
      for(const b of book.querySelectorAll('[data-tab]'))b.setAttribute('aria-pressed',String(key===b.dataset.tab));
      book.querySelector('.book-note').textContent=key==='akademi'?'Akademi '+club.name+' · Pemain LIVE dari klub ini tidak dihitung sebagai cadangan atau dalam rata-rata OVR skuad.':'Pilih pemain di lapangan atau dalam daftar untuk melihat detail.';
      list.innerHTML=groups[key].map((p,i)=>{
        const id=p.tiktok||p.id||p.name+'-'+i;
        const meta=[p.injury?'Cedera · '+p.injury:'',p.redCard?'Kartu merah · '+p.redCard:'',p.yellowCards?'Kartu kuning × '+p.yellowCards:'',p.tiktok?'@'+p.tiktok:'',key==='akademi'?p.tier:'',p.team?'Season 2 · '+p.team:'',p.stats?Object.entries(p.stats).map(([k,v])=>k.toUpperCase()+' '+v).join(' · '):'',p.registered!=null&&p.registered!==p.ovr?'OVR saat didaftarkan '+p.registered:''].filter(Boolean);
        return `<details data-person="${safe(id)}"><summary>
         <span class="pos-badge pos-${posGroup(p.pos||'')}">${safe(p.pos)}</span>${avatar(p,36)}
         <span><strong>${safe(p.name)} <em>${Number(p.number)?'#'+safe(p.number):''}</em></strong><small>${safe(meta[0]||p.ciri||p.style||'')}</small></span>
         <b>${p.value!=null?'<span>'+safe(formatRupiah(p.value))+'</span>':''}OVR ${safe(p.ovr)}</b>
         </summary><p>${safe([p.ciri||p.style,...meta].filter(Boolean).join(' · ')||'Belum ada detail tambahan.')}</p>${key==='akademi'?'':claimLink(p)}</details>`;
      }).join('')||'<p>Belum ada pemain di bagian ini.</p>';
      list.scrollTop=0;
    }
    book.onclick=e=>{
      const button=e.target.closest('button');
      if(!button)return;
      if(button.dataset.tab)switchTab(button.dataset.tab);
      if(button.dataset.slotIndex!=null){
        switchTab('inti');
        const row=list.children[Number(button.dataset.slotIndex)];
        row.open=true;row.scrollIntoView({block:'nearest'});
      }
    };
    switchTab(tab||'inti');
    if(open)for(const d of list.querySelectorAll('details'))d.open=d.dataset.person===open;
    list.scrollTop=scroll||0;
    book.dataset.key=club.key;snapshots.set(book,stamp);
  }
  for(const choices of [$('bookChoices'),$('archiveChoices')])choices.onclick=e=>{
    const button=e.target.closest('button[data-club]');
    if(button)drawClubs(button.dataset.club);
  };
  $('homeClubs').addEventListener('click',e=>{
    const club=e.target.closest('[data-club]');
    if(club)drawClubs(club.dataset.club);
  });
  function updateBook(){
    renderProfile();
    $('bookTime').textContent=rosterTime&&boardTime?'Kartu LIVE diperiksa pukul '+rosterTime+' · OVR mengikuti LIVE · Cek ulang tiap 30 detik.':'Menunggu data LIVE dan tim yang diterima…';
    if(!rosterBusy&&!$('boardRefresh').disabled&&(!rosterTime||!boardTime))
      $('bookTime').textContent='Sebagian data belum bisa diperbarui. Coba muat ulang.';
    drawClubs();
  }
  if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{
    document.body.classList.toggle('book-visible',entry.isIntersecting);
  }).observe($('klub-s2'));
  $('bookRefresh').onclick=()=>showTeams();
  setInterval(()=>{
    if(activeS2()&&!$('boardRefresh').disabled)showTeams(true);
  },30000);

  // Notifications carry no ratings. Always read authoritative cards over REST.
  const activeS2=()=>!document.hidden && ($('view-season2').classList.contains('active') || $('adminModal').classList.contains('open'));
  let socket,heartbeat,retry,refreshHint,lastHint=0;
  let giftTimer, lastGiftCheck=0
  function changedGifts(){
    if(giftTimer||!activeS2()||($('season2').hidden&&$('hall-of-fame').hidden))return
    giftTimer=setTimeout(()=>{
      giftTimer=null
      if(!activeS2())return
      if($('hallRefresh').disabled){lastGiftCheck=Date.now();changedGifts();return}
      lastGiftCheck=Date.now()
      void loadHall()
    },Math.max(100,2000-(Date.now()-lastGiftCheck)))
  }
  function changedRoster(){
    if(refreshHint||!activeS2())return;
    refreshHint=setTimeout(()=>{
      refreshHint=null;
      if(!activeS2())return;
      if($('boardRefresh').disabled){refreshHint=setTimeout(()=>{refreshHint=null;changedRoster();},800);return;}
      lastHint=Date.now();
      showTeams(true);
    },Math.max(200,5000-(Date.now()-lastHint)));
  }
  function liveChannel(){
    if(!activeS2()){
      clearTimeout(retry);clearInterval(heartbeat);
      socket?.close();socket=null;
      return;
    }
    if(socket||!window.WebSocket)return;
    const endpoint=new URL('/realtime/v1/websocket',api);
    endpoint.protocol='wss:';
    endpoint.search=new URLSearchParams({apikey,vsn:'1.0.0'});
    const ws=socket=new WebSocket(endpoint);
    let ref=0,lastReply=Date.now();
    const send=(topic,event,payload)=>ws.send(JSON.stringify({topic,event,payload,ref:String(++ref)}));
    ws.onopen=()=>{
      if(socket!==ws)return ws.close();
      send('realtime:s2-roster','phx_join',{config:{broadcast:{ack:false,self:false},presence:{enabled:false},postgres_changes:[],private:false}});
      heartbeat=setInterval(()=>{
        if(Date.now()-lastReply>55000)return ws.close();
        if(ws.readyState===1)send('phoenix','heartbeat',{});
      },25000);
    };
    ws.onmessage=({data})=>{
      if(socket!==ws)return;
      let message;
      try{message=JSON.parse(data);}catch{return;}
      if(message.event==='phx_reply')lastReply=Date.now();
      if(message.event==='phx_error'||message.payload?.status==='error')ws.close();
      if(message.topic==='realtime:s2-roster'&&message.event==='broadcast'&&message.payload?.event==='gift')changedGifts();
      if(message.topic==='realtime:s2-roster'&&message.event==='broadcast'&&message.payload?.event==='updated')changedRoster();
    };
    ws.onclose=()=>{
      if(socket!==ws)return;
      clearInterval(heartbeat);socket=null;
      if(activeS2())retry=setTimeout(liveChannel,15000);
    };
  }
  new MutationObserver(liveChannel).observe($('view-season2'),{attributes:true,attributeFilter:['class']});
  new MutationObserver(liveChannel).observe($('adminModal'),{attributes:true,attributeFilter:['class']});
  document.addEventListener('visibilitychange',liveChannel);
  window.addEventListener('pageshow',liveChannel);
  liveChannel();

  const rosterGroups=['Semua','Season 2','Tim Kota','Akademi','Timnas','Season 1','Free Agent'];
  let liveCards=[], rosterGroup='Semua', rosterPage=0, rosterBusy=false;
  const pageSize=8;
  const byName=(a,b)=>a.localeCompare(b,'id',{numeric:true,sensitivity:'base'});
  function rosterSelect(id,values,label){
    const box=$(id), prev=box.value;
    const list=[...new Set(values.filter(Boolean))].sort(byName);
    box.replaceChildren(new Option(label,''),...list.map(v=>new Option(v,v)));
    if(list.includes(prev))box.value=prev;
  }
  // Keep the first matching card per account. Unlinked LIVE cards have no stable ID.
  function uniqueRoster(cards){
    const seen=new Set();
    return cards.filter(p=>{
      const handle=normalize(p.tiktok);
      const key=handle?'user:'+handle:p.id?'player:'+p.id:null;
      if(!key)return true;
      if(seen.has(key))return false;
      seen.add(key);
      return true;
    });
  }
  // Only players in the current league model without a TikTok account can be claimed.
  const claimLink=p=>p.id&&!p.tiktok&&league.current?.MARKET_PLAYERS.some(x=>x.id===p.id)
    ?'<a class="claim-link" href="/pemain/?akui='+encodeURIComponent(p.id)+'">Ini profil kamu? Coba akui</a>':'';
  function attributeText(p){
    return ['pac','sho','pas','dri','def','phy'].filter(k=>Number.isFinite(p.stats?.[k])).map(k=>k.toUpperCase()+' '+p.stats[k]).join(' · ');
  }
  function renderRoster(reset=false){
    const archive=(list,tier)=>list.map(p=>({...p,tier,club:tier==='Season 1'?p.clubName:'',role:p.pos,style:p.ciri}));
    const current=league.current;
    const active=(current?.ALL_PLAYERS||[]).map(p=>({...p,tier:'Season 2',club:p.clubName,role:p.pos,style:[p.role==='starter'?'Inti':'Cadangan',p.ciri].filter(Boolean).join(' · ')}));
    const live=liveCards.map(p=>({...p,tiktok:current?.aliases.get(normalize(p.tiktok))||p.tiktok,club:current?.members.get(normalize(p.tiktok))?.clubName||p.club}));
    const cards=[...active,...live,...archive(current?.FREE_AGENTS||FREE_AGENTS,'Free Agent'),...archive(ALL_PLAYERS,'Season 1')];
    const group=rosterGroup==='Semua'?cards:cards.filter(p=>p.tier===rosterGroup);
    const pos=p=>liveRole(p.role)||'—';
    if(reset){
      rosterSelect('rosterClub',group.map(p=>p.club),'Semua klub');
      rosterSelect('rosterRole',group.map(pos),'Semua posisi');
      for(const btn of $('rosterTabs').children){
        const key=btn.dataset.group;
        btn.setAttribute('aria-pressed',String(key===rosterGroup));
        btn.lastChild.textContent=uniqueRoster(key==='Semua'?cards:cards.filter(p=>p.tier===key)).length;
      }
    }
    const term=$('rosterFind').value.toLowerCase().trim(), order=$('rosterOrder').value;
    const club=$('rosterClub').value,role=$('rosterRole').value;
    // Filter first so searches for a previous club can still find its roster.
    const rows=uniqueRoster(group.filter(p=>(!club||club===p.club)&&(!role||role===pos(p))&&
      (/^#?\d+$/.test(term)?Number(p.number)===Number(term.replace('#',''))||
        (!term.startsWith('#')&&[p.name,p.tiktok].some(v=>v?.includes(term))):
        [p.name,p.tiktok&&'@'+p.tiktok,p.club,p.team].some(v=>String(v||'').toLowerCase().includes(term)))));
    const no=p=>Number(p.number)||1000;
    rows.sort((a,b)=>(order==='number'?no(a)-no(b):order==='name'?0:order==='low'?a.ovr-b.ovr:b.ovr-a.ovr)||byName(a.name,b.name));
    const pages=Math.max(1,Math.ceil(rows.length/pageSize));
    rosterPage=Math.min(rosterPage,pages-1);
    const from=rosterPage*pageSize;
    const esc=v=>escapeHtml(String(v??''));
    const expanded=new Set([...$('rosterRows').querySelectorAll('details[open]')].map(d=>d.dataset.key));
    $('rosterRows').innerHTML=rows.slice(from,from+pageSize).map(p=>{
      const origin=p.club||p.tier||'LIVE';
      const tag=p.club?p.tier:'';
      const details=[p.style,p.tier==='Season 2'&&attributeText(p),p.team&&'Diterima di Season 2 · '+p.team].filter(Boolean).join(' • ');
      const key=JSON.stringify([p.tier,p.tiktok,p.name,p.number]);
      return `<details data-key="${esc(key)}" ${expanded.has(key)?"open":""}><summary class="roster-line">
        <span class="roster-no">${no(p)===1000?'—':'#'+esc(p.number)}</span>
        <span><strong>${esc(p.name)}</strong>${p.tiktok?`<small>@${esc(p.tiktok)}</small>`:''}</span>
        <span class="roster-origin">${esc(origin)}${tag?`<small>${esc(tag)}</small>`:''}</span>
        <span class="roster-pos">${esc(pos(p))}</span>
        <b>${esc(p.ovr??'—')}</b>
      </summary><p>${esc(details||'Gaya bermain belum tercatat.')}</p>${p.tier==='Season 1'?'':claimLink(p)}</details>`;
    }).join('')||'<p class="roster-empty">Tidak ada hasil. Coba nama lain atau ubah filter.</p>';
    $('rosterTotal').textContent=rows.length?`${from+1}–${Math.min(from+pageSize,rows.length)} dari ${rows.length} kartu`:'0 kartu';
    $('rosterPage').textContent=(rosterPage+1)+' / '+pages;
    $('rosterPrev').disabled=!rosterPage;
    $('rosterNext').disabled=rosterPage+1===pages;
  }
  for(const name of rosterGroups){
    const button=document.createElement('button');
    button.type='button';button.dataset.group=name;
    button.append(name+' ',document.createElement('span'));
    button.onclick=()=>{
      rosterGroup=name;rosterPage=0;
      $('rosterClub').value=$('rosterRole').value='';
      renderRoster(true);
    };
    $('rosterTabs').append(button);
  }
  for(const id of ['rosterFind','rosterRole','rosterClub','rosterOrder']){
    $(id).oninput=()=>{rosterPage=0;renderRoster();};
  }
  function turnPage(step){
    rosterPage+=step;renderRoster();
    if($('rosterTabs').getBoundingClientRect().top<0)$('rosterTabs').scrollIntoView({block:'start'});
  }
  $('rosterPrev').onclick=()=>turnPage(-1);
  $('rosterNext').onclick=()=>turnPage(1);
  let rosterTask;
  function loadRoster(quiet=false){
    if(!rosterBusy)rosterTask=fetchRoster(quiet);
    return rosterTask;
  }
  async function fetchRoster(quiet){
    rosterBusy=$('rosterRefresh').disabled=true;
    if(!liveCards.length)$('rosterWarning').textContent='Memuat pemain LIVE…';
    try{
      const data=await request('rpc/s2_rosters',{method:'POST',data:{}});
      liveCards=data;rosterTime=timeLabel();
      refreshQueueRatings();
      $('rosterWarning').textContent='';
    }catch{
      rosterTime='';
      $('rosterWarning').textContent='Data LIVE belum bisa diperbarui. Klik Muat ulang untuk mencoba lagi.';
    }finally{
      rosterBusy=$('rosterRefresh').disabled=false;
      if(!quiet)renderRoster(true);
      updateBook();
    }
  }
  $('rosterRefresh').onclick=()=>showTeams();
  if('IntersectionObserver' in window){
    new IntersectionObserver(([entry])=>{
      document.body.classList.toggle('roster-visible',entry.isIntersecting);
    }).observe($('daftar-pemain'));
  }

  let boardSnapshot;
  const league=createSeasonLeague({request,slots:seasonSlots,pitch:seasonPitch,normalize,
    source:()=>({teams,cards:liveCards,ready:!!(boardTime&&rosterTime)}),adminKey:()=>adminCode,
    refresh:async(strict=false)=>{await showTeams(true);if(strict&&(!boardTime||!rosterTime||$('leagueNotice').textContent))throw Error('Sinkronisasi gagal. Coba Sync lagi.');}});
  renderRoster(true);
  $('leagueRefresh').onclick=()=>showTeams();
  async function showTeams(quiet=false) {
    const version=++publicVersion;
    let leagueData;
    if(!quiet||!$('hall-of-fame').hidden||!$('season2').hidden)void loadHall();
    if(!quiet||!$('season2').hidden)request('rpc/s2_population_read',{method:'POST',data:{}}).then(x=>window.Gazette?.population(x)).catch(()=>{});
    if(!quiet||!$('season2').hidden)request('rpc/s2_sawer_top',{method:'POST',data:{}}).then(x=>window.Gazette?.sawer(x)).catch(()=>{});
    if(!quiet||boardSearch.value.trim())searchDirectory();
    const rosterPending=loadRoster(quiet);
    $('boardRefresh').disabled=true;
    if(!quiet)boardMessage.textContent='Memuat pengajuan…';
    try {
      const rows=[];
      const size=100;
      for (;;) {
        const page=await request(`season2_teams?select=id,name,formation,status,players&order=created_at.desc,id.desc&limit=${size}&offset=${rows.length}`);
        if (version!==publicVersion) return;
        rows.push(...page);
        if (page.length<size) break;
      }
      await rosterPending;
      if(version!==publicVersion)return;
      const latest=await request('rpc/s2_league_read',{method:'POST',data:{}}).catch(()=>null);
      if(version!==publicVersion)return;
      // Project LIVE ratings without writing over registration data or jersey numbers.
      const ratings=new Map(liveCards.filter(p=>p.tiktok).map(p=>[normalize(p.tiktok),p.ovr]));
      for(const t of rows)for(const p of t.players)p.ovr=ratings.get(normalize(p.tiktok))??p.ovr;
      const snapshot=JSON.stringify([rows,latest?.moves]);
      if (snapshot===boardSnapshot) filterBoard();
      else {
        renderBoard(rows,latest?.moves);
        boardSnapshot=snapshot;
      }
      boardTime=timeLabel();
      leagueData=latest;
    } catch {
      if(version===publicVersion)boardTime='';
      if (version===publicVersion) boardMessage.textContent='Gagal memuat data terbaru. Tekan Muat ulang untuk mencoba lagi.';
    } finally {
      await rosterPending;
      if(version===publicVersion){
        try{
          if(!leagueData){if(!$('fixture').querySelector('a'))$('fixture').textContent=$('press').textContent='Data liga belum tersedia. Mencoba lagi dalam 30 detik.';throw Error('league');}
          await league.sync(leagueData);
          renderRoster(true);
        }
        catch{$('leagueNotice').textContent='Data liga belum bisa diperbarui. Coba muat ulang.';}
        $('boardRefresh').disabled=false;updateBook();
        if($('leagueNotice').textContent)$('bookTime').textContent=$('leagueNotice').textContent;
      }
    }
  }
  boardFilters.onclick=e=>{
    const button=e.target.closest('button[data-status]');
    if (!button) return;
    boardFilter=button.dataset.status;
    filterBoard();
  };
  const directory=$('boardDirectory');
  let lookupTimer, lookupPending;
  function searchDirectory() {
    clearTimeout(lookupTimer);
    lookupPending?.abort();
    directory.replaceChildren();
    const term=lookupTerm(boardSearch.value);
    if (!normalize(term)) return;
    const controller=lookupPending=new AbortController();
    directory.textContent='Mencari di direktori LIVE…';
    lookupTimer=setTimeout(async()=>{
      try {
        const matches=await lookupPlayers(term,controller.signal);
        if (controller.signal.aborted) return;
        if (!matches.length) {
          directory.textContent='Pemain LIVE belum ditemukan. Coba nama tampilan atau @username lengkap.';
          return;
        }
        directory.innerHTML=`<h4>Pemain LIVE</h4><ul>${matches.map(p=>`<li>
          <div><strong>${escapeHtml(p.name)}</strong> ${p.tiktok?`<span>@${escapeHtml(p.tiktok)}</span>`:''}
          <small>#${escapeHtml(p.number)} · ${escapeHtml(liveRole(p.role))} · ${escapeHtml(p.style)}</small></div>
          <b>${escapeHtml(p.ovr)} OVR</b>
          <small>${!p.tiktok?linkHint:p.team?'Diterima di '+escapeHtml(p.team):'Belum masuk tim yang diterima'}</small>
        </li>`).join('')}</ul>${matches.length===8?'<p>Ketik lebih lengkap untuk mempersempit hasil.</p>':''}`;
      } catch(err) {
        if (!controller.signal.aborted) directory.textContent=err.message;
      }
    },220);
  }
  boardSearch.oninput=()=>{filterBoard();searchDirectory();};
  $('boardRefresh').onclick=()=>showTeams();
  document.addEventListener('visibilitychange',()=>{
    if (!document.hidden && $('view-season2').classList.contains('active')) showTeams();
  });
  // This code is kept in memory only. The GitHub token never goes to Supabase.
  let adminSearch = '', adminCode = '', filter = 'pending', offset = 0;
  let tableView = true, ovrAsc = false;
  const limit = 20;
  const submittedAt = new Intl.DateTimeFormat('id-ID', {
    day:'numeric', month:'short', year:'numeric', hour:'2-digit', minute:'2-digit', timeZone:'Asia/Jakarta'
  });
  function askRejection(team){
    const modal=$('rejectTeam'), field=modal.querySelector('textarea'), submit=modal.querySelector('[type=submit]');
    $('rejectTitle').textContent='Tolak '+team.name+'?';
    field.value='';modal.returnValue='';submit.disabled=true;
    field.oninput=()=>{submit.disabled=!field.value.trim();};
    modal.querySelector('[type=button]').onclick=()=>modal.close('cancel');
    return new Promise(resolve=>{
      modal.onclose=()=>resolve(modal.returnValue==='reject'?field.value.trim():'');
      modal.showModal();
    });
  }
  // Refresh displayed ratings only. Never overwrite a form an admin is editing.
  function refreshQueueRatings(){
    const list=document.querySelector('.squad-admin .squad-list');
    if(list?.retable)return list.retable();
    if(!list?.queueRows||!rosterTime)return;
    const ratings=new Map(liveCards.filter(p=>p.tiktok).map(p=>[normalize(p.tiktok),p.ovr]));
    list.querySelectorAll('.s2-application').forEach((row,i)=>{
      const roster=list.queueRows[i].players.map(p=>({ovr:ratings.get(normalize(p.tiktok))??p.ovr}));
      const avg=row.querySelector('[data-rating]');
      if(avg)avg.textContent='OVR LIVE '+average(roster);
      row.querySelectorAll('.team-sheet li > strong').forEach((el,k)=>{el.textContent=roster[k].ovr;});
    });
  }
  const taken = team => filter==='pending'&&team.players.some(p=>p.team);
  function queueTable(teams){
    const live=new Map(rosterTime?liveCards.filter(p=>p.tiktok).map(p=>[normalize(p.tiktok),p.ovr]):[]);
    const rows=teams.map(team=>{
      const roster=team.players.map(p=>({ovr:live.get(normalize(p.tiktok))??p.ovr}));
      return {team,index:teams.indexOf(team),roster,ovr:roster.length?sum(roster)/roster.length:0};
    }).sort((a,b)=>ovrAsc?a.ovr-b.ovr:b.ovr-a.ovr);
    return `<div class="s2-table s2-ovr-table"><table><thead><tr><th>#</th><th>Tim</th>
      <th aria-sort="${ovrAsc?'ascending':'descending'}"><button type="button" data-sort>OVR ${ovrAsc?'▲':'▼'}</button></th>
      <th>Aksi</th><th>Pemain</th><th>Formasi</th><th>Diajukan</th></tr></thead><tbody>${rows.map(({team,roster,index},i)=>`<tr>
      <td>${i+1}</td><td><button type="button" data-open="${escapeHtml(team.name)}">${escapeHtml(team.name)}</button>${taken(team)?`<small class="taken-player">${team.players.filter(p=>p.team).length} pemain sudah masuk tim lain</small>`:''}</td>
      <td><b>${average(roster)}</b></td>
      <td><button type="button" class="${filter==='pending'?'squad-primary':''}" data-index="${index}" data-to="${filter==='pending'?'approved':'pending'}" ${taken(team)?'disabled':''} aria-label="${filter==='pending'?'Terima':'Tinjau ulang'} ${escapeHtml(team.name)}">${filter==='pending'?'Terima':'Tinjau ulang'}</button></td>
      <td>${team.players.length}</td><td>${escapeHtml(team.formation)}</td>
      <td>${submittedAt.format(new Date(team.created_at))}</td></tr>`).join('')}</tbody></table></div>`;
  }
  function application(team, i) {
    const pending = filter === 'pending';
    const conflicts = pending ? team.players.filter(p=>p.team) : [];
    const summary = `<span><strong>${escapeHtml(team.name)}</strong>
      <small>${escapeHtml(team.formation)} · ${team.players.length} pemain · <b data-rating>OVR terdaftar ${average(team.players)}</b></small>
      <small>${submittedAt.format(new Date(team.created_at))} WIB</small>
      ${pending ? '<small class="key-status">'+(team.hasCode===true?'Kode sudah terbit':team.hasCode===false?'Belum ada kode':'Status kode belum tersedia')+' · Identitas pengaju tidak tercatat</small>' : ''}
      ${filter==='rejected'?'<small class="reject-note">Alasan: '+escapeHtml(team.reason||'Belum tercatat')+'</small>':''}
      ${conflicts.length ? `<small class="taken-player">@${escapeHtml(conflicts[0].tiktok)} sudah masuk ${escapeHtml(conflicts[0].team)}${conflicts.length>1?' (+'+(conflicts.length-1)+' lainnya)':''}</small>` : ''}
      </span>`;
    const reject = `<div class="squad-row"><button type="button" data-edit="${i}">Edit pemain</button>${pending ? `<button type="button" data-issue="${i}" ${team.hasCode==null?'disabled':''}>${team.hasCode?'Ganti kode edit':'Terbitkan kode edit'}</button><button data-index="${i}" data-to="rejected">Tolak tim</button>` : ''}</div>`;
    return `<article class="s2-application">
      ${sheet(team,reject,summary)}
      <button type="button" class="${pending?'squad-primary':''}" data-index="${i}"
        data-to="${pending?'approved':'pending'}" ${conflicts.length?'disabled':''}
        aria-label="${pending?'Terima':'Tinjau ulang'} ${escapeHtml(team.name)}">${pending?'Terima':'Tinjau ulang'}</button>
    </article>`;
  }
  const POSITIONS = ['GK','RB','CB','LB','LWB','RWB','CDM','CM','CAM','LM','RM','LW','RW','ST'];
  // Admin fixes name, shirt number, OVR and position. Accounts and order stay as submitted.
  function editor(team) {
    const rows = team.players.map((p,i)=>`<tr>
      <td>${i<11?i+1:'C'}</td>
      <td><input name="name" value="${escapeHtml(p.name)}" maxlength="32" required aria-label="Nama pemain ${i+1}"><small>@${escapeHtml(p.tiktok)}</small></td>
      <td><input name="number" type="number" min="1" max="99" value="${escapeHtml(p.number)}" required aria-label="Nomor ${i+1}"></td>
      <td><input name="ovr" type="number" min="1" max="120" value="${escapeHtml(p.ovr)}" required aria-label="OVR ${i+1}"></td>
      <td><select name="pos" aria-label="Posisi ${i+1}">${POSITIONS.map(x=>`<option ${x===p.pos?'selected':''}>${x}</option>`).join('')}</select></td></tr>`).join('');
    return `<form class="s2-edit"><h3>Edit pemain · ${escapeHtml(team.name)}</h3>
      <div class="s2-edit-scroll"><table><thead><tr><th></th><th>Nama</th><th>No</th><th>OVR</th><th>Posisi</th></tr></thead><tbody>${rows}</tbody></table></div>
      <p class="s2-edit-avg" role="status"></p>
      <div class="squad-row"><button type="button" data-cancel>Batal</button><button type="submit" class="squad-primary">Simpan</button></div></form>`;
  }
  function editedPlayers(form, team) {
    return [...form.querySelectorAll('tbody tr')].map((tr,i)=>({...team.players[i],
      name: tr.querySelector('[name=name]').value.trim(),
      number: String(Number(tr.querySelector('[name=number]').value)),
      ovr: Number(tr.querySelector('[name=ovr]').value),
      pos: tr.querySelector('[name=pos]').value}));
  }
  function editProblem(list) {
    const nums = list.map(p=>Number(p.number));
    const dup = nums.find((n,i)=>nums.indexOf(n)!==i);
    if (dup) return 'Nomor punggung '+dup+' dipakai dua kali.';
    if (sum(list) > 88*list.length) return 'Rata-rata OVR '+average(list)+'. Maksimal 88.';
    return '';
  }
  async function queueTeams(status,code){
    const rows=[];
    for(;;){
      const page=await request(`season2_teams?status=eq.${status}&order=created_at.asc,id.asc&offset=${rows.length}&limit=100`,{code});
      rows.push(...page);
      if(page.length<100)return rows;
    }
  }
  async function review(root, notice='') {
    root.innerHTML = '<section class="squad-admin"><p role="status">Memuat pengajuan…</p></section>';
    const box = root.firstElementChild;
    const title = '<div class="admin-topbar"><div><div class="admin-badge">ADMIN · SEASON 2</div><h2 class="admin-title">Pengajuan tim</h2></div></div>';
    if (!adminCode) {
      box.innerHTML = title+`<form>
        <label>Kode admin Season 2<input type="password" required autocomplete="off" placeholder="Kode dari Supabase"></label>
        <p>Buka <a href="${dashboard}" target="_blank" rel="noopener">Table Editor Supabase</a>, pilih season2_access, lalu salin admin_code. Simpan kode ini untuk admin saja.</p>
        <div class="squad-row"><button type="submit" class="squad-primary">Buka admin Season 2</button></div><p>Browser ini akan tetap masuk setelah dimuat ulang atau ditutup. Gunakan perangkat pribadi. Klik Kunci untuk keluar.</p>
        <p role="alert"></p></form>`;
      const input = box.querySelector('input');
      box.querySelector('form').onsubmit = async e=>{
        e.preventDefault();
        const code = input.value.trim();
        const go = box.querySelector('button');
        go.disabled = true;
        try {
          const ticket=code && await deviceRequest(code,false);
          if(!ticket)throw Error('Kode tidak cocok.');
          if(!box.isConnected){deviceRequest(ticket,true).catch(()=>{});return;}
          adminCode=ticket;
          input.value='';
          try{localStorage.setItem(deviceKey,ticket);}
          catch{alert('Browser memblokir penyimpanan. Sesi ini hanya berlaku sampai halaman dimuat ulang.');}
          shortcut();
          league.open(root);
        } catch(err) { box.querySelector('[role=alert]').textContent=err.message; go.disabled=false; }
      };
      return;
    }
    box.innerHTML = title+`<div class="squad-row s2-queue-tools"><div class="s2-filters">${Object.entries(statusLabel).map(([value,label])=>
      `<button type="button" class="${filter===value?'squad-primary':''}" data-filter="${value}" aria-pressed="${filter===value}">${label}</button>`).join('')}</div>
      <button type="button" id="s2View" aria-pressed="${tableView}">${tableView?'Tampilan kartu':'Tabel OVR'}</button><button type="button" id="s2Refresh">Muat ulang</button><button type="button" id="s2Lock">Kunci</button></div>
      <label>Cari di semua halaman
        <input type="search" id="s2AdminSearch" placeholder="Nama tim, pemain, atau @TikTok" autocomplete="off" spellcheck="false">
      </label>
      <p class="s2-notice" role="status"></p><p role="status" class="s2-count">Memuat pengajuan…</p><div class="squad-list"></div>`;
    box.querySelector('.s2-notice').textContent = notice;
    const message = box.querySelector('.s2-count');
    const search = box.querySelector('#s2AdminSearch');
    search.value=adminSearch;
    search.oninput=()=>{adminSearch=search.value;offset=0;};
    box.querySelectorAll('[data-filter]').forEach(btn=>btn.onclick=()=>{
      filter=btn.dataset.filter; offset=0; review(root);
    });
    $('s2Refresh').onclick=()=>review(root);
    $('s2Lock').remove();
    $('s2View').onclick=()=>{tableView=!tableView;if(tableView)adminSearch='';offset=0;review(root);};
    try {
      const [access,allTeams]=await Promise.all([
        request('season2_access?select=singleton',{code:adminCode}),
        queueTeams(filter,adminCode)
      ]);
      if (!box.isConnected) return;
      if (!access.length) {
        forgetDevice(adminCode);
        window.season2.panel($('adminModalBody'));
        $('adminModalBody').querySelector('[role=alert]').textContent='Akses berakhir. Masukkan kembali kode admin.';
        return;
      }
      if(filter==='rejected'&&allTeams.length){
        const notes=await request('rpc/s2_rejection_notes',{method:'POST',code:adminCode,data:{}});
        if(!box.isConnected)return;
        const reasons=new Map(notes.map(n=>[n.team_id,n.reason]));
        for(const team of allTeams)team.reason=reasons.get(team.id);
      }
      if (filter==='pending' && allTeams.length) {
        const [latest,approved,issued]=await Promise.all([
          request('rpc/s2_league_read',{method:'POST',data:{}}),
          queueTeams('approved',adminCode),
          request('rpc/s2_key_status',{method:'POST',code:adminCode,data:{targets:allTeams.map(t=>t.id)}}).catch(()=>null)
        ]);
        if(Array.isArray(issued)) for(const t of allTeams) t.hasCode=issued.some(k=>k.team_id===t.id);
        if (!box.isConnected) return;
        markConflicts(allTeams,approved,latest.moves);
      }
      search.oninput=()=>{adminSearch=search.value;offset=0;renderQueue();};
      renderQueue();
      function renderQueue(){
        const query=normalize(lookupTerm(adminSearch));
        const matches=query?allTeams.filter(t=>normalize(t.name).includes(query)||
          t.players.some(p=>normalize(p.name).includes(query)||normalize(p.tiktok).includes(query))):allTeams;
        const total=matches.length;
        offset=Math.min(offset,Math.max(0,Math.floor((total-1)/limit)*limit));
        const rows=matches.slice(offset,offset+limit);
        const range=total>limit?`${offset+1}–${offset+rows.length} dari `:'';
        const status=statusLabel[filter].toLowerCase();
        message.textContent=total
          ? range+total+' tim '+status+(query?' cocok dengan pencarian':'')+'. Pilih nama tim untuk melihat skuad.'
          : query?'Tidak ada tim yang cocok di tab '+statusLabel[filter]+'.':'Belum ada tim yang '+status+'.';
        const list=box.querySelector('.squad-list');
        list.retable=null;
        if(tableView&&total){
          message.textContent=total+' tim '+status+(query?' cocok dengan pencarian':'')+'. Klik OVR untuk membalik urutan, atau nama tim untuk membukanya.';
          list.queueRows=null;
          list.retable=()=>{list.innerHTML=queueTable(matches);
            list.querySelector('[data-sort]').onclick=()=>{ovrAsc=!ovrAsc;list.retable();};
            list.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>{adminSearch=b.dataset.open;tableView=false;offset=0;review(root);});
            list.querySelectorAll('[data-to]').forEach(b=>b.onclick=()=>decide(b,matches));
          };
          list.retable();return;
        }
        box.querySelector('.squad-list').innerHTML=rows.map(application).join('')+
          `<div class="squad-row">${offset?'<button data-page="-1">Sebelumnya</button>':''}${offset+limit<total?'<button data-page="1">Berikutnya</button>':''}</div>`;
        box.querySelector('.squad-list').queueRows=rows;
        refreshQueueRatings();
        box.querySelectorAll('[data-page]').forEach(b=>b.onclick=()=>{
          offset+=limit*Number(b.dataset.page);renderQueue();search.scrollIntoView({block:'nearest'});
        });
        box.querySelectorAll('[data-issue]').forEach(b=>b.onclick=async()=>{
          const team=rows[b.dataset.issue];
          const warning=team.hasCode?'Kode sudah pernah terbit. Jika diganti, kode sebelumnya langsung tidak berlaku.':'Identitas pengaju tidak tercatat.';
          if(!confirm(team.name+' · '+warning+'\n\nCocokkan bukti dari akun pengaju, misalnya DM asli saat pendaftaran. Nama tim, waktu, dan susunan pemain bisa dilihat semua orang. Jika ragu, batalkan.\n\nSudah memverifikasi pengaju dan ingin menerbitkan kode pribadi?'))return;
          box.inert=true;
          try {
            const code=await request('rpc/s2_issue_edit_code',{method:'POST',code:adminCode,data:{target:team.id}});
            if(box.isConnected){
              team.hasCode=true;
              b.textContent='Ganti kode edit';
              b.closest('.s2-application').querySelector('.key-status').textContent='Kode sudah terbit · Identitas pengaju tidak tercatat';
              showCode(team,code,true);
            }
          } catch(err){message.textContent=err.message;message.scrollIntoView({block:'nearest'});}
          finally{box.inert=false;}
        });
        box.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>{
          const team=rows[b.dataset.edit], card=b.closest('.s2-application');
          card.innerHTML=editor(team);
          const form=card.querySelector('form'), status=form.querySelector('.s2-edit-avg');
          const check=()=>{ const list=editedPlayers(form,team), bad=editProblem(list);
            status.textContent=bad || 'Rata-rata OVR '+average(list)+' · aman'; status.classList.toggle('error',!!bad); return bad; };
          form.oninput=check; check();
          form.querySelector('[data-cancel]').onclick=()=>review(root);
          form.onsubmit=async e=>{
            e.preventDefault();
            if (check()) return;
            form.inert=true;
            try {
              const updated=await request(`season2_teams?id=eq.${team.id}&status=eq.${team.status}&squad_revision=eq.${team.squad_revision}&select=id`,
                {method:'PATCH',code:adminCode,data:{players:editedPlayers(form,team)}});
              if (updated.length!==1) throw Error('Status tim sudah berubah atau akses berakhir. Muat ulang antrean.');
              showTeams();
              if (box.isConnected) review(root,'Pemain '+team.name+' diperbarui.');
            } catch(err) { form.inert=false; status.textContent=err.message; status.classList.add('error'); }
          };
        });
        box.querySelectorAll('[data-to]').forEach(b=>b.onclick=()=>decide(b,rows));
        async function decide(b,teams){
          const team=teams[b.dataset.index];
          const reject=b.dataset.to==='rejected';
          if(!reject){
            try{
              const state=await request('rpc/s2_league_read',{method:'POST',data:{}});
              if(state.changes.knockout){
                message.textContent='Peserta sudah dikunci. Buka kembali undian di Pertandingan sebelum hasil pertama disimpan.';
                message.scrollIntoView({block:'nearest'});return;
              }
            }catch(err){message.textContent=err.message;return;}
          }
          const reason=reject?await askRejection(team):'';
          if(!box.isConnected || (reject?!reason:!confirm(b.textContent+' · '+team.name+'?')))return;
          box.inert=true;
          try {
            const updated=reject
              ? await request('rpc/s2_reject_revision',{method:'POST',code:adminCode,data:{target:team.id,reason,expected:team.squad_revision}})
              : await request(`season2_teams?id=eq.${team.id}&status=eq.${team.status}&squad_revision=eq.${team.squad_revision}&select=id`,
                {method:'PATCH',code:adminCode,data:{status:b.dataset.to}});
            if (reject?updated!==true:updated.length!==1) throw Error('Skuad atau status berubah, atau akses berakhir. Muat ulang antrean.');
            showTeams();
            if (box.isConnected) review(root,team.name+' '+({approved:'diterima.',rejected:'ditolak.',pending:'kembali ke daftar menunggu.'})[b.dataset.to]);
          } catch(err) { box.inert=false; message.textContent=err.message; message.scrollIntoView({block:'nearest'}); }
        }
      }
    } catch(err) { message.textContent=err.message; }
  }
  const deviceKey='tarkam.s2.device.v1';
  function savedDevice(){
    try {
      const key=localStorage.getItem(deviceKey);
      return /^s2\.[a-f0-9-]{72}$/.test(key||'')?key:'';
    }catch{return '';}
  }
  function shortcut(){
    if($('s2Return'))return;
    const button=document.createElement('button');
    button.id='s2Return';button.className='owner-admin-pill';
    button.textContent='Admin S2';button.onclick=()=>openAdminModal();
    document.body.append(button);
  }
  function clearPanel(){
    $('s2Return')?.remove();league.lock();adminSearch='';adminCode='';offset=0;filter='pending';
  }
  function forgetDevice(code){
    if(savedDevice()===code){
      try{localStorage.removeItem(deviceKey);}catch{}
    }
    clearPanel();
  }
  const deviceRequest=(code,forget)=>request('rpc/s2_admin_device',{method:'POST',code,data:{forget}});
  let restoring;
  function restoreDevice(){
    const code=savedDevice();
    if(!code)return;
    const pending=request('season2_access?select=singleton',{code}).then(access=>{
      if(savedDevice()!==code)return;
      if(!access.length){forgetDevice(code);return;}
      adminCode=code;
      shortcut();
    }).catch(()=>{
      // Keep the saved session through transient connection failures.
      if(savedDevice()===code)shortcut();
    }).finally(()=>{if(restoring===pending)restoring=null;});
    restoring=pending;
    return pending;
  }
  window.season2 = { review, showTeams, async panel(root){
    if(!adminCode && savedDevice()){
      const wait=document.createElement('p');
      wait.textContent='Memeriksa sesi admin…';root.replaceChildren(wait);
      await (restoring||restoreDevice());
      if(!wait.isConnected)return;
      if(!adminCode && savedDevice()){
        wait.textContent='Belum bisa memeriksa sesi. Periksa koneksi lalu ';
        const retry=document.createElement('button');
        retry.textContent='Coba lagi';retry.onclick=()=>this.panel(root);wait.append(retry);
        return;
      }
    }
    if(adminCode)return league.resume(root);
    review(root);
  }, dismiss(){league.dismiss();}, lock(){
    const code=adminCode;
    forgetDevice(code);
    if(code)deviceRequest(code,true).catch(()=>alert('Perangkat sudah keluar secara lokal. Server gagal mengonfirmasi pencabutan sesi.'));
  }};
  window.addEventListener('storage',event=>{
    if(event.key!==deviceKey && event.key!==null)return;
    clearPanel();
    restoreDevice();
    if($('adminModal').classList.contains('open'))window.season2.panel($('adminModalBody'));
  });
  restoreDevice();
})();
