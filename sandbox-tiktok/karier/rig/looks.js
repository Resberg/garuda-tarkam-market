import {bevel} from './finish.js'
import {oldLooks} from './old-looks.js'

// Use the public display name so portraits, the queue and league replays agree.
export function stylePlayer({head,eyes,root,body,skin,hair,box,ball,group,paint}){
 const features=group(head),trim=group(body),skinParts=[],brows=[],boots=[]
 root.traverse(o=>{
  if(!o.isMesh)return
  const color=o.material.color.getHex()
  if(color===skin)skinParts.push(o)
  if(color===hair)brows.push(o)
  if(color===0xffbf13)boots.push(o)
 })
 const irises=eyes.map(o=>o.children[0])
 let previous,fresh=false
 // Returns true for a newcomer, who draws from the wider set of designs.
 const style=name=>{
  if(previous===name)return fresh
  previous=name
  const look=playerPalette(name)
  const {next,pick,tones,inks,dyes,accents,tone,ink,top,accent}=look
  fresh=look.fresh
  for(const o of skinParts)o.material=paint(tone)
  for(const o of brows)o.material=paint(ink)
  for(const o of boots)o.material=paint(accent)
  const width=.92+next(7)*.025
  head.scale.set(width,1.04-next(6)*.018,1)
  const gap=.163+next(5)*.012,tilt=(next(7)-3)*.065
  eyes.forEach((o,i)=>{o.position.x=(i?1:-1)*gap})
  const thick=fresh?pick([.028,.039,.054,.07]):.039,eyeWidth=fresh?pick([1,1,.84,1.2,1.38]):1,iris=fresh?pick([0x25162a,0x25162a,0x4a2c17,0x24588c,0x2f6b45]):0x25162a
  brows.forEach(o=>{o.userData.tilt=o.rotation.z=Math.sign(o.position.x)*tilt;o.scale.y=thick})
  eyes.forEach((o,i)=>{o.scale.x=eyeWidth;irises[i].material=paint(iris)})
  features.clear()
  const block=(color,x,y,z,w,h,d,r=0)=>{
   const o=box(features,color,x,y,z,w,h,d,bevel(.22))
   o.rotation.z=r
   return o
  }
  const tuft=(x,y,z,w,h,d)=>ball(features,top,x,y,z,w,h,d)
  const cut=next(fresh?24:10)
  // Bald heads and the big hairdos bring their own base.
  if(cut!==10){
   block(ink,0,.36,-.04,.95,cut===0?.14:.24,.845)
   block(ink,0,.14,-.347,.93,.52,.17)
  }
  if(cut!==10)for(const s of [-1,1])block(ink,s*.413,.246,-.056,.12,cut===0?.2:.31,.77)
  switch(cut){
   case 0: break // cropped
   case 1: // swept fringe
    for(let i=-2;i<=2;i++)block(top,i*.17,.4+.05*Math.cos(i),.24,.27,.32,.44,-.54)
    break
   case 2: // curls
    for(let i=-2;i<=2;i++)for(const z of [-.19,.21])tuft(i*.175,.435+.095*Math.cos(i),z,.205,.19,.255)
    break
   case 3: // high fade
    block(top,0,.514,0,.87,.28,.79)
    break
   case 4: // mohawk
    for(let i=-2;i<=2;i++)block(top,0,.5+.08*Math.cos(i),i*.17,.275,.29,.22)
    break
   case 5: // top knot
    tuft(0,.43,-.04,.46,.15,.43)
    block(accent,0,.56,-.18,.26,.08,.25)
    tuft(0,.68,-.21,.202,.16,.2)
    break
   case 6: // centre part
    for(const s of [-1,1])block(top,s*.25,.39,.15,.49,.27,.6,-s*.33)
    break
   case 7: // spikes
    for(let i=-2;i<=2;i++)block(top,i*.18,.495+.063*Math.cos(i),.035,.2,.34,.64,-.38+i*.15)
    break
   case 8: // ponytail
    tuft(0,.43,-.1,.49,.16,.38)
    block(accent,0,.34,-.49,.23,.21,.18)
    block(top,0,.02,-.59,.33,.69,.27).rotation.x=.28
    for(const s of [-1,1])block(top,s*.438,.05,.18,.09,.6,.22)
    break
   case 9: // waves
    for(const s of [-1,1])tuft(s*.23,.456,.04,.31,.186,.42)
    block(top,-.14,.326,.392,.54,.138,.103,.22)
    break
   case 10: break // bald
   case 11: // afro
    tuft(0,.54,-.06,.55,.32,.48)
    for(const s of [-1,1])tuft(s*.44,.3,-.1,.2,.32,.38)
    break
   case 12: // cornrows
    for(let i=-2;i<=2;i++)block(top,i*.18,.49,-.03,.1,.11,.86)
    break
   case 13: // undercut, swept to one side
    block(top,-.07,.52,.06,.84,.24,.76,.17)
    block(top,-.4,.4,.2,.22,.3,.5,.4)
    break
   case 14: // two buns
    for(const s of [-1,1]){tuft(s*.33,.62,-.05,.19,.18,.19);block(accent,s*.31,.5,-.05,.2,.06,.2)}
    break
   case 15: // two braids
    for(const s of [-1,1]){
     for(let i=0;i<3;i++)tuft(s*(.56+i*.03),.08-i*.19,-.08,.12,.12,.12)
     block(accent,s*.63,-.42,-.08,.13,.07,.13)
    }
    break
   case 16: // mullet
    block(top,0,.47,.05,.86,.2,.72)
    block(top,0,-.16,-.43,.84,.62,.2)
    break
   case 17: // bowl
    block(top,0,.42,-.01,1.02,.32,.92)
    block(top,0,.27,.41,.94,.16,.1)
    break
   case 18: // dreadlocks
    for(let i=-2;i<=2;i++)block(top,i*.19,.02,-.47,.13,.82,.13)
    for(const s of [-1,1])for(const z of [-.24,-.02])block(top,s*.49,.02,z,.11,.66,.13)
    tuft(0,.47,-.05,.45,.14,.4)
    break
   case 19: // tall fan
    for(let i=-3;i<=3;i++)block(top,0,.6+.08*Math.cos(i*.6),i*.12,.15,.4,.13)
    break
   case 20: // peci
    block(0x15151f,0,.47,-.02,.97,.27,.87)
    break
   case 21: // cap
    block(accent,0,.47,-.03,.99,.26,.89)
    block(accent,0,.37,.53,.74,.055,.32)
    block(0x152236,0,.49,.42,.2,.13,.03)
    break
   case 22: // beanie
    block(accent,0,.5,-.02,.99,.28,.89)
    block(0xfff7e6,0,.36,-.02,1.03,.12,.93)
    ball(features,0xfff7e6,0,.7,-.02,.13,.12,.13)
    break
   case 23: // bucket hat
    block(accent,0,.5,-.02,.93,.25,.85)
    block(accent,0,.37,-.01,1.24,.065,1.13)
  }
  const accessory=next(fresh?15:6)
  if(accessory===0||cut===9){
   block(accent,0,.266,0,1.014,.1,.852)
   block(0x152236,0,.267,.431,.123,.06,.014)
  }else if(accessory===1){
   for(const s of [-1,1]){
    for(const k of [-1,1]){
     block(ink,s*gap,.005+k*.102,.431,.292,.029,.036)
     block(ink,s*gap+k*.135,.005,.431,.027,.21,.036)
    }
   }
   block(ink,0,.02,.43,.12,.03,.03)
  }else if(accessory===2){
   for(const s of [-1,1])block(0xffffff,s*.29,-.116,.404,.13,.041,.018,s*.17)
  }else if(accessory===6){ // sunglasses
   for(const s of [-1,1])block(0x12121c,s*gap,.012,.436,.29,.17,.034)
   block(0x12121c,0,.045,.436,.14,.035,.03)
  }else if(accessory===7){ // coloured frames
   for(const s of [-1,1]){
    for(const k of [-1,1]){block(accent,s*gap,.005+k*.098,.432,.28,.036,.036);block(accent,s*gap+k*.13,.005,.432,.036,.2,.036)}
   }
   block(accent,0,.02,.432,.11,.036,.03)
  }else if(accessory===8)block(0xfff1d8,0,-.05,.462,.23,.062,.02) // nose strip
  else if(accessory===9){ // red and white cheeks
   for(const s of [-1,1]){block(0xe5202e,s*.3,-.095,.404,.15,.04,.018);block(0xffffff,s*.3,-.133,.404,.15,.04,.018)}
  }else if(accessory===10){ // freckles
   for(const s of [-1,1])for(const [x,y] of [[.21,-.09],[.27,-.12],[.32,-.08]])ball(features,0x7a3f28,s*x,y,.402,.014,.014,.006)
  }else if(accessory===11){ // earrings
   for(const s of [-1,1])ball(features,0xffd23f,s*.5,-.155,.02,.038,.038,.038)
  }else if(accessory===12)ball(features,0x3a1d18,(next(2)?1:-1)*.2,-.2,.402,.02,.02,.008) // beauty spot
  else if(accessory===13)block(accent,.27,-.115,.404,.17,.05,.018,.5) // single stripe
  if(fresh){
   const beard=next(8)
   if(beard===1||beard===3)for(const s of [-1,1])block(ink,s*.085,-.145,.424,.17,.05,.045,-s*.22)
   if(beard===2||beard===3)block(ink,0,-.345,.392,.24,.12,.08)
   if(beard===3)for(const s of [-1,1])block(ink,s*.42,-.2,.2,.09,.36,.36)
  }
  if(next(5)===0){
   block(ink,0,-.363,.354,.64,.1,.133)
   for(const s of [-1,1])block(ink,s*.355,-.262,.365,.134,.23,.092,-s*.35)
  }
  trim.clear()
  const pattern=next(fresh?10:5)
  const ribbon=accent===0xffffff?0x142544:accent // the shirt number is white
  if(pattern===5)box(trim,0x142544,0,.36,.236,.76,.2,.01)
  if(pattern===6)box(trim,ribbon,0,.35,.237,.13,.84,.01).rotation.z=.72
  if(pattern===7)box(trim,ribbon,-.2,.32,.236,.37,.72,.01)
  for(const s of [-1,1]){
   if(pattern===8)box(trim,accent,s*.31,.32,.236,.14,.72,.01)
   if(pattern===9)for(const k of [0,1])box(trim,0x142544,s*.19,.6-k*.3+(s>0?-.15:0),.236,.37,.15,.01)
   if(pattern===1)box(trim,0x142544,s*.25,.32,.235,.064,.66,.012)
   if(pattern===2)box(trim,0xffffff,s*.16,.548,.237,.337,.043,.012).rotation.z=s*.43
   if(pattern===3)box(trim,0x142544,0,.345+s*.137,.236,.75,.061,.011)
   if(pattern===4)box(trim,0xffdb75,s*.245,.212,.239,.046,.42,.012).rotation.z=s*.24
  }
  return fresh
 }
 style.brows=brows
 return style
}

