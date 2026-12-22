// TARKAMMARKT · Owner Admin Panel (GitHub Contents API -> admin-updates.json)
// Token disimpan HANYA di localStorage browser owner, tidak pernah ditulis ke kode repo.

const ADMIN_CFG = {
  owner: 'Resberg',
  repo: 'garuda-tarkam-market',
  branch: 'main',
  path: 'admin-updates.json',
  tokenKey: 'tarkam-admin-gh-token',
  userKey: 'tarkam-admin-gh-user',
};

const ADMIN_HAIRS = ['fade', 'spiky', 'undercut', 'curly', 'sidepart', 'short', 'buzz', 'messy'];
const ADMIN_HCOLS = [
  { label: 'Hitam Pekat', val: '#14110F' },
  { label: 'Cokelat Tua', val: '#2A1C12' },
  { label: 'Cokelat', val: '#3B2A1E' },
  { label: 'Cokelat Terang', val: '#4A3426' },
  { label: 'Pirang Emas', val: '#C9A227' },
  { label: 'Navy Gelap', val: '#1E1A33' },
];
const ADMIN_SKINS = [
  { label: 'Cerah', val: '#F2C9A0' },
  { label: 'Kuning Langsat', val: '#E5B68D' },
  { label: 'Sawo Muda', val: '#D9A272' },
  { label: 'Sawo Matang', val: '#C98B5E' },
  { label: 'Cokelat Hangat', val: '#A86E45' },
  { label: 'Gelap', val: '#8A5A34' },
];
const ADMIN_POSITIONS = ['ST', 'LW', 'RW', 'CAM', 'CM', 'CDM', 'LB', 'RB', 'LWB', 'RWB', 'CB', 'GK'];

const FORMATION_SLOTS = {
  '4-2-3-1': ['GK', 'RB', 'CB', 'CB', 'LB', 'CDM', 'CDM', 'RW', 'CAM', 'LW', 'ST'],
  '4-3-3':   ['GK', 'RB', 'CB', 'CB', 'LB', 'CM', 'CM', 'CM', 'LW', 'ST', 'RW'],
  '4-4-2':   ['GK', 'RB', 'CB', 'CB', 'LB', 'RM', 'CM', 'CM', 'LM', 'ST', 'ST'],
  '3-5-2':   ['GK', 'CB', 'CB', 'CB', 'RWB', 'LWB', 'CM', 'CM', 'CM', 'ST', 'ST'],
  '5-3-2':   ['GK', 'CB', 'CB', 'CB', 'LWB', 'RWB', 'CM', 'CM', 'CM', 'ST', 'ST'],
  '4-3-1-2': ['GK', 'RB', 'CB', 'CB', 'LB', 'CM', 'CM', 'CM', 'CAM', 'ST', 'ST'],
};

const adminState = {
  tab: 'add',
  connectedUser: null,
  busy: false,
  selectedTransferPlayerId: null,
  selectedEditPlayerId: null,
  selectedDisciplinePlayerId: null,
  selectedRumorPlayerId: null,
  disciplineClubFilter: 'all',
  matchDraft: null,
  lineupDraft: null,
  lineupSwapPick: null,
  statusMsg: null, // { type: 'ok' | 'err' | 'info', text: string }
};

let verifiedOwnerToken = '';
function getStoredToken() {
  try { return (localStorage.getItem(ADMIN_CFG.tokenKey) || '').trim(); } catch (e) { return ''; }
}
function setStoredToken(tok, userLogin) {
  try {
    if (tok) {
      localStorage.setItem(ADMIN_CFG.tokenKey, tok.trim());
      if (userLogin) localStorage.setItem(ADMIN_CFG.userKey, userLogin);
    } else {
      localStorage.removeItem(ADMIN_CFG.tokenKey);
      localStorage.removeItem(ADMIN_CFG.userKey);
    }
  } catch (e) { /* ignore */ }
}
function getStoredUser() {
  try { return (localStorage.getItem(ADMIN_CFG.userKey) || '').trim(); } catch (e) { return ''; }
}
function isAdminOwner() {
  return Boolean(verifiedOwnerToken) && verifiedOwnerToken === getStoredToken();
}
function openAdminEditPlayer(playerId) {
  adminState.tab = 'edit';
  adminState.selectedEditPlayerId = playerId;
  openAdminModal();
}
function openAdminTransferPlayer(playerId) {
  adminState.tab = 'transfer';
  adminState.selectedTransferPlayerId = playerId;
  openAdminModal();
}
function openAdminRumorPlayer(playerId) {
  adminState.tab = 'rumor';
  adminState.selectedRumorPlayerId = playerId;
  openAdminModal();
}
window.isAdminOwner = isAdminOwner;
window.openAdminEditPlayer = openAdminEditPlayer;
window.openAdminTransferPlayer = openAdminTransferPlayer;
window.openAdminRumorPlayer = openAdminRumorPlayer;

// UTF-8 safe base64 encode/decode
function utf8ToBase64(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  bytes.forEach((b) => { bin += String.fromCharCode(b); });
  return btoa(bin);
}
function base64ToUtf8(b64) {
  const bin = atob(b64.replace(/\s/g, ''));
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

function suggestValueForOvr(ovr, isFreeAgent) {
  const n = Number(ovr) || 72;
  if (isFreeAgent) {
    if (n >= 78) return 5;
    if (n >= 74) return 4;
    if (n >= 70) return 3;
    if (n >= 65) return 2;
    return 1;
  }
  if (n >= 88) return 60;
  if (n >= 86) return 45;
  if (n >= 84) return 34;
  if (n >= 82) return 28;
  if (n >= 80) return 22;
  if (n >= 78) return 18;
  if (n >= 76) return 14;
  if (n >= 74) return 10;
  if (n >= 72) return 8;
  if (n >= 70) return 5;
  return 3;
}

function buildStatsForPos(pos, ovr) {
  const clamp = (v) => Math.max(32, Math.min(96, Math.round(v)));
  const o = Number(ovr) || 74;
  const profiles = {
    GK:  { pac: -14, sho: -26, pas: -6,  dri: -12, def: +4,  phy: +6 },
    CB:  { pac: -3,  sho: -22, pas: -5,  dri: -10, def: +7,  phy: +6 },
    RB:  { pac: +6,  sho: -14, pas: +1,  dri: +2,  def: +4,  phy: +2 },
    LB:  { pac: +6,  sho: -14, pas: +1,  dri: +2,  def: +4,  phy: +2 },
    RWB: { pac: +7,  sho: -10, pas: +3,  dri: +4,  def: +2,  phy: +2 },
    LWB: { pac: +7,  sho: -10, pas: +3,  dri: +4,  def: +2,  phy: +2 },
    CDM: { pac: -2,  sho: -10, pas: +4,  dri: +1,  def: +6,  phy: +5 },
    CM:  { pac: +1,  sho: -3,  pas: +6,  dri: +5,  def: +1,  phy: +1 },
    CAM: { pac: +3,  sho: +3,  pas: +6,  dri: +7,  def: -14, phy: -5 },
    LW:  { pac: +7,  sho: +1,  pas: +1,  dri: +6,  def: -22, phy: -5 },
    RW:  { pac: +7,  sho: +1,  pas: +1,  dri: +6,  def: -22, phy: -5 },
    ST:  { pac: +5,  sho: +7,  pas: -4,  dri: +4,  def: -26, phy: +3 },
  };
  const b = profiles[pos] || profiles.CM;
  return {
    pac: clamp(o + b.pac),
    sho: clamp(o + b.sho),
    pas: clamp(o + b.pas),
    dri: clamp(o + b.dri),
    def: clamp(o + b.def),
    phy: clamp(o + b.phy),
  };
}

// ==================== GITHUB API HELPERS ====================
async function ghVerifyToken(token) {
  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: 'application/vnd.github+json',
  };
  const options = { headers, cache: 'no-store', signal: AbortSignal.timeout(10000) };
  const [repoRes, userRes] = await Promise.all([
    fetch(`https://api.github.com/repos/${ADMIN_CFG.owner}/${ADMIN_CFG.repo}`, options),
    fetch('https://api.github.com/user', options),
  ]);
  if (!repoRes.ok) {
    const err = await repoRes.json().catch(() => ({}));
    throw new Error(err.message || `Gagal akses repo (HTTP ${repoRes.status})`);
  }
  const repo = await repoRes.json();
  if (!repo.permissions || !repo.permissions.push) {
    throw new Error('Token tidak punya izin tulis (Contents: Read and write) ke repo garuda-tarkam-market.');
  }
  let login = ADMIN_CFG.owner;
  if (userRes.ok) {
    const u = await userRes.json();
    if (u && u.login) login = u.login;
  }
  return login;
}

async function ghFetchUpdatesFile(token) {
  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: 'application/vnd.github+json',
  };
  const url = `https://api.github.com/repos/${ADMIN_CFG.owner}/${ADMIN_CFG.repo}/contents/${ADMIN_CFG.path}?ref=${ADMIN_CFG.branch}&t=${Date.now()}`;
  const res = await fetch(url, { headers, cache: 'no-store' });
  if (res.status === 404) {
    return {
      sha: null,
      data: {
        version: 1,
        updatedAt: null,
        addedPlayers: [],
        transfers: [],
        playerEdits: {},
        clubCashOverrides: {},
        addedMatches: [],
        playerDiscipline: {},
        clubLineupOverrides: {},
        customRumors: {},
      },
    };
  }
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || `Gagal membaca ${ADMIN_CFG.path} (HTTP ${res.status})`);
  }
  const file = await res.json();
  const parsed = JSON.parse(base64ToUtf8(file.content || ''));
  return {
    sha: file.sha,
    data: {
      version: 1,
      updatedAt: parsed.updatedAt || null,
      addedPlayers: Array.isArray(parsed.addedPlayers) ? parsed.addedPlayers : [],
      transfers: Array.isArray(parsed.transfers) ? parsed.transfers : [],
      playerEdits: (parsed.playerEdits && typeof parsed.playerEdits === 'object') ? parsed.playerEdits : {},
      clubCashOverrides: (parsed.clubCashOverrides && typeof parsed.clubCashOverrides === 'object') ? parsed.clubCashOverrides : {},
      addedMatches: Array.isArray(parsed.addedMatches) ? parsed.addedMatches : [],
      playerDiscipline: (parsed.playerDiscipline && typeof parsed.playerDiscipline === 'object') ? parsed.playerDiscipline : {},
      clubLineupOverrides: (parsed.clubLineupOverrides && typeof parsed.clubLineupOverrides === 'object') ? parsed.clubLineupOverrides : {},
      customRumors: (parsed.customRumors && typeof parsed.customRumors === 'object') ? parsed.customRumors : {},
    },
  };
}

async function commitAdminUpdates(mutatorFn, commitMessage) {
  const token = getStoredToken();
  if (adminState.tab==='season2') throw new Error('Penyimpanan GitHub tidak tersedia di Season 2.');
  if (!isAdminOwner()) throw new Error('Belum login token GitHub.');
  adminState.busy = true;
  setAdminStatus('info', '⏳ Menyimpan & publish ke GitHub...');
  renderAdminModalBody();

  try {
    const { sha, data } = await ghFetchUpdatesFile(token);
    mutatorFn(data);
    data.updatedAt = new Date().toISOString();

    const body = {
      message: commitMessage,
      content: utf8ToBase64(JSON.stringify(data, null, 2) + '\n'),
      branch: ADMIN_CFG.branch,
    };
    if (sha) body.sha = sha;

    const putRes = await fetch(
      `https://api.github.com/repos/${ADMIN_CFG.owner}/${ADMIN_CFG.repo}/contents/${ADMIN_CFG.path}`,
      {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/vnd.github+json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      }
    );
    if (!putRes.ok) {
      const err = await putRes.json().catch(() => ({}));
      const msg = err.message || `Gagal commit ke GitHub (HTTP ${putRes.status})`;
      if (putRes.status === 403 || /not accessible by personal access token/i.test(msg)) {
        throw new Error(
          'Token GitHub belum punya izin tulis! Buka github.com/settings/personal-access-tokens -> edit token -> Repository access pilih "Only select repositories" (garuda-tarkam-market) & ubah Permissions -> Contents menjadi "Read and write", lalu Save.'
        );
      }
      throw new Error(msg);
    }

    // Apply immediately in current browser & refresh every tab
    applyAdminUpdates(data);
    rerenderAllViews();
    setAdminStatus('ok', '✅ Berhasil disimpan & di-push ke GitHub! Sudah tampil di layarmu, dan otomatis live ke semua pengunjung dalam ~30–60 detik.');
    return true;
  } catch (err) {
    setAdminStatus('err', `❌ ${err.message || 'Gagal menyimpan perubahan.'}`);
    return false;
  } finally {
    adminState.busy = false;
    renderAdminModalBody();
  }
}

function setAdminStatus(type, text) {
  adminState.statusMsg = { type, text };
}

// ==================== SECRET ENTRY & OWNER PILL ====================
function updateOwnerShortcuts() {
  let pill = document.getElementById('ownerAdminPill');
  const template = document.getElementById('s2AdminShortcut');
  const shortcut = document.querySelector('.squad-invite a[href="#admin-s2"]');
  if (!isAdminOwner()) {
    pill?.remove();
    shortcut?.remove();
    return;
  }
  if (template && !shortcut) template.after(template.content.cloneNode(true));
  if (!pill) {
    pill = document.createElement('button');
    pill.id = 'ownerAdminPill';
    pill.type = 'button';
    pill.className = 'owner-admin-pill';
    pill.innerHTML = '<span>🔐</span><span>Admin Owner</span>';
    pill.addEventListener('click', openAdminModal);
    document.body.appendChild(pill);
  }
}

function openAdminModal(section) {
  const modal = document.getElementById('adminModal');
  if (!modal) return;
  if (section === 'season2' || (section !== 'season1' && state.activeSeason === 's2')) adminState.tab = 'season2';
  else if(adminState.tab==='season2')adminState.tab='add';
  adminState.statusMsg = null;
  renderAdminModalBody();
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  modal.querySelector('.squad-admin input')?.focus();
}

