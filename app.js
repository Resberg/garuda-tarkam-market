// TARKAMMARKT · Interactive App Logic

const state = {
  activeView: 'clubs',
  activeClubId: 'garuda-eleven',
  marketSearch: '',
  marketClub: 'all',
  marketRole: 'all',
  marketPos: 'ALL',
  marketSort: 'value-desc',
  transferFilter: 'all',
  frameClub: 'all',
  frameHideNames: true,
};

// ==================== INITIALIZATION ====================
function init() {
  renderHeaderStats();
  populateFilterDropdowns();
  bindNavigation();
  bindMarketFilters();
  bindFrameControls();
  bindModalEvents();
  bindSupportModal();

  renderClubSelector();
  renderActiveClub();
  renderMvpPodium();
  renderMarketTable();
  renderTransferLog();
  bindTransferFilters();
  renderClubRanking();
  renderStandings();
  renderRumorBoard();
  bindRumorFilters();
  renderFrameStage();
}

// ==================== HEADER KPIS ====================
function renderHeaderStats() {
  const totalLeagueVal = CLUBS.reduce((sum, c) => sum + c.totalValue, 0);
  const topPlayer = [...ALL_PLAYERS].sort((a, b) => b.value - a.value)[0];

  document.getElementById('headerStats').innerHTML = `
    <div class="kpi-chip">
      <div class="kpi-label">Total Klub</div>
      <div class="kpi-value">${CLUBS.length} Klub</div>
    </div>
    <div class="kpi-chip">
      <div class="kpi-label">Total Pemain</div>
      <div class="kpi-value">${ALL_PLAYERS.length} Pemain</div>
    </div>
    <div class="kpi-chip">
      <div class="kpi-label">Free Agent</div>
      <div class="kpi-value">${FREE_AGENTS.length} Pemain</div>
    </div>
    <div class="kpi-chip">
      <div class="kpi-label">Valuasi Liga</div>
      <div class="kpi-value">${formatRupiah(totalLeagueVal)}</div>
    </div>
    <div class="kpi-chip">
      <div class="kpi-label">Termahal</div>
      <div class="kpi-value">${topPlayer.name.split(' ')[0]} · ${formatRupiah(topPlayer.value)}</div>
    </div>
  `;
}

function populateFilterDropdowns() {
  const marketClubSelect = document.getElementById('marketClubFilter');
  const frameClubSelect = document.getElementById('frameClubSelect');
  const rumorClubSelect = document.getElementById('rumorClubFilter');

  CLUBS.forEach((club) => {
    const opt1 = document.createElement('option');
    opt1.value = club.id;
    opt1.textContent = `${club.emoji} ${club.name} (${club.players.length})`;
    marketClubSelect.appendChild(opt1);

    const opt2 = document.createElement('option');
    opt2.value = club.id;
    opt2.textContent = `${club.emoji} ${club.name} (${club.players.length} pemain)`;
    frameClubSelect.appendChild(opt2);

    if (rumorClubSelect) {
      const opt3 = document.createElement('option');
      opt3.value = club.id;
      opt3.textContent = `${club.emoji} Diincar ${club.name}`;
      rumorClubSelect.appendChild(opt3);
    }
  });
  const fa = document.createElement('option');
  fa.value = FREE_AGENT_CLUB.id;
  fa.textContent = `${FREE_AGENT_CLUB.emoji} ${FREE_AGENT_CLUB.name} (${FREE_AGENTS.length})`;
  marketClubSelect.appendChild(fa);
}

// ==================== NAVIGATION ====================
function bindNavigation() {
  document.querySelectorAll('.nav-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.view;
      switchView(target);
    });
  });
}

function switchView(viewName) {
  if (viewName === 'free-agent') {
    // the queue is the market table filtered to players without a club
    state.marketClub = FREE_AGENT_CLUB.id;
    document.getElementById('marketClubFilter').value = FREE_AGENT_CLUB.id;
    renderMarketTable();
    document.querySelectorAll('.nav-tab').forEach((btn) => btn.classList.toggle('active', btn.dataset.view === 'free-agent'));
    document.querySelectorAll('.view-section').forEach((sec) => sec.classList.toggle('active', sec.id === 'view-market'));
    state.activeView = 'free-agent';
    return;
  }
  if (viewName === 'market' && state.marketClub === FREE_AGENT_CLUB.id) {
    state.marketClub = 'all';
    document.getElementById('marketClubFilter').value = 'all';
    renderMarketTable();
  }
  state.activeView = viewName;
  document.querySelectorAll('.nav-tab').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.view === viewName);
  });
  document.querySelectorAll('.view-section').forEach((sec) => {
    sec.classList.toggle('active', sec.id === `view-${viewName}`);
  });
}

// ==================== VIEW 1: CLUBS & PITCH ====================
function renderClubSelector() {
  const container = document.getElementById('clubSelector');
  container.innerHTML = CLUBS.map((club) => `
    <button class="club-pill-btn ${club.id === state.activeClubId ? 'active' : ''}"
            data-club-id="${club.id}" role="tab" aria-selected="${club.id === state.activeClubId}">
      ${renderClubCrestSVG(club, 36)}
      <div class="club-pill-meta">
        <div class="club-pill-name">${club.name}</div>
        <div class="club-pill-val">${club.formation} · ${formatRupiah(club.totalValue)}</div>
        <div class="club-pill-cash">💵 Kas ${formatRupiah(club.cash)}</div>
      </div>
    </button>
  `).join('');

  container.querySelectorAll('.club-pill-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeClubId = btn.dataset.clubId;
      renderClubSelector();
      renderActiveClub();
    });
  });
}

function renderActiveClub() {
  const club = CLUBS.find((c) => c.id === state.activeClubId) || CLUBS[0];

  // Club Hero
  const hero = document.getElementById('clubHero');
  hero.style.setProperty('--club-primary', club.colors.primary);

  let extraWidget = '';
  if (club.coach) {
    extraWidget = `
      <div style="display:flex;align-items:center;gap:10px;">
        ${renderCoachSVG(58, club)}
        <div class="tiktok-bubble">
          <div class="tiktok-avatar" style="background:${club.colors.primary}">${club.coach.name.replace("Coach ", "").charAt(0)}</div>
          <div class="tiktok-bubble-body">
            <div class="tiktok-bubble-author">${club.coach.name}${club.coach.tiktok ? ` <span style="font-weight:600;font-size:0.72rem;color:#64748b;">♪ @${club.coach.tiktok}</span>` : ''}</div>
            <div class="tiktok-bubble-text">${club.coach.note}</div>
          </div>
          ${club.coach.likes ? `<div class="tiktok-bubble-heart">❤️ ${club.coach.likes}</div>` : `<div class="tiktok-bubble-heart">🧢</div>`}
        </div>
      </div>
    `;
  }

  hero.innerHTML = `
    <div class="club-hero-left">
      ${renderClubCrestSVG(club, 66)}
      <div>
        <div class="club-hero-title-row">
          <h2 class="club-hero-title">${club.name}</h2>
          <span class="tagline-badge">${club.emoji} "${club.tagline}"</span>
          <span class="formation-pill">${club.formation}</span>
        </div>
        <p class="club-hero-desc">${club.playstyle}</p>
        ${club.assistantCoach ? `<p class="club-hero-desc" style="font-size:0.8rem;color:#ffe175;margin-top:4px;">🧑‍🏫 Asisten pelatih: <strong>${club.assistantCoach.name}</strong> · ${club.assistantCoach.note}</p>` : ''}
        <p class="club-hero-desc" style="font-size:0.78rem;color:#94a3b8;margin-top:4px;">
          🏟️ ${club.stadium} &nbsp;·&nbsp; 📋 ${clubRecord(club)}
        </p>
        ${club.cashNote ? `<p class="club-hero-desc" style="font-size:0.76rem;color:#86efac;margin-top:4px;">💰 ${club.cashNote}</p>` : ''}
      </div>
    </div>
    <div class="club-hero-metrics">
      ${extraWidget}
      <div class="hero-stat-box gold">
        <small>Total Nilai Skuad</small>
        <strong>${formatRupiah(club.totalValue)}</strong>
      </div>
      <div class="hero-stat-box cash">
        <small>Uang Kas Klub</small>
        <strong>${formatRupiah(club.cash)}</strong>
      </div>
      <div class="hero-stat-box">
        <small>Rata-rata OVR</small>
        <strong>${club.avgOvr}</strong>
      </div>
      <div class="hero-stat-box">
        <small>Total Skuad</small>
        <strong>${club.players.length} Pemain</strong>
      </div>
    </div>
  `;

  // Bind optional Acil bubble click
  hero.querySelectorAll('[data-open-player]').forEach((el) => {
    el.addEventListener('click', () => openPlayerModal(el.dataset.openPlayer));
  });

  // Pitch Topbar
  document.getElementById('pitchStadiumSign').textContent = club.stadium;
  document.getElementById('pitchFormationPill').textContent = `Formasi ${club.formation}`;

  // Render Starting XI on Pitch
  const coords = FORMATIONS[club.formation] || FORMATIONS['4-4-2'];
  const pitchEl = document.getElementById('pitchPlayers');
  const lineup = getLineup(club);
  const changed = lineupChanged(club, lineup);
  pitchEl.innerHTML = lineup.starters.map((player, idx) => {
    const pos = coords[idx] || { x: 50, y: 50 };
    return `
      <button class="pitch-token dnd-item ${player.role === 'sub' ? 'sim-in' : ''}" style="left:${pos.x}%; top:${pos.y}%;" data-player-id="${player.id}" data-slot="xi" data-index="${idx}" title="${player.name} (${player.pos}) - ${formatRupiah(player.value)}">
        ${player.newSigning ? '<span class="token-new-tag">NEW</span>' : ''}
        ${renderPlayerSVG(player, club.colors, { size: 54 })}
        <div class="token-plate ${player.newSigning ? 'new-signing' : ''}">
          <div class="token-name">${player.name}</div>
          <div class="token-price">${player.pos} · ${formatRupiah(player.value)}</div>
        </div>
      </button>
    `;
  }).join('');


  // Render Bench (Cadangan)
  const benchEl = document.getElementById('benchSection');
  if (lineup.subs.length > 0) {
    benchEl.innerHTML = `
      <div class="bench-header">
        <span class="bench-title">🪑 Bangku Cadangan (${lineup.subs.length} Pemain)</span>
        <span class="sim-avg">OVR rata-rata XI: <strong>${xiAvg(lineup)}</strong></span>
      </div>
      <div class="sim-bar">
        <span>🔁 <strong>Simulasi:</strong> seret pemain dari lapangan ke cadangan (atau sebaliknya) untuk tukar posisi. Cuma tersimpan di HP/laptop kamu.</span>
        ${changed ? '<button class="sim-reset" id="simReset">↺ Susunan asli</button>' : ''}
      </div>
      <div class="bench-grid">
        ${lineup.subs.map((p, idx) => {
          const absent = isPlayerUnavailable(p);
          return `
          <button class="bench-chip dnd-item ${p.role === 'starter' ? 'sim-out' : ''} ${absent ? 'is-absent' : ''}" data-player-id="${p.id}" data-slot="bench" data-index="${idx}" ${absent ? `title="Tidak bisa masuk XI: ${p.injury || p.redCard}"` : ''}>
            ${renderPlayerSVG(p, club.colors, { size: 38 })}
            <div class="bench-chip-info">
              <div class="bench-chip-name">${p.name} ${p.number !== '–' ? `#${p.number}` : ''} ${playerStatusIcons(p)}</div>
              <div class="bench-chip-sub">${p.pos} · ${formatRupiah(p.value)}</div>
            </div>
          </button>
        `;
        }).join('')}
      </div>
    `;
    const rs = document.getElementById('simReset');
    if (rs) rs.addEventListener('click', () => { resetLineup(club); renderActiveClub(); });
  } else {
    benchEl.innerHTML = `
      <div class="bench-header" style="margin-bottom:0;">
        <span class="bench-title">📢 Open Trial Komentar Masih Dibuka!</span>
        <span style="font-size:0.78rem;color:#cbd5e1;">Komen posisi lu di @garudafc.id untuk masuk skuad</span>
      </div>
    `;
  }

  bindLineupDnD(club, [pitchEl, benchEl]);

  // Render Club Roster List
  document.getElementById('rosterCountPill').textContent = `${club.players.length} Pemain`;
  const listEl = document.getElementById('clubRosterList');
  listEl.innerHTML = club.players.map((p) => {
    const grp = posGroup(p.pos);
    return `
      <div class="roster-row" data-player-id="${p.id}">
        <span class="pos-badge pos-${grp}">${p.pos}</span>
        ${renderPlayerSVG(p, club.colors, { size: 38 })}
        <div style="min-width:0;">
          <div class="roster-player-name">
            <span>${p.name}</span>
            ${p.number !== '–' ? `<span style="color:#94a3b8;font-size:0.78rem;">#${p.number}</span>` : ''}
            ${p.role === 'sub' ? '<span class="mini-tag sub">Cadangan</span>' : ''}${playerStatusBadges(p)}
            ${p.newSigning ? '<span class="mini-tag new">New Signing</span>' : ''}
            ${p.claimedOvr ? `<span class="mini-tag claim">Klaim OVR ${p.claimedOvr}</span>` : ''}
          </div>
          <div class="roster-ciri" title="${p.ciri}">${p.ciri}</div>
        </div>
        <div class="roster-price-col">
          <div class="price-tag">${formatRupiah(p.value)}</div>
          <div class="ovr-small">OVR ${p.ovr}</div>
        </div>
      </div>
    `;
  }).join('');

  listEl.querySelectorAll('.roster-row').forEach((row) => {
    row.addEventListener('click', () => openPlayerModal(row.dataset.playerId));
  });
}

// ==================== LINEUP SIMULATION (drag & drop) ====================
// Per-viewer only: the swapped lineup lives in this browser (localStorage), never in the league data.
const LINEUP_KEY = 'tarkam-lineup-v1';
let lineupStore = {};
try { lineupStore = JSON.parse(localStorage.getItem(LINEUP_KEY) || '{}') || {}; } catch (e) { lineupStore = {}; }
const saveLineups = () => { try { localStorage.setItem(LINEUP_KEY, JSON.stringify(lineupStore)); } catch (e) { /* private mode: keep in memory */ } };

function isPlayerUnavailable(p) {
  return Boolean(p && (p.injury || p.redCard));
}

function playerStatusIcons(p) {
  if (!p) return '';
  let out = '';
  if (p.injury) out += '🩹';
  if (p.redCard) out += '🟥';
  if (p.yellowCards > 0) out += `🟨${p.yellowCards > 1 ? p.yellowCards : ''}`;
  return out;
}

function playerStatusBadges(p) {
  if (!p) return '';
  let out = '';
  if (p.injury) out += `<span class="mini-tag injury-tag" title="${String(p.injury).replace(/"/g, '&quot;')}">🩹 Cedera</span>`;
  if (p.redCard) out += `<span class="mini-tag redcard-tag" title="${String(p.redCard).replace(/"/g, '&quot;')}">🟥 Skorsing</span>`;
  if (p.yellowCards > 0) out += `<span class="mini-tag yellowcard-tag" title="${p.yellowCards} kartu kuning">🟨 ${p.yellowCards}</span>`;
  return out;
}

function computePlayerMatchStats(playerName, clubId) {
  let goals = 0, assists = 0, motms = 0;
  const target = (playerName || '').trim().toLowerCase();
  if (!target || typeof MATCHES === 'undefined') return { goals, assists, motms };
  MATCHES.forEach((m) => {
    ['home', 'away'].forEach((side) => {
      if (clubId && m[side] !== clubId) return;
      ((m.goals && m.goals[side]) || []).forEach((g) => {
        if ((g.player || '').trim().toLowerCase() === target) goals++;
        if (g.assist && g.assist.trim().toLowerCase() === target) assists++;
      });
    });
    if (m.motm && (m.motm.player || '').trim().toLowerCase() === target && (!clubId || m.motm.club === clubId)) {
      motms++;
    }
  });
  return { goals, assists, motms };
}

function getLineup(club) {
  const byId = Object.fromEntries(club.players.map((p) => [p.id, p]));
  const saved = lineupStore[club.id];
  const base = {starters: club.starters.map((p) => p.id), subs: club.subs.map((p) => p.id)};
  // a saved lineup is used only if it still holds exactly the club's current players and no absent player is in XI
  const ok = saved && saved.starters.length === base.starters.length &&
    [...saved.starters, ...saved.subs].sort().join() === [...base.starters, ...base.subs].sort().join() &&
    saved.starters.every((id) => !isPlayerUnavailable(byId[id]));
  const ids = ok ? saved : base;
  return {starters: ids.starters.map((id) => byId[id]), subs: ids.subs.map((id) => byId[id])};
}
function lineupChanged(club, lineup) {
  return lineup.starters.some((p, i) => p.id !== club.starters[i].id) || lineup.subs.some((p, i) => p.id !== club.subs[i].id);
}
function resetLineup(club) { delete lineupStore[club.id]; saveLineups(); }
function xiAvg(lineup) { return Math.round(lineup.starters.reduce((a, p) => a + p.ovr, 0) / lineup.starters.length); }

function swapInLineup(club, from, to) {
  const lu = getLineup(club);
  const byId = Object.fromEntries(club.players.map((p) => [p.id, p]));
  const ids = {xi: lu.starters.map((p) => p.id), bench: lu.subs.map((p) => p.id)};
  const a = ids[from.slot][from.index], b = ids[to.slot][to.index];
  // Block moving injured or red-carded players into Starting XI
  if ((to.slot === 'xi' && isPlayerUnavailable(byId[a])) || (from.slot === 'xi' && isPlayerUnavailable(byId[b]))) {
    return false;
  }
  ids[from.slot][from.index] = b; ids[to.slot][to.index] = a;
  lineupStore[club.id] = {starters: ids.xi, subs: ids.bench};
  saveLineups();
  return true;
}

