import {dispense,divert,ghost} from './decoy.mjs'
import {selectSite,surveillance} from './signal.mjs'
import {emit,pressure,soundEvent} from './pressure.mjs'
import {openSector,reinforce,control,patrol,range} from './sector.mjs'
import {order,dispatch,support} from './wing.mjs'
import {drop,fleetStart,distract,convoyStep} from './convoy.mjs'
import {opponent,settle} from './rivals.mjs'
import {dispatch as dispatchPriority,resolveOrder} from './orders.mjs'
import {designate} from './mark.mjs'
import {breakup,debrisStep} from './debris.mjs'
import {ops,result,count} from './campaign.mjs'
import {train,intent,lead,track,cannon,ballistics} from './pursuit.mjs'
import {ground,clear} from './terrain.mjs'
import {release,separation,exhaust,clearWing} from './mounts.mjs'
import {spawn,wrap,clamp,combatRate} from './flight.mjs'
import {types} from './rotation.mjs'
export {types}
export const distance=(a,b)=>Math.hypot(b.x-a.x,b.y-a.y,b.z-a.z)
const bearing=(a,b)=>Math.atan2(b.x-a.x,a.z-b.z)
const elevation=(a,b)=>Math.atan2(b.y-a.y,Math.hypot(b.x-a.x,b.z-a.z))
const angle=(a,b)=>Math.hypot(wrap(bearing(a,b)-a.h)*Math.cos(a.pitch),elevation(a,b)-a.pitch)
const point=a=>({x:a.x,y:a.y,z:a.z})
export function launch(type=0){
 return {...spawn(),x:-65,y:145,v:122,throttle:.65,z:-120,h:0,stationIndex:0,spent:0,team:0,turn:types[type].turn,hp:types[type].hp,type,shield:3,id:-1}
}

