import assert from 'node:assert/strict'
import {horizon} from './horizon.mjs'
import {battle,launch,stepBattle} from './battle.mjs'
import {advance} from './flight.mjs'
import {stick,direct} from './director.mjs'
import {intent} from './pursuit.mjs'
const f=launch(),b=battle(0),s=stick()
const a={...b.bots[3],h:0,skill:2,age:7,x:f.x+620,y:180,z:f.z-50,side:1}
intent(b,a,f,622,1,1/30)
assert.equal(a.state,'横切拦截')
a.skill=3
assert.ok(intent(b,a,f,622,1,1/30).alt>f.y+180)
assert.equal(a.state,'爬升占位')
a.y=f.y+128;a.x=f.x+250
assert.equal(intent(b,a,f,286,1,1/30).alt,f.y)
assert.equal(a.state,'俯冲突击')
let peak=0,peakDots=0,smoke=0
const i={gas:0,boost:false,bank:0,rudder:0,pitch:0}
for(let n=0;n<7200;n++){
 if(!b.respawn){direct(s,f,i,b,1/120);advance(f,i,1/120)}
 stepBattle(b,f,i,1/120)
 if(n%12)continue
 const before=b.bots.length
 let size=0,particles=0
 for(const low of [false,true]){
  let planes=0,dots=0
  horizon(b,f,low,(x,y,z,r)=>{assert.ok(Number.isFinite(x+y+z+r));dots++;if(r<0)smoke++},(x,y,z,h,p,r,t,fade)=>{
   assert.ok(Number.isFinite(x+y+z+h+p+r)&&fade>=0&&fade<=1);planes++
  })
  if(low){assert.equal(planes,size);assert.ok(dots<=particles)}
  size=planes;particles=dots;peak=Math.max(peak,size);peakDots=Math.max(peakDots,dots)
 }
 assert.equal(b.bots.length,before)
}
assert.ok(smoke&&peak>=3&&peak<=15&&peakDots<550)
console.log({peak,peakDots,smoke})