function bindLineupDnD(club, containers) {
  containers.forEach((box) => box.querySelectorAll('.dnd-item').forEach((el) => {
    el.addEventListener('pointerdown', (ev) => {
      if (ev.button !== 0) return;
      const start = {x: ev.clientX, y: ev.clientY};
      let ghost = null, over = null, lastX = ev.clientX, lastY = ev.clientY, raf = 0;
      const pick = () => {
        ghost.style.display = 'none';
        const hit = document.elementFromPoint(lastX, lastY);
        ghost.style.display = '';
        const target = hit && hit.closest('.dnd-item');
        const t = target && target !== el && containers.some((c) => c.contains(target)) ? target : null;
        if (t !== over) { if (over) over.classList.remove('dnd-over'); over = t; if (over) over.classList.add('dnd-over'); }
      };
      // auto-scroll near the screen edge, so on a phone the pitch can reach the bench below it
      const edgeScroll = () => {
        const edge = 70, v = lastY < edge ? -(edge - lastY) / 4 : lastY > innerHeight - edge ? (lastY - innerHeight + edge) / 4 : 0;
        if (v) { window.scrollBy(0, v); pick(); }
        raf = requestAnimationFrame(edgeScroll);
      };
      const move = (e) => {
        lastX = e.clientX; lastY = e.clientY;
        if (!ghost) {
          if (Math.hypot(e.clientX - start.x, e.clientY - start.y) < 8) return;
          ghost = el.cloneNode(true);
          ghost.classList.add('dnd-ghost');
          ghost.style.left = ghost.style.top = '';
          document.body.appendChild(ghost);
          el.classList.add('dnd-source');
          raf = requestAnimationFrame(edgeScroll);
          try { el.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
        }
        e.preventDefault();
        ghost.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%) scale(1.08)`;
        pick();
      };
      const up = (e) => {
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', up);
        window.removeEventListener('pointercancel', up);
        cancelAnimationFrame(raf);
        if (!ghost) { openPlayerModal(el.dataset.playerId); return; } // plain tap = open the player card
        ghost.remove();
        el.classList.remove('dnd-source');
        if (over && e.type === 'pointercancel') { over.classList.remove('dnd-over'); over = null; }
        if (over) {
          over.classList.remove('dnd-over');
          swapInLineup(club, {slot: el.dataset.slot, index: +el.dataset.index}, {slot: over.dataset.slot, index: +over.dataset.index});
          renderActiveClub();
        }
      };
      window.addEventListener('pointermove', move, {passive: false});
      window.addEventListener('pointerup', up);
      window.addEventListener('pointercancel', up);
    });
    el.addEventListener('click', (e) => e.preventDefault());
  }));
}

// TikTok account of the player (website only, never in videos). Handles are validated before they become a link.
function tiktokLink(p, big = false) {
  if (!p.tiktok || !/^[A-Za-z0-9._]{2,24}$/.test(p.tiktok)) return '';
  const a = `<a class="tt-link${big ? ' big' : ''}" href="https://www.tiktok.com/@${p.tiktok}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()">♪ @${p.tiktok}</a>`;
  return big ? `${a}<div class="tt-note">Bukan akunmu atau mau dihapus? DM @garudafc.id</div>` : a;
}

// ==================== VIEW 2: MARKET TABLE ====================
function renderMvpPodium() {
  const top3 = [...ALL_PLAYERS].sort((a, b) => b.value - a.value).slice(0, 3);
  const medals = ['🥇 #1', '🥈 #2', '🥉 #3'];
  const el = document.getElementById('mvpPodium');
  el.innerHTML = top3.map((p, idx) => `
    <div class="mvp-card" data-player-id="${p.id}">
      <span class="mvp-rank">${medals[idx]}</span>
      ${renderPlayerSVG(p, p.clubColors, { size: 74 })}
      <div class="mvp-info">
        <div class="mvp-club">${p.clubEmoji} ${p.clubName} · ${p.pos}</div>
        <div class="mvp-name">${p.name}</div>
        <div class="mvp-ciri">${p.ciri}</div>
        <div class="mvp-price">
          <span>${formatRupiah(p.value)}</span>
          <span style="font-size:0.74rem;color:#22c55e;">▲ ${p.trend} Jt</span>
        </div>
      </div>
    </div>
  `).join('');

  el.querySelectorAll('.mvp-card').forEach((card) => {
    card.addEventListener('click', () => openPlayerModal(card.dataset.playerId));
  });
}

function bindMarketFilters() {
  document.getElementById('marketSearch').addEventListener('input', (e) => {
    state.marketSearch = e.target.value.trim().toLowerCase();
    renderMarketTable();
  });
  document.getElementById('marketClubFilter').addEventListener('change', (e) => {
    state.marketClub = e.target.value;
    renderMarketTable();
  });
  document.getElementById('marketRoleFilter').addEventListener('change', (e) => {
    state.marketRole = e.target.value;
    renderMarketTable();
  });
  // OVR column header toggles highest-first / lowest-first
  const ovrHead = document.getElementById('ovrSortHead');
  const toggleOvr = () => {
    state.marketSort = state.marketSort === 'ovr-desc' ? 'ovr-asc' : 'ovr-desc';
    document.getElementById('marketSort').value = state.marketSort;
    renderMarketTable();
  };
  ovrHead.addEventListener('click', toggleOvr);
  ovrHead.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleOvr(); } });
  document.getElementById('marketSort').addEventListener('change', (e) => {
    state.marketSort = e.target.value;
    renderMarketTable();
  });
  document.querySelectorAll('#posFilterRow .pos-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      state.marketPos = pill.dataset.pos;
      document.querySelectorAll('#posFilterRow .pos-pill').forEach((b) =>
        b.classList.toggle('active', b === pill)
      );
      renderMarketTable();
    });
  });
}

function renderMarketTable() {
  let list = [...MARKET_PLAYERS];

  if (state.marketClub !== 'all') {
    list = list.filter((p) => p.clubId === state.marketClub);
  }
  if (state.marketPos !== 'ALL') {
    list = list.filter((p) => p.posGroup === state.marketPos);
  }
  if (state.marketRole === 'starter') {
    list = list.filter((p) => p.role === 'starter');
  } else if (state.marketRole === 'sub') {
    list = list.filter((p) => p.role === 'sub');
  } else if (state.marketRole === 'new') {
    list = list.filter((p) => p.newSigning);
  } else if (state.marketRole === 'free') {
    list = list.filter((p) => p.role === 'free');
  }
  if (state.marketSearch) {
    const q = state.marketSearch;
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.clubName.toLowerCase().includes(q) ||
        p.ciri.toLowerCase().includes(q) ||
        p.pos.toLowerCase().includes(q)
    );
  }

  const arrow = document.getElementById('ovrSortArrow');
  if (arrow) arrow.textContent = state.marketSort === 'ovr-desc' ? '▼' : state.marketSort === 'ovr-asc' ? '▲' : '⇅';
  switch (state.marketSort) {
    case 'value-asc':
      list.sort((a, b) => a.value - b.value);
      break;
    case 'ovr-desc':
      list.sort((a, b) => b.ovr - a.ovr || b.value - a.value);
      break;
    case 'ovr-asc':
      list.sort((a, b) => a.ovr - b.ovr || a.value - b.value);
      break;
    case 'name-asc':
      list.sort((a, b) => a.name.localeCompare(b.name));
      break;
    default:
      list.sort((a, b) => b.value - a.value);
  }

  document.getElementById('marketResultCount').textContent = `Menampilkan ${list.length} dari ${MARKET_PLAYERS.length} pemain (${FREE_AGENTS.length} free agent)`;

  const tbody = document.getElementById('marketTableBody');
  if (list.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;padding:28px;color:#94a3b8;">Tidak ada pemain yang cocok dengan pencarian tersebut.</td></tr>`;
    return;
  }

  tbody.innerHTML = list.map((p, idx) => `
    <tr data-player-id="${p.id}">
      <td style="font-family:'JetBrains Mono',monospace;color:#94a3b8;font-weight:700;">${idx + 1}</td>
      <td>
        <div class="player-cell">
          ${renderPlayerSVG(p, p.clubColors, { size: 40 })}
          <div>
            <div style="font-weight:800;display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
              <span>${p.name}</span>
              ${p.role === 'sub' ? '<span class="mini-tag sub">Cadangan</span>' : ''}${playerStatusBadges(p)}
              ${p.role === 'free' ? '<span class="mini-tag new">FA</span>' : ''}
              ${p.newSigning ? '<span class="mini-tag new">New</span>' : ''}
            </div>
            ${p.claimedOvr ? `<span style="font-size:0.72rem;color:#c084fc;font-weight:700;">Klaim OVR ${p.claimedOvr}</span>` : ''}
            ${tiktokLink(p)}
          </div>
        </div>
      </td>
      <td>
        <span style="font-weight:700;">${p.clubEmoji} ${p.clubName}</span>
      </td>
      <td><span class="pos-badge pos-${p.posGroup}">${p.pos}</span></td>
      <td style="font-family:'JetBrains Mono',monospace;font-weight:700;">${p.number}</td>
      <td style="color:#cbd5e1;max-width:260px;">${p.ciri}</td>
      <td><span class="ovr-badge">${p.ovr}</span></td>
      <td class="text-right">
        <div class="price-tag">${formatRupiah(p.value)}</div>
        <span class="trend-up">▲ ${p.trend} Jt</span>
      </td>
    </tr>
  `).join('');

  tbody.querySelectorAll('tr[data-player-id]').forEach((row) => {
    row.addEventListener('click', () => openPlayerModal(row.dataset.playerId));
  });
}

// ==================== TRANSFER LOG (BURSA TRANSFER) ====================
function bindTransferFilters() {
  const row = document.getElementById('transferFilterRow');
  if (!row) return;
  row.querySelectorAll('.pos-pill[data-tfilter]').forEach((pill) => {
    pill.addEventListener('click', () => {
      state.transferFilter = pill.dataset.tfilter;
      row.querySelectorAll('.pos-pill[data-tfilter]').forEach((b) =>
        b.classList.toggle('active', b === pill)
      );
      renderTransferLog();
    });
  });
}

function renderTransferClubChip(clubId) {
  if (clubId === 'free-agent') {
    return `
      <span class="transfer-club-chip free">
        <span>🆓</span>
        <span>Free Agent</span>
      </span>
    `;
  }
  const club = CLUBS.find((c) => c.id === clubId);
  if (!club) return `<span class="transfer-club-chip">${clubId}</span>`;
  return `
    <span class="transfer-club-chip" style="border-color:${club.colors.primary}88;">
      ${renderClubCrestSVG(club, 22)}
      <span>${club.name}</span>
    </span>
  `;
}

function renderTransferLog() {
  const tbody = document.getElementById('transferLogBody');
  const pillsEl = document.getElementById('transferSummaryPills');
  const countEl = document.getElementById('transferResultCount');
  if (!tbody || typeof TRANSFERS === 'undefined') return;

  const totalFees = TRANSFERS.reduce((s, t) => s + (t.fee || 0), 0);
  const clubMoves = TRANSFERS.filter((t) => t.type === 'club').length;
  if (pillsEl) {
    pillsEl.innerHTML = `
      <span class="transfer-summary-chip">🔁 <strong>${clubMoves}</strong> Antar Klub</span>
      <span class="transfer-summary-chip gold">💸 Total Nilai <strong>${formatRupiah(totalFees)}</strong></span>
    `;
  }

  let list = [...TRANSFERS];
  if (state.transferFilter !== 'all') {
    list = list.filter((t) => t.type === state.transferFilter);
  }

  if (countEl) {
    countEl.textContent = `Menampilkan ${list.length} dari ${TRANSFERS.length} transfer`;
  }

  tbody.innerHTML = list.map((tr) => {
    const player = MARKET_PLAYERS.find((p) => p.id === tr.playerId);
    const toClub = tr.to === 'free-agent' ? FREE_AGENT_CLUB : CLUBS.find((c) => c.id === tr.to);
    const grp = player ? posGroup(player.pos) : 'MID';
    const feeHtml = tr.fee > 0
      ? `<span class="transfer-fee-badge paid">${formatRupiah(tr.fee)}</span>`
      : tr.to === 'free-agent'
        ? `<span class="transfer-fee-badge free">Pamit · Free Agent</span>`
        : `<span class="transfer-fee-badge free">Bebas Transfer</span>`;

    return `
      <tr class="transfer-row" ${player ? `data-player-id="${player.id}" style="cursor:pointer"` : ''}>
        <td><span class="transfer-period-pill">${tr.period}</span></td>
        <td>
          <div class="player-cell">
            ${player && toClub ? renderPlayerSVG(player, toClub.colors, { size: 36 }) : ''}
            <div>
              <div class="player-cell-name">
                ${player ? player.name : tr.playerId}
                ${player ? `<span class="pos-badge pos-${grp}" style="margin-left:5px;font-size:0.65rem;padding:2px 6px;">${player.pos}</span>` : ''}
              </div>
              <div class="player-cell-sub">${player ? `OVR ${player.ovr} · Nilai kini ${formatRupiah(player.value)}` : ''}</div>
            </div>
          </div>
        </td>
        <td>
          <div class="transfer-route">
            ${renderTransferClubChip(tr.from)}
            <span class="transfer-arrow">➜</span>
            ${renderTransferClubChip(tr.to)}
          </div>
        </td>
        <td>${feeHtml}</td>
        <td class="transfer-note-cell">${tr.note}</td>
      </tr>
    `;
  }).join('');

  tbody.querySelectorAll('tr[data-player-id]').forEach((row) => {
    row.addEventListener('click', () => openPlayerModal(row.dataset.playerId));
  });
}

// ==================== VIEW 3: CLUB RANKING ====================
function renderClubRanking() {
  const sorted = [...CLUBS].sort((a, b) => b.totalValue - a.totalValue);
  const maxVal = sorted[0].totalValue;
  const grid = document.getElementById('clubRankingGrid');

  grid.innerHTML = sorted.map((club, idx) => {
    const pct = Math.round((club.totalValue / maxVal) * 100);
    const topPlayers = [...club.players].sort((a, b) => b.value - a.value).slice(0, 4);
    return `
      <div class="rank-club-card" data-jump-club="${club.id}">
        <div class="rank-top">
          <div class="rank-num">#${idx + 1}</div>
          ${renderClubCrestSVG(club, 50)}
          <div style="min-width:0;flex:1;">
            <div style="font-family:'Outfit',sans-serif;font-weight:900;font-size:1.15rem;">${club.name}</div>
            <div style="font-size:0.78rem;color:#94a3b8;">${club.formation} · "${club.tagline}"</div>
            ${club.coach ? `<div style="font-size:0.74rem;color:#cbd5e1;margin-top:2px;">🧢 ${club.coach.name}${club.coach.tiktok ? ` <span style="color:#64748b;">(@${club.coach.tiktok})</span>` : ''}</div>` : ''}
            ${club.cashNote ? `<div style="font-size:0.7rem;color:#86efac;margin-top:3px;">💰 ${club.cashNote}</div>` : ''}
          </div>
          <div style="text-align:right;">
            <div class="price-tag" style="font-size:1rem;">${formatRupiah(club.totalValue)}</div>
            <div class="rank-cash">💵 Kas ${formatRupiah(club.cash)}</div>
            <div style="font-size:0.72rem;color:#94a3b8;">Avg OVR ${club.avgOvr}</div>
          </div>
        </div>
        <div class="rank-bar-track">
          <div class="rank-bar-fill" style="width:${pct}%;background:linear-gradient(90deg, ${club.colors.primary}, ${club.colors.accent});"></div>
        </div>
        <div class="rank-stars">
          <div class="rank-mini-avatars">
            ${topPlayers.map((p) => renderPlayerSVG(p, club.colors, { size: 38 })).join('')}
          </div>
          <div style="text-align:right;font-size:0.76rem;">
            <div style="color:#94a3b8;">Termahal:</div>
            <strong style="color:#ffe175;">${topPlayers[0].name} (${formatRupiah(topPlayers[0].value)})</strong>
          </div>
        </div>
      </div>
    `;
  }).join('');

  grid.querySelectorAll('.rank-club-card').forEach((card) => {
    card.addEventListener('click', () => {
      state.activeClubId = card.dataset.jumpClub;
      renderClubSelector();
      renderActiveClub();
      switchView('clubs');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
}

// ==================== VIEW: STANDINGS ====================
function computeStandings() {
  const t = Object.fromEntries(CLUBS.map((c) => [c.id, {club: c, p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0}]));
  MATCHES.forEach((m) => {
    const h = t[m.home], a = t[m.away];
    h.p++; a.p++; h.gf += m.hs; h.ga += m.as; a.gf += m.as; a.ga += m.hs;
    if (m.hs > m.as) { h.w++; a.l++; } else if (m.hs < m.as) { a.w++; h.l++; } else { h.d++; a.d++; }
  });
  return Object.values(t)
    .map((r) => ({...r, gd: r.gf - r.ga, pts: r.w * 3 + r.d}))
    .sort((x, y) => y.pts - x.pts || y.gd - x.gd || y.gf - x.gf || x.club.name.localeCompare(y.club.name));
}

// Record line for the club header, computed from the played matches.
function clubRecord(club) {
  const r = computeStandings().find((x) => x.club.id === club.id);
  const last = [...MATCHES].reverse().find((m) => m.home === club.id || m.away === club.id);
  if (!last) return 'Belum main';
  const home = last.home === club.id, opp = CLUBS.find((c) => c.id === (home ? last.away : last.home));
  const score = home ? `${last.hs}-${last.as}` : `${last.as}-${last.hs}`;
  return `${r.w}M · ${r.d}S · ${r.l}K (terakhir ${score} vs ${opp.name})`;
}

function renderStandings() {
  const rows = computeStandings();
  document.getElementById('standingsBody').innerHTML = rows.map((r, i) => `
    <tr data-jump-club="${r.club.id}" class="${i === 0 && r.pts > 0 ? 'st-top' : ''}${i === rows.length - 1 && r.p > 0 && r.pts === 0 ? 'st-bottom' : ''}">
      <td style="font-family:'JetBrains Mono',monospace;font-weight:800;">${i + 1}</td>
      <td><div class="player-cell">${renderClubCrestSVG(r.club, 34)}<strong>${r.club.name}</strong></div></td>
      <td>${r.p}</td><td>${r.w}</td><td>${r.d}</td><td>${r.l}</td><td>${r.gf}</td><td>${r.ga}</td>
      <td style="font-weight:800;color:${r.gd > 0 ? '#4ade80' : r.gd < 0 ? '#f87171' : '#cbd5e1'};">${r.gd > 0 ? '+' : ''}${r.gd}</td>
      <td><span class="ovr-badge">${r.pts}</span></td>
    </tr>
  `).join('');
  document.querySelectorAll('#standingsBody tr').forEach((row) => row.addEventListener('click', () => {
    state.activeClubId = row.dataset.jumpClub;
    renderClubSelector();
    renderActiveClub();
    switchView('clubs');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }));
  renderCrosstable(rows);
  renderLeaders();
  const byId = Object.fromEntries(CLUBS.map((c) => [c.id, c]));
  const formatGoalList = (list, clubId, alignRight = false) => {
    if (!list || !list.length) return '';
    const grouped = [];
    const map = new Map();
    list.forEach((g) => {
      if (!map.has(g.player)) {
        const entry = { player: g.player, mins: [], assists: [] };
        map.set(g.player, entry);
        grouped.push(entry);
      }
      map.get(g.player).mins.push(g.min);
      if (g.assist) map.get(g.player).assists.push(g.assist);
    });
    const club = byId[clubId];
    return grouped.map((item) => {
      const found = club && club.players.find((p) => p.name.toLowerCase() === item.player.toLowerCase());
      const nameHtml = found
        ? `<button type="button" class="goal-player-btn" data-open-player="${found.id}">${item.player}</button>`
        : `<span class="goal-player-name">${item.player}</span>`;
      const minsHtml = `<span class="goal-mins">${item.mins.join(', ')}</span>`;
      const astHtml = item.assists.length
        ? `<span class="goal-assist">(ast. ${[...new Set(item.assists)].join(', ')})</span>`
        : '';
      return alignRight
        ? `<div class="goal-item away">${astHtml} ${nameHtml} ${minsHtml} <span class="goal-ball" aria-hidden="true">⚽</span></div>`
        : `<div class="goal-item"><span class="goal-ball" aria-hidden="true">⚽</span> ${nameHtml} ${minsHtml} ${astHtml}</div>`;
    }).join('');
  };

  const resultsEl = document.getElementById('resultsList');
  resultsEl.innerHTML = MATCHES.length ? [...MATCHES].reverse().map((m) => {
    const hasGoals = m.goals && ((m.goals.home && m.goals.home.length) || (m.goals.away && m.goals.away.length));
    const goalsHtml = hasGoals ? `
      <div class="result-goals">
        <div class="goal-col home">${formatGoalList(m.goals.home, m.home, false)}</div>
        <div class="goal-divider" aria-hidden="true">·</div>
        <div class="goal-col away">${formatGoalList(m.goals.away, m.away, true)}</div>
      </div>
    ` : '';
    let motmHtml = '';
    if (m.motm && m.motm.player) {
      const mClub = byId[m.motm.club];
      const mPlayer = mClub && mClub.players.find((p) => p.name.toLowerCase() === m.motm.player.toLowerCase());
      const mBtn = mPlayer
        ? `<button type="button" class="goal-player-btn" data-open-player="${mPlayer.id}">${m.motm.player}</button>`
        : `<strong>${m.motm.player}</strong>`;
      motmHtml = `<div class="result-motm">⭐ MOTM: ${mBtn}${mClub ? ` <span style="color:#94a3b8;">(${mClub.name})</span>` : ''}</div>`;
    }
    return `
      <div class="result-card">
        <div class="result-round">Pekan ${m.round} · ${m.venue}</div>
        <div class="result-line">
          <div class="result-team">${renderClubCrestSVG(byId[m.home], 40)}<strong>${byId[m.home].name}</strong></div>
          <div class="result-score">${m.hs} - ${m.as}</div>
          <div class="result-team away"><strong>${byId[m.away].name}</strong>${renderClubCrestSVG(byId[m.away], 40)}</div>
        </div>
        ${goalsHtml}
        ${motmHtml}
        <div class="result-note">${m.note}</div>
      </div>
    `;
  }).join('') : '<div class="rumor-more">Belum ada pertandingan.</div>';

  resultsEl.querySelectorAll('[data-open-player]').forEach((btn) => {
    btn.addEventListener('click', () => openPlayerModal(btn.dataset.openPlayer));
  });
}

// Top skor & top assist from MATCHES; a player who changed club keeps one row (matched by name, scoring club first).
function renderLeaders() {
  const grid = document.getElementById('leadersGrid');
  if (!grid) return;
  const findPlayer = (name, clubId) => {
    const n = name.toLowerCase();
    const scoring = CLUBS.find((c) => c.id === clubId);
    const inScoring = scoring && scoring.players.find((p) => p.name.toLowerCase() === n);
    if (inScoring) return { p: inScoring, club: scoring };
    for (const c of CLUBS) {
      const p = c.players.find((x) => x.name.toLowerCase() === n);
      if (p) return { p, club: c };
    }
    return { p: null, club: scoring };
  };
  const tally = (field) => {
    const map = new Map();
    MATCHES.forEach((m) => [['home', m.home], ['away', m.away]].forEach(([side, clubId]) => {
      ((m.goals && m.goals[side]) || []).forEach((g) => {
        const name = g[field];
        if (!name) return;
        const { p, club } = findPlayer(name, clubId);
        const key = p ? p.id : `${clubId}:${name.toLowerCase()}`;
        if (!map.has(key)) map.set(key, { name: p ? p.name : name, p, club, n: 0 });
        map.get(key).n += 1;
      });
    }));
    return [...map.values()].sort((a, b) => b.n - a.n || a.name.localeCompare(b.name)).slice(0, 10);
  };
  const board = (title, unit, list) => `
    <div class="table-card leaders-card">
      <div class="leaders-title">${title}</div>
      ${list.length ? list.map((r, i) => `
        <div class="leader-row${i === 0 ? ' leader-top' : ''}" ${r.p ? `data-open-player="${r.p.id}"` : ''}>
          <span class="leader-rank">${i + 1}</span>
          ${r.club ? renderClubCrestSVG(r.club, 28) : ''}
          <span class="leader-name"><strong>${r.name}</strong><small>${r.club ? r.club.name : ''}</small></span>
          <span class="leader-count">${r.n}<small> ${unit}</small></span>
        </div>`).join('') : '<div class="rumor-more">Belum ada data.</div>'}
    </div>`;
  grid.innerHTML = board('⚽ Top Gol', 'gol', tally('player')) + board('🎯 Top Assist', 'assist', tally('assist'));
  grid.querySelectorAll('[data-open-player]').forEach((row) => {
    row.addEventListener('click', () => openPlayerModal(row.dataset.openPlayer));
  });
}

function renderCrosstable(standingRows) {
  const table = document.getElementById('crosstableGrid');
  if (!table) return;
  const clubs = standingRows.map((r) => r.club);

  // Build head-to-head lookup: pair[rowId][colId] = [{ for, against, round, home, venue }]
  const h2h = {};
  clubs.forEach((c) => { h2h[c.id] = {}; });
  MATCHES.forEach((m) => {
    if (!h2h[m.home] || !h2h[m.away]) return;
    (h2h[m.home][m.away] ||= []).push({ for: m.hs, against: m.as, round: m.round, home: true, venue: m.venue });
    (h2h[m.away][m.home] ||= []).push({ for: m.as, against: m.hs, round: m.round, home: false, venue: m.venue });
  });

  const bodyRows = clubs.map((rowClub) => {
    const cells = clubs.map((colClub) => {
      if (rowClub.id === colClub.id) {
        return '<td class="ct-cell ct-diag" aria-hidden="true"></td>';
      }
      const games = h2h[rowClub.id][colClub.id];
      if (!games || games.length === 0) {
        return `<td class="ct-cell ct-empty" title="${rowClub.name} vs ${colClub.name} · Belum bertanding"><span class="ct-dash">–</span></td>`;
      }
      const totFor = games.reduce((s, g) => s + g.for, 0);
      const totAgainst = games.reduce((s, g) => s + g.against, 0);
      const cls = totFor > totAgainst ? 'ct-win' : totFor < totAgainst ? 'ct-loss' : 'ct-draw';
      const subText = games.length > 1
        ? games.map((g) => `${g.for}-${g.against}`).join(', ')
        : `Pekan ${games[0].round}`;
      const tooltip = games
        .map((g) => `${rowClub.name} ${g.for}-${g.against} ${colClub.name} (Pekan ${g.round} · ${g.venue})`)
        .join(' | ');
      return `
        <td class="ct-cell ${cls}" title="${tooltip}">
          <div class="ct-score">${totFor}-${totAgainst}</div>
          <div class="ct-sub">${subText}</div>
        </td>
      `;
    }).join('');

    return `
      <tr>
        <th scope="row" class="ct-team-head" data-jump-club="${rowClub.id}" title="${rowClub.name}">
          <div class="ct-team-wrap">
            ${renderClubCrestSVG(rowClub, 24)}
            <span class="ct-abbr">${rowClub.shortName}</span>
          </div>
        </th>
        ${cells}
      </tr>
    `;
  }).join('');

  const bottomRow = `
    <tr class="ct-bottom-row">
      <th class="ct-corner" aria-hidden="true"></th>
      ${clubs.map((colClub) => `
        <th scope="col" class="ct-team-head" data-jump-club="${colClub.id}" title="${colClub.name}">
          <div class="ct-team-wrap">
            ${renderClubCrestSVG(colClub, 24)}
            <span class="ct-abbr">${colClub.shortName}</span>
          </div>
        </th>
      `).join('')}
    </tr>
  `;

  table.innerHTML = `<tbody>${bodyRows}${bottomRow}</tbody>`;
  table.querySelectorAll('[data-jump-club]').forEach((th) => {
    th.addEventListener('click', () => {
      state.activeClubId = th.dataset.jumpClub;
      renderClubSelector();
      renderActiveClub();
      switchView('clubs');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
}

// ==================== VIEW: TRANSFER RUMOURS (UPGRADED v2) ====================
const RUMOR_LEVELS = [
  { re: /^Here we go! /, heat: 4, mult: 1.95, label: 'HERE WE GO!', icon: '🚨', baseProb: 90 },
  { re: /^(Hampir deal dengan|Diincar) /, heat: 3, mult: 1.8, label: 'PANAS', icon: '🔥🔥🔥', baseProb: 74 },
  { re: /^Dipantau /, heat: 2, mult: 1.4, label: 'HANGAT', icon: '🔥🔥', baseProb: 52 },
  { re: /^Katanya dilirik /, heat: 1, mult: 1.15, label: 'GOSIP', icon: '🔥', baseProb: 28 },
];

const RUMOR_SOURCES = [
  { name: 'Fabrizio Warkop', icon: '🎙️', tier: 'Tier 1' },
  { name: 'Bocoran Live TikTok', icon: '📱', tier: 'Tier 1' },
  { name: 'Intel Tribun Bambu Lt.2', icon: '🏟️', tier: 'Tier 1' },
  { name: 'Intel Tukang Gorengan', icon: '☕', tier: 'Tier 2' },
  { name: 'Kurir Pangkalan Hijau', icon: '🛵', tier: 'Tier 2' },
  { name: 'DM Orang Dalam', icon: '💬', tier: 'Tier 2' },
  { name: 'CCTV Jemuran Gang', icon: '📹', tier: 'Tier 2' },
  { name: 'Wartawan Pinggir Lapangan', icon: '📰', tier: 'Tier 1' },
  { name: 'Grup WA Bapak-Bapak RT', icon: '📣', tier: 'Tier 2' },
  { name: 'Tukang Parkir Karpet Merah', icon: '👀', tier: 'Tier 3' },
];

const RUMOR_DEAL_STAGES = [
  { step: 1, icon: '👀', label: 'Lirik' },
  { step: 2, icon: '☕', label: 'Nego' },
  { step: 3, icon: '🩺', label: 'Tes Medis' },
  { step: 4, icon: '🚨', label: 'Here We Go' },
];

const RUMOR_CLUB_FLAVOR = {
  'garuda-eleven': {
    place: 'tribun bambu 2 tingkat Stadion Sayap Garuda Emas',
    perk: 'fasilitas ruang ganti baru & bonus cilok sepuasnya dari Mang Cilok',
    vibe: 'formasi 4-3-3 agresif Coach Dzaky',
    barter: '2 lampu sorot LED baru + voucher cilok 1 musim',
  },
  'real-madura': {
    place: 'karpet merah Santiago Bernamadura',
    perk: 'gaji sultan dari kas Rp 68 Jt (sponsor Toko Emas!) plus nasi bebek tiap tanding',
    vibe: 'skuad Galacticos Tarkam pemuncak klasemen',
    barter: 'jatah nasi bebek bumbu hitam seumur hidup + 1 gram emas sponsor',
  },
  'elang-gang-sempit': {
    place: 'warkop bawah jemuran Gang Buntu',
    perk: 'paket kontrak plus 1 unit genset anti-padam',
    vibe: 'misi bangkit usai dibantai 5-0 di Bernamadura',
    barter: '1 genset cadangan + kopi saset 2 dus',
  },
  'banteng-cisalak': {
    place: 'Kandang Sapi Cisalak',
    perk: 'gaji tebal dari kas Rp 51 Jt (sponsor Juragan Sapi!) plus gorengan hangat',
    vibe: 'blok rendah 4-4-2 juara bertahan',
    barter: '2 ekor sapi kurban + 100 tahu isi Cisalak',
  },
  'macan-kandang': {
    place: 'pinggir lumpur Benteng Macan',
    perk: 'sepatu pul besi khusus medan lumpur berat',
    vibe: 'misi balas dendam usai rekor kandang pecah 0-2 dari Ojol',
    barter: '3 pasang sepatu pul baja + laundry jersey gratis',
  },
  'dinamo-cimol': {
    place: 'Alun-Alun Gerobak',
    perk: 'voucher cimol bojot pedas sepuasnya & proyek keluar dari papan bawah',
    vibe: 'tiki-taka mini kenyal Alun-Alun Gerobak',
    barter: '1.000 porsi cimol bojot level 10 + bumbu atom',
  },
  'persatuan-ojol': {
    place: 'Pangkalan Hijau',
    perk: 'uang bensin full tank & prioritas orderan gacor usai menang 2-0 di Benteng Macan',
    vibe: 'serangan balik secepat order masuk',
    barter: 'jaket hijau edisi terbatas + helm full-face',
  },
  'kampret-united': {
    place: 'Goa Kalong diterangi obor',
    perk: 'misi darurat raih poin perdana (masih 0 poin dari 3 laga!)',
    vibe: 'pasukan malam 3-5-2 penuh dendam',
    barter: '12 obor bambu VIP + bonus potong tumpeng poin perdana',
  },
};

// Curated storyline sagas tied directly to Liga Tarkam Nusantara Pekan 1-4 (Ep.9-Ep.12) lore
const FEATURED_RUMOR_SAGAS = {
  'fa-162': {
    targetClubId: 'real-madura',
    rivals: ['banteng-cisalak', 'macan-kandang'],
    heat: 4,
    prob: 88,
    customFee: 34,
    kicker: '🚨 EFEK TUKAR JERSEY!',
    kickerStyle: 'herewego',
    category: 'drama',
    momentum: '🔥 Viral pasca 3-4!',
    headline: 'TUKAR JERSEY APA KODE TRANSFER?! Real Madura Langsung Tawar Ahza Rp 34 Jt!',
    story: 'Baru saja sundul gol pembuka di Stadion Sayap Garuda Emas (7\'), man-mark Cristiano Vansz mati-matian, lalu TUKAR JERSEY bareng Vansz usai laga epik 3-4! Bos Real Madura (kas Rp 68 Jt sponsor Toko Emas!) langsung kirim proposal resmi — fans Garuda langsung deg-degan!',
    quote: 'Habis tukar jersey sama Vansz, eh DM bos Madura langsung masuk jam 11 malam!',
    quoteBy: 'Intel Tribun Bambu Lt.2',
    source: '🎙️ Fabrizio Warkop · Tier 1',
    featured: true,
  },
  'gar-26': {
    targetClubId: 'real-madura',
    rivals: ['macan-kandang', 'banteng-cisalak'],
    heat: 3,
    prob: 82,
    customFee: 66,
    kicker: '💣 DUET NERAKA RP 66 JT',
    kickerStyle: 'hot',
    category: 'war',
    momentum: '🔥 OVR naik jadi 86!',
    headline: 'Acak-Acak Bernamadura & Goa Kalong, Sultan Madura Siapkan Rp 66 Jt Demi Yan Jr!',
    story: 'MOTM di Goa Kalong (elastico Koko + nutmeg Nico) lalu cetak gol 2-1 di depan suporter Madura! Bos Real Madura (kas Rp 68 Jt!) langsung nekat pecahkan celengan demi duet maut Yan Jr + Cristiano Vansz — Macan Kandang & Banteng ikut menyalip!',
    quote: 'Kalau Yan Jr duet sama Vansz, bek liga mending bawa matras buat tiduran aja.',
    quoteBy: 'Komentar Top TikTok · 3.8rb ❤️',
    source: '📱 Bocoran Live TikTok · Tier 1',
    featured: true,
  },
  'rmd-10': {
    targetClubId: 'banteng-cisalak',
    rivals: ['garuda-eleven', 'elang-gang-sempit'],
    heat: 3,
    prob: 79,
    customFee: 138,
    kicker: '👑 REKOR GILA RP 138 JT',
    kickerStyle: 'hot',
    category: 'war',
    momentum: '🔥 11 Gol di 4 Laga!',
    headline: 'Hattrick SALTO di Sayap Garuda Emas! Banteng Cisalak Nekat Goda Vansz Rp 138 Jt + 10 Sapi!',
    story: '11 gol dalam 4 laga termasuk gol SALTO & chip menit 89 yang bikin stadion baru Garuda terdiam! Usai dapat sponsor Juragan Sapi Rp 20 Jt (kas Rp 51 Jt!), Banteng Cisalak nekat ajukan paket rekor transfer plus 10 ekor sapi kurban demi menghentikan dominasi Madura!',
    quote: 'Kalau perlu seluruh peternakan Cisalak patungan, yang penting SIUUU pindah ke Kandang Sapi!',
    quoteBy: 'Juragan Sapi · Sponsor Banteng',
    source: '🎙️ Fabrizio Warkop · Tier 1',
    featured: true,
  },
  'gar-25': {
    targetClubId: 'dinamo-cimol',
    rivals: ['persatuan-ojol', 'banteng-cisalak'],
    heat: 4,
    prob: 89,
    customFee: 3,
    kicker: '🍡 BARTER PALING ABSURD',
    kickerStyle: 'kocak',
    category: 'kocak',
    momentum: '😂 Trending #1 Warkop',
    headline: 'Garuda Sudah Punya Ruang Ganti Baru, Cimol Goda Mang Cilok Rp 3 Jt + 1.000 Cimol Bojot!',
    story: 'Sejak Stadion Sayap Garuda Emas selesai direnovasi dan punya ruang ganti permanen, Dinamo Cimol mencium celah emas! Alun-Alun Gerobak langsung tawarkan Rp 3 Jt + 1.000 porsi cimol bojot + hak monopoli parkiran buat bajak gerobak & stopwatch sakti Mang Cilok!',
    quote: 'Stadion boleh megah, tapi kalau Mang Cilok pindah, siapa yang jadi wasit stopwatch pas latihan?!',
    quoteBy: 'Suporter Garuda · Tribun Bambu',
    source: '☕ Intel Tukang Gorengan · Tier 1',
    featured: true,
  },
  'fa-144': {
    targetClubId: 'persatuan-ojol',
    rivals: ['elang-gang-sempit', 'kampret-united'],
    heat: 4,
    prob: 85,
    customFee: 15,
    kicker: '🛵 SAGA COD JILID 5!',
    kickerStyle: 'kocak',
    category: 'kocak',
    momentum: '😂 Bolak-balik 4x!',
    headline: 'LOKI JILID 5?! Baru Balik ke Garuda, Persatuan Ojol Siapkan Operasi Beli Balik Lagi!',
    story: 'Transfer paling plot-twist sepanjang masa: Ojol ➜ Garuda (10 Jt) ➜ Ojol (10 Jt) ➜ Garuda! Belum sempat jersey Garuda-nya kering di jemuran, kurir Pangkalan Hijau membocorkan Ojol siap jemput Loki lagi jadi paket COD Jilid 5!',
    quote: 'Kontrak Loki udah kayak paket COD, dikirim ke Garuda, diretur ke Ojol, dikirim lagi!',
    quoteBy: 'Kurir Pangkalan Hijau',
    source: '🛵 Kurir Pangkalan Hijau · Tier 1',
    featured: true,
  },
  'gar-1': {
    targetClubId: 'kampret-united',
    rivals: ['dinamo-cimol', 'banteng-cisalak'],
    heat: 4,
    prob: 91,
    customFee: 17,
    kicker: '🚨 HERE WE GO! · EKS GARUDA',
    kickerStyle: 'herewego',
    category: 'herewego',
    momentum: '🚨 91% · Darurat 14 Gol!',
    headline: 'Pamit dari Garuda, Kiper OVR 83 Reski Tinggal Selangkah Lagi Selamatkan Kampret United!',
    story: 'Berstatus Free Agent usai pamit sebelum Pekan 3, kiper refleks 86 ini langsung jadi buruan paling panas! Kampret United yang sudah kebobolan 14 gol dari 3 laga (0 poin!) langsung sodorkan ban kapten & 12 obor VIP di Goa Kalong!',
    quote: 'Tolong Reski, gawang Goa Kalong udah kayak jalan tol — langsung starter tanpa tes!',
    quoteBy: 'Pelatih Kampret United',
    source: '📰 Wartawan Pinggir Lapangan · Tier 1',
    featured: true,
  },
  'egs-8': {
    targetClubId: 'real-madura',
    rivals: ['garuda-eleven', 'banteng-cisalak'],
    heat: 4,
    prob: 93,
    customFee: 78,
    kicker: '🚨 HERE WE GO! · GALACTICOS',
    kickerStyle: 'herewego',
    category: 'herewego',
    momentum: '🚨 93% · Tes medis warkop!',
    headline: 'Elang Dibantai 5-0 di Bernamadura, Seno Makin Dekat Gabung Real Madura!',
    story: 'Kekalahan telak 0-5 di karpet merah bikin ruang ganti Elang Gang Sempit retak! Bos Real Madura (kas Rp 68 Jt!) langsung tancap gas menyatukan Seno (OVR 86) bareng Cristiano Vansz & Rega — tinggal sepakat jatah nasi bebek bumbu hitam!',
    quote: 'Seno + Vansz + Rega + Sanzz di satu tim? Mending klub lain langsung patungan beli piala sendiri.',
    quoteBy: 'Komentar Top TikTok · 2.9rb ❤️',
    source: '🎙️ Fabrizio Warkop · Tier 1',
    featured: true,
  },
  'adm-mx65kjh1': {
    targetClubId: 'dinamo-cimol',
    rivals: ['elang-gang-sempit', 'real-madura'],
    heat: 3,
    prob: 78,
    customFee: 30,
    kicker: '🎯 MAESTRO BOLA MATI',
    kickerStyle: 'hot',
    category: 'war',
    momentum: '📈 Meledak di Pekan 4!',
    headline: '1 Assist Corner + Gol Freekick 3-2 vs Madura! Fidzz JR Langsung Diburu 3 Klub!',
    story: 'Sekali tampil di laga perdana Stadion Sayap Garuda Emas, Fidzz JR langsung mencuri panggung! Tendangan bebas roketnya yang bikin Garuda unggul 3-2 atas Real Madura bikin Dinamo Cimol & Elang Gang Sempit langsung kirim DM serius!',
    quote: 'Kaki kanannya kayak pakai GPS, umpan pojok kena kepala Ahza, freekick masuk pojok atas!',
    quoteBy: 'Wartawan Pinggir Lapangan',
    source: '🏟️ Intel Tribun Bambu Lt.2 · Tier 1',
    featured: true,
  },
  'ojl-1': {
    targetClubId: 'macan-kandang',
    rivals: ['dinamo-cimol', 'kampret-united'],
    heat: 3,
    prob: 81,
    customFee: 36,
    kicker: '🗼 PENAKLUK BENTENG MACAN',
    kickerStyle: 'drama',
    category: 'war',
    momentum: '🔥 5 Save & Clean Sheet!',
    headline: 'Pecahkan Rekor Kandang Macan (0-2), Kiper 197 cm Fariel Langsung Dibajak Macan Kandang?!',
    story: 'MOTM dengan 5 penyelamatan gila yang meruntuhkan rekor tak terkalahkan Benteng Macan! Prinsip Bos Macan Kandang simpel: kalau penyerang sendiri nggak bisa membobol tembok 197 cm ini, beli saja kipernya — rela cicil meski kas sisa Rp 9 Jt!',
    quote: 'Tinggi 197 cm berdiri di gawang lumpur Benteng Macan, mistarnya kelihatan setinggi lutut!',
    quoteBy: 'Mandor Benteng Macan',
    source: '🛵 Kurir Pangkalan Hijau · Tier 1',
    featured: true,
  },
  'egs-3': {
    targetClubId: 'garuda-eleven',
    rivals: ['macan-kandang', 'banteng-cisalak'],
    heat: 3,
    prob: 74,
    customFee: 24,
    kicker: '🤯 PLOT TWIST TERGILA',
    kickerStyle: 'drama',
    category: 'drama',
    momentum: '⚡ Fans terbelah dua!',
    headline: 'Kebobolan 4 Gol dari Vansz, Coach Dzaky Nekat Lirik Pelaku Cedera Fizz (Jiyad)?!',
    story: 'Baru saja kalah 3-4 dari hattrick Cristiano Vansz, gosip liar meledak di warkop: Garuda melirik Jiyad ("bola boleh lewat, kaki jangan") buat mengawal Vansz di putaran kedua! Suporter ribut besar — apalagi Rp 20 Jt kas Garuda masih dikunci buat beli balik Fizz!',
    quote: 'Kalau Jiyad masuk ruang ganti baru Sayap Garuda, Fizz pasti minta klausul beli baliknya dibatalin!',
    quoteBy: 'Intel Tribun Bambu Lt.2',
    source: '📱 Bocoran Live TikTok · Tier 1',
    featured: true,
  },
  'fa-175': {
    targetClubId: 'macan-kandang',
    rivals: ['kampret-united', 'elang-gang-sempit'],
    heat: 3,
    prob: 75,
    customFee: 28,
    kicker: '🧤 KIPER KODE "KELUAR"!',
    kickerStyle: 'hot',
    category: 'war',
    momentum: '📈 Saham naik +10 Jt!',
    headline: 'Pahlawan Double Save di Goa Kalong, Vann (OVR 81) Masuk Radar Darurat Macan Kandang!',
    story: 'Dua tepisan beruntun atas Adit di Pekan 3 plus keberaniannya hadapi gempuran Galacticos Madura di Pekan 4 bikin nilai pasar Vann meledak! Macan Kandang yang baru tumbang 0-2 di kandang siap menggoda kiper asal Cimahi ini!',
    quote: 'Begitu Vann teriak "KELUAR!", striker lawan aja ikut kaget dan mundur!',
    quoteBy: 'Intel Warkop Cimahi',
    source: '💬 DM Orang Dalam · Tier 1',
    featured: true,
  },
  'btc-10': {
    targetClubId: 'real-madura',
    rivals: ['garuda-eleven', 'macan-kandang'],
    heat: 3,
    prob: 80,
    customFee: 84,
    kicker: '⚔️ PERANG TOP SKOR #2',
    kickerStyle: 'hot',
    category: 'war',
    momentum: '🔥 6 Gol di 3 Laga!',
    headline: 'Brace Menit 86 vs Cimol! Real Madura (Kas Rp 68 Jt) & Garuda Rebutan Cecep!',
    story: '6 gol dalam 3 laga bikin Cecep jadi satu-satunya striker yang sanggup mengejar Cristiano Vansz di daftar Top Skor! Real Madura siap tebus dari kas sponsor Toko Emas, tapi Banteng (kas Rp 51 Jt!) ogah melepas bintang utamanya!',
    quote: 'Kas kami Rp 51 Jt dari Juragan Sapi, kami nggak butuh uang — Cecep cuma dijual kalau bayar 2x lipat!',
    quoteBy: 'Bos Banteng Cisalak',
    source: '☕ Intel Warkop Cisalak · Tier 1',
    featured: true,
  },
  'gar-3': {
    targetClubId: 'dinamo-cimol',
    rivals: ['kampret-united', 'elang-gang-sempit'],
    heat: 4,
    prob: 88,
    customFee: 15,
    kicker: '🛡️ STOPPER EKS GARUDA',
    kickerStyle: 'herewego',
    category: 'herewego',
    momentum: '🚨 88% · Bebas transfer!',
    headline: 'Here We Go? Eks Kapten Lini Belakang Garuda Syihab (OVR 81) Merapat ke Dinamo Cimol!',
    story: 'Berstatus Free Agent usai pamit bersama Reski & Fariza sebelum Pekan 3, Syihab langsung jadi buruan utama Dinamo Cimol (posisi 7, baru 1 poin) yang lelah terus kebobolan gol telat di menit 86!',
    quote: 'Duet Syihab + Alghazali eks Garuda di belakang? Alun-Alun Gerobak bakal jadi benteng baja!',
    quoteBy: 'Bos Dinamo Cimol',
    source: '📰 Wartawan Pinggir Lapangan · Tier 1',
    featured: true,
  },
  'gar-10': {
    targetClubId: 'banteng-cisalak',
    rivals: ['elang-gang-sempit', 'dinamo-cimol'],
    heat: 3,
    prob: 79,
    customFee: 24,
    kicker: '😤 DRAMA BANGKU CADANGAN',
    kickerStyle: 'drama',
    category: 'drama',
    momentum: '📈 Kas Banteng Rp 51 Jt!',
    headline: 'OVR 84 Masih Jadi Cadangan Yan Jr! Banteng Cisalak Siap Tebus Shakes Pakai Duit Juragan Sapi!',
    story: 'Tembakan 91 & kecepatan 90 tapi tetap duduk di bench saat Garuda kalah 3-4 dari Madura! Banteng Cisalak yang baru terima suntikan Rp 20 Jt dari Juragan Sapi langsung sodorkan nomor 10 keramat & jaminan starter!',
    quote: 'Pemain OVR 84 disimpan di bangku cadangan itu kriminal — sini ke Cisalak langsung duet sama Cecep!',
    quoteBy: 'Asisten Pelatih Banteng Cisalak',
    source: '💬 DM Orang Dalam · Tier 1',
    featured: true,
  },
  'rmd-7': {
    targetClubId: 'elang-gang-sempit',
    rivals: ['dinamo-cimol', 'persatuan-ojol'],
    heat: 3,
    prob: 76,
    customFee: 23,
    kicker: '🚀 ROKET JARAK JAUH 2-2!',
    kickerStyle: 'hot',
    category: 'war',
    momentum: '🔥 Viral gol ke Garuda!',
    headline: 'Gol Geledek Jarak Jauh ke Gawang Garuda Bikin Elang Gang Sempit Kejar Opay!',
    story: 'Tembakan meriam Opay yang menyamakan skor 2-2 di Pekan 4 langsung tembus FYP! Elang Gang Sempit yang baru dibantai 0-5 langsung kirim proposal darurat demi punya penembak jarak jauh andalan di Gang Buntu!',
    quote: 'Dari luar kotak penalti aja bolanya nggak kelihatan, gimana kalau main di lapangan sempit Gang Buntu!',
    quoteBy: 'Manajer Elang Gang Sempit',
    source: '📱 Bocoran Live TikTok · Tier 1',
    featured: true,
  },
  'gar-13': {
    targetClubId: 'persatuan-ojol',
    rivals: ['elang-gang-sempit', 'garuda-eleven'],
    heat: 3,
    prob: 70,
    customFee: 26,
    kicker: '💔 SUPER-SUB GALAU?',
    kickerStyle: 'drama',
    category: 'drama',
    momentum: '👀 Sulit geser Vansz',
    headline: 'Baru Gol Debut 5-0 Tapi Kalah Saing Sama Vansz, Rega Digoda Pangkalan Hijau!',
    story: 'Ditebus Rp 16 Jt dari Garuda & langsung cetak gol debut vs Elang, tapi selama Cristiano Vansz masih mengemas 11 gol dari 4 laga, Rega terancam cuma jadi penghangat karpet merah! Ojol & Elang siap tawarkan menit bermain penuh!',
    quote: 'Di Madura cuma jadi cadangan Vansz, mending ke Ojol langsung jadi ujung tombak bareng Yafiq!',
    quoteBy: 'Kurir Pangkalan Hijau',
    source: '🛵 Kurir Pangkalan Hijau · Tier 2',
    featured: true,
  },
  'egs-5': {
    targetClubId: 'garuda-eleven',
    rivals: ['banteng-cisalak'],
    heat: 3,
    prob: 77,
    customFee: 46,
    kicker: '💔 DRAMA ANAK HILANG',
    kickerStyle: 'drama',
    category: 'drama',
    momentum: '🔥 Tertangkap CCTV!',
    headline: 'Usai Elang Remuk 0-5, Raka Kepergok Ngintip Tribun Bambu Baru Sayap Garuda Emas!',
    story: 'Dulu bikin sakit hati mantan lewat gol 3-3 menit 87, eh pas Elang baru dibantai 5-0 oleh Madura, Raka tertangkap CCTV jemuran lagi duduk dekat stadion baru Garuda! Netizen langsung ribut: kangen mantan atau cuma beli cilok?!',
    quote: 'Cuma lihat tribun bambu 2 tingkatnya doang bang, keren banget... (kalau diajak balik ya dipikirin).',
    quoteBy: 'Klarifikasi Raka di Live',
    source: '📹 CCTV Jemuran Gang · Tier 1',
    featured: true,
  },
  'fa-184': {
    targetClubId: 'kampret-united',
    rivals: ['persatuan-ojol', 'dinamo-cimol'],
    heat: 4,
    prob: 92,
    customFee: 10,
    kicker: '🦇 OPERASI BANGKIT 0 POIN',
    kickerStyle: 'herewego',
    category: 'herewego',
    momentum: '🚨 92% · Tinggal teken!',
    headline: 'Baru 1 Gol di 3 Laga & 0 Poin, Kampret United Kebut Free Agent OVR 80 Aksha!',
    story: 'Kas Rp 8 Jt bukan alasan menyerah! Terbenam di posisi 8 usai kalah 1-2 dari Garuda, Kampret United tancap gas merampungkan striker "tendangan roket" asal Juwana (OVR 80) bebas transfer demi mengakhiri paceklik poin!',
    quote: 'Target Pekan 4 cuma satu: menang perdana lalu potong tumpeng gede di Goa Kalong!',
    quoteBy: 'Pelatih Kampret United',
    source: '📰 Wartawan Pinggir Lapangan · Tier 1',
    featured: true,
  },
  'dcm-11': {
    targetClubId: 'macan-kandang',
    rivals: ['persatuan-ojol', 'real-madura'],
    heat: 3,
    prob: 78,
    customFee: 68,
    kicker: '⚔️ REBUTAN 3 KLUB',
    kickerStyle: 'drama',
    category: 'war',
    momentum: '🔥 Cimol terpuruk #7',
    headline: 'Cimol Terpuruk di Posisi 7, San Maoelana (OVR 85) Langsung Jadi Rebutan 3 Klub!',
    story: 'Dinamo Cimol baru mengoleksi 1 poin dari 3 laga — klub-klub besar langsung mencium peluang membajak bintang kaki kiri Alun-Alun Gerobak! Bos Cimol mati-matian nahan dengan kontrak seumur hidup plus cimol gratis!',
    quote: 'Jual San? Mending kami jual 3 gerobak cimol daripada lepas pemain OVR 85 ini!',
    quoteBy: 'Bos Dinamo Cimol',
    source: '💬 DM Orang Dalam · Tier 1',
    featured: true,
  },
  'fa-109': {
    targetClubId: 'macan-kandang',
    rivals: ['garuda-eleven', 'real-madura'],
    heat: 4,
    prob: 89,
    customFee: 10,
    kicker: '💣 FREE AGENT REBUTAN 3 KLUB',
    kickerStyle: 'herewego',
    category: 'herewego',
    momentum: '🚨 89% · Rebutan sengit',
    headline: 'Tendangan "Roberto Carlos" Lamongan Ibrahim Baim (OVR 80) Bikin 3 Klub Panik!',
    story: 'Usai rekor kandang Benteng Macan pecah 0-2, Macan Kandang langsung ngebut mengikat Free Agent paling panas ini! Tapi Garuda dan Real Madura masih siap menikung sebelum deadline Pekan 4!',
    quote: 'Tendangan pisang dari tengah lapangan di Benteng Macan? Auto sobek jaring lawan!',
    quoteBy: 'Bocoran Live TikTok',
    source: '📱 Bocoran Live TikTok · Tier 1',
    featured: true,
  },
  'ojl-10': {
    targetClubId: 'kampret-united',
    rivals: ['dinamo-cimol', 'elang-gang-sempit'],
    heat: 3,
    prob: 69,
    customFee: 32,
    kicker: '📢 TARIF "OVR 89" NAIK!',
    kickerStyle: 'kocak',
    category: 'kocak',
    momentum: '😂 3 Gol di 3 Laga!',
    headline: 'Bobol Benteng Macan, Yafiq Naikkan Gaji Pakai Tarif "OVR 89" — 2 Klub Langsung Pusing!',
    story: 'Koleksi 3 gol di 3 laga (termasuk gol pembuka 2-0 di Benteng Macan!) bikin Yafiq (OVR resmi 79, klaim pribadi 89) makin pede minta gaji setara Cristiano Vansz! Agennya bersikeras rating aslinya sengaja dipotong admin!',
    quote: 'Di kertas 79, di lapangan rasa 89 — sekarang udah bobol Macan, harusnya OVR 92 dong bos!',
    quoteBy: 'Sumber Dekat Pangkalan Hijau',
    source: '🛵 Kurir Pangkalan Hijau · Tier 2',
    featured: true,
  },
  'rmd-5': {
    targetClubId: 'banteng-cisalak',
    rivals: ['garuda-eleven'],
    heat: 3,
    prob: 82,
    customFee: 56,
    kicker: '🚀 BEK ROKET RP 56 JT',
    kickerStyle: 'hot',
    category: 'war',
    momentum: '🔥 Kas Banteng Rp 51 Jt!',
    headline: 'Dapat Duit Juragan Sapi, Banteng Cisalak Kembali Kejar "Maldini" Madura!',
    story: 'Sejak melepas Opik ke Macan Kandang, pos bek kiri juara bertahan masih butuh tembok kelas atas! Dengan kas tebal Rp 51 Jt, Banteng kembali mengetuk pintu Santiago Bernamadura buat bek roket OVR 83 ini!',
    quote: 'Duit sponsor Juragan Sapi masih utuh — cukup buat datangkan Maldini versi Tarkam!',
    quoteBy: 'Intel Warkop Cisalak',
    source: '📰 Wartawan Pinggir Lapangan · Tier 1',
    featured: false,
  },
  'mck-10': {
    targetClubId: 'real-madura',
    rivals: ['garuda-eleven', 'banteng-cisalak'],
    heat: 3,
    prob: 73,
    customFee: 64,
    kicker: '👑 PENAKLUK BERNAMADURA',
    kickerStyle: 'hot',
    category: 'war',
    momentum: '👀 Efek kalah 0-2 Ojol',
    headline: 'Rekor Kandang Macan Pecah, Sultan Madura Langsung Goda Target Man 180 cm Alex!',
    story: 'Macan Kandang belum pernah menang di 3 laga (2 poin)! Bos Real Madura (kas Rp 68 Jt!) langsung menguji kesetiaan Alex (OVR 84) — satu-satunya pemain yang sanggup menahan imbang Madura di Pekan 1!',
    quote: 'Kas kami Rp 68 Jt dari sponsor Toko Emas — tinggal sebut angka, besok langsung tes medis!',
    quoteBy: 'Orang Dalam Real Madura',
    source: '🎙️ Fabrizio Warkop · Tier 1',
    featured: false,
  },
  'btc-11': {
    targetClubId: 'garuda-eleven',
    rivals: ['elang-gang-sempit'],
    heat: 3,
    prob: 76,
    customFee: 54,
    kicker: '🩹 MISI TANDEM YAN JR',
    kickerStyle: 'hot',
    category: 'war',
    momentum: '🔒 Kas Garuda Rp 20 Jt dikunci Fizz',
    headline: 'Rp 20 Jt Dikunci Buat Beli Balik Fizz, Garuda Nego Cicilan "Si Kijang" Ade!',
    story: 'Sambil menunggu Fizz pulih (klausul beli balik Rp 20 Jt dikunci!), Coach Dzaky butuh pelari cepat bertabur assist (3 assist!) di depan. Kabarnya Garuda nawar sistem DP Rp 20 Jt + cicilan 4 pekan ke Banteng!',
    quote: 'Kas Rp 40 Jt tapi separuhnya dikunci buat Fizz — kalau Banteng mau cicilan 0%, langsung gas!',
    quoteBy: 'Bendahara Sayap Garuda',
    source: '📱 Bocoran Live TikTok · Tier 1',
    featured: false,
  },
};

// Breaking live wire items (latest Pekan 4 drama updates from the Tarkam rumor mill)
const RUMOR_LIVE_WIRE = [
  { time: '1 mnt lalu', badge: '🚨 TUKAR JERSEY', style: 'herewego', playerId: 'fa-162', text: 'GEMPAR! Habis tukar jersey sama Vansz pasca-laga 3-4, Real Madura langsung lempar proposal Rp 34 Jt buat Ahza!' },
  { time: '5 mnt lalu', badge: '💣 DUET MAUT', style: 'hot', playerId: 'gar-26', text: 'Bos Real Madura (kas Rp 68 Jt!) siap pecah celengan Rp 66 Jt demi duetkan Yan Jr (OVR 86) bareng Cristiano Vansz!' },
  { time: '11 mnt lalu', badge: '👑 REKOR', style: 'hot', playerId: 'rmd-10', text: '11 gol di 4 laga + hattrick SALTO! Banteng Cisalak (sponsor Juragan Sapi!) nekat goda Vansz Rp 138 Jt + 10 sapi!' },
  { time: '18 mnt lalu', badge: '🍡 ABSURD', style: 'kocak', playerId: 'gar-25', text: 'Garuda udah punya ruang ganti baru, Dinamo Cimol langsung rayu Mang Cilok Rp 3 Jt + 1.000 porsi cimol bojot!' },
  { time: '26 mnt lalu', badge: '🛵 JILID 5', style: 'kocak', playerId: 'fa-144', text: 'Loki baru aja balik ke Garuda setelah 4x bolak-balik — eh Persatuan Ojol siapkan operasi COD Jilid 5!' },
  { time: '34 mnt lalu', badge: '🚨 EKS GARUDA', style: 'herewego', playerId: 'gar-1', text: 'Fabrizio Warkop: Reski (OVR 83, Free Agent) 91% merapat ke Kampret United demi tutup kebobolan 14 gol!' },
  { time: '42 mnt lalu', badge: '🎯 FREEKICK', style: 'hot', playerId: 'adm-mx65kjh1', text: 'Gol tendangan bebas 3-2 + assist corner lawan Madura bikin Fidzz JR langsung jadi rebutan 3 klub!' },
  { time: '55 mnt lalu', badge: '🗼 TEMBOK', style: 'drama', playerId: 'ojl-1', text: 'Habis bikin Macan Kandang kalah perdana di kandang (0-2), Fariel (197 cm) malah diburu balik Macan Kandang!' },
];

function rumorEscapeHtml(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function rumorHash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h;
}

let rumorToastTimer = null;
function showRumorToast(msg) {
  const el = document.getElementById('rumorToast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  if (rumorToastTimer) clearTimeout(rumorToastTimer);
  rumorToastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

function copyTextToClipboard(text, successMsg) {
  const done = () => showRumorToast(successMsg || '✅ Gosip tersalin! Siap tempel ke TikTok / WA!');
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done).catch(() => {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (e) { /* ignore */ }
      document.body.removeChild(ta);
      done();
    });
  } else {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) { /* ignore */ }
    document.body.removeChild(ta);
    done();
  }
}

function shareRumorById(playerId) {
  const p = MARKET_PLAYERS.find((x) => x.id === playerId);
  if (!p) return;
  const r = rumorInfo(p);
  if (!r) return;
  const text = [
    `${r.kicker} · TARKAMMARKT`,
    `📰 ${r.headline}`,
    `🔁 ${p.name} (${p.clubName}) ➜ ${r.rival.name} · Valuasi ${formatRupiah(r.fee)} · Peluang ${r.prob}%`,
    `💬 "${r.story}"`,
    `Vote GAS atau HOAX di https://resberg.github.io/garuda-tarkam-market/ 🔥`,
  ].join('\n');
  copyTextToClipboard(text, `📋 Gosip ${p.name} tersalin! Siap kirim ke TikTok / WA!`);
}

function getRumorVotesMap() {
  try {
    return JSON.parse(localStorage.getItem('tarkam-rumor-votes-v1') || '{}');
  } catch (e) {
    return {};
  }
}

function saveRumorVotesMap(map) {
  try {
    localStorage.setItem('tarkam-rumor-votes-v1', JSON.stringify(map));
  } catch (e) { /* ignore */ }
}

function getVoteTallies(playerId, prob, isFeatured) {
  const h = rumorHash('vote-' + playerId);
  const baseTotal = isFeatured ? 210 + (h % 340) : 28 + (h % 95);
  const gasRatio = Math.max(0.22, Math.min(0.89, (prob + ((h % 17) - 8)) / 100));
  let gas = Math.round(baseTotal * gasRatio);
  let hoax = Math.max(3, baseTotal - gas);
  const userVote = getRumorVotesMap()[playerId] || null;
  if (userVote === 'gas') gas += 1;
  if (userVote === 'hoax') hoax += 1;
  const total = gas + hoax;
  return {
    gas,
    hoax,
    total,
    gasPct: Math.round((gas / total) * 100),
    hoaxPct: Math.round((hoax / total) * 100),
    userVote,
  };
}

function toggleRumorVote(playerId, choice) {
  const map = getRumorVotesMap();
  const prev = map[playerId];
  if (prev === choice) {
    delete map[playerId];
    showRumorToast('↩️ Vote kamu dibatalkan.');
  } else {
    map[playerId] = choice;
    showRumorToast(choice === 'gas' ? '🔥 Kamu vote GAS! Ruang ganti makin panas!' : '❄️ Kamu vote HOAX! Dasar gosip warkop!');
  }
  saveRumorVotesMap(map);
  renderRumorSpotlight();
  renderRumorSagas();
  renderRumorBoard();
  // Also refresh modal vote buttons if this player's modal is open
  const modal = document.getElementById('playerModal');
  if (modal && modal.classList.contains('open') && modal.dataset.activePid === playerId) {
    const p = MARKET_PLAYERS.find((x) => x.id === playerId);
    const r = p ? rumorInfo(p) : null;
    const voteWrap = modal.querySelector('.modal-rumor-vote-slot');
    if (p && r && voteWrap) {
      voteWrap.innerHTML = renderVoteButtonsHtml(p, r, true);
      bindVoteButtons(voteWrap);
    }
  }
}

function renderCashCheckHtml(p, r, compact = false) {
  if (!r || !r.rival) return '';
  const cash = Number(r.rival.cash) || 0;
  if (p && p.role === 'free') {
    const freeTxt = compact
      ? `🆓 Bebas Transfer · Cuma Nego Gaji (Kas ${formatRupiah(cash)})`
      : `🆓 Status Free Agent (Rp 0 Tebusan) · Tinggal Nego Bonus & Gaji (Kas ${formatRupiah(cash)})`;
    return `<div class="rumor-cash-check rich">${rumorEscapeHtml(freeTxt)}</div>`;
  }
  const isGaruda = r.rival.id === 'garuda-eleven';
  const usable = isGaruda ? Math.max(0, cash - 20) : cash;
  const fee = Number(r.fee) || 0;

  let cls = 'broke';
  let text = '';
  if (usable >= fee) {
    cls = 'rich';
    text = compact
      ? `💸 Kas Cukup (${formatRupiah(cash)})`
      : `💸 Kas Sultan Cukup · Punya ${formatRupiah(cash)}`;
  } else if (isGaruda && cash >= fee * 0.5) {
    cls = 'mid';
    text = compact
      ? `🔒 Rp 20 Jt dikunci Fizz · Perlu Cicil`
      : `🔒 Kas ${formatRupiah(cash)} (Rp 20 Jt dikunci beli balik Fizz) · Perlu DP + Cicilan`;
  } else if (cash >= fee * 0.55) {
    cls = 'mid';
    text = compact
      ? `🤝 Perlu Cicil (Kas ${formatRupiah(cash)})`
      : `🤝 Perlu Nego DP + Cicilan · Kas ${formatRupiah(cash)}`;
  } else {
    cls = 'broke';
    text = compact
      ? `🚨 Kas Mepet (${formatRupiah(cash)}) · Patungan!`
      : `🚨 Kas Mepet (${formatRupiah(cash)}) · Harus Patungan / Barter!`;
  }
  return `<div class="rumor-cash-check ${cls}">${rumorEscapeHtml(text)}</div>`;
}

const WARKOP_REACTIONS = [
  { key: 'fire', emoji: '🔥', label: 'Panas' },
  { key: 'shock', emoji: '😱', label: 'Plot Twist' },
  { key: 'laugh', emoji: '😂', label: 'Ngakak' },
  { key: 'money', emoji: '💸', label: 'Sultan' },
];

function getWarkopReactMap() {
  try {
    return JSON.parse(localStorage.getItem('tarkam-warkop-react-v1') || '{}');
  } catch (e) {
    return {};
  }
}

function toggleWarkopReact(playerId, reactKey) {
  const map = getWarkopReactMap();
  const prev = map[playerId];
  if (prev === reactKey) {
    delete map[playerId];
    showRumorToast('↩️ Reaksi warkop dibatalkan.');
  } else {
    map[playerId] = reactKey;
    const def = WARKOP_REACTIONS.find((x) => x.key === reactKey);
    showRumorToast(def ? `${def.emoji} Reaksi "${def.label}" tercatat di warkop!` : '✅ Reaksi tercatat!');
  }
  try {
    localStorage.setItem('tarkam-warkop-react-v1', JSON.stringify(map));
  } catch (e) { /* ignore */ }
  renderRumorSpotlight();
}

function renderWarkopReactBar(playerId) {
  const userPick = getWarkopReactMap()[playerId] || null;
  const baseH = rumorHash('react-' + playerId);
  return `
    <div class="rumor-react-bar" aria-label="Reaksi netizen warkop">
      ${WARKOP_REACTIONS.map((rx, idx) => {
        const seed = 32 + ((baseH >>> (idx * 5)) % 148);
        const active = userPick === rx.key;
        const count = seed + (active ? 1 : 0);
        return `
          <button type="button" class="rumor-react-btn ${active ? 'active' : ''}" data-react-pid="${playerId}" data-react-key="${rx.key}">
            <span>${rx.emoji}</span>
            <span class="rumor-react-lbl">${rx.label}</span>
            <span class="rumor-react-cnt">${count}</span>
          </button>
        `;
      }).join('')}
    </div>
  `;
}

function renderDealStageHtml(heat) {
  return `
    <div class="rumor-stepper" aria-label="Tahap negosiasi">
      ${RUMOR_DEAL_STAGES.map((st) => {
        const done = st.step <= heat;
        const current = st.step === heat;
        return `
          <div class="rumor-step ${done ? 'done' : ''} ${current ? 'current' : ''}">
            <span class="rumor-step-dot">${st.icon}</span>
            <span class="rumor-step-lbl">${st.label}</span>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function buildGeneratedRumorStory(p, rival, lv, rivalsList, h) {
  const flavor = RUMOR_CLUB_FLAVOR[rival.id] || {
    place: `markas ${rival.name}`,
    perk: 'tawaran menggiurkan',
    vibe: `gaya main ${rival.name}`,
  };
  const posWord = p.posGroup === 'GK' ? 'kiper' : p.posGroup === 'DEF' ? 'bek' : p.posGroup === 'MID' ? 'gelandang' : 'penyerang';
  const isFree = p.role === 'free';
  const isWar = rivalsList.length > 0;

  if (isFree) {
    const freeHotTemplates = [
      `Agen ${p.name} kepergok ngopi saset di ${flavor.place} — negosiasi bebas transfer tinggal selangkah lagi!`,
      `${rival.name} sudah kirim DM TikTok serius ke ${p.name}! Kabarnya tinggal cocokkan nomor punggung & ${flavor.perk}.`,
      `Status Free Agent bikin ${rival.name} bergerak kilat! Cocok banget masuk ${flavor.vibe}.`,
      `Bocoran live malam tadi: ${p.name} disebut hampir pasti merapat ke ${rival.name} tanpa biaya tebusan!`,
      `Pelatih ${rival.name} kepincut profil ${posWord} OVR ${p.ovr} ini — kabarnya sudah siapkan jersey latihan!`,
    ];
    const freeWarmTemplates = [
      `Pemandu bakat ${rival.name} rutin mantau komentar & highlight ${p.name}, masuk daftar pendek Pekan 4.`,
      `${rival.name} masih hitung slot skuad sebelum resmi ajukan kontrak ke ${p.name} (${posWord} OVR ${p.ovr}).`,
      `Kabar dari ${flavor.place}: nama ${p.name} sering disebut di rapat malam pelatih ${rival.name}.`,
      `Belum ada tanda tangan, tapi ${p.name} sudah saling follow akun suporter ${rival.name}!`,
    ];
    const freeGossipTemplates = [
      `Baru tahap cek ombak — ${rival.name} kabarnya lirik ${p.name} kalau bursa akhir pekan mulai panas.`,
      `Gosip warkop menyebut ${rival.name} tertarik uji coba ${p.name} di sesi sparing malam.`,
      `Masih rumor tipis: ada yang lihat nama ${p.name} di catatan kertas lecek asisten pelatih ${rival.name}.`,
    ];
    const pool = lv.heat >= 3 ? freeHotTemplates : lv.heat === 2 ? freeWarmTemplates : freeGossipTemplates;
    return pool[h % pool.length];
  }

  if (isWar && lv.heat >= 3) {
    const otherClub = rivalsList[0];
    const warTemplates = [
      `Perang harga memanas! ${rival.name} unggul tipis, tapi ${otherClub.name} siap menikung di tikungan terakhir!`,
      `Dua klub rebutan ${p.name}! ${rival.name} sodorkan ${flavor.perk}, sementara ${otherClub.name} ikut memantau ketat.`,
      `Ruang ganti ${p.clubName} geger — ${rival.name} & ${otherClub.name} sama-sama antre tebus ${posWord} OVR ${p.ovr} ini!`,
      `Bursa mendidih! ${rival.name} jadi favorit, tapi ${otherClub.name} belum menyerah kejar tanda tangan ${p.name}.`,
    ];
    return warTemplates[h % warTemplates.length];
  }

  const clubHotTemplates = [
    `${rival.name} serius membidik ${p.name} buat memperkuat ${flavor.vibe} — manajemen ${p.clubName} mulai pasang harga tinggi!`,
    `Terendus kamera di sekitar ${flavor.place}! ${rival.name} kabarnya siap tebus mahal demi boyong ${posWord} andalan ${p.clubName} ini.`,
    `Negosiasi antar bos klub mulai panas: ${rival.name} goda ${p.name} pakai ${flavor.perk}.`,
    `Suporter ${p.clubName} ketar-ketir! ${rival.name} dikabarkan sudah ajukan penawaran resmi di atas harga pasar.`,
  ];
  const clubWarmTemplates = [
    `${rival.name} terus memantau performa ${p.name} — cocok banget jadi tambahan tenaga di lini ${p.pos}.`,
    `Belum ada proposal resmi, tapi pelatih ${rival.name} disebut penggemar berat gaya main ${p.name}.`,
    `Gosip di ${flavor.place}: ${rival.name} bakal bergerak kalau ${p.clubName} membuka pintu negosiasi.`,
    `${rival.name} menyiapkan rencana cadangan dengan mengincar ${p.name} menjelang bursa tengah musim.`,
  ];
  const clubGossipTemplates = [
    `Baru sebatas lirikan mata — ${rival.name} kabarnya tanya-tanya harga ${p.name} lewat obrolan santai.`,
    `Rumor tipis pinggir lapangan: nama ${p.name} masuk daftar pantauan jauh ${rival.name}.`,
    `Masih jauh dari deal, tapi fans ${rival.name} ramai-ramai mention nama ${p.name} di kolom komentar!`,
  ];
  const pool = lv.heat >= 3 ? clubHotTemplates : lv.heat === 2 ? clubWarmTemplates : clubGossipTemplates;
  return pool[h % pool.length];
}

function getCustomRumorsMap() {
  return (window.__ADMIN_UPDATES__ && window.__ADMIN_UPDATES__.customRumors) || {};
}

function rumorInfo(p) {
  if (!p) return null;
  if (p.injury) return null;

  const customMap = getCustomRumorsMap();
  const custom = customMap[p.id];
  const h = rumorHash(p.id + '|' + p.name + '|' + p.clubId);

  // 1. Owner Admin custom rumor takes top priority
  if (custom && typeof custom === 'object') {
    if (custom.disabled) return null;
    const rival = CLUBS.find((c) => c.id === custom.targetClubId);
    if (rival && rival.id !== p.clubId) {
      const heat = Math.max(1, Math.min(4, Number(custom.heat) || 3));
      const lvMap = {
        4: { mult: 1.95, label: 'HERE WE GO!', icon: '🚨' },
        3: { mult: 1.8, label: 'PANAS', icon: '🔥🔥🔥' },
        2: { mult: 1.4, label: 'HANGAT', icon: '🔥🔥' },
        1: { mult: 1.15, label: 'GOSIP', icon: '🔥' },
      };
      const meta = lvMap[heat] || lvMap[3];
      const fee = Number(custom.customFee) > 0
        ? Number(custom.customFee)
        : Math.max(p.value + 1, Math.round(p.value * meta.mult));
      const prob = Math.max(10, Math.min(99, Number(custom.prob) || (heat === 4 ? 92 : heat === 3 ? 78 : heat === 2 ? 55 : 30)));
      const rivalsList = (Array.isArray(custom.rivals) ? custom.rivals : [])
        .map((cid) => CLUBS.find((c) => c.id === cid))
        .filter((c) => c && c.id !== p.clubId && c.id !== rival.id);
      return {
        heat,
        label: meta.label,
        icon: meta.icon,
        rival,
        rivals: rivalsList,
        fee,
        pct: Math.round((fee / Math.max(1, p.value) - 1) * 100),
        prob,
        kicker: custom.kicker || (heat === 4 ? '🚨 HERE WE GO! · OWNER' : '⚡ BREAKING OWNER'),
        kickerStyle: heat === 4 ? 'herewego' : 'custom',
        category: custom.category || (heat === 4 ? 'herewego' : rivalsList.length ? 'war' : 'drama'),
        momentum: custom.momentum || '⚡ Breaking Eksklusif Owner',
        headline: custom.headline || `${p.name} Dirumorkan Merapat ke ${rival.name}!`,
        story: custom.story || `Kabar eksklusif langsung dari admin liga: ${p.name} masuk incaran serius ${rival.name}!`,
        quote: custom.quote || null,
        quoteBy: custom.quoteBy || null,
        source: custom.source || '🎙️ Bocoran Resmi Owner · Tier 1',
        featured: Boolean(custom.featured),
        isCustom: true,
      };
    }
  }

  // 2. Curated storyline saga (if player hasn't already joined target club)
  const saga = FEATURED_RUMOR_SAGAS[p.id];
  if (saga) {
    const rival = CLUBS.find((c) => c.id === saga.targetClubId);
    if (rival && rival.id !== p.clubId) {
      const lvMeta = saga.heat === 4
        ? { mult: 1.95, label: 'HERE WE GO!', icon: '🚨' }
        : saga.heat === 3
          ? { mult: 1.8, label: 'PANAS', icon: '🔥🔥🔥' }
          : { mult: 1.4, label: 'HANGAT', icon: '🔥🔥' };
      const fee = Number(saga.customFee) > 0
        ? Number(saga.customFee)
        : Math.max(p.value + 1, Math.round(p.value * lvMeta.mult));
      const rivalsList = (saga.rivals || [])
        .map((cid) => CLUBS.find((c) => c.id === cid))
        .filter((c) => c && c.id !== p.clubId && c.id !== rival.id);
      return {
        heat: saga.heat,
        label: lvMeta.label,
        icon: lvMeta.icon,
        rival,
        rivals: rivalsList,
        fee,
        pct: Math.round((fee / Math.max(1, p.value) - 1) * 100),
        prob: saga.prob,
        kicker: saga.kicker,
        kickerStyle: saga.kickerStyle || 'hot',
        category: saga.category || (saga.heat === 4 ? 'herewego' : 'war'),
        momentum: saga.momentum || '🔥 Sedang ramai dibahas',
        headline: saga.headline,
        story: saga.story,
        quote: saga.quote || null,
        quoteBy: saga.quoteBy || null,
        source: saga.source,
        featured: Boolean(saga.featured),
        isCustom: false,
      };
    }
  }

  // 3. Standard generated rumor from p.rumor string
  if (!p.rumor) return null;
  const lv = RUMOR_LEVELS.find((l) => l.re.test(p.rumor));
  if (!lv) return null;
  const rival = CLUBS.find((c) => c.name === p.rumor.replace(lv.re, ''));
  if (!rival || rival.id === p.clubId) return null;

  // Upgrade some top Free Agents / stars with "Hampir deal dengan" to heat 4 (HERE WE GO!)
  const isHereWeGo = /^Hampir deal dengan /.test(p.rumor) && (p.ovr >= 80 || h % 5 === 0);
  const heat = isHereWeGo ? 4 : lv.heat;
  const label = isHereWeGo ? 'HERE WE GO!' : lv.label;
  const icon = isHereWeGo ? '🚨' : lv.icon;
  const mult = isHereWeGo ? 1.9 : lv.mult;
  const fee = Math.max(p.value + 1, Math.round(p.value * mult));

  const baseProb = isHereWeGo ? 87 : lv.baseProb;
  const prob = Math.max(18, Math.min(95, baseProb + ((h % 15) - 6)));

  // Generate 1-2 rival clubs for bidding wars on star players / hot targets
  const rivalsList = [];
  if (heat >= 3 && (p.ovr >= 79 || p.value >= 20)) {
    const others = CLUBS.filter((c) => c.id !== p.clubId && c.id !== rival.id);
    if (others.length) {
      rivalsList.push(others[h % others.length]);
      if (p.ovr >= 83 && others.length > 1) {
        rivalsList.push(others[(h + 3) % others.length]);
      }
    }
  }

  const srcPool = heat >= 3 ? RUMOR_SOURCES.slice(0, 5) : RUMOR_SOURCES;
  const srcObj = srcPool[h % srcPool.length];
  const story = buildGeneratedRumorStory(p, rival, { ...lv, heat }, rivalsList, h);

  return {
    heat,
    label,
    icon,
    rival,
    rivals: rivalsList,
    fee,
    pct: Math.round((fee / Math.max(1, p.value) - 1) * 100),
    prob,
    kicker: rivalsList.length > 0 ? `⚔️ REBUTAN ${rivalsList.length + 1} KLUB` : `${icon} ${label}`,
    kickerStyle: heat === 4 ? 'herewego' : 'hot',
    category: heat === 4 ? 'herewego' : rivalsList.length > 0 ? 'war' : 'drama',
    momentum: heat === 4 ? '🚨 Hampir resmi!' : heat === 3 ? '🔥 Lagi panas' : '👀 Pantauan warkop',
    headline: `${p.name} ➜ ${rival.name}`,
    story,
    quote: null,
    quoteBy: null,
    source: `${srcObj.icon} ${srcObj.name} · ${srcObj.tier}`,
    featured: false,
    isCustom: false,
  };
}

function getAllRumors() {
  return MARKET_PLAYERS.map((p) => ({ p, r: rumorInfo(p) })).filter((x) => x.r);
}

const rumorState = {
  filter: 'all',
  sagaCat: 'all',
  sagaExpanded: false,
  club: 'all',
  sort: 'fee-desc',
  q: '',
  lastRandomId: null,
  spotlightIdx: 0,
};

function openRandomHotRumor() {
  const all = getAllRumors();
  const hotPool = all.filter((x) => x.r.featured || x.r.heat >= 3 || x.r.rivals.length > 0);
  const pool = hotPool.length > 1 ? hotPool : all;
  if (!pool.length) return;
  let pick = pool[Math.floor(Math.random() * pool.length)];
  if (pool.length > 1 && pick.p.id === rumorState.lastRandomId) {
    pick = pool[(pool.indexOf(pick) + 1) % pool.length];
  }
  rumorState.lastRandomId = pick.p.id;
  openPlayerModal(pick.p.id);
}

function bindRumorFilters() {
  document.querySelectorAll('#rumorFilterRow .pos-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      rumorState.filter = btn.dataset.rumor;
      document.querySelectorAll('#rumorFilterRow .pos-pill').forEach((b) => b.classList.toggle('active', b === btn));
      renderRumorBoard();
    });
  });

  document.querySelectorAll('#rumorSagaTabs .pos-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      rumorState.sagaCat = btn.dataset.sagaCat;
      rumorState.sagaExpanded = false;
      document.querySelectorAll('#rumorSagaTabs .pos-pill').forEach((b) => b.classList.toggle('active', b === btn));
      renderRumorSagas();
    });
  });

  const searchInput = document.getElementById('rumorSearch');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      rumorState.q = e.target.value.trim().toLowerCase();
      renderRumorBoard();
    });
  }

  const clubSel = document.getElementById('rumorClubFilter');
  if (clubSel) {
    clubSel.addEventListener('change', (e) => {
      rumorState.club = e.target.value;
      renderRumorBoard();
    });
  }

  const sortSel = document.getElementById('rumorSort');
  if (sortSel) {
    sortSel.addEventListener('change', (e) => {
      rumorState.sort = e.target.value;
      renderRumorBoard();
    });
  }

  const randBtn = document.getElementById('rumorRandomBtn');
  if (randBtn) {
    randBtn.addEventListener('click', () => {
      randBtn.classList.add('rolling');
      setTimeout(() => {
        randBtn.classList.remove('rolling');
        openRandomHotRumor();
      }, 220);
    });
  }

  bindRumorGenerator();
}

function renderRumorTicker(allRumors) {
  const track = document.getElementById('rumorTickerTrack');
  if (!track) return;
  const featured = allRumors
    .filter((x) => x.r.featured || x.r.isCustom)
    .sort((a, b) => Number(b.r.isCustom) - Number(a.r.isCustom) || b.r.prob - a.r.prob || b.r.fee - a.r.fee);

  const items = featured.slice(0, 12).map(({ p, r }) => ({
    id: p.id,
    text: `${r.kicker}: ${r.headline}`,
  }));
  if (items.length < 4) {
    allRumors.slice(0, 6).forEach(({ p, r }) => {
      items.push({ id: p.id, text: `${r.icon} ${p.name} (${p.clubName}) ➜ ${r.rival.name} · Peluang ${r.prob}%` });
    });
  }

  const buildRun = () =>
    items
      .map(
        (it) =>
          `<span class="rumor-ticker-item" data-player-id="${it.id}">${rumorEscapeHtml(it.text)}</span><span class="rumor-ticker-sep">✦</span>`
      )
      .join('');

  // Duplicate twice for seamless infinite scroll
  track.innerHTML = buildRun() + buildRun();
  track.querySelectorAll('.rumor-ticker-item').forEach((el) => {
    el.addEventListener('click', () => openPlayerModal(el.dataset.playerId));
  });
}

function renderRumorPulse(allRumors) {
  const box = document.getElementById('rumorPulseStats');
  if (!box) return;
  const hotCount = allRumors.filter((x) => x.r.heat >= 3).length;
  const hwgCount = allRumors.filter((x) => x.r.heat === 4).length;
  const warCount = allRumors.filter((x) => x.r.rivals.length > 0).length;
  const clubCounts = new Map();
  allRumors.forEach(({ r }) => {
    clubCounts.set(r.rival.id, (clubCounts.get(r.rival.id) || 0) + 1);
  });
  let topClub = CLUBS[0];
  let topClubCount = 0;
  clubCounts.forEach((cnt, cid) => {
    if (cnt > topClubCount) {
      topClubCount = cnt;
      topClub = CLUBS.find((c) => c.id === cid) || topClub;
    }
  });
  const topDeal = [...allRumors].sort((a, b) => b.r.fee - a.r.fee)[0];

  box.innerHTML = `
    <div class="rumor-pulse-card">
      <div class="rumor-pulse-k">📡 Total Gosip Aktif</div>
      <div class="rumor-pulse-v">${allRumors.length} Rumor</div>
      <div class="rumor-pulse-sub">${hotCount} panas · ${hwgCount} 🚨 Here We Go</div>
    </div>
    <div class="rumor-pulse-card">
      <div class="rumor-pulse-k">⚔️ Perang Harga</div>
      <div class="rumor-pulse-v hot">${warCount} Rebutan</div>
      <div class="rumor-pulse-sub">Diincar 2–3 klub sekaligus</div>
    </div>
    <div class="rumor-pulse-card">
      <div class="rumor-pulse-k">💣 Rumor Termahal</div>
      <div class="rumor-pulse-v gold">${topDeal ? `${topDeal.p.name.split(' ')[0]} · ${formatRupiah(topDeal.r.fee)}` : '–'}</div>
      <div class="rumor-pulse-sub">${topDeal ? `➜ ${topDeal.r.rival.name} (▲ ${topDeal.r.pct}%)` : ''}</div>
    </div>
    <div class="rumor-pulse-card">
      <div class="rumor-pulse-k">🎯 Klub Paling Agresif</div>
      <div class="rumor-pulse-v">${topClub ? `${topClub.emoji} ${topClub.name}` : '–'}</div>
      <div class="rumor-pulse-sub">Dikaitkan dengan ${topClubCount} pemain</div>
    </div>
  `;
}

function renderRumorWire(allRumors) {
  const listEl = document.getElementById('rumorWireList');
  if (!listEl) return;

  const byId = new Map(allRumors.map((x) => [x.p.id, x]));
  const customWire = allRumors
    .filter((x) => x.r.isCustom)
    .map(({ p, r }) => ({
      time: 'BARU SAJA',
      badge: '⚡ OWNER',
      style: r.heat === 4 ? 'herewego' : 'custom',
      playerId: p.id,
      text: `${r.headline} (${p.clubName} ➜ ${r.rival.name}, ${r.prob}%)`,
    }));

  const curatedWire = RUMOR_LIVE_WIRE.filter((item) => byId.has(item.playerId));
  const combined = [...customWire, ...curatedWire].slice(0, 8);

  listEl.innerHTML = combined.map((it) => `
    <button type="button" class="rumor-wire-item" data-wire-pid="${it.playerId}">
      <span class="rumor-wire-time">${rumorEscapeHtml(it.time)}</span>
      <span class="rumor-wire-badge ${it.style || 'hot'}">${rumorEscapeHtml(it.badge)}</span>
      <span class="rumor-wire-text">${rumorEscapeHtml(it.text)}</span>
      <span class="rumor-wire-go">→</span>
    </button>
  `).join('');

  listEl.querySelectorAll('.rumor-wire-item').forEach((btn) => {
    btn.addEventListener('click', () => openPlayerModal(btn.dataset.wirePid));
  });
}

function renderVoteButtonsHtml(p, r, includeShare = false) {
  const v = getVoteTallies(p.id, r.prob, r.featured);
  return `
    <div class="rumor-vote-wrap">
      <div class="rumor-vote-meter" title="Hasil voting netizen: ${v.gasPct}% Gas vs ${v.hoaxPct}% Hoax (${v.total} suara)">
        <div class="rumor-vote-meter-gas" style="width:${v.gasPct}%;"></div>
        <div class="rumor-vote-meter-hoax" style="width:${v.hoaxPct}%;"></div>
      </div>
      <div class="rumor-vote-bar">
        <button type="button" class="rumor-vote-btn ${v.userVote === 'gas' ? 'voted-gas' : ''}" data-vote-pid="${p.id}" data-vote-choice="gas">
          🔥 Gas (${v.gasPct}%)
        </button>
        <button type="button" class="rumor-vote-btn ${v.userVote === 'hoax' ? 'voted-hoax' : ''}" data-vote-pid="${p.id}" data-vote-choice="hoax">
          ❄️ Hoax (${v.hoaxPct}%)
        </button>
        ${includeShare ? `
          <button type="button" class="rumor-share-btn" data-share-pid="${p.id}" title="Salin teks gosip untuk TikTok / WA">
            📋 Share
          </button>
        ` : ''}
      </div>
      <div class="rumor-vote-meta">
        <span>🗳️ ${v.total.toLocaleString('id-ID')} suara netizen</span>
        <span>${v.gasPct >= 70 ? '🔥 Mayoritas percaya GAS!' : v.gasPct <= 40 ? '❄️ Banyak yang bilang HOAX' : '⚖️ Netizen terbelah!'}</span>
      </div>
    </div>
  `;
}

function bindVoteButtons(root) {
  root.querySelectorAll('.rumor-vote-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleRumorVote(btn.dataset.votePid, btn.dataset.voteChoice);
    });
  });
  root.querySelectorAll('.rumor-share-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      shareRumorById(btn.dataset.sharePid);
    });
  });
}

