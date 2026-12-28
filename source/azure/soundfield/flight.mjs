import {types} from './rotation.mjs'
import {ground} from './terrain.mjs'
import {wingForces} from './aero.mjs'
import {airflow} from './airflow.mjs'
// Metres, seconds, radians. +X east, -Z north, heading clockwise.
export const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
export const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a))
export const approach=(a,b,k,dt)=>a+(b-a)*-Math.expm1(-k*dt)
export function spawn(){
 return {alpha:.04,q:0,lift:1,authority:1,drag:0,vapor:0,up:0,slip:0,upAccel:0,torque:0,trim:1,load:1,cloud:0,sea:0,x:-218,y:116,z:399,h:.23,pitch:0,roll:0,rr:0,pr:0,yaw:0,v:92,throttle:.34,boost:0,elevator:0,aileron:0,brake:0,rudder:0,time:0,distance:0,warning:''}
}
export function ceiling(x,z){
 const y=ground(x,z)
 return y>0?y+24:0
}
export function advance(f,i,dt,water=0,density=0){
 airflow(f,dt,water,density)
 wingForces(f,dt)
 f.up-=9.81*(1-f.authority)*dt
 f.time+=dt
 f.throttle=clamp(f.throttle+i.gas*dt*.46,0,1)
 f.boost=approach(f.boost,+i.boost,i.boost?1.7:2.5,dt)
 // Deflect on command, unload as the roll stabilises, counter-steer on recovery.
 f.elevator=approach(f.elevator,clamp(i.pitch-.27*f.pr+.14*Math.abs(f.roll),-1,1),11,dt)
 f.aileron=approach(f.aileron,clamp(1.32*i.bank-.83*f.roll+.11*f.rr,-1,1),14,dt)
 f.rudder=approach(f.rudder,i.rudder,9,dt)
 f.brake=approach(f.brake,i.gas<0&&!i.boost?1:0,6,dt)
 const goal=(57+103*f.throttle+f.boost*(214-103*f.throttle))*(types[f.type]?.speed||1)*(f.hp<35?.83:1)
 f.v=clamp(approach(f.v,goal,goal<f.v && f.brake<.05 && f.v>110 ? .52 : .78,dt)-dt*(12*Math.sin(f.pitch)+f.drag+(3.48+Math.max(0,f.v-100)*.054)*f.roll**2+6*f.brake),51,280)
 let bank=i.bank
 // Roll inertia, with auto trim when the stick is centred.
 // In combat, command a turn rate. Bank follows it with a damped roll.
 const authority=i.arcade?1.03:1.13
 const spring=i.arcade?54*i.response:19,damping=i.arcade?13*Math.sqrt(i.response):6.8
 f.rr+=((bank*authority-f.roll)*spring-f.rr*damping+f.torque)*dt
 f.roll=clamp(f.roll+dt*f.rr,-1.23,1.23)
 const turn=i.arcade?bank*combatRate(f.v,f.turn):clamp((f.turn||1)*11.3*f.authority*Math.tan(f.roll)/f.v,-.72,.72)
 f.yaw=approach(f.yaw,turn+i.rudder*.205,i.arcade?(bank?6:9)*i.response:3.65,dt)
 f.h=wrap(f.h+f.yaw*dt)
 const nose=i.pitch
 let rate=Math.abs(nose)>.012?nose*(.86-.00098*f.v):clamp(-f.pitch*1.15,-.45,.45)
 if(i.arcade)rate=i.vertical
 f.pr=approach(f.pr,rate+(i.arcade?.005:.015)*f.upAccel,i.arcade?9*i.response:3.8,dt)
 f.pitch=clamp(f.pitch+f.pr*dt,-1.14,1.28)
 // Sweep the projected flight path and reserve room to recover from a dive.
 let floor=7+10.8*Math.abs(Math.sin(f.roll))+water,guard=floor,limit=-1.14
 const east=Math.sin(f.h),south=-Math.cos(f.h)
 for(let t=0;t<=2.01;t+=.10){
  const ahead=f.v*t*Math.cos(f.pitch)
  const obstacle=ceiling(f.x+east*ahead,f.z+south*ahead)
  if(t>0&&obstacle<=floor)continue
  const min=Math.max(floor,obstacle)
  const safe=Math.atan2(min-f.y,Math.max(1,f.v*(t+.28)))-.015*t
  if(safe>limit){limit=safe;guard=min}
  if(t===0)floor=min
 }
 const clearance=f.y-floor
 limit=Math.max(limit,-Math.sqrt(Math.max(0,1.7*clearance/f.v)))
 f.warning=''
 if(f.pitch<limit&&limit>-.96){
  if(nose<-.03||f.pitch<-.08||limit>.015)f.warning=guard>22?'地形避让':'低空保护'
  f.pitch=approach(f.pitch,limit,12,dt)
  f.pr=Math.max(f.pr,-.015)
 }
 const ds=f.v*dt,run=Math.cos(f.pitch)*ds
 f.x+=east*run-south*f.slip*dt;f.z+=south*run+east*f.slip*dt
 f.y+=Math.sin(f.pitch)*ds+f.up*dt;f.distance+=ds
 floor=Math.max(floor,ceiling(f.x,f.z))
 if(f.y<floor){f.y=floor;f.up=Math.max(0,f.up);f.pitch=Math.max(f.pitch,0);f.pr=Math.max(f.pr,0)}
}

// Gameplay envelope, in radians per second. Boost trades agility for speed.
export function combatRate(v,turn=1){
 return clamp(.73-Math.abs(v-108)*.00175,.44,.73)*Math.sqrt(turn)
}
