import assert from 'node:assert/strict'
import {rotation,types} from './rotation.mjs'
import {battle,launch,stepBattle} from './battle.mjs'
let seed=34,raw=null
const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
globalThis.localStorage={getItem:()=>raw,setItem:(k,v)=>raw=v}
let lastHigh=-1,lastLow=-1
for(let i=0;i<1000;i++){
 const group=[]
 for(let j=0;j<10;j++){
  const r=rotation(rand),id=r.peek(2),n=10*i+j
  assert.equal(rotation(rand).peek(2),id)
  if(id===3){assert.ok(n-lastHigh<=14);lastHigh=n}
  if(id===4){if(lastLow>=0)assert.ok(n-lastLow>=5);lastLow=n}
  group.push(id);r.commit()
 }
 assert.deepEqual(group.sort(),[2,2,2,2,2,2,2,2,3,4])
}
raw='{"high":0,"low":1,"index":0}'
const b=battle(0,[],0,1,false,true),f=launch(1)
b.rotation=rotation(rand);b.baseJet=1;b.zone.rotations=[]
const tick=()=>stepBattle(b,f,{},1/120)
for(const id of [3,4,1]){
 const before=raw
 f.shield=0
 b.missiles.push({x:f.x,y:f.y,z:f.z,shooter:77,h:0,pitch:0,v:1,life:3,damage:200,target:f})
 tick();assert.equal(b.nextJet,id);assert.ok(b.respawn>2);assert.equal(raw,before)
 for(let j=0;j<300&&b.respawn;j++)tick()
 assert.equal(f.type,id);assert.equal(f.hp,types[id].hp);assert.equal(f.turn,types[id].turn)
}
assert.deepEqual(b.zone.rotations,[3,4,1])
raw='invalid'
assert.ok(rotation(rand).peek(0)>=0)
delete globalThis.localStorage
const fallback=rotation(rand)
assert.equal(fallback.local,false);fallback.commit();assert.equal(fallback.position,2)
console.log('10000 assignments and three sector respawns passed')