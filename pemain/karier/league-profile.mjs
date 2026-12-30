// Public league projection only. Never derive a LIVE account or private fields from a username.
export const handle=h=>String(h||'').trim().replace(/^@+/,'').toLowerCase()
export function lookup(model,username){
 const key=handle(username)
 if(!key||!model)return {}
 const squad=model.ALL_PLAYERS.filter(p=>handle(p.tiktok)===key)
 const rows=squad.length?squad:model.FREE_AGENTS.filter(p=>handle(p.tiktok)===key)
 return rows.length===1?{player:rows[0],squad:!!squad.length}:{ambiguous:rows.length>1}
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
 if(snapshot.source==='live')return {...card,...extra}
 const club=match.squad?p.clubName:'Free Agent'
 return {...card,...extra,name:p.name,role:p.pos,number:p.number,ovr:Number(p.ovr),club,
  tier:match.squad?'Season 2':'Free Agent',...snapshot.patch,tiktok:card.tiktok}
}
