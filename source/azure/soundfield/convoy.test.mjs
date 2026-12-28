import assert from 'node:assert/strict'
import {battle,launch,stepBattle} from './battle.mjs'
import {advance} from './flight.mjs'
import {stick,direct,mouse} from './director.mjs'
import {closest,coverStatus,convoyStep,fleetStart,drop,distract} from './convoy.mjs'
for(const mode of [0,1,2])for(const side of [1,-1])for(const active of [false,true]){
 const b=battle(1,[1],mode,side),f=launch(),s=stick()
 let observed=false,peak=0
 for(let n=0;n<7200;n++){
  const r=n%2160
  if(r===1056)mouse(s,f,66,0,155,612)
  const q=closest(b)
  const i={bank:0,rudder:0,gas:0,boost:0,pitch:0,skim:r<1056||r>1730,flare:active&&!!q&&!coverStatus(q,f)&&!b.flare}
  if(!b.respawn){direct(s,f,i,b,1/120);advance(f,i,1/120)}
  stepBattle(b,f,i,1/120)
  for(const e of b.effects)if(e.kind==='splash'){
   assert.ok(Number.isFinite(e.horizontal)&&e.horizontal>=0)
   assert.ok(Number.isFinite(e.vertical)&&e.vertical>0)
  }
  peak=Math.max(peak,b.payloads.length)
  if(b.payloads.length&&b.time<13){
   assert.equal(b.ships[0].hp,2);observed=true
  }
 }
 assert.ok(observed&&peak===2&&b.dropped===6&&b.over&&!b.payloads.length)
 assert.equal(b.ships.reduce((sum,q)=>sum+q.hp,0),b.diverted)
 assert.equal(b.success,active)
 if(!active)assert.ok(b.ships.every(q=>q.list>0&&q.plume&&q.y<0))
 console.log(mode,side,active,b.diverted,b.ships.map(s=>s.hp))
}
for(const rate of [30,60,120]){
 const ship=fleetStart()[2],a={x:ship.x+7,y:102,z:ship.z+270,v:78},b={time:0,dropped:0,payloads:[],ships:[ship],effects:[],diverted:0,score:0}
 drop(b,a,ship)
 const q=closest(b)
 assert.ok(a.bombed&&q)
 assert.ok(!distract(b,{...ship,y:150})&&!distract(b,{...ship,x:ship.x+400}))
 while(q.left>1.1){b.time+=1/rate;convoyStep(b,1/rate,null,()=>{})}
 assert.ok(distract(b,ship))
 for(let n=0;n<rate*2;n++)convoyStep(b,1/rate,null,()=>{})
 assert.equal(ship.hp,2)
 assert.ok(b.diverted===1&&b.score===250&&b.effects[0].kind==='splash')
}