export function playerPalette(name){
  let seed=2166136261
  for(const c of name.normalize('NFKC').toLowerCase())seed=Math.imul(seed^c.codePointAt(0),16777619)
  // Everyone who came before keeps the exact same draws, so their design never changes.
  const fresh=!oldLooks.has(seed>>>0)
  function next(n){
   seed=(Math.imul(seed,1664525)+1013904223)>>>0
   return Math.floor(seed/4294967296*n)
  }
  const pick=a=>a[next(a.length)]
  const tones=[0xffcd99,0xe9a06d,0xcf8553,0xb66c45,0x8f5037,0x673d31],inks=[0x191727,0x251b23,0x3a2321,0x643229,0x171f34,0x28202a,0x1e1821]
  const dyes=[0xf2b449,0xc74633,0x378dc3,0xdedbe1,0x8362bb],accents=[0xffffff,0xffcf31,0x27ded7,0xfa5349,0x26283a,0x9be134]
  if(fresh){
   tones.push(0xf7b98a,0xdc9360,0xa35f3e,0x7a4632);inks.push(0x4a2a1c,0x8a5a2e)
   dyes.push(0xff7ab8,0x2fbf8f,0xff8a2b,0x5ee0ff,0xb9f03c);accents.push(0xff5fb0,0x3f7bff,0xff8a2b,0x9a6bff,0x1fbf75)
  }
  const tone=pick(tones)
  const ink=pick(inks)
  const top=next(fresh?2:3)?ink:pick(dyes)
  const accent=pick(accents)
  return {next,pick,tones,inks,dyes,accents,tone,ink,top,accent,fresh}
}
