import test from 'node:test';
import assert from 'node:assert/strict';
import {createHmac} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {handle,donation} from './sawer.mjs';
const key='test-stream-key';
const paid={version:'2022.01',id:'3f0c1a52-9d1e-4c7b-8a11-2b7f3a9d4e10',type:'donation',amount_raw:15000,donator_name:'Budi',donator_email:'budi@example.com',message:'halo'};
const sign=p=>createHmac('sha256',key).update(p.version+p.id+p.amount_raw+p.donator_name+p.donator_email).digest('hex');
async function send(p,signature=sign(p),ok=true,k=key){
  const rows=[];
  const res=await handle(new Request('https://x.test',{method:'POST',body:JSON.stringify(p),headers:{'Saweria-Callback-Signature':signature}}),{key:k,save:async r=>{rows.push(r);return ok}});
  return [res.status,rows];
}
test('Signed donation is saved without email or message',async()=>{
  assert.deepEqual(await send(paid),[200,[{donation:paid.id,donor:'Budi',amount:15000}]]);
});
test('Forged, altered or unconfigured requests save nothing',async()=>{
  assert.deepEqual(await send(paid,''),[401,[]]);
  assert.deepEqual(await send({...paid,amount_raw:9e6},sign(paid)),[401,[]]);
  assert.deepEqual(await send(paid,sign(paid),true,null),[503,[]]);
});
test('Failed save is reported to Saweria',async()=>assert.equal((await send(paid,sign(paid),false))[0],502));
test('Test button is accepted but not ranked; emails stay private',async()=>{
  assert.deepEqual(await send({...paid,id:'00000000-0000-0000-0000-000000000000'}),[200,[]]);
  assert.equal(donation({...paid,donator_name:'budi@example.com'}).donor,'Anonim');
  assert.equal(donation({...paid,amount_raw:-5}),null);
});
test('Homepage adds the manual recap to automatic totals per name',()=>{
  const src=readFileSync(new URL('../../../gazette.js',import.meta.url),'utf8');
  const merge=Function(src.match(/ function mergeSawer[\s\S]*?\r?\n }/)[0]+';return mergeSawer')();
  assert.deepEqual(merge([['Budi',5000],['Sari',7000]],[['budi',15000]]),[['Budi',20000],['Sari',7000]]);
});
