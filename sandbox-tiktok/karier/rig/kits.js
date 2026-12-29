import * as T from './three.module.js'
import {clubs} from '../../plan.js'
import {bevel} from './finish.js'

// Pitch order follows plan.mjs. Keep the city palette separate from the uniforms.
const ink='#211935',gold='#ffbf23',white='#fffdfa'
const designs=[
 ['tiger','#39334f','#e64378','#ff8516'],
 ['garuda','#1a2552','#bdd62c','#efb931'],
 ['eagle','#3068fa','#ffd442',white],
 ['bull','#91292c','#12a597',gold],
 ['royal','#fffdf9','#16a397','#ffbd15'],
 ['cimol','#ff8822','#7fd6fc',white],
 ['ojol','#27cd73','#9ca2aa',ink],
 ['bat','#7241a3','#df4178','#c9b3ff']
]
const cache=new Map()
const indexOf=color=>clubs.findIndex(c=>c[3]===color)
export const kitColor=color=>designs[indexOf(color)]?.[1]??color

// Project the print only onto the front face of the rounded shirt.
// Other faces sample a plain patch of fabric at the top left.
let shape
function jerseyShape(){
 if(shape)return shape
 shape=bevel().clone()
 const {uv,position}=shape.attributes
 for(let i=0;i<uv.count;i++)uv.setXY(i,.035,.96)
 const front=shape.groups[4]
 for(let i=front.start;i<front.start+front.count;i++){
  const j=shape.index.getX(i)
  uv.setXY(j,.5+position.getX(j),.5+position.getY(j))
 }
 return shape
}

