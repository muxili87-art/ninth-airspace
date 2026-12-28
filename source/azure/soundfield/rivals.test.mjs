import assert from "node:assert/strict"
import {roster} from "./roster.mjs"
const data=new Map()
globalThis.localStorage={getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)}
const record=roster()
import {battle,launch,stepBattle} from './battle.mjs'
import {advance,wrap} from './flight.mjs'
import {stick,direct,mouse} from './director.mjs'
import {challenge} from './rivals.mjs'
for(let id=0;id<9;id++){
 const b=battle(0,[],0,1,challenge(id)),s=stick(),f=launch(),dt=1/120
 let hold=0
 for(let n=0;n<7500&&!b.over;n++){
  let a=b.lead||b.mark
  if(b.hunter&&n>hold)hold=n+290
  if(a&&n%10===0&&hold<n){
   const dx=wrap(Math.atan2(a.x-f.x,f.z-a.z)-(s.h??f.h)),dy=Math.atan2(a.y-f.y,Math.hypot(a.x-f.x,a.z-f.z))-s.p
   mouse(s,f,66,Math.min(140,Math.max(-140,dx*1140)),Math.min(140,Math.max(-140,-dy*1140)),800)
  }
  let i={boost:false,bank:0,pitch:0,rudder:0,gas:hold>n||!b.lead||Math.abs(f.yaw)>.14?-1:f.throttle<.6?1:0,gun:b.gunLine&&!b.hot,flare:b.incoming,missile:b.lock>=1&&!b.missile}
  if(!b.respawn){direct(s,f,i,b,dt);advance(f,i,dt)}
  stepBattle(b,f,i,dt)
 }
 assert.ok(b.over&&b.success&&b.kills===1&&b.bots.length===1&&b.time<=60.87)
 record.finish(b);record.finish(b)
 assert.equal(record.xp,40*(id+1))
 const slow={...b,promoted:false,endAt:b.endAt+4}
 record.finish(slow)
 assert.equal(roster().wins[id],Math.round((b.endAt-.86)*1000))
 assert.equal(roster().xp,40*(id+1))
 console.log(id,b.success,b.time.toFixed(2),b.deaths,b.bots[0].hp,b.tails,b.counters)
}
assert.ok(roster().available(2))
assert.deepEqual(record.stats.map(s=>s.runs),[0,0,0])
data.clear()
const no=roster()
no.finish({over:true,rival:challenge(8),success:true,endAt:8})
assert.equal(no.xp,0)
for(let id=0;id<9;id++){
 const b=battle(0,[],0,1,challenge(id)),f=launch(),s=stick()
 for(let n=0;n<7500&&!b.over;n++){
  const i={bank:0,gas:0,rudder:0,pitch:0,boost:false,gun:true}
  if(!b.respawn){direct(s,f,i,b,1/120);advance(f,i,1/120)}
  stepBattle(b,f,i,1/120)
 }
 assert.ok(b.over&&!b.success&&b.deaths===1)
 no.finish(b)
 assert.equal(no.xp,0)
}
data.clear()
const legacy='ninth.squadron.roster.1'
data.set(legacy,JSON.stringify({xp:100,current:1}))
const upgraded=roster()
assert.equal(upgraded.current,1)
upgraded.finish({over:true,rival:challenge(0),success:true,endAt:6.86})
assert.equal(JSON.parse(data.get(legacy)).xp,100)
data.set(legacy,JSON.stringify({xp:200}))
assert.equal(roster().xp,140)
assert.equal(roster().wins[0],6000)
