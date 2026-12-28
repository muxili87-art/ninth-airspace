import {advanceLeg} from './endless.mjs'
import {station} from './signal.mjs'
import {wrap,clamp,approach} from './flight.mjs'
import {clear} from './terrain.mjs'
export const range=(a,z)=>Math.hypot(a.x-z.x,a.z-z.z)
export const inside=(a,z)=>a.hp>0&&a.y<=z.ceiling&&range(a,z)<=z.radius
export function openSector(b,spawn){
 const z=b.zone={site:station(),x:0,z:-1440,radius:800,ceiling:600,owner:0,meter:0,blue:0,red:0,home:0,away:0,held:0,captures:0,swings:0,slots:[]}
 b.remaining=120
 b.ships=[[-210,180],[198,-262],[0,0]].map(([x,d],j)=>({x,y:0,z:z.z+d,h:0,hp:1,kind:'ship',id:100+j,carrier:j===2,v:5.5}))
 for(let k=0;k<9;k++)z.slots.push({team:+(k>=4),lane:k<4?k:k-4,next:0})
 reinforce(b,spawn)
}
export function reinforce(b,spawn){
 const z=b.zone
 for(const a of b.bots)if(!a.hp)z.slots[a.slot].next=b.time+5.5
 b.bots=b.bots.filter(a=>a.hp)
 for(let j=0;j<9;j++){
  const slot=z.slots[j]
  if(slot.next>b.time)continue
  const {team,lane}=slot
  const side=team?-1:1
  const x=[-248,192,-120,95,0][lane]*b.side
  const start=team?Math.PI:0
  const a=spawn(b,{...z,h:0},team?'jet':'ally',x,-side*(980+lane*83),151+lane*39,start)
  a.slot=j;a.lane=lane;a.v=124;a.side=x<0?-1:1
  a.circle=lane%2?1:-1
  if(team){
   const rank=lane===4||(b.endless?.leg>=3&&lane===2)||(b.endless?.leg>=6&&lane===0)?2:1
   a.skill=rank;a.rank=rank===2?'elite':'line'
   a.hp=a.max=rank===2?90:65
  }else a.hp=a.max=65
  slot.next=Number.MAX_SAFE_INTEGER
 }
}
export function control(b,f,dt){
 const z=b.zone
 const speed=b.endless?5.5*Math.exp(-b.time/180):5.5
 z.z-=speed*dt
 for(const ship of b.ships){ship.v=speed;ship.z-=speed*dt}
 z.present=inside(f,z)
 const contest=z.present&&!z.patrol
 let blue=+contest,red=0
 for(const q of b.bots)if(inside(q,z)){if(q.team)red++;else blue++}
 z.home=blue;z.away=red
 const o=b.endless?.order
 z.link=!!(o&&!o.hunt&&b.bots.some(a=>a.id===o.id&&inside(a,z)&&a.y<130))
 if(z.link)red++
 const diff=blue-red
 if(diff){
  const old=z.owner
  z.meter=clamp(z.meter+Math.sign(diff)*dt*Math.min(2,1+.45*(Math.abs(diff)-1))/5,-1,1)
  if(old*z.meter<=0)z.owner=0
  if(Math.abs(z.meter)>=1-1e-8)z.owner=Math.sign(z.meter)
  if(z.owner&&old!==z.owner){
   if(z.owner>0&&contest)z.captures++
   if(z.previous&&z.previous!==z.owner)z.swings++
   z.previous=z.owner
   b.notice=z.owner>0?'空域夺取 · 开始计分':'敌军控制 · 进入空域反夺'
   b.until=b.time+1.6
  }
 }
 if(z.owner===1&&blue){
  z.blue+=dt
  if(contest){z.held+=dt;b.score+=dt*12}
 }
 if(z.owner===-1&&red)z.red+=dt
 if(b.endless){advanceLeg(b,f);return}
 if(!b.remaining||b.remaining<1e-7||Math.max(z.blue,z.red)>=60-1e-7){
  b.over=true;z.tie=Math.abs(z.blue-z.red)<.001
  b.success=!z.tie&&z.blue>z.red
 }
}
// Patrol pilots enter from opposing sides and fight other aircraft, even when the player leaves.
export function patrol(b,a,f,dt,hit){
 const z=b.zone,r=range(a,z)
 const radial=Math.atan2(a.x-z.x,z.z-a.z)
 const relay=b.endless?.order?.id===a.id&&!b.endless.order.hunt
 const orbit=radial+a.circle*(Math.PI/2+Math.atan2(r-(relay?495:305+64*a.lane),240))
 let yaw=orbit,alt=relay?85:160+42*a.lane
 if(r>710)yaw=radial+Math.PI
 const d=range(f,a)
 if(!relay&&a.team&&!a.lost&&f.hp&&r<970&&d<740){
  const aim=wrap(Math.atan2(f.x-a.x,a.z-f.z)-a.h)
  if(Math.abs(aim)<.55)return null
 }
 if(a.gun<=0&&r<1050){
  let best=690,target=null
  for(const q of b.bots){
   if(q.team===a.team||!q.hp||q.assist>b.time||q.id===b.task?.enemy||q===b.mark||q===b.target)continue
   const gap=range(a,q)
   if(gap>best||Math.abs(q.y-a.y)>115||Math.abs(wrap(Math.atan2(q.x-a.x,a.z-q.z)-a.h))>.34)continue
   if(clear(a,q)){target=q;best=gap}
  }
  if(target){a.gun=.48;hit(target)}
  else a.gun=.12
 }
 a.v=approach(a.v,r>710?153:117,1.7,dt)
 return {desired:wrap(yaw-a.h)*1.7,limit:.76,alt}
}
