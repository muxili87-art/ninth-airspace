import {fields,cells,clear} from './terrain.mjs'
import {wrap} from './flight.mjs'
const f0=fields[0],peak=f0.values.indexOf(Math.max(...f0.values))
export const crest={x:f0.x+f0.w*(2*(peak%(cells+1))/cells-1),
 z:f0.z+f0.d*(2*Math.floor(peak/(cells+1))/cells-1),y:f0.values[peak]+10}
export function station(){
 return {...crest,kind:'radar',id:501,hp:72,max:72,selected:false,lock:0,scan:0,next:10,launches:0,downAt:null}
}
export function selectSite(b,f,i,dt){
 const s=b.zone?.site
 if(!s?.hp)return false
 if(i.strike||i.priority&&b.endless?.order||i.mark||i.cycle||i.skim&&s.selected){
  const was=s.selected
  s.selected=i.strike?!s.selected:false
  if(was||s.selected){
   b.queue=b.lock=b.tail=b.focus=0;b.target=b.mark=b.pin=null;s.lock=0
  }
 }
 if(!s.selected)return false
 const dx=s.x-f.x,dz=f.z-s.z
 const d=Math.hypot(dx,dz)
 const angle=wrap(Math.atan2(dx,dz)-f.h)
 const elevation=Math.atan2(s.y-f.y,d)-f.pitch
 s.blocked=!clear(f,s)
 s.range=Math.hypot(d,s.y-f.y)
 s.reason=s.blocked?'山体遮挡':s.range>1550?'接近至 1550 m':s.range<155?'距离过近':
   Math.abs(angle)>.17?(angle<0?'向左转':'向右转'):Math.abs(elevation)>.16?(elevation>0?'拉升':'压低机头'):''
 s.lock=s.reason?0:Math.min(1,s.lock+dt*1.8)
 return true
}
// Ship fire depends on continuous radar contact. Losing the sensor does not recall missiles.
export function surveillance(b,f,dt,launch){
 const z=b.zone,s=z.site
 if(!s?.hp)return
 const ship=b.ships[0]
 const canSee=f.hp>0&&!f.shield&&z.owner<=0&&f.y>90&&f.y<750&&
  Math.hypot(f.x-z.x,f.z-z.z)<980&&Math.hypot(f.x-ship.x,f.z-ship.z)>160
 if(!canSee||b.time<s.next){s.scan=0;return}
 if(!(s.check>b.time)){s.check=b.time+.09;s.visible=clear(s,f)&&clear({...ship,y:19},f)}
 if(!s.visible){s.scan=0;return}
 s.scan=Math.min(1,s.scan+dt/3)
 if(s.scan<1)return
 const port={kind:'ship',team:1,id:ship.id,x:ship.x,y:19,z:ship.z,h:Math.atan2(f.x-ship.x,ship.z-f.z),
  pitch:Math.atan2(f.y-19,Math.hypot(f.x-ship.x,f.z-ship.z))}
 launch(b,port,f,27)
 s.launches++;s.scan=0;s.next=b.time+12
}
