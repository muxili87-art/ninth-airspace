import assert from 'node:assert/strict'
import {advance,spawn} from './flight.mjs'
import {cloudSampler} from './airflow.mjs'
const full=cloudSampler({width:2,data:new Uint8Array(8).fill(255)})
const clear=cloudSampler({width:2,data:new Uint8Array(8)})
const idle={bank:0,pitch:0,gas:0,boost:false,rudder:0}
function run(y,v,sample,bank=0){
 const f={...spawn(),x:5000,y,v,throttle:(Math.min(v,160)-57)/103}
 let roll=0,slip=0
 for(let n=0;n<360;n++){
  advance(f,{...idle,boost:v>160,bank},1/120,0,sample(f))
  roll=Math.max(roll,Math.abs(f.roll));slip=Math.max(slip,Math.abs(f.slip))
  assert.ok(Number.isFinite(f.y)&&f.y>=7)
 }
 return {f,roll,slip}
}
const calm=run(250,240,clear),cloud=run(250,240,full)
assert.equal(calm.roll,0)
assert.equal(run(600,240,full).slip,0)
assert.ok(cloud.roll>.01 && cloud.slip>.3 && Math.abs(cloud.f.y-calm.f.y)>.1)
assert.deepEqual(cloud,run(250,240,full))
const skim=run(9,240,clear),slow=run(9,80,clear)
assert.ok(skim.slip>slow.slip && skim.roll>slow.roll)
const turn=run(600,240,clear,1).f
assert.ok(turn.load>1.9 && turn.v<calm.f.v-5)
const heading=turn.h
for(let i=0;i<36;i++)advance(turn,idle,1/120)
assert.ok(turn.roll>.4 && turn.h>heading)
for(let i=0;i<420;i++)advance(turn,idle,1/120)
assert.ok(Math.abs(turn.roll)<.01 && Math.abs(turn.yaw)<.01)
console.log('airflow and turn recovery passed')
