import {clear} from './terrain.mjs'
import {clamp,wrap,approach} from './flight.mjs'
const range=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z)
const error=(a,b)=>wrap(Math.atan2(b.x-a.x,a.z-b.z)-a.h)
const value=(a,t)=>range(a,t)+260*Math.abs(error(a,t))-(a.rescued?350:0)
export function readiness(b,f){
 if(b.rival)return {reason:'王牌对决仅限单机'}
 if(b.respawn||!f.hp)return {reason:'等待重新出击'}
 if(b.task)return {recall:true}
 if(b.radio>b.time)return {reason:'僚机归队中，剩余 '+Math.ceil(b.radio-b.time)+' s'}
 const defend=!!b.hunter?.hp
 const t=defend?b.hunter:b.mark||b.target
 if(!t?.team||!t.hp||t.kind!=='jet'||t.lost||range(f,t)>1600){
  return {reason:t?.hp&&t.team&&t.kind==='jet'&&!t.lost?'接近目标至 1,600 m 内':'需要可见的敌方战斗机'}
 }
 let wing=null
 for(const a of b.bots){
  if(a.team||!a.hp||a.distress||a.leave<b.time+3||range(a,t)>1800)continue
  if(!wing||value(a,t)<value(wing,t))wing=a
 }
 if(!wing)return {reason:'暂无可用僚机靠近目标'}
 return {wing,t,defend}
}
export function order(b,f,say){
 const {reason,recall,wing,t,defend}=readiness(b,f)
 if(reason){say(b,reason);return}
 if(recall){b.task=null;say(b,'僚机撤回 · 恢复编队');return}
 b.task={wing:wing.id,enemy:t.id,defend,until:b.time+8,ready:b.time+.32,name:wing.rescued?'援机':wing.side<0?'二号机':'三号机'}
 b.lastWing=wing.id;b.radio=b.time+13;b.calls++
 say(b,b.task.name+(defend?' · 正在回防':' · 正在夹击'))
}
export function dispatch(b,f,say){
 const task=b.task
 if(!task)return
 const a=b.bots.find(q=>q.id===task.wing&&q.hp)
 const t=b.bots.find(q=>q.id===task.enemy&&q.hp)
 if(!a||!t||!f.hp||b.time>task.until||range(a,t)>2100){
  b.task=null
  if(f.hp&&t)say(b,'僚机未能接敌 · 已返航')
  return
 }
 if(t.lost){
  task.obscured??=b.time
  if(b.time-task.obscured>1.3){b.task=null;say(b,'目标丢失 · 僚机返航')}
 }else delete task.obscured
}
// Steering is subject to the same bank, terrain clearance and line-of-sight checks as the other AI.
export function support(b,a,t,dt,shoot){
 const job=b.task
 const d=range(a,t)
 const lead=clamp(d/500,.18,1.2)
 const side=job.defend?0:a.side*Math.min(105,d*.18)
 const x=t.x+Math.sin(t.h)*lead*t.v+side*Math.cos(t.h)
 const z=t.z-Math.cos(t.h)*lead*t.v+side*Math.sin(t.h)
 const yaw=error(a,{x,z})
 const alt=t.y+clamp(d*.065,9,65)
 const speed=Math.abs(yaw)>1.25?88:clamp(t.v+(d-220)*.52,85,218)
 a.v=approach(a.v,speed,2.1,dt)
 const aim=Math.hypot(error(a,t),Math.atan2(t.y-a.y,Math.hypot(t.x-a.x,t.z-a.z))-a.pitch)
 if(!a.gun||a.gun<=0){
  if(d<760&&aim<.24&&!t.lost&&clear(a,t)){
   shoot(a,t)
   a.gun=.34
   job.shots=(job.shots||0)+1
   if(job.shots>=2){
    t.peel=b.time+(job.defend?2.7:1.75)
    t.peelSide=error(t,a)>0?-1:1
    t.assist=b.time+6
    t.commit=0
    b.breaks++;b.task=null
   }
  }
 }
 return {desired:yaw*1.8,limit:1.08,alt}
}
