import assert from 'node:assert/strict'
import {cannon,track,train,intent} from './pursuit.mjs'
import {battle,launch,stepBattle} from './battle.mjs'
import {stick,direct} from './director.mjs'
import {logbook} from './career.mjs'
const b=battle(),f=launch(),dt=1/120,a=b.bots[2]
const noKeys={gas:0,rudder:0,bank:0,pitch:0,boost:false}
for(let n=0;n<600;n++){b.gun=Math.max(0,b.gun-dt);cannon(b,f,{gun:true},dt)}
assert.equal(b.shots,21)
assert.ok(b.hot)
cannon(b,f,{gun:false},dt);cannon(b,f,{gun:true},dt)
assert.equal(b.shots,22)
for(let n=0;n<120;n++)track(b,f,a,380,0,dt)
assert.equal(b.tail,1)
track(b,f,a,380,.5,dt)
assert.equal(b.tail,0)
// A selected opponent cannot steer for the player.
b.target=a;b.pin=a;b.focus=3;b.lead={...a,x:2}
const i={...noKeys,gun:true,missile:true}
direct(stick(),f,i,b,dt)
assert.equal(i.bank,0);assert.equal(i.vertical,0)
const ranks={}
for(let n=0;n<20;n++){const plane={};train(b,plane);ranks[plane.rank]=(ranks[plane.rank]||0)+1}
assert.deepEqual(ranks,{line:8,drone:8,ace:1,elite:3})
const duel=battle(),hero=launch()
hero.shield=0
const enemy=duel.bots[3]
Object.assign(enemy,{x:hero.x,y:hero.y,z:hero.z+155,h:0,v:167})
duel.bots=[enemy]
for(let n=0;n<25;n++)stepBattle(duel,hero,{},dt)
assert.equal(duel.hunter,enemy)
enemy.lost=true
intent(duel,enemy,hero,155,0,dt)
assert.equal(enemy.state,'搜索')
const log=logbook()
log.finish(b);assert.equal(log.stats.runs,0)
b.over=true;b.counters=3;b.tails=4;b.hits=12;b.shots=30
log.finish(b);log.finish(b)
assert.deepEqual([log.stats.runs,log.stats.counters,log.stats.tails,log.stats.accuracy],[1,3,4,40])
console.log('Heat, manual control, tail, profiles, sight loss and records passed')