function closeAdminModal() {
  const modal = document.getElementById('adminModal');
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  window.season2?.lock();
  document.getElementById('adminModalBody').replaceChildren();
  if (adminState.tab === 'season2') adminState.tab = 'add';
  if (['#admin','#admin-s2'].includes(location.hash)) {
    history.replaceState(null, '', location.pathname + location.search);
  }
}

function initAdminPanel() {
  const modal = document.getElementById('adminModal');
  if (!modal) return;

  const closeBtn = document.getElementById('adminCloseBtn');
  if (closeBtn) closeBtn.addEventListener('click', closeAdminModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeAdminModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeAdminModal();
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'a') {
      e.preventDefault();
      openAdminModal();
    }
  });

  // Secret 5-tap trigger on TARKAMMARKT title (works great on HP & desktop)
  const brandTitle = document.querySelector('.brand-title');
  if (brandTitle) {
    let taps = 0;
    let tapTimer = null;
    brandTitle.addEventListener('click', () => {
      taps++;
      clearTimeout(tapTimer);
      if (taps >= 5) {
        taps = 0;
        openAdminModal();
      } else {
        tapTimer = setTimeout(() => { taps = 0; }, 2200);
      }
    });
  }

  // Open automatically when visiting #admin or ?admin=1
  const checkAdminRoute = () => {
    if (location.hash === '#admin-s2') {
      openAdminModal('season2');
    } else if (location.hash === '#admin' || new URLSearchParams(location.search).get('admin') === '1') {
      if (!isAdminOwner()) adminState.tab = 'add';
      openAdminModal();
    } else if (modal.classList.contains('open')) {
      closeAdminModal();
    }
  };
  window.addEventListener('hashchange', checkAdminRoute);
  // A saved credential can expire. Keep both entry points out of the page until verified.
  async function restoreOwner() {
    const token = getStoredToken();
    verifiedOwnerToken = '';
    adminState.connectedUser = null;
    updateOwnerShortcuts();
    if (!token) return;
    try {
      const login = await ghVerifyToken(token);
      if (token !== getStoredToken()) return;
      verifiedOwnerToken = token;
      adminState.connectedUser = login;
      updateOwnerShortcuts();
    } catch {
      // Leave the saved credential intact on network errors. Manual login stays available.
    }
  }
  window.addEventListener('storage', event => {
    if (event.key !== ADMIN_CFG.tokenKey && event.key !== null) return;
    if (modal.classList.contains('open')) closeAdminModal();
    restoreOwner();
  });
  restoreOwner().then(checkAdminRoute);
}

// ==================== MODAL RENDERING ====================
function escapeHtml(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderStatusBanner() {
  if (!adminState.statusMsg) return '';
  return `<div class="admin-status ${adminState.statusMsg.type}">${escapeHtml(adminState.statusMsg.text)}</div>`;
}

function renderAdminModalBody() {
  const root = document.getElementById('adminModalBody');
  if (!root) return;

  const owner = isAdminOwner();
  if (adminState.tab === 'season2') {
    window.season2.panel(root,()=>{window.season2.lock();openAdminModal('season1');});
    return;
  }
  if (!owner) {
    root.innerHTML = renderLoginView();
    bindLoginEvents(root);
    return;
  }

  const user = adminState.connectedUser || getStoredUser() || ADMIN_CFG.owner;
  const uCount =
    (window.__ADMIN_UPDATES__.addedPlayers || []).length +
    (window.__ADMIN_UPDATES__.transfers || []).length +
    Object.keys(window.__ADMIN_UPDATES__.playerEdits || {}).length +
    Object.keys(window.__ADMIN_UPDATES__.clubCashOverrides || {}).length +
    (window.__ADMIN_UPDATES__.addedMatches || []).length +
    Object.keys(window.__ADMIN_UPDATES__.playerDiscipline || {}).length +
    Object.keys(window.__ADMIN_UPDATES__.clubLineupOverrides || {}).length +
    Object.keys(window.__ADMIN_UPDATES__.customRumors || {}).length;

  root.innerHTML = `
    <div class="admin-topbar">
      <div>
        <div class="admin-badge">🔐 SEASON 1 · @${escapeHtml(user)}</div>
        <h2 class="admin-title">Panel Admin TARKAMMARKT</h2>
      </div>
      <div class="admin-topbar-actions">
        <button type="button" class="admin-ghost-btn" id="adminSyncBtn" ${adminState.busy ? 'disabled' : ''} title="Tarik data terbaru dari GitHub">↻ Sync</button>
        <button type="button" class="admin-danger-btn" id="adminLogoutBtn" ${adminState.busy ? 'disabled' : ''}>🚪 Keluar</button>
      </div>
    </div>

    ${renderStatusBanner()}

    <div class="admin-tabs">
      <button type="button" class="admin-tab ${adminState.tab === 'season2' ? 'active' : ''}" data-atab="season2">🏆 Admin Season 2</button>
      <button type="button" class="admin-tab ${adminState.tab === 'add' ? 'active' : ''}" data-atab="add">➕ Tambah</button>
      <button type="button" class="admin-tab ${adminState.tab === 'transfer' ? 'active' : ''}" data-atab="transfer">🔄 Transfer</button>
      <button type="button" class="admin-tab ${adminState.tab === 'edit' ? 'active' : ''}" data-atab="edit">✏️ Edit &amp; Kas</button>
      <button type="button" class="admin-tab ${adminState.tab === 'match' ? 'active' : ''}" data-atab="match">⚽ Pertandingan</button>
      <button type="button" class="admin-tab ${adminState.tab === 'discipline' ? 'active' : ''}" data-atab="discipline">🩹 Kartu &amp; Cedera</button>
      <button type="button" class="admin-tab ${adminState.tab === 'lineup' ? 'active' : ''}" data-atab="lineup">📋 Starting XI</button>
      <button type="button" class="admin-tab ${adminState.tab === 'rumor' ? 'active' : ''}" data-atab="rumor">🗞️ Rumor</button>
      <button type="button" class="admin-tab ${adminState.tab === 'history' ? 'active' : ''}" data-atab="history">🕘 Riwayat (${uCount})</button>
    </div>

    <div class="admin-panel-content" id="adminPanelContent"></div>
  `;

  root.querySelectorAll('.admin-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      adminState.tab = btn.dataset.atab;
      adminState.statusMsg = null;
      renderAdminModalBody();
    });
  });

  const logoutBtn = root.querySelector('#adminLogoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      window.season2?.lock();
      adminState.tab = 'add';
      if (location.hash === '#admin-s2') history.replaceState(null, '', '#admin');
      verifiedOwnerToken = '';
      setStoredToken('', '');
      adminState.connectedUser = null;
      adminState.statusMsg = { type: 'info', text: 'Token sudah dihapus dari browser ini.' };
      updateOwnerShortcuts();
      if (typeof rerenderAllViews === 'function') rerenderAllViews();
      renderAdminModalBody();
    });
  }

  const syncBtn = root.querySelector('#adminSyncBtn');
  if (syncBtn) {
    syncBtn.addEventListener('click', async () => {
      adminState.busy = true;
      setAdminStatus('info', '⏳ Mengambil data terbaru dari GitHub...');
      renderAdminModalBody();
      try {
        const { data } = await ghFetchUpdatesFile(getStoredToken());
        applyAdminUpdates(data);
        rerenderAllViews();
        setAdminStatus('ok', '✅ Data berhasil disinkronkan dari GitHub.');
      } catch (e) {
        setAdminStatus('err', `❌ ${e.message}`);
      } finally {
        adminState.busy = false;
        renderAdminModalBody();
      }
    });
  }

  const content = root.querySelector('#adminPanelContent');
  renderLeagueTool(content, {CLUBS,ALL_PLAYERS,MARKET_PLAYERS,MATCHES,BASE_SNAPSHOT,FORMATIONS,FORMATION_SLOTS,
    adminState,commitAdminUpdates,renderAdminModalBody,setAdminStatus,rumorInfo,updates:window.__ADMIN_UPDATES__});
}

// ==================== LOGIN VIEW ====================
function renderLoginView() {
  return `
    <div class="admin-login-box">
      <a class="s2-queue-link" href="#admin-s2">Pengajuan tim Season 2 →</a>
      <div class="admin-badge">🔐 KHUSUS OWNER (@${ADMIN_CFG.owner})</div>
      <h2 class="admin-title" style="margin-top:6px;">Login Panel Admin</h2>
      <p class="admin-sub">
        Masukkan <strong>GitHub Personal Access Token</strong> milikmu sekali saja. Token hanya tersimpan di browser HP/laptop ini dan <strong>tidak pernah</strong> masuk ke kode website — orang lain tidak bisa mengakses atau mengubah data.
      </p>

      ${renderStatusBanner()}

      <form id="adminLoginForm" class="admin-form">
        <label class="admin-field">
          <span>GitHub Personal Access Token</span>
          <div class="admin-token-row">
            <input type="password" id="adminTokenInput" placeholder="github_pat_... atau ghp_..." autocomplete="off" required />
            <button type="button" class="admin-ghost-btn" id="toggleTokenVis">👁️</button>
          </div>
        </label>
        <button type="submit" class="admin-primary-btn" id="adminLoginSubmit" ${adminState.busy ? 'disabled' : ''}>
          ${adminState.busy ? '⏳ Memverifikasi...' : '🔑 Verifikasi & Masuk Owner Mode'}
        </button>
      </form>

      <details class="admin-guide">
        <summary>📖 Cara buat GitHub Token khusus repo ini (30 detik)</summary>
        <ol>
          <li>Buka <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener">github.com/settings/personal-access-tokens/new</a></li>
          <li><strong>Token name:</strong> isi bebas, misal <code>Tarkammarkt Admin</code></li>
          <li><strong>Expiration:</strong> pilih 90 days atau 1 year</li>
          <li><strong>Repository access:</strong> wajib pilih <em>Only select repositories</em> (JANGAN <em>Public Repositories (read-only)</em>) → centang <code>${ADMIN_CFG.owner}/${ADMIN_CFG.repo}</code></li>
          <li><strong>Permissions → Repository permissions → Contents:</strong> wajib ubah ke <strong>Read and write</strong></li>
          <li>Klik <strong>Generate token</strong>, salin tokennya, lalu tempel di kotak atas!</li>
        </ol>
      </details>
    </div>
  `;
}

function bindLoginEvents(root) {
  const toggleBtn = root.querySelector('#toggleTokenVis');
  const inp = root.querySelector('#adminTokenInput');
  if (toggleBtn && inp) {
    toggleBtn.addEventListener('click', () => {
      inp.type = inp.type === 'password' ? 'text' : 'password';
    });
  }
  const form = root.querySelector('#adminLoginForm');
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const token = (inp.value || '').trim();
      if (!token) return;
      adminState.busy = true;
      setAdminStatus('info', '⏳ Mengecek izin repo GitHub...');
      renderAdminModalBody();
      try {
        const login = await ghVerifyToken(token);
        setStoredToken(token, login);
        verifiedOwnerToken = token;
        adminState.connectedUser = login;
        // Also pull latest admin-updates.json directly from GitHub
        try {
          const { data } = await ghFetchUpdatesFile(token);
          applyAdminUpdates(data);
          rerenderAllViews();
        } catch (syncErr) { /* non-fatal */ }
        updateOwnerShortcuts();
        if (typeof rerenderAllViews === 'function') rerenderAllViews();
        setAdminStatus('ok', `✅ Terhubung sebagai @${login}! Tombol ✏️ Edit Pemain juga sudah aktif di seluruh halaman.`);
      } catch (err) {
        setAdminStatus('err', `❌ ${err.message}`);
      } finally {
        adminState.busy = false;
        renderAdminModalBody();
      }
    });
  }
}

