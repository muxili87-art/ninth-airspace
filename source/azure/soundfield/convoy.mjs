// Fictional glide rounds. The deck and the visible payload share one simulation clock.
const gravity=9.81
export const calls=['潮声','长风','远潮']
export function fleetStart(){
 return [-1710,-3890,-6240].map((z,k)=>({
  x:[-180,165,-170][k],y:0,z:z+108*k,v:6,h:0,team:0,id:40+k,kind:'ship',
  protected:true,hp:2,name:calls[k],deck:k===2?19:9
 }))
}
export function drop(b,a,ship){
 const y=a.y-2,t=Math.sqrt(2*Math.max(1,y-ship.deck)/gravity)
 const range=Math.hypot(ship.x-a.x,ship.z-a.z)
 a.eta=Math.max(0,(range-72*t)/(a.v-ship.v))
 if(a.eta>0)return
 a.bombed=true
 const dx=(ship.x-a.x)/t,dz=(ship.z-a.z)/t-ship.v
 b.payloads.push({ship,x:a.x,y,z:a.z,dy:0,dx,dz,h:Math.atan2(dx,-dz),left:t,side:a.x<ship.x?-1:1})
 b.dropped++
}
export function closest(b){
 let threat
 for(const q of b.payloads)if(!q.decoy&&q.left>0&&(!threat||q.left<threat.left))threat=q
 return threat
}
export function coverStatus(q,f){
 if(!q||q.left<.95)return '来不及干扰'
 if(Math.hypot(q.ship.x-f.x,q.ship.z-f.z)>390)return '接近至 390 m'
 if(f.y>115)return '降至 115 m'
 return ''
}
export function distract(b,f){
 const q=closest(b)
 if(!q||coverStatus(q,f))return false
 q.decoy=true
 q.dx+=q.side*47
 q.h=Math.atan2(q.dx,-q.dz)
 return true
}
function splash(b,q,y,strength){
 const horizontal=q.kind==='ship'?0:Math.hypot(q.dx,q.dz)
 const vertical=q.kind==='ship'?2.3*(b.time-q.sunk):Math.abs(q.dy)
 b.effects.push({kind:'splash',horizontal,vertical,x:q.x,y,z:q.z,life:3.4,max:3.4,age:0,h:q.h,main:true,trail:[],strength})
}
export function convoyStep(b,dt,sea,say){
 for(const ship of b.ships){
  if(ship.hp)ship.z-=ship.v*dt
  else if(ship.sunk){
   const t=b.time-ship.sunk
   ship.y=-Math.min(125,1.15*t*t)
   ship.list=Math.min(1,t*.145)
   if(t>2&&!ship.plume){ship.plume=true;splash(b,ship,0,2.35)}
  }
 }
 for(let j=b.payloads.length-1;j>=0;j--){
  const q=b.payloads[j],s=q.ship
  q.left-=dt;q.x+=q.dx*dt;q.z+=q.dz*dt
  q.y+=(q.dy-gravity*dt*.5)*dt;q.dy-=gravity*dt
  if(q.y>s.deck)continue
  if(s.hp&&Math.abs(q.x-s.x)<(s.id===42?40:14)&&Math.abs(q.z-s.z)<(s.id===42?145:55)){
   s.hp--;b.fleet=Math.round(b.ships.filter(v=>v.hp).length*100/3)
   if(!s.hp)s.sunk=b.time
   b.effects.push({kind:'fire',size:1.7,seed:q.x,vx:0,vy:0,vz:0,life:3.2,max:3.2,x:q.x,y:s.deck,z:q.z,h:q.h,v:0})
   say(b,s.name+(s.hp?'号中弹 · 仅剩一次机会':'号失守'))
  }else{
   const surface=sea?sea(q.x,q.z,b.time):0
   if(q.y>surface)continue
   splash(b,q,surface,1.6)
   if(q.decoy){b.diverted++;b.score+=250;say(b,s.name+'号 · 诱偏成功  +250')}
  }
  b.payloads.splice(j,1)
 }
}
