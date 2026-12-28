import {ground,fields,cells,clear} from './terrain.mjs'
import {battle} from './battle.mjs'
import {fleetStart} from './convoy.mjs'
import assert from 'node:assert/strict'
let tests=0
for(const {x,z,w,d,values:v} of fields){
 const s=cells+1
 for(let j=0;j<cells;j+=3)for(let i=0;i<cells;i+=3){
  const n=j*s+i
  for(const [a,b,y] of [[.25,.75,(v[n]+v[n+s+1]+2*v[n+s])/4],[.75,.25,(v[n]+v[n+s+1]+2*v[n+1])/4]]){
   const X=x+w*(2*(i+a)/cells-1),Z=z+d*(2*(j+b)/cells-1)
   const h=ground(X,Z)
   if(fields.some(f=>f.values!==v&&Math.abs(X-f.x)<f.w&&Math.abs(Z-f.z)<f.d))continue
   assert.ok(Math.abs(Math.max(0,y)-h)<1e-6)
   tests++
  }
 }
 assert.ok(!clear({x,z:z+d,y:60},{x,z:z-d,y:60}))
 assert.ok(clear({x,z:z+d,y:350},{x,z:z-d,y:350}))
}
assert.ok(tests>12000)
for(const ship of [...fleetStart(),...battle(0,[],0,1,false,true).ships]){
 for(let t=0;t<120;t+=.25)for(const side of [-1,0,1]){
  const x=ship.x+side*(ship.carrier||ship.id===42?40:14)
  assert.equal(ground(x,ship.z-t*ship.v),0)
 }
}
console.log(tests,'mesh samples, terrain occlusion and sea lanes passed')