// ==================== TAB 1: ADD NEW PLAYER ====================
// Scope every form and its event handlers to the league they were opened in.
function renderLeagueTool(content, {CLUBS,ALL_PLAYERS,MARKET_PLAYERS,MATCHES,BASE_SNAPSHOT,FORMATIONS,FORMATION_SLOTS,
    adminState,commitAdminUpdates,renderAdminModalBody,setAdminStatus,rumorInfo,updates,s2=false}) {
  const tabs={add:renderAddPlayerTab,transfer:renderTransferTab,edit:renderEditTab,match:renderMatchTab,
    discipline:renderDisciplineTab,lineup:renderLineupTab,rumor:renderRumorAdminTab,history:renderHistoryTab};
  tabs[adminState.tab](content);
  if(s2){
    const tt=content.querySelector('#edTiktok');
    if(tt && tt.value)tt.readOnly=true;
    const tr=content.querySelector('#trNewOvr');
    if(tr)tr.value=MARKET_PLAYERS.find(p=>p.id===adminState.selectedTransferPlayerId).ovr;
    for(const input of content.querySelectorAll('#trNewOvr,#edOvr,#addOvr')){input.min=1;input.max=99;}
  }
function renderAddPlayerTab(container) {
  const clubOptions = CLUBS.map(
    (c) => `<option value="${c.id}">${c.emoji} ${escapeHtml(c.name)}</option>`
  ).join('');
  const posOptions = ADMIN_POSITIONS.map((p) => `<option value="${p}">${p}</option>`).join('');
  const hairOptions = ADMIN_HAIRS.map((h) => `<option value="${h}">${h}</option>`).join('');
  const hcolOptions = ADMIN_HCOLS.map((c) => `<option value="${c.val}">${c.label}</option>`).join('');
  const skinOptions = ADMIN_SKINS.map((s) => `<option value="${s.val}">${s.label}</option>`).join('');

  container.innerHTML = `
    <form id="adminAddForm" class="admin-form">
      <div class="admin-preview-card">
        <div id="addAvatarPreview"></div>
        <div>
          <div class="admin-preview-name" id="addPreviewName">Pemain Baru</div>
          <div class="admin-preview-meta" id="addPreviewMeta">ST · OVR 75 · Rp 12 Jt · Garuda Eleven FC</div>
        </div>
      </div>

      <div class="admin-grid-2">
        <label class="admin-field">
          <span>Nama Pemain *</span>
          <input type="text" id="addName" placeholder="Mis. Sanzz / Asep_teja" required />
        </label>
        <label class="admin-field">
          <span>Klub Tujuan *</span>
          <select id="addClub">
            ${clubOptions}
            <option value="free-agent">🆓 Free Agent (belum ada klub)</option>
          </select>
        </label>
      </div>

      <div class="admin-grid-4">
        <label class="admin-field">
          <span>Posisi</span>
          <select id="addPos">${posOptions}</select>
        </label>
        <label class="admin-field">
          <span>Nomor</span>
          <input type="text" id="addNumber" placeholder="–" maxlength="3" />
        </label>
        <label class="admin-field">
          <span>OVR (50–95)</span>
          <input type="number" id="addOvr" min="50" max="95" value="75" required />
        </label>
        <label class="admin-field">
          <span>Harga (Rp Jt)</span>
          <input type="number" id="addValue" min="1" max="200" value="12" required />
        </label>
      </div>

      <div class="admin-grid-2">
        <label class="admin-field">
          <span>Akun TikTok (opsional, tanpa @)</span>
          <input type="text" id="addTiktok" placeholder="mis. sanzz08" />
        </label>
        <label class="admin-field">
          <span>Asal Kota (opsional)</span>
          <input type="text" id="addAsal" placeholder="mis. Bandung" />
        </label>
      </div>

      <label class="admin-field">
        <span>Ciri / Playstyle</span>
        <input type="text" id="addCiri" placeholder="mis. Lari kencang, gocekan manjur, tendangan melengkung" />
      </label>

      <div class="admin-grid-3">
        <label class="admin-field">
          <span>Gaya Rambut</span>
          <select id="addHair">${hairOptions}</select>
        </label>
        <label class="admin-field">
          <span>Warna Rambut</span>
          <select id="addHcol">${hcolOptions}</select>
        </label>
        <label class="admin-field">
          <span>Warna Kulit</span>
          <select id="addSkin">${skinOptions}</select>
        </label>
      </div>

      <div class="admin-transfer-opts" id="addTransferOpts">
        <label class="admin-checkbox">
          <input type="checkbox" id="addLogTransfer" checked />
          <span>Catat otomatis di <strong>🔄 Bursa Transfer</strong> (Free Agent ➜ Klub)</span>
        </label>
        <div class="admin-grid-2" style="margin-top:8px;">
          <label class="admin-field">
            <span>Periode</span>
            <input type="text" id="addPeriod" value="Pekan ${s2?1:2}" />
          </label>
          <label class="admin-field">
            <span>Catatan Transfer (opsional)</span>
            <input type="text" id="addTransferNote" placeholder="mis. Rekrutan baru dari komentar TikTok" />
          </label>
        </div>
      </div>

      <button type="submit" class="admin-primary-btn" ${adminState.busy ? 'disabled' : ''}>
        💾 Tambah Pemain &amp; Publish ke Website
      </button>
    </form>
  `;

  const el = (id) => container.querySelector('#' + id);
  const updatePreview = () => {
    const clubId = el('addClub').value;
    const isFA = clubId === 'free-agent';
    const club = isFA ? FREE_AGENT_CLUB : (CLUBS.find((c) => c.id === clubId) || CLUBS[0]);
    const pos = el('addPos').value;
    const name = el('addName').value.trim() || 'Pemain Baru';
    const num = el('addNumber').value.trim() || '–';
    const ovr = Number(el('addOvr').value) || 75;
    const val = Number(el('addValue').value) || 1;
    const samplePlayer = {
      name,
      pos,
      number: num,
      look: {
        hair: el('addHair').value,
        hairColor: el('addHcol').value,
        skin: el('addSkin').value,
        accessory: pos === 'GK' ? 'gloves' : 'none',
      },
    };
    el('addAvatarPreview').innerHTML = renderPlayerSVG(samplePlayer, club.colors, { size: 54 });
    el('addPreviewName').textContent = `${name}${num !== '–' ? ` #${num}` : ''}`;
    el('addPreviewMeta').textContent = `${pos} · OVR ${ovr} · ${formatRupiah(val)} · ${club.name}`;
    el('addTransferOpts').style.display = isFA ? 'none' : 'block';
  };

  let manualPrice = false;
  el('addValue').addEventListener('input', () => { manualPrice = true; updatePreview(); });
  el('addOvr').addEventListener('input', () => {
    if (!manualPrice) {
      el('addValue').value = suggestValueForOvr(el('addOvr').value, el('addClub').value === 'free-agent');
    }
    updatePreview();
  });
  el('addClub').addEventListener('change', () => {
    if (!manualPrice) {
      el('addValue').value = suggestValueForOvr(el('addOvr').value, el('addClub').value === 'free-agent');
    }
    updatePreview();
  });
  ['addName', 'addPos', 'addNumber', 'addHair', 'addHcol', 'addSkin'].forEach((id) => {
    el(id).addEventListener('input', updatePreview);
    el(id).addEventListener('change', updatePreview);
  });
  updatePreview();

  el('adminAddForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = el('addName').value.trim();
    if (!name) return;
    const targetClubId = el('addClub').value;
    const isFA = targetClubId === 'free-agent';
    const pos = el('addPos').value;
    const number = el('addNumber').value.trim() || '–';
    const ovr = Math.max(s2?1:50, Math.min(s2?99:95, Number(el('addOvr').value) || 74));
    const value = Math.max(1, Number(el('addValue').value) || 1);
    const tiktok = el('addTiktok').value.trim().replace(/^@+/, '');
    const asal = el('addAsal').value.trim();
    const ciriRaw = el('addCiri').value.trim();
    const ciriParts = [];
    if (ciriRaw) ciriParts.push(ciriRaw);
    if (asal) ciriParts.push(`asal ${asal}`);
    ciriParts.push(isFA ? 'daftar lewat komentar' : 'rekrutan baru');

    const newId = `${isFA ? 'fa' : 'adm'}-${Date.now().toString(36)}`;
    const playerObj = {
      id: newId,
      name,
      pos,
      number,
      role: isFA ? 'free' : 'sub',
      ciri: ciriParts.join(' · '),
      value,
      ovr,
      trend: ovr >= 80 ? '+4' : '+2',
      stats: buildStatsForPos(pos, ovr),
      look: {
        hair: el('addHair').value,
        hairColor: el('addHcol').value,
        skin: el('addSkin').value,
        accessory: pos === 'GK' ? 'gloves' : 'none',
      },
    };
    if (tiktok) playerObj.tiktok = tiktok;
    if (isFA) {
      playerObj.asal = asal;
      playerObj.src = 'komentar';
      playerObj.rumor = 'Belum ada tawaran';
    } else {
      playerObj.newSigning = true;
    }

    const logTransfer = !isFA && el('addLogTransfer').checked
      ? {
          from: 'free-agent',
          to: targetClubId,
          fee: 0,
          period: el('addPeriod').value.trim() || 'Pekan 2',
          type: 'free',
          note: el('addTransferNote').value.trim() || `Rekrutan baru${tiktok ? ` (@${tiktok})` : ''} · ${pos} OVR ${ovr}`,
        }
      : null;

    const clubName = isFA ? 'Free Agent' : (CLUBS.find((c) => c.id === targetClubId)?.name || targetClubId);
    const ok = await commitAdminUpdates(
      (data) => {
        data.addedPlayers.push({ targetClubId, player: playerObj, logTransfer });
      },
      `Admin: Tambah ${name} (${pos}, OVR ${ovr}) ke ${clubName}`
    );
    if (ok) {
      el('adminAddForm').reset();
    }
  });
}

// ==================== TAB 2: TRANSFER / PROMOTION ====================
function renderTransferTab(container) {
  const selected = adminState.selectedTransferPlayerId
    ? MARKET_PLAYERS.find((p) => p.id === adminState.selectedTransferPlayerId)
    : null;

  const clubOptions = CLUBS.map(
    (c) => `<option value="${c.id}" ${selected && selected.clubId === c.id ? 'disabled' : ''}>${c.emoji} ${escapeHtml(c.name)} (Kas ${formatRupiah(c.cash)})</option>`
  ).join('');

  const posOptions = ADMIN_POSITIONS.map(
    (p) => `<option value="${p}" ${selected && selected.pos === p ? 'selected' : ''}>${p}</option>`
  ).join('');

  container.innerHTML = `
    <div class="admin-form">
      <label class="admin-field">
        <span>1. Cari Pemain yang Mau Dipindah / Dipromosikan (Free Agent atau Klub)</span>
        <input type="text" id="trSearchInput" placeholder="Ketik nama pemain atau @tiktok (mis. Ikoo, Asep_teja, Mang Cilok)..." autocomplete="off" />
      </label>
      <div class="admin-search-results" id="trSearchResults"></div>

      ${selected ? `
        <form id="adminTransferForm" class="admin-selected-box">
          <div class="admin-preview-card" style="margin-bottom:12px;">
            ${renderPlayerSVG(selected, selected.clubColors, { size: 50 })}
            <div style="min-width:0;flex:1;">
              <div class="admin-preview-name">${escapeHtml(selected.name)} <span class="pos-badge pos-${posGroup(selected.pos)}">${selected.pos}</span></div>
              <div class="admin-preview-meta">Asal: <strong>${selected.clubEmoji} ${escapeHtml(selected.clubName)}</strong> · OVR ${selected.ovr} · ${formatRupiah(selected.value)}${selected.tiktok ? ` · @${escapeHtml(selected.tiktok)}` : ''}</div>
            </div>
          </div>

          <div class="admin-grid-2">
            <label class="admin-field">
              <span>2. Klub Tujuan *</span>
              <select id="trToClub" required>${clubOptions}</select>
            </label>
            <label class="admin-field">
              <span>Biaya Transfer (Rp Jt · 0 = Bebas Transfer)</span>
              <input type="number" id="trFee" min="0" max="500" value="${selected.role === 'free' ? 0 : selected.value}" />
            </label>
          </div>

          <div class="admin-grid-4">
            <label class="admin-field">
              <span>Posisi Baru</span>
              <select id="trNewPos">${posOptions}</select>
            </label>
            <label class="admin-field">
              <span>Nomor Baru</span>
              <input type="text" id="trNewNum" value="${escapeHtml(selected.number || '–')}" maxlength="3" />
            </label>
            <label class="admin-field">
              <span>OVR Baru</span>
              <input type="number" id="trNewOvr" min="50" max="95" value="${selected.role === 'free' ? Math.max(selected.ovr, 74) : selected.ovr}" />
            </label>
            <label class="admin-field">
              <span>Harga Baru (Jt)</span>
              <input type="number" id="trNewVal" min="1" max="200" value="${selected.role === 'free' ? suggestValueForOvr(Math.max(selected.ovr, 74), false) : selected.value}" />
            </label>
          </div>

          <div class="admin-grid-2">
            <label class="admin-field">
              <span>Periode</span>
              <input type="text" id="trPeriod" value="Pekan ${s2?1:2}" />
            </label>
            <label class="admin-field">
              <span>Catatan Log Bursa Transfer</span>
              <input type="text" id="trNote" placeholder="mis. Promosi dari Free Agent / transfer resmi" value="${selected.role === 'free' ? `Promosi dari Free Agent${selected.tiktok ? ` (@${escapeHtml(selected.tiktok)})` : ''}` : ''}" />
            </label>
          </div>

          <label class="admin-checkbox">
            <input type="checkbox" id="trUpdateCash" ${selected.role !== 'free' ? 'checked' : ''} />
            <span>Otomatis potong/tambah <strong>Uang Kas Klub</strong> sesuai biaya transfer (jika biaya &gt; 0)</span>
          </label>

          <button type="submit" class="admin-primary-btn" style="margin-top:8px;" ${adminState.busy ? 'disabled' : ''}>
            🚀 Eksekusi Transfer &amp; Publish ke Website
          </button>
        </form>
      ` : `<div class="admin-empty-hint">Ketik nama pemain di atas lalu klik untuk memilih pemain yang akan dipindahkan ke klub baru.</div>`}
    </div>
  `;

  const searchInput = container.querySelector('#trSearchInput');
  const resultsEl = container.querySelector('#trSearchResults');

  const renderHits = (q) => {
    const term = q.trim().toLowerCase().replace(/^@/, '');
    if (!term) {
      resultsEl.innerHTML = '';
      return;
    }
    const hits = MARKET_PLAYERS.filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        (p.tiktok && p.tiktok.toLowerCase().includes(term)) ||
        p.clubName.toLowerCase().includes(term)
    ).slice(0, 12);

    if (!hits.length) {
      resultsEl.innerHTML = '<div class="admin-search-empty">Tidak ada pemain yang cocok.</div>';
      return;
    }
    resultsEl.innerHTML = hits.map((p) => `
      <button type="button" class="admin-search-hit" data-pick-id="${p.id}">
        <span class="pos-badge pos-${posGroup(p.pos)}">${p.pos}</span>
        <strong>${escapeHtml(p.name)}</strong>
        <span class="admin-hit-sub">${p.clubEmoji} ${escapeHtml(p.clubName)} · OVR ${p.ovr} · ${formatRupiah(p.value)}${p.tiktok ? ` · @${escapeHtml(p.tiktok)}` : ''}</span>
      </button>
    `).join('');

    resultsEl.querySelectorAll('[data-pick-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        adminState.selectedTransferPlayerId = btn.dataset.pickId;
        renderAdminModalBody();
      });
    });
  };

  searchInput.addEventListener('input', () => renderHits(searchInput.value));

  const trForm = container.querySelector('#adminTransferForm');
  if (trForm && selected) {
    trForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const toId = container.querySelector('#trToClub').value;
      const toClub = CLUBS.find((c) => c.id === toId);
      const fee = Math.max(0, Number(container.querySelector('#trFee').value) || 0);
      const newPos = container.querySelector('#trNewPos').value;
      const newNumber = container.querySelector('#trNewNum').value.trim() || '–';
      const newOvr = Math.max(s2?1:50, Math.min(s2?99:95, Number(container.querySelector('#trNewOvr').value) || selected.ovr));
      const newValue = Math.max(1, Number(container.querySelector('#trNewVal').value) || selected.value);
      const period = container.querySelector('#trPeriod').value.trim() || 'Pekan 2';
      const note = container.querySelector('#trNote').value.trim() || `Pindah ke ${toClub ? toClub.name : toId}`;
      const updateCash = container.querySelector('#trUpdateCash').checked;

      const transferRec = {
        id: 'tr-' + Date.now().toString(36),
        playerId: selected.id,
        playerName: selected.name,
        from: selected.clubId,
        to: toId,
        fee,
        period,
        type: selected.clubId === 'free-agent' ? 'free' : 'club',
        note,
        newPos,
        newNumber,
        newOvr,
        newValue,
        newRole: 'sub',
        newCiri: selected.role === 'free'
          ? `${(selected.ciri || '').replace(/\s*·\s*daftar lewat komentar/i, '')} · rekrutan baru dari Free Agent`
          : `Rekrutan dari ${selected.clubName}${fee > 0 ? ` (${formatRupiah(fee)})` : ''} · ${selected.ciri || ''}`,
        updateCash,
      };

      const ok = await commitAdminUpdates(
        (data) => {
          data.transfers.push(transferRec);
        },
        `Admin: Transfer ${selected.name} (${selected.clubName} -> ${toClub ? toClub.name : toId}${fee > 0 ? ', Rp ' + fee + ' Jt' : ''})`
      );
      if (ok) {
        adminState.selectedTransferPlayerId = null;
      }
    });
  }
}

