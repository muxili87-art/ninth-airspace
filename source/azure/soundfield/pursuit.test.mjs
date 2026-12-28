import assert from 'node:assert/strict'
import {battle,launch,stepBattle} from './battle.mjs'
import {advance,wrap} from './flight.mjs'
import {stick,direct,mouse} from './director.mjs'
const f=launch(),b=battle(),s=stick(),dt=1/120
let hold=0
const states=new Set()
for(let n=0;n<10800;n++){
 if(b.hunter&&n>hold)hold=n+480
 const aim=b.lead
 if(aim&&n%10===0&&(!b.hunter||b.target?.revenge>b.time)){
  const dx=wrap(Math.atan2(aim.x-f.x,f.z-aim.z)-(s.h??f.h))
  const dy=Math.atan2(aim.y-f.y,Math.hypot(aim.x-f.x,f.z-aim.z))-s.p
  mouse(s,f,66,Math.min(110,Math.max(-110,dx*960)),Math.min(110,Math.max(-110,-dy*960)),800)
 }
 let i={bank:0,pitch:0,rudder:0,gas:hold>n?-1:f.throttle<.63?1:0,boost:false,gun:b.gunLine&&(!b.target?.skill||b.tail>.55||b.target?.revenge>b.time)&&!b.hot,flare:b.incoming,missile:b.lock>=1&&b.target?.revenge>b.time}
 if(!b.respawn){direct(s,f,i,b,dt);advance(f,i,dt)}
 stepBattle(b,f,i,dt)
 for(const a of b.bots)if(a.state)states.add(a.state)
}
console.log('tracking',b.kills,'tails',b.tails,'reversals',b.counters,[...states])
assert.ok(b.tails>0&&b.counters>0&&b.kills>=6)
for(const state of ['尾追','冲过头','脱离','回攻'])assert.ok(states.has(state))
