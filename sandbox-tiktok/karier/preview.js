import {stage} from './stage.js'
import {homes} from '../plan.js'
const $=id=>document.getElementById(id)
const draw=stage($('model')),stream=new BroadcastChannel(location.hash.slice(1))
let player,mode='auto'
function update(){
 if(!player)return
 const s=player
 $('action').textContent=s.action
 $('name').textContent=s.name
 $('team').textContent='#'+s.number+' · '+s.club
 $('rating').textContent=s.ovr+' OVR'
 $('status').textContent='Stamina '+s.energy+'/100 · '+s.cups+' trofi'
 $('address').textContent='Rumah '+(homes[s.plot]?.[2]||'contoh')+' · Lv. '+s.level
 draw(s,mode==='auto'?s.pose:mode)
}
stream.onmessage=e=>{player=e.data;update()}
stream.postMessage('ready')
document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{mode=b.dataset.mode;update()})
