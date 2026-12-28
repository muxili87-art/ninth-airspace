import assert from 'node:assert/strict'
import {spawn,advance} from './flight.mjs'
import {wingForces} from './aero.mjs'
function steady(v,roll,y=120){
 const f={...spawn(),v,roll,y}
 for(let i=0;i<240;i++)wingForces(f,1/120)
 return f
}
const level=steady(240,0),turn=steady(240,1.13),slow=steady(88,1.13)
assert.ok(Math.abs(level.lift-1)<.001 && level.vapor<.012)
assert.ok(turn.lift>2.3 && turn.drag>level.drag && turn.alpha>level.alpha)
assert.ok(turn.vapor>.93 && slow.vapor===0)
assert.ok(steady(240,0,5000).q<level.q && steady(52,1.13,5000).authority<1)
const controls={pitch:0,bank:0,rudder:0,gas:0,boost:true}
const f=spawn()
function fly(duration,bank){
 for(let j=0;j<duration*120;j++)advance(f,{...controls,bank},1/120)
}
fly(2,0);assert.ok(f.vapor<.01)
fly(2,-1);assert.ok(f.vapor>.9)
fly(2,0);assert.ok(f.vapor<.012)
console.log('Lift, induced drag, air density, authority and vapor onset/recovery passed')
