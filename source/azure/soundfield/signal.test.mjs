import assert from 'node:assert/strict'
import {battle,launch,stepBattle} from './battle.mjs'
import {advance,wrap} from './flight.mjs'
import {stick,direct,mouse} from './director.mjs'
import {range} from './sector.mjs'
import {surveillance,selectSite} from './signal.mjs'
import {roster} from './roster.mjs'
import {campaign} from './campaign.mjs'
const storage=new Map()
globalThis.localStorage={getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)}
const dt=1/120
function sortie(mode,strike){
 const b=battle(0,[],mode,1,false,true),f=launch(),s=stick(),z=b.zone
 let back=false
 for(let n=0;n<14410&&!b.over;n++){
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
 console.log(mode,strike,z.site.downAt,z.site.launches,b.kills,b.deaths,z.blue.toFixed(1),z.red.toFixed(1))
 assert.ok(b.over&&b.success)
 assert.equal(z.site.hp===0,strike)
 if(strike)assert.equal(z.site.launches,0)
 const record=roster(),old=record.zone.raids
 record.finish(b);record.finish(b)
 assert.equal(roster().zone.raids,old+Number(strike))
}
const unlocked=()=>roster().zone.raids>=3
const book=campaign(unlocked)
for(const mode of [0,1,2]){
 book.select(4);assert.equal(book.paint,0)
 sortie(mode,true)
}
assert.equal(roster().zone.raids,3)
book.select(4);assert.equal(campaign(unlocked).paint,4)
sortie(0,false)
// Interrupt the scan at the final second, without granting invulnerability.
const b=battle(0,[],0,1,false,true),f=launch(),s=b.zone.site
f.shield=0;f.x=0;f.z=-1680;b.time=12
let fired=0
function scan(t){
 for(let j=0;j<t*120;j++){
  b.time+=dt;surveillance(b,f,dt,()=>fired++)
 }
}
scan(2.5);assert.ok(s.scan>.8)
f.y=90;scan(1);assert.equal(s.scan,0)
f.y=150;b.zone.owner=1;scan(4);assert.equal(fired,0)
b.zone.owner=0;scan(3.1);assert.equal(fired,1)
scan(11);assert.equal(fired,1)
s.hp=0;scan(20);assert.equal(fired,1)
const c=battle(0,[],0,1,false,true),v=launch(),q=c.zone.site
v.h=-.53
for(let n=0;n<120;n++)selectSite(c,v,{strike:n===0},dt)
assert.equal(q.lock,1)
selectSite(c,v,{mark:true},dt)
assert.equal(q.selected,false);assert.equal(q.lock,0)
v.x=q.x;v.z=q.z+50;v.y=q.y
selectSite(c,v,{strike:true},dt)
assert.equal(q.reason,'距离过近')
