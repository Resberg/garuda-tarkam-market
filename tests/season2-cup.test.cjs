const assert = require('node:assert/strict');
const test = require('node:test');
const fs = require('node:fs');
const vm = require('node:vm');
const cup = vm.runInNewContext(fs.readFileSync(require.resolve('../season2-cup.js'),'utf8')+'\nS2Cup');
const seeds = Array.from({length:24},(_,i)=>({id:i+1,name:'Klub '+(i+1)}));
const rounds = scores => cup.rounds(seeds,scores);
const validate = scores => cup.validate({knockout:seeds,addedMatches:scores});
function leg(g,n,hs,as){
  const [home,away] = n===1?[g.home,g.away]:[g.away,g.home];
  return {tie:g.id,leg:n,home:home.id,away:away.id,hs,as};
}
test('Two legs including the final, with eight byes and no premature advancement',()=>{
  const scores=[];
  assert.equal(rounds(scores)[0].games.filter(g=>g.bye).length,8);
  for(let r=0;r<5;r++){
    for(const g of rounds(scores)[r].games.filter(g=>!g.bye)){
      scores.push(leg(g,1,2,1));
      const get=()=>rounds(scores)[r].games.find(x=>x.id===g.id);
      assert.equal(get().winner,null);
      scores.push(leg(g,2,3,0));
      assert.equal(get().score.hs,2);
      assert.equal(get().score.as,4);
      assert.equal(get().winner.id,g.away.id);
    }
  }
  assert.equal(scores.length,46);
  validate(scores);
  assert.throws(()=>validate(scores.slice(2)));
});
test('Draw on aggregate requires penalties, even with unequal away goals',()=>{
  const g=rounds([])[0].games[1], a=leg(g,1,2,1), b=leg(g,2,1,0);
  assert.throws(()=>validate([a,b]));
  const decider={...b,penHome:5,penAway:4};
  const result=rounds([a,decider])[0].games[1];
  assert.equal(result.winner.id,g.away.id);
  assert.equal(result.score.penAway,5);
  assert.equal(result.score.as,2);
  assert.throws(()=>validate([a,{...decider,penAway:5}]));
  assert.throws(()=>validate([a,{...decider,hs:2}]));
});
test('Drawn leg, duplicate, invalid order, rollback and legacy results',()=>{
  const g=rounds([])[0].games[1], a=leg(g,1,0,0), b=leg(g,2,0,1);
  validate([a]); validate([a,b]);
  assert.throws(()=>validate([b]));
  assert.throws(()=>validate([a,a]));
  assert.throws(()=>validate([a,{...b,home:a.home,away:a.away}]));
  assert.throws(()=>validate([{...a,penHome:4,penAway:2}]));
  assert.throws(()=>validate([{...a,hs:-1}]));
  assert.throws(()=>validate([{...a,tie:'no-such-tie'}]));
  assert.equal(rounds([{...a,leg:undefined,hs:2}])[0].games[1].winner,null);
});