// ==================== TAB 3: EDIT OVR, PRICE & CLUB CASH ====================
function renderEditTab(container) {
  const selected = adminState.selectedEditPlayerId
    ? MARKET_PLAYERS.find((p) => p.id === adminState.selectedEditPlayerId)
    : null;

  const cashRows = CLUBS.map((c) => `
    <div class="admin-cash-row">
      <div class="admin-cash-club">
        ${renderClubCrestSVG(c, 26)}
        <div>
          <strong>${escapeHtml(c.name)}</strong>
          <small>Skuad ${formatRupiah(c.totalValue)}</small>
        </div>
      </div>
      <div class="admin-cash-controls">
        <button type="button" class="admin-mini-btn" data-cash-delta="${c.id}" data-delta="-20">-20</button>
        <button type="button" class="admin-mini-btn" data-cash-delta="${c.id}" data-delta="-5">-5</button>
        <input type="number" class="admin-cash-input" data-cash-club="${c.id}" min="0" max="9999" value="${c.cash}" />
        <button type="button" class="admin-mini-btn" data-cash-delta="${c.id}" data-delta="5">+5</button>
        <button type="button" class="admin-mini-btn" data-cash-delta="${c.id}" data-delta="20">+20</button>
      </div>
    </div>
  `).join('');

  const selectedPosOpts = selected
    ? ADMIN_POSITIONS.map((p) => `<option value="${p}" ${selected.pos === p ? 'selected' : ''}>${p}</option>`).join('')
    : '';
  const curLook = (selected && selected.look) || { hair: 'fade', hairColor: '#14110F', skin: '#D9A272', accessory: 'none' };
  const selectedHairOpts = ADMIN_HAIRS.map((h) => `<option value="${h}" ${curLook.hair === h ? 'selected' : ''}>${h}</option>`).join('');
  const hcolMatch = ADMIN_HCOLS.some((c) => c.val.toLowerCase() === (curLook.hairColor || '').toLowerCase());
  const selectedHcolOpts =
    (hcolMatch ? '' : `<option value="${escapeHtml(curLook.hairColor || '#14110F')}" selected>Bawaan (${escapeHtml(curLook.hairColor || '#14110F')})</option>`) +
    ADMIN_HCOLS.map((c) => `<option value="${c.val}" ${c.val.toLowerCase() === (curLook.hairColor || '').toLowerCase() ? 'selected' : ''}>${c.label}</option>`).join('');
  const skinMatch = ADMIN_SKINS.some((s) => s.val.toLowerCase() === (curLook.skin || '').toLowerCase());
  const selectedSkinOpts =
    (skinMatch ? '' : `<option value="${escapeHtml(curLook.skin || '#D9A272')}" selected>Bawaan (${escapeHtml(curLook.skin || '#D9A272')})</option>`) +
    ADMIN_SKINS.map((s) => `<option value="${s.val}" ${s.val.toLowerCase() === (curLook.skin || '').toLowerCase() ? 'selected' : ''}>${s.label}</option>`).join('');
  const curStats = (selected && selected.stats) || { pac: 70, sho: 70, pas: 70, dri: 70, def: 60, phy: 70 };

  container.innerHTML = `
    <div class="admin-section-card">
      <h3 class="admin-section-title">✏️ Edit Lengkap Pemain (Nama, Posisi, OVR, Harga, Stat &amp; Avatar)</h3>
      <label class="admin-field">
        <span>Cari Pemain</span>
        <input type="text" id="edSearchInput" placeholder="Ketik nama pemain atau @tiktok (mis. Cristiano, Yan Jr, Fizz, Hisyam)..." autocomplete="off" />
      </label>
      <div class="admin-search-results" id="edSearchResults"></div>

      ${selected ? `
        <form id="adminEditPlayerForm" class="admin-selected-box" style="margin-top:10px;">
          <div class="admin-preview-card" style="margin-bottom:12px;">
            <div id="edAvatarPreview">${renderPlayerSVG(selected, selected.clubColors, { size: 54 })}</div>
            <div style="flex:1;min-width:0;">
              <div class="admin-preview-name" id="edPreviewName">${escapeHtml(selected.name)} · ${selected.clubEmoji} ${escapeHtml(selected.clubName)}</div>
              <div class="admin-preview-meta" id="edPreviewMeta">${selected.pos} #${escapeHtml(selected.number || '–')} · OVR ${selected.ovr} · ${formatRupiah(selected.value)}</div>
            </div>
            <button type="button" class="admin-ghost-btn" id="edJumpTransferBtn" title="Pindahkan pemain ini ke klub lain">🔄 Transfer</button>
          </div>

          <div class="admin-grid-2">
            <label class="admin-field">
              <span>Nama Pemain *</span>
              <input type="text" id="edName" value="${escapeHtml(selected.name)}" required />
            </label>
            <label class="admin-field">
              <span>Akun TikTok (opsional, tanpa @)</span>
              <input type="text" id="edTiktok" value="${escapeHtml(selected.tiktok || '')}" placeholder="mis. sanzz08" />
            </label>
          </div>

          <div class="admin-grid-4">
            <label class="admin-field">
              <span>Posisi</span>
              <select id="edPos">${selectedPosOpts}</select>
            </label>
            <label class="admin-field">
              <span>Nomor</span>
              <input type="text" id="edNum" value="${escapeHtml(selected.number || '–')}" maxlength="3" />
            </label>
            <label class="admin-field">
              <span>OVR (50–95)</span>
              <input type="number" id="edOvr" min="50" max="95" value="${selected.ovr}" required />
            </label>
            <label class="admin-field">
              <span>Harga (Rp Jt)</span>
              <input type="number" id="edVal" min="1" max="300" value="${selected.value}" required />
            </label>
          </div>

          <div class="admin-grid-2">
            <label class="admin-field">
              <span>Tren Harga</span>
              <input type="text" id="edTrend" value="${escapeHtml(selected.trend || '+1')}" placeholder="+3" />
            </label>
            <label class="admin-field">
              <span>Ciri / Catatan Laga</span>
              <input type="text" id="edCiri" value="${escapeHtml(selected.ciri || '')}" />
            </label>
          </div>

          <div class="admin-stats-head">
            <span>Statistik 6 Atribut (30–98)</span>
            <button type="button" class="admin-mini-btn" id="edAutoStatsBtn">🎲 Auto-Hitung dari OVR &amp; Posisi</button>
          </div>
          <div class="admin-stats-grid-6">
            <label class="admin-field"><span>PAC</span><input type="number" id="edStatPac" min="25" max="99" value="${curStats.pac ?? 70}" /></label>
            <label class="admin-field"><span>SHO</span><input type="number" id="edStatSho" min="25" max="99" value="${curStats.sho ?? 70}" /></label>
            <label class="admin-field"><span>PAS</span><input type="number" id="edStatPas" min="25" max="99" value="${curStats.pas ?? 70}" /></label>
            <label class="admin-field"><span>DRI</span><input type="number" id="edStatDri" min="25" max="99" value="${curStats.dri ?? 70}" /></label>
            <label class="admin-field"><span>DEF</span><input type="number" id="edStatDef" min="25" max="99" value="${curStats.def ?? 60}" /></label>
            <label class="admin-field"><span>PHY</span><input type="number" id="edStatPhy" min="25" max="99" value="${curStats.phy ?? 70}" /></label>
          </div>

          <div class="admin-grid-3">
            <label class="admin-field">
              <span>Gaya Rambut</span>
              <select id="edHair">${selectedHairOpts}</select>
            </label>
            <label class="admin-field">
              <span>Warna Rambut</span>
              <select id="edHcol">${selectedHcolOpts}</select>
            </label>
            <label class="admin-field">
              <span>Warna Kulit</span>
              <select id="edSkin">${selectedSkinOpts}</select>
            </label>
          </div>

          <button type="submit" class="admin-primary-btn" ${adminState.busy ? 'disabled' : ''}>
            💾 Simpan Edit Pemain &amp; Publish
          </button>
        </form>
      ` : `<div class="admin-empty-hint">Cari pemain di atas, atau klik tombol <strong>✏️ Edit</strong> langsung di daftar skuad / tabel / kartu pemain mana saja.</div>`}
    </div>

    <div class="admin-section-card" style="margin-top:16px;">
      <h3 class="admin-section-title">💵 Edit Uang Kas Semua Klub (Rp Jt)</h3>
      <form id="adminCashForm">
        <div class="admin-cash-list">${cashRows}</div>
        <button type="submit" class="admin-primary-btn" style="margin-top:12px;" ${adminState.busy ? 'disabled' : ''}>
          💾 Simpan Uang Kas Klub &amp; Publish
        </button>
      </form>
    </div>
  `;

  const searchInput = container.querySelector('#edSearchInput');
  const resultsEl = container.querySelector('#edSearchResults');
  searchInput.addEventListener('input', () => {
    const term = searchInput.value.trim().toLowerCase().replace(/^@/, '');
    if (!term) { resultsEl.innerHTML = ''; return; }
    const hits = MARKET_PLAYERS.filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        p.clubName.toLowerCase().includes(term) ||
        (p.tiktok && p.tiktok.toLowerCase().includes(term))
    ).slice(0, 10);
    resultsEl.innerHTML = hits.length
      ? hits.map((p) => `
          <button type="button" class="admin-search-hit" data-edit-id="${p.id}">
            <span class="pos-badge pos-${posGroup(p.pos)}">${p.pos}</span>
            <strong>${escapeHtml(p.name)}</strong>
            <span class="admin-hit-sub">${p.clubEmoji} ${escapeHtml(p.clubName)} · OVR ${p.ovr} · ${formatRupiah(p.value)}</span>
          </button>
        `).join('')
      : '<div class="admin-search-empty">Tidak ada pemain yang cocok.</div>';

    resultsEl.querySelectorAll('[data-edit-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        adminState.selectedEditPlayerId = btn.dataset.editId;
        renderAdminModalBody();
      });
    });
  });

  const editForm = container.querySelector('#adminEditPlayerForm');
  if (editForm && selected) {
    const q = (id) => container.querySelector('#' + id);
    const refreshEditPreview = () => {
      const pos = q('edPos').value;
      const name = q('edName').value.trim() || selected.name;
      const num = q('edNum').value.trim() || '–';
      const ovr = Number(q('edOvr').value) || selected.ovr;
      const val = Number(q('edVal').value) || selected.value;
      const previewPlayer = {
        ...selected,
        name,
        pos,
        number: num,
        look: {
          hair: q('edHair').value,
          hairColor: q('edHcol').value,
          skin: q('edSkin').value,
          accessory: pos === 'GK' ? 'gloves' : 'none',
        },
      };
      q('edAvatarPreview').innerHTML = renderPlayerSVG(previewPlayer, selected.clubColors, { size: 54 });
      q('edPreviewName').textContent = `${name} · ${selected.clubEmoji} ${selected.clubName}`;
      q('edPreviewMeta').textContent = `${pos} #${num} · OVR ${ovr} · ${formatRupiah(val)}`;
    };

    ['edName', 'edPos', 'edNum', 'edOvr', 'edVal', 'edHair', 'edHcol', 'edSkin'].forEach((id) => {
      q(id).addEventListener('input', refreshEditPreview);
      q(id).addEventListener('change', refreshEditPreview);
    });

    const autoBtn = q('edAutoStatsBtn');
    if (autoBtn) {
      autoBtn.addEventListener('click', () => {
        const st = buildStatsForPos(q('edPos').value, Number(q('edOvr').value) || selected.ovr);
        q('edStatPac').value = st.pac;
        q('edStatSho').value = st.sho;
        q('edStatPas').value = st.pas;
        q('edStatDri').value = st.dri;
        q('edStatDef').value = st.def;
        q('edStatPhy').value = st.phy;
      });
    }

    const jumpTrBtn = q('edJumpTransferBtn');
    if (jumpTrBtn) {
      jumpTrBtn.addEventListener('click', () => {
        adminState.selectedTransferPlayerId = selected.id;
        adminState.tab = 'transfer';
        adminState.statusMsg = null;
        renderAdminModalBody();
      });
    }

    editForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = q('edName').value.trim() || selected.name;
      const pos = q('edPos').value;
      const ovr = Math.max(s2?1:50, Math.min(s2?99:95, Number(q('edOvr').value) || selected.ovr));
      const value = Math.max(1, Number(q('edVal').value) || selected.value);
      const trend = q('edTrend').value.trim() || selected.trend || '+1';
      const number = q('edNum').value.trim() || '–';
      const ciri = q('edCiri').value.trim();
      const tiktok = q('edTiktok').value.trim().replace(/^@+/, '');
      const clampStat = (v, fb) => Math.max(25, Math.min(99, Number(v) || fb));
      const stats = {
        pac: clampStat(q('edStatPac').value, curStats.pac ?? 70),
        sho: clampStat(q('edStatSho').value, curStats.sho ?? 70),
        pas: clampStat(q('edStatPas').value, curStats.pas ?? 70),
        dri: clampStat(q('edStatDri').value, curStats.dri ?? 70),
        def: clampStat(q('edStatDef').value, curStats.def ?? 60),
        phy: clampStat(q('edStatPhy').value, curStats.phy ?? 70),
      };
      const look = {
        hair: q('edHair').value,
        hairColor: q('edHcol').value,
        skin: q('edSkin').value,
        accessory: pos === 'GK' ? 'gloves' : 'none',
      };

      await commitAdminUpdates(
        (data) => {
          data.playerEdits[selected.id] = {
            ...(data.playerEdits[selected.id] || {}),
            name,
            pos,
            ovr,
            value,
            trend,
            number,
            ciri,
            tiktok,
            stats,
            look,
          };
        },
        `Admin: Edit ${name} (${pos}, OVR ${ovr}, Rp ${value} Jt)`
      );
    });
  }

  // Cash quick delta buttons
  container.querySelectorAll('[data-cash-delta]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cid = btn.dataset.cashDelta;
      const delta = Number(btn.dataset.delta);
      const inp = container.querySelector(`input[data-cash-club="${cid}"]`);
      if (inp) inp.value = Math.max(0, (Number(inp.value) || 0) + delta);
    });
  });

  const cashForm = container.querySelector('#adminCashForm');
  cashForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const overrides = {};
    container.querySelectorAll('input[data-cash-club]').forEach((inp) => {
      const cid = inp.dataset.cashClub;
      const val = Math.max(0, Number(inp.value) || 0);
      const baseCash = s2 ? CLUBS.find(c=>c.id===cid).cash : BASE_SNAPSHOT && BASE_SNAPSHOT.clubCash ? BASE_SNAPSHOT.clubCash[cid] : null;
      if (val !== baseCash) overrides[cid] = val;
    });
    await commitAdminUpdates(
      (data) => {
        data.clubCashOverrides = s2 ? {...data.clubCashOverrides,...overrides} : overrides;
      },
      'Admin: Update uang kas klub'
    );
  });
}