function fabric(id,keeper){
 const [symbol,base,second,trim]=designs[id],color=keeper?second:base
 const cv=document.createElement('canvas')
 cv.width=cv.height=512
 const g=cv.getContext('2d')
 g.scale(5.12,5.12)
 g.lineJoin='round';g.lineCap='round'
 function draw(path,fill,stroke,width=1){
  const p=typeof path==='string'?new Path2D(path):path
  if(fill){g.fillStyle=fill;g.fill(p)}
  if(stroke){g.lineWidth=width;g.strokeStyle=stroke;g.stroke(p)}
 }
 const dot=(x,y,r,fill,stroke,width)=>{
  const p=new Path2D();p.arc(x,y,r,0,2*Math.PI);draw(p,fill,stroke,width)
 }
 const crown='M-11 -5 L-6 0 L0 -8 L6 0 L11 -5 L8 6 H-8 Z'
 const bat='M-15 -4 Q-11 -6 -4 -3 L-2 -5 L0 -2 L2 -5 L4 -3 Q11 -6 15 -4 Q11 -1 13 5 Q5 2 0 8 Q-5 2 -13 5 Q-11 -1 -15 -4'
 g.fillStyle=color;g.fillRect(0,0,100,100)
 if(!keeper)switch(symbol){
  case 'garuda':
   draw('M40 100 Q63 54 105 25 L105 41 L90 55 L89 51 L74 76 L73 70 L59 100Z',trim,ink,1.8)
   draw('M58 95 L74 69 M78 64 L90 48',null,'#fff0ac',1.2)
   break
  case 'bull':
   draw('M0 24 Q11 71 48 76 L50 97 Q3 89 0 38 M100 24 Q89 71 52 76 L50 97 Q97 89 100 38',trim,ink,2.8)
   break
  case 'eagle':
   draw('M52 76 Q67 36 101 17 L101 27 L89 34 L93 43 L81 45 L85 54 L73 56 L76 65Z',white,ink,3)
   draw('M49 32 V99',null,'#79cafa',1.6)
   break
  case 'royal':
   for(let y=63;y<=96;y+=6)draw('M0 '+y+'H100',null,y===63?trim:'#e6253b',3)
   g.save();g.translate(73,36);g.scale(1.03,1.03);draw(crown,trim,ink,2);g.restore()
   break
  case 'cimol':
   for(const [x,y,r] of [[84,42,7],[72,59,7.4],[58,76,7.8],[23,78,2],[37,85,2],[85,78,2.4],[91,70,2]])dot(x,y,r,'#fff5ce',r>5?ink:null,2.8)
   break
  case 'ojol':
   draw('M-4 87 L105 22 V40 L-4 104Z',ink)
   for(let i=0;i<9;i++){g.save();g.translate(9+i*10,84-i*6);g.rotate(-.53);draw('M-4 1 L0 -3 L4 1',null,white,1.8);g.restore()}
   break
  case 'tiger':
   for(const x of [55,65,75]){
    g.save();g.translate(x,27-(x-55)*.33)
    draw('M0 0 L6 -3 Q16 26 9 61 Q9 27 0 0',trim,ink,1.2);g.restore()
   }
   for(let y=25;y<83;y+=23)draw('M0 '+y+'l10 4 -10 4 M100 '+y+'l-10 4 10 4',trim)
   break
  case 'bat':
   dot(78,44,12,trim);dot(83,42,11,base)
   g.save();g.translate(75,53);g.scale(1.23,1.23);draw(bat,ink);dot(-2,1,.8,gold);dot(2,1,.8,gold);g.restore()
 }
 // Double V neck and stitched side seams.
 draw('M21 -3 L50 32 L79 -3Z',ink,trim,3.8)
 draw('M23 -4 L50 28 L77 -4',null,ink,2.5)
 draw('M32 0 L50 21 L68 0Z',symbol==='garuda'?'#ed303c':symbol==='royal'?gold:color,trim,1.6)
 draw('M4 9V89 M96 9V89',null,trim,1.5)
 // The same club crest stays on the keeper shirt.
 g.save();g.translate(25,48)
 const shield='M-14 -17H14V0 Q14 13 0 19 Q-14 13 -14 0Z'
 draw(shield,symbol==='garuda'?'#ef3342':base,ink,1.6)
 draw('M-13 -12H13',null,ink,1)
 switch(symbol){
  case 'garuda':
   draw('M0 10 L-4 2 L-13 -6 L-4 -3 L0 -7 L4 -3 L13 -6 L4 2Z',gold,ink,.9)
   dot(0,-2,3.5,white,ink,.8);draw('M1 -2L7 -1L1 0Z',gold,ink,.5);break
  case 'bull':
   draw('M-11 -8 Q-10 0 0 0 Q10 0 11 -8 L6 -4 H-6Z',white,ink,.9)
   draw('M-8 -4H8L5 8L0 11L-5 8Z','#642932',ink,1)
   dot(-3,0,1,white);dot(3,0,1,white);dot(0,6,3.5,'#ff8190',ink);break
  case 'eagle':
   draw('M-9 8 Q-9 -14 7 -4 L12 1 L5 0 L5 6Z',white,ink,1)
   dot(2,-3,1.3,ink);break
  case 'tiger':
   dot(-6,-5,3,trim,ink);dot(6,-5,3,trim,ink);dot(0,1,8,trim,ink)
   draw('M-4 -6L-2 -2L0 -6L2 -2L4 -6',null,ink,1.5)
   dot(-4,1,1,ink);dot(4,1,1,ink);dot(0,5,3,white);dot(0,4,1.4,ink);break
  case 'royal':draw(crown,gold,ink,1.2);break
  case 'bat':g.scale(.81,.81);draw(bat,ink,white,1);break
  case 'cimol':
   draw('M-11 10L10 -9',null,ink,1.2)
   for(let i=-1;i<2;i++)dot(i*5,-i*4,4,'#fff1ca',ink,.8)
   break
  case 'ojol':
   draw('M-10 5 Q-10 -8 0 -8 Q10 -8 10 5Z',white,ink,1.3)
   draw('M-7 4V-1H8V4Z',ink);draw('M-7 -4H7',null,'#1dc76b',1.7);break
 }
 g.restore()
 const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 return new T.MeshStandardMaterial({map,roughness:.8})
}

export function uniform(color,keeper=false){
 const id=indexOf(color)
 if(id<0)return
 const key=id*2+Number(keeper)
 if(!cache.has(key)){
  const [,base,second,cuff]=designs[id]
  cache.set(key,{shape:jerseyShape(),material:fabric(id,keeper),color:keeper?second:base,cuff,
   shorts:keeper?'#211b31':'#fffefa',number:keeper||id===4||id===6||id===5?ink:white})
 }
 return cache.get(key)
}
