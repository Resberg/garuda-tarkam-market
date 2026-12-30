// Shared by the public site and the player dashboard. Needs data.js.
const FREE_AGENT_CLUB = {id: 'free-agent', name: 'Free Agent', shortName: 'FA', emoji: '🆓', colors: {primary: '#64748B', secondary: '#475569', accent: '#E8B64A', gk: '#1E9C55', pattern: 'hoops'}};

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

function isPlayerUnavailable(p) {
  return Boolean(p && (p.injury || p.redCard));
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

// The S2 caller supplies its own arrays, base snapshot and update store.
function applyLeagueChanges(rawUpdates,{CLUBS,FREE_AGENTS,TRANSFERS,MATCHES,CLUB_CASH,ALL_PLAYERS,MARKET_PLAYERS,BASE_SNAPSHOT,FORMATIONS},store){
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
  store.__ADMIN_UPDATES__ = JSON.parse(JSON.stringify(u));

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
    if(store!==window && ![m.home,m.away].every(id=>nextClubs.some(c=>c.id===id)))return;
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
        if(!replacement && store!==window)starters[i]=null;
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
      rumor: store===window ? clubRumor(p, club) : '',
    }))
  );
  ALL_PLAYERS.splice(0, ALL_PLAYERS.length, ...rebuiltAll);
  MARKET_PLAYERS.splice(0, MARKET_PLAYERS.length, ...ALL_PLAYERS.concat(FREE_AGENTS));
}