// ==================== TAB 4: INPUT HASIL PERTANDINGAN ====================
function ensureMatchDraft() {
  if (adminState.matchDraft) return adminState.matchDraft;
  const maxRound = (typeof MATCHES !== 'undefined' && MATCHES.length)
    ? Math.max(...MATCHES.map((m) => Number(m.round) || 1))
    : s2 ? 0 : 1;
  const home = CLUBS[0].id;
  const away = CLUBS[1].id;
  const homeClub = CLUBS.find((c) => c.id === home);
  adminState.matchDraft = {
    round: maxRound + 1,
    home,
    away,
    venue: homeClub ? homeClub.stadium.replace(/\s*\(.*?\)\s*$/, '') : '',
    hs: 0,
    as: 0,
    homeGoals: [],
    awayGoals: [],
    motmKey: '',
    note: '',
    autoTagCiri: true,
  };
  return adminState.matchDraft;
}

function renderMatchTab(container) {
  const d = ensureMatchDraft();
  const homeClub = CLUBS.find((c) => c.id === d.home) || CLUBS[0];
  const awayClub = CLUBS.find((c) => c.id === d.away) || CLUBS[1];

  const clubOpts = (selId, disableId) =>
    CLUBS.map((c) => `<option value="${c.id}" ${c.id === selId ? 'selected' : ''} ${c.id === disableId ? 'disabled' : ''}>${c.emoji} ${escapeHtml(c.name)}</option>`).join('');

  const playerOpts = (clubObj, selName, includeEmpty) =>
    (includeEmpty ? '<option value="">— Tanpa Assist —</option>' : '') +
    clubObj.players
      .map((p) => `<option value="${escapeHtml(p.name)}" ${p.name === selName ? 'selected' : ''}>${escapeHtml(p.name)} (${p.pos}${p.number !== '–' ? ' #' + p.number : ''})</option>`)
      .join('');

  const renderGoalRows = (side, list, clubObj) => {
    if (!list.length) return `<div class="admin-mini-empty">Belum ada gol ${escapeHtml(clubObj.name)}.</div>`;
    return list.map((g, idx) => `
      <div class="admin-goal-row">
        <select data-goal-side="${side}" data-goal-idx="${idx}" data-goal-field="player">
          ${playerOpts(clubObj, g.player, false)}
        </select>
        <input type="text" class="admin-min-inp" data-goal-side="${side}" data-goal-idx="${idx}" data-goal-field="min" value="${escapeHtml(g.min)}" placeholder="23'" maxlength="6" />
        <select data-goal-side="${side}" data-goal-idx="${idx}" data-goal-field="assist">
          ${playerOpts(clubObj, g.assist || '', true)}
        </select>
        <button type="button" class="admin-danger-btn" data-goal-del="${side}" data-goal-idx="${idx}" title="Hapus gol">✕</button>
      </div>
    `).join('');
  };

  const motmOptions = `
    <option value="">— Pilih Man of the Match (opsional) —</option>
    <optgroup label="${escapeHtml(homeClub.name)}">
      ${homeClub.players.map((p) => {
        const k = `${homeClub.id}|${p.name}`;
        return `<option value="${escapeHtml(k)}" ${d.motmKey === k ? 'selected' : ''}>${escapeHtml(p.name)} (${p.pos})</option>`;
      }).join('')}
    </optgroup>
    <optgroup label="${escapeHtml(awayClub.name)}">
      ${awayClub.players.map((p) => {
        const k = `${awayClub.id}|${p.name}`;
        return `<option value="${escapeHtml(k)}" ${d.motmKey === k ? 'selected' : ''}>${escapeHtml(p.name)} (${p.pos})</option>`;
      }).join('')}
    </optgroup>
  `;

  container.innerHTML = `
    <form id="adminMatchForm" class="admin-form">
      <div class="admin-section-card">
        <h3 class="admin-section-title">⚽ Input Hasil Pertandingan Baru</h3>
        <div class="admin-grid-3">
          <label class="admin-field">
            <span>Pekan</span>
            <input type="number" id="mRound" min="1" max="50" value="${d.round}" required />
          </label>
          <label class="admin-field">
            <span>Tuan Rumah</span>
            <select id="mHome">${clubOpts(d.home, d.away)}</select>
          </label>
          <label class="admin-field">
            <span>Tim Tamu</span>
            <select id="mAway">${clubOpts(d.away, d.home)}</select>
          </label>
        </div>

        <div class="admin-grid-3" style="margin-top:10px;">
          <label class="admin-field">
            <span>Stadion</span>
            <input type="text" id="mVenue" value="${escapeHtml(d.venue)}" required />
          </label>
          <label class="admin-field">
            <span>Skor ${escapeHtml(homeClub.shortName)}</span>
            <input type="number" id="mHs" min="0" max="30" value="${d.hs}" required />
          </label>
          <label class="admin-field">
            <span>Skor ${escapeHtml(awayClub.shortName)}</span>
            <input type="number" id="mAs" min="0" max="30" value="${d.as}" required />
          </label>
        </div>
      </div>

      <div class="admin-section-card">
        <div class="admin-goal-head">
          <strong>⚽ Gol &amp; Assist · ${homeClub.emoji} ${escapeHtml(homeClub.name)}</strong>
          <button type="button" class="admin-ghost-btn" id="mAddHomeGoal">+ Tambah Gol</button>
        </div>
        <div class="admin-goal-list">${renderGoalRows('home', d.homeGoals, homeClub)}</div>

        <div class="admin-goal-head" style="margin-top:14px;">
          <strong>⚽ Gol &amp; Assist · ${awayClub.emoji} ${escapeHtml(awayClub.name)}</strong>
          <button type="button" class="admin-ghost-btn" id="mAddAwayGoal">+ Tambah Gol</button>
        </div>
        <div class="admin-goal-list">${renderGoalRows('away', d.awayGoals, awayClub)}</div>
      </div>

      <div class="admin-section-card">
        <div class="admin-grid-2">
          <label class="admin-field">
            <span>⭐ Man of the Match (MOTM)</span>
            <select id="mMotm">${motmOptions}</select>
          </label>
          <label class="admin-field">
            <span>Catatan Pertandingan</span>
            <input type="text" id="mNote" value="${escapeHtml(d.note)}" placeholder="mis. Comeback dramatis babak kedua!" />
          </label>
        </div>
        <label class="admin-checkbox" style="margin-top:10px;">
          <input type="checkbox" id="mAutoTag" ${d.autoTagCiri ? 'checked' : ''} />
          <span>Otomatis tambahkan catatan gol, assist &amp; MOTM ke kartu pemain</span>
        </label>
      </div>

      <button type="submit" class="admin-primary-btn" ${adminState.busy ? 'disabled' : ''}>
        💾 Simpan Hasil Pertandingan &amp; Update Klasemen
      </button>
    </form>
  `;

  const q = (id) => container.querySelector('#' + id);
  q('mRound').addEventListener('input', () => { d.round = Math.max(1, Number(q('mRound').value) || 1); });
  q('mVenue').addEventListener('input', () => { d.venue = q('mVenue').value; });
  q('mHs').addEventListener('input', () => { d.hs = Math.max(0, Number(q('mHs').value) || 0); });
  q('mAs').addEventListener('input', () => { d.as = Math.max(0, Number(q('mAs').value) || 0); });
  q('mMotm').addEventListener('change', () => { d.motmKey = q('mMotm').value; });
  q('mNote').addEventListener('input', () => { d.note = q('mNote').value; });
  q('mAutoTag').addEventListener('change', () => { d.autoTagCiri = q('mAutoTag').checked; });

  q('mHome').addEventListener('change', () => {
    d.home = q('mHome').value;
    const hc = CLUBS.find((c) => c.id === d.home);
    if (hc) d.venue = hc.stadium.replace(/\s*\(.*?\)\s*$/, '');
    d.homeGoals = [];
    d.hs = 0;
    d.motmKey = '';
    renderAdminModalBody();
  });
  q('mAway').addEventListener('change', () => {
    d.away = q('mAway').value;
    d.awayGoals = [];
    d.as = 0;
    d.motmKey = '';
    renderAdminModalBody();
  });

  q('mAddHomeGoal').addEventListener('click', () => {
    const defP = homeClub.players[0] ? homeClub.players[0].name : '';
    d.homeGoals.push({ player: defP, min: `${Math.min(89, 15 + d.homeGoals.length * 17)}'`, assist: '' });
    d.hs = Math.max(d.hs, d.homeGoals.length);
    renderAdminModalBody();
  });
  q('mAddAwayGoal').addEventListener('click', () => {
    const defP = awayClub.players[0] ? awayClub.players[0].name : '';
    d.awayGoals.push({ player: defP, min: `${Math.min(89, 20 + d.awayGoals.length * 17)}'`, assist: '' });
    d.as = Math.max(d.as, d.awayGoals.length);
    renderAdminModalBody();
  });

  container.querySelectorAll('[data-goal-side]').forEach((inp) => {
    const syncGoal = () => {
      const side = inp.dataset.goalSide;
      const idx = Number(inp.dataset.goalIdx);
      const field = inp.dataset.goalField;
      const arr = side === 'home' ? d.homeGoals : d.awayGoals;
      if (arr[idx]) arr[idx][field] = inp.value;
    };
    inp.addEventListener('change', syncGoal);
    inp.addEventListener('input', syncGoal);
  });

  container.querySelectorAll('[data-goal-del]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const side = btn.dataset.goalDel;
      const idx = Number(btn.dataset.goalIdx);
      if (side === 'home') {
        d.homeGoals.splice(idx, 1);
        d.hs = d.homeGoals.length;
      } else {
        d.awayGoals.splice(idx, 1);
        d.as = d.awayGoals.length;
      }
      renderAdminModalBody();
    });
  });

  q('adminMatchForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    if (d.home === d.away) {
      setAdminStatus('err', '❌ Tuan rumah dan tim tamu tidak boleh klub yang sama.');
      renderAdminModalBody();
      return;
    }
    const cleanMin = (m) => {
      const s = String(m || '').trim();
      if (!s) return "45'";
      return s.endsWith("'") ? s : `${s}'`;
    };
    const normGoals = (arr) => arr
      .filter((g) => g.player)
      .map((g) => {
        const out = { player: g.player, min: cleanMin(g.min) };
        if (g.assist && g.assist !== g.player) out.assist = g.assist;
        return out;
      });
    let motm = null;
    if (d.motmKey && d.motmKey.includes('|')) {
      const [club, player] = d.motmKey.split('|');
      motm = { club, player };
    }

    const matchObj = {
      id: 'm-' + Date.now().toString(36),
      round: Math.max(1, Number(d.round) || 1),
      home: d.home,
      away: d.away,
      hs: Math.max(0, Number(d.hs) || 0),
      as: Math.max(0, Number(d.as) || 0),
      venue: d.venue.trim() || homeClub.stadium,
      goals: {
        home: normGoals(d.homeGoals),
        away: normGoals(d.awayGoals),
      },
      note: d.note.trim() || `${homeClub.name} ${d.hs}-${d.as} ${awayClub.name} (Pekan ${d.round}).`,
      autoTagCiri: d.autoTagCiri,
    };
    if (motm) matchObj.motm = motm;

    const ok = await commitAdminUpdates(
      (data) => {
        data.addedMatches.push(matchObj);
      },
      `Admin: Pekan ${matchObj.round} ${homeClub.name} ${matchObj.hs}-${matchObj.as} ${awayClub.name}`
    );
    if (ok) {
      adminState.matchDraft = null;
    }
  });
}

