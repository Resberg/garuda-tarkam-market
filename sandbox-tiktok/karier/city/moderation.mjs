// Check a normalized copy only. Keep football terms, jersey numbers and
// correctly spelled names intact in the original message.
const blocked=new Set((
 'anjing anjg anjng anjink anying asu babi bangsat bajingan brengsek goblok goblog gblk tolol idiot bego bacot taik ngentot ngentod ngntt kontol kntl koncol memek mmk pepek peler titit jembut penis vagina coli ngocok bokep porno porn pornografi mesum ngewe ngesex ngeseks seks sex telanjang lonte pelacur jalang sundal perkosa memperkosa '+
 'anjir anjay anjrit bangke bangkean bgst bgsd bangsad tolil dongo dungu kampang keparat '+
 'bugil ngentotin ngntd koentol kintil titid memeq toket tetek tobrut sange blowjob colmek '+
 'judi judol slotgacor judionline openbo fuck fucking bitch asshole shit dick pussy nigger nigga'
).split(' '))
const leet={'0':'o','1':'i','3':'e','4':'a','5':'s','7':'t','8':'b','@':'a','$':'s','!':'i'}
const collapse=s=>s.replace(/([a-z])\1+/g,'$1')
const simplified=new Set([...blocked].map(collapse).filter(w=>w.length>=3))
const abusive=/^(?:si|dasar|lu|lo|kau|kamu|pak|hai|woy)?(?:anjing|bangsat|goblok|tolol|ngentot|kontol|memek|bajingan|lonte|jembut|bokep|porno|babi)(?:lu|lo|mu|nya|ku|kau|lah|banget|bgt|bang|pak|aja|kamu|woy)?$/
function matches(word){
 const flat=collapse(word)
 return blocked.has(word)||simplified.has(flat)||abusive.test(flat)
}
export function unsafeText(value){
 if(!value)return false
 const basic=String(value).normalize('NFKD').toLowerCase().replace(/[\p{M}\p{Cf}]/gu,'')
 if(/\b(?:k[o*]nt[o*]l|m[e*]m[e*]k|g[o*]bl[o*]k|t[o*]l[o*]l|anj[i*]ng|ng[e*]nt[o*]t)\b/.test(basic))return true
 if(/\b(?:bunuh\s+(?:lu|lo|kamu|dia|semua)|mati\s+(?:aja|lu|kau|lo)|kirim\s+(?:foto|video)\s+bugil)\b/.test(basic))return true
 for(const line of new Set([basic,basic.replace(/[0134578@$!]/g,c=>leet[c])])){
  const words=line.match(/[a-z]+/g)||[]
  for(let i=0;i<words.length;i++){
   let word=words[i]
   if(matches(word))return true
   // Include spelling with punctuation or spaces between the letters.
   for(let j=i+1;j<words.length&&word.length<12;j++){
    word+=words[j]
    if(word.length>=4&&matches(word))return true
   }
  }
 }
 return false
}
export const viewerName=name=>unsafeText(name)?'Pemain':name
