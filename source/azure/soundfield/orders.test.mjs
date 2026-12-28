import assert from 'node:assert/strict'
import {battle,launch} from './battle.mjs'
import {endurance} from './endless.mjs'
import {control} from './sector.mjs'
import {dispatch,resolveOrder,service} from './orders.mjs'
import {campaign} from './campaign.mjs'
import {cannon,ballistics} from './pursuit.mjs'
import {muzzle} from './mounts.mjs'
import {ground,fields} from './terrain.mjs'
const db=new Map()
globalThis.localStorage={getItem:k=>db.get(k),setItem:(k,v)=>db.set(k,v)}
const f=launch(),b=battle(0,[],0,1,false,true)
endurance(b)
const r=b.endless,career=service()
for(let j=0;j<8;j++){
 b.time=r.next+.01;dispatch(b,f)
 const o=r.order,a=b.bots.find(q=>q.id===o.id)
 assert.equal(o.hunt,j%2===1)
 if(o.hunt)assert.equal(a.skill,3)
 else{
  a.y=85;a.x=0;a.z=b.zone.z
  control(b,f,1/120);assert.ok(b.zone.link)
 }
 const before=b.score
 if(!j){b.time=o.until+.1;dispatch(b,f)}
 else resolveOrder(b,o.id,j===1?7:-1)
 assert.equal(b.score-before,j<2?0:o.hunt?750:550)
 assert.equal(r.order,null)
 career.sync(b);career.sync(b)
 assert.equal(service().qualified(),j===7)
}
assert.equal(career.raids,3);assert.equal(career.hunts,3)
campaign(()=>false,career.qualified).select(5)
assert.equal(campaign(()=>false,service().qualified).paint,5)
for(const side of [-1,1]){
 f.roll=.6;f.h=.23;f.pitch=.04
 b.gun=0;cannon(b,f,{gun:true},1/120)
 const q=b.rounds.at(-1),p=muzzle(f,side)
 assert.equal(q.x,p.x);assert.equal(q.y,p.y);assert.equal(q.z,p.z)
}
for(const land of [false,true]){
 const x=land?fields[0].x:0,z=land?fields[0].z:0
 b.rounds=[{x,y:ground(x,z)+1,z,dy:-1,dx:0,dz:0,serial:1,life:20}]
 ballistics(b,1/120,()=>assert.fail('surface collision'))
 assert.equal(b.effects.at(-1).kind,land?'grit':'spout')
}
console.log('Orders, persistence, gun ports and surface hits passed')
