import {dispense,divert} from './decoy.mjs'
import {muzzle} from './mounts.mjs'
import {wrap,clamp,approach} from './flight.mjs'
import {ground} from './terrain.mjs'
const profiles=['drone','line','drone','elite','line','line','drone','line','drone','elite',
 'line','drone','ace','line','drone','line','elite','drone','line','drone']
export const names={drone:'无人机',line:'战斗机',elite:'截击机',ace:'王牌',heavy:'轰炸机',core:'指挥舰'}
export function train(b,a){
 const rank=profiles[b.serial++%profiles.length]
 const skill={drone:0,line:1,elite:2,ace:3}[rank]
 const hp=[32,65,90,114][skill]
 Object.assign(a,{rank,skill,hp,max:hp,state:'巡航',until:0,nextBreak:0,pressure:0,revenge:0,hitUntil:0,evaded:0})
}
const bearing=(a,f)=>Math.atan2(f.x-a.x,a.z-f.z)
export function intent(b,a,f,d,aim,dt){
 const skill=a.skill,now=b.time
 const behind=Math.abs(wrap(bearing(f,a)-f.h))
 const threatened=!a.lost&&behind<.21&&aim>2.02&&d<850&&f.hp>0&&b.target===a
 a.pressure=clamp(a.pressure+dt*(threatened?1:-2),0,2)
 const missile=b.missiles.find(m=>m.target===a&&m.lit)
 const chased=skill&&!a.lost&&f.hp&&behind>2.24&&aim<.32&&d<680&&!f.shield
 if(chased){
  a.revenge=now+7
  if(!b.hunter||d<b.hunter.range)b.hunter=a
 }
 a.range=d
 if(missile&&!a.react)a.react=now+.42-.07*skill
 if(!missile)a.react=0
 if(a.lost&&a.until<=now){
  a.state='搜索'
  a.v=approach(a.v,124,1.4,dt)
  return {desired:.13*a.side,alt:a.y+15,limit:.46}
 }
 if(a.until<=now){
  if(skill&&a.nextBreak<=now&&(a.pressure>1.52-skill*.26||a.hitUntil>now||missile&&a.react<=now)){
   // Use observed turn rate and terrain, never player input.
   a.side=skill>=2&&threatened&&Math.abs(f.yaw)>.16?-Math.sign(f.yaw):-a.side
   if(skill>=2){
    const blocked=s=>ground(a.x+200*Math.sin(a.h+s*.58),a.z-200*Math.cos(a.h+s*.58))>a.y-45
    if(blocked(a.side)&&!blocked(-a.side))a.side*=-1
   }
   const close=d<205&&aim>2.1&&f.v>a.v-8
   a.state=close?'诱越':skill>1&&a.evaded%2?'反剪':'脱离'
   a.until=now+(close?1.45:1.05+skill*.26)
   a.nextBreak=a.until+3.2-skill*.47
   a.evaded++;a.pressure=0
   if(skill>=2&&missile&&a.react<=now&&!a.flared){
    a.flared=true;divert(missile,dispense(b,a))
   }
  }else if(chased)a.state='尾追'
  else if(skill&&(a.age>5||behind>1.75||a.evaded))a.state=behind>1.7?'回攻':'绕侧'
  else a.state='巡航'
 }
 let desired=0,speed=94,alt=f.y+25*Math.sin(a.age*.72+a.id)
 if(a.state==='诱越'){speed=54;desired=a.side*.22;alt=f.y+55}
 else if(a.state==='脱离'||a.state==='反剪'){
  const u=a.until-now
  desired=a.side*(.32+.13*skill)*(a.state==='反剪'&&u<.92?-1:1)
  speed=110+skill*14;alt=f.y+(a.y<100?1:a.side)*(48+skill*27)
  if(ground(a.x+185*Math.sin(a.h+desired),a.z-185*Math.cos(a.h+desired))>a.y-40)desired*=-1
 }else if(a.state==='巡航'){
  desired=skill?.13*Math.sin(a.age*1.4+a.id):.047*Math.sin(a.age+a.id)
  speed=skill?102:78
 }else{
  const tail=a.state==='尾追'
  const lead=tail?.22:a.state==='绕侧'?-.36:.38
  const x=f.x+Math.sin(f.h)*f.v*lead,z=f.z-Math.cos(f.h)*f.v*lead
  desired=wrap(Math.atan2(x-a.x,a.z-z)-a.h)*1.6
  speed=tail?clamp(f.v+(d-245)*.22,100,205):148+skill*9
  // Interceptors cut across the projected path. Aces separate vertically before diving back in.
  if(!tail&&d>335&&skill===2&&a.state==='绕侧'){
   const lead=Math.min(1.7,d/490)
   desired=wrap(Math.atan2(f.x+Math.sin(f.h)*f.v*lead-a.x,a.z-f.z+Math.cos(f.h)*f.v*lead)-a.h)*1.65
   speed=201;alt=f.y+38;a.state='横切拦截'
  }else if(!tail&&skill===3&&a.state!=='冲过头'){
   if(d>520){
    alt=f.y+210;speed=190;a.state='爬升占位'
   }else if(a.y>f.y+48){
    alt=f.y;speed=221;a.state='俯冲突击'
   }
  }
  if(tail){
   // A pursuer needs time to notice the player braking.
   if(f.v<103||Math.abs(f.yaw)>.74){
    if(skill>=2&&a.fooled&&d>125){
     speed=90;desired=desired*.42+a.side*.37;alt=f.y+67;a.state='错位跟进'
    }else a.commit=now+1.15
   }
   if(a.commit>now){speed=212;desired*=.12}
   if(a.state!=='错位跟进')alt=f.y+7
  }
 }
 if(a.commit>now&&a.state!=='尾追'){
  speed=182;desired*=.12
  if(behind<1.48&&a.revenge>now&&!a.passed){
   a.fooled=true;a.passed=true;a.until=now+2.4;a.state='冲过头';a.commit=a.until
  }
 }
 if(a.state==='尾追')a.passed=false
 if(a.part==='引擎')speed*=.73
 if(a.wing){desired=desired*.64+a.wing*.105;alt-=18}
 a.v=approach(a.v,speed,2.3,dt)
 return {desired,alt,limit:.42+.108*skill}
}
export const speed=1380
export function lead(f,a,d){
 const approach=a.v*(Math.cos(a.pitch)*((a.x-f.x)*Math.sin(a.h)-(a.z-f.z)*Math.cos(a.h))+(a.y-f.y)*Math.sin(a.pitch))/Math.max(1,d)
 const t=d/(Math.sqrt(speed*speed-a.v*a.v+approach*approach)-approach)
 return {x:a.x+Math.sin(a.h)*Math.cos(a.pitch)*a.v*t,y:a.y+Math.sin(a.pitch)*a.v*t+4.905*t*t,z:a.z-Math.cos(a.h)*Math.cos(a.pitch)*a.v*t}
}
export function track(b,f,a,d,error,dt){
 if(!a||a.kind!=='jet'||d>890||d<48||error>.23){b.tail=0;return}
 const rear=Math.abs(wrap(bearing(f,a)-a.h))<.97
 b.tail=clamp(b.tail+dt*(rear&&error<.123?1.05:-2.6),0,1)
 if(b.tail>=1){a.tailUntil=b.time+.62}
}
export function cannon(b,f,i,dt){
 if(!i.gun){b.burst=0;b.released=true}
 if(!i.gun||b.hot)b.heat=Math.max(0,b.heat-.84*dt)
 if(b.hot&&b.released&&b.heat<.25)b.hot=false
 if(!i.gun||b.hot||b.gun)return
 b.gun=.062;b.heat=Math.min(1,b.heat+.049);b.hot=b.heat>=1;b.released=false
 const spread=.0018+.041*clamp((b.burst++-5)/13,0,1)**1.5
 const phase=++b.shots*2.39996,h=f.h+spread*Math.cos(phase),p=f.pitch+spread*Math.sin(phase)
 const side=b.shots%2?-1:1,q=muzzle(f,side)
 const dx=f.x+420*Math.sin(h)*Math.cos(p)-q.x,dy=f.y+420*Math.sin(p)-q.y,dz=f.z-420*Math.cos(h)*Math.cos(p)-q.z
 const d=Math.hypot(dx,dy,dz)
 b.rounds.push({...q,dx:dx/d,dy:dy/d,dz:dz/d,life:1000,side,serial:b.shots})
 b.muzzle={side,time:b.time}
}
export function ballistics(b,dt,hit,sea){
 const step=speed*dt
 let n=0
 for(const q of b.rounds){
  const old=q.y
  q.x+=q.dx*step;q.y+=q.dy*step-4.905*dt*dt;q.z+=q.dz*step;q.life-=step
  q.dy-=9.81*dt/speed
  if(q.life<=0)continue
  const land=ground(q.x,q.z),surface=land||((sea&&q.y<9)?sea(q.x,q.z,b.time):0)
  if(q.y<=surface){
   const back=clamp((surface-q.y)/Math.max(.001,old-q.y),0,1)*step
   const life=land?.42:.64
   b.effects.push({...q,x:q.x-q.dx*back,y:surface,z:q.z-q.dz*back,kind:land?'grit':'spout',life,max:life})
   continue
  }
  const site=b.zone?.site
  if(site?.hp&&Math.hypot(q.x-site.x,q.y-site.y,q.z-site.z)<10){
   b.hits++;hit(site,16,q);continue
  }
  let spent=false
  for(const a of b.bots){
   if(!a.team||!a.hp)continue
   let x=q.x-a.x,y=q.y-a.y,z=q.z-a.z
   if(Math.abs(x)+Math.abs(y)+Math.abs(z)>180)continue
   // Test the whole segment. A fast round can cross a wing between ticks.
   const back=clamp(x*q.dx+y*q.dy+z*q.dz,0,step)
   x-=back*q.dx;y-=back*q.dy;z-=back*q.dz
   const scale=a.kind==='core'?5:a.kind==='heavy'?1.72:1
   const r=(a.rank==='drone'?19:15)*scale
   if(x*x+y*y+z*z>r*r)continue
   const lateral=(x*Math.cos(a.h)+z*Math.sin(a.h))*Math.cos(a.roll)-y*Math.sin(a.roll)
   const wing=Math.abs(lateral)>5*scale?Math.sign(lateral):0
   if(a.kind==='jet'){
    a.wing=wing;a.part=wing?(wing<0?'左翼':'右翼'):'引擎';a.hitUntil=b.time+.44
   }
   b.hits++;hit(a,(wing?12:16)*(a.tailUntil>b.time?1.5:1),q)
   spent=true;break
  }
  if(!spent)b.rounds[n++]=q
 }
 b.rounds.length=n
}
