const test=require('node:test'),assert=require('node:assert/strict')
const api=import('../pemain/karier/league-profile.mjs')
const yan={name:'Yan Jr',tiktok:'user.ex',clubName:'Garuda Eleven FC',pos:'LW',number:11,ovr:87,stats:{pac:88,sho:80,pas:82,dri:93,def:32,phy:58}}
const model={ALL_PLAYERS:[yan],FREE_AGENTS:[]}
const snap={source:'visitor',card:{tiktok:'user.ex',name:'user.ex'}}
test('Base squad is visible even if login returned a visitor',async()=>{
 const {lookup,project}=await api
 const out=project(snap,lookup(model,' @USER.ex '))
 assert.deepEqual(out.attributes,yan.stats)
 assert.equal(out.ovr,87);assert.equal(out.role,'LW');assert.equal(out.name,'Yan Jr')
 assert.equal(out.wallet,undefined);assert.equal(out.plot,undefined)
 assert.equal(snap.card.name,'user.ex')
})
test('No match by display name, empty handle or historical alias. Reject ambiguous squad names',async()=>{
 const {lookup}=await api
 for(const h of ['Yan Jr','','old'])assert.equal(lookup({...model,members:new Map([['old',yan]])},h).player,undefined)
 assert.equal(lookup({...model,ALL_PLAYERS:[yan,{...yan,tiktok:'@USER.EX'}]},'user.ex').ambiguous,true)
})
test('Live data and explicit edits survive. League cannot grant private data',async()=>{
 const {lookup,project}=await api
 const m=lookup(model,'user.ex')
 const card={...snap.card,ovr:92,wallet:600,plot:42}
 const out=project({source:'live',card},m)
 assert.equal(out.wallet,600);assert.equal(out.plot,42)
 assert.equal(out.name,yan.name);assert.equal(out.ovr,yan.ovr);assert.deepEqual(out.attributes,yan.stats)
 assert.equal(card.ovr,92)
 assert.equal(project({...snap,patch:{ovr:89}},m).ovr,89)
})
test('Free agents get public attributes without a squad and do not shadow a club card',async()=>{
 const {lookup,project}=await api
 const free={...yan,name:'Free'}
 const m=lookup({ALL_PLAYERS:[],FREE_AGENTS:[free]},'user.ex')
 assert.equal(project(snap,m).club,'Free Agent');assert.equal(m.squad,false)
 assert.equal(lookup({...model,FREE_AGENTS:[free]},'user.ex').player,yan)
})
test('Semua order includes LIVE and Season 1, public rows never supply private fields',async()=>{
 const {directory,lookup,project}=await api
 const live={name:'Kiper',role:'GK',number:1,tiktok:'keeper',club:'City',ovr:85,wallet:990,plot:87}
 const free={...yan,tiktok:'keeper'}
 const input={...model,cards:[live,{...live,tiktok:'user.ex'}],FREE_AGENTS:[free]}
 input.directory=directory(input,[{...yan,tiktok:'legacy'}])
 assert.equal(lookup(input,'@user.ex').kind,'Season 2')
 const match=lookup(input,'KEEPER')
 assert.equal(match.kind,'LIVE')
 const card=project({source:'visitor',card:{tiktok:'keeper'}},match)
 assert.equal(card.name,'Kiper');assert.equal(card.role,'GK');assert.equal(card.club,'City')
 assert.equal(card.wallet,undefined);assert.equal(card.plot,undefined)
 assert.equal(lookup(input,'legacy').kind,'Season 1')
 assert.equal(lookup(input,'other').player,undefined)
})
test('Duplicate LIVE names cannot resolve a player; admin overrides stay scoped to the account',async()=>{
 const {lookup,project}=await api
 assert.equal(lookup({...model,ALL_PLAYERS:[],cards:[yan,yan]},yan.tiktok).ambiguous,true)
 const s={...snap,source:'live',card:{...snap.card,wallet:33,plot:11},patch:{ovr:98}}
 const projected=project(s,lookup(model,yan.tiktok))
 assert.equal(projected.ovr,98);assert.equal(projected.wallet,33);assert.equal(projected.plot,11)
})

test('League totals use both seasons and only the correct side, excluding own goals',async()=>{
 const {leagueStats}=await api
 const player={...yan,clubId:'gar'}
 const archive={ALL_PLAYERS:[player],MATCHES:[{home:'gar',away:'other',goals:{home:[{player:'YAN JR'},{player:'A',assist:'Yan Jr'}],away:[{player:'Yan Jr'}]},motm:{club:'gar',player:'Yan Jr'}}]}
 const current={archive,ALL_PLAYERS:[player],MATCHES:[{home:'other',away:'gar',goals:{away:[{player:'Yan Jr',og:true},{player:' Yan Jr '}]}}]}
 const result=leagueStats(current,'@USER.EX')
 assert.deepEqual(result.total,{goals:2,assists:1,motm:1})
 assert.equal(result.events.get(current.MATCHES[0]).goals,1)
 assert.equal(leagueStats(current,'unrelated').rows.length,0)
 assert.equal(leagueStats({...current,archive:null},'user.ex').missing,true)
 for(const duplicate of [{...player,tiktok:'different'},{...player,name:'Other'}])
  assert.equal(leagueStats({...current,ALL_PLAYERS:[player,duplicate]},'user.ex').rows.length,1)
})
