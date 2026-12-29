import {south,southRoads,southPlots,garudaPlots,southSpots,southTrees,roads,paths,trees,plots,buildings,clubs,parks,parking,towers,pitches,calls,gardens} from './plan.js'
export function atlas(annotate=false,models=false){
 const ink='#10284a',gold='#ffcd48',cream='#fff7dc',sea='#145572',pave='#e1ceb1'
 let s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1536 -1536 3072 3072" width="3072" height="3072" role="img" aria-labelledby="denah-title denah-desc"><title id="denah-title">Denah Nusa Bintang</title><desc id="denah-desc">Delapan stadion klub mengelilingi sembilan kawasan dengan alun-alun di tengah, danau di utara dan gerbang di selatan.</desc>'
 const rect=(x,z,w,h,c,r=0,b='none',sw=0)=>s+='<rect x="'+(x-w/2)+'" y="'+(z-h/2)+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" stroke="'+b+'" stroke-width="'+sw+'"/>'
 const line=([x,z,a,b],w,c,d='')=>s+='<path d="M'+x+' '+z+' L'+a+' '+b+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+(d||'none')+'"/>'
 const oval=(x,z,w,h,c,b='none',sw=0)=>s+='<ellipse cx="'+x+'" cy="'+z+'" rx="'+w+'" ry="'+h+'" fill="'+c+'" stroke="'+b+'" stroke-width="'+sw+'"/>'
 const txt=(x,z,t,size,c=ink)=>s+='<text x="'+x+'" y="'+(z+size*.34)+'" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="'+size+'" fill="'+c+'">'+t.replaceAll('&','&amp;')+'</text>'
 const tag=(x,z,t,n=32,bg=ink,fg=cream)=>{rect(x,z,n*(.56*t.length+1.2),n*1.48,bg,9);txt(x,z,t,n,fg)}
 if(!models)rect(0,0,3072,3072,sea)
 if(!models)rect(0,0,3010,3010,'#49b7b1',282)
 rect(0,0,2968,2968,'#f5d194',257)
 rect(0,0,2928,2928,annotate?'#97c496':'#4a9170',238)
 rect(0,0,2694,2694,'none',92,pave,14)
 rect(0,0,1960,1960,annotate?'#c1dbbe':'#82a887',48)
 for(const sign of [-1,1]){
  rect(-610,sign*760,660,368,annotate?'#f8ddbd':'#b9af8a',20)
  rect(sign*610,0,652,453,annotate?'#dfd7c7':'#9ea8b5',18)
 }
 rect(610,-610,655,655,annotate?'#a3cfe8':'#7690ac',19)
 rect(610,610,655,655,annotate?'#b5bbdd':'#878e9f',22)
 rect(0,0,451,451,annotate?'#ffdf98':'#edbf7a',34)
 for(const [x,z,w,d] of parks){rect(x,z,w,d,'#57a673',18);rect(x,z,w-58,d-51,'none',46,pave,12)}
 for(const p of paths)line(p,14,pave)
 for(const [x,z] of gardens){
  oval(x,z,102,102,'#288a65',cream,11)
  line([x-110,z,x+110,z],13,pave);line([x,z-110,x,z+110],13,pave)
  oval(x,z,53,53,'#2dadd6',cream,9)
 }
 oval(0,-615,180,254,'#83cda9',cream,14)
 oval(0,-615,166,239,'#55c6d2')
 oval(0,-620,145,212,'#2499bd')
 oval(0,-626,120,172,'#187ba8')
 for(const j of [-1,1])rect(j*122,-603,119,23,'#ad7139')
 rect(796,610,217,535,'none',108,roadColor(),36)
 rect(796,610,217,535,'none',108,cream,2)
 function roadColor(){return '#344358'}
 for(const r of roads)line(r,r[4]+12,'#d4bc94')
 for(const r of roads)line(r,r[4],roadColor())
 for(const r of roads)line(r,2.8,'#ffda84','21 17')
 for(const [x,z,w,d] of parking){
  rect(x,z,w,d,'#52637a',8)
  for(let i=-w/2+10;i<=w/2-6;i+=23)for(const j of [-1,1])line([x+i,z+j*(d/2-4),x+i,z+j*(d/2-35)],2.6,'#c6d8e8')
 }
 for(const [x,z] of plots){rect(x,z,120,120,'#83ab77',5,cream,5);rect(x,z,88,78,'#f4b576',6)}
 for(const [x,z,w,d] of towers){rect(x,z,w+16,d+14,'#728b9c',8);rect(x,z,w*.72,d*.7,'#446388',3);rect(x,z,w*.38,d*.4,'#87b4c8',2)}
 for(const [x,z,w,d,,name,i] of buildings)rect(x,z,w,d,annotate?['#799bc6','#ecb25b','#82bcb4','#df977b'][i]:'#889db0',10,cream,4)
 for(const [i,[x,z,w,d,col,v]] of pitches.entries()){
  s+='<g transform="translate('+x+' '+z+') rotate('+(v?90:0)+')">'
  if(models&&i<clubs.length){
   rect(0,0,237,163,col,17)
   rect(0,0,231,157,['#5B4630','#3E9F3A','#6E747B','#3C6B2A','#3F8A3A','#C9B79C','#2D7A40','#3E2E22'][i],15)
   s+='</g>'
   continue
  }
  if(col){
   rect(0,0,w*1.32,d*1.45,ink,999)
   rect(0,0,w*1.27,d*1.37,col,999)
   rect(0,0,w*1.095,d*1.12,white(),30)
  }
  for(let j=0;j<10;j++)rect((j-4.5)*w/10,0,w/10+.4,d,j%2?'#20975d':'#31b56c')
  rect(0,0,w*.92,d*.89,'none',1,white(),2.8)
  line([0,-d*.45,0,d*.45],2.6,white());oval(0,0,d*.14,d*.14,'none',white(),2.4)
  for(const j of [-1,1])rect(j*w*.39,0,w*.14,d*.51,'none',0,white(),2.6)
  s+='</g>'
 }
 function white(){return '#f7fff2'}
 for(const [x,z,r] of trees){oval(x+4,z+5,r,r,'#3a795c');oval(x,z,r*.91,r*.91,'#298554');oval(x-r*.21,z-r*.23,r*.6,r*.6,'#6eb954')}
 oval(0,0,100,100,ink,gold,9)
 oval(0,0,76,76,'#20516a','#f1da90',4)
 s+='<path d="M0 -56 14 -17 54 -17 22 8 34 47 0 24 -34 47 -22 8 -54 -17 -14 -17Z" fill="'+gold+'"/>'
 if(annotate){
  for(const [i,[name,x,z,c]] of clubs.entries()){
   const side=i===3||i===7
   tag(x,z+(side?175:z<0?117:-117),'S'+(i+1)+'  '+name,29)
   oval(x,z,12,12,c,cream,3)
  }
  for(const [x,z,id] of plots)txt(x,z,id,29)
  for(const [x,z,w,d,,name] of buildings)txt(x,z,name,Math.min(w/(name.length*.55+1),29))
  for(const [x,z,w,d,t] of parking)tag(x,z,t,25)
  for(const [x,z] of calls){rect(x,z,39,39,'#165ece',7,white(),3);txt(x,z,'V',26,white())}
  tag(0,0,'SPAWN',28,gold,ink)
  tag(0,-611,'Danau Kota',38)
  tag(537,-718,'Stadion Utama',32)
  tag(467,-338,'Pusat latihan',25)
  tag(-610,-414,'Melati',35)
  tag(-610,413,'Kenanga',35)
  tag(-437,119,'Taman bermain',24)
  tag(0,415,'Tarkam',29)
  tag(0,739,'Taman Kota',32)
  tag(793,616,'Sirkuit',26)
  tag(0,1420,'Pos masuk',30,gold,ink)
  tag(-700,15,'Kos dan pasar',26)
  tag(487,13,'Belanja',26)
  tag(627,306,'Dealer',26)
  tag(0,-95,'Alun-alun',24)
 }
 return s+'</svg>'
}
// Tekstur tanah Pulau Warga, memakai koordinat dunia yang sama dengan kota utama.
export function southAtlas(){
 const {z:cz,w,d}=south,x0=-w-70,z0=cz-d-70
 let s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+[x0,z0,2*w+140,2*d+140].join(' ')+'" width="'+(2*w+140)+'" height="'+(2*d+140)+'">'
 const rect=(x,z,a,b,c,r=0,k='none',t=0)=>s+='<rect x="'+(x-a/2)+'" y="'+(z-b/2)+'" width="'+a+'" height="'+b+'" rx="'+r+'" fill="'+c+'" stroke="'+k+'" stroke-width="'+t+'"/>'
 const line=([x,z,a,b],t,c,dash='none')=>s+='<path d="M'+x+' '+z+' L'+a+' '+b+'" fill="none" stroke="'+c+'" stroke-width="'+t+'" stroke-dasharray="'+dash+'"/>'
 const oval=(x,z,a,b,c,k='none',t=0)=>s+='<ellipse cx="'+x+'" cy="'+z+'" rx="'+a+'" ry="'+b+'" fill="'+c+'" stroke="'+k+'" stroke-width="'+t+'"/>'
 rect(0,cz,2*w+28,2*d+28,'#f5d194',190)
 rect(0,cz-28,2*w-34,2*d-90,'#4a9170',168)
 for(const side of [-1,1])for(const z of [2305,2655])rect(side*797,z,902,318,'#8ab487',14)
 const [field,hall,park]=southSpots
 rect(field[0],field[1],field[2]+56,field[3]+44,'#57a673',14)
 rect(hall[0],hall[1],250,240,'#e1ceb1',14)
 rect(park[0],park[1],596,306,'#57a673',22)
 oval(park[0],park[1],150,104,'none','#e1ceb1',18)
 oval(park[0],park[1],92,52,'#edbf7a','#fff7dc',6)
 for(const r of southRoads)line(r,r[4]+12,'#d4bc94')
 for(const r of southRoads)line(r,r[4],'#344358')
 for(const r of southRoads)line(r,2.8,'#ffda84','21 17')
 for(const [x,z] of [...southPlots,...garudaPlots]){rect(x,z,120,120,'#83ab77',5,'#fff7dc',5);rect(x,z,92,78,'#f4b576',6)}
 for(let j=0;j<8;j++)rect(field[0]+(j-3.5)*field[2]/8,field[1],field[2]/8+.4,field[3],j%2?'#20975d':'#31b56c')
 rect(field[0],field[1],field[2]*.93,field[3]*.9,'none',1,'#f7fff2',2.8)
 line([field[0],field[1]-field[3]*.45,field[0],field[1]+field[3]*.45],2.6,'#f7fff2');oval(field[0],field[1],22,22,'none','#f7fff2',2.4)
 for(const [x,z,r] of southTrees)oval(x+4,z+5,r,r,'#3a795c')
 return s+'</svg>'
}
