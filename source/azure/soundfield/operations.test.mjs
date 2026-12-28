import assert from 'node:assert/strict'
import {conditions,operations,objective} from './operations.mjs'
import {battle,launch,stepBattle} from './battle.mjs'
import {roster} from './roster.mjs'
import {cloudSampler} from './airflow.mjs'
import {advance} from './flight.mjs'
import {stick,direct} from './director.mjs'
const storage=new Map()
globalThis.localStorage={getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)}
const ops=operations(),pilot=roster(),dt=1/120
for(const mode of [1,2]){
 ops.select(mode)
 for(let op=0;op<3;op++){
  const side=ops.side(op)
  const match=()=>({...battle(op,[],mode,side),over:true,success:true,below:3,skim:10,support:6,saved:2,streak:7})
  const b=match()
  assert.ok(objective(b).done)
  ops.finish({...b,over:false});assert.equal(ops.side(op),side)
  ops.finish(b);assert.equal(ops.side(op),-side)
  assert.equal(b.extra,60)
  const xp=pilot.xp
  pilot.finish(b);ops.finish(b);pilot.finish(b)
  assert.equal(pilot.xp,xp+200)
  assert.equal(operations().entry(op).runs,1)
  const again=match();ops.finish(again);assert.equal(again.extra,0)
  assert.equal(ops.side(op),-side)
  ops.finish({...match(),side:-side});assert.equal(ops.side(op),side)
 }
}
assert.equal(operations().total(),6)
const volume={data:new Uint8Array(8).fill(255),width:2}
for(const w of conditions){
 const c=cloudSampler(volume,w),f=launch()
 f.y=182+w.shift;assert.equal(c(f),0)
 f.y+=55;assert.ok(c(f)>.6)
}
function seek(range,cloud,mode=1){
 const b=battle(0,[],mode),f=launch()
 f.cloud=cloud
 const m={x:f.x,y:f.y,z:f.z+range,h:0,pitch:0,v:120,target:f,life:3,damage:5}
 b.missiles.push(m)
 for(let i=0;i<48;i++)stepBattle(b,f,{},dt)
 return [b.cloudEscapes,m.target===null]
}
assert.deepEqual(seek(600,.8),[1,true])
for(const args of [[600,.4],[600,.8,0],[185,.8]])assert.deepEqual(seek(...args),[0,false])
const winds=[]
for(const mode of [1,2])for(const side of [1,-1])for(let op=0;op<3;op++){
 const b=battle(op,[],mode,side),f=launch(),s=stick()
 f.wind=-conditions[mode].wind*side
 for(let n=0;n<(op===2?10800:7200);n++){
  const i={flare:b.incoming,bank:0,pitch:0,rudder:0,gas:0,boost:false,skim:op===1||op===2&&n>3300&&n<5400}
  if(!b.respawn){direct(s,f,i,b,dt);advance(f,i,dt)}
  if(n===480&&mode===2&&op===0)winds.push(f.slip)
  stepBattle(b,f,i,dt)
  assert.ok(b.bots.length<=26&&Number.isFinite(f.x+f.y+f.z+b.score))
 }
 assert.ok(b.over)
 if(op===1)assert.ok(b.ships.every(q=>q.hp===0))
 if(op===2)assert.ok(b.core&&b.skim>8)
}
assert.ok(winds[0]<-1&&winds[1]>1)
console.log('6 awards, cloud envelope, seeker break, 12 deployment runs and wind reversal passed',winds)
