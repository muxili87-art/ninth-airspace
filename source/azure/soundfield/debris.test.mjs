import assert from 'node:assert/strict'
import {breakup,debrisStep,maxBodies} from './debris.mjs'
import {battle,launch,stepBattle} from './battle.mjs'
import {advance} from './flight.mjs'
import {direct,stick} from './director.mjs'
import {ground} from './terrain.mjs'
const jet={x:0,y:145,z:-500,v:90,h:0,roll:0,pitch:0,kind:'jet',id:4}
const dt=1/120
function run(a,level){
 const b=battle(0)
 breakup(b,a)
 const [body,left,right]=b.pieces
 assert.ok(body.dz<0&&left.dx<0&&right.dx>0)
 let contact
 for(let i=0;i<1680&&b.pieces.length;i++){
  b.time+=dt
  debrisStep(b,dt,()=>level)
  if(!contact&&b.effects.some(e=>e.main))contact=b.time
  for(const p of b.pieces)assert.ok(p.trail.length<=26&&Number.isFinite(p.x+p.y+p.z))
 }
 assert.equal(b.pieces.length,0)
 assert.equal(b.effects.length,3)
 assert.ok(b.effects.every(e=>e.strength>0&&e.trail.length>0))
 return {b,contact,impact:b.effects.find(e=>e.main)}
}
const sea=run(jet,0),wave=run(jet,2)
assert.equal(sea.b.seaHits,1);assert.equal(sea.b.landHits,0)
assert.ok(sea.contact>4&&sea.contact<7&&wave.contact<sea.contact)
assert.ok(sea.impact.z<-800&&sea.impact.y===0)
assert.equal(wave.impact.y,2)
const land=run({...jet,x:-690,y:ground(-690,-1090)+10,z:-1090,v:23},0)
assert.equal(land.b.landHits,1);assert.equal(land.impact.kind,'dust')
const many=battle()
for(let n=0;n<80;n++)breakup(many,{...jet,id:n})
assert.equal(many.pieces.length,maxBodies)
const b=battle(0),f=launch(),s=stick()
for(let i=0;i<1800;i++){
 const input={gun:i<72,gas:-1,bank:0,boost:false,pitch:0,rudder:0}
 direct(s,f,input,b,dt);advance(f,input,dt);stepBattle(b,f,input,dt)
}
assert.ok(b.seaHits>=1);assert.equal(b.seaHits+b.landHits,b.kills+b.alliedKills+b.lostAllies)
assert.equal(b.kills,1)
assert.ok(!b.pieces.some(p=>p.source===b.lastWreck))
assert.ok(!b.effects.some(e=>e.source===b.lastWreck&&e.kind==='splash'))
// Later AI losses have independent clocks. Isolate the remains until their own expiry.
const existing=new Set(b.pieces.map(p=>p.source))
for(let i=0;i<18*120;i++){
 const input={gun:false,gas:-1,bank:0,boost:false,pitch:0,rudder:0}
 if(!b.respawn){direct(s,f,input,b,dt);advance(f,input,dt)}
 stepBattle(b,f,input,dt)
}
assert.ok(!b.pieces.some(p=>existing.has(p.source)))
assert.ok(!b.effects.some(e=>existing.has(e.source)&&e.kind==='splash'))
console.log('Breakup, momentum, land vs wave contact, cap and cleanup passed',sea.contact)
