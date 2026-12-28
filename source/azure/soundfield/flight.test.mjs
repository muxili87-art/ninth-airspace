import {ground,clear,islands} from './terrain.mjs'
import {advance,spawn} from './flight.mjs'
import assert from 'node:assert/strict'
for(const [x,z,w,d] of islands){
 const f={...spawn(),x,z:z+d+50,y:25,v:180}
 assert.ok(!clear(f,{x,z:z-d,y:25}))
 for(let n=0;n<1200;n++){
  advance(f,{bank:0,rudder:0,pitch:-1,gas:0,boost:true},1/120)
  assert.ok(f.y>ground(f.x,f.z))
 }
}
console.log('Island clearance and sight lines passed')