// ==================== TAB 5: KARTU & CEDERA ====================
function renderDisciplineTab(container) {
  const flagged = ALL_PLAYERS.filter((p) => p.injury || p.redCard || p.yellowCards > 0);
  const selected = adminState.selectedDisciplinePlayerId
    ? ALL_PLAYERS.find((p) => p.id === adminState.selectedDisciplinePlayerId)
    : null;

  const clubOpts =
    `<option value="all">Semua Klub (8)</option>` +
    CLUBS.map((c) => `<option value="${c.id}" ${adminState.disciplineClubFilter === c.id ? 'selected' : ''}>${c.emoji} ${escapeHtml(c.name)}</option>`).join('');

  const flaggedHtml = flagged.length
    ? flagged.map((p) => `
        <button type="button" class="admin-flag-chip" data-pick-disc="${p.id}">
          <strong>${escapeHtml(p.name)}</strong>
          <span>${p.clubShort}</span>
          ${p.injury ? `<span class="mini-tag injury-tag">🩹 ${escapeHtml(p.injury.slice(0, 22))}</span>` : ''}
          ${p.redCard ? `<span class="mini-tag redcard-tag">🟥 ${escapeHtml(p.redCard.slice(0, 18))}</span>` : ''}
          ${p.yellowCards > 0 ? `<span class="mini-tag yellowcard-tag">🟨 ${p.yellowCards}</span>` : ''}
        </button>
      `).join('')
    : '<div class="admin-mini-empty">Tidak ada pemain yang cedera atau terkena kartu saat ini.</div>';

  container.innerHTML = `
    <div class="admin-section-card">
      <h3 class="admin-section-title">🚨 Daftar Pemain Cedera &amp; Kartu Saat Ini (${flagged.length})</h3>
      <div class="admin-flag-list">${flaggedHtml}</div>
    </div>

    <div class="admin-section-card" style="margin-top:14px;">
      <h3 class="admin-section-title">🩹 Kelola Kartu Kuning/Merah &amp; Cedera Pemain</h3>
      <div class="admin-grid-2">
        <label class="admin-field">
          <span>Filter Klub</span>
          <select id="discClubFilter">${clubOpts}</select>
        </label>
        <label class="admin-field">
          <span>Cari Pemain Klub</span>
          <input type="text" id="discSearchInput" placeholder="Ketik nama pemain (mis. Fizz, Jiyad, Cecep)..." autocomplete="off" />
        </label>
      </div>
      <div class="admin-search-results" id="discSearchResults" style="margin-top:8px;"></div>

      ${selected ? `
        <form id="adminDisciplineForm" class="admin-selected-box" style="margin-top:12px;">
          <div class="admin-preview-card" style="margin-bottom:12px;">
            ${renderPlayerSVG(selected, selected.clubColors, { size: 48 })}
            <div>
              <div class="admin-preview-name">${escapeHtml(selected.name)} · ${selected.clubEmoji} ${escapeHtml(selected.clubName)}</div>
              <div class="admin-preview-meta">${selected.pos} #${escapeHtml(selected.number || '–')} · OVR ${selected.ovr} · ${selected.role === 'starter' ? 'Starting XI' : 'Cadangan'}</div>
            </div>
          </div>

          <label class="admin-field">
            <span>🩹 Cedera &amp; Lama Absen (kosongkan jika sudah pulih)</span>
            <input type="text" id="discInjury" value="${escapeHtml(selected.injury || '')}" placeholder="mis. Cedera hamstring · absen 3 minggu" />
          </label>
          <div class="admin-preset-row">
            <button type="button" class="admin-mini-btn" data-inj-preset="">✅ Pulih</button>
            <button type="button" class="admin-mini-btn" data-inj-preset="Absen 2 minggu">2 Minggu</button>
            <button type="button" class="admin-mini-btn" data-inj-preset="Absen 1 bulan">1 Bulan</button>
            <button type="button" class="admin-mini-btn" data-inj-preset="Absen 3 bulan">3 Bulan</button>
            <button type="button" class="admin-mini-btn" data-inj-preset="Cedera parah · absen 6 bulan">6 Bulan</button>
          </div>

          <div class="admin-grid-2" style="margin-top:12px;">
            <label class="admin-field">
              <span>🟨 Kartu Kuning</span>
              <div class="admin-cash-controls">
                <button type="button" class="admin-mini-btn" id="discYcMinus">-1</button>
                <input type="number" id="discYellow" class="admin-cash-input" min="0" max="20" value="${selected.yellowCards || 0}" />
                <button type="button" class="admin-mini-btn" id="discYcPlus">+1</button>
              </div>
            </label>
            <label class="admin-field">
              <span>🟥 Kartu Merah / Skorsing (kosongkan jika bebas)</span>
              <input type="text" id="discRed" value="${escapeHtml(selected.redCard || '')}" placeholder="mis. Skorsing 1 laga" />
            </label>
          </div>
          <div class="admin-preset-row">
            <button type="button" class="admin-mini-btn" data-red-preset="">✅ Bebas Skorsing</button>
            <button type="button" class="admin-mini-btn" data-red-preset="Kartu merah · skorsing 1 laga">🟥 Skorsing 1 Laga</button>
            <button type="button" class="admin-mini-btn" data-red-preset="Kartu merah langsung · skorsing 2 laga">🟥 Skorsing 2 Laga</button>
          </div>

          <div class="admin-rule-note">
            ⚠️ Pemain dengan status <strong>🩹 Cedera</strong> atau <strong>🟥 Skorsing</strong> otomatis diberi label di seluruh website dan <strong>tidak bisa masuk Starting XI</strong> (otomatis digantikan cadangan terbaik).
          </div>

          <button type="submit" class="admin-primary-btn" style="margin-top:10px;" ${adminState.busy ? 'disabled' : ''}>
            💾 Simpan Status Kartu &amp; Cedera
          </button>
        </form>
      ` : `<div class="admin-empty-hint" style="margin-top:10px;">Klik salah satu pemain di atas atau cari nama pemain klub untuk mengatur cedera &amp; kartu.</div>`}
    </div>
  `;

  container.querySelectorAll('[data-pick-disc]').forEach((btn) => {
    btn.addEventListener('click', () => {
      adminState.selectedDisciplinePlayerId = btn.dataset.pickDisc;
      renderAdminModalBody();
    });
  });

  const clubSel = container.querySelector('#discClubFilter');
  const searchInp = container.querySelector('#discSearchInput');
  const resEl = container.querySelector('#discSearchResults');

  const renderDiscHits = () => {
    const cid = clubSel.value;
    const term = searchInp.value.trim().toLowerCase().replace(/^@/, '');
    if (!term && cid === 'all') { resEl.innerHTML = ''; return; }
    const hits = ALL_PLAYERS.filter((p) => {
      if (cid !== 'all' && p.clubId !== cid) return false;
      if (!term) return true;
      return p.name.toLowerCase().includes(term) || p.clubName.toLowerCase().includes(term) || (p.tiktok||"").toLowerCase().includes(term);
    }).slice(0, 12);
    resEl.innerHTML = hits.length
      ? hits.map((p) => `
          <button type="button" class="admin-search-hit" data-pick-disc="${p.id}">
            <span class="pos-badge pos-${posGroup(p.pos)}">${p.pos}</span>
            <strong>${escapeHtml(p.name)}</strong>
            <span class="admin-hit-sub">${p.clubEmoji} ${escapeHtml(p.clubName)} ${playerStatusIcons(p)}</span>
          </button>
        `).join('')
      : '<div class="admin-search-empty">Tidak ada pemain yang cocok.</div>';

    resEl.querySelectorAll('[data-pick-disc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        adminState.selectedDisciplinePlayerId = btn.dataset.pickDisc;
        renderAdminModalBody();
      });
    });
  };

  clubSel.addEventListener('change', () => { adminState.disciplineClubFilter = clubSel.value; renderDiscHits(); });
  searchInp.addEventListener('input', renderDiscHits);
  if (adminState.disciplineClubFilter !== 'all') renderDiscHits();

  const form = container.querySelector('#adminDisciplineForm');
  if (form && selected) {
    const injInp = container.querySelector('#discInjury');
    const redInp = container.querySelector('#discRed');
    const ycInp = container.querySelector('#discYellow');

    container.querySelectorAll('[data-inj-preset]').forEach((b) => {
      b.addEventListener('click', () => { injInp.value = b.dataset.injPreset; });
    });
    container.querySelectorAll('[data-red-preset]').forEach((b) => {
      b.addEventListener('click', () => { redInp.value = b.dataset.redPreset; });
    });
    container.querySelector('#discYcMinus').addEventListener('click', () => {
      ycInp.value = Math.max(0, (Number(ycInp.value) || 0) - 1);
    });
    container.querySelector('#discYcPlus').addEventListener('click', () => {
      ycInp.value = Math.min(20, (Number(ycInp.value) || 0) + 1);
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const injury = injInp.value.trim();
      const redCard = redInp.value.trim();
      const yellowCards = Math.max(0, Number(ycInp.value) || 0);

      await commitAdminUpdates(
        (data) => {
          data.playerDiscipline[selected.id] = {
            name: selected.name,
            club: selected.clubName,
            injury,
            redCard,
            yellowCards,
          };
        },
        `Admin: Update kartu/cedera ${selected.name}`
      );
    });
  }
}

// ==================== TAB 6: EDITOR STARTING XI & FORMASI ====================
function initLineupDraftForClub(clubId) {
  const club = CLUBS.find((c) => c.id === clubId) || CLUBS[0];
  const numbers = {};
  club.players.forEach((p) => { numbers[p.id] = p.number || '–'; });
  adminState.lineupSwapPick = null;
  adminState.lineupDraft = {
    clubId: club.id,
    formation: club.formation,
    starters: club.starters.map((p) => p.id),
    subs: club.subs.map((p) => p.id),
    numbers,
  };
  return adminState.lineupDraft;
}

function findDuplicateJerseyNumbers(club, numbersMap) {
  const buckets = new Map();
  club.players.forEach((p) => {
    let raw = String(numbersMap[p.id] ?? p.number ?? '').trim();
    if(s2 && /^\d+$/.test(raw)) raw = String(Number(raw));
    if (!raw || raw === '–' || raw === '-') return;
    if (!buckets.has(raw)) buckets.set(raw, []);
    buckets.get(raw).push(p);
  });
  const dups = [];
  buckets.forEach((players, num) => {
    if (players.length > 1) dups.push({ num, players });
  });
  return dups;
}

