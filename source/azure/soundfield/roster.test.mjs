import assert from 'node:assert/strict'
import {roster,types} from './roster.mjs'
import {battle,launch,stepBattle} from './battle.mjs'
import {advance} from './flight.mjs'
import {direct,stick} from './director.mjs'
const data=new Map()
globalThis.localStorage={getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)}
const p=roster()
const sortie=(op,changes={})=>({...battle(op),over:true,success:true,kills:5,...changes})
assert.equal(p.select(1),false)
p.finish(sortie(0,{over:false}))
p.finish(sortie(0,{success:false,kills:0}))
assert.equal(p.xp,0)
const first=sortie(0)
p.finish(first);p.finish(first)
assert.equal(p.xp,100)
assert.equal(p.grade().title,'少尉')
assert.equal(p.select(1),true)
assert.equal(roster().current,1)
assert.equal(p.select(2),false)
for(let i=0;i<3;i++)p.finish(sortie(i,{support:i===1?6:0}))
assert.equal(p.mastered(1),false)
for(let i=0;i<2;i++)p.finish(sortie(1,{support:5}))
assert.equal(roster().mastered(1),true)
assert.equal(p.select(2),true)
assert.equal(roster().current,2)
const speed=[],yaw=[],cruise=[]
for(let type=0;type<3;type++){
 const b=battle(1),f=launch(type),s=stick(),dt=1/120
 for(let n=0;n<1500;n++){
  const i={gas:n<600?1:0,bank:n<120?1:0,rudder:0,pitch:0,boost:false,skim:n>=600}
  direct(s,f,i,b,dt);advance(f,i,dt)
  if(n===119)yaw.push(f.h)
  if(n===599)speed.push(f.v)
 }
 cruise.push(f.v)
 const e=launch(type),match=battle(0)
 for(let n=0;n<80;n++)stepBattle(match,e,{},dt)
 stepBattle(match,e,{missile:true},dt)
 assert.equal(match.missile,types[type].reload)
 e.hp=0;match.respawn=.01
 for(let n=0;n<2;n++)stepBattle(match,e,{},dt)
 assert.equal(e.type,type);assert.equal(e.hp,types[type].hp)
}
assert.ok(speed[1]>speed[0]&&speed[0]>speed[2])
assert.ok(yaw[2]>yaw[0]&&yaw[0]>yaw[1])
assert.ok(Math.max(...cruise)-Math.min(...cruise)<2)
console.log({speed,yaw,cruise})
globalThis.localStorage={getItem(){throw Error()},setItem(){throw Error()}}
const temp=roster()
temp.finish(sortie(0))
assert.ok(!temp.local&&temp.select(1)&&temp.current===1)
