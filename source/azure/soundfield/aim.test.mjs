import assert from 'node:assert/strict'
import {direct,stick} from './director.mjs'
import {battle,launch} from './battle.mjs'
import {advance} from './flight.mjs'
import {endurance} from './endless.mjs'
function tap(assist,zoom,marked,frames=12,offset=29,reverse=false,lost=false){
 const f=launch(),b=battle(0,[],0,1,false,true),s=stick(),dt=1/120
 endurance(b)
 const a=b.bots.find(q=>q.team)
 a.lost=lost
 b.target=a;b.mark=marked?a:null
 b.lead={x:f.x,y:f.y+offset,z:f.z-600}
 let max=0,total=0,last=0
 for(let n=0;n<120;n++){
  const i={keyboard:true,bank:0,gas:0,pitch:n<frames?1:n===frames&&reverse?-1:0,rudder:0,boost:0,zoom,assist}
  direct(s,f,i,b,dt);advance(f,i,dt)
  if(s.correction){last=n;total+=s.correction}
  max=Math.max(Math.abs(f.h),max)
 }
 assert.ok(max<1e-6&&!b.shots&&!b.hits&&!b.kills)
 assert.ok(last<=frames+39)
 return {pitch:+(f.pitch*180/Math.PI).toFixed(3),miss:Math.round(600*Math.tan(f.pitch)*10)/10,total}
}
const old=tap(undefined,false,false),normal=tap(25,false,false),fine=tap(25,true,false)
console.log({old,normal,fine,light:tap(25,true,true),max:tap(100,true,true)})
assert.ok(normal.pitch<old.pitch&&fine.pitch<normal.pitch*.6)
for(const n of [0,25,50,100]){
 const r=tap(n,true,true)
 assert.ok(r.total<=.014*n/100+1e-9)
 if(n)assert.ok(r.total>0)
 for(const other of [tap(n,true,true,0),tap(n,true,false),tap(n,true,true,12,120),tap(n,true,true,12,29,true),tap(n,true,true,12,29,false,true)])assert.equal(other.total,0)
}