function getSpotlightSagas(allRumors) {
  const priorityOrder = ['fa-162', 'gar-26', 'rmd-10', 'gar-25', 'fa-144', 'gar-1', 'egs-8', 'adm-mx65kjh1'];
  const featured = allRumors.filter((x) => x.r.featured || x.r.isCustom);
  featured.sort((a, b) => {
    if (a.r.isCustom !== b.r.isCustom) return Number(b.r.isCustom) - Number(a.r.isCustom);
    const pa = priorityOrder.indexOf(a.p.id);
    const pb = priorityOrder.indexOf(b.p.id);
    if (pa !== -1 || pb !== -1) {
      if (pa === -1) return 1;
      if (pb === -1) return -1;
      return pa - pb;
    }
    return b.r.heat - a.r.heat || b.r.prob - a.r.prob || b.r.fee - a.r.fee;
  });
  return featured.slice(0, 6);
}

function renderRumorSpotlight(allRumorsInput) {
  const wrap = document.getElementById('rumorSpotlight');
  if (!wrap) return;
  const allRumors = allRumorsInput || getAllRumors();
  const slides = getSpotlightSagas(allRumors);
  if (!slides.length) {
    wrap.style.display = 'none';
    return;
  }
  wrap.style.display = '';

  const total = slides.length;
  const idx = ((rumorState.spotlightIdx % total) + total) % total;
  rumorState.spotlightIdx = idx;
  const { p, r } = slides[idx];
  const temp = Math.min(100, Math.max(82, Math.round(78 + r.prob * 0.22)));

  wrap.innerHTML = `
    <div class="rumor-spotlight-card style-${r.kickerStyle || 'hot'}">
      <div class="rumor-spotlight-topbar">
        <div class="rumor-spotlight-badges">
          <span class="rumor-spot-live"><span class="ticker-dot"></span> HEADLINE UTAMA #${idx + 1}/${total}</span>
          <span class="rumor-saga-kicker ${r.kickerStyle || 'hot'}">${rumorEscapeHtml(r.kicker)}</span>
          <span class="rumor-temp-pill">🌡️ Suhu Warkop: ${temp}°C MENDIDIH</span>
        </div>
        <div class="rumor-spot-nav">
          <button type="button" class="rumor-spot-arrow" id="spotPrevBtn" aria-label="Drama sebelumnya">◀</button>
          <div class="rumor-spot-dots" role="tablist" aria-label="Pilih berita utama">
            ${slides.map((sl, i) => `
              <button type="button" class="rumor-spot-dot ${i === idx ? 'active' : ''}" data-spot-idx="${i}" title="${rumorEscapeHtml(sl.p.name)}"></button>
            `).join('')}
          </div>
          <button type="button" class="rumor-spot-arrow" id="spotNextBtn" aria-label="Drama berikutnya">▶</button>
        </div>
      </div>

      <div class="rumor-spotlight-grid">
        <div class="rumor-spotlight-avatar-col" data-spot-open="${p.id}">
          <div class="rumor-spotlight-halo"></div>
          ${renderPlayerSVG(p, p.clubColors, { size: 112 })}
          <div class="rumor-spotlight-pmeta">
            <div class="rumor-spotlight-pname">${rumorEscapeHtml(p.name)}</div>
            <div class="rumor-sub" style="justify-content:center;">
              <span class="pos-badge pos-${p.posGroup}">${p.pos}</span>
              <span>OVR ${p.ovr}</span>
            </div>
            <div class="rumor-spotlight-price">
              <span>${formatRupiah(p.value)}</span>
              <span class="rumor-arrow">➜</span>
              <strong>${formatRupiah(r.fee)}</strong>
            </div>
          </div>
        </div>

        <div class="rumor-spotlight-main">
          <div class="rumor-spotlight-headline" data-spot-open="${p.id}">${rumorEscapeHtml(r.headline)}</div>
          <div class="rumor-spotlight-route-row">
            <div class="rumor-move" style="margin-top:0;flex:1;">
              <span>${p.clubEmoji} ${rumorEscapeHtml(p.clubName)}</span>
              <span class="rumor-arrow">➜</span>
              <span style="color:#ffe175;">${r.rival.emoji} ${rumorEscapeHtml(r.rival.name)}</span>
              <span class="rumor-source-tag" style="margin-left:auto;">${rumorEscapeHtml(r.source)}</span>
            </div>
          </div>
          ${renderCashCheckHtml(p, r, false)}
          ${r.rivals.length ? `
            <div class="rumor-bidders">
              <span class="rumor-war-pill">⚔️ Rebutan ${r.rivals.length + 1} Klub</span>
              ${r.rivals.map((rv) => `<span class="rumor-rival-chip">👀 ${rv.emoji} ${rumorEscapeHtml(rv.name)}</span>`).join('')}
            </div>
          ` : ''}
          ${renderDealStageHtml(r.heat)}
          <div class="rumor-prob-wrap">
            <div class="rumor-prob-head">
              <span>Peluang Deal · <strong>${rumorEscapeHtml(r.momentum)}</strong></span>
              <span class="rumor-prob-pct">${r.prob}%</span>
            </div>
            <div class="rumor-prob-track">
              <div class="rumor-prob-fill p-${r.heat}" style="width:${r.prob}%;"></div>
            </div>
          </div>
          <div class="rumor-saga-story">${rumorEscapeHtml(r.story)}</div>
          ${r.quote ? `
            <div class="rumor-quote-box">
              <div class="rumor-quote-text">“${rumorEscapeHtml(r.quote)}”</div>
              ${r.quoteBy ? `<div class="rumor-quote-by">— ${rumorEscapeHtml(r.quoteBy)}</div>` : ''}
            </div>
          ` : ''}
          ${renderWarkopReactBar(p.id)}
          ${renderVoteButtonsHtml(p, r, true)}
          <div class="rumor-spot-footer-actions">
            <button type="button" class="rumor-profile-cta" data-spot-open="${p.id}">👀 Buka Profil &amp; Statistik ${rumorEscapeHtml(p.name)}</button>
            <button type="button" class="rumor-next-btn" id="spotNextCtaBtn">⚡ Lanjut Drama Berikutnya →</button>
          </div>
        </div>
      </div>
    </div>
  `;

  const go = (delta) => {
    rumorState.spotlightIdx = (rumorState.spotlightIdx + delta + total) % total;
    renderRumorSpotlight(allRumors);
  };
  const prevBtn = document.getElementById('spotPrevBtn');
  const nextBtn = document.getElementById('spotNextBtn');
  const nextCtaBtn = document.getElementById('spotNextCtaBtn');
  if (prevBtn) prevBtn.addEventListener('click', () => go(-1));
  if (nextBtn) nextBtn.addEventListener('click', () => go(1));
  if (nextCtaBtn) nextCtaBtn.addEventListener('click', () => go(1));

  wrap.querySelectorAll('.rumor-spot-dot').forEach((dot) => {
    dot.addEventListener('click', () => {
      rumorState.spotlightIdx = Number(dot.dataset.spotIdx) || 0;
      renderRumorSpotlight(allRumors);
    });
  });
  wrap.querySelectorAll('[data-spot-open]').forEach((el) => {
    el.addEventListener('click', () => openPlayerModal(el.dataset.spotOpen));
  });
  wrap.querySelectorAll('.rumor-react-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleWarkopReact(btn.dataset.reactPid, btn.dataset.reactKey);
    });
  });
  bindVoteButtons(wrap);
}

