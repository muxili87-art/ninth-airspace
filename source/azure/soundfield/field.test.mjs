import assert from 'node:assert/strict'
import {bearing,passPoint,attenuation} from './field.mjs'
import {pressure,emit,soundEvent} from './pressure.mjs'
const f={x:0,y:100,z:0,h:0},r={...f,x:100},l={...f,x:-100}
assert.ok(bearing(r,f).pan>.9&&bearing(l,f).pan<-.9)
assert.ok(bearing(r,{...f,h:Math.PI}).pan<-.9)
assert.ok(bearing({...f,z:100},f).hz<bearing({...f,z:-100},f).hz)
assert.ok(attenuation(150,330)>attenuation(850,330))
assert.equal(passPoint({from:l,to:r},f).u,.5)
assert.equal(passPoint({from:r,to:{...f,x:200}},f).u,0)
const b={wavesFX:[],shockId:0,shock:0,time:0}
emit(b,{...f,x:686},1)
b.time=1.99;pressure(b,f,.01);assert.equal(b.shockId,0)
b.time=2;pressure(b,f,.01);assert.equal(b.acoustics[0].x,686)
for(let i=0;i<50;i++)soundEvent(b,{from:l,to:r})
assert.equal(b.acoustics.length,32)
console.log('bearing, distance, fly-by, wavefront and event cap OK')
