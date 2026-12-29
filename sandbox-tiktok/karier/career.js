import {clubs} from '../plan.js'
export const teams=clubs.map(c=>c[0])
export const ranks=['Akademi','Profesional','Tim Kota','Timnas','Superstar','Legenda','Hall of Fame']
export const attrs=['PAC','SHO','PAS','DRI','DEF','PHY','STA']
export const drills=[['Jogging',15,0],['Tembakan',20,1],['Operan',20,2],['Dribel',20,3],['Bertahan',20,4],['Gym',30,5],['Lari interval',20,6],['Tidur',60],['Fisioterapi',45],['Makan',0]]
export const gear=[['Surya','Kontrol bola',0,'#ffbe27',3],['Badai Laut','Umpan silang',450,'#50cfff',2],['Bara Senja','Akselerasi',650,'#fa492e',0],['Golden Phantom','Tendangan voli',1250,'#faf2b1',1]]
const cap=n=>Math.max(1,Math.min(120,n))
const day=t=>Math.floor((t+7*3600000)/86400000)
export function weights(role){
 if(role==='GK')return [1,0,2,1,6,4,2]
 if(/^(BACK|CB|LB|RB|LWB|RWB|Bek)/i.test(role))return [3,1,2,1,5,3,1]
 if(/M|gelandang/i.test(role))return [2,2,4,3,2,1,2]
 return [3,5,1,3,1,2,1]
}
export function rating(s){
 return cap(Math.round(weights(s.role).reduce((sum,w,i)=>sum+w*s.attr[i],0)/16))
}
export function create(snapshot,now=Date.now()){
 const p=snapshot?.card||{name:'Arga',role:'ST',number:10,ovr:82,club:teams[1],tier:'Tim Kota'}
 const club=p.team||p.club||'Tanpa klub',base=cap(Number(p.ovr)||50)
 const role=p.role||'ST',w=weights(role)
 const attr=w.map(v=>cap(base+(v-3)*3))
 const s={name:String(p.name),club,number:p.number,role,attr}
 for(let i=0;i<160&&rating(s)!==base;i++){
  const delta=base-rating(s),j=w.findIndex((v,k)=>v&&attr[k]+Math.sign(delta)===cap(attr[k]+Math.sign(delta)))
  if(j===-1)break
  attr[j]+=Math.sign(delta)
 }
 const start=Math.max(0,ranks.indexOf(p.tier))
 return {...s,plot:snapshot?snapshot.plot:87,start,xp:0,energy:87,injured:false,money:p.wallet??2450,level:p.level??1,decor:0,
  boot:gear[0][3],owned:[0],salary:p.salary??150,left:6,offer:null,stage:0,job:null,clock:now,
  stats:{games:0,goals:0,assists:0,wins:0,motm:0,saves:0,tackles:0},
  rival:0,round:1,day:day(now),trained:0,played:0,claimed:[],trophies:[],bid:null,
  book:[[snapshot?'Saldo awal Sandbox':'Saldo latihan',p.wallet??2450]],events:['Karier dimulai · '+club],mail:['Pak Bima · Selamat datang di Nusa Bintang. Selesaikan latihan pertamamu.','Mbak Rani · Cek gaji dan transaksi simulasi di Bank NB.'],news:['Pemusatan latihan dibuka di '+club]}
}
export const rank=s=>Math.min(6,s.start+Math.floor(s.xp/300))
export const missions=s=>[['Selesaikan latihan',s.trained>0,75],['Mainkan satu laga',s.played>0,100],['Latihan tiga kali',s.trained>=3,150]]
export const rival=s=>teams.filter(n=>n!==s.club)[(s.round-1)%teams.filter(n=>n!==s.club).length]
export const move=(s,title,n)=>{s.money+=n;s.book.unshift([title,n])}
const note=(s,text)=>{s.events.unshift(text);s.news.unshift(text);return text}
function xp(s,n){
 const old=rank(s);s.xp+=n
 if(rank(s)>old){s.mail.unshift('Pelatih · Kamu naik ke '+ranks[rank(s)]);note(s,'Promosi ke '+ranks[rank(s)])}
}
export function tick(s,now){
 s.clock=Math.max(s.clock,now)
 const newDay=day(s.clock)!==s.day
 if(newDay){s.day=day(s.clock);s.claimed=[];s.played=0;s.trained=0}
 if(s.bid&&s.clock>=s.bid.end){
  const {index,amount}=s.bid;s.bid=null
  s.owned.push(index);s.mail.unshift('Mbak Rani · Lelang dimenangkan seharga '+amount+' NB.')
  note(s,'Sepatu baru · '+gear[index][0])
 }
 if(!s.job||s.job.end>s.clock)return
 const [title,,i]=drills[s.job.index],today=day(s.job.end)===s.day;s.job=null
 if(i!=null){s.attr[i]=cap(s.attr[i]+1);if(today)s.trained++;xp(s,50)}
 else{s.energy=Math.min(100,s.energy+60+4*s.level);s.injured=false}
 return note(s,title+' selesai')
}
export function act(s,a,i=0,rng=Math.random){
 const free=!s.job
 if(a==='skip'){
  const end=Math.min(s.job?.end??Infinity,s.bid?.end??Infinity)
  if(!isFinite(end))return 'Tidak ada timer aktif.'
  tick(s,end);return 'Waktu simulasi dimajukan.'
 }
 if(a==='day'){
  tick(s,s.clock+86400000);s.energy=Math.min(100,s.energy+35+s.level*3)
  return 'Hari baru · misi harian diperbarui.'
 }
 if(a==='train'){
  if(!free)return 'Selesaikan aktivitas yang sedang berjalan.'
  const [title,min,k]=drills[i]
  if(i===9){
   if(s.money<40||s.energy===100)return 'Saldo kurang atau stamina sudah penuh.'
   move(s,'Makan di warung',-40);s.energy=Math.min(100,s.energy+25);return 'Stamina pulih.'
  }
  if(k!=null){
   if(s.injured)return 'Pulihkan cedera lebih dulu.'
   if(s.trained>=3)return 'Batas tiga latihan hari ini tercapai.'
   if(s.energy<15)return 'Stamina kurang. Istirahat atau makan dulu.'
   if(s.attr[k]>=120)return 'Atribut sudah maksimal.'
   s.energy-=15
  }
  s.job={index:i,end:s.clock+min*60000};return title+' dimulai.'
 }
 if(a==='claim'){
  const [title,ok,n]=missions(s)[i]
  if(!ok||s.claimed.includes(i))return 'Hadiah belum tersedia.'
  s.claimed.push(i);move(s,title,n);xp(s,20);return 'Hadiah masuk ke Bank NB.'
 }
 if(a==='upgrade'||a==='decor'){
  const price=a==='upgrade'?s.level*300:200
  if(a==='upgrade'&&s.level>=10)return 'Rumah sudah maksimal.'
  if(s.money<price)return 'Saldo NB tidak cukup.'
  if(a==='upgrade')s.level++
  else s.decor=(s.decor+1)%3
  move(s,a==='upgrade'?'Renovasi rumah':'Interior',-price)
  return note(s,a==='upgrade'?'Rumah naik ke level '+s.level:'Interior baru dipasang')
 }
 if(a==='bid'){
  if(s.owned.includes(i)||s.bid)return 'Hanya satu lelang aktif.'
  const amount=gear[i][2]
  if(s.money<amount)return 'Saldo NB tidak cukup.'
  move(s,'Bid '+gear[i][0],-amount);s.bid={index:i,amount,end:s.clock+60000}
  return 'Bid simulasi masuk. Sepatu diterima setelah satu menit.'
 }
 if(a==='cancel'&&s.bid){move(s,'Pengembalian bid',s.bid.amount);s.bid=null;return 'Bid dibatalkan.'}
 if(a==='equip'&&s.owned.includes(i)){s.boot=gear[i][3];return gear[i][0]+' dipakai.'}
 if(a==='play'){
  if(!s.left)return 'Kontrak habis. Perpanjang kontrak di Klub atau pindah melalui Transfer.'
  if(!free||s.injured||s.energy<25)return 'Selesaikan aktivitas dan pulihkan stamina atau cedera.'
  const opponent=rival(s),g=gear.find(b=>b[3]===s.boot),stat=g[4]
  const power=(rating(s)+s.attr[stat]*.1+gear.indexOf(g)+rank(s))*(.55+.45*s.energy/100)
  const us=Math.floor(rng()*3+power/65),them=Math.floor(rng()*3.6),won=us>them
  const goals=s.role==='GK'?0:Math.min(us,Math.floor(rng()*(1+power/50)))
  const assists=Math.min(us-goals,Math.floor(rng()*2))
  s.energy=Math.max(0,s.energy-Math.ceil(38-s.attr[6]*.18));s.played++
  const st=s.stats;st.games++;st.goals+=goals;st.assists+=assists;st.wins+=Number(won);st.motm+=Number(won&&goals+assists>=2)
  if(s.role==='GK')st.saves+=Math.floor(rng()*6);else st.tackles+=Math.floor(rng()*4)
  s.rival+=Math.floor(rng()*2)
  const score=s.club+' '+us+'–'+them+' '+opponent
  s.round++;s.injured=s.energy<26&&rng()<.35
  if(s.injured)s.mail.unshift('Tim medis · Cedera ringan. Pilih fisioterapi atau tidur.')
  move(s,'Gaji laga '+st.games,s.salary);xp(s,won?110:60)
  if(won&&st.wins%3===0){s.trophies.unshift('Piala Nusa #'+st.wins/3);note(s,'Juara Piala Nusa');move(s,'Bonus trofi',350)}
  if(st.games%5===0&&st.motm){s.trophies.unshift('Pemain terbaik · '+st.games+' laga')}
  s.left=Math.max(0,s.left-1)
  if(!s.left&&s.salary){s.salary=0;s.mail.unshift('Manajer · Kontrak habis. Perpanjang atau pindah klub.')}
  if(!s.offer){s.offer={club:opponent,salary:200+10*rank(s),status:'Baru'};s.mail.unshift('Agen · Tawaran baru dari '+opponent)}
  return note(s,score+' · '+goals+' gol, '+assists+' assist'+(s.injured?' · Cedera':''))
 }
 if(a==='renew'&&!s.left){s.left=6;s.salary=150+rank(s)*10;return note(s,'Kontrak diperpanjang di '+s.club)}
 if(s.offer){
  const o=s.offer
  if(a==='negotiate'&&o.status==='Baru'){o.salary+=30;o.status='Negosiasi';return 'Klub menyetujui tambahan 30 NB per laga.'}
  if(a==='accept'){o.status='Menunggu admin';return 'Masuk antrean simulasi admin.'}
  if(a==='reject'){s.offer=null;return note(s,'Tawaran '+o.club+' ditolak')}
  if(a==='approve'&&o.status==='Menunggu admin'){
   s.club=o.club;s.salary=o.salary;s.left=6;s.offer=null
   return note(s,'Transfer disetujui · '+s.club)
  }
 }
 return 'Aksi tidak tersedia.'
}