function renderRumorSagas(allRumorsInput) {
  const section = document.getElementById('rumorSagaSection');
  const grid = document.getElementById('rumorSagaGrid');
  const footer = document.getElementById('rumorSagaFooter');
  const countEl = document.getElementById('rumorSagaCount');
  if (!section || !grid) return;

  const allRumors = allRumorsInput || getAllRumors();
  let sagas = allRumors
    .filter((x) => x.r.featured || x.r.isCustom)
    .sort((a, b) => Number(b.r.isCustom) - Number(a.r.isCustom) || b.r.heat - a.r.heat || b.r.prob - a.r.prob || b.r.fee - a.r.fee);

  if (rumorState.sagaCat && rumorState.sagaCat !== 'all') {
    sagas = sagas.filter((x) => {
      if (rumorState.sagaCat === 'herewego') return x.r.heat === 4 || x.r.category === 'herewego';
      if (rumorState.sagaCat === 'war') return x.r.category === 'war' || x.r.rivals.length >= 2;
      return x.r.category === rumorState.sagaCat;
    });
  }

  if (countEl) {
    countEl.textContent = `${sagas.length} saga panas`;
  }

  if (!allRumors.some((x) => x.r.featured || x.r.isCustom)) {
    section.style.display = 'none';
    return;
  }
  section.style.display = '';

  const limit = rumorState.sagaExpanded ? sagas.length : 6;
  const visible = sagas.slice(0, limit);

  grid.innerHTML = visible.length ? visible.map(({ p, r }) => `
    <div class="rumor-saga-card style-${r.kickerStyle || 'hot'}" data-player-id="${p.id}">
      <div class="rumor-saga-top">
        <span class="rumor-saga-kicker ${r.kickerStyle || 'hot'}">${rumorEscapeHtml(r.kicker)}</span>
        <span class="rumor-momentum-pill">${rumorEscapeHtml(r.momentum)}</span>
      </div>
      <div class="rumor-saga-headline">${rumorEscapeHtml(r.headline)}</div>
      <div class="rumor-head">
        ${renderPlayerSVG(p, p.clubColors, { size: 64 })}
        <div style="min-width:0;flex:1;">
          <div class="rumor-name">${rumorEscapeHtml(p.name)}</div>
          <div class="rumor-sub">
            <span class="pos-badge pos-${p.posGroup}">${p.pos}</span>
            <span>OVR ${p.ovr}</span>
            <span>·</span>
            <span>${formatRupiah(p.value)} ➜ <strong style="color:#ffe175;">${formatRupiah(r.fee)}</strong></span>
          </div>
          <div style="margin-top:4px;"><span class="rumor-source-tag" style="max-width:100%;">${rumorEscapeHtml(r.source)}</span></div>
        </div>
      </div>
      <div class="rumor-move">
        <span>${p.clubEmoji} ${rumorEscapeHtml(p.clubName)}</span>
        <span class="rumor-arrow">➜</span>
        <span style="color:#ffe175;">${r.rival.emoji} ${rumorEscapeHtml(r.rival.name)}</span>
      </div>
      ${renderCashCheckHtml(p, r, true)}
      ${r.rivals.length ? `
        <div class="rumor-bidders">
          <span class="rumor-war-pill">⚔️ Rebutan ${r.rivals.length + 1} Klub</span>
          ${r.rivals.map((rv) => `<span class="rumor-rival-chip">👀 ${rv.emoji} ${rumorEscapeHtml(rv.name)}</span>`).join('')}
        </div>
      ` : ''}
      ${renderDealStageHtml(r.heat)}
      <div class="rumor-prob-wrap">
        <div class="rumor-prob-head">
          <span>Peluang Deal</span>
          <span class="rumor-prob-pct">${r.prob}%</span>
        </div>
        <div class="rumor-prob-track">
          <div class="rumor-prob-fill p-${r.heat}" style="width:${r.prob}%;"></div>
        </div>
      </div>
      <div class="rumor-saga-story">${rumorEscapeHtml(r.story)}</div>
      ${r.quote ? `
        <div class="rumor-quote-box">
          <div class="rumor-quote-text">“${rumorEscapeHtml(r.quote)}”</div>
          ${r.quoteBy ? `<div class="rumor-quote-by">— ${rumorEscapeHtml(r.quoteBy)}</div>` : ''}
        </div>
      ` : ''}
      ${renderVoteButtonsHtml(p, r, true)}
    </div>
  `).join('') : `<div class="rumor-more">Belum ada saga di kategori ini. Coba pilih tab <strong>🔥 Semua Saga</strong>!</div>`;

  grid.querySelectorAll('.rumor-saga-card').forEach((card) => {
    card.addEventListener('click', () => openPlayerModal(card.dataset.playerId));
  });
  bindVoteButtons(grid);

  if (footer) {
    if (sagas.length > 6) {
      footer.innerHTML = `
        <button type="button" class="rumor-expand-btn" id="rumorSagaToggleBtn">
          ${rumorState.sagaExpanded
            ? '▲ Ringkas Jadi 6 Saga Utama'
            : `🔥 Lihat Semua ${sagas.length} Saga Panas (+${sagas.length - 6} drama lainnya)`}
        </button>
      `;
      const tBtn = document.getElementById('rumorSagaToggleBtn');
      if (tBtn) {
        tBtn.addEventListener('click', () => {
          rumorState.sagaExpanded = !rumorState.sagaExpanded;
          renderRumorSagas();
        });
      }
    } else {
      footer.innerHTML = '';
    }
  }
}

