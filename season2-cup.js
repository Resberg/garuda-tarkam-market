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
    const stages=[], scores=new Map(results.filter(m=>m.tie).map(m=>[m.tie,m]));
    while(pool.length>1){
      const stage={name:title(pool.length),games:[]},next=[];
      for(let i=0;i<pool.length;i+=2){
        const home=pool[i],away=pool[i+1],id=pool.length+'-'+(i/2+1);
        const bye=!stages.length&&byes>0&&(!home||!away);
        const score=scores.get(id);
        let winner=bye?home||away:null;
        if(score){
          if(!home||!away||home.id!==score.home||away.id!==score.away)
            throw Error('Batalkan hasil babak berikutnya terlebih dahulu di Riwayat.');
          const diff=score.hs-score.as||score.penHome-score.penAway;
          if(!diff)throw Error('Skor seri harus ditentukan lewat adu penalti.');
          winner=diff>0?home:away;
        }
        stage.games.push({id,home,away,bye,score,winner,label:stage.name+' · '+(i/2+1),round:stages.length+1});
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
    if(scores.length!==games.filter(g=>g.score).length)throw Error('Hasil ganda atau pertandingan di luar bagan.');
  }
  function summary(n){
    if(n<2)return 'Menunggu peserta';
    const bye=size(n)-n;
    return n+' tim · '+(n-1)+' pertandingan'+(bye?' · '+bye+' tim langsung ke '+title(size(n)/2).toLowerCase():'');
  }
  function bracket(stages){
    const winner=stages.at(-1).games[0].winner;
    return (winner?'<div class="cup-champion">🏆 Juara Season 2 · '+esc(winner.name)+'</div>':'')+
      '<div class="cup-rounds"><button type="button" data-round="all" aria-pressed="true">Semua</button>'+
      stages.map((s,i)=>'<button type="button" aria-pressed="false" data-round="'+i+'">'+s.name+'</button>').join('')+'</div>'+
      '<div class="cup-tree" tabindex="0" aria-label="Bagan turnamen, geser ke kanan untuk melihat babak berikutnya">'+stages.map((stage,r)=>
        '<section><h5>'+stage.name+'</h5><div>'+stage.games.map((g,i)=>{
          const line=(p,side)=>{
            const pen=side?'penAway':'penHome';
            const label=p?.name||(g.bye?'Langsung lolos':'Pemenang '+stages[r-1]?.name+' '+(i*2+side+1));
            const points=g.score?g.score[side?'as':'hs']+(g.score[pen]!=null?' ('+g.score[pen]+')':''):g.bye&&p?'✓':'';
            return '<div class="'+(!p?'waiting':g.winner===p?'winner':'')+'"><span>'+esc(label)+'</span><b>'+esc(points)+'</b></div>';
          };
          return '<div class="cup-node"><div class="cup-game"><small>'+esc(g.label)+'</small>'+line(g.home,0)+line(g.away,1)+'</div></div>';
        }).join('')+'</div></section>').join('')+'</div>';
  }
  function bind(root){
    const tabs=root.querySelector('.cup-rounds');
    if(!tabs)return;
    const tree=tabs.nextElementSibling;
    tabs.onclick=e=>{
      const btn=e.target.closest('button[data-round]');
      if(!btn)return;
      const id=btn.dataset.round;
      for(const b of tabs.children)b.setAttribute('aria-pressed',String(b===btn));
      tree.classList.toggle('single',id!=='all');
      Array.from(tree.children).forEach((section,i)=>section.hidden=id!=='all'&&i!==Number(id));
      tree.scrollLeft=0;
    };
  }
  function view(model){
    const seeds=model.updates.knockout;
    if(!seeds)return '<div class="cup-intro"><b>Menunggu undian</b><p>'+summary(model.CLUBS.length)+' bila diundi sekarang.</p><p>Peserta masih bisa bertambah sampai admin menerbitkan bagan.</p><div class="cup-entries">'+
      model.CLUBS.map(c=>'<span>'+esc(c.name)+'</span>').join('')+'</div></div>';
    return '<p>'+summary(seeds.length)+' · Angka dalam kurung menunjukkan skor penalti.</p>'+bracket(rounds(seeds,model.MATCHES));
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
    const ready=stages.flatMap(s=>s.games).filter(g=>g.home&&g.away&&!g.winner);
    el.innerHTML='<div class="admin-section-card"><h3 class="admin-section-title">'+summary(seeds.length)+'</h3>'+
      (ready.length?'<details><summary>Lihat bagan</summary>'+bracket(stages)+'</details>':bracket(stages))+
      (!model.MATCHES.some(m=>m.tie)?'<button class="admin-ghost-btn" id="cupReset">Buka kembali daftar peserta</button>':'')+'</div>';
    bind(el);
    const reset=el.querySelector('#cupReset');
    if(reset)reset.onclick=()=>{if(confirm('Tarik bagan dari publik dan buka kembali undian?'))save(data=>{delete data.knockout;state.draw=null;});};
    return ready;
  }
  return {rounds,draw,validate,view,admin,summary,bind};
})();
