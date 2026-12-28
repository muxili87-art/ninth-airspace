import assert from 'node:assert/strict'
import {battle,launch,stepBattle} from './battle.mjs'
import {advance,wrap} from './flight.mjs'
import {stick,direct,mouse} from './director.mjs'
import {range} from './sector.mjs'
const storage=new Map()
globalThis.localStorage={getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)}
const dt=1/120
function sortie(mode,strike){
 const b=battle(0,[],mode,1,false,true),f=launch(),s=stick(),z=b.zone
 let back=false
 endurance(b);b.rotation=rotation();b.baseJet=0;z.rotations=[]
 for(let n=0;n<108001&&!b.over;n++){
  const a=b.lead,attack=strike&&n<400
  if(range(f,z)>810)back=true
  if(range(f,z)<795)back=false
  if(!attack&&a&&!back&&n%10===0){
   const dx=wrap(Math.atan2(a.x-f.x,f.z-a.z)-(s.h??f.h))
   const dy=Math.atan2(a.y-f.y,Math.hypot(a.x-f.x,f.z-a.z))-s.p
   mouse(s,f,66,Math.min(110,Math.max(-110,dx*960)),Math.min(110,Math.max(-110,-dy*960)),800)
  }
  const i={strike:strike&&n===0,bank:attack&&n<112?-1:0,rudder:0,gas:0,pitch:0,boost:false,skim:!attack&&back,gun:!attack&&b.gunLine&&!b.hot,missile:attack?z.site.lock===1:b.lock===1&&!b.missile,flare:b.incoming}
  if(!b.respawn){direct(s,f,i,b,dt);advance(f,i,dt)}
  stepBattle(b,f,i,dt)
 }
 console.log(b.endless.issued,b.endless.hunts,b.endless.raids,b.time,b.endless.leg,b.kills,b.deaths,b.score,z.site.hp,b.bots.length)
 assert.ok(!b.over&&b.time>=900&&b.endless.leg>=3&&b.kills&&b.score>350)
 assert.ok(!z.site.hp&&!z.rotations.length&&b.bots.length<=9)
 const book=scorebook()
 book.update(b)
 assert.equal(scorebook().last.score,Math.floor(b.score))
 book.update(b,true);book.update(b,true)
 assert.equal(scorebook().list.length,1)
 for(const score of [30,40,20,50,12,9,60]){
  endurance(b);b.score=score;book.update(b,true)
 }
 assert.deepEqual(scorebook().list.slice(1).map(x=>x.score),[60,50,40,30])
 delete globalThis.localStorage
 assert.equal(scorebook().local,false)
}
import {endurance,scorebook} from './endless.mjs'
import {rotation} from './rotation.mjs'
sortie(0,true)
