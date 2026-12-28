import {wrap,clamp} from './flight.mjs'
export const holdTime=205
export function aimWindow(b,f,s,amount,zoom){
 const a=b.target,t=b.lead
 s.proximity=0
 if(amount>0&&a?.hp&&a.team&&!a.lost&&a.kind==='jet'&&t&&!f.warning&&!b.dash&&!b.zone?.site.selected){
  const d=Math.hypot(t.x-f.x,t.z-f.z)
  if(d>55&&d<1000){
   const x=wrap(Math.atan2(t.x-f.x,f.z-t.z)-f.h)
   const y=Math.atan2(t.y-f.y,d)-f.pitch
   s.proximity=clamp((.12-Math.hypot(x,y))/.092,0,1)
   s.verticalError=y
   s.horizontalError=x
  }
 }
 s.precision=(zoom?.46:1)*(1-s.proximity*amount*.67)
}
// Only trim the end of a deliberate vertical approach. Never follow a
// target laterally, grant a firing solution, or sustain hands-off tracking.
export function trimAim(s,f,b,i,dt,axis,amount){
 const a=b.target
 s.correction=0
 if(!s.proximity||!a||b.mark!==a||i.mark||i.priority||i.cycle||i.skim||i.bank||i.rudder||
    Math.abs(s.horizontalError)>.048||Math.abs(s.verticalError)>.06){
  s.trimLeft=0;return
 }
 const remaining=s.verticalError+f.pitch-s.p
 if(axis){
  s.trimLeft=axis*remaining>0?.32:0
  s.trimId=a.id;s.trimDir=Math.sign(axis);s.allowance=amount*.014
  return
 }
 if(s.trimId!==a.id||!(s.trimLeft>0)||s.trimDir*remaining<=0){s.trimLeft=0;return}
 s.trimLeft-=dt
 const delta=Math.min(s.allowance,amount*Math.abs(remaining)*dt*2.8)
 s.allowance-=delta
 s.p+=s.trimDir*delta;s.correction=delta
}