// ==================== INTERACTIVE WARKOP RUMOR GENERATOR ====================
function populateRumorGenerator() {
  const playerSel = document.getElementById('rumorGenPlayer');
  const clubSel = document.getElementById('rumorGenClub');
  if (!playerSel || !clubSel) return;

  const prevPid = playerSel.value;
  const prevCid = clubSel.value;

  const clubStars = [...ALL_PLAYERS]
    .filter((p) => !p.injury)
    .sort((a, b) => b.value - a.value || b.ovr - a.ovr);
  const topFA = [...FREE_AGENTS]
    .sort((a, b) => b.ovr - a.ovr)
    .slice(0, 35);

  playerSel.innerHTML = `
    <optgroup label="🏟️ Pemain Klub (${clubStars.length})">
      ${clubStars.map((p) => `<option value="${p.id}">${p.clubEmoji} ${rumorEscapeHtml(p.name)} (${p.pos} · OVR ${p.ovr} · ${p.clubShort})</option>`).join('')}
    </optgroup>
    <optgroup label="🆓 Free Agent Bintang (${topFA.length})">
      ${topFA.map((p) => `<option value="${p.id}">🆓 ${rumorEscapeHtml(p.name)} (${p.pos} · OVR ${p.ovr})</option>`).join('')}
    </optgroup>
  `;

  clubSel.innerHTML = CLUBS.map((c) => `<option value="${c.id}">${c.emoji} ${rumorEscapeHtml(c.name)} (Kas ${formatRupiah(c.cash)})</option>`).join('');

  if (prevPid && MARKET_PLAYERS.some((p) => p.id === prevPid)) {
    playerSel.value = prevPid;
  } else if (clubStars.length) {
    playerSel.value = clubStars[0].id;
  }

  const pickedPlayer = MARKET_PLAYERS.find((p) => p.id === playerSel.value);
  if (prevCid && CLUBS.some((c) => c.id === prevCid) && (!pickedPlayer || pickedPlayer.clubId !== prevCid)) {
    clubSel.value = prevCid;
  } else {
    const diffClub = CLUBS.find((c) => !pickedPlayer || c.id !== pickedPlayer.clubId);
    if (diffClub) clubSel.value = diffClub.id;
  }

  renderRumorGenerator();
}

