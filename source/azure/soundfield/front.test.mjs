import assert from 'node:assert/strict'
import {battle,launch,stepBattle} from './battle.mjs'
import {advance,wrap} from './flight.mjs'
import {stick,direct,mouse} from './director.mjs'
import {lead} from './pursuit.mjs'
function run(op,help){
 const b=battle(op),f=launch(),s=stick()
 let support=false,weak=false,joined=false,loss=false
 for(let n=0;n<7200;n++){
  const a=b.bots.find(q=>q.prey!=null&&q.hp&&b.bots.some(t=>t.hp&&t.id===q.prey))
  let fire=false
  if(help&&a&&!b.respawn){
   const q=lead(f,a,Math.hypot(f.x-a.x,f.y-a.y,f.z-a.z))
   if(n%8===0){
    const dx=wrap(Math.atan2(q.x-f.x,f.z-q.z)-(s.h??f.h))
    const dy=Math.atan2(q.y-f.y,Math.hypot(q.x-f.x,q.z-f.z))-s.p
    mouse(s,f,66,Math.min(100,Math.max(-100,dx*960)),Math.min(100,Math.max(-100,-dy*960)),800)
   }
   fire=Math.abs(wrap(Math.atan2(q.x-f.x,f.z-q.z)-f.h))<.035&&!b.hot
  }
  const i={gas:0,boost:false,rudder:0,pitch:0,bank:0,gun:fire}
  if(!b.respawn){direct(s,f,i,b,1/120);advance(f,i,1/120)}
  stepBattle(b,f,i,1/120)
  for(const jet of b.bots){
   assert.ok(Number.isFinite(jet.x+jet.y+jet.z))
   if(jet.rescued){
    joined=true
    if(jet.gun>0)support=true
   }
   if(jet.dest&&jet.hp<=74)weak=true
   if(jet.prey!=null&&jet.state!=='截击友军'&&b.lostAllies)loss=true
  }
 }
 console.log({op,help,joined,support,loss,weak,saved:b.saved,kills:b.kills,allied:b.alliedKills,lost:b.lostAllies,aa:b.aaHits})
 if(help){assert.ok(joined&&support&&b.saved>0&&b.kills>=b.saved)}
 else{
  assert.ok(loss&&b.lostAllies===3&&b.saved===0&&b.kills===0)
  if(op===1)assert.ok(weak&&b.aaHits>12&&b.ships.every(s=>!s.hp))
 }
}
run(0,false);run(1,false);run(0,true)
