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
 assert.deepEqual(project({source:'live',card},m),{...card,attributes:yan.stats})
 assert.equal(project({...snap,patch:{ovr:89}},m).ovr,89)
})
test('Free agents get public attributes without a squad and do not shadow a club card',async()=>{
 const {lookup,project}=await api
 const free={...yan,name:'Free'}
 const m=lookup({ALL_PLAYERS:[],FREE_AGENTS:[free]},'user.ex')
 assert.equal(project(snap,m).club,'Free Agent');assert.equal(m.squad,false)
 assert.equal(lookup({...model,FREE_AGENTS:[free]},'user.ex').player,yan)
})