function buildCustomWarkopGossip(p, targetClub, style) {
  const flavor = RUMOR_CLUB_FLAVOR[targetClub.id] || {
    place: `markas ${targetClub.name}`,
    perk: 'tawaran rahasia',
    vibe: `skema ${targetClub.name}`,
    barter: '2 dus kopi saset + 1 bola baru',
  };
  const h = rumorHash(p.id + '|' + targetClub.id + '|' + style);
  const rivals = CLUBS.filter((c) => c.id !== p.clubId && c.id !== targetClub.id);
  const rivalClub = rivals[h % rivals.length];

  if (style === 'herewego') {
    const fee = Math.max(p.value + 3, Math.round(p.value * 1.9));
    const prob = 88 + (h % 10);
    return {
      heat: 4,
      prob,
      fee,
      kicker: '🚨 HERE WE GO! · TEORI WARKOP',
      kickerStyle: 'herewego',
      headline: `HERE WE GO! ${p.name} Selangkah Lagi Resmi Merapat ke ${targetClub.name} (${formatRupiah(fee)})!`,
      story: `Fabrizio Warkop mengonfirmasi kesepakatan lisan sudah beres di ${flavor.place}! ${targetClub.name} siap tebus ${p.name} (OVR ${p.ovr}) dengan paket ${flavor.perk} demi langsung debut Pekan 4!`,
      quote: `Jersey ${targetClub.name} bertuliskan "${p.name}" kabarnya sudah dicetak di sablon gang sebelah!`,
      source: '🎙️ Fabrizio Warkop · Mode Teori Netizen',
    };
  }
  if (style === 'jersey') {
    const fee = Math.max(p.value + 4, Math.round(p.value * 1.85));
    const prob = 81 + (h % 14);
    return {
      heat: 4,
      prob,
      fee,
      kicker: '👕 KODE TUKAR JERSEY · VIRAL',
      kickerStyle: 'herewego',
      headline: `KODE KERAS! ${p.name} Kepergok Tukar Jersey & Follow Akun ${targetClub.name} Usai Laga!`,
      story: `Belum juga keluar dari ruang ganti, ${p.name} sudah ramai dibahas di live TikTok @garudafc.id! Suporter melihat kode keras menuju ${flavor.place} — apakah ini bakal jadi transfer kejutan Pekan 4?!`,
      quote: `Bilangnya cuma respect pas tukar jersey, eh besoknya udah nongkrong di ${flavor.place}!`,
      source: '🏟️ Intel Tribun Bambu Lt.2 · Teori Netizen',
    };
  }
  if (style === 'drama') {
    const fee = Math.max(p.value + 2, Math.round(p.value * 1.65));
    const prob = 71 + (h % 16);
    return {
      heat: 3,
      prob,
      fee,
      kicker: '💔 DRAMA KHIANAT & PLOT TWIST',
      kickerStyle: 'drama',
      headline: `GEMPAR! ${p.name} Kepergok Ngopi Rahasia Bareng Bos ${targetClub.name} — ${p.clubName} Ngamuk!`,
      story: `CCTV jemuran menangkap ${p.name} diskusi serius di ${flavor.place} jam 11 malam! Suporter ${p.clubName} langsung ramai-ramai geruduk kolom komentar TikTok @garudafc.id!`,
      quote: `Baru kemarin bilang setia di ${p.clubName}, malam ini udah nongkrong di ${flavor.place}?!`,
      source: '📹 CCTV Jemuran Gang · Teori Netizen',
    };
  }
  if (style === 'barter') {
    const fee = Math.max(2, Math.round(p.value * 1.25));
    const prob = 64 + (h % 24);
    return {
      heat: 3,
      prob,
      fee,
      kicker: '🍡 BARTER KOCAK TARKAM',
      kickerStyle: 'kocak',
      headline: `NEKAT! ${targetClub.name} Ajukan Barter ${formatRupiah(fee)} + ${flavor.barter} Demi ${p.name}!`,
      story: `Karena uang kas lagi mepet tapi gengsi tetap tinggi, ${targetClub.name} keluarkan jurus negosiasi khas tarkam: bayar sebagian tunai plus bonus ${flavor.barter} biar ${p.clubName} luluh!`,
      quote: `Kalau ditolak, kabarnya ${targetClub.name} siap tambah 1 termos es teh jumbo!`,
      source: '☕ Intel Tukang Gorengan · Teori Netizen',
    };
  }
  // war
  const fee = Math.max(p.value + 5, Math.round(p.value * 2.05));
  const prob = 76 + (h % 14);
  return {
    heat: 3,
    prob,
    fee,
    kicker: '⚔️ PERANG HARGA SULTAN',
    kickerStyle: 'hot',
    headline: `PERANG HARGA! ${targetClub.name} & ${rivalClub ? rivalClub.name : 'Klub Rival'} Saling Tikung Kejar ${p.name} (${formatRupiah(fee)})!`,
    story: `Bursa langsung mendidih! ${targetClub.name} sudah lempar tawaran ${formatRupiah(fee)}, tapi ${rivalClub ? rivalClub.name : 'klub rival'} langsung kirim DM balasan tengah malam biar masuk ${flavor.vibe}!`,
    quote: `Siapa yang kas-nya paling tebal, dia yang bawa pulang ${p.name} sebelum kick-off Pekan 4!`,
    source: '📱 Bocoran Live TikTok · Teori Netizen',
  };
}

function renderRumorGenerator() {
  const playerSel = document.getElementById('rumorGenPlayer');
  const clubSel = document.getElementById('rumorGenClub');
  const styleSel = document.getElementById('rumorGenStyle');
  const preview = document.getElementById('rumorGenPreview');
  if (!playerSel || !clubSel || !styleSel || !preview) return;

  const p = MARKET_PLAYERS.find((x) => x.id === playerSel.value);
  let targetClub = CLUBS.find((c) => c.id === clubSel.value);
  if (!p || !targetClub) return;

  // Prevent selecting the player's current club
  if (targetClub.id === p.clubId) {
    targetClub = CLUBS.find((c) => c.id !== p.clubId) || targetClub;
    clubSel.value = targetClub.id;
  }

  const g = buildCustomWarkopGossip(p, targetClub, styleSel.value);
  const pct = Math.round((g.fee / Math.max(1, p.value) - 1) * 100);

  preview.innerHTML = `
    <div class="rumor-gen-result">
      <div class="rumor-saga-top">
        <span class="rumor-saga-kicker ${g.kickerStyle}">${rumorEscapeHtml(g.kicker)}</span>
        <span class="rumor-source-tag" style="max-width:none;">${rumorEscapeHtml(g.source)}</span>
      </div>
      <div class="rumor-saga-headline" style="margin-top:8px;">${rumorEscapeHtml(g.headline)}</div>
      <div class="rumor-gen-body">
        <div class="rumor-head" style="margin-top:0;">
          ${renderPlayerSVG(p, p.clubColors, { size: 68 })}
          <div style="min-width:0;flex:1;">
            <div class="rumor-name" style="max-width:none;">${rumorEscapeHtml(p.name)}</div>
            <div class="rumor-sub">
              <span class="pos-badge pos-${p.posGroup}">${p.pos}</span>
              <span>OVR ${p.ovr}</span>
              <span>·</span>
              <span>${formatRupiah(p.value)} ➜ <strong style="color:#ffe175;">${formatRupiah(g.fee)}</strong> (▲ ${pct}%)</span>
            </div>
            <div class="rumor-move" style="margin-top:8px;">
              <span>${p.clubEmoji} ${rumorEscapeHtml(p.clubName)}</span>
              <span class="rumor-arrow">➜</span>
              <span style="color:#ffe175;">${targetClub.emoji} ${rumorEscapeHtml(targetClub.name)}</span>
              <span style="margin-left:auto;color:#4ade80;font-family:'JetBrains Mono',monospace;">Peluang ${g.prob}%</span>
            </div>
          </div>
        </div>
        <div class="rumor-saga-story">${rumorEscapeHtml(g.story)}</div>
        <div class="rumor-quote-box">
          <div class="rumor-quote-text">“${rumorEscapeHtml(g.quote)}”</div>
          <div class="rumor-quote-by">— Teori Warkop Netizen</div>
        </div>
        <div class="rumor-gen-actions">
          <button type="button" class="rumor-copy-cta" id="rumorGenCopyBtn">📋 Salin Gosip buat Komen TikTok / WA</button>
          <button type="button" class="rumor-profile-cta" id="rumorGenOpenPlayerBtn">👀 Lihat Profil ${rumorEscapeHtml(p.name)}</button>
        </div>
      </div>
    </div>
  `;

  const copyBtn = document.getElementById('rumorGenCopyBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const caption = [
        `${g.kicker} · TARKAMMARKT`,
        `📰 ${g.headline}`,
        `🔁 ${p.name} (${p.clubName}) ➜ ${targetClub.name} · Valuasi ${formatRupiah(g.fee)} · Peluang ${g.prob}%`,
        `💬 "${g.story}"`,
        `Bikin gosip versimu di https://resberg.github.io/garuda-tarkam-market/ 🔥`,
      ].join('\n');
      copyTextToClipboard(caption, '✅ Teori gosipmu tersalin! Langsung tempel ke komentar @garudafc.id!');
    });
  }
  const openBtn = document.getElementById('rumorGenOpenPlayerBtn');
  if (openBtn) {
    openBtn.addEventListener('click', () => openPlayerModal(p.id));
  }
}

function bindRumorGenerator() {
  const playerSel = document.getElementById('rumorGenPlayer');
  const clubSel = document.getElementById('rumorGenClub');
  const styleSel = document.getElementById('rumorGenStyle');
  const randBtn = document.getElementById('rumorGenRandomBtn');

  if (playerSel) playerSel.addEventListener('change', renderRumorGenerator);
  if (clubSel) clubSel.addEventListener('change', renderRumorGenerator);
  if (styleSel) styleSel.addEventListener('change', renderRumorGenerator);

  if (randBtn && playerSel && clubSel && styleSel) {
    randBtn.addEventListener('click', () => {
      const pOpts = Array.from(playerSel.options);
      const cOpts = Array.from(clubSel.options);
      const sOpts = Array.from(styleSel.options);
      if (!pOpts.length || !cOpts.length) return;
      const pickedP = pOpts[Math.floor(Math.random() * Math.min(pOpts.length, 45))].value;
      playerSel.value = pickedP;
      const pObj = MARKET_PLAYERS.find((x) => x.id === pickedP);
      const validClubs = cOpts.filter((o) => !pObj || o.value !== pObj.clubId);
      if (validClubs.length) {
        clubSel.value = validClubs[Math.floor(Math.random() * validClubs.length)].value;
      }
      styleSel.value = sOpts[Math.floor(Math.random() * sOpts.length)].value;
      renderRumorGenerator();
      showRumorToast('🎰 Teori gosip liar baru terbit!');
    });
  }
}

