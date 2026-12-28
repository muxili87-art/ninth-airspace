import assert from 'node:assert/strict'
import {WaterPhysics} from './interaction.mjs'
const w=new WaterPhysics({image:{width:2,data:new Uint8Array(16).fill(128)}})
w.move(0,0)
w.pulse(0,0,1)
assert.ok(Math.abs(w.rate.reduce((x,y)=>x+y,0))<1e-6)
const solve=n=>{for(let i=0;i<n;i++)w.solve(1/60)}
solve(36)
assert.ok(Math.abs(w.h[4])>.0001)
const peak=()=>w.h.reduce((x,y)=>Math.max(x,Math.abs(y)),0)
const before=peak()
w.move(30,0)
assert.equal(peak(),before)
solve(600)
assert.ok(peak()<.01*before)
w.reset()
const f={x:0,z:0,y:15,h:0,pitch:0,roll:.55,time:0,v:100}
w.move(0,0)
w.emit(f,.01,false)
assert.ok(w.particles.length>0 && w.particles.every(p=>p.x>0))
w.reset()
f.y=7;f.roll=0;f.v=70
for(let i=0;i<360;i++){
 f.time+=1/120;f.z=-f.time*f.v;w.step(f,1/120,true)
}
assert.ok(w.hits>0 && peak()>0 && w.particles.length<=1400)
console.log('Splash impacts',w.hits)
f.y=55
w.step(f,1/60,true)
assert.ok(peak()>0)
for(let i=0;i<200;i++)w.step(f,1/60,true)
assert.ok(!w.visible && peak()===0 && !w.particles.length)
console.log('Water tests passed')
