import {ground} from './terrain.mjs'
export const maxBodies=18
export function airframe(a){
 return a.kind==='heavy'?'heavy':a.rank==='drone'?'drone':a.skill>=2?'elite':'line'
}
export function breakup(b,a){
 if(!['jet','heavy','ally'].includes(a.kind))return
 const type=airframe(a),span=type==='heavy'?12:type==='drone'?4.1:5
 const ch=Math.cos(a.h),sh=Math.sin(a.h),cp=Math.cos(a.pitch),sp=Math.sin(a.pitch)
 const cr=Math.cos(a.roll),sr=Math.sin(a.roll),hit=a.wing||((a.id%2)?1:-1)
 while(b.pieces.length>maxBodies-3)b.pieces.shift()
 // Frame at separation. Momentum from internal rupture cancels across the three masses.
 const x=cr*ch+sr*sp*sh,y=-sr*cp,z=cr*sh-sr*sp*ch
 const ux=sr*ch-cr*sp*sh,uy=cr*cp,uz=sr*sh+cr*sp*ch
 const yaw=a.yaw??a.roll*.57,bank=a.rr||0,pitch=a.pr||0
 const impulse=a.part==='引擎'?17:a.wing?12:14
 const vx=sh*cp*a.v,vy=sp*a.v,vz=-ch*cp*a.v
 for(const side of [0,-1,1]){
  const offset=span*side,damaged=side===hit
  const spread=side?side*impulse*(damaged?1.5:.85):-hit*impulse*.65/6
  const normal=side?(damaged?-8:5):.5
  const spin=bank+(side?side*(damaged?5.2:2.8):hit*1.36)
  b.pieces.push({x:a.x+x*offset,y:a.y+y*offset,z:a.z+z*offset,
   dx:vx+spread*x+normal*ux+offset*(-yaw*z+bank*y),
   dy:vy+spread*y+normal*uy+offset*(-bank*x-pitch*z),
   dz:vz+spread*z+normal*uz+offset*(yaw*x+pitch*y),
   h:a.h,pitch:a.pitch,roll:a.roll,spin,yaw:yaw+spin*.16,tumble:pitch+spin*.39,
   source:a.id,course:a.h,mass:side?1:6,offset,side,type,age:0,trail:[],next:0})
 }
}
export function debrisStep(b,dt,sea){
 let count=0
 for(const p of b.pieces){
  p.age+=dt
  if(p.age>14)continue
  const wind=p.y>0?(b.mode===2?-4.6*(b.side||1):0):0
  const speed=Math.hypot(p.dx-wind,p.dy,p.dz)
  // Thin wing panels present much more area when broadside to the airflow.
  const sh=Math.sin(p.h),ch=Math.cos(p.h),cp=Math.cos(p.pitch),sp=Math.sin(p.pitch)
  const cr=Math.cos(p.roll),sr=Math.sin(p.roll)
  const normal=(p.dx-wind)*(sr*ch-cr*sp*sh)+p.dy*cr*cp+p.dz*(sr*sh+cr*sp*ch)
  const k=p.side?.0022*speed+.006*Math.abs(normal):.00088*speed+.0013*Math.abs(normal)
  const drag=1/(1+k*dt)
  p.dx=wind+(p.dx-wind)*drag;p.dz*=drag;p.dy=p.dy*drag-9.81*dt
  const oldY=p.y
  p.x+=p.dx*dt;p.y+=p.dy*dt;p.z+=p.dz*dt
  const damping=Math.exp(-dt*(.067+.48*k))
  p.spin*=damping;p.yaw*=damping;p.tumble*=damping
  p.roll+=p.spin*dt;p.h+=p.yaw*dt
  p.pitch+=p.side?p.tumble*dt:(Math.atan2(p.dy,Math.hypot(p.dx,p.dz))-p.pitch)*dt*1.6
  if(!p.side&&p.source===b.lastWreck&&p.age>.24&&!p.sections){
   const c=Math.cos(p.pitch),s=Math.sin(p.pitch)
   p.sections=[-1,1].map(sign=>{
    const offset=sign*(p.type==='heavy'?10:5.2)
    const x=-Math.sin(p.h)*c,y=-s,z=Math.cos(p.h)*c
    return {sign,offset,age:0,x:p.x+x*offset,y:p.y+y*offset,z:p.z+z*offset,
     dx:p.dx+x*sign*18+sign*12,dy:p.dy+sign*16,dz:p.dz+z*sign*18,
     pitch:p.pitch,roll:-p.roll,h:p.h}
   })
  }
  if(p.sections)for(const q of p.sections){
   q.age+=dt
   const braking=1/(1+dt*(q.sign>0?.98:.43))
   q.dx*=braking;q.dy=q.dy*braking-9.81*dt;q.dz*=braking
   q.x+=q.dx*dt;q.y+=q.dy*dt;q.z+=q.dz*dt
   q.pitch+=dt*2.7*q.sign;q.roll+=dt*(q.sign>0?4.3:-1.7);q.h+=dt*q.sign*.68
   if(q.y<340&&q.y<ground(q.x,q.z))q.y=-100
  }
  const land=p.y<340?ground(p.x,p.z):0
  const surface=land>0?land:p.y<9&&sea?sea(p.x,p.z,b.time):0
  if(p.y<=surface){
   const late=Math.min(dt,Math.max(0,(surface-p.y)/Math.max(.01,-p.dy)))
   if(oldY>surface){p.x-=p.dx*late;p.z-=p.dz*late}
   const water=land<=0
   const life=water?3.4:2.15
   const strength=(p.side?.48:1)*(p.type==='heavy'?1.38:1)*Math.min(1.22,Math.hypot(p.dx,p.dy,p.dz)/66)
   b.effects.push({source:p.source,course:p.course,kind:water?'splash':'dust',life,max:life,x:p.x,y:surface,z:p.z,
    vertical:Math.max(0,-p.dy),horizontal:Math.hypot(p.dx,p.dz),h:Math.atan2(p.dx,-p.dz),strength,main:!p.side,trail:p.trail,age:p.age})
   if(!p.side){if(water)b.seaHits++;else b.landHits++}
   continue
  }
  if(p.age>=p.next){
   if(p.trail.length>=26)p.trail.shift()
   p.trail.push({x:p.x,y:p.y,z:p.z,t:p.age});p.next+=.05
  }
  b.pieces[count++]=p
 }
 b.pieces.length=count
}
