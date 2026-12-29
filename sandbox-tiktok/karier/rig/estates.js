export const estates=[
 null,
 ['Hunian','Rumah warga',12,97,0],
 ['Asri','Taman dan gerbang bercahaya',12,98,10],
 ['Vila','Vila dengan balkon dan kolam',19,110,18],
 ['Sky Garden','Taman atap dan panel surya',30,149,47],
 ['Istana','Istana dengan kolam atap',44,180,81],
 ['Laguna','Kolam panorama dan dek kayu',49,181,86],
 ['Arena','Lapangan mini di atap',55,195,99],
 ['Awan','Menara kembar dan jembatan kaca',64,205,112],
 ['Dirgantara','Helipad dan lampu pendaratan',84,216,125],
 ['Garuda Emas','Mahkota Garuda dan taman bertingkat',101,256,163]
]
export const maxRank=estates.length-1

export const roomNames=['','Kamar tidur','Pojok baca','Bioskop vila','Kebun dalam rumah','Salon kerajaan','Akuarium Laguna','Ruang ganti','Lounge senja','Pusat kendali','Galeri piala']
export function roomCamera(plot,x,z,side,info){
 return {x:x+8*side,z:z+20*side,half:37,angle:side===1?.025:Math.PI+.025,tilt:.19,altitude:13,
  caption:info?.name+' · '+roomNames[window.cityPacket?.district?.levels[plot]||1],info:info||{plot,action:'rumah'}}
}
