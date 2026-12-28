import {battle,launch,stepBattle} from './battle.mjs'
import {advance} from './flight.mjs'
import {stick,direct} from './director.mjs'
import assert from 'node:assert/strict'
function test(mode){
 const dt=1/120,b=battle(),f=launch(),s=stick(),phases=new Set()
 let first=null,peak=0,fx=0,incoming=false
 for(let n=0;n<10800;n++){
  const t=n/120,active=mode===2
  const i={gas:0,bank:0,rudder:0,pitch:0,boost:0,gun:mode>0,missile:active&&n%390===0,
   cycle:active&&n%120===0&&[6,14,26,49,55,67,75,76,79,85].includes(t),
   thermal:active&&(t===61||t===76),flare:active&&b.incoming,skim:active&&t>=29&&t<42}
  if(!b.respawn){direct(s,f,i,b,dt);advance(f,i,dt)}
  stepBattle(b,f,i,dt)
  phases.add(b.phase)
  incoming||=b.incoming>0
  if(b.kills&&!first)first=t
  peak=Math.max(peak,b.bots.length)
  fx=Math.max(fx,b.effects.length)
  assert.ok(Number.isFinite(f.x+f.y+f.z+f.h+b.score))
 }
 console.log({mode,first,peak,fx,kills:b.kills,loss:b.deaths,score:b.score,skim:b.skim,support:b.support,core:b.core.hp})
 assert.ok(b.over&&b.remaining===0&&phases.size===8&&peak<=26&&b.ships.length&&incoming)
 if(!mode)assert.ok(!b.kills&&!b.success&&b.deaths>0)
 else assert.ok(first<5)
 if(mode===1)assert.ok(b.kills<=3&&!b.success&&b.shots<90)
 if(mode===2)assert.ok(b.kills>=6&&b.skim>0)
}
for(let n=0;n<=2;n++)test(n)
