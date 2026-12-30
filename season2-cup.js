// Single elimination. Persist the draw, derive progression from the recorded scores.
const S2Cup=(()=>{
  const esc=v=>escapeHtml(String(v??''));
  const title=n=>({2:'Final',4:'Semifinal',8:'Perempat final'})[n]||n+' besar';
  const size=n=>2**Math.ceil(Math.log2(n));
  function draw(clubs){
    const ids=clubs.map(c=>c.id);
    for(let i=ids.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [ids[i],ids[j]]=[ids[j],ids[i]];
    }
    return ids.map(id=>({id,name:clubs.find(c=>c.id===id).name}));
  }
  function rounds(seeds,results){
    const n=seeds.length;
    if(n<2)return [];
    const total=size(n),byes=total-n;
    // Spread skips across opposite halves and never pair two empty slots.
    let order=[1,2];
    while(order.length<total)order=order.flatMap(x=>[x,order.length*2+1-x]);
    let pool=order.map(seed=>seed<=n?seeds[seed-1]:null);
    const stages=[], scores=new Map();
    for(const m of results.filter(m=>m.tie)){
      const leg=m.leg??1;
      if(leg!==1&&leg!==2)throw Error('Nomor leg tidak valid.');
      const legs=scores.get(m.tie)||[null,null];
      if(legs[leg-1])throw Error('Hasil leg ini sudah tersimpan.');
      legs[leg-1]=m;
      scores.set(m.tie,legs);
    }
    while(pool.length>1){
      const stage={name:title(pool.length),games:[]},next=[];
      for(let i=0;i<pool.length;i+=2){
        const home=pool[i],away=pool[i+1],id=pool.length+'-'+(i/2+1);
        const bye=!stages.length&&byes>0&&(!home||!away);
        const [first,second]=scores.get(id)||[null,null];
        if(second&&!first)throw Error('Leg 1 diperlukan. Batalkan Leg 2 terlebih dahulu.');
        const valid=x=>Number.isSafeInteger(x)&&x>=0;
        for(const m of [first,second]){
          if(!m)continue;
          if(!home||!away||m.home!==(m===first?home:away).id||m.away!==(m===first?away:home).id)
            throw Error('Periksa urutan kandang dan tandang atau batalkan hasil babak berikutnya dahulu.');
          if(!valid(m.hs)||!valid(m.as))throw Error('Skor leg harus berupa bilangan bulat nonnegatif.');
        }
        // The bracket keeps Leg 1 order throughout, including shootout scores.
        const score=first?{hs:first.hs+(second?.as??0),as:first.as+(second?.hs??0)}:null;
        let winner=bye?home||away:null;
        if(first?.leg!=null&&(first.penHome!=null||first.penAway!=null))throw Error('Leg 1 tidak memakai penalti.');
        if(second){
          let diff=score.hs-score.as;
          if(!diff){
            if(!valid(second.penHome)||!valid(second.penAway)||second.penHome===second.penAway)
              throw Error('Agregat seri. Isi skor adu penalti yang berbeda.');
            score.penHome=second.penAway;
            score.penAway=second.penHome;
            diff=score.penHome-score.penAway;
          }else if(second.penHome!=null||second.penAway!=null)throw Error('Penalti hanya untuk agregat seri.');
          winner=diff>0?home:away;
        }
        stage.games.push({id,home,away,bye,first,second,score,winner,label:stage.name+' · '+(i/2+1),round:stages.length+1});
        next.push(winner);
      }
      stages.push(stage);pool=next;
    }
    return stages;
  }
  function validate(patch){
    const scores=patch.addedMatches.filter(m=>m.tie);
    if(!patch.knockout&&!scores.length)return;
    const games=rounds(patch.knockout||[],scores).flatMap(r=>r.games);
    if(scores.length!==games.reduce((n,g)=>n+Number(!!g.first)+Number(!!g.second),0))throw Error('Hasil ganda atau pertandingan di luar bagan.');
  }
  function summary(n){
    if(n<2)return 'Menunggu peserta';
    const bye=size(n)-n;
    return n+' tim · '+(2*(n-1))+' pertandingan · 2 leg per duel'+(bye?' · '+bye+' tim langsung ke '+title(size(n)/2).toLowerCase():'');
  }
  function badge(team){
    if(!team)return '<i class="cup-badge vacant">–</i>';
    return '<i class="cup-badge">'+seasonCrest(team.name,36)+'</i>';
  }

  function bracket(stages){
    if(!stages.length)return '';
    const last=stages.length-1, champion=stages[last].games[0].winner;
    const paths=[],nodes=[];
    const step=Math.min(9,13/Math.max(1,last-1));
    const lists=stages.map((stage,r)=>{
      const count=stage.games.length;
      const cards=stage.games.map((g,i)=>{
        const names=[g.home,g.away].map((p,k)=>p?.name||(g.bye?'Langsung lolos':'Pemenang '+stages[r-1]?.name+' '+(i*2+k+1)));
        const teams=[g.home,g.away];
        const agg=g.score?g.score.hs+'–'+g.score.as:'';
        const pens=g.score?.penHome!=null?'Penalti '+g.score.penHome+'–'+g.score.penAway:'';
        const status=g.bye?'Langsung lolos':g.winner?(r===last?'Juara · ':'Lolos · ')+g.winner.name:
          g.first?'Menunggu Leg 2':teams.every(Boolean)?'Menunggu Leg 1':'Menunggu pemenang';
        const label=g.label+': '+names.join(' vs ')+(agg?' · Agregat '+agg:'')+(pens?' · '+pens:'')+' · '+status;
        const legRows=g.bye?'': '<table class="cup-legs"><thead><tr><th>Tim</th><th>Leg 1</th><th>Leg 2</th><th>Agregat</th></tr></thead><tbody>'+
          teams.map((team,k)=>{
            const key=k?'as':'hs',other=k?'hs':'as';
            return '<tr class="'+(!team?'waiting':team===g.winner?'winner':'')+'"><th scope="row"><span>'+badge(team)+esc(names[k])+'</span></th>'+
              '<td>'+(g.first?.[key]??'–')+'</td><td>'+(g.second?.[other]??'–')+'</td><td>'+(g.score?.[key]??'–')+'</td></tr>';
          }).join('')+'</tbody></table>';
        const card='<div class="cup-game" data-game="'+g.id+'"><small>'+esc(g.label)+'</small>'+
          (g.bye?'<div class="winner">'+badge(g.winner)+esc(g.winner.name)+'</div>':legRows)+
          (teams.every(Boolean)?'<div class="cup-hosts">Tuan rumah · Leg 1: '+esc(names[0])+' · Leg 2: '+esc(names[1])+'</div>':'')+
          '<footer>'+(pens?'<b>'+esc(pens)+'</b> · ':'')+esc(status)+'</footer></div>';

        // Split the existing draw in half. Each sibling pair feeds its own parent.
        const final=r===last, right=i>=count/2, side=x=>right?100-x:x;
        const y=final?50:((i%(count/2))+.5)*200/count;
        const x=final?50:side(r?25+step*r:13);
        const style='left:'+x+'%;top:'+y+'%';
        if(!final){
          const from=r?x:side(25);
          const to=r===last-1?50:side(25+step*(r+1));
          const parentY=y+(i%2?-1:1)*100/count;
          const d=r===last-1?'M'+from+' 50H50':'M'+from+' '+y+'H'+to+'V'+parentY;
          paths.push('<path d="'+d+'" class="'+(g.winner?'advanced':'')+'"/>');
        }
        const pair=teams.map((p,k)=>'<span class="cup-team'+(p&&p===g.winner?' won':'')+'">'+badge(p)+
          '<span>'+esc(p?.name||(g.bye?'Bye':'TBD'))+'</span></span>').join(
            '<strong>'+(agg?'<small>'+(g.second?'Agg':'L1')+'</small>'+agg+(pens?'*':''):g.bye?'✓':'vs')+'</strong>');
        // Keep the two incoming teams distinct from the winner of this round.
        const dot='<span class="cup-dot"></span>';
        const entrants=()=>teams.map(p=>p
          ? '<span class="cup-entry'+(p===g.winner?' won':'')+'" title="'+esc(p.name)+'">'+badge(p)+'</span>'
          : dot).join('');
        const content=final?'<em>Final</em>'+pair:!r?pair:teams.some(Boolean)?entrants():dot;
        nodes.push('<button type="button" class="'+(final?'cup-final':r?'cup-joint':'cup-pair')+'" data-tie="'+g.id+'" style="'+style+'" title="'+esc(label)+'" aria-label="'+esc(label)+'">'+content+'</button>');
        return card;
      }).join('');
      return '<section hidden>'+cards+'</section>';
    }).join('');
    const rows=Math.max(1,stages[0].games.length/2);
    return '<div class="cup-rounds"><button type="button" data-round="all" aria-pressed="true">Semua</button>'+
      stages.map((s,i)=>'<button type="button" aria-pressed="false" data-round="'+i+'">'+s.name+'</button>').join('')+'</div>'+
      '<div class="cup-tree"><div class="cup-map'+(rows>8?' cup-dense':'')+'" data-rows="'+rows+'" style="--rows:'+rows+';--step:'+step+'" role="group" aria-label="Bagan knockout">'+
      '<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">'+paths.join('')+'</svg>'+
      '<div class="cup-crown"><b>Knockout</b><small>SEASON 2</small><span aria-hidden="true">🏆</span></div>'+
      nodes.join('')+'<div class="cup-caption">'+(champion?'<small>JUARA</small><b>'+esc(champion.name)+'</b>':'Ketuk laga untuk lihat kedua leg dan agregat')+'</div></div>'+
      lists+'<dialog class="cup-detail"><div></div><form method="dialog"><button>Tutup</button></form></dialog></div>';
  }
  function bind(root){
    const tabs=root.querySelector('.cup-rounds');
    if(!tabs)return;
    const tree=tabs.nextElementSibling;
    const map=tree.querySelector('.cup-map'),detail=tree.querySelector('dialog');
    map.onclick=e=>{
      const btn=e.target.closest('[data-tie]');
      if(!btn)return;
      const card=tree.querySelector('section [data-game="'+btn.dataset.tie+'"]');
      detail.firstElementChild.replaceChildren(card.cloneNode(true));
      detail.showModal();
    };
    detail.onclick=e=>{if(e.target===detail)detail.close();};
    tabs.onclick=e=>{
      const btn=e.target.closest('button[data-round]');
      if(!btn)return;
      const id=btn.dataset.round;
      for(const b of tabs.children)b.setAttribute('aria-pressed',String(b===btn));
      map.hidden=id!=='all';
      tree.querySelectorAll('section').forEach((section,i)=>section.hidden=i!==Number(id));
    };
  }
  function view(model){
    const seeds=model.updates.knockout;
    if(!seeds)return '<div class="cup-intro"><b>Menunggu undian</b><p>'+summary(model.CLUBS.length)+' bila diundi sekarang.</p><p>Peserta masih bisa bertambah sampai admin menerbitkan bagan.</p><div class="cup-entries">'+
      model.CLUBS.map(c=>'<span>'+esc(c.name)+'</span>').join('')+'</div></div>';
    return '<p class="cup-summary">'+summary(seeds.length)+' · Jika agregat seri, lanjut adu penalti'+'</p>'+bracket(rounds(seeds,model.MATCHES));
  }
  function admin(el,model,state,save,paint){
    const seeds=model.updates.knockout,clubs=model.CLUBS;
    if(!seeds){
      const preview=state.draw;
      el.innerHTML='<div class="admin-section-card"><h3 class="admin-section-title">Undian sistem gugur</h3><p>'+summary(clubs.length)+'</p>'+
        '<p>Semua klub lama dan tim yang diterima saat ini ikut undian. Periksa hasilnya sebelum diterbitkan.</p>'+
        '<button class="admin-ghost-btn" id="cupDraw">'+(preview?'Acak ulang':'Acak peserta')+'</button> '+
        (preview?'<button class="admin-primary-btn" id="cupPublish">Terbitkan bagan</button><p>Pratinjau · belum terlihat publik</p>'+bracket(rounds(preview,[])):'')+'</div>';
      bind(el);
      el.querySelector('#cupDraw').onclick=()=>{state.draw=draw(clubs);paint();};
      if(preview)el.querySelector('#cupPublish').onclick=()=>{
        if(confirm('Terbitkan bagan untuk '+preview.length+' tim? Daftar peserta dikunci setelah undian.'))save(data=>{data.knockout=preview;});
      };
      return [];
    }
    const stages=rounds(seeds,model.MATCHES);
    const ready=stages.flatMap(s=>s.games).filter(g=>g.home&&g.away&&!g.winner).map(g=>({
      ...g,leg:g.first?2:1,label:g.label+' · Leg '+(g.first?2:1),
      home:g.first?g.away:g.home,away:g.first?g.home:g.away
    }));
    el.innerHTML='<div class="admin-section-card"><h3 class="admin-section-title">'+summary(seeds.length)+'</h3>'+
      (ready.length?'<details><summary>Lihat bagan</summary>'+bracket(stages)+'</details>':bracket(stages))+
      (!model.MATCHES.some(m=>m.tie)?'<button class="admin-ghost-btn" id="cupReset">Buka kembali daftar peserta</button>':'')+'</div>';
    bind(el);
    const reset=el.querySelector('#cupReset');
    if(reset)reset.onclick=()=>{if(confirm('Tarik bagan dari publik dan buka kembali undian?'))save(data=>{delete data.knockout;state.draw=null;});};
    return ready;
  }
  // Match days by tie. Admin dates override them.
  const planned={'32-14':'2026-12-31','32-16':'2027-01-01',...Object.fromEntries(Array.from({length:8},(_,i)=>['16-'+(i+1),'2027-01-0'+(i+2)]))};
  return {planned,rounds,draw,validate,view,admin,summary,bind};
})();
