// Unit denah adalah stud. Utara = -Z. Satu sumber untuk denah dan miniatur.
export const clubs=[
 ['Macan Kandang',-1130,-1130,'#f48132'],['Garuda Eleven FC',380,-1130,'#fbc131'],
 ['Elang Gang Sempit',1130,-1130,'#3982ff'],['Banteng Cisalak',1130,380,'#df4a32'],
 ['Real Madura',1130,1130,'#deb373'],['Dinamo Cimol',-380,1130,'#ff713d'],
 ['Persatuan Ojol',-1130,1130,'#28ab7b'],['Kampret United',-1130,-380,'#925ddd']
]
export const districts=[
 ['Pusat Kota',0,0,'Alun-alun, Balai Karier, Agen Properti, toko pakaian, warung dan papan liga.'],
 ['Stadion Utama',610,-610,'Arena final piala, dua lapangan latihan, gedung klub dan parkir P2.'],
 ['Danau Kota',0,-610,'Jalur lari mengelilingi air, dua dermaga dan taman tepi danau.'],
 ['Melati',-610,-610,'Kavling K01–K08 dan taman lingkungan di sisi utara pasar.'],
 ['Kos dan Pasar',-610,0,'Kos pemain, pasar, gym umum dan taman bermain.'],
 ['Kenanga',-610,610,'Kavling K09–K16 dengan akses ke pasar dan lapangan tarkam.'],
 ['Tarkam dan Taman',0,610,'Lapangan warga dan taman kota menuju gerbang selatan.'],
 ['Kawasan Belanja',610,0,'Bengkel, toko perabot, mal dan parkir P3.'],
 ['Dealer Kendaraan',610,610,'Showroom, lahan pajang, dealer motor dan sepeda serta sirkuit uji.']
]
export const pitches=clubs.map(([name,x,z,c],i)=>[x,z,204,132,c,i===3||i===7,name])
pitches.push([535,-713,307,204,'#318de5',false,'Stadion Utama'],[391,-423,122,85],[532,-423,122,85],[0,414,294,188])
export const plots=[]
for(const z of [-850,-660,660,850])for(const x of [-856,-713,-507,-364])plots.push([x,z,'K'+String(plots.length+1).padStart(2,'0')])
// x, z, lebar, panjang, tinggi, nama, warna
export const buildings=[
 [-182,-163,94,102,188,'Pakaian',0],[0,-167,170,100,95,'Balai Karier',1],[182,-163,94,102,188,'Properti',0],
 [-183,163,94,96,49,'Warung',3],[0,167,166,85,64,'Papan Liga',2],
 [844,-717,132,316,122,'Gedung Klub',0],
 [-783,-128,246,148,98,'Kos pemain',3],[-435,-128,238,148,64,'Pasar',3],[-783,121,229,145,80,'Gym umum',2],
 [446,-130,244,152,63,'Bengkel',2],[446,132,244,156,98,'Perabot',1],[790,132,249,165,169,'Mal Kota',0],
 [436,393,226,142,91,'Showroom',0],[436,832,226,142,74,'Motor & sepeda',2]
]
export const parks=[[-610,-423,605,238],[-610,423,605,238],[-435,121,246,162],[0,743,426,325]]
export const parking=[[181,164,103,106,'P1'],[760,-421,263,160,'P2'],[792,-130,244,152,'P3'],[436,610,225,126,'Lahan pajang']]
export const roads=[],paths=[]
const H=(z,l,r,w=40)=>roads.push([l,z,r,z,w]),V=(x,t,b,w=40)=>roads.push([x,t,x,b,w])
for(const s of [-1,1]){
 for(const n of [1300,960]){H(s*n,-n,n);V(s*n,-n,n)}
 H(260*s,-960,960); V(260*s,-960,960)
 H(0,260*s,1300*s,48);V(0,960*s,1300*s,48)
 V(-610,0,1300*s,32);V(620,0,s<0?-512:960,32)
 H(s*760,-960,-260,32)
 H(s*610,960,1300,32)
 paths.push([117*s,-260,117*s,260],[0,0,260*s,0],[0,s*1300,0,s*1500])
}
V(0,1300,1536,48)
H(610,620,702,32)
H(-512,620,960,32)
for(const [x,z,,,c,side] of pitches.slice(0,8)){
 if(side)H(z,Math.sign(x)*1300,x+Math.sign(x)*89,32)
 else V(x,Math.sign(z)*1300,z+Math.sign(z)*89,32)
 const sign=Math.sign(side?x:z)
 if(side)paths.push([sign*960,z,sign*1040,z])
 else paths.push([x,sign*960,x,sign*1040])
}
for(const [x,z] of plots)paths.push([x,z,x,Math.sign(z)*760])
paths.push([0,260,0,320],[0,508,0,975],[0,-365,0,-260],[-960,-424,-260,-424],[-960,424,-260,424],
 [260,-512,620,-512],[725,-514,725,-956],[0,-960,0,-860],
 [-610,-425,-610,-265],[-610,425,-610,265],[0,308,-258,308],[0,308,260,308])
