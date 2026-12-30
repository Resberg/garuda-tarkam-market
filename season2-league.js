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
// Standalone Season 2 projections. Registration records and LIVE cards are read-only inputs.
function createSeasonLeague({request,slots,pitch,normalize,source,refresh,adminKey}) {
  const seed=fetch('/season2-base.json?v=2').then(r=>r.ok?r.json():null).catch(()=>null);
  const handle=p=>normalize(p?.tiktok);
  const $=id=>document.getElementById(id);
  const esc=v=>escapeHtml(String(v??''));
  let league,revision=-1,session=null,saveBusy=false;
  const build=(base,approved,cards,changes)=>{
    const byUser=new Map(cards.filter(handle).map(p=>[handle(p),p]));
    const clubs=structuredClone(base.clubs);
    const registered=new Set(approved.flatMap(t=>t.players.map(handle)));
    const added=new Set((changes.addedPlayers||[]).map(a=>handle(a.player)).filter(Boolean));
    const player=(p,pos,number,role='sub')=>{
      const ovr=Number(p.ovr),tiktok=handle(p);
      return {id:'live-'+tiktok,tiktok,name:p.name,pos,number:String(number),role,ovr,
        value:suggestValueForOvr(ovr,false),trend:'0',ciri:p.style||pos,stats:buildStatsForPos(pos,ovr),
        look:base.clubs[0].players[(Number(number)||0)%11].look};
    };
    for(const c of clubs){
      c.starterOrder=c.players.slice(0,11).map(p=>p.id);
      c.players=c.players.filter(p=>!registered.has(handle(p)));
    }
    for(const t of approved){
      const players=t.players.map((p,i)=>{
        const card=byUser.get(handle(p));
        const pos=i<11?slots[t.formation][i]:p.pos;
        return player({...p,style:card?.style||p.style,ovr:card?.ovr??p.ovr},pos,p.number,i<11?'starter':'sub');
      });
      clubs.push({id:'s2-'+t.id,name:t.name,formation:t.formation,stadium:'Stadion '+t.name,
        shortName:t.name.replace(/[^a-zA-Z0-9]/g,'').slice(0,3).toUpperCase()||'S2',emoji:'⚽',
        colors:{primary:'#137873',secondary:'#101d3d',accent:'#ffd666',gk:'#b53333',pattern:'sash'},
        cash:0,players,starterOrder:players.slice(0,11).map(p=>p.id)});
    }
    // An approved claim replaces the claimant's own Free Agent card, which came from the same TikTok account.
    const claimed=new Map(Object.entries(changes.playerEdits||{}).filter(([,e])=>e.claimed).map(([id,e])=>[handle(e),id]));
    const freeAgents=base.freeAgents.filter(p=>!registered.has(handle(p))&&!added.has(handle(p))&&(claimed.get(handle(p))??p.id)===p.id);
    const snapshot={clubs,freeAgents,matches:[],transfers:[],clubCash:Object.fromEntries(clubs.map(c=>[c.id,c.cash]))};
    const model={CLUBS:[],FREE_AGENTS:[],MARKET_PLAYERS:[],ALL_PLAYERS:[],MATCHES:[],TRANSFERS:[],CLUB_CASH:{},
      BASE_SNAPSHOT:snapshot,FORMATIONS:pitch,FORMATION_SLOTS:slots,base,approved,cards,player};
    applyLeagueChanges(changes,model,model);
    model.updates=model.__ADMIN_UPDATES__;
    // Keep original roster IDs and LIVE handles as lookup keys across public username edits.
    model.original=new Map([...snapshot.clubs.flatMap(c=>c.players),...snapshot.freeAgents,
      ...(changes.addedPlayers||[]).map(a=>a.player)].map(p=>[p.id,handle(p)]));
    model.aliases=new Map();
    model.members=new Map(model.ALL_PLAYERS.filter(handle).map(p=>[handle(p),p]));
    for(const p of model.MARKET_PLAYERS){
      const prior=model.original.get(p.id),now=handle(p);
      if(!prior||!now||prior===now)continue;
      model.aliases.set(prior,now);
      if(model.members.get(now)?.id===p.id)model.members.set(prior,p);
    }
    // LIVE cards keep the old club name, so anyone already in a Season 2 squad must be left out of every academy.
    model.academy=c=>cards.filter(p=>normalize(p.club)===normalize(c.name)&&!model.members.has(handle(p)));
    return model;
  };
  // Another player already using this account, except an untouched Free Agent card that a claim replaces.
  function claimOwner(model,h){
    const p=model.MARKET_PLAYERS.find(p=>handle(p)===h);
    const spare=p?.role==='free'&&model.base.freeAgents.some(x=>x.id===p.id)&&!model.updates.transfers.some(t=>t.playerId===p.id);
    return spare?null:p;
  }
  let lastResults='';
  function publish(model,version){
    league=model;revision=version;
    window.Gazette?.update(model);
    const name=id=>model.CLUBS.find(c=>c.id===id)?.name||'Free Agent';
    const results=model.MATCHES.slice().reverse().map(m=>[name(m.home)+' '+m.hs+' – '+m.as+' '+name(m.away),
      [m.stage||'Pertandingan sebelumnya',m.penHome!=null?'Penalti '+m.penHome+'–'+m.penAway:'',m.venue,m.note,m.motm?'⭐ '+m.motm.player:''].filter(Boolean).join(' · ')]);
    const players=new Map(model.MARKET_PLAYERS.map(p=>[p.id,p]));
    const teams=new Map(model.CLUBS.map(c=>[c.id,c]));
    function clubMark(id,caption){
      const club=teams.get(id);
      const crest=club?seasonCrest(club.name,54)
        :'<span class="deal-free">FA</span>';
      return `<div class="deal-club"><span>${caption}</span><div aria-hidden="true">${crest}</div>${esc(name(id))}</div>`;
    }
    const transfers=model.TRANSFERS.map((t,i)=>{
      const player=players.get(t.playerId);
      const kit=teams.get(t.to)?.colors||player?.clubColors||FREE_AGENT_CLUB.colors;
      // Stable clip IDs keep background refreshes from replacing the search field.
      const avatar=renderPlayerSVG({name:esc(player?.name||t.playerId),look:player?.look,
        number:esc(t.newNumber??player?.number),pos:t.newPos||player?.pos},kit,{size:82,uid:'s2-deal-'+i});
      const fee=Number(t.fee)===0?'Bebas transfer':formatRupiah(t.fee);
      return `<article class="s2-deal">
        <header><strong>${esc(player?.name||t.playerId)}</strong><b>${esc(fee)}</b></header>
        <div class="deal-route">
          ${clubMark(t.from,'Asal')}
          <div class="deal-player" aria-hidden="true">${avatar}</div>
          ${clubMark(t.to,'Tujuan')}
        </div>
        <small>${[t.period,t.note].filter(Boolean).map(esc).join(' · ')}</small>
      </article>`;
    });
    const rumors=Object.values(model.updates.customRumors).map(r=>[r.headline||r.playerName,
      r.playerName+' → '+name(r.targetClubId)+' · '+r.prob+'% · '+r.story+' · '+r.source]);
    const feed=(title,list)=>'<h4>'+title+'</h4>'+(list.map(([a,b])=>'<article><strong>'+esc(a)+'</strong><p>'+esc(b)+'</p></article>').join('')||'<p>Belum ada data.</p>');
    const html=`<div class="league-tabs" role="group" aria-label="Tampilan liga">
      <button type="button" aria-controls="s2Bracket">Bagan</button>
      <button type="button" aria-controls="s2Deals">Transfer <b>${transfers.length}</b></button>
      <button type="button" aria-controls="s2Rumors">Rumor</button>
    </div>
    <div id="s2Bracket">${S2Cup.view(model)}${feed('Hasil pertandingan',results)}</div>
    <div id="s2Deals" hidden>
      <input type="search" id="dealQuery" placeholder="Cari pemain atau klub" aria-label="Cari pemain atau klub di bursa transfer">
      <div class="s2-deals">${transfers.join('')}</div>
      <p id="dealEmpty" role="status">${transfers.length?'Tidak ada transfer yang cocok.':'Belum ada transfer Season 2.'}</p>
    </div>
    <div id="s2Rumors" hidden>${feed('Rumor',rumors)}</div>`;
    const box=$('s2Results');
    if(lastResults!==html){
      const selected=box.querySelector('.cup-rounds [aria-pressed=true]')?.dataset.round;
      const active=box.querySelector('.league-tabs [aria-pressed=true]')?.getAttribute('aria-controls')||'s2Bracket';
      const query=$('dealQuery')?.value||'';
      lastResults=html;
      box.innerHTML=html;
      const buttons=box.querySelectorAll('.league-tabs button');
      function showPanel(id){
        for(const btn of buttons){
          const panel=$(btn.getAttribute('aria-controls'));
          panel.hidden=panel.id!==id;
          btn.setAttribute('aria-pressed',String(!panel.hidden));
        }
      }
      for(const btn of buttons)btn.onclick=()=>showPanel(btn.getAttribute('aria-controls'));
      showPanel(active);
      const search=$('dealQuery'),cards=box.querySelectorAll('.s2-deal');
      search.value=query;
      search.oninput=()=>{
        const term=search.value.trim().toLowerCase();
        let found=0;
        for(const card of cards){
          card.hidden=!card.textContent.toLowerCase().includes(term);
          if(!card.hidden)found++;
        }
        $('dealEmpty').hidden=found>0;
      };
      search.oninput();
      S2Cup.bind(box);
      if(selected)box.querySelector('[data-round="'+selected+'"]')?.click();
    }
    $('leagueNotice').textContent='';
  }
  async function sync(state){
    const base=await seed;
    const {teams,cards,ready}=source();
    if(!base||!ready||!state)throw Error('Data belum lengkap. Coba muat ulang.');
    if(state.revision<revision)return;
    const next=build(base,teams.filter(t=>t.status==='approved'),cards,state.changes);
    next.moves=state.moves;
    publish(next,state.revision);
  }
  function assignments(model){
    const managed=new Set([...model.updates.addedPlayers.map(a=>a.player.id),...model.updates.transfers.map(t=>t.playerId)]);
    const initial=[...model.BASE_SNAPSHOT.clubs.flatMap(c=>c.players),...model.BASE_SNAPSHOT.freeAgents];
    for(const [id,edit] of Object.entries(model.updates.playerEdits)){
      if(edit.tiktok&&normalize(edit.tiktok)!==handle(initial.find(p=>p.id===id)))managed.add(id);
    }
    const moves=Object.create(null),seen=new Set();
    for(const p of model.MARKET_PLAYERS){
      const h=handle(p);
      if(!h)continue;
      if(managed.has(p.id)&&!/^[-a-z0-9._]{1,64}$/.test(h))throw Error('Periksa username TikTok pemain.');
      if(seen.has(h))throw Error('@'+h+' sudah tercatat. Gunakan Transfer atau Promosi.');
      seen.add(h);
      if(managed.has(p.id)){
        moves[h]=p.role==='free'?null:p.clubName;
        const prior=model.original.get(p.id);
        if(prior&&prior!==h)moves[prior]=moves[h];
      }
    }
    return moves;
  }
  async function commit(ctx,mutate){
    if(saveBusy||ctx!==session||!adminKey())return false;
    const st=ctx.state;
    st.busy=saveBusy=true;
    ctx.root.inert=true;
    const status=(type,text)=>st.statusMsg={type,text};
    try{
      if(ctx.version!==revision)throw Error('Ada pembaruan. Klik Sync lalu ulangi.');
      const before=ctx.model,patch=structuredClone(before.updates);
      if(before.approved.map(t=>t.id).join()!==league.approved.map(t=>t.id).join())throw Error('Daftar tim berubah. Klik Sync.');
      mutate(patch);
      S2Cup.validate(patch);
      patch.updatedAt=new Date().toISOString();
      if(patch.transfers.length<before.updates.transfers.length){
        const old=before.updates.transfers.find(t=>!patch.transfers.some(x=>JSON.stringify(x)===JSON.stringify(t)));
        if(old){
          if(patch.transfers.some((x,i)=>x.playerId===old.playerId&&i>=before.updates.transfers.indexOf(old)))throw Error('Batalkan transfer terbaru pemain ini dahulu.');
          for(const [cid,delta] of Object.entries(old.cashDelta||{})){
            if(Object.hasOwn(patch.clubCashOverrides,cid))patch.clubCashOverrides[cid]-=delta;
          }
          if(old.previousEdit&&patch.playerEdits[old.playerId])Object.assign(patch.playerEdits[old.playerId],old.previousEdit);
        }
      }
      if(patch.addedPlayers.length<before.updates.addedPlayers.length){
        const removed=before.updates.addedPlayers.find(a=>!patch.addedPlayers.some(x=>x.player.id===a.player.id));
        if(removed&&patch.transfers.some(t=>t.playerId===removed.player.id))throw Error('Batalkan transfer pemain ini dahulu.');
      }
      if(patch.transfers.length>before.updates.transfers.length){
        const t=patch.transfers.at(-1);
        const src=before.CLUBS.find(c=>c.id===t.from),dst=before.CLUBS.find(c=>c.id===t.to);
        if(src&&src.players.length<=11)throw Error('Klub asal harus memiliki minimal 11 pemain.');
        if(t.updateCash&&dst&&t.fee>0){
          if(dst.cash<t.fee)throw Error('Kas klub tujuan tidak cukup.');
          for(const [c,amount] of [[src,t.fee],[dst,-t.fee]])if(c&&Object.hasOwn(patch.clubCashOverrides,c.id)){
            (t.cashDelta??={})[c.id]=amount;
            patch.clubCashOverrides[c.id]+=amount;
          }
        }
        if(patch.playerEdits[t.playerId]){
          const p=before.MARKET_PLAYERS.find(x=>x.id===t.playerId);
          t.previousEdit={number:p.number,pos:p.pos,ovr:p.ovr,value:p.value};
        }
        if(patch.playerEdits[t.playerId])Object.assign(patch.playerEdits[t.playerId],{number:t.newNumber,pos:t.newPos,ovr:t.newOvr,value:t.newValue});
      }
      const next=build(before.base,before.approved,before.cards,patch);
      const previous=new Map(before.MARKET_PLAYERS.map(p=>[p.id,handle(p)]));
      for(const p of next.MARKET_PLAYERS){
        const h=handle(p),prior=next.original.get(p.id);
        if(!h||h===prior||h===previous.get(p.id))continue;
        if(patch.playerEdits[p.id]?.claimed&&!previous.get(p.id)&&!next.aliases.has(h))continue;
        if(next.aliases.has(h)||before.cards.some(c=>handle(c)===h))
          throw Error('@'+h+' sudah terkait pemain LIVE atau riwayat pemain lain. Periksa akun sebelum melanjutkan.');
      }
      for(const c of next.CLUBS){
        const prior=before.CLUBS.find(x=>x.id===c.id);
        const duplicates=(players,num)=>players.filter(p=>Number(p.number)===num).length;
        for(const p of c.players){
          const num=Number(p.number);
          if(num&&duplicates(c.players,num)>Math.max(1,duplicates(prior.players,num)))throw Error('Nomor #'+num+' sudah dipakai di '+c.name+'.');
        }
      }
      const moves=assignments(next);
      const nextVersion=await request('rpc/s2_league_save',{method:'POST',code:adminKey(),
        data:{expected:ctx.version,patch,assignments:moves,approved_ids:before.approved.map(t=>t.id)}});
      next.moves=moves;ctx.model=next;ctx.version=nextVersion;
      publish(next,nextVersion);
      const selectedClub=st.lineupDraft?.clubId;
      st.lineupDraft=st.matchDraft=null;
      if(selectedClub)st.preferredClubId=selectedClub;
      status('ok','Tersimpan di Season 2 · Supabase');
      refresh().catch(()=>status('err','Tersimpan. Klik Sync untuk memperbarui tampilan.'));
      return true;
    }catch(e){status('err',e.message);return false;}
    finally{st.busy=saveBusy=false;ctx.root.inert=false;if(session===ctx)paint(ctx);}
  }
  function promote(root,ctx){
    const m=ctx.model;
    root.innerHTML=`<div class="admin-section"><h3 class="admin-section-title">Promosi akademi ke cadangan</h3>
    <form class="s2-promote"><label>Klub asal<select name="club">${m.CLUBS.map(c=>'<option value="'+c.id+'">'+esc(c.name)+'</option>').join('')}</select></label>
    <label>Pemain LIVE<select name="person"></select></label>
    <label>Posisi<select name="pos">${[...new Set([...ADMIN_POSITIONS,'LM','RM'])].map(p=>'<option>'+p+'</option>').join('')}</select></label>
    <label>Nomor punggung<input type="number" name="number" min="1" max="99" required></label>
    <p role="status"></p><button class="admin-primary-btn">Promosikan ke cadangan</button></form></div>`;
    const f=root.querySelector('form'),{club,person,pos,number}=f.elements;
    const selected=()=>m.CLUBS.find(c=>c.id===club.value);
    const rows=()=>m.academy(selected()).filter(p=>handle(p)&&!m.members.has(handle(p)));
    function change(){
      const p=rows()[person.value];
      f.querySelector('button').disabled=!p;
      f.querySelector('p').textContent=p?'Pemain akan masuk ke cadangan '+selected().name+'.':'Tidak ada pemain LIVE dengan akun TikTok yang tersedia.';
      if(!p)return;
      pos.value=({BACK:'CB',MF:'CM',FW:'ST',MID:'CM',DEF:'CB',ATT:'ST'})[p.role]||p.role;
      if(!pos.value)pos.value='CM';
      number.value=Array.from({length:99},(_,i)=>(i+Number(p.number||1)-1)%99+1).find(n=>!selected().players.some(x=>Number(x.number)===n))||'';
    }
    club.onchange=()=>{
      person.innerHTML=rows().map((p,i)=>`<option value="${i}">${esc(p.name)} · @${esc(p.tiktok)} · OVR ${esc(p.ovr)}</option>`).join('');
      change();
    };
    person.onchange=change;club.onchange();
    f.onsubmit=e=>{
      e.preventDefault();
      const c=selected(),p=rows()[person.value];
      if(!p)return;
      if(c.players.some(x=>Number(x.number)===Number(number.value))){
        f.querySelector('p').textContent='Nomor ini sudah dipakai. Pilih nomor lain.';return;
      }
      const fa=m.FREE_AGENTS.find(x=>handle(x)===handle(p));
      commit(ctx,u=>{
        if(fa)u.transfers.push({playerId:fa.id,from:'free-agent',to:c.id,newNumber:number.value,newOvr:p.ovr,newPos:pos.value,fee:0,period:'Season 2',note:'Promosi akademi'});
        else u.addedPlayers.push({targetClubId:c.id,player:m.player(p,pos.value,number.value),logTransfer:{period:'Season 2',note:'Promosi akademi',fee:0}});
      });
    };
  }
  const loadClaims=(data={})=>request('rpc/tm_claims',{method:'POST',code:adminKey(),data});
  async function claims(root,ctx){
    const m=ctx.model;
    root.innerHTML='<p role="status">Memuat klaim…</p>';
    let rows;
    try{rows=await loadClaims();}catch(e){root.textContent=e.message;return;}
    if(ctx!==session||!root.isConnected)return;
    const card=c=>{
      const p=m.MARKET_PLAYERS.find(p=>p.id===c.player),club=m.CLUBS.find(x=>x.id===p?.clubId);
      const other=p&&handle(p)&&handle(p)!==c.handle?'Pemain ini sudah tersambung ke @'+handle(p)+'.':'';
      const owner=claimOwner(m,c.handle),taken=owner&&owner.id!==c.player?'@'+c.handle+' sudah dipakai '+owner.name+' ('+(owner.clubName||'Free Agent')+').':'';
      const problem=!p?'Pemain tidak ada lagi di daftar.':other||taken;
      return `<article class="s2-claim">
        <div class="claim-who">${p?renderPlayerSVG({name:esc(p.name),look:p.look,number:esc(p.number),pos:p.pos},club?.colors||FREE_AGENT_CLUB.colors,{size:64,uid:'claim-'+esc(c.account)}):''}
        <div><strong>${esc(p?.name||c.player)}</strong><span>${p?esc([p.clubName||'Free Agent',p.pos,Number(p.number)?'#'+p.number:'','OVR '+p.ovr].filter(Boolean).join(', ')):''}</span></div></div>
        <p>${c.linked?'Tersambung ke':'Ini pemain dengan username TikTok'} <a href="https://www.tiktok.com/@${esc(c.handle)}" target="_blank" rel="noopener noreferrer">@${esc(c.handle)}</a>${c.linked?'':'?'}</p>
        ${problem?'<p class="taken-player">'+esc(problem)+'</p>':''}
        <div class="claim-actions">${c.linked?'<button type="button" class="admin-danger-btn" data-no>Putuskan sambungan</button>'
          :`<button type="button" class="admin-primary-btn" data-yes ${problem?'disabled':''}>Iya, sambungkan</button><button type="button" class="admin-danger-btn" data-no>Tidak</button>`}</div></article>`;
    };
    const wait=rows.filter(c=>!c.linked),done=rows.filter(c=>c.linked);
    root.innerHTML=`<div class="admin-section"><h3 class="admin-section-title">Menunggu keputusan (${wait.length})</h3>
      <p>Buka profil TikTok-nya dulu. Kalau disetujui, akun itu mendapat kartu, klub dan statistik pemain ini.</p>
      <div class="s2-claims">${wait.map(card).join('')||'<p>Belum ada klaim baru.</p>'}</div>
      ${done.length?'<h3 class="admin-section-title">Sudah tersambung ('+done.length+')</h3><div class="s2-claims">'+done.map(card).join('')+'</div>':''}</div>`;
    const ordered=[...wait,...done];
    root.querySelectorAll('.s2-claim').forEach((el,i)=>{
      const c=ordered[i],p=m.MARKET_PLAYERS.find(p=>p.id===c.player);
      const yes=el.querySelector('[data-yes]');
      if(yes)yes.onclick=()=>{
        if(!confirm('Sambungkan @'+c.handle+' ke '+p.name+'?'))return;
        ctx.claims=null;
        commit(ctx,u=>{
          const {name,pos,number,ovr,stats}=p;
          u.playerEdits[p.id]={name,pos,number:String(number),ovr,stats,...u.playerEdits[p.id],tiktok:c.handle,claimed:true};
        });
      };
      el.querySelector('[data-no]').onclick=async()=>{
        if(!confirm((c.linked?'Putuskan @'+c.handle+' dari ':'Tolak klaim @'+c.handle+' atas ')+(p?.name||c.player)+'?'))return;
        if(c.linked&&!await commit(ctx,u=>{
          const e=u.playerEdits[c.player];
          delete e.tiktok;delete e.claimed;
        }))return;
        try{await loadClaims({reject_account:c.account,reject_player:c.player});ctx.claims=null;ctx.state.statusMsg={text:c.linked?'Sambungan diputus.':'Klaim ditolak.'};}
        catch(e){ctx.state.statusMsg={text:e.message};}
        paint(ctx);
      };
    });
  }
  function paint(ctx){
    if(ctx!==session||!ctx.root.isConnected)return;
    const {root,state:st,model:m}=ctx;
    const tools={season2:'🏆 Pengajuan Tim S2',claims:'🙋 Klaim profil',news:'Kabar & Sawer',academy:'🎓 Promosi',add:'➕ Tambah',transfer:'⇄ Transfer pemain',edit:'✏️ Edit & Kas',match:'⚽ Pertandingan',discipline:'🩹 Kartu & Cedera',lineup:'📋 Starting XI',rumor:'🗞️ Rumor',history:'🕘 Riwayat'};
    root.innerHTML=`<div class="admin-topbar"><div><div class="admin-badge">SEASON 2 · SUPABASE</div>
      <h2 class="admin-title">Panel Admin TARKAMMARKT</h2></div>
      <div class="admin-topbar-actions">
      <button class="admin-ghost-btn" data-sync>↻ Sync</button><button class="admin-danger-btn" data-lock>Kunci</button></div></div>
      <div class="admin-tabs">${Object.entries(tools).map(([id,name])=>`<button class="admin-tab ${st.tab===id?'active':''}" data-atab="${id}">${name}</button>`).join('')}</div>
      <p class="s2-msg" role="status">${esc(st.statusMsg?.text||'')}</p><div class="admin-panel-content" id="adminPanelContent"></div>`;
    root.querySelector('[data-lock]').onclick=()=>{window.season2.lock();window.season2.panel(root);};
    root.querySelector('[data-sync]').onclick=()=>open(root,st.tab);
    for(const btn of root.querySelectorAll('[data-atab]'))btn.onclick=()=>{
      if(st.busy)return;
      if(st.tab==='season2'&&btn.dataset.atab!=='season2')return open(root,btn.dataset.atab);
      st.tab=btn.dataset.atab;st.statusMsg=null;paint(ctx);
    };
    const badge=root.querySelector('[data-atab=claims]');
    (ctx.claims??=loadClaims().catch(()=>[])).then(rows=>{
      const n=rows.filter(c=>!c.linked).length;
      if(n)badge.append(' ('+n+')');
    });
    const content=root.querySelector('#adminPanelContent');
    if(st.tab==='season2')return window.season2.review(content);
    if(st.tab==='news')return window.Gazette.editor(content,m,fn=>commit(ctx,fn));
    if(st.tab==='academy')return promote(content,ctx);
    if(st.tab==='claims')return claims(content,ctx);
    let panel=content,fixtures=[];
    if(st.tab==='match'){
      fixtures=S2Cup.admin(content,m,st,fn=>commit(ctx,fn),()=>paint(ctx));
      if(!fixtures.length)return;
      panel=document.createElement('div');
      content.append(panel);
    }
    renderLeagueTool(panel,{...m,fixtures,adminState:st,renderAdminModalBody:()=>paint(ctx),
      setAdminStatus:(type,text)=>st.statusMsg={type,text},commitAdminUpdates:fn=>commit(ctx,fn)});
    if(st.tab==='transfer'){
      const target=content.querySelector('#trToClub');
      const player=m.MARKET_PLAYERS.find(p=>p.id===st.selectedTransferPlayerId);
      if(target&&player){
        const submit=content.querySelector('#adminTransferForm button[type=submit]');
        target.add(new Option('Pilih klub tujuan…',''),0);
        target.value='';
        function updateAction(){
          const club=m.CLUBS.find(c=>c.id===target.value);
          submit.disabled=st.busy||!club;
          submit.textContent=club?'Transfer '+player.name+' → '+club.name+' dan publikasikan':'Pilih klub tujuan untuk transfer';
        }
        target.onchange=updateAction;
        updateAction();
      }
    }
    if(st.tab==='edit'){
      const empty=content.querySelector('.admin-empty-hint');
      if(empty)empty.textContent='Cari pemain inti, cadangan, atau Free Agent. Untuk pemain akademi, buka Promosi.';
    }
  }
  async function open(root,tab='season2'){
    const ctx=session={root,state:{tab,disciplineClubFilter:'all'}};
    if(tab!=='season2'){
      root.innerHTML='<p role="status">Memuat data Season 2…</p>';
      try{await refresh(true);if(!league)throw Error('Belum ada data liga.');}
      catch(e){if(session===ctx){ctx.state.statusMsg={text:e.message};ctx.state.tab='season2';}}
    }
    ctx.model=league;ctx.version=revision;paint(ctx);
  }
  let lastTab='season2';
  return {open,sync,build,seed,claimOwner,get current(){return league;},
    dismiss(){lastTab=session?.state.tab||lastTab;session=null;},
    resume(root){return open(root,lastTab);},
    lock(){session=null;lastTab='season2';}};

}