function offset(f,x,y,z){
 return {x:f.x+Math.cos(f.h)*x+Math.sin(f.h)*z,y,z:f.z+Math.sin(f.h)*x-Math.cos(f.h)*z}
}
function spawnJet(b,f,kind,x,z,y,turn=0){
 const q=offset(f,x,y,z)
 q.y=Math.max(q.y,ground(q.x,q.z)+55)
 const max=({heavy:122,core:665,ally:150})[kind]||56
 const a={...q,h:f.h+turn,id:b.id++,kind,team:+(kind!=='ally'),max,hp:max,pitch:0,roll:0,age:0,
  stationIndex:0,side:x<0?-1:1,v:kind==='core'?90:kind==='ally'?136:87,reload:3,gun:0}
 if(kind==='jet')train(b,a)
 b.bots.push(a)
 return a
}
function wave(b,f,n,kind='jet',range=950){
 const flank=kind==='jet'&&b.time>5?(b.formation++%2?1:-1)*(b.mode?-b.side:1):0
 const cross=flank&&b.formation%3!==0
 for(let j=0;j<n;j++){
  const x=(j-(n-1)/2)*(flank?216:125)+(b.id%2?26:-26)+flank*range*(cross?.64:.31)
  if(b.mode&&kind==='jet'&&flank){
   const sign=j===0?-flank:flank
   const height=b.mode===1?(j===0?94:187):(j===0?295:140)
   const q=spawnJet(b,f,kind,sign*(range*(b.mode===1?.37:.62)+j*58),range*(.83+.12*j),height, -sign*(b.mode===1?.62:1.32))
   if(j===0&&b.mode===2&&b.formation%2===1)Object.assign(q,{rank:'elite',skill:2,hp:90,max:90})
   continue
  }
  spawnJet(b,f,kind,x,range+Math.abs(x)*(cross?.17:.64),Math.max(42,f.y+27*Math.sin(j*5+b.time)),cross?-flank*1.15:x<0?.14:-.14)
 }
}
export function battle(op=2,masks=[0,0,0],mode=0,side=1,duel=false,sector=false){
 const b={payloads:[],dropped:0,diverted:0,rival:duel===true?null:duel,duel:!!duel,op,mode,side,chargeAt:op===2&&masks[1]&2?48:60,waves:0,serial:0,shots:0,hits:0,below:0,cloudEscapes:0,rounds:[],burst:0,tail:0,tails:0,counters:0,id:0,formation:0,bots:[],aiClock:0,time:0,remaining:duel?90:ops[op].duration,over:false,kills:0,deaths:0,respawn:0,next:0,
 pieces:[],seaHits:0,landHits:0,missiles:[],traces:[],effects:[],heat:0,hot:false,gun:0,missile:0,flare:0,thermal:0,lock:0,target:null,
 incoming:0,notice:'',until:0,flash:0,hit:0,focus:0,dash:0,evade:0,score:0,combo:0,streak:0,last:-20,
 phase:0,hitDelay:0,quiet:0,nextWave:7,warning:21,radio:0,calls:0,breaks:0,pairs:0,skim:0,support:0,fleet:100,pulse:0,charge:0,
 crossAt:4,sorties:0,saved:0,lostAllies:0,alliedKills:0,aaHits:0,ships:[],salvo:0,flak:0,blast:0,shock:0,shockId:0,wavesFX:[]}
 const f=launch()
 if(sector){openSector(b,spawnJet);return b}
 if(b.rival){b.remaining=60;opponent(b,f,spawnJet);return b}
 if(mode){b.serial=side>0?2:6;b.crossAt=mode===1?6:3}
 for(const side of (op===1&&count(masks[0])<2?[1]:[-1,1]))spawnJet(b,f,'ally',side*90,side===1?-160:84,136)
 if(op===1){
  b.ships=fleetStart()
  b.nextWave=7;b.warning=15;convoy(b,f)
  spawnJet(b,f,'jet',mode?side*350:-280,795,mode===1?110:184,mode?-side*.65:.4)
  return b
 }
 if(duel){
  b.warning=9;b.serial=1;b.nextWave=10;b.crossAt=6
  spawnJet(b,f,'jet',48,525,157,.14)
  spawnJet(b,f,'jet',-320,790,188,.75)
  return b
 }
 spawnJet(b,f,'jet',0,380,145)
 if(mode){
  spawnJet(b,f,'jet',side*182,510,mode===1?102:208,-side*.32)
  spawnJet(b,f,'jet',-side*280,712,mode===1?165:118,side*.79)
  spawnJet(b,f,'jet',side*515,940,mode===1?176:283,-side*1.25)
  spawnJet(b,f,'jet',-side*420,1080,120,side*.87)
  return b
 }
 spawnJet(b,f,'jet',-104,486,165,.12)
 spawnJet(b,f,'jet',138,558,136,-.17)
 spawnJet(b,f,'jet',-425,1020,202,1.34)
 spawnJet(b,f,'jet',440,1090,184,-1.48)
 return b
}
function convoy(b,f){
 const ship=b.ships[b.waves++]
 for(const side of [-1,1]){
  const a=spawnJet(b,f,'heavy',0,0,119+side*20)
  const flank=b.side*(b.waves===2?-1:1)
  a.x=ship.x+side*140+(b.mode?flank*(b.mode===1?97:185):0)
  a.z=ship.z+1100+(b.mode?side*flank*74:0)
  if(b.mode===1)a.y=94
  a.h=bearing(a,ship);a.dest=ship.id
  a.hp=a.max=91;a.eta=14
 }
}
function say(b,msg){b.notice=msg;b.until=b.time+1.32}
function burst(b,a,kind,life){
 const h=a.h||0,v=a.v||0,pitch=a.pitch||0,along=v*Math.cos(pitch)
 const e={...point(a),kind,life,max:life,h,v}
 if(kind==='fire'||kind==='impact'){
  const off=(a.wing||0)*(a.kind==='heavy'?9:4.5),r=a.roll||0
  e.x+=off*Math.cos(r)*Math.cos(h);e.z+=off*Math.cos(r)*Math.sin(h);e.y-=off*Math.sin(r)
  e.vx=Math.sin(h)*along;e.vz=-Math.cos(h)*along;e.vy=v*Math.sin(pitch)
  e.seed=(a.id||0)*2.4+h;e.size=a.kind==='heavy'?1.55:a.kind==='core'?2:a.rank==='drone'?.74:1
 }
 if(kind==='fire')emit(b,e,e.size)
 b.effects.push(e)
}
function damage(f,b,a,amount,shooter){
 if(!a.hp||a.shield>0)return
 if(a.kind==='core'&&b.time<75)amount*=.1
 a.hp=Math.max(0,a.hp-amount)
 if(shooter===-1)b.hit=.18
 if(a.id===-1)b.flash=amount>10?.42:.17
 if(a.hp)return
 if(a.kind==='radar'){
  a.downAt=b.time;a.scan=a.lock=0;a.selected=false
  b.score+=350;b.queue=0
  burst(b,a,'fire',3.1);say(b,'雷达摧毁  +350 · 舰防引导中断')
  return
 }
 resolveOrder(b,a.id,shooter)
 breakup(b,a)
 if(shooter===-1&&a.team&&a.kind!=='core')b.lastWreck=a.id
 burst(b,a,'fire',2.3)
 if(a.distress)b.lostAllies++
 if(a.team&&shooter!==-1)b.alliedKills++
 const saved=a.prey!=null&&b.bots.find(q=>q.hp&&q.id===a.prey)
 if(saved){
  saved.distress=false;saved.rescued=true;saved.leave=b.time+16
  if(shooter===-1)b.saved++
 }
 if(shooter===-1){
  b.combo=b.time-b.last<5?b.combo+1:1;b.last=b.time
  b.streak=Math.max(b.streak,b.combo)
  const value=({heavy:450,core:3000})[a.kind]||100
  const counter=a.revenge>b.time&&angle(f,a)<1.18&&f.hp>0
  const tail=a.tailUntil>b.time
  const joint=a.assist>b.time
  if(joint)b.pairs++
  if(counter)b.counters++
  if(tail)b.tails++
  const points=value+(joint?240:0)+(saved?300:0)+(counter?450:0)+(tail?200:0)+90*(a.skill||0)+50*Math.min(5,b.combo-1)
  if(b.mode===1&&f.hp&&f.y<122)b.below++
  b.score+=points;b.kills++;b.blast=.38
  if(a.kind==='heavy'&&!a.bombed)b.support++
  say(b,(joint?'协同击落 · ':'')+(saved?'救援成功 · 友军掩护':counter?'反杀成功':tail?'咬尾击落':a.kind==='core'?'指挥舰摧毁':a.kind==='heavy'?'轰炸机拦截':b.combo>1?b.combo+' 连击':'击落确认')+'   +'+points)
  if(a.kind==='core'){
   for(let k=-2;k<=2;k++)burst(b,offset(a,k*27,a.y,0),'fire',3+k*.28)
   b.success=true
  }
 }
 if(a.id===-1){
  if(b.zone){b.zone.site.selected=false;b.zone.site.lock=0}
  if(b.rotation)b.nextJet=b.rotation.peek(b.baseJet)
  b.tail=0;b.rounds.length=0;for(const q of b.bots)q.revenge=0
  b.combo=0;b.last=-20;b.mark=null;b.task=null;b.focus=0;b.respawn=2.3;b.deaths++;b.queue=0;b.target=null;b.lock=0;b.cause='敌方火力'
 }
}
function fire(b,a,target,damage,delay=0){
 const aircraft=a.kind!=='ship'
 const m={...point(a),h:a.h,pitch:a.pitch,target,host:a,shooter:a.id,life:5,damage,team:a.team,
  v:360,speed:a.id===-1?690:350,roll:0,age:0,lit:!aircraft,path:[],delay}
 if(aircraft){
  m.slot=a.stationIndex++%(a.id===-1?4:2)
  m.pending=true
 }
 b.missiles.push(m)
}
function trace(b,a,target){
 const dir=target?point(target):{x:a.x+Math.sin(a.h)*800*Math.cos(a.pitch),z:a.z-Math.cos(a.h)*800*Math.cos(a.pitch),y:a.y+800*Math.sin(a.pitch)}
 soundEvent(b,{from:point(a),to:dir})
 b.traces.push({from:point(a),to:dir,team:a.team,life:.105})
}

