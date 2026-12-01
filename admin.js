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

const adminState = {
  tab: 'add',
  connectedUser: null,
  busy: false,
  selectedTransferPlayerId: null,
  selectedEditPlayerId: null,
  statusMsg: null, // { type: 'ok' | 'err' | 'info', text: string }
};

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
  return Boolean(getStoredToken());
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
window.isAdminOwner = isAdminOwner;
window.openAdminEditPlayer = openAdminEditPlayer;
window.openAdminTransferPlayer = openAdminTransferPlayer;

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
  const [repoRes, userRes] = await Promise.all([
    fetch(`https://api.github.com/repos/${ADMIN_CFG.owner}/${ADMIN_CFG.repo}`, { headers }),
    fetch('https://api.github.com/user', { headers }),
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
      data: { version: 1, updatedAt: null, addedPlayers: [], transfers: [], playerEdits: {}, clubCashOverrides: {} },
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
    },
  };
}

async function commitAdminUpdates(mutatorFn, commitMessage) {
  const token = getStoredToken();
  if (!token) throw new Error('Belum login token GitHub.');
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
function updateOwnerFloatingPill() {
  let pill = document.getElementById('ownerAdminPill');
  const hasToken = Boolean(getStoredToken());
  if (!hasToken) {
    if (pill) pill.remove();
    return;
  }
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

function openAdminModal() {
  const modal = document.getElementById('adminModal');
  if (!modal) return;
  adminState.connectedUser = getStoredUser() || (getStoredToken() ? ADMIN_CFG.owner : null);
  adminState.statusMsg = null;
  renderAdminModalBody();
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}

function closeAdminModal() {
  const modal = document.getElementById('adminModal');
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  if (location.hash === '#admin') {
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
    if (location.hash === '#admin' || new URLSearchParams(location.search).get('admin') === '1') {
      openAdminModal();
    }
  };
  window.addEventListener('hashchange', checkAdminRoute);
  checkAdminRoute();

  updateOwnerFloatingPill();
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

  const token = getStoredToken();
  if (!token) {
    root.innerHTML = renderLoginView();
    bindLoginEvents(root);
    return;
  }

  const user = adminState.connectedUser || getStoredUser() || ADMIN_CFG.owner;
  const uCount =
    (window.__ADMIN_UPDATES__.addedPlayers || []).length +
    (window.__ADMIN_UPDATES__.transfers || []).length +
    Object.keys(window.__ADMIN_UPDATES__.playerEdits || {}).length +
    Object.keys(window.__ADMIN_UPDATES__.clubCashOverrides || {}).length;

  root.innerHTML = `
    <div class="admin-topbar">
      <div>
        <div class="admin-badge">🔐 OWNER MODE · @${escapeHtml(user)}</div>
        <h2 class="admin-title">Panel Admin TARKAMMARKT</h2>
      </div>
      <div class="admin-topbar-actions">
        <button type="button" class="admin-ghost-btn" id="adminSyncBtn" ${adminState.busy ? 'disabled' : ''} title="Tarik data terbaru dari GitHub">↻ Sync</button>
        <button type="button" class="admin-danger-btn" id="adminLogoutBtn" ${adminState.busy ? 'disabled' : ''}>🚪 Keluar</button>
      </div>
    </div>

    ${renderStatusBanner()}

    <div class="admin-tabs">
      <button type="button" class="admin-tab ${adminState.tab === 'add' ? 'active' : ''}" data-atab="add">➕ Tambah Pemain</button>
      <button type="button" class="admin-tab ${adminState.tab === 'transfer' ? 'active' : ''}" data-atab="transfer">🔄 Transfer / Promosi</button>
      <button type="button" class="admin-tab ${adminState.tab === 'edit' ? 'active' : ''}" data-atab="edit">📈 OVR, Harga &amp; Kas</button>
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
      setStoredToken('', '');
      adminState.connectedUser = null;
      adminState.statusMsg = { type: 'info', text: 'Token sudah dihapus dari browser ini.' };
      updateOwnerFloatingPill();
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
  if (adminState.tab === 'add') {
    renderAddPlayerTab(content);
  } else if (adminState.tab === 'transfer') {
    renderTransferTab(content);
  } else if (adminState.tab === 'edit') {
    renderEditTab(content);
  } else {
    renderHistoryTab(content);
  }
}

// ==================== LOGIN VIEW ====================
function renderLoginView() {
  return `
    <div class="admin-login-box">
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
        adminState.connectedUser = login;
        // Also pull latest admin-updates.json directly from GitHub
        try {
          const { data } = await ghFetchUpdatesFile(token);
          applyAdminUpdates(data);
          rerenderAllViews();
        } catch (syncErr) { /* non-fatal */ }
        updateOwnerFloatingPill();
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
            <input type="text" id="addPeriod" value="Pekan 2" />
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
    const ovr = Math.max(50, Math.min(95, Number(el('addOvr').value) || 74));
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
              <input type="text" id="trPeriod" value="Pekan 2" />
            </label>
            <label class="admin-field">
              <span>Catatan Log Bursa Transfer</span>
              <input type="text" id="trNote" placeholder="mis. Promosi dari Free Agent / transfer resmi" value="${selected.role === 'free' ? `Promosi dari Free Agent${selected.tiktok ? ` (@${selected.tiktok})` : ''}` : ''}" />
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
    const term = q.trim().toLowerCase();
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
      const newOvr = Math.max(50, Math.min(95, Number(container.querySelector('#trNewOvr').value) || selected.ovr));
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
        <span>Cari Pemain (atau klik tombol ✏️ langsung di kartu / tabel pemain)</span>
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
    const term = searchInput.value.trim().toLowerCase();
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
      const ovr = Math.max(50, Math.min(95, Number(q('edOvr').value) || selected.ovr));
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
      const baseCash = BASE_SNAPSHOT && BASE_SNAPSHOT.clubCash ? BASE_SNAPSHOT.clubCash[cid] : null;
      if (val !== baseCash) overrides[cid] = val;
    });
    await commitAdminUpdates(
      (data) => {
        data.clubCashOverrides = overrides;
      },
      'Admin: Update uang kas klub'
    );
  });
}

// ==================== TAB 4: HISTORY & UNDO ====================
function renderHistoryTab(container) {
  const u = window.__ADMIN_UPDATES__ || {};
  const added = u.addedPlayers || [];
  const transfers = u.transfers || [];
  const edits = Object.entries(u.playerEdits || {});
  const cashOvr = Object.entries(u.clubCashOverrides || {});

  const rows = [];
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
    rows.push(`
      <div class="admin-hist-row">
        <div>
          <strong>📈 Edit ${escapeHtml(patch.name || pid)}</strong>
          <small>OVR ${patch.ovr} · ${formatRupiah(patch.value)} (${escapeHtml(patch.trend || '')})</small>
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

  container.innerHTML = rows.length
    ? `<div class="admin-hist-list">${rows.join('')}</div>`
    : `<div class="admin-empty-hint">Belum ada perubahan tersimpan di <code>admin-updates.json</code>. Semua yang kamu tambah/edit dari Panel Admin akan muncul di sini dan bisa di-undo kapan saja.</div>`;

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
        },
        `Admin: Undo perubahan (${type})`
      );
    });
  });
}
