// Public league projection only. Never derive a LIVE account or private fields from a username.
export const handle=h=>String(h||'').trim().replace(/^@+/,'').toLowerCase()
// Match the public directory's Semua order. Only the current handle is indexed.
export function directory(model,archive=[]){
 const live=(model.cards||[]).map(p=>{
  const key=handle(p.tiktok)
  return {...p,tiktok:model.aliases?.get(key)||key,pos:p.role,clubName:model.members?.get(key)?.clubName||p.club}
 })
 const index=new Map()
 for(const [kind,list] of [['Season 2',model.ALL_PLAYERS],['LIVE',live],['Free Agent',model.FREE_AGENTS],['Season 1',archive]]){
  for(const player of list){
   const key=handle(player.tiktok)
   if(!key)continue
   const prior=index.get(key)
   if(!prior)index.set(key,{player,kind,squad:kind==='Season 2'})
   else if(prior.kind===kind)index.set(key,{ambiguous:true,kind})
   else if(kind==='Free Agent'&&prior.kind==='LIVE'&&prior.player&&!prior.player.stats&&player.stats)
    prior.player={...prior.player,stats:player.stats}
  }
 }
 return index
}
export async function loadArchive(){
 const r=await fetch('/admin-updates.json',{cache:'no-store',signal:AbortSignal.timeout(8000)})
 if(!r.ok)throw Error('Arsip liga')
 const BASE_SNAPSHOT={clubs:CLUBS.map(c=>({...c,starters:undefined,subs:undefined})),freeAgents:FREE_AGENTS,transfers:TRANSFERS,matches:MATCHES,clubCash:CLUB_CASH}
 const copy={BASE_SNAPSHOT,FORMATIONS,CLUBS:[],FREE_AGENTS:[],TRANSFERS:[],MATCHES:[],CLUB_CASH:{},ALL_PLAYERS:[],MARKET_PLAYERS:[]}
 applyLeagueChanges(await r.json(),copy,copy)
 return copy.ALL_PLAYERS
}
export function lookup(model,username){
 const key=handle(username)
 if(!key||!model)return {}
 return (model.directory||directory(model)).get(key)||{}
}
export function project(snapshot,match){
 const card=snapshot.card,p=match.player
 if(!p)return card
 const attributes={...card.attributes}
 for(const k of ['pac','sho','pas','dri','def','phy']){
  const n=p.stats?.[k]
  if(typeof n==='number'&&Number.isFinite(n))attributes[k]=n
 }
 const extra=Object.keys(attributes).length?{attributes}:{}
 if(snapshot.source==='live'&&!match.squad)return {...card,...extra}
 const club=match.kind==='Free Agent'?'Free Agent':p.clubName||''
 return {...card,...extra,name:p.name,role:p.pos,number:p.number,ovr:Number(p.ovr),club,
  tier:snapshot.source==='live'?card.tier:match.kind==='LIVE'?p.tier||'LIVE':match.kind,...snapshot.patch,tiktok:card.tiktok}
}
