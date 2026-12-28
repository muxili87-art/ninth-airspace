import {wrap} from './flight.mjs'
// A radar designation never grants a firing solution. Only forward contacts can feed weapons.
export function designate(b,f,i,list,dt){
 if(i.priority&&b.endless?.order){
  const contact=b.bots.find(a=>a.id===b.endless.order.id&&a.hp)
  if(contact){b.mark=b.mark===contact?null:contact;b.focus=b.sideHint=b.faded=0}
 }else if(i.mark){
  const pick=b.hunter?.hp?b.hunter:
    (list.includes(b.target)&&b.target?.hp?b.target:list.find(a=>a.hp))
  b.mark=b.mark?null:pick||null
  b.focus=0;b.sideHint=0;b.faded=0
 }
 if(i.cycle&&list.length){
  b.pin=b.core?.hp&&b.time>=75?b.core:list.find(q=>q!==b.target&&q.revenge>b.time)||list[(list.indexOf(b.mark||b.target)+1)%list.length]
  if(b.mark){b.mark=b.pin;b.sideHint=0;b.faded=0}
  b.focus=2.5
 }
 const a=b.mark
 if(a&&(!a.hp||!b.bots.includes(a)||Math.hypot(a.x-f.x,a.y-f.y,a.z-f.z)>2300))b.mark=null
 if(b.mark){
  b.focus=0
  if(a.lost&&!b.thermal){
   b.faded=(b.faded||0)+dt
   if(b.faded<1.5)return null
   b.mark=null
  }else{
   b.faded=0
   const yaw=wrap(Math.atan2(a.x-f.x,f.z-a.z)-f.h)
   if(!b.sideHint||Math.abs(yaw)<2.96)b.sideHint=yaw<0?-1:1
   return list.includes(a)&&a!==b.unseen?a:null
  }
 }
 b.faded=0
 return b.focus&&b.pin?.hp&&list.includes(b.pin)?b.pin:list.find(a=>a.hp)||null
}
