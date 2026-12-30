// Original Season 2 marks. Geometry uses a 64-unit field; no remote assets.
const seasonCrest=(()=>{
  const path=(d,fill='currentColor')=>'<path fill="'+fill+'" d="'+d+'"/>';
  const disc=(x,y,r,c='currentColor')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
  const mirror=s=>s+'<g transform="translate(64 0) scale(-1 1)">'+s+'</g>';
  const ink='#0a1327',white='#fff9ea';
  const cut=d=>path(d,ink), light=d=>path(d,white);
  const wing=mirror(path('M31 32 8 15 11 26 24 33 12 30 17 37 27 40 19 40 24 45 31 44Z'));
  const bird=light('M20 43 26 33 23 31 29 22 40 22 46 28 40 28 35 32 39 43 31 39 24 45Z')+cut('M32 25 39 25 35 28Z');
  const bolt=path('M36 9 15 36H29L24 55 50 25H35Z');
  const waves=path('M11 37Q19 29 31 36T53 35Q46 47 32 41T11 37 M17 44Q24 41 33 45T47 44Q36 54 17 44');
  const flame=path('M32 53Q7 45 21 24L25 31Q31 26 29 10Q45 18 41 31L47 24Q56 45 32 53');
  const clubs={
    garudaelevenfc:['GEF','182c68','ffcf59',0,wing+bird+path('M28 44H31V51H28ZM34 44H37V51H34Z')],
    bantengcisalak:['BC','aa2533','ffcf68',2,mirror(path('M9 14 17 24 27 25 27 31 15 29 10 24Z'))+light('M17 23 29 20 35 20 47 23 42 36 39 47 32 51 25 47 22 36Z')+mirror(cut('M21 28 30 31 29 35 24 33Z'))+cut('M26 41H38L36 46H28Z')],
    elanggangsempit:['EGS','234fd4','85dcff',0,path('M12 39 22 16 39 13 50 25 39 25 32 33 36 47 25 43 17 49 22 36Z')+light('M15 30 27 18H40L43 23 33 25 21 38 25 29Z')+cut('M27 21 39 22 34 25Z')],
    kampretunited:['KU','5b2683','eda8ff',1,path('M9 19Q20 17 27 32L27 21 32 26 37 21 37 32Q44 17 55 19L49 36Q41 33 39 43Q34 40 32 51Q30 40 25 43Q23 33 15 36Z')+mirror(cut('M26 32 31 33 30 36Z'))],
    dinamocimol:['DC','c6420b','ffdb52',1,disc(32,32,19,white)+disc(32,32,14,ink)+bolt],
    persatuanojol:['PO','006740','8cff9f',2,path('M15 37Q12 16 31 14Q45 12 51 29L47 46 32 51 16 45Z')+cut('M20 28H49L44 38 25 36Z')+light('M21 29H36L24 34ZM26 41 40 42 34 46Z')],
    macankandang:['MK','382259','ff912b',0,path('M13 14 25 19H39L51 14 48 36 40 48 32 52 24 48 16 36Z')+mirror(cut('M13 22 27 27 20 18ZM16 31 28 34 19 37ZM25 18 31 30 30 18Z'))+light('M21 29 29 30 27 33ZM43 29 35 30 37 33ZM23 41 32 36 41 41 32 49Z')+cut('M27 38H37L32 43Z')],
    realmadura:['RM','a11432','ffda72',2,path('M12 21 23 28 32 13 41 28 52 21 45 40H19Z')+light('M19 43H45L42 48H22Z')+cut('M32 26 37 32 32 38 27 32Z')],
    genzsfc:['GZ','421990','78ffcb',2,path('M16 16H51L29 39H49L44 48H11L34 24H12Z')+light('M40 30H54L50 35H36ZM10 29H24L19 34H9Z')],
    beceklona:['BCL','1649a6','65ecff',0,path('M32 10Q13 30 32 35Q51 30 32 10')+disc(17,30,4,white)+disc(47,24,3,white)+waves],
    fomo:['FMO','ae1856','ffdf66',1,light('M8 32Q32 3 56 32Q32 61 8 32')+disc(32,32,13,ink)+disc(32,32,8)+disc(35,29,3,white)],
    mbgfc:['MBG','045884','77eed9',2,light('M10 30H54Q52 44 32 47Q12 44 10 30')+path('M14 27Q17 18 27 20Q34 8 41 20Q47 19 50 27ZM23 48H41V51H23Z')+cut('M16 34H48L46 37H18Z')],
    tungtungunited:['TTU','893016','ffb44c',0,path('M23 16Q32 9 41 16V47Q32 55 23 47Z')+cut('M29 19H35V45H29Z')+light('M14 38 46 20 49 25 17 43Z')+disc(48,22,5,white)],
    gajahmungkurfc:['GM','285074','8fe1fa',1,mirror(path('M30 23Q12 9 11 27L16 42 25 37Z'))+light('M20 23Q32 10 44 23L39 36 36 36V44Q40 49 45 40Q45 56 30 50L27 36 24 36Z')+mirror(cut('M24 26 30 29 28 32Z'))],
    gordefc:['GRD','273392','ffce45',2,path('M50 22 40 13 23 14 12 28 15 43 27 51 47 44 53 27H31L28 35H41L36 41 25 40 22 29 29 22Z')+light('M36 17 51 12 44 23Z')],
    elangjawafc:['EJ','15583b','ffbf48',0,path('M14 19 31 23 24 10 40 19 49 32 34 30 28 48 17 41 25 28Z')+light('M12 36 29 20 42 25 34 27 22 47 24 34Z')+cut('M29 23 38 25 32 27Z')],
    eclipsefc:['ECL','241755','b596ff',1,disc(32,32,21)+disc(37,28,18,ink)+light('M42 10 45 18 53 21 45 23 42 31 39 23 31 21 39 18Z')],
    rajawalibalap:['RB','a51c1c','ffae25',2,path('M8 19H36L30 25H12ZM10 30H29L24 36H14ZM13 40H25L19 46Z')+bird+path('M33 34 54 27 36 40Z')],
    garudaflamefc:['GF','8b151f','ff9726',0,flame+'<g transform="translate(6 9) scale(.8)">'+bird+'</g>'],
    jagoanayamunited:['JAU','ad2827','ffe366',1,path('M17 24 15 15 24 19 29 10 35 18 44 14 43 26Z')+light('M13 44 23 23 41 22 47 31 39 33 36 48 27 39 19 50 21 39Z')+cut('M31 26 40 26 36 30Z')+path('M41 30 53 34 40 36Z')],
    persajiunited:['PJU','13409c','77daff',0,light('M16 14H36Q54 16 46 31L37 36H27L23 49H14Z')+cut('M29 21H38L36 28H27Z')+path('M44 27H52L46 44 36 51 27 46 30 39 36 42Z')],
    sinarjayafc:['SJ','005679','ffdf55',1,Array.from({length:8},(_,i)=>'<g transform="rotate('+i*45+' 32 32)">'+path('M28 18 32 8 36 18Z')+'</g>').join('')+disc(32,32,11)],
    psmsmedan:['MDN','066242','b2fc91',0,light('M15 40H49V45H15ZM19 26H45V39H19ZM17 24 32 11 47 24Z')+cut('M24 27H28V39H24ZM36 27H40V39H36Z')+path('M22 48H42L32 53Z')],
    surabayaunited:['SBU','004d48','8cffb4',1,light('M12 32Q25 8 46 22L51 15 52 31 44 27Q26 22 22 34L31 32 20 40Z')+path('M53 31Q44 56 21 43L13 50 12 36 22 39Q42 42 43 29L36 31 43 23Z')]
  };
  const shapes=['M5 9 32 2 59 9 57 36Q55 52 32 62Q9 52 7 36Z',
    'M32 2A30 30 0 1 1 32 62A30 30 0 1 1 32 2',
    'M16 4H48L61 18 56 46 32 61 8 46 3 18Z'];
  function fallback(key){
    let hash=0;
    for(const c of key)hash=(hash*31+c.codePointAt(0))>>>0;
    const letters=key.replace(/[^a-z0-9]/g,'').slice(0,3).toUpperCase()||'S2';
    const bg=['1e449c','972842','087456','69379f'][hash%4];
    return [letters,bg,'ffda78',hash%3,'<text x="32" y="38" text-anchor="middle" font-family="sans-serif" font-size="17" font-weight="900" fill="white">'+letters+'</text>'];
  }
  const find=name=>{
    const key=String(name).normalize('NFKD').toLowerCase().replace(/[^a-z0-9]/g,'');
    return Object.hasOwn(clubs,key)?clubs[key]:fallback(key);
  };
  const crest=(name,size=48)=>{
    const [code,bg,accent,shape,icon]=find(name);
    const frame=shapes[shape];
    return '<svg class="club-crest-svg" width="'+size+'" height="'+size+'" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+code+'" color="#'+accent+'">'+
      '<path d="'+frame+'" fill="'+ink+'" stroke="#'+accent+'" stroke-width="3" stroke-linejoin="round"/>'+
      '<path d="'+frame+'" fill="#'+bg+'" transform="translate(3.2 3.2) scale(.9)"/>'+
      '<g transform="translate(1.6 1.6) scale(.95)">'+icon+'</g></svg>';
  };
  crest.kit=name=>{const [,bg,accent]=find(name);return {primary:'#'+bg,secondary:ink,accent:'#'+accent,gk:'#b53333',pattern:'sash'};};
  return crest;
})();