export const calls=[[-610,-485],[-610,485],[96,-260],[656,-515],[797,0],[211,296],...pitches.slice(0,8).map(([x,z,,,c,v])=>[x+(v?75:110),z+(v?105:77)])]
export const towers=[]
for(const s of [-1,1]){
 for(const z of [s*1100,s*1196])for(const x of [-866,-754,722,840])towers.push([x,z,72,69,56+Math.abs(x*3+z)%124])
 for(const x of [s*1088,s*1197])for(const z of [-820,-710,708,818])towers.push([x,z,70,76,58+Math.abs(z*7+x)%160])
}
export const trees=[]
let seed=1234
export const roll=()=>((seed=seed*16807%2147483647)/2147483647)
for(const s of [-1,1]){
 for(let i=-26;i<=26;i++){
  const a=i*52
  if(Math.abs(a)<84)continue
  trees.push([a,s*(1382+roll()*54),15+roll()*18],[s*(1382+roll()*54),a,14+roll()*18])
  if(Math.abs(a)<920&&Math.abs(a)>60&&Math.abs(Math.abs(a)-610)>60&&Math.abs(Math.abs(a)-380)>40){
   trees.push([s*1009,a,14],[a,s*1008,14])
  }
 }
 for(const y of [349,499])for(let i=0;i<10;i++)trees.push([-888+i*61,s*y,19+roll()*7])
 for(let i=0;i<6;i++)trees.push([s*177,617+i*52,19])
 for(let i=0;i<8;i++)trees.push([s*201,-815+i*58,14])
 for(let j=0;j<9;j++)for(const n of [s*1100,s*1195]){
  const a=s*(1040+roll()*173),b=80+roll()*147
  trees.push([a,-b,19],[a,b,16],[b,n,16],[-b,n,18])
 }
}
for(const [x,z] of plots)trees.push([x+45,z+38,13],[x-43,z-40,12])
for(const s of [-1,1]){
 for(const t of [-1,1]){
  for(let i=0;i<9;i++){
   trees.push([s*(710+17*i),t*1043,10],[s*1251,t*(705+17*i),11])
  }
 }
}
export const gardens=[[-395,-1130],[390,1130],[-1130,391],[1130,-390]]



// Pulau Warga di selatan jembatan. Dipisah supaya rute dan denah kota lama tidak berubah.
export const south={z:2920,w:1370,d:950}
export const southDistrict=['Pulau Warga',0,2480]
export const southRoads=[[0,1536,0,2130,48]]
for(const z of [2130,2480,2830])southRoads.push([-1265,z,1265,z,32])
for(const x of [-1265,-330,330,1265])southRoads.push([x,2130,x,2830,32])
export const southPlots=[]
for(const z of [2225,2385,2575,2735])for(const s of [-1,1])for(let i=0;i<6;i++)
 southPlots.push([s<0?-1180+i*150:430+i*150,z,'W'+String(southPlots.length+1).padStart(2,'0')])
// x, z, lebar, panjang: lapangan warga, balai warga, taman bianglala
export const southSpots=[[-150,2305,240,150],[160,2305,170,104],[0,2655,520,280]]
// Taman Garuda extends the island without renumbering any existing plot.
export const garudaDistrict=['Taman Garuda',0,3360]
export const houseCapacity=10
export const garudaPlots=[]
for(const z of [3105,3265,3455,3615])for(const side of [-1,1])for(let i=0;i<8;i++)
 garudaPlots.push([side*(103+i*150),z,'G'+String(garudaPlots.length+1).padStart(2,'0')])
for(const x of [-1265,0,1265])southRoads.push([x,2830,x,3710,32])
for(const z of [3010,3360,3710])southRoads.push([-1265,z,1265,z,32])
export const homes=[...plots,...southPlots,...garudaPlots]
export const southTrees=[]
for(let x=-1290;x<=1290;x+=60){
 if(Math.abs(x)>70)southTrees.push([x,2030,15+Math.abs(x*7)%12])
 if(x%180) southTrees.push([x,2872,13],[x,3760,13])
}
for(let z=2100;z<=3760;z+=58)for(const s of [-1,1])southTrees.push([s*1318,z,16+z%9])
for(const [x,z] of [...southPlots,...garudaPlots])southTrees.push([x+45,z+38,11],[x-45,z-40,10])
for(let i=0;i<9;i++)for(const s of [-1,1])southTrees.push([i*56-224,2655+s*122,13])
export const houseLevel=ovr=>ovr>=90?2:ovr>=70?1:0
export const houseNames=['Rumah Sederhana','Rumah Dua Lantai','Rumah Bintang']
