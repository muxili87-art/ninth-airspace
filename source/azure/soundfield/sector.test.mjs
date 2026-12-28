import assert from 'node:assert/strict'
import {roster} from './roster.mjs'
import {control,inside} from './sector.mjs'
const m=battle(0,[],0,1,false,true),p=launch(),zone=m.zone
m.bots=[]
p.z=zone.z
p.y=601
assert.ok(!inside(p,zone))
p.y=600
assert.ok(inside(p,zone))
function hold(seconds){
 for(let n=0;n<seconds*120;n++){
  m.time+=1/120
  control(m,p,1/120)
 }
}
hold(5)
assert.equal(zone.owner,1)
const bogey={hp:1,team:1,x:50,y:200,z:zone.z}
m.bots.push(bogey)
hold(3)
assert.ok(zone.blue>=3&&zone.meter>.999)
p.hp=0
hold(6)
assert.equal(zone.owner,0)
hold(5)
assert.equal(zone.owner,-1)
assert.ok(zone.red>0)
bogey.hp=0
p.hp=50
hold(11)
assert.equal(zone.owner,1)
assert.ok(zone.swings===2&&zone.captures===2)
const storage=new Map()
globalThis.localStorage={getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)}
import {battle,launch,stepBattle} from './battle.mjs'
import {advance,wrap} from './flight.mjs'
import {stick,direct,mouse} from './director.mjs'
import {range} from './sector.mjs'
for(const mode of [0,1,2])for(const run of [0,1,3]){
 const b=battle(0,[],mode,1,false,true),f=launch(),s=stick(),dt=1/120,z=b.zone
 let back=false
 for(let n=0;n<14410&&!b.over;n++){
  const a=b.lead
  if(range(f,z)>810)back=true
  if(range(f,z)<795)back=false
  if(a&&run===3&&!back&&n%10===0){
   const dx=wrap(Math.atan2(a.x-f.x,f.z-a.z)-(s.h??f.h))
   const dy=Math.atan2(a.y-f.y,Math.hypot(a.x-f.x,f.z-a.z))-s.p
   mouse(s,f,66,Math.min(110,Math.max(-110,dx*960)),Math.min(110,Math.max(-110,-dy*960)),800)
  }
  const i={bank:0,rudder:0,gas:0,pitch:0,boost:false,skim:run===1||run>1&&back,gun:run===3&&b.gunLine&&!b.hot,missile:run===3&&b.lock===1&&!b.missile,flare:b.incoming}
  if(!b.respawn){direct(s,f,i,b,dt);advance(f,i,dt)}
  stepBattle(b,f,i,dt)
  if(n%120===0){assert.ok(b.bots.length<=9&&b.ships[2].z===z.z);assert.equal(new Set(b.bots.map(q=>q.slot)).size,b.bots.length)}
 }
 assert.ok(b.over&&b.time<=120.01)
 assert.equal(b.success,run===3)
 const record=roster(),old=record.zone.runs
 record.finish(b);record.finish(b)
 assert.equal(roster().zone.runs,old+1)
 assert.equal(roster().stats[0].mask,0)
 if(run===3)assert.ok(b.kills>0&&z.held>0&&b.xp>=80)
 console.log({mode,run,kills:b.kills,blue:z.blue.toFixed(1),red:z.red.toFixed(1),swings:z.swings})
}
assert.equal(roster().zone.wins,3)