function pilot(b,f,i,dt){
 if(i.flare&&!b.flare){
  b.flare=5;const hot=dispense(b,f);b.hotCloud=hot
  const covered=b.op===1&&distract(b,f)
  const dodged=b.missiles.some(m=>m.target===f)
  for(const m of b.missiles)if(m.target===f)divert(m,hot)
  if(dodged)b.score+=120
  say(b,covered?'诱饵生效 · 观察落点':dodged?'诱导成功   +120':'干扰弹已释放')
 }
 const list=b.candidates||[]
 const groundMode=selectSite(b,f,i,dt)
 const target=groundMode?null:designate(b,f,i,list,dt)
 if(target!==b.target){b.lock=0;b.tail=0}
 b.target=target
 if(i.command)order(b,f,say)
 const alpha=target&&target!==b.unseen?angle(f,target):10
 const d=target?distance(f,target):Infinity
 b.lead=target&&target!==b.unseen?lead(f,target,d):null
 track(b,f,target,d,alpha,dt)
 const easy=target?.rank==='drone'||target?.kind!=='jet'
 b.lock=alpha<(easy?.37:.15)?Math.min(1,b.lock+dt*(easy?3.6:.88+b.tail*.64)):0
 if(i.missile&&!b.pressed&&b.missile<.8)b.queue=.8
 b.pressed=i.missile
 if(b.queue>0)b.queue-=dt
 if(groundMode&&b.queue>0&&!b.missile&&b.zone.site.lock>=1){
  fire(b,f,b.zone.site,80)
  b.queue=0;b.missile=types[f.type].reload;b.salvo=1
  b.zone.site.selected=false;b.zone.site.lock=0
  say(b,'对地弹离架 · 恢复空战')
 }else if(!groundMode&&b.queue>0&&!b.missile&&b.lock>=1){
  const shots=[target,...list.filter(a=>a.hp&&a!==target&&angle(f,a)<.36&&(a.rank==='drone'||a.kind==='heavy'))].slice(0,3)
  shots.forEach((a,j)=>fire(b,f,a,a.tailUntil>b.time?124:74,j*.105))
  b.queue=0;b.missile=types[f.type].reload;b.salvo=shots.length
 }
 if(i.thermal&&b.charge>.985)b.request=b.time+1
 if(b.request>b.time&&b.charge>=1&&!b.thermal){
  b.request=0;b.thermal=3.2;b.beamKills=0;b.charge=0;b.pulse=.38;say(b,'相位视界   /   多重贯穿')
 }
 if(b.thermal&&b.pulse<=0){
  b.pulse=.49
  for(const a of list.filter(q=>q.hp&&angle(f,q)<.93&&distance(f,q)<1950&&clear(f,q)).slice(0,5)){
   if(b.beamKills>=4&&a.kind!=='core')continue
   b.effects.push({...point(a),kind:'beam',life:.34,max:.34})
   burst(b,a,'impact',.23);damage(f,b,a,54,-1);if(!a.hp)b.beamKills++
  }
 }
 b.gunLine=!!b.lead&&d<980&&angle(f,b.lead)*d<(target.kind==='core'?73:target.kind==='heavy'?26:16)
 cannon(b,f,i,dt)
}
// Spawn a pursuit across the flight path. Pair by id to avoid retaining removed craft.
function crossing(b,f){
 const side=(b.sorties++%2?1:-1)*(b.mode?-b.side:1)
 const h=-side*1.19
 const z=960,y=Math.max(170,f.y+55)
 const wing=spawnJet(b,f,'ally',side*425,z,y,h)
 const pursuer=spawnJet(b,f,'jet',side*720,z-118,y+14,h)
 Object.assign(wing,{pair:pursuer.id,distress:true,v:142,hp:96,max:96})
 Object.assign(pursuer,{prey:wing.id,rank:'elite',skill:2,hp:81,max:81,v:156,gun:.65})
 b.crossAt=b.time+16
}
function fleetFire(b){
 for(const ship of b.ships){
  if(!ship.protected||!ship.hp||ship.nextShot>b.time)continue
  ship.nextShot=b.time+.24
  const gun={x:ship.x,y:19,z:ship.z+28,team:0}
  let t
  for(const q of b.bots){
   if(q.dest===ship.id&&!q.bombed&&q.hp>72&&(!t||q.hp>t.hp)&&distance(gun,q)<950&&clear(gun,q))t=q
  }
  if(!t)continue
  // Bursts walk onto the target, leaving the lethal interception to the player.
  const aim={x:t.x+18*Math.sin(b.time*21),y:t.y+12*Math.cos(b.time*14),z:t.z-9}
  trace(b,gun,aim)
  if(distance(aim,t)<17){
   t.hp=Math.max(72,t.hp-3);b.aaHits++
   burst(b,aim,'impact',.14)
  }
 }
}
function ai(b,a,f,dt){
 a.age+=dt;a.reload-=dt;a.gun-=dt
 const d=distance(a,f),aim=angle(a,f)
 let limit=.54,desired=0,alt=f.y+24*Math.sin(a.age*.72+a.id)
 const victim=a.prey!=null&&b.bots.find(q=>q.id===a.prey&&q.hp)
 const order=b.endless?.order
 const special=order?.id===a.id
 const chase=special&&order.hunt&&f.hp&&range(f,b.zone)<1350&&range(a,b.zone)<1450
 const orbit=b.zone&&!chase&&!(a.peel>b.time)&&b.task?.wing!==a.id&&
  !(!special&&a.team&&a.lane===4&&range(a,b.zone)<1160&&range(f,b.zone)<1320)&&
  !(a.team&&range(a,b.zone)<1050&&(a.hitUntil>b.time||a.until>b.time||b.missiles.some(m=>m.target===a)))&&
  patrol(b,a,f,dt,q=>{trace(b,a,q);damage(f,b,q,12,a.id)})
 if(orbit){
  ;({desired,alt,limit}=orbit)
 }else if(a.peel>b.time){
  desired=a.peelSide*.94;limit=.86
  alt=a.y<130?a.y+68:f.y+65
  a.state='规避僚机';a.v=clamp(a.v+dt*24,92,195)
 }else if(victim&&a.hitUntil<=b.time&&!b.missiles.some(m=>m.target===a)&&a.until<=b.time){
  const r=distance(a,victim)
  desired=wrap(bearing(a,victim)-a.h)*2.6
  alt=victim.y+4;a.v=clamp(victim.v+(r-200)*.25,106,183)
  a.state='截击友军'
  if(a.gun<=0&&r<600&&angle(a,victim)<.24&&clear(a,victim)){
   trace(b,a,victim);a.gun=.48;damage(f,b,victim,8,a.id)
  }
 }else if(a.distress){
  desired=.24*Math.sin(a.age*2.3);alt=Math.max(145,a.y+45*Math.cos(a.age*1.8))
 }else if(!a.team){
  const target=b.task?.wing===a.id&&b.time>=b.task.ready&&!b.task.obscured&&b.bots.find(q=>q.id===b.task.enemy&&q.hp&&!q.lost)
  if(target){
   ;({desired,alt,limit}=support(b,a,target,dt,(wing,t)=>{
    trace(b,wing,t)
    t.hp=Math.max(1,t.hp-(wing.rescued?15:9))
    burst(b,t,'impact',.17)
   }))
   if(!b.task)say(b,'敌机脱离 · 6 秒内协同击落')
  }else{
  // Fly parallel at the station. A forward lookahead keeps a close wingman from orbiting it.
  const q=offset(f,a.side*(105+12*Math.sin(a.age*.52)),f.y+12,a.rescued?-130:a.side===1?-300:95)
  const along=(q.x-a.x)*Math.sin(f.h)-(q.z-a.z)*Math.cos(f.h)
  const cross=(q.x-a.x)*Math.cos(f.h)+(q.z-a.z)*Math.sin(f.h)
  const aim=along< -300&&Math.abs(cross)>180?bearing(a,q):f.h+Math.atan2(cross,Math.max(150,f.v*1.35+along*.4))
  desired=wrap(aim-a.h)*1.38
  alt=q.y
  a.v=clamp(f.v+along*.52+Math.abs(cross)*.12,71,242)
  const cover=a.rescued&&b.bots.find(e=>e.team&&e.hp&&e.kind==='jet'&&!(e.assist>b.time)&&e.id!==b.task?.enemy&&e!==b.target&&e!==b.mark&&distance(a,e)<1250&&angle(a,e)<1.3)
  if(cover){desired=wrap(bearing(a,cover)-a.h)*2;alt=cover.y;limit=.76}
  const t=b.bots.find(e=>e.team&&e.hp&&e.kind==='jet'&&e.prey==null&&distance(a,e)<900&&angle(a,e)<.42&&(!e.revenge||e.revenge<b.time)&&!(e.assist>b.time)&&e.id!==b.task?.enemy&&e!==b.target&&e!==b.mark)
  if(t&&a.gun<=0&&clear(a,t)){trace(b,a,t);a.gun=.28;damage(f,b,t,a.rescued?11:3,a.id)}
  }
 }else if(a.kind==='core'){
  a.v=clamp(f.v+(810-d)*.25,46,220);alt=170+32*Math.sin(a.age*.44)
  desired=wrap(f.h-a.h)*.22
 }else if(a.kind==='heavy'){
  a.v=78;alt=100
  if(a.dest&&!a.bombed){
   const ship=b.ships[a.dest-40]
   desired=wrap(bearing(a,ship)-a.h)*2
   drop(b,a,ship)
  }
  if(!a.dest&&a.age>11&&!a.bombed){a.bombed=true;b.fleet=Math.max(0,b.fleet-30);say(b,'护航编队受损  −30%')}
 }else{
  ;({desired,alt,limit}=intent(b,a,f,d,aim,dt))
  if(b.zone&&(a.lane===4||chase)&&a.reload<=0&&!a.lost&&f.hp&&!f.shield&&aim<.28&&d>195&&d<850&&clear(a,f)){
   fire(b,a,f,29);a.reload=10
  }
  if(b.rival){
   if(d>1500){
    desired=wrap(bearing(a,f)-a.h)*1.85;alt=f.y+40
    a.v=Math.min(310,Math.max(a.v,f.v+55))
   }
   if(!a.lost&&!f.shield&&aim<.25&&d>210&&d<920&&a.reload<=0&&clear(a,f)){
    fire(b,a,f,32+4*a.skill);a.reload=9-a.skill
   }
  }
  if(!a.lost&&a.skill&&f.hp&&!f.shield&&aim<.21&&d<630&&a.gun<=0&&clear(a,f)){
   a.gun=.73-a.skill*.09;trace(b,a,f);if(!b.hitDelay){damage(f,b,f,b.rival?7+2*a.skill:2.4,a.id);b.hitDelay=.32}
  }
 }
 a.roll+=(clamp(desired,-limit,limit)*1.75-a.roll)*dt*4
 a.h=wrap(a.h+a.roll*.57*dt)
 const dx=Math.sin(a.h),dz=-Math.cos(a.h)
 alt=Math.max(45,ground(a.x+dx*140,a.z+dz*140)+62,alt)
 a.pitch+=(clamp(Math.atan2(alt-a.y,140),-.48,.48)-a.pitch)*dt*2.8
 a.x+=dx*a.v*dt*Math.cos(a.pitch);if(b.mode===2)a.x-=b.side*(2.88+1.68*Math.sin(.005*a.z+.37*b.time))*dt;a.z+=dz*a.v*dt*Math.cos(a.pitch)
 a.y=Math.max(ground(a.x,a.z)+25,a.y+Math.sin(a.pitch)*a.v*dt)
}
function events(b,f,dt,density){
 const t=b.time
 if(b.zone){reinforce(b,spawnJet);dispatchPriority(b,f)}
 else if(!b.rival){
 if(b.op===0){
  b.phase=t<7?0:t<20?1:2
 }else if(b.op===1){
  b.phase=4
  if(b.waves<3&&t>=b.waves*18){convoy(b,f);say(b,'第 '+b.waves+' 批轰炸机接近')}
 }else{
 if(t>=5&&b.phase===0)b.phase=1
 if(t>=20&&b.phase===1)b.phase=2
 if(t>=28&&b.phase===2){
  b.phase=3
  for(let j=0;j<7;j++){
   const side=j%2?1:-1
   const width=j===2?61:22,length=j===2?190:90
   // Check both rails along the full hull, then search the opposite side.
   for(let k=0;k<26;k++){
    const x=side*(k%2?-1:1)*((j===2?215:146+17*j)+Math.floor(k/2)*95)
    const p=offset(f,x,0,660+j*241)
    let water=true
    for(let z=-length;z<=length&&water;z+=length/2)for(const u of [-width,0,width]){
     const sample=offset(f,x+u,0,660+j*241+z)
     if(ground(sample.x,sample.z)){water=false;break}
    }
    if(water){
     b.ships.push({...p,h:f.h,kind:'ship',id:40+j,team:1,pitch:.36,v:0,hp:1})
     break
    }
   }
  }
 }
 if(t>=45&&b.phase===3){b.phase=4;b.nextWave=54;wave(b,f,3,'heavy',790)}
 if(t>=60&&b.phase===4){b.phase=5;wave(b,f,4,'jet',830)}
 if(t>=71&&b.phase===5){
  b.phase=6;b.core=spawnJet(b,f,'core',295*b.side,1360,clamp(f.y,118,400))
 }
 if(t>=75&&b.phase===6)b.phase=7
 if(t>=28&&t<45&&f.y<35&&f.hp){b.skim+=dt;b.score+=dt*40}
 if(t>=b.chargeAt)b.charge=Math.min(1,b.charge+dt/12)
 else b.charge=t/b.chargeAt
 if(t>=b.chargeAt&&!b.charged){b.charge=1;b.charged=true;say(b,'相位武器就绪  /  T')}
 }
 if(t>=b.warning&&f.hp&&!f.shield){
  const a=spawnJet(b,f,'jet',b.mode?b.side*145:-95,-545,f.y+42)
  a.rank='elite';a.skill=2;a.hp=a.max=90;a.v=165;fire(b,a,f,27);b.warning=t+(b.duel?16:b.mode===2?10:12)
 }
 if(b.phase===3&&b.ships.length&&b.flak<=0){
  const a=b.ships[Math.floor(t*4)%b.ships.length]
  b.flak=.19
  trace(b,{...a,y:25},offset(f,Math.sin(t*26)*78,f.y+16,190))
  if(f.y>50&&!f.shield&&distance(a,f)<780)damage(f,b,f,1.6,a.id)
 }
 if(t>=b.crossAt&&b.remaining>12&&b.bots.length<19)crossing(b,f)
 if(b.op===1)fleetFire(b)
 b.bots=b.bots.filter(a=>a.hp&&(!a.leave||a.leave>t)&&(!a.distress||a.age<13)&&(a.kind==='core'||!a.team||a.kind==='heavy'&&a.age<(a.dest?17:12)||(a.age<15||a.revenge>t&&a.age<22||((a===b.target||a===b.mark)&&a.age<24||a.id===b.task?.enemy||a.assist>t))&&distance(f,a)<2350))
 }
 dispatch(b,f,say)
 b.hunter=null
 for(const a of b.bots){
  if(!a.hp)continue
  if(a.team&&(!a.scan||t>=a.scan)){
   a.scan=t+.134+(a.id%4)*.009
   a.time=t
   const range=distance(a,f)
   a.lost=range>240&&((density&&density(a)>.54)||f.cloud>.55||!clear(a,f))
  }
  ai(b,a,f,dt)
 }
 const list=b.bots.filter(a=>a.team&&a.hp&&distance(f,a)<1900&&angle(f,a)<1.4&&(!a.lost||b.thermal)&&clear(f,a))
 const rank=a=>angle(f,a)+distance(f,a)*.00009-(a===b.target?.054:0)-(a.revenge>t?.26:0)-(a.kind==='heavy'?(a.dest&&!a.bombed?.29:.16):a.kind==='core'?.35:0)
 b.candidates=list.sort((a,c)=>rank(a)-rank(c))
 b.unseen=b.core?.hp&&t>74&&!list.includes(b.core)?b.core:null
 if(b.unseen)b.candidates.push(b.unseen)
 b.quiet=list.some(a=>angle(f,a)<.45)?0:b.quiet+dt
 if(!b.zone&&!b.rival&&(t>b.nextWave||b.quiet>3.25)&&b.bots.length<(b.op===1?9:b.quiet>3.25?17:13)&&b.remaining>3){
  wave(b,f,b.quiet>3.25?2:3,'jet',b.quiet>3.25?730:1050);b.nextWave=t+7.6;b.quiet=0
 }
}
export function stepBattle(b,f,input,dt,density,sea){
 if(b.over)return
 b.time+=dt
 pressure(b,f,dt)
 if(b.pieces.length)debrisStep(b,dt,sea)
 b.remaining=b.endless?0:Math.max(0,(b.zone?120:b.rival?60:b.duel?90:ops[b.op].duration)-b.time)
 if(b.endAt){
  for(const k of ['traces','effects'])b[k]=b[k].filter(e=>(e.life-=dt)>0)
  b.flash=Math.max(0,b.flash-dt);b.blast=Math.max(0,b.blast-dt);b.hit=Math.max(0,b.hit-dt)
  settle(b);return
 }
 for(const k of ['hitDelay','thermal','gun','missile','flare','flash','hit','evade','dash','focus','pulse','flak','blast'])b[k]=Math.max(0,b[k]-dt)
 if(!b.missile)f.spent=0
 f.shield=Math.max(0,f.shield-dt)
 if(b.op===1)convoyStep(b,dt,sea,say)
 b.aiClock+=dt
 if(!b.reel&&b.aiClock>=1/30-1e-8){events(b,f,b.aiClock,density);b.aiClock=0}
 if(b.respawn>0){
  b.respawn=Math.max(0,b.respawn-dt)
  if(!b.respawn){
   Object.assign(f,launch(b.nextJet??f.type),b.zone?{z:b.zone.z+1130}:{...point(f),h:f.h,y:Math.max(140,f.y)})
   if(b.rotation){
    b.rotation.commit()
    if(b.endless){
     if(f.type===3)b.endless.elite++
     if(f.type===4)b.endless.reserve++
    }else b.zone.rotations.push(f.type)
    b.nextJet=null
   }
   b.burst=0;b.pressed=false;b.evade=b.dash=b.hitDelay=0
   b.missiles=[];b.heat=b.gun=b.missile=b.flare=0;b.hot=false
   say(b,'重新出击 · '+types[f.type].name)
  }
 }else pilot(b,f,input,dt)
 ballistics(b,dt,(a,amount,q)=>{
  burst(b,a,'impact',.28)
  const e=b.effects[b.effects.length-1]
  e.kind='shrapnel';e.serial=q.serial;e.dx=q.dx;e.dz=q.dz
  damage(f,b,a,amount,-1)
 },sea)
 b.incoming=0;b.threat=null
 for(const m of b.missiles){
  const host=m.host
  if(m.pending){
   if(!host.hp){m.life=0;continue}
   if(m.delay>0){m.delay-=dt;continue}
   release(m,host)
   if(host===f)f.spent|=1<<m.slot
  }
  if(m.target===f&&b.flare>4&&b.hotCloud)divert(m,b.hotCloud)
  if(m.target===f&&b.dash>0)m.target=null
  const falling=m.inherit&&separation(m,dt,host)
  if(m.target===f){
   const gap=distance(m,f)
   if(!b.threat||gap<b.threat.gap)b.threat={gap,yaw:wrap(bearing(f,m)-f.h),ship:m.shooter===100}
   if(falling)b.incoming++
  }
  if(falling){if(m.y<=0)m.life=0;continue}
  const lure=ghost(m,b.time)
  const a=m.target||lure
  if(a&&a.hp>0){
   const steering=m.inherit?clamp((m.age-.18)/.19,.08,1):1
   const turn=(m.shooter===-1?3.6:1.52)*steering*dt
   m.h+=clamp(wrap(bearing(m,a)-m.h),-turn,turn)
   m.pitch+=clamp(elevation(m,a)-m.pitch,-turn,turn)
   if(a===f){
    m.obscured=b.mode===1&&f.cloud>.55&&distance(m,f)>200?(m.obscured||0)+dt:0
    if(b.flare>4||b.dash>0)m.target=null
    else if(m.obscured>=.35){
     m.target=null;b.cloudEscapes++;say(b,'云层遮蔽 · 追踪中断')
    }else b.incoming++
   }
  }else m.target=null
  m.x+=Math.sin(m.h)*Math.cos(m.pitch)*m.v*dt;m.z-=Math.cos(m.h)*Math.cos(m.pitch)*m.v*dt;m.y+=Math.sin(m.pitch)*m.v*dt
  if(m.inherit)clearWing(m,host)
  if(m.path)exhaust(m)
  m.life-=dt
  if(a?.kind==='radar'&&m.y<ground(m.x,m.z)){m.target=null;burst(b,m,'spark',.4);say(b,'弹道被山脊遮挡 · 换个角度')}
  if(lure&&distance(m,lure)<19){m.life=0;burst(b,m,'spark',.54)}
  if(m.target&&distance(m,a)<(a.kind==='core'?67:a.kind==='radar'?12:25)){damage(f,b,a,m.damage,m.shooter);burst(b,m,'spark',.52);m.life=0}
  if(m.y<ground(m.x,m.z)){
   if(m.life>0)burst(b,m,'spark',.54)
   m.life=0
  }
 }
 for(const k of ['missiles','traces','effects'])b[k]=b[k].filter(e=>(k==='missiles'?e.life:e.life-=dt)>0)
 if(b.zone){if(b.endless)b.maxHull=types[f.type].hp;control(b,f,dt);if(!b.over)surveillance(b,f,dt,fire);return}
 if(b.rival){settle(b);return}
 if(!b.remaining||b.remaining<1e-7){b.over=true;b.remaining=0;b.success=b.duel?b.tails>=2&&b.counters>=1:!!result(b)}
}
