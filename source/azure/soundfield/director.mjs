import {aimWindow,trimAim} from './aim.mjs'
import {types} from './rotation.mjs'
import {approach,clamp,wrap} from './flight.mjs'
export const stick=()=>({h:null,p:0,held:0,intent:0})
export function mouse(s,f,gain,dx,dy,height){
 if(s.orbiting&&Math.hypot(dx,dy)>2){s.override=true;s.h=f.h;s.p=f.pitch}
 s.intent=.22;s.dx=dx;s.dy=-dy
 const k=gain*.0105/height
 s.h=wrap(f.h+clamp(wrap((s.h??f.h)-f.h)+dx*k,-1.4,1.4))
 s.p=clamp(s.p-dy*k,-.73,.82)
}
export function direct(s,f,i,b,dt){
 i.arcade=true;i.response=1.12
 const a=b.target
 if(i.dodge&&!b.evade){
  b.evade=3.5;b.dash=.68;b.side=Math.sign(i.bank)||Math.sign(f.yaw)||1
  for(const m of b.missiles)if(m.target===f)m.target=null
 }
 s.intent=Math.max(0,s.intent-dt)
 if(!i.skim){s.override=false;s.circle=0}
 if(b.zone&&i.skim&&(i.bank||i.pitch||i.rudder||b.dash||i.boost))s.override=true
 const home=(b.op===1||b.zone&&!s.override)&&i.skim&&!i.bank&&!b.dash
 if(b.zone&&s.returning&&!home&&!s.intent){s.h=null;s.p=f.pitch}
 s.returning=!!home
 s.orbiting=!!(home&&b.zone)
 if(b.zone)b.zone.patrol=s.orbiting
 if(home){
  const ship=b.zone||b.ships.find(q=>q.hp&&q.z<f.z-110)
  s.h=ship?Math.atan2(ship.x-f.x,f.z-ship.z):0
  if(b.zone){
   // Blend from the intercept to a tangent, using the nearer turn direction.
   const r=Math.hypot(f.x-ship.x,f.z-ship.z)
   if(!s.circle)s.circle=Math.sign(wrap(s.h-f.h))||1
   const arc=Math.PI/2-Math.atan2(r-410,230)
   s.h=wrap(s.h-s.circle*arc*clamp((790-r)/280,0,1))
  }
  s.p=clamp(((b.zone?220:138)-f.y)/350,-.24,.24)
  const cruise=(124/(types[f.type]?.speed||1)-57)/103
  i.gas=clamp((cruise-f.throttle)*5,-1,1)
 }
 const steer=i.bank
 const pilot=i.assist!=null
 const strength=clamp((i.assist||0)/100,0,1)
 if(pilot)aimWindow(b,f,s,home?0:strength,i.zoom)
 const fine=pilot?s.precision:1
 s.held=steer?Math.min(1,s.held+dt*2.6):0
 if(steer||b.dash||i.rudder){s.h=null;b.focus=0}
 if(b.dash){i.bank=1.32*b.side;i.boost=1}
 else if(steer)i.bank=steer*(.2+.84*s.held)*(fine+(1-fine)*s.held)
 else{
  if(!pilot&&!home&&a?.hp&&b.lead&&s.intent>0){
   const t=b.lead
   const x=wrap(Math.atan2(t.x-f.x,f.z-t.z)-f.h)
   const y=Math.atan2(t.y-f.y,Math.hypot(t.x-f.x,t.z-f.z))-f.pitch
   if(Math.hypot(x,y)<.146&&x*s.dx+y*s.dy>0){
    const amount=1-Math.exp(-dt*(b.tail>=1?4.5:3))
    s.h=wrap((s.h??f.h)+wrap(f.h+x-(s.h??f.h))*amount)
    s.p=approach(s.p,f.pitch+y,3,dt)
   }
  }
  i.bank=s.h==null?0:clamp(wrap(s.h-f.h)*4.3,-1,1)
 }
 f.turn=(b.dash?2.5:i.gas<0?1.95:1.05)*(types[f.type]?.turn||1)
 if(i.keyboard&&!home){
  // A tap nudges a held attitude. Sustained input ramps up for a climb.
  const axis=Math.sign(i.pitch)
  if(axis!==s.axis)s.pitchTime=0
  s.axis=axis
  if(axis){
   s.pitchTime+=dt
   const ramp=clamp((s.pitchTime-.09)/.44,0,1)
   const rate=pilot?.135*fine+(.785-.135*fine)*ramp:.205+.58*ramp
   s.p=clamp(s.p+axis*dt*rate,Math.max(-.8,f.pitch-.145),Math.min(.88,f.pitch+.145))
  }
 }else if(i.pitch)s.p=clamp(s.p+i.pitch*dt*.76,-.73,.82)
 if(pilot)trimAim(s,f,b,i,dt,i.keyboard?i.pitch:s.intent>0?s.dy:0,strength)
 if(f.warning&&s.p<0)s.p=0
 const dive=b.op===2&&b.time>=28&&b.time<45&&i.skim
 const under=!b.zone&&b.op===0&&b.mode===1&&i.skim
 if(dive||under)s.p=0
 const level=under?clamp((94-f.y)/230,-.24,.18):dive?clamp((11-f.y)/260,-.45,.22):s.p
 i.vertical=clamp((level-f.pitch)*(i.keyboard&&!home?5.25:3.5),-1,1)
 i.pitch=clamp(i.vertical*2,-1,1)
}
