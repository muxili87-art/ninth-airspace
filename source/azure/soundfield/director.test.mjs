import {stick,mouse,direct} from './director.mjs'
import {battle,launch,stepBattle} from './battle.mjs'
import {advance} from './flight.mjs'
import assert from 'node:assert/strict'
function run(input,dx=0,dy=0){
 const f=launch(),b=battle(),s=stick()
 mouse(s,f,66,dx,dy,800)
 for(let n=0;n<120;n++){
  const i={gas:0,rudder:0,bank:0,pitch:0,boost:false,...input}
  direct(s,f,i,b,1/120);advance(f,i,1/120);stepBattle(b,f,i,1/120)
 }
 return f
}
const steer=run({},100,-100)
assert.ok(steer.h>.065&&steer.pitch>.065)
assert.ok(run({bank:-1}).h<-.27)
assert.ok(run({bank:-1,gas:-1}).h<run({bank:-1}).h)
assert.ok(run({dodge:true}).h>.6)
assert.ok(run({boost:true}).v>run({gas:1}).v)
console.log('Aim, brake turn, boost, dodge passed')
