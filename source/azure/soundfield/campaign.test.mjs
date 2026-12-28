import assert from 'node:assert/strict'
import {battle,launch,stepBattle} from './battle.mjs'
import {advance} from './flight.mjs'
import {stick,direct} from './director.mjs'
import {campaign,ops,result,fleet} from './campaign.mjs'
const saves=new Map()
globalThis.localStorage={setItem:(k,v)=>saves.set(k,v),getItem:k=>saves.get(k)}
const book=campaign()
assert.equal(book.available(1),false)
book.select(1);assert.equal(book.paint,0)
function run(op,active){
 const b=battle(op,book.masks),f=launch(),s=stick()
 for(let n=0;n<ops[op].duration*120;n++){
  const i={gas:0,bank:0,pitch:0,rudder:0,boost:false,gun:active&&!b.hot,missile:active&&b.lock===1&&!b.missile,flare:active&&b.incoming}
  if(!b.respawn){direct(s,f,i,b,1/120);advance(f,i,1/120)}
  stepBattle(b,f,i,1/120)
 }
 assert.equal(b.over,true);assert.equal(b.remaining,0)
 book.finish(b)
 return b
}
assert.equal(run(0,false).success,false)
assert.equal(book.available(1),false)
const air=run(0,true)
assert.ok(air.success&&book.available(1));assert.ok(!book.available(2))
assert.equal(battle(1,book.masks).bots.filter(a=>!a.team).length,1)
const retry={...air,settled:false,tails:2}
book.finish(retry);book.finish(retry)
assert.equal(book.medals(),2);assert.equal(battle(1,book.masks).bots.filter(a=>!a.team).length,2)
book.select(1);assert.equal(campaign().paint,1)
const lost=run(1,false)
assert.equal(fleet(lost),0);assert.ok(!book.available(2))
const escort=run(1,true)
assert.ok(escort.success&&book.available(2))
assert.equal(battle(2,[3,1,0]).chargeAt,60)
const intact={...escort,settled:false,ships:escort.ships.map(q=>({...q,hp:2})),support:6}
book.finish(intact)
assert.equal(battle(2,book.masks).chargeAt,48)
const victory={op:2,success:true,over:true,score:12600,support:3,deaths:0}
book.finish(victory)
assert.equal(result(victory),7)
book.finish({...air,settled:false,counters:1})
assert.equal(book.medals(),9)
book.select(3)
const previous=campaign()
assert.equal(previous.paint,3);assert.equal(previous.medals(),9)
assert.equal(previous.best[2],12600)
console.log('Campaign win/loss, unlocks, cumulative medals, support and persistence passed')