function renderRumorBoard() {
  const allRumors = getAllRumors();
  renderRumorTicker(allRumors);
  renderRumorPulse(allRumors);
  renderRumorSpotlight(allRumors);
  renderRumorWire(allRumors);
  renderRumorSagas(allRumors);
  populateRumorGenerator();

  let list = allRumors;
  if (rumorState.filter === 'club') list = list.filter((x) => x.p.role !== 'free');
  if (rumorState.filter === 'free') list = list.filter((x) => x.p.role === 'free');
  if (rumorState.filter === 'hot') list = list.filter((x) => x.r.heat >= 3);
  if (rumorState.filter === 'war') list = list.filter((x) => x.r.rivals.length > 0 || x.r.featured);
  if (rumorState.club && rumorState.club !== 'all') {
    list = list.filter(
      (x) => x.r.rival.id === rumorState.club || x.r.rivals.some((rv) => rv.id === rumorState.club)
    );
  }
  if (rumorState.q) {
    list = list.filter((x) => {
      const hay = [
        x.p.name,
        x.p.clubName,
        x.r.rival.name,
        x.r.rivals.map((rv) => rv.name).join(' '),
        x.r.headline,
        x.r.story,
        x.r.quote || '',
        x.r.source,
      ].join(' ').toLowerCase();
      return hay.includes(rumorState.q);
    });
  }

  list = [...list].sort((a, b) => {
    if (rumorState.sort === 'prob-desc') return b.r.prob - a.r.prob || b.r.fee - a.r.fee;
    if (rumorState.sort === 'ovr-desc') return b.p.ovr - a.p.ovr || b.r.fee - a.r.fee;
    if (rumorState.sort === 'heat-desc') return b.r.heat - a.r.heat || b.r.prob - a.r.prob || b.r.fee - a.r.fee;
    return Number(b.r.isCustom) - Number(a.r.isCustom) || b.r.fee - a.r.fee || b.r.heat - a.r.heat || b.p.ovr - a.p.ovr;
  });

  document.getElementById('rumorResultCount').textContent = `${list.length} rumor`;
  const shown = list.slice(0, 120);
  const grid = document.getElementById('rumorGrid');
  grid.innerHTML = shown.length
    ? shown.map(({ p, r }) => `
      <div class="rumor-card heat-${r.heat}" data-player-id="${p.id}">
        <div class="rumor-card-top">
          <span class="rumor-source-tag" title="${rumorEscapeHtml(r.source)}">${rumorEscapeHtml(r.source)}</span>
          <div class="rumor-badge">${r.icon} ${r.label}</div>
        </div>
        <div class="rumor-head">
          ${renderPlayerSVG(p, p.clubColors, { size: 62 })}
          <div style="min-width:0;">
            <div class="rumor-name">${rumorEscapeHtml(p.name)}</div>
            <div class="rumor-sub"><span class="pos-badge pos-${p.posGroup}">${p.pos}</span> OVR ${p.ovr}</div>
          </div>
        </div>
        <div class="rumor-move">
          <span>${p.clubEmoji} ${rumorEscapeHtml(p.clubName)}</span>
          <span class="rumor-arrow">➜</span>
          <span style="color:#ffe175;">${r.rival.emoji} ${rumorEscapeHtml(r.rival.name)}</span>
        </div>
        ${renderCashCheckHtml(p, r, true)}
        ${r.rivals.length ? `
          <div class="rumor-bidders">
            <span class="rumor-war-pill">⚔️ Rebutan ${r.rivals.length + 1} Klub</span>
            ${r.rivals.map((rv) => `<span class="rumor-rival-chip">${rv.emoji} ${rumorEscapeHtml(rv.shortName)}</span>`).join('')}
          </div>
        ` : ''}
        <div class="rumor-prob-wrap">
          <div class="rumor-prob-head">
            <span>Peluang Deal</span>
            <span class="rumor-prob-pct">${r.prob}%</span>
          </div>
          <div class="rumor-prob-track">
            <div class="rumor-prob-fill p-${r.heat}" style="width:${r.prob}%;"></div>
          </div>
        </div>
        <div class="rumor-text">"${rumorEscapeHtml(r.story)}"</div>
        <div class="rumor-prices">
          <div><div class="rumor-k">Harga pasar</div><div class="rumor-v">${formatRupiah(p.value)}</div></div>
          <div style="text-align:right;"><div class="rumor-k">Valuasi rumor</div><div class="price-tag">${formatRupiah(r.fee)}</div><div class="trend-up">▲ ${r.pct}%</div></div>
        </div>
        ${renderVoteButtonsHtml(p, r, false)}
      </div>
    `).join('') + (list.length > shown.length ? `<div class="rumor-more">+${list.length - shown.length} rumor lain. Pakai kolom cari atau filter klub peminat untuk menemukan nama kamu.</div>` : '')
    : `<div class="rumor-more">Tidak ada rumor yang cocok dengan pencarianmu. Coba ganti filter atau klik <strong>🎲 Spill Gosip Acak</strong>!</div>`;

  grid.querySelectorAll('.rumor-card').forEach((card) => card.addEventListener('click', () => openPlayerModal(card.dataset.playerId)));
  bindVoteButtons(grid);
}

// ==================== VIEW 4: ALL PLAYERS IN FRAME ====================
function bindFrameControls() {
  document.getElementById('frameClubSelect').addEventListener('change', (e) => {
    state.frameClub = e.target.value;
    renderFrameStage();
  });
  document.getElementById('frameHideNames').addEventListener('change', (e) => {
    state.frameHideNames = e.target.checked;
    document.getElementById('frameCrowdGrid').classList.toggle('hide-names', state.frameHideNames);
  });
}

function renderFrameStage() {
  const players =
    state.frameClub === 'all'
      ? ALL_PLAYERS
      : ALL_PLAYERS.filter((p) => p.clubId === state.frameClub);

  const clubObj = CLUBS.find((c) => c.id === state.frameClub);
  document.getElementById('frameStageSign').textContent = clubObj
    ? `${clubObj.emoji} ${clubObj.name} · ${players.length} PEMAIN DI FRAME`
    : `LIGA TARKAM NUSANTARA · SEMUA ${players.length} PEMAIN DI FRAME`;

  const grid = document.getElementById('frameCrowdGrid');
  grid.classList.toggle('hide-names', state.frameHideNames);

  const charSize = state.frameClub === 'all' ? 56 : 74;
  grid.innerHTML = players.map((p) => `
    <div class="frame-char-slot" data-player-id="${p.id}" title="${p.name} (${p.clubName} · ${p.pos} · ${formatRupiah(p.value)})">
      ${renderPlayerSVG(p, p.clubColors, { size: charSize })}
      <span class="frame-char-label">${p.name}</span>
    </div>
  `).join('');

  grid.querySelectorAll('.frame-char-slot').forEach((slot) => {
    slot.addEventListener('click', () => openPlayerModal(slot.dataset.playerId));
  });
}

// ==================== PLAYER DETAIL MODAL ====================
function bindModalEvents() {
  const backdrop = document.getElementById('playerModal');
  document.getElementById('modalCloseBtn').addEventListener('click', closePlayerModal);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closePlayerModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closePlayerModal();
  });
}

function buildPlayerPriceHistory(p) {
  const cur = Math.max(1, Number(p.value) || 1);
  const trendMatch = String(p.trend || '+0').match(/([+-]?\d+)/);
  const trendDelta = trendMatch ? parseInt(trendMatch[1], 10) : 0;

  // Count goals per round from MATCHES so real match explosions shape the curve
  let gR1 = 0;
  let gR2Plus = 0;
  const target = (p.name || '').trim().toLowerCase();
  if (target && typeof MATCHES !== 'undefined') {
    MATCHES.forEach((m) => {
      ['home', 'away'].forEach((side) => {
        if (p.clubId && p.clubId !== 'free-agent' && m[side] !== p.clubId) return;
        ((m.goals && m.goals[side]) || []).forEach((g) => {
          if ((g.player || '').trim().toLowerCase() === target) {
            if (Number(m.round) <= 1) gR1++;
            else gR2Plus++;
          }
        });
      });
    });
  }

  const startVal = trendDelta >= 0
    ? Math.max(1, cur - trendDelta)
    : Math.max(1, cur - trendDelta); // if negative trend, startVal > cur

  let v0 = startVal;
  let v1;
  let v2;
  const v3 = cur;

  if (p.injury && gR1 > 0) {
    // Peaked after strong Pekan 1, dipped slightly due to injury
    const peak = Math.max(cur + 2, Math.round(cur + Math.max(2, trendDelta * 0.35)));
    v0 = Math.max(1, cur - Math.max(3, Math.abs(trendDelta)));
    v1 = peak;
    v2 = Math.max(cur, Math.round((peak + cur) / 2));
  } else if (cur === startVal) {
    // Flat value (e.g. Rp 1 Jt players like Mang Cilok)
    v0 = cur;
    v1 = cur;
    v2 = cur;
  } else {
    const diff = cur - startVal;
    let w1 = 0.32;
    let w2 = 0.72;
    if (gR1 > 0 && gR2Plus === 0) {
      w1 = 0.65;
      w2 = 0.88;
    } else if (gR1 === 0 && gR2Plus > 0) {
      w1 = 0.18;
      w2 = 0.74;
    } else if (gR2Plus > gR1 * 2) {
      w1 = 0.2;
      w2 = 0.78;
    }
    v1 = Math.max(1, Math.round(startVal + diff * w1));
    v2 = Math.max(1, Math.round(startVal + diff * w2));
    // Keep monotonic progression with trend direction
    if (diff > 0) {
      v1 = Math.min(cur, Math.max(v0, v1));
      v2 = Math.min(cur, Math.max(v1, v2));
    } else {
      v1 = Math.max(cur, Math.min(v0, v1));
      v2 = Math.max(cur, Math.min(v1, v2));
    }
  }

  const labels = ['Pra-Musim', 'Pekan 1', 'Pekan 2', 'Sekarang'];
  const values = [v0, v1, v2, v3];
  return {
    labels,
    values,
    startVal: v0,
    peakVal: Math.max(...values),
    minVal: Math.min(...values),
    isDown: v3 < v0,
  };
}