function renderLineupTab(container) {
  if (!adminState.lineupDraft) initLineupDraftForClub(s2 ? adminState.preferredClubId || CLUBS[0].id : state.activeClubId || CLUBS[0].id);
  const d = adminState.lineupDraft;
  const club = CLUBS.find((c) => c.id === d.clubId) || CLUBS[0];
  const byId = Object.fromEntries(club.players.map((p) => [p.id, p]));

  // Keep draft synced if squad changed
  const validStarters = d.starters.filter((id) => byId[id]);
  const validSubs = d.subs.filter((id) => byId[id] && !validStarters.includes(id));
  club.players.forEach((p) => {
    if (!validStarters.includes(p.id) && !validSubs.includes(p.id)) validSubs.push(p.id);
    if (d.numbers[p.id] === undefined) d.numbers[p.id] = p.number || '–';
  });
  d.starters = validStarters;
  d.subs = validSubs;

  const slotLabels = FORMATION_SLOTS[d.formation] || FORMATION_SLOTS['4-4-2'];
  const dups = findDuplicateJerseyNumbers(club, d.numbers);
  const dupNums = new Set(dups.map((x) => x.num));

  const clubOpts = CLUBS.map((c) => `<option value="${c.id}" ${c.id === club.id ? 'selected' : ''}>${c.emoji} ${escapeHtml(c.name)}</option>`).join('');
  const formOpts = Object.keys(FORMATIONS).map((f) => `<option value="${f}" ${f === d.formation ? 'selected' : ''}>${f}</option>`).join('');

  const dupBanner = dups.length
    ? `<div class="admin-status err">⚠️ <strong>Nomor punggung dobel terdeteksi:</strong> ${dups.map((x) => `#${escapeHtml(x.num)} (${x.players.map((p) => escapeHtml(p.name)).join(' & ')})`).join(' · ')}. Ubah salah satu nomor di bawah sebelum simpan!</div>`
    : `<div class="admin-status ok" style="padding:7px 12px;font-size:0.78rem;">✅ Tidak ada nomor punggung dobel di ${escapeHtml(club.name)}.</div>`;

  const renderPlayerRow = (pid, slot, idx) => {
    const p = byId[pid];
    if (!p) return '';
    const absent = isPlayerUnavailable(p);
    const numVal = String(d.numbers[pid] ?? p.number ?? '–').trim();
    const isDup = dupNums.has(s2 && /^\d+$/.test(numVal) ? String(Number(numVal)) : numVal);
    const isPicked = adminState.lineupSwapPick && adminState.lineupSwapPick.slot === slot && adminState.lineupSwapPick.index === idx;
    const slotTag = slot === 'xi' ? `<span class="xi-slot-pill">${idx + 1}. ${slotLabels[idx] || p.pos}</span>` : `<span class="xi-slot-pill sub">SUB</span>`;

    return `
      <div class="xi-row ${absent ? 'locked' : ''} ${isPicked ? 'picked' : ''}"
           draggable="${!absent}"
           data-xi-slot="${slot}"
           data-xi-index="${idx}"
           data-xi-pid="${pid}">
        <span class="xi-drag-handle" title="${absent ? 'Absen · tidak bisa masuk XI' : 'Seret untuk pindah posisi'}">${absent ? '🔒' : '⋮⋮'}</span>
        ${slotTag}
        <span class="pos-badge pos-${posGroup(p.pos)}" style="font-size:0.66rem;padding:2px 6px;">${p.pos}</span>
        <div class="xi-player-info">
          <strong>${escapeHtml(p.name)}</strong>
          <small>OVR ${p.ovr}${p.injury ? ` · 🩹 ${escapeHtml(p.injury)}` : ''}${p.redCard ? ` · 🟥 ${escapeHtml(p.redCard)}` : ''}</small>
        </div>
        <input type="text" class="xi-num-input ${isDup ? 'is-dup' : ''}" data-xi-num="${pid}" value="${escapeHtml(numVal)}" maxlength="3" title="Nomor punggung" />
        ${absent
          ? `<span class="xi-lock-tag">Absen</span>`
          : (slot === 'sub' && d.starters.length < 11
            ? `<button type="button" class="admin-mini-btn active" data-xi-promote="${idx}" title="Masukkan ke slot XI yang kosong">+ XI</button>`
            : `<button type="button" class="admin-mini-btn ${isPicked ? 'active' : ''}" data-xi-swap="${slot}:${idx}">${isPicked ? 'Batal' : (adminState.lineupSwapPick ? '⇄ Ke sini' : '⇄')}</button>`)
        }
      </div>
    `;
  };

  container.innerHTML = `
    <div class="admin-form">
      <div class="admin-grid-2">
        <label class="admin-field">
          <span>Pilih Klub</span>
          <select id="luClubSel">${clubOpts}</select>
        </label>
        <label class="admin-field">
          <span>Formasi Resmi</span>
          <select id="luFormSel">${formOpts}</select>
        </label>
      </div>

      ${dupBanner}
      ${s2&&dups.length?'<button type="button" id="suggestShirts" class="admin-ghost-btn">Usulkan nomor yang kosong</button><p>Nomor baru hanya diterapkan setelah kamu menyimpan Starting XI.</p>':''}

      <div class="admin-rule-note" style="margin-top:0;">
        💡 <strong>Seret (drag &amp; drop)</strong> pemain untuk tukar posisi, atau di HP klik tombol <strong>⇄</strong> lalu klik slot tujuan. Nomor punggung bisa langsung diedit di kolom kanan.
      </div>

      <div class="xi-editor-grid">
        <div class="admin-section-card">
          <h3 class="admin-section-title">🟢 Starting XI (${d.starters.length}/11 · ${d.formation})</h3>
          <div class="xi-list" id="xiStartersList">
            ${d.starters.map((pid, idx) => renderPlayerRow(pid, 'xi', idx)).join('')}
          </div>
        </div>

        <div class="admin-section-card">
          <h3 class="admin-section-title">🪑 Bangku Cadangan (${d.subs.length})</h3>
          <div class="xi-list" id="xiSubsList">
            ${d.subs.map((pid, idx) => renderPlayerRow(pid, 'sub', idx)).join('')}
          </div>
        </div>
      </div>

      <button type="button" class="admin-primary-btn" id="luSaveBtn" ${adminState.busy || dups.length > 0 || d.starters.length !== 11 ? 'disabled' : ''}>
        💾 Simpan Formasi, Starting XI &amp; Nomor Punggung ke Website
      </button>
    </div>
  `;

  const doSwap = (from, to) => {
    if (from.slot === to.slot && from.index === to.index) return;
    const fromId = from.slot === 'xi' ? d.starters[from.index] : d.subs[from.index];
    const toId = to.slot === 'xi' ? d.starters[to.index] : d.subs[to.index];
    if ((to.slot === 'xi' && isPlayerUnavailable(byId[fromId])) || (from.slot === 'xi' && isPlayerUnavailable(byId[toId]))) {
      setAdminStatus('err', '❌ Pemain yang cedera (🩹) atau kartu merah (🟥) tidak bisa dimasukkan ke Starting XI!');
      renderAdminModalBody();
      return;
    }
    if (from.slot === 'xi') d.starters[from.index] = toId; else d.subs[from.index] = toId;
    if (to.slot === 'xi') d.starters[to.index] = fromId; else d.subs[to.index] = fromId;
    adminState.lineupSwapPick = null;
    adminState.statusMsg = null;
    renderAdminModalBody();
  };

  container.querySelector('#luClubSel').addEventListener('change', (e) => {
    initLineupDraftForClub(e.target.value);
    adminState.statusMsg = null;
    renderAdminModalBody();
  });
  container.querySelector('#luFormSel').addEventListener('change', (e) => {
    d.formation = e.target.value;
    renderAdminModalBody();
  });

  const suggest=container.querySelector('#suggestShirts');
  if(suggest)suggest.onclick=()=>{
    const used=new Set(Object.values(d.numbers).map(Number));
    const available=Array.from({length:99},(_,i)=>i+1).filter(n=>!used.has(n));
    for(const {players} of dups){
      const ordered=[...players].sort((a,b)=>Number(d.starters.includes(b.id))-Number(d.starters.includes(a.id)));
      for(const p of ordered.slice(1))if(available.length)d.numbers[p.id]=String(available.shift());
    }
    setAdminStatus('info','Periksa nomor usulan sebelum menyimpan. Data publik belum berubah.');
    renderAdminModalBody();
  };

  // Live jersey number editing + duplicate re-check
  container.querySelectorAll('[data-xi-num]').forEach((inp) => {
    inp.addEventListener('change', () => {
      d.numbers[inp.dataset.xiNum] = inp.value.trim() || '–';
      renderAdminModalBody();
    });
  });

  // Promote sub directly into XI if there are fewer than 11 starters
  container.querySelectorAll('[data-xi-promote]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.xiPromote);
      const pid = d.subs[idx];
      if (!pid || d.starters.length >= 11 || isPlayerUnavailable(byId[pid])) return;
      d.subs.splice(idx, 1);
      d.starters.push(pid);
      adminState.lineupSwapPick = null;
      adminState.statusMsg = null;
      renderAdminModalBody();
    });
  });

  // Tap-to-swap (great on mobile!)
  container.querySelectorAll('[data-xi-swap]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [slot, idxStr] = btn.dataset.xiSwap.split(':');
      const cur = { slot, index: Number(idxStr) };
      if (!adminState.lineupSwapPick) {
        adminState.lineupSwapPick = cur;
        renderAdminModalBody();
      } else if (adminState.lineupSwapPick.slot === cur.slot && adminState.lineupSwapPick.index === cur.index) {
        adminState.lineupSwapPick = null;
        renderAdminModalBody();
      } else {
        doSwap(adminState.lineupSwapPick, cur);
      }
    });
  });

  // HTML5 Drag & Drop (desktop)
  let dragFrom = null;
  container.querySelectorAll('.xi-row[draggable="true"]').forEach((row) => {
    row.addEventListener('dragstart', (e) => {
      dragFrom = { slot: row.dataset.xiSlot, index: Number(row.dataset.xiIndex) };
      row.classList.add('dragging');
      if (e.dataTransfer) e.dataTransfer.effectAllowed = 'move';
    });
    row.addEventListener('dragend', () => {
      row.classList.remove('dragging');
      container.querySelectorAll('.xi-row.drag-over').forEach((r) => r.classList.remove('drag-over'));
    });
  });
  container.querySelectorAll('.xi-row').forEach((row) => {
    row.addEventListener('dragover', (e) => {
      if (!dragFrom || row.classList.contains('locked')) return;
      e.preventDefault();
      row.classList.add('drag-over');
    });
    row.addEventListener('dragleave', () => row.classList.remove('drag-over'));
    row.addEventListener('drop', (e) => {
      e.preventDefault();
      row.classList.remove('drag-over');
      if (!dragFrom || row.classList.contains('locked')) return;
      doSwap(dragFrom, { slot: row.dataset.xiSlot, index: Number(row.dataset.xiIndex) });
      dragFrom = null;
    });
  });

  container.querySelector('#luSaveBtn').addEventListener('click', async () => {
    const checkDups = findDuplicateJerseyNumbers(club, d.numbers);
    if (checkDups.length > 0) {
      setAdminStatus('err', '❌ Masih ada nomor punggung dobel! Rapikan dulu sebelum menyimpan.');
      renderAdminModalBody();
      return;
    }
    const ok = await commitAdminUpdates(
      (data) => {
        data.clubLineupOverrides[club.id] = {
          clubName: club.name,
          formation: d.formation,
          starterOrder: d.starters.slice(),
        };
        club.players.forEach((p) => {
          const newNum = String(d.numbers[p.id] ?? p.number ?? '–').trim() || '–';
          if (newNum !== (p.number || '–')) {
            data.playerEdits[p.id] = {
              ...(data.playerEdits[p.id] || {}),
              name: p.name,
              number: newNum,
            };
          }
        });
      },
      `Admin: Update Starting XI & formasi ${club.name} (${d.formation})`
    );
    if (!s2 && ok && typeof resetLineup === 'function') {
      resetLineup(club);
      renderActiveClub();
    }
  });
}

