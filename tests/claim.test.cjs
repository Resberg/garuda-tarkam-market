const assert=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),vm=require('node:vm');
const read=f=>fs.readFileSync(require.resolve('../'+f),'utf8');
const base=JSON.parse(read('season2-base.json'));
const stub=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':stub,apply:()=>stub,set:()=>true});
const env={document:stub,localStorage:stub,sessionStorage:stub,structuredClone,console,setTimeout(){},fetch:()=>Promise.reject()};
env.window=env;env.addEventListener=()=>{};
vm.createContext(env);
vm.runInContext(['data.js','league-changes.js','admin.js','season2-league.js'].map(read).join('\n')+
  "\nglobalThis.league=createSeasonLeague({slots:seasonSlots,pitch:seasonPitch,normalize:h=>String(h||'').trim().toLowerCase().replace(/^@/,'')})",env);
const empty={playerEdits:{},transfers:[],addedPlayers:[],addedMatches:[],clubCashOverrides:{},clubLineupOverrides:{},playerDiscipline:{},customRumors:{}};
const build=c=>env.league.build(base,[],[],{...empty,...c});
const target=base.clubs[0].players.find(p=>!p.tiktok),spare=base.freeAgents.find(p=>p.tiktok),busy=base.clubs[1].players.find(p=>p.tiktok)||base.clubs[2].players.find(p=>p.tiktok);
test('An approved claim links the squad player and drops the claimant\'s spare Free Agent card',()=>{
  assert.equal(build({}).FREE_AGENTS.some(p=>p.id===spare.id),true);
  const m=build({playerEdits:{[target.id]:{tiktok:spare.tiktok,claimed:true}}});
  assert.equal(m.members.get(spare.tiktok.toLowerCase()).id,target.id);
  assert.equal(m.FREE_AGENTS.some(p=>p.id===spare.id),false);
  assert.equal(m.MARKET_PLAYERS.filter(p=>p.tiktok?.toLowerCase()===spare.tiktok.toLowerCase()).length,1);
});
test('An account already in a squad blocks a claim; an untouched Free Agent card does not',()=>{
  const m=build({});
  assert.equal(env.league.claimOwner(m,busy.tiktok.toLowerCase()).id,busy.id);
  assert.equal(env.league.claimOwner(m,spare.tiktok.toLowerCase()),null);
  const moved=build({transfers:[{playerId:spare.id,from:'free-agent',to:base.clubs[0].id,fee:0}]});
  assert.equal(env.league.claimOwner(moved,spare.tiktok.toLowerCase()).id,spare.id);
});
