import assert from 'node:assert/strict'
import {launch,battle,stepBattle} from './battle.mjs'
import {stick,direct,mouse} from './director.mjs'
import {advance} from './flight.mjs'
import {range} from './sector.mjs'
const dt=1/120
for(let type=0;type<5;type++)for(const side of [-1,1]){
 const f=launch(type),b=battle(0,[],0,side,false,true),s=stick()
 f.x*=side
 const tick=(input={})=>{
  const i={skim:true,gas:0,pitch:0,bank:0,rudder:0,boost:false,...input}
  direct(s,f,i,b,dt);advance(f,i,dt);stepBattle(b,f,i,dt)
 }
 let min=1e6,max=0
 for(let n=0;n<3600;n++){
  f.shield=5;tick()
  if(n>1500){
   const r=range(f,b.zone)
   min=Math.min(min,r);max=Math.max(max,r)
   assert.ok(b.zone.present&&s.orbiting)
  }
 }
 console.log(type,side,Math.round(min),Math.round(max),f.hp)
 assert.ok(min>250&&max<600)
 assert.equal(b.shots,0);assert.equal(b.zone.held,0);assert.equal(b.zone.captures,0)
 mouse(s,f,66,50,4,700)
 const h=s.h
 tick();assert.equal(s.orbiting,false);assert.equal(s.h,h);assert.equal(b.zone.patrol,false)
 tick();assert.equal(s.orbiting,false)
 tick({skim:false});tick();assert.ok(s.orbiting)
 tick({bank:1});tick();assert.equal(s.orbiting,false)
 tick({skim:false});tick();assert.ok(s.orbiting)
 tick({boost:true});assert.equal(s.orbiting,false)
}