// ==================== TAB: CUSTOM RUMOR & SAGA OWNER ====================
function renderRumorAdminTab(container) {
  const customMap = (updates && updates.customRumors) || {};
  const selected = adminState.selectedRumorPlayerId
    ? MARKET_PLAYERS.find((p) => p.id === adminState.selectedRumorPlayerId)
    : null;
  const curCustom = selected ? customMap[selected.id] : null;
  const curAuto = selected && typeof rumorInfo === 'function' ? rumorInfo(selected) : null;

  const targetClubId = (curCustom && curCustom.targetClubId) || (curAuto && curAuto.rival && curAuto.rival.id) || (CLUBS.find((c) => !selected || c.id !== selected.clubId)?.id || '');
  const rivalClubId = (curCustom && Array.isArray(curCustom.rivals) && curCustom.rivals[0]) || (curAuto && curAuto.rivals && curAuto.rivals[0] && curAuto.rivals[0].id) || '';
  const heatVal = (curCustom && curCustom.heat) || (curAuto && curAuto.heat) || 3;
  const probVal = (curCustom && curCustom.prob) || (curAuto && curAuto.prob) || 80;
  const feeVal = (curCustom && curCustom.customFee) || '';
  const kickerVal = (curCustom && curCustom.kicker) || (curAuto && curAuto.kicker) || '💣 BREAKING OWNER';
  const headlineVal = (curCustom && curCustom.headline) || (curAuto && curAuto.headline) || '';
  const storyVal = (curCustom && curCustom.story) || (curAuto && curAuto.story) || '';
  const sourceVal = (curCustom && curCustom.source) || (curAuto && curAuto.source) || '🎙️ Fabrizio Warkop · Tier 1';
  const isFeatured = curCustom ? Boolean(curCustom.featured) : true;

  const targetClubOpts = CLUBS
    .filter((c) => !selected || c.id !== selected.clubId)
    .map((c) => `<option value="${c.id}" ${c.id === targetClubId ? 'selected' : ''}>${c.emoji} ${escapeHtml(c.name)}</option>`)
    .join('');
  const rivalClubOpts = `<option value="">— Tanpa klub pesaing —</option>` + CLUBS
    .filter((c) => !selected || c.id !== selected.clubId)
    .map((c) => `<option value="${c.id}" ${c.id === rivalClubId ? 'selected' : ''}>${c.emoji} ${escapeHtml(c.name)}</option>`)
    .join('');

  const customList = Object.entries(customMap);

  container.innerHTML = `
    <div class="admin-section-card">
      <h3 class="admin-section-title">🗞️ Buat / Edit Rumor &amp; Saga Transfer</h3>
      <p class="admin-sub" style="margin-top:0;margin-bottom:10px;">
        Pilih pemain mana saja (Klub atau Free Agent) untuk membuat gosip panas, perang harga, atau pin langsung ke <strong>💣 Saga Utama Pekan Ini</strong> &amp; <strong>Breaking Ticker</strong>!
      </p>

      <div class="admin-search-box">
        <input type="text" id="rmSearchInput" placeholder="Ketik nama pemain / klub / @tiktok..." autocomplete="off" />
        <div id="rmSearchResults" class="admin-search-results"></div>
      </div>

      ${selected ? `
        <div class="admin-picked-card">
          <div class="admin-picked-info">
            <span class="pos-badge pos-${posGroup(selected.pos)}">${selected.pos}</span>
            <strong>${escapeHtml(selected.name)}</strong>
            <span class="admin-picked-sub">${selected.clubEmoji} ${escapeHtml(selected.clubName)} · OVR ${selected.ovr} · ${formatRupiah(selected.value)}</span>
          </div>
          <button type="button" class="admin-ghost-btn" id="rmClearPick">Ganti</button>
        </div>

        <form id="adminRumorForm" class="admin-form" style="margin-top:12px;">
          <div class="admin-grid-2">
            <label class="admin-field">
              <span>Klub Peminat Utama</span>
              <select id="rmTargetClub" required>${targetClubOpts}</select>
            </label>
            <label class="admin-field">
              <span>Klub Pesaing (Perang Harga, opsional)</span>
              <select id="rmRivalClub">${rivalClubOpts}</select>
            </label>
          </div>

          <div class="admin-grid-3">
            <label class="admin-field">
              <span>Level Panas</span>
              <select id="rmHeat">
                <option value="4" ${Number(heatVal) === 4 ? 'selected' : ''}>🚨 HERE WE GO! (Level 4)</option>
                <option value="3" ${Number(heatVal) === 3 ? 'selected' : ''}>🔥🔥🔥 PANAS (Level 3)</option>
                <option value="2" ${Number(heatVal) === 2 ? 'selected' : ''}>🔥🔥 HANGAT (Level 2)</option>
                <option value="1" ${Number(heatVal) === 1 ? 'selected' : ''}>🔥 GOSIP (Level 1)</option>
              </select>
            </label>
            <label class="admin-field">
              <span>Peluang Deal (10–99%)</span>
              <input type="number" id="rmProb" min="10" max="99" value="${probVal}" required />
            </label>
            <label class="admin-field">
              <span>Valuasi Rumor (Rp Jt, opsional)</span>
              <input type="number" id="rmFee" min="1" max="500" value="${feeVal}" placeholder="Otomatis" />
            </label>
          </div>

          <div class="admin-grid-2">
            <label class="admin-field">
              <span>Label Kicker (Badge Atas)</span>
              <input type="text" id="rmKicker" value="${escapeHtml(kickerVal)}" placeholder="mis. 💣 REKOR BURSA / 💔 DRAMA MANTAN" />
            </label>
            <label class="admin-field">
              <span>Sumber Gosip</span>
              <input type="text" id="rmSource" value="${escapeHtml(sourceVal)}" placeholder="mis. 🎙️ Fabrizio Warkop · Tier 1" />
            </label>
          </div>

          <label class="admin-field">
            <span>Headline Seru (tampil di Breaking Ticker &amp; Saga Utama)</span>
            <input type="text" id="rmHeadline" value="${escapeHtml(headlineVal)}" placeholder="mis. Garuda Siap Tikung Cecep Pakai Dana Patungan Lampu Sorot!" required />
          </label>

          <label class="admin-field">
            <span>Cerita / Bocoran Warkop</span>
            <textarea id="rmStory" rows="3" style="width:100%;padding:9px 11px;border-radius:10px;border:1.5px solid #2d3867;background:#0e1329;color:#f8fafc;font-family:inherit;font-size:0.86rem;resize:vertical;" placeholder="Tulis gosip ruang ganti yang seru &amp; lucu..." required>${escapeHtml(storyVal)}</textarea>
          </label>

          <label style="display:flex;align-items:center;gap:8px;font-size:0.84rem;font-weight:700;color:#ffe175;cursor:pointer;">
            <input type="checkbox" id="rmFeatured" ${isFeatured ? 'checked' : ''} />
            <span>⭐ Pin ke <strong>💣 Saga Utama Pekan Ini</strong> &amp; <strong>Breaking Ticker</strong></span>
          </label>

          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:4px;">
            <button type="submit" class="admin-primary-btn" style="flex:1;" ${adminState.busy ? 'disabled' : ''}>
              💾 Publikasikan Rumor
            </button>
            ${curCustom ? `
              <button type="button" class="admin-danger-btn" id="rmDeleteBtn" ${adminState.busy ? 'disabled' : ''}>
                🗑️ Reset ke Otomatis
              </button>
            ` : ''}
          </div>
        </form>
      ` : `<div class="admin-empty-hint">Cari pemain di atas untuk membuat atau mengubah rumor transfernya.</div>`}
    </div>

    ${customList.length ? `
      <div class="admin-section-card" style="margin-top:16px;">
        <h3 class="admin-section-title">📌 Rumor Custom Owner Aktif (${customList.length})</h3>
        <div class="admin-hist-list">
          ${customList.map(([pid, rm]) => {
            const targetClub = CLUBS.find((c) => c.id === rm.targetClubId);
            return `
              <div class="admin-hist-row">
                <div>
                  <strong>${rm.featured ? '⭐ ' : '🗞️ '}${escapeHtml(rm.playerName || pid)} ➜ ${targetClub ? `${targetClub.emoji} ${escapeHtml(targetClub.name)}` : escapeHtml(rm.targetClubId)}</strong>
                  <small>${escapeHtml(rm.headline || rm.story || '')} (${rm.prob || 80}%)</small>
                </div>
                <button type="button" class="admin-ghost-btn" data-pick-rumor="${escapeHtml(pid)}">✏️ Edit</button>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    ` : ''}
  `;

  const searchInput = container.querySelector('#rmSearchInput');
  const resultsEl = container.querySelector('#rmSearchResults');
  searchInput.addEventListener('input', () => {
    const term = searchInput.value.trim().toLowerCase().replace(/^@/, '');
    if (!term) { resultsEl.innerHTML = ''; return; }
    const hits = MARKET_PLAYERS.filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        p.clubName.toLowerCase().includes(term) ||
        (p.tiktok && p.tiktok.toLowerCase().includes(term))
    ).slice(0, 10);
    resultsEl.innerHTML = hits.length
      ? hits.map((p) => `
          <button type="button" class="admin-search-hit" data-rm-id="${p.id}">
            <span class="pos-badge pos-${posGroup(p.pos)}">${p.pos}</span>
            <strong>${escapeHtml(p.name)}</strong>
            <span class="admin-hit-sub">${p.clubEmoji} ${escapeHtml(p.clubName)} · OVR ${p.ovr} · ${formatRupiah(p.value)}</span>
          </button>
        `).join('')
      : '<div class="admin-search-empty">Tidak ada pemain yang cocok.</div>';
    resultsEl.querySelectorAll('[data-rm-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        adminState.selectedRumorPlayerId = btn.dataset.rmId;
        renderAdminModalBody();
      });
    });
  });

  container.querySelectorAll('[data-pick-rumor]').forEach((btn) => {
    btn.addEventListener('click', () => {
      adminState.selectedRumorPlayerId = btn.dataset.pickRumor;
      renderAdminModalBody();
    });
  });

  const clearBtn = container.querySelector('#rmClearPick');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      adminState.selectedRumorPlayerId = null;
      renderAdminModalBody();
    });
  }

  const delBtn = container.querySelector('#rmDeleteBtn');
  if (delBtn && selected) {
    delBtn.addEventListener('click', async () => {
      await commitAdminUpdates(
        (data) => {
          if (data.customRumors) delete data.customRumors[selected.id];
        },
        `Admin: Reset rumor ${selected.name} ke otomatis`
      );
    });
  }

  const form = container.querySelector('#adminRumorForm');
  if (form && selected) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const targetId = container.querySelector('#rmTargetClub').value;
      const rivalId = container.querySelector('#rmRivalClub').value;
      const heat = Number(container.querySelector('#rmHeat').value) || 3;
      const prob = Math.max(10, Math.min(99, Number(container.querySelector('#rmProb').value) || 80));
      const customFeeRaw = container.querySelector('#rmFee').value.trim();
      const customFee = customFeeRaw ? Math.max(1, Number(customFeeRaw)) : null;
      const kicker = container.querySelector('#rmKicker').value.trim() || '💣 BREAKING OWNER';
      const source = container.querySelector('#rmSource').value.trim() || '🎙️ Fabrizio Warkop · Tier 1';
      const headline = container.querySelector('#rmHeadline').value.trim();
      const story = container.querySelector('#rmStory').value.trim();
      const featured = container.querySelector('#rmFeatured').checked;
      const targetClub = CLUBS.find((c) => c.id === targetId);

      await commitAdminUpdates(
        (data) => {
          if (!data.customRumors || typeof data.customRumors !== 'object') data.customRumors = {};
          data.customRumors[selected.id] = {
            playerName: selected.name,
            targetClubId: targetId,
            rivals: rivalId && rivalId !== targetId && rivalId !== selected.clubId ? [rivalId] : [],
            heat,
            prob,
            ...(customFee ? { customFee } : {}),
            kicker,
            source,
            headline,
            story,
            featured,
          };
        },
        `Admin: Update rumor ${selected.name} -> ${targetClub ? targetClub.name : targetId}`
      );
    });
  }
}

// ==================== TAB 7: HISTORY & UNDO ====================
function renderHistoryTab(container) {
  const u = updates || {};
  const added = u.addedPlayers || [];
  const transfers = u.transfers || [];
  const edits = Object.entries(u.playerEdits || {});
  const cashOvr = Object.entries(u.clubCashOverrides || {});
  const matches = u.addedMatches || [];
  const discipline = Object.entries(u.playerDiscipline || {});
  const lineups = Object.entries(u.clubLineupOverrides || {});
  const customRumors = Object.entries(u.customRumors || {});

  const rows = [];
  matches.forEach((m, idx) => {
    const hName = CLUBS.find((c) => c.id === m.home)?.name || m.home;
    const aName = CLUBS.find((c) => c.id === m.away)?.name || m.away;
    rows.push(`
      <div class="admin-hist-row">
        <div>
          <strong>⚽ Pekan ${m.round}: ${escapeHtml(hName)} ${m.hs}–${m.as} ${escapeHtml(aName)}</strong>
          <small>${escapeHtml(m.venue || '')}${m.motm ? ` · ⭐ MOTM: ${escapeHtml(m.motm.player)}` : ''}</small>
        </div>
        <button type="button" class="admin-danger-btn" data-undo-type="match" data-undo-key="${idx}" ${adminState.busy ? 'disabled' : ''}>🗑️ Hapus</button>
      </div>
    `);
  });

  discipline.forEach(([pid, d]) => {
    const tags = [
      d.injury ? `🩹 ${d.injury}` : '',
      d.redCard ? `🟥 ${d.redCard}` : '',
      d.yellowCards > 0 ? `🟨 ${d.yellowCards}` : '',
    ].filter(Boolean).join(' · ') || 'Pulih / Bersih';
    rows.push(`
      <div class="admin-hist-row">
        <div>
          <strong>🩹 Status ${escapeHtml(d.name || pid)}</strong>
          <small>${escapeHtml(tags)}</small>
        </div>
        <button type="button" class="admin-danger-btn" data-undo-type="discipline" data-undo-key="${escapeHtml(pid)}" ${adminState.busy ? 'disabled' : ''}>🗑️ Reset</button>
      </div>
    `);
  });

  lineups.forEach(([cid, lu]) => {
    const cname = CLUBS.find((c) => c.id === cid)?.name || lu.clubName || cid;
    rows.push(`
      <div class="admin-hist-row">
        <div>
          <strong>📋 Starting XI ${escapeHtml(cname)}</strong>
          <small>Formasi ${escapeHtml(lu.formation || '')} · 11 Pemain Inti resmi</small>
        </div>
        <button type="button" class="admin-danger-btn" data-undo-type="lineup" data-undo-key="${escapeHtml(cid)}" ${adminState.busy ? 'disabled' : ''}>🗑️ Reset</button>
      </div>
    `);
  });

  added.forEach((a, idx) => {
    const club = a.targetClubId === 'free-agent' ? 'Free Agent' : (CLUBS.find((c) => c.id === a.targetClubId)?.name || a.targetClubId);
    rows.push(`
      <div class="admin-hist-row">
        <div>
          <strong>➕ Tambah ${escapeHtml(a.player.name)}</strong> (${a.player.pos} · OVR ${a.player.ovr} · ${formatRupiah(a.player.value)})
          <small>Ke ${escapeHtml(club)}</small>
        </div>
        <button type="button" class="admin-danger-btn" data-undo-type="added" data-undo-key="${idx}" ${adminState.busy ? 'disabled' : ''}>🗑️ Hapus</button>
      </div>
    `);
  });

  transfers.forEach((t, idx) => {
    const toName = CLUBS.find((c) => c.id === t.to)?.name || t.to;
    const fromName = t.from === 'free-agent' ? 'Free Agent' : (CLUBS.find((c) => c.id === t.from)?.name || t.from);
    rows.push(`
      <div class="admin-hist-row">
        <div>
          <strong>🔄 Transfer ${escapeHtml(t.playerName || t.playerId)}</strong>
          <small>${escapeHtml(fromName)} ➜ ${escapeHtml(toName)} · ${t.fee > 0 ? formatRupiah(t.fee) : 'Bebas Transfer'}</small>
        </div>
        <button type="button" class="admin-danger-btn" data-undo-type="transfer" data-undo-key="${idx}" ${adminState.busy ? 'disabled' : ''}>🗑️ Batalkan</button>
      </div>
    `);
  });

  edits.forEach(([pid, patch]) => {
    const info = [
      patch.ovr ? `OVR ${patch.ovr}` : '',
      patch.value ? formatRupiah(patch.value) : '',
      patch.number ? `#${patch.number}` : '',
    ].filter(Boolean).join(' · ');
    rows.push(`
      <div class="admin-hist-row">
        <div>
          <strong>✏️ Edit ${escapeHtml(patch.name || pid)}</strong>
          <small>${escapeHtml(info || 'Perubahan profil')}</small>
        </div>
        <button type="button" class="admin-danger-btn" data-undo-type="edit" data-undo-key="${escapeHtml(pid)}" ${adminState.busy ? 'disabled' : ''}>🗑️ Reset</button>
      </div>
    `);
  });

  cashOvr.forEach(([cid, val]) => {
    const cname = CLUBS.find((c) => c.id === cid)?.name || cid;
    rows.push(`
      <div class="admin-hist-row">
        <div>
          <strong>💵 Kas ${escapeHtml(cname)}</strong>
          <small>Diubah jadi ${formatRupiah(val)}</small>
        </div>
        <button type="button" class="admin-danger-btn" data-undo-type="cash" data-undo-key="${escapeHtml(cid)}" ${adminState.busy ? 'disabled' : ''}>🗑️ Reset</button>
      </div>
    `);
  });

  customRumors.forEach(([pid, rm]) => {
    const targetName = CLUBS.find((c) => c.id === rm.targetClubId)?.name || rm.targetClubId;
    rows.push(`
      <div class="admin-hist-row">
        <div>
          <strong>🗞️ Rumor ${escapeHtml(rm.playerName || pid)} ➜ ${escapeHtml(targetName)}</strong>
          <small>${rm.featured ? '⭐ Saga Utama · ' : ''}${escapeHtml(rm.headline || rm.story || '')}</small>
        </div>
        <button type="button" class="admin-danger-btn" data-undo-type="rumor" data-undo-key="${escapeHtml(pid)}" ${adminState.busy ? 'disabled' : ''}>🗑️ Reset</button>
      </div>
    `);
  });

  container.innerHTML = rows.length
    ? `<div class="admin-hist-list">${rows.join('')}</div>`
    : `<div class="admin-empty-hint">Belum ada perubahan tersimpan di ${s2?'Season 2':'<code>admin-updates.json</code>'}. Semua yang kamu tambah/edit dari Panel Admin akan muncul di sini dan bisa di-undo kapan saja.</div>`;

  container.querySelectorAll('[data-undo-type]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const type = btn.dataset.undoType;
      const key = btn.dataset.undoKey;
      await commitAdminUpdates(
        (data) => {
          if (type === 'added') data.addedPlayers.splice(Number(key), 1);
          else if (type === 'transfer') data.transfers.splice(Number(key), 1);
          else if (type === 'edit') delete data.playerEdits[key];
          else if (type === 'cash') delete data.clubCashOverrides[key];
          else if (type === 'match') data.addedMatches.splice(Number(key), 1);
          else if (type === 'discipline') delete data.playerDiscipline[key];
          else if (type === 'lineup') delete data.clubLineupOverrides[key];
          else if (type === 'rumor' && data.customRumors) delete data.customRumors[key];
        },
        `Admin: Undo perubahan (${type})`
      );
    });
  });
}

}