function openPlayerModal(playerId) {
  const p = MARKET_PLAYERS.find((x) => x.id === playerId);
  if (!p) return;

  const cimolPortions = Math.round((p.value * 1000000) / 10000).toLocaleString('id-ID');
  const priceChart = buildPlayerPriceHistory(p);
  const history = priceChart.values;
  const span = priceChart.peakVal - priceChart.minVal;
  const padY = span === 0 ? Math.max(1, priceChart.peakVal * 0.25) : span * 0.22;
  const maxH = priceChart.peakVal + padY;
  const minH = Math.max(0, priceChart.minVal - padY * 0.6);
  const chartXs = [36, 132, 228, 324];
  const chartCoords = history.map((val, i) => {
    const x = chartXs[i];
    const ratio = span === 0 ? 0.5 : (val - minH) / (maxH - minH || 1);
    const y = 78 - ratio * 50; // plot area y: 28..78 (room for value labels above & axis labels below)
    return { x, y, val, label: priceChart.labels[i] };
  });
  const points = chartCoords.map((c) => `${c.x},${c.y.toFixed(1)}`).join(' ');
  const areaPoints = `${chartCoords[0].x},84 ${points} ${chartCoords[chartCoords.length - 1].x},84`;
  const strokeColor = priceChart.isDown ? '#f87171' : '#f5c443';
  const dotStroke = priceChart.isDown ? '#fecaca' : '#ffe175';

  const statDefs = [
    { key: 'pac', label: 'PAC (Kecepatan)', color: '#38bdf8' },
    { key: 'sho', label: 'SHO (Tembakan)', color: '#f97316' },
    { key: 'pas', label: 'PAS (Umpan)', color: '#22c55e' },
    { key: 'dri', label: 'DRI (Dribble)', color: '#a855f7' },
    { key: 'def', label: 'DEF (Bertahan)', color: '#3b82f6' },
    { key: 'phy', label: 'PHY (Fisik)', color: '#eab308' },
  ];

  const initialLetter = p.name.trim()[0].toUpperCase();
  const mStats = computePlayerMatchStats(p.name, p.clubId === 'free-agent' ? null : p.clubId);
  const pRumor = rumorInfo(p);
  const modalRumorHtml = pRumor ? `
    <div class="modal-rumor-box heat-${pRumor.heat}">
      <div class="modal-rumor-head">
        <span style="font-size:0.74rem;text-transform:uppercase;letter-spacing:0.06em;color:#ffe175;font-weight:900;">
          🗞️ Rumor Transfer · ${pRumor.icon} ${pRumor.label}
        </span>
        <span class="rumor-source-tag">${rumorEscapeHtml(pRumor.source)}</span>
      </div>
      ${pRumor.featured || pRumor.isCustom ? `<div style="font-family:'Outfit',sans-serif;font-weight:900;font-size:1rem;color:#fff;margin-bottom:6px;line-height:1.25;">${rumorEscapeHtml(pRumor.headline)}</div>` : ''}
      <div class="rumor-move" style="margin-top:4px;">
        <span>${p.clubEmoji} ${rumorEscapeHtml(p.clubName)}</span>
        <span class="rumor-arrow">➜</span>
        <span style="color:#ffe175;">${pRumor.rival.emoji} ${rumorEscapeHtml(pRumor.rival.name)}</span>
        <span style="margin-left:auto;font-family:'JetBrains Mono',monospace;font-size:0.8rem;color:#4ade80;">${formatRupiah(pRumor.fee)} (▲ ${pRumor.pct}%)</span>
      </div>
      ${renderCashCheckHtml(p, pRumor, false)}
      ${pRumor.rivals.length ? `
        <div class="rumor-bidders">
          <span class="rumor-war-pill">⚔️ Rebutan ${pRumor.rivals.length + 1} Klub</span>
          ${pRumor.rivals.map((rv) => `<span class="rumor-rival-chip">👀 ${rv.emoji} ${rumorEscapeHtml(rv.name)}</span>`).join('')}
        </div>
      ` : ''}
      ${renderDealStageHtml(pRumor.heat)}
      <div class="rumor-prob-wrap">
        <div class="rumor-prob-head">
          <span>Peluang Deal</span>
          <span class="rumor-prob-pct">${pRumor.prob}%</span>
        </div>
        <div class="rumor-prob-track">
          <div class="rumor-prob-fill p-${pRumor.heat}" style="width:${pRumor.prob}%;"></div>
        </div>
      </div>
      <div style="margin-top:8px;font-size:0.83rem;color:#e2e8f0;line-height:1.48;">"${rumorEscapeHtml(pRumor.story)}"</div>
      ${pRumor.quote ? `
        <div class="rumor-quote-box">
          <div class="rumor-quote-text">“${rumorEscapeHtml(pRumor.quote)}”</div>
          ${pRumor.quoteBy ? `<div class="rumor-quote-by">— ${rumorEscapeHtml(pRumor.quoteBy)}</div>` : ''}
        </div>
      ` : ''}
      <div class="modal-rumor-vote-slot">
        ${renderVoteButtonsHtml(p, pRumor, true)}
      </div>
      <div class="modal-rumor-foot">
        <button type="button" class="rumor-next-btn" id="modalNextRumorBtn">🎲 Spill Gosip Panas Lainnya</button>
      </div>
    </div>
  ` : '';
  const statusDetailHtml = (p.injury || p.redCard || p.yellowCards > 0) ? `
    <div class="modal-discipline-strip">
      ${p.injury ? `<span class="disc-pill injury">🩹 Cedera: ${p.injury} (tidak bisa masuk XI)</span>` : ''}
      ${p.redCard ? `<span class="disc-pill red">🟥 Skorsing: ${p.redCard} (tidak bisa masuk XI)</span>` : ''}
      ${p.yellowCards > 0 ? `<span class="disc-pill yellow">🟨 ${p.yellowCards} Kartu Kuning</span>` : ''}
    </div>
  ` : '';
  const matchStatStrip = (mStats.goals > 0 || mStats.assists > 0 || mStats.motms > 0) ? `
    <div class="modal-season-stats">
      <span>⚽ <strong>${mStats.goals}</strong> Gol</span>
      <span>🎯 <strong>${mStats.assists}</strong> Assist</span>
      <span>⭐ <strong>${mStats.motms}</strong> MOTM</span>
    </div>
  ` : '';
  document.getElementById('modalContent').innerHTML = `
    <div class="modal-hero">
      <div class="modal-avatar-box">
        ${renderPlayerSVG(p, p.clubColors, { size: 108 })}
      </div>
      <div style="flex:1;min-width:0;">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <span class="pos-badge pos-${p.posGroup}">${p.pos}</span>
          <span style="font-size:0.84rem;font-weight:700;color:#cbd5e1;">${p.clubEmoji} ${p.clubName}</span>
          ${p.number !== '–' ? `<span style="font-family:'JetBrains Mono',monospace;font-size:0.82rem;color:#94a3b8;">#${p.number}</span>` : ''}
          ${p.newSigning ? '<span class="mini-tag new">🆕 Rekrutan Baru</span>' : ''}
        </div>
        <h2 class="modal-name" id="modalPlayerName">${p.name}</h2>
        ${tiktokLink(p, true)}
        <div class="modal-price-banner">
          <span class="modal-price-main">${formatRupiah(p.value)}</span>
          <span class="ovr-badge" style="height:34px;padding:0 10px;">OVR ${p.ovr}</span>
          ${p.claimedOvr ? `<span class="mini-tag claim" style="padding:4px 8px;font-size:0.74rem;">Klaim Pribadi: OVR ${p.claimedOvr}</span>` : ''}
        </div>
        <div style="font-size:0.76rem;color:#94a3b8;margin-top:6px;">
          📈 Tren bursa: <strong style="color:#22c55e;">${p.trend} Jt</strong> · Setara <strong>${cimolPortions}</strong> porsi cimol bojot 🍡
        </div>
        ${matchStatStrip}
      </div>
    </div>
    ${statusDetailHtml}

    <div class="modal-comment-box">
      <div style="font-size:0.74rem;text-transform:uppercase;letter-spacing:0.06em;color:#94a3b8;font-weight:800;margin-bottom:8px;">
        💬 Ciri &amp; Catatan dari Komentar TikTok
      </div>
      <div class="tiktok-bubble" style="max-width:100%;width:100%;">
        <div class="tiktok-avatar" style="background:${p.clubColors.primary};">${initialLetter}</div>
        <div class="tiktok-bubble-body" style="flex:1;">
          <div class="tiktok-bubble-author">${p.name}</div>
          <div class="tiktok-bubble-text">${p.ciri}</div>
        </div>
        <div class="tiktok-bubble-heart">❤️ ${Math.round(p.value / 7)}</div>
      </div>
    </div>
    ${modalRumorHtml}

    <div class="modal-stats-grid">
      ${statDefs.map((s) => {
        const val = p.stats[s.key];
        return `
          <div class="stat-bar-row">
            <div class="stat-bar-head">
              <span style="color:#cbd5e1;">${s.label}</span>
              <span style="font-family:'JetBrains Mono',monospace;color:${s.color};">${val}</span>
            </div>
            <div class="stat-bar-track">
              <div class="stat-bar-fill" style="width:${val}%;background:${s.color};"></div>
            </div>
          </div>
        `;
      }).join('')}
    </div>

    <div class="modal-chart-box">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;font-size:0.74rem;color:#94a3b8;font-weight:700;margin-bottom:8px;">
        <span>📊 Riwayat Harga Pasar</span>
        <span>Awal: <strong style="color:#cbd5e1;">${formatRupiah(priceChart.startVal)}</strong> · Puncak: <strong style="color:#ffe175;">${formatRupiah(priceChart.peakVal)}</strong></span>
      </div>
      <svg viewBox="0 0 360 108" width="100%" height="108" aria-label="Grafik riwayat harga pasar ${p.name}">
        <defs>
          <linearGradient id="priceAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${strokeColor}" stop-opacity="0.32" />
            <stop offset="100%" stop-color="${strokeColor}" stop-opacity="0" />
          </linearGradient>
        </defs>
        <line x1="16" y1="28" x2="344" y2="28" stroke="#263056" stroke-dasharray="3 3" stroke-width="1" />
        <line x1="16" y1="56" x2="344" y2="56" stroke="#263056" stroke-dasharray="3 3" stroke-width="1" />
        <line x1="16" y1="84" x2="344" y2="84" stroke="#263056" stroke-width="1" />
        <polygon fill="url(#priceAreaGrad)" points="${areaPoints}" />
        <polyline fill="none" stroke="${strokeColor}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" points="${points}" />
        ${chartCoords.map((c, i) => {
          const isLast = i === chartCoords.length - 1;
          const shortRp = c.val >= 1000 ? `${(c.val / 1000).toFixed(1)}M` : `${c.val} Jt`;
          return `
            ${isLast ? `<circle cx="${c.x}" cy="${c.y.toFixed(1)}" r="8.5" fill="${strokeColor}" opacity="0.22" />` : ''}
            <circle cx="${c.x}" cy="${c.y.toFixed(1)}" r="${isLast ? 5.2 : 4.2}" fill="#0c1022" stroke="${dotStroke}" stroke-width="2.4" />
            <text x="${c.x}" y="${(c.y - 10).toFixed(1)}" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="${isLast ? '10.5' : '9.5'}" font-weight="800" fill="${isLast ? '#ffe175' : '#e2e8f0'}">${shortRp}</text>
            <text x="${c.x}" y="100" text-anchor="middle" font-family="'Plus Jakarta Sans', sans-serif" font-size="9" font-weight="${isLast ? '800' : '600'}" fill="${isLast ? '#f8fafc' : '#94a3b8'}">${c.label}</text>
          `;
        }).join('')}
      </svg>
    </div>
  `;

  const backdrop = document.getElementById('playerModal');
  backdrop.dataset.activePid = p.id;
  bindVoteButtons(backdrop);
  const nextRumorBtn = backdrop.querySelector('#modalNextRumorBtn');
  if (nextRumorBtn) {
    nextRumorBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      rumorState.lastRandomId = p.id;
      openRandomHotRumor();
    });
  }
  backdrop.classList.add('open');
  backdrop.setAttribute('aria-hidden', 'false');
}

function closePlayerModal() {
  const backdrop = document.getElementById('playerModal');
  backdrop.classList.remove('open');
  backdrop.setAttribute('aria-hidden', 'true');
}

// ==================== SUPPORT KREATOR MODAL ====================
const SUPPORT_SEEN_KEY = 'tarkam-support-seen-at';
const SUPPORT_COOLDOWN_MS = 24 * 60 * 60 * 1000; // muncul otomatis maks 1x per 24 jam

function openSupportModal() {
  const modal = document.getElementById('supportModal');
  if (!modal) return;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}

function closeSupportModal() {
  const modal = document.getElementById('supportModal');
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  try { localStorage.setItem(SUPPORT_SEEN_KEY, String(Date.now())); } catch (e) { /* ignore */ }
}

function bindSupportModal() {
  const modal = document.getElementById('supportModal');
  if (!modal) return;
  const closeBtn = document.getElementById('supportCloseBtn');
  const skipBtn = document.getElementById('supportSkipBtn');
  const footerBtn = document.getElementById('footerSupportBtn');
  const floatBtn = document.getElementById('floatingSupportBtn');

  if (closeBtn) closeBtn.addEventListener('click', closeSupportModal);
  if (skipBtn) skipBtn.addEventListener('click', closeSupportModal);
  if (footerBtn) footerBtn.addEventListener('click', openSupportModal);
  if (floatBtn) floatBtn.addEventListener('click', openSupportModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeSupportModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeSupportModal();
  });

  // Tampilkan otomatis 1x secara sopan (cooldown 24 jam setelah ditutup), kecuali saat buka mode #admin
  const isAdminUrl = location.hash === '#admin' || new URLSearchParams(location.search).get('admin') === '1';
  let lastSeen = 0;
  try { lastSeen = parseInt(localStorage.getItem(SUPPORT_SEEN_KEY) || '0', 10) || 0; } catch (e) { lastSeen = 0; }
  if (!isAdminUrl && Date.now() - lastSeen > SUPPORT_COOLDOWN_MS) {
    setTimeout(() => {
      const playerModal = document.getElementById('playerModal');
      const adminModal = document.getElementById('adminModal');
      if ((!playerModal || !playerModal.classList.contains('open')) && (!adminModal || !adminModal.classList.contains('open'))) {
        openSupportModal();
      }
    }, 800);
  }
}

// ==================== LIVE ADMIN UPDATES ENGINE ====================
const ADMIN_UPDATES_EMPTY = {
  version: 1,
  updatedAt: null,
  addedPlayers: [],
  transfers: [],
  playerEdits: {},
  clubCashOverrides: {},
  addedMatches: [],
  playerDiscipline: {},
  clubLineupOverrides: {},
};

let BASE_SNAPSHOT = null;
window.__ADMIN_UPDATES__ = JSON.parse(JSON.stringify(ADMIN_UPDATES_EMPTY));

function captureBaseSnapshot() {
  if (BASE_SNAPSHOT) return;
  BASE_SNAPSHOT = {
    clubs: JSON.parse(JSON.stringify(CLUBS.map((c) => ({
      ...c,
      starters: undefined,
      subs: undefined,
    })))),
    freeAgents: JSON.parse(JSON.stringify(FREE_AGENTS)),
    transfers: typeof TRANSFERS !== 'undefined' ? JSON.parse(JSON.stringify(TRANSFERS)) : [],
    matches: typeof MATCHES !== 'undefined' ? JSON.parse(JSON.stringify(MATCHES)) : [],
    clubCash: typeof CLUB_CASH !== 'undefined' ? JSON.parse(JSON.stringify(CLUB_CASH)) : {},
  };
}

function normalizeFAPlayer(p) {
  return {
    ...p,
    role: 'free',
    clubId: FREE_AGENT_CLUB.id,
    clubName: FREE_AGENT_CLUB.name,
    clubShort: FREE_AGENT_CLUB.shortName,
    clubEmoji: FREE_AGENT_CLUB.emoji,
    clubColors: FREE_AGENT_CLUB.colors,
    posGroup: posGroup(p.pos),
  };
}

function applyAdminUpdates(rawUpdates) {
  captureBaseSnapshot();
  const u = {
    ...ADMIN_UPDATES_EMPTY,
    ...(rawUpdates || {}),
    addedPlayers: Array.isArray(rawUpdates && rawUpdates.addedPlayers) ? rawUpdates.addedPlayers : [],
    transfers: Array.isArray(rawUpdates && rawUpdates.transfers) ? rawUpdates.transfers : [],
    playerEdits: (rawUpdates && rawUpdates.playerEdits && typeof rawUpdates.playerEdits === 'object') ? rawUpdates.playerEdits : {},
    clubCashOverrides: (rawUpdates && rawUpdates.clubCashOverrides && typeof rawUpdates.clubCashOverrides === 'object') ? rawUpdates.clubCashOverrides : {},
    addedMatches: Array.isArray(rawUpdates && rawUpdates.addedMatches) ? rawUpdates.addedMatches : [],
    playerDiscipline: (rawUpdates && rawUpdates.playerDiscipline && typeof rawUpdates.playerDiscipline === 'object') ? rawUpdates.playerDiscipline : {},
    clubLineupOverrides: (rawUpdates && rawUpdates.clubLineupOverrides && typeof rawUpdates.clubLineupOverrides === 'object') ? rawUpdates.clubLineupOverrides : {},
    customRumors: (rawUpdates && rawUpdates.customRumors && typeof rawUpdates.customRumors === 'object') ? rawUpdates.customRumors : {},
  };
  window.__ADMIN_UPDATES__ = JSON.parse(JSON.stringify(u));

  // Restore base state in-place
  const nextClubs = JSON.parse(JSON.stringify(BASE_SNAPSHOT.clubs));
  const nextFA = JSON.parse(JSON.stringify(BASE_SNAPSHOT.freeAgents));
  const nextTransfers = JSON.parse(JSON.stringify(BASE_SNAPSHOT.transfers));
  const nextMatches = JSON.parse(JSON.stringify(BASE_SNAPSHOT.matches));
  const nextCash = JSON.parse(JSON.stringify(BASE_SNAPSHOT.clubCash));

  // 1. Apply addedPlayers
  u.addedPlayers.forEach((entry) => {
    if (!entry || !entry.player || !entry.player.id) return;
    const p = JSON.parse(JSON.stringify(entry.player));
    if (entry.targetClubId === 'free-agent') {
      if (!nextFA.some((x) => x.id === p.id)) {
        nextFA.unshift(normalizeFAPlayer(p));
      }
    } else {
      const club = nextClubs.find((c) => c.id === entry.targetClubId);
      if (club && !club.players.some((x) => x.id === p.id)) {
        club.players.push(p);
        if (entry.logTransfer) {
          nextTransfers.unshift({
            playerId: p.id,
            from: entry.logTransfer.from || 'free-agent',
            to: club.id,
            fee: Number(entry.logTransfer.fee) || 0,
            period: entry.logTransfer.period || 'Pekan 2',
            type: entry.logTransfer.type || 'free',
            note: entry.logTransfer.note || `Rekrutan baru ${club.name}`,
          });
        }
      }
    }
  });

  // 2. Apply transfers (promotions from Free Agent, club-to-club transfers, OR club departures to Free Agent)
  u.transfers.forEach((tr) => {
    if (!tr || !tr.playerId || !tr.to) return;
    const toFreeAgent = tr.to === 'free-agent';
    const toClub = toFreeAgent ? null : nextClubs.find((c) => c.id === tr.to);
    if (!toFreeAgent && !toClub) return;

    let moved = null;
    let actualFrom = tr.from || 'free-agent';

    // Check Free Agents first
    const faIdx = nextFA.findIndex((x) => x.id === tr.playerId);
    if (faIdx !== -1) {
      moved = nextFA.splice(faIdx, 1)[0];
      actualFrom = 'free-agent';
    } else {
      // Check existing clubs
      for (const c of nextClubs) {
        const idx = c.players.findIndex((x) => x.id === tr.playerId);
        if (idx !== -1) {
          moved = c.players.splice(idx, 1)[0];
          actualFrom = c.id;
          if (Array.isArray(c.starterOrder)) {
            c.starterOrder = c.starterOrder.filter((sid) => sid !== tr.playerId);
          }
          break;
        }
      }
    }

    if (!moved) return;

    const fee = Number(tr.fee) || 0;

    if (toFreeAgent) {
      const faPlayer = normalizeFAPlayer({
        id: moved.id,
        rumor: tr.rumor || 'Baru pamit dari klub',
        name: tr.newName || moved.name,
        pos: tr.newPos || moved.pos,
        number: tr.newNumber !== undefined && tr.newNumber !== '' ? String(tr.newNumber) : (moved.number || '–'),
        ciri: tr.newCiri || `Eks ${nextClubs.find((c) => c.id === actualFrom)?.name || actualFrom} · ${moved.ciri || ''}`,
        value: Number.isFinite(Number(tr.newValue)) && Number(tr.newValue) > 0 ? Number(tr.newValue) : moved.value,
        ovr: Number.isFinite(Number(tr.newOvr)) && Number(tr.newOvr) > 0 ? Number(tr.newOvr) : moved.ovr,
        trend: tr.newTrend || moved.trend || '+1',
        stats: moved.stats,
        asal: moved.asal || '',
        src: 'eks-klub',
        look: moved.look,
        ...(moved.tiktok ? { tiktok: moved.tiktok } : {}),
      });
      nextFA.unshift(faPlayer);
      nextTransfers.unshift({
        playerId: faPlayer.id,
        from: actualFrom,
        to: 'free-agent',
        fee: 0,
        period: tr.period || 'Pekan 3',
        type: 'free',
        note: tr.note || `Pamit ke Free Agent`,
      });
      return;
    }

    // Strip FA metadata and apply new fields
    const cleanPlayer = {
      id: moved.id,
      name: tr.newName || moved.name,
      pos: tr.newPos || moved.pos,
      number: tr.newNumber !== undefined && tr.newNumber !== '' ? String(tr.newNumber) : (moved.number || '–'),
      role: tr.newRole || 'sub',
      ciri: tr.newCiri || moved.ciri || '',
      value: Number.isFinite(Number(tr.newValue)) && Number(tr.newValue) > 0 ? Number(tr.newValue) : moved.value,
      ovr: Number.isFinite(Number(tr.newOvr)) && Number(tr.newOvr) > 0 ? Number(tr.newOvr) : moved.ovr,
      trend: tr.newTrend || moved.trend || '+2',
      newSigning: true,
      stats: moved.stats,
      look: moved.look,
    };
    if (moved.tiktok) cleanPlayer.tiktok = moved.tiktok;

    toClub.players.push(cleanPlayer);

    if (tr.updateCash && fee > 0) {
      nextCash[toClub.id] = Math.max(0, (nextCash[toClub.id] ?? 10) - fee);
      if (actualFrom !== 'free-agent') {
        nextCash[actualFrom] = (nextCash[actualFrom] ?? 10) + fee;
      }
    }

    nextTransfers.unshift({
      playerId: cleanPlayer.id,
      from: actualFrom,
      to: toClub.id,
      fee,
      period: tr.period || 'Pekan 2',
      type: actualFrom === 'free-agent' ? 'free' : 'club',
      note: tr.note || (actualFrom === 'free-agent' ? `Promosi dari Free Agent ke ${toClub.name}` : `Transfer ke ${toClub.name}`),
    });
  });

  // 3. Apply playerEdits (name, pos, number, role, ovr, value, trend, ciri, tiktok, stats, look)
  Object.entries(u.playerEdits).forEach(([pid, patch]) => {
    if (!patch || typeof patch !== 'object') return;
    let target = null;
    for (const c of nextClubs) {
      target = c.players.find((p) => p.id === pid);
      if (target) break;
    }
    if (!target) {
      target = nextFA.find((p) => p.id === pid);
    }
    if (!target) return;
    if (typeof patch.name === 'string' && patch.name.trim()) target.name = patch.name.trim();
    if (Number.isFinite(Number(patch.ovr))) target.ovr = Number(patch.ovr);
    if (Number.isFinite(Number(patch.value))) target.value = Number(patch.value);
    if (typeof patch.trend === 'string' && patch.trend.trim()) target.trend = patch.trend.trim();
    if (typeof patch.pos === 'string' && patch.pos.trim()) {
      target.pos = patch.pos.trim().toUpperCase();
      if (target.role === 'free') target.posGroup = posGroup(target.pos);
    }
    if (typeof patch.number === 'string' && patch.number.trim()) target.number = patch.number.trim();
    if (typeof patch.ciri === 'string') target.ciri = patch.ciri.trim();
    if (typeof patch.tiktok === 'string') {
      const cleanTt = patch.tiktok.trim().replace(/^@+/, '');
      if (cleanTt) target.tiktok = cleanTt;
      else delete target.tiktok;
    }
    if (target.role !== 'free' && (patch.role === 'starter' || patch.role === 'sub')) {
      target.role = patch.role;
    }
    if (patch.stats && typeof patch.stats === 'object') {
      target.stats = { ...(target.stats || {}), ...patch.stats };
    }
    if (patch.look && typeof patch.look === 'object') {
      target.look = { ...(target.look || {}), ...patch.look };
    }
  });

  // 4. Apply clubCashOverrides (explicit final values win)
  Object.entries(u.clubCashOverrides).forEach(([cid, val]) => {
    if (Number.isFinite(Number(val))) {
      nextCash[cid] = Math.max(0, Number(val));
    }
  });

  // 5. Apply playerDiscipline (injury, yellowCards, redCard)
  Object.entries(u.playerDiscipline).forEach(([pid, disc]) => {
    if (!disc || typeof disc !== 'object') return;
    let target = null;
    for (const c of nextClubs) {
      target = c.players.find((p) => p.id === pid);
      if (target) break;
    }
    if (!target) return;
    if (typeof disc.injury === 'string') {
      const inj = disc.injury.trim();
      if (inj) target.injury = inj;
      else delete target.injury;
    }
    if (typeof disc.redCard === 'string') {
      const rc = disc.redCard.trim();
      if (rc) target.redCard = rc;
      else delete target.redCard;
    }
    if (Number.isFinite(Number(disc.yellowCards))) {
      const yc = Math.max(0, Number(disc.yellowCards));
      if (yc > 0) target.yellowCards = yc;
      else delete target.yellowCards;
    }
  });

  // 6. Apply addedMatches (standings, crosstable, results, & automatic player match highlights)
  u.addedMatches.forEach((m) => {
    if (!m || !m.home || !m.away) return;
    nextMatches.push(JSON.parse(JSON.stringify(m)));
    if (m.autoTagCiri !== false) {
      const hClub = nextClubs.find((c) => c.id === m.home);
      const aClub = nextClubs.find((c) => c.id === m.away);
      const tagMap = new Map();
      const addTag = (clubObj, pname, label) => {
        if (!clubObj || !pname) return;
        const pl = clubObj.players.find((x) => x.name.toLowerCase() === pname.toLowerCase());
        if (!pl) return;
        if (!tagMap.has(pl.id)) tagMap.set(pl.id, { pl, parts: [] });
        tagMap.get(pl.id).parts.push(label);
      };
      const goalCounts = (list) => {
        const gMap = new Map(), aMap = new Map();
        (list || []).forEach((g) => {
          if (g.player) gMap.set(g.player, (gMap.get(g.player) || 0) + 1);
          if (g.assist) aMap.set(g.assist, (aMap.get(g.assist) || 0) + 1);
        });
        return { gMap, aMap };
      };
      const hc = goalCounts(m.goals && m.goals.home);
      const ac = goalCounts(m.goals && m.goals.away);
      hc.gMap.forEach((cnt, nm) => addTag(hClub, nm, `${cnt} gol vs ${aClub ? aClub.name : m.away} (P${m.round})`));
      hc.aMap.forEach((cnt, nm) => addTag(hClub, nm, `${cnt} assist vs ${aClub ? aClub.name : m.away} (P${m.round})`));
      ac.gMap.forEach((cnt, nm) => addTag(aClub, nm, `${cnt} gol vs ${hClub ? hClub.name : m.home} (P${m.round})`));
      ac.aMap.forEach((cnt, nm) => addTag(aClub, nm, `${cnt} assist vs ${hClub ? hClub.name : m.home} (P${m.round})`));
      if (m.motm && m.motm.player) {
        const mc = nextClubs.find((c) => c.id === m.motm.club);
        addTag(mc, m.motm.player, `⭐ MOTM Pekan ${m.round}`);
      }
      tagMap.forEach(({ pl, parts }) => {
        const prefix = parts.join(', ');
        if (prefix && !(pl.ciri || '').includes(prefix)) {
          pl.ciri = pl.ciri ? `${prefix} · ${pl.ciri}` : prefix;
        }
      });
    }
  });

  // 7. Apply clubLineupOverrides (formation & official Starting XI) + enforce absent-player block
  nextClubs.forEach((club) => {
    const ovr = u.clubLineupOverrides[club.id];
    if (ovr && typeof ovr === 'object') {
      if (typeof ovr.formation === 'string' && FORMATIONS[ovr.formation]) {
        club.formation = ovr.formation;
      }
      if (Array.isArray(ovr.starterOrder) && ovr.starterOrder.length === 11) {
        club.starterOrder = ovr.starterOrder.slice();
      }
    }

    club.cash = nextCash[club.id] ?? 10;
    club.totalValue = club.players.reduce((sum, p) => sum + p.value, 0);
    club.avgOvr = club.players.length
      ? Math.round(club.players.reduce((sum, p) => sum + p.ovr, 0) / club.players.length)
      : 0;

    const baseClub = (BASE_SNAPSHOT && BASE_SNAPSHOT.clubs || []).find((c) => c.id === club.id);
    const baseStarterSlots = baseClub
      ? baseClub.players.filter((p) => p.role === 'starter').map((p) => ({ id: p.id, group: posGroup(p.pos) }))
      : [];

    let slotSpecs = [];
    if (Array.isArray(club.starterOrder) && club.starterOrder.length === 11) {
      slotSpecs = club.starterOrder.map((id, idx) => {
        const cur = club.players.find((p) => p.id === id);
        const baseMatch = baseClub && baseClub.players.find((p) => p.id === id);
        const fallbackGroup = idx === 0 ? 'GK' : (baseStarterSlots[idx] ? baseStarterSlots[idx].group : null);
        return { id, group: cur ? posGroup(cur.pos) : (baseMatch ? posGroup(baseMatch.pos) : fallbackGroup) };
      });
    } else if (baseStarterSlots.length === 11) {
      slotSpecs = baseStarterSlots;
    } else {
      slotSpecs = club.players.filter((p) => p.role === 'starter').map((p) => ({ id: p.id, group: posGroup(p.pos) }));
    }

    // Preserve exact formation slot indices so a transferred-out starter never shifts remaining players
    const starters = slotSpecs.map((slot) => club.players.find((p) => p.id === slot.id) || null);
    const usedIds = new Set(starters.filter((p) => p && !isPlayerUnavailable(p)).map((p) => p.id));

    const pickReplacement = (preferredGroup, isGkSlot) => {
      const pool = club.players
        .filter((p) => !usedIds.has(p.id) && !isPlayerUnavailable(p))
        .sort((a, b) => b.ovr - a.ovr);
      if (!pool.length) return null;
      if (preferredGroup) {
        const exact = pool.find((p) => posGroup(p.pos) === preferredGroup);
        if (exact) return exact;
      }
      if (!isGkSlot) {
        const outfield = pool.find((p) => posGroup(p.pos) !== 'GK');
        if (outfield) return outfield;
      }
      return pool[0];
    };

    // Fill vacated (transferred-out) or unavailable (🩹/🟥) slots in-place
    for (let i = 0; i < starters.length; i++) {
      if (!starters[i] || isPlayerUnavailable(starters[i])) {
        const expectedGroup = slotSpecs[i] ? slotSpecs[i].group : (i === 0 ? 'GK' : null);
        const replacement = pickReplacement(expectedGroup, i === 0);
        if (replacement) {
          starters[i] = replacement;
          usedIds.add(replacement.id);
        }
      }
    }

    // Compact any still-empty slots and top up to 11 if the club has enough eligible players
    const finalStarters = starters.filter(Boolean);
    while (finalStarters.length < 11) {
      const replacement = pickReplacement(finalStarters.length === 0 ? 'GK' : null, finalStarters.length === 0);
      if (!replacement) break;
      finalStarters.push(replacement);
      usedIds.add(replacement.id);
    }

    // Keep role flags cleanly synchronized with official starters/subs
    const starterIdSet = new Set(finalStarters.map((p) => p.id));
    club.players.forEach((p) => {
      p.role = starterIdSet.has(p.id) ? 'starter' : 'sub';
    });
    club.starters = finalStarters;
    club.subs = club.players.filter((p) => !starterIdSet.has(p.id));
  });

  // Commit in-place to globals
  CLUBS.splice(0, CLUBS.length, ...nextClubs);
  FREE_AGENTS.splice(0, FREE_AGENTS.length, ...nextFA);
  if (typeof TRANSFERS !== 'undefined') {
    TRANSFERS.splice(0, TRANSFERS.length, ...nextTransfers);
  }
  if (typeof MATCHES !== 'undefined') {
    MATCHES.splice(0, MATCHES.length, ...nextMatches);
  }
  if (typeof CLUB_CASH !== 'undefined') {
    Object.keys(nextCash).forEach((k) => { CLUB_CASH[k] = nextCash[k]; });
  }

  const rebuiltAll = CLUBS.flatMap((club) =>
    club.players.map((p) => ({
      ...p,
      clubId: club.id,
      clubName: club.name,
      clubShort: club.shortName,
      clubEmoji: club.emoji,
      clubColors: club.colors,
      posGroup: posGroup(p.pos),
      rumor: clubRumor(p, club),
    }))
  );
  ALL_PLAYERS.splice(0, ALL_PLAYERS.length, ...rebuiltAll);
  MARKET_PLAYERS.splice(0, MARKET_PLAYERS.length, ...ALL_PLAYERS.concat(FREE_AGENTS));
}

function rerenderAllViews() {
  renderHeaderStats();
  // Rebuild dropdown counts cleanly
  const marketClubSelect = document.getElementById('marketClubFilter');
  const frameClubSelect = document.getElementById('frameClubSelect');
  const rumorClubSelect = document.getElementById('rumorClubFilter');
  const prevMarketClub = marketClubSelect ? marketClubSelect.value : 'all';
  const prevFrameClub = frameClubSelect ? frameClubSelect.value : 'all';
  const prevRumorClub = rumorClubSelect ? rumorClubSelect.value : 'all';
  if (marketClubSelect) marketClubSelect.innerHTML = `<option value="all">Semua Klub (${CLUBS.length})</option>`;
  if (frameClubSelect) frameClubSelect.innerHTML = `<option value="all">Semua Klub (${CLUBS.length})</option>`;
  if (rumorClubSelect) rumorClubSelect.innerHTML = `<option value="all">🎯 Semua Klub Peminat</option>`;
  populateFilterDropdowns();
  if (marketClubSelect) marketClubSelect.value = prevMarketClub;
  if (frameClubSelect) frameClubSelect.value = prevFrameClub;
  if (rumorClubSelect) rumorClubSelect.value = prevRumorClub;

  renderClubSelector();
  renderActiveClub();
  renderMvpPodium();
  renderMarketTable();
  renderTransferLog();
  renderClubRanking();
  renderStandings();
  renderRumorBoard();
  renderFrameStage();
}

window.applyAdminUpdates = applyAdminUpdates;
window.rerenderAllViews = rerenderAllViews;

async function bootstrap() {
  captureBaseSnapshot();
  try {
    const res = await fetch(`admin-updates.json?t=${Date.now()}`, { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      applyAdminUpdates(data);
    }
  } catch (e) {
    // Offline/file:// fallback: keep base data.js + antrian.js
  }
  init();
  if (typeof initAdminPanel === 'function') {
    initAdminPanel();
  }
}

document.addEventListener('DOMContentLoaded', bootstrap);
