import {Buffer} from 'node:buffer';
import {createHmac, timingSafeEqual} from 'node:crypto';

const reply=status=>new Response(null,{status});

export function donation(p){
  if(p?.type!=='donation'||typeof p.id!=='string'||!/^[\w-]{8,80}$/.test(p.id))return null;
  if(/^[0-]+$/.test(p.id))return null; // Saweria's "test webhook" button
  if(!Number.isSafeInteger(p.amount_raw)||p.amount_raw<1||p.amount_raw>1e12)return null;
  const name=String(p.donator_name??'').replace(/[\p{Cc}\p{Cf}]/gu,'').trim();
  // The name becomes public: an email typed as a name must not.
  return {donation:p.id,donor:!name||/\S@\S/.test(name)?'Anonim':[...name].slice(0,40).join(''),amount:p.amount_raw};
}

export async function handle(req,{key,save}){
  if(req.method!=='POST')return reply(405);
  if(!key)return reply(503);
  const text=await req.text();
  if(text.length>20000)return reply(413);
  let p;
  try{p=JSON.parse(text)}catch{return reply(400)}
  const signed=['version','id','amount_raw','donator_name','donator_email'].map(k=>p?.[k]).join('');
  const expected=Buffer.from(createHmac('sha256',key).update(signed).digest('hex'));
  const received=Buffer.from(req.headers.get('Saweria-Callback-Signature')||'');
  if(received.length!==expected.length||!timingSafeEqual(received,expected))return reply(401);
  const row=donation(p);
  if(row&&!await save(row))return reply(502); // non-2xx: the donation was not recorded
  return reply(200);
}
