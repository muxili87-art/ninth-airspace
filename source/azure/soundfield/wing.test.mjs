import assert from 'node:assert/strict'
import {battle,launch,stepBattle} from './battle.mjs'
import {advance,wrap} from './flight.mjs'
import {stick,direct,mouse} from './director.mjs'
const f=launch(),b=battle(0,[0,0,0],0,1,true),s=stick(),dt=1/120
let hold=0
const states=new Set()
for(let n=0;n<900;n++){
 if(b.hunter&&n>hold)hold=n+480
 const aim=b.lead
 if(aim&&n%10===0&&(!b.hunter||b.target?.revenge>b.time)){
  const dx=wrap(Math.atan2(aim.x-f.x,f.z-aim.z)-(s.h??f.h))
  const dy=Math.atan2(aim.y-f.y,Math.hypot(aim.x-f.x,f.z-aim.z))-s.p
  mouse(s,f,66,Math.min(110,Math.max(-110,dx*960)),Math.min(110,Math.max(-110,-dy*960)),800)
 }
 let i={command:n===60,mark:!!(b.hunter?b.mark!==b.hunter:b.mark?!b.lead&&b.mark.revenge<b.time:b.lead),bank:0,pitch:0,rudder:0,gas:hold>n?-1:f.throttle<.63?1:0,boost:false,gun:false,flare:b.incoming,missile:b.breaks&&b.lock>=1}
 if(!b.respawn){direct(s,f,i,b,dt);advance(f,i,dt)}
 stepBattle(b,f,i,dt)
 for(const a of b.bots)if(a.state)states.add(a.state)
}
console.log(b.score,b.calls,b.breaks,b.kills,b.pairs,b.notice)
assert.equal(b.pairs,1)
assert.equal(b.score,630)
import {logbook} from './career.mjs'
import {order,dispatch} from './wing.mjs'
import {challenge} from './rivals.mjs'
let data
globalThis.localStorage={getItem:()=>data,setItem:(_,s)=>data=s}
const log=logbook()
const report={...b,over:true}
log.finish(report);log.finish(report)
assert.equal(logbook().stats.pairs,1)
const noop=()=>{}
const p=battle(0),me=launch()
p.target=p.bots[2];p.time=1
order(p,me,noop);assert.equal(p.calls,1)
order(p,me,noop);assert.equal(p.task,null)
order(p,me,noop);assert.equal(p.calls,1)
p.time=16;order(p,me,noop)
p.target.lost=true;dispatch(p,me,noop)
p.time+=1.35;dispatch(p,me,noop);assert.equal(p.task,null)
const solo=battle(0,[],0,1,challenge(0))
order(solo,me,noop);assert.equal(solo.calls,0)
const exposures=[]
for(const run of [0,1,2]){
const b=battle(0,[0],0,1,true),f=launch(),s=stick(),dt=1/120
let before='',hits=0
for(let n=0;n<10800;n++){
 const command=run===1?n===72:run===2&&b.hunter&&b.radio<=b.time&&!b.task
 const i={command,bank:0,pitch:0,gas:0,rudder:0,boost:false,flare:b.incoming}
 if(!b.respawn){direct(s,f,i,b,dt);advance(f,i,dt)}
 stepBattle(b,f,i,dt)
 if(b.hunter)hits++
 const stat=[b.calls,b.breaks,!!b.task].join()
}
console.log(run,b.deaths,b.kills,b.calls,b.breaks,hits/120,f.hp)
 exposures.push(hits);assert.equal(b.kills,0);if(run===2)assert.ok(b.breaks>=3)
}
assert.ok(exposures[2]<exposures[0]*.85)
