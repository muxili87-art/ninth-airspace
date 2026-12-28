import {scope} from './radar.js'
import {reelHud} from './reel.js'
import {range} from './sector.mjs'
import {closest,coverStatus} from './convoy.mjs'
import {conditions,objective} from './operations.mjs'
import {progress,ops} from './campaign.mjs'
import {names} from './pursuit.mjs'
import {types,distance} from './battle.mjs'
import * as T from 'three'
import {wrap,clamp} from './flight.mjs'
const tip=new T.Vector3()
const deg=180/Math.PI,nums=n=>String(Math.round(n)).padStart(3,'0')
const cyan='#79f2f2',red='#ff8269',gold='#ffdb8c',green='#a1ffcf',white='#eefbf6'
export function hud(canvas){
 const g=canvas.getContext('2d')
 return (f,cam,guide,hidden,b,watch,hint=s=>s)=>{
 const w=canvas.clientWidth,h=canvas.clientHeight,d=Math.min(1.6,devicePixelRatio)
 if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)}
 g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h)
 if(b.reel){reelHud(g,w,h,b,f,cam);return}
 if(hidden)return
 const small=w<670,mid=w/2
 g.shadowColor='#021713be';g.shadowOffsetY=1;g.shadowBlur=0;g.lineWidth=1.3
 const line=(x,y,X,Y,col=green)=>{g.strokeStyle=col;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()}
 const text=(v,x,y,n=12,col=green,align='center')=>{g.fillStyle=col;g.font='600 '+n+'px ui-monospace,Menlo,monospace';g.textAlign=align;if(f.cloud>.06){g.save();g.strokeStyle="rgba(5,29,41,"+Math.min(.65,f.cloud*1.2)+")";g.lineWidth=2.6;g.lineJoin="round";g.strokeText(hint(v),x,y);g.restore()}g.fillText(y===22&&typeof v==="string"&&v.length===1?v:hint(v),x,y)}
 const circle=(x,y,r,col=green)=>{g.beginPath();g.strokeStyle=col;g.arc(x,y,r,0,Math.PI*2);g.stroke()}
 if(watch?.course!=null){
  const title=watch.main?(watch.kind==='splash'?'撞海':'撞地'):'解体追踪'
  text('战损观察　 /　'+title,mid,32,15,cyan)
  const speed=watch.main?Math.hypot(watch.horizontal,watch.vertical):Math.hypot(watch.dx,watch.dy,watch.dz)
  text((watch.main?'撞击速度 ':'残骸速度 ')+Math.round(speed*3.6)+' km/h　　松开 Y 返回驾驶',mid,h-24,13,white)
  return
 }
 if(watch){
  const state=['失守','受损','完好'][watch.hp]
  if(watch.kind==='ally'){
   text('僚机视角　 /　'+(watch.rescued?'援机':watch.side<0?'二号机':'三号机')+'　'+(b.task?b.task.defend?'掩护':'夹击':'归队'),mid,32,16,cyan)
   const t=b.bots.find(a=>a.hp&&!a.lost&&(b.task?a.id===b.task.enemy:a.assist>b.time))
   if(t){
    const p=tip.set(t.x,t.y,t.z).applyMatrix4(cam.matrixWorldInverse)
    if(p.z<0){
     p.applyMatrix4(cam.projectionMatrix)
     const x=mid*(1+p.x),y=h*(1-p.y)*.5
     circle(x,y,15,red);text(Math.round(distance(watch,t))+' m',x,y+32,12,white)
    }
   }
  }else text('舰队观察　 /　'+watch.name+'号　'+state,mid,32,16,watch.hp===2?green:gold)
  text('海拔 '+Math.round(f.y)+' m　　松开 U 返回驾驶',mid,h-22,14,white)
  if(b.until>b.time)text(b.notice,mid,h-65,16,gold)
  return
 }
 const H=(f.h*deg+360)%360
 const compass=Math.min(5,w/110)
 for(let i=Math.floor(H/5)*5-35;i<=H+35;i+=5){
  let x=mid+compass*(i-H),a=(i+360)%360
  if(Math.abs(x-mid)<25)continue
  line(x,29,x,i%15?33:38)
  if(!(i%15))text(({0:'N',90:'E',180:'S',270:'W'})[a]||nums(a),x,22,11)
 }
 text(nums(Math.round(H)%360)+'°',mid,26,16)
 const side=(x,val,unit,label,a)=>{
  let y=h*.46
  text(label,x,y-25,11,green,a);text(val,x,y,small?17:23,green,a);text(unit,x,y+18,11,green,a)
  const offset=a==='left'?1:-1
  if(!small)for(let i=-7;i<=7;i++)line(x+offset*70,y+i*9,x+offset*(70+(i%3?5:12)),y+i*9,i?'#aeffdcab':green)
 }
 side(w*.035,Math.round(f.v*3.6),'KM/H','空速','left')
 side(w*.965,Math.round(f.y),'M','海拔','right')
 const y=h-30
 text('推力 '+Math.round(f.throttle*100)+'%',22,y-23,12,f.boost>.2?gold:green,'left')
 for(let i=0;i<16;i++){g.fillStyle=i/16<f.throttle?green:'#bfffe53d';g.fillRect(22+i*7,y-12,5,8)}
 if(f.boost>.15)text('加力',146,y-6,12,gold,'left')
 if(!small){
  const missions=['编队切入','截击敌群','摆脱追兵','穿越防空区','拦截轰炸机','相位视界','指挥舰接近','摧毁指挥舰']
  const hints=['对齐青圈 · 左键点射','5 秒内再击落可连击','C 干扰 / 空格急闪','按住 B 掠海避开炮火','已拦截 '+b.support+' / 3','按 T 贯穿前方目标','护盾即将消失','R 标记指挥舰 · 集中攻击']
  text(b.endless?'无尽前线　/　第 '+b.endless.leg+' 波':b.zone?'远潮号　/　航母争夺':b.rival?b.rival.name+'　/　'+b.rival.title:b.duel?'追击与反杀  /  90 s':'0'+(b.op+1)+'   '+ops[b.op].title+'  /  '+(b.op===2?(b.success?'海峡突破':missions[b.phase]):ops[b.op].type),26,34,16,white,'left')
  text(b.zone?(guide.latch?'自动归队 · 转向或俯仰接管':guide.orbiting?(b.zone.present?'巡逻不计占点 · 松 B 参战':'返航中 · 保持 B 进入巡逻'):guide.override?'手动驾驶 · 松开再按 B 巡逻':b.zone.present?'按住 B 绕舰巡逻':'按住 B 返回并巡逻'):b.rival?b.rival.hint:b.duel?(b.time<9?'Tab 盯敌 · 咬住机尾至金圈再点射':b.hunter?'减速让追兵冲到前方，转向反杀':'Tab 盯敌或解除 · R 换目标'):b.op===1?'按住 B 归队 · 第 '+b.waves+' / 3 批':b.op===0?(b.time<10?'击落 1 分 · 咬尾或反杀额外 2 分':'守住敌机后方约一秒'):b.success?'扫清残敌':hints[b.phase],26,56,12,gold,'left')
  if(b.zone&&!b.incoming&&!b.respawn&&b.time<14){
   text(b.time<6?'Alt 战术指挥  /  增援与归队':'按住右键专注  ·  轻点发射',26,123,12,cyan,'left')
  }
  if(b.mode&&!b.zone){
   const task=objective(b)
   text(conditions[b.mode].name+' · '+task.text,w-26,101,12,task.done?green:gold,'right')
   if(b.mode===2)text('风向 '+(b.side===1?'向西':'向东')+'  侧滑 '+Math.abs(f.slip).toFixed(1)+' m/s',26,122,12,cyan,'left')
   else text(f.cloud>.55?'浓云遮蔽':f.y<122?'云底下方':b.op===0?'按住 B 降至 122 m 以下':'云底 122 m',26,122,12,cyan,'left')
  }
  text(b.zone?'参与夺取 '+b.zone.captures+'　驻守 '+Math.floor(b.zone.held)+' s':b.rival?'敌机耐久  '+Math.ceil(b.bots[0].hp*100/b.bots[0].max)+'%':b.duel?'咬尾 '+b.tails+' / 2   反杀 '+b.counters+' / 1':progress(b),w-26,34,13,cyan,'right')
  text((b.endless?'纪录 '+Math.max(b.endless.best,Math.floor(b.score)):b.zone?'友军击落 '+b.alliedKills:'救援 '+b.saved)+'   连击 ×'+b.streak,w-26,56,12,white,'right')
  if(b.core?.hp){
   text('浮空指挥舰   '+Math.ceil(b.core.hp*100/b.core.max)+'%',mid,64,13,gold)
   gaugeBoss()
   function gaugeBoss(){g.fillStyle='#151f27';g.fillRect(mid-110,72,220,5);g.fillStyle=red;g.fillRect(mid-110,72,220*b.core.hp/b.core.max,5)}
  }
  if(b.op===1)text('诱偏 '+b.diverted+'　按住 U 观察',w-26,78,12,cyan,'right')
  else if(!b.duel)text('咬尾 '+b.tails+'  反杀 '+b.counters,w-26,78,12,gold,'right')
  text('载荷 '+f.load.toFixed(1)+' G'+(f.cloud>.08?'  云中':f.sea>.4?'  掠海':''),26,78,12,f.load>2?gold:green,'left')
  text('俯仰 '+(f.pitch>=0?'+':'')+Math.round(f.pitch*deg)+'°    侧倾 '+Math.round(f.roll*deg)+'°',mid,h-17,12)
 }
 const call=b.bots.find(a=>a.distress&&a.hp)
 if(call&&!b.respawn){
  const foe=b.bots.find(a=>a.id===call.pair&&a.hp)
  if(foe){
   const yaw=wrap(Math.atan2(foe.x-f.x,f.z-foe.z)-f.h)*deg
   const dx=clamp(compass*yaw,-w*.16,w*.16)
   const x=mid+dx
   line(x-4,39,x,44,gold);line(x,44,x+4,39,gold)
   if(!small)text('求援  '+(yaw < -4?'◀ 左侧':yaw > 4?'右侧 ▶':'正前')+'  '+Math.round(distance(foe,f))+' m',26,101,13,gold,'left')
  }
 }
 const depth=b.lead?Math.max(55,distance(f,b.lead)):750
 let aimX=mid,aimY=h*.42
 {
  const p=tip.set(Math.sin(f.h)*Math.cos(f.pitch),Math.sin(f.pitch),-Math.cos(f.h)*Math.cos(f.pitch)).multiplyScalar(depth).add(f).project(cam)
  const x=mid*(p.x+1),v=h*.5*(1-p.y)
  aimX=x;aimY=v;circle(x,v,5);line(x-20,v,x-5,v);line(x+5,v,x+20,v);line(x,v-5,x,v-11)
 }
 if(guide?.h!=null){
  const p=tip.set(Math.sin(guide.h)*Math.cos(guide.p),Math.sin(guide.p),-Math.cos(guide.h)*Math.cos(guide.p)).multiplyScalar(depth).add(f).project(cam)
  const x=clamp(mid*(p.x+1),24,w-24),y=clamp(h*(1-p.y)/2,48,h-48)
  if(Math.hypot(x-aimX,y-aimY)>10){line(aimX,aimY,x,y,'#c6fff77a');circle(x,y,8,white)}
 }
 if(guide.zoom>.05&&!b.respawn){
  g.save()
  g.globalAlpha=guide.zoom
  const r=Math.min(w,h)*.136
  for(const j of [-1,1])for(const k of [-1,1]){
   const x=aimX+j*r,y=aimY+k*r*.7
   line(x,y,x-16*j,y,'#9efee5aa');line(x,y,x,y-10*k,'#9efee5aa')
  }
  if(!b.incoming&&!b.hunter){
   const y=h*.89
   g.fillStyle='#061823bb';g.fillRect(mid-106,y-17,212,26)
   text('专注瞄准　/　'+(guide.assist?'辅助 '+guide.assist+'%':'辅助关闭'),mid,y,13,cyan)
  }
  g.restore()
 }
 const rad=small?43:Math.max(59,Math.min(100,Math.round(h*.117))),rx=w-rad-30,ry=h-rad-41
 const span=b.zone?2000:b.task?1200:2200
 scope(g,b,f,rx,ry,rad,span)




 if(b.zone){
  const mission=b.endless?.order
  if(mission&&!b.respawn){
   const x=small?14:w-220,y=small?144:94
   const tracked=b.mark?.id===mission.id
   const col=mission.hunt?red:gold
   g.fillStyle='#031923cc';g.fillRect(x,y,198,51)
   g.fillStyle=col;g.fillRect(x,y,3,51)
   text(mission.name+'  /  '+(mission.hunt?'王牌追击':b.zone.link?'占点兵力 +1':'低空指挥'),x+12,y+19,13,col,'left')
   text(Math.ceil(mission.until-b.time)+'s',x+185,y+19,12,white,'right')
   text(tracked?'3  解除追踪':'3  标记目标',x+12,y+39,12,white,'left')
   text(mission.hunt?'+750':'+550',x+185,y+39,12,gold,'right')
  }else if(b.time<b.endless?.messageUntil&&!b.respawn)text(b.endless.message,mid,h*.24,14,gold)
  if(b.endless&&b.time<b.endless.until&&!b.incoming&&!b.respawn)text(b.endless.toast,mid,h*.21,15,gold)
  const z=b.zone,r=range(f,z),angle=wrap(Math.atan2(z.x-f.x,f.z-z.z)-f.h)
  const col=z.owner>0?cyan:z.owner<0?red:gold
  const away=z.away+Number(!!z.link)
  const status=z.home===away?(z.home?'相持':'无人驻守'):z.home>away?(z.owner>0?'我方控制':'正在夺取'):(z.owner<0?'敌军控制':'敌军夺取')
  const y=small?93:72
  g.fillStyle='#061921c9';g.fillRect(mid-134,y-23,268,52)
  text(Math.floor(z.blue+1e-6).toString().padStart(2,'0'),mid-103,y,21,cyan)
  text(Math.floor(z.red+1e-6).toString().padStart(2,'0'),mid+103,y,21,red)
  text(z.home+' 架  '+status+'  '+z.away+(z.link?'+1':' 架'),mid,y-4,11,col)
  g.fillStyle='#65747a';g.fillRect(mid-74,y+3,148,4)
  g.fillStyle=z.meter>=0?cyan:red;g.fillRect(mid,y+3,-74*z.meter,4)
  line(mid,y,mid,y+9,white)
  const cue=f.y>z.ceiling?'降至 600 m 以下':z.present?(z.patrol?'巡逻中  ·  不计个人占点':(b.endless?'控制满 60 秒  ·  下一波':'正在参战  ·  先得 60 分')):(Math.abs(angle)<.25?'正前方':angle<0?'◀ 左转':'右转 ▶')+'  距边界 '+Math.max(0,Math.round(r-z.radius))+' m'
  text(cue,mid,y+22,11,z.present?green:gold)
  g.save()
  g.beginPath();g.arc(rx,ry,rad,0,Math.PI*2);g.clip()
  const k=(rad-4)/span,cx=rx+Math.sin(angle)*r*k,cy=ry-Math.cos(angle)*r*k
  g.setLineDash([5,3]);circle(cx,cy,z.radius*k,col);g.setLineDash([])
  g.fillStyle=col;g.fillRect(cx-2,cy-5,4,10)
  g.restore()
 }

 if(b.task){
  const job=b.task
  const wing=b.bots.find(q=>q.id===job.wing),enemy=b.bots.find(q=>q.id===job.enemy)
  const label=job.obscured?'丢失信号':job.shots?'正在压制':job.defend?'回防':'夹击'
  text(job.name+' · '+label,w-20,ry-rad-34,12,cyan,'right')
  text(b.op===1?'按 1 召回':'按住 U 看僚机',w-20,ry-rad-15,11,white,'right')
  if(wing&&enemy&&!enemy.lost&&!job.obscured){
   const point=q=>{
    const r=wrap(Math.atan2(q.x-f.x,f.z-q.z)-f.h),l=Math.min(1,distance(f,q)/span)*(rad-4)
    return [rx+Math.sin(r)*l,ry-Math.cos(r)*l]
   }
   const [x,y]=point(wing),[X,Y]=point(enemy)
   g.setLineDash([3,3]);line(x,y,X,Y,cyan);g.setLineDash([])
   circle(x,y,6,cyan);circle(X,Y,7,red)
  }
 }
 const project=a=>{
  const pos=tip.set(a.x,a.y,a.z).applyMatrix4(cam.matrixWorldInverse)
  if(pos.z>=-3)return null
  pos.applyMatrix4(cam.projectionMatrix)
  if(Math.abs(pos.x)>1||Math.abs(pos.y)>1)return null
  return [mid*(1+pos.x),h*.5*(1-pos.y)]
 }
 const gauge=(x,y,p,c)=>{g.fillStyle='#081c26ac';g.fillRect(x,y,104,6);g.fillStyle=c;g.fillRect(x,y,104*clamp(p,0,1),6)}
 const hp=f.hp/types[f.type].hp
 if(hp<.34||b.flash){
  const vignette=g.createRadialGradient(mid,h*.5,h*.23,mid,h*.5,Math.hypot(mid,h/2))
  vignette.addColorStop(0,'#ff302000');vignette.addColorStop(1,'rgba(240,35,10,'+Math.min(.9,b.flash*1.8+(hp<.34?.31+.14*Math.sin(b.time*8):0))+')')
  g.fillStyle=vignette;g.fillRect(0,0,w,h)
 }
 text(types[f.type].name+'  '+Math.ceil(hp*100)+'%',22,h-110,12,hp<.34?red:green,'left');gauge(22,h-103,hp,hp<.34?red:green)
 text(b.hot?'机炮过热':'炮管温度',22,h-80,11,b.hot?red:white,'left');gauge(22,h-74,b.heat,b.hot?red:gold)
 if(b.zone){
  const z=b.zone,v=project({x:z.x,y:60,z:z.z})
  const s=z.site,dir=wrap(Math.atan2(s.x-f.x,f.z-s.z)-f.h),d=distance(f,s),xy=project(s)
  const col=s.hp?(s.lock>=1?gold:s.selected?cyan:red):green
  const l=Math.min(1,range(f,s)/span)*(rad-5)
  if(s.hp){g.fillStyle=col;g.fillRect(rx+Math.sin(dir)*l-3,ry-Math.cos(dir)*l-3,6,6)}
  const tag=(label,x,y,c)=>{
   const size=label.length*12+16
   g.fillStyle='#031520d9';g.fillRect(x-size/2,y-14,size,20)
   text(label,x,y,12,c)
  }
  if(!b.respawn){
   const away=b.missiles.some(m=>m.target===s)
   text(!s.hp?'雷达已毁 · 舰防断联':away?'对地弹飞行中':s.selected?'对地模式 · 2 返回空战':z.owner===1?'舰防压制中':s.scan?'敌方正在引导':'2 打击雷达 · 可选',26,99,12,col,'left')
   if(s.scan>0){
    const eta=Math.ceil((1-s.scan)*30)/10
    tag('舰防 '+eta.toFixed(1)+' s · 降至 90 m',127,124,red)
    g.fillStyle=red;g.fillRect(26,133,202*s.scan,2)
   }
   if(s.hp&&xy&&xy[1]>110&&xy[1]<h-50&&d<2100){
    const [x,y]=xy,r=s.selected?18:10
    for(const side of [-1,1]){
     line(x-r,y,x,y+r*side,col);line(x+r,y,x,y+r*side,col)
    }
    if(s.selected){
     const X=clamp(x,93,w-93)
     tag('雷达站  '+Math.round(d)+' m',X,y-29,col)
     tag(s.reason||(s.lock<1?'锁定 '+Math.floor(s.lock*100)+'%':b.missile?'导弹装填':'右键发射'),X,y+38,col)
     g.fillStyle=col;g.fillRect(x-23,y+23,46*s.hp/s.max,2)
    }else if(b.time<6&&!away)text('雷达 2',x,y-16,11,gold)
    if(away){
     const missile=b.missiles.find(m=>m.target===s),p=project(missile)
     if(p){g.setLineDash([3,6]);line(p[0],p[1],x,y,'#ffdd9585');g.setLineDash([])}
    }
   }else if(s.hp&&s.selected){
    tag((dir<0?'◀ 左转':'右转 ▶')+' 雷达 '+Math.round(d)+' m',dir<0?91:w-91,h*.38,col)
   }
  }
  if(v&&v[1]>122&&range(f,z)<1750){
   const [x,y]=v,c=z.owner<0?red:z.owner>0?cyan:gold
   line(x-9,y,x,y+7,c);line(x,y+7,x+9,y,c)
   text('CV-08',x,y+22,11,c)
  }
 }
 if(b.op===1){
  const threat=closest(b)
  for(const ship of b.ships){
   const pos=project({...ship,y:42})
   if(ship.hp){
    const angle=wrap(Math.atan2(ship.x-f.x,f.z-ship.z)-f.h)
    const rr=Math.min(1,distance(f,ship)/span)*(rad-5)
    const x=rx+Math.sin(angle)*rr,y=ry-Math.cos(angle)*rr
    g.strokeStyle=cyan;g.strokeRect(x-4,y-4,8,8)
   }
   if(pos&&ship.hp&&distance(f,ship)<2250){
    const danger=threat?.ship===ship
    const c=danger?gold:ship.hp===1?red:cyan
    const [x,y]=pos
    text(ship.name+'  '+(ship.hp===2?'◆◆':'◆◇'),x,y+23,12,c)
    line(x-7,y,x,y+6,c);line(x,y+6,x+7,y,c)
   }
  }
  const list=b.bots.filter(q=>q.hp&&q.dest&&!q.bombed)
  for(const q of b.payloads){
   const p=project(q);if(!p)continue
   const [x,y]=p,col=q.decoy?cyan:red
   circle(x,y,6,col);line(x-10,y,x-5,y,col);line(x+5,y,x+10,y,col)
   if(q.decoy)text('诱偏',x,y-13,11,cyan)
  }
  if(threat){
   const ship=threat.ship,r=Math.round(Math.hypot(ship.x-f.x,ship.z-f.z))
   const action=coverStatus(threat,f)||(b.flare?'干扰冷却 '+b.flare.toFixed(1)+' s':'按 C 诱偏一枚')
   const y=small?83:Math.min(157,h*.265),cx=small?mid:155
   g.fillStyle='#08131ee0';g.fillRect(cx-132,y-20,264,46)
   text(ship.name+'号  '+r+' m   /   命中倒计时 '+threat.left.toFixed(1)+' s',cx,y-3,13,gold)
   text(action,cx,y+16,14,action.startsWith('按')?green:white)
  }else if(!list.length&&b.waves<3)text('下一批  '+Math.ceil(b.waves*18-b.time)+' s   /   航向 000°',mid,71,13,cyan)
  if(!threat&&list.length)text(b.ships[list[0].dest-40].name+'号   /   距投弹 '+Math.ceil(Math.min(...list.map(q=>q.eta)))+' s',mid,71,14,gold)
 }
 if(b.thermal&&f.hp){
  g.save();g.shadowOffsetY=0;g.globalCompositeOperation='lighter';g.shadowBlur=0
  const source=project(f)
  if(source)for(const e of b.effects){
   if(e.kind!=='beam')continue
   const dest=project(e)
   if(!dest)continue
   const [x,y]=dest
   g.globalAlpha=e.life/e.max
   const sx=source[0]+Math.sign(x-source[0])*w*.046
   for(const [width,col] of [[16,'#12688861'],[6,'#32b5fa99'],[2,'#eaffff']]){
    g.lineWidth=width;line(sx,source[1]-6,x,y,col)
   }
   const glow=g.createRadialGradient(x,y,1,x,y,48)
   glow.addColorStop(0,'#fffedc');glow.addColorStop(.18,'#64dbff');glow.addColorStop(1,'#2784d400')
   g.fillStyle=glow;g.fillRect(x-48,y-48,96,96)
  }
  g.restore()
 }
 for(const a of b.bots){
  if(!a.hp)continue
  if((a===b.mark&&b.faded)||(a.id===b.task?.enemy&&a.lost))continue
  const d=distance(f,a),r=wrap(Math.atan2(a.x-f.x,f.z-a.z)-f.h)
  const c=a.team?red:cyan


  const priority=b.endless?.order?.id===a.id


  if(a.lost&&!b.thermal)continue
  const p=project(a);if(!p)continue
  const [x,y]=p,sel=b.target===a&&d<1850,R=clamp(13*h/d,6,31)+(sel?7:0)
  if(priority&&!sel){
   const s=R+6
   line(x-s,y,x,y-s,gold);line(x,y-s,x+s,y,gold)
   line(x+s,y,x,y+s,gold);line(x,y+s,x-s,y,gold)
   text(b.endless.order.name,x,y-s-6,12,gold)
  }
  if(a.id===b.task?.wing)text(b.task.name,x,y+18,12,cyan)
  if(a.assist>b.time&&!sel)text('协同 '+(a.assist-b.time).toFixed(1),x,y-16,11,cyan)
  if(a.distress){
   g.fillStyle='#051e28';g.fillRect(x-17,y+13,34,4)
   g.fillStyle=a.hp>32?cyan:gold;g.fillRect(x-17,y+13,34*a.hp/a.max,4)
  }
  if(!sel&&a.prey!=null&&b.bots.some(q=>q.id===a.prey&&q.hp)){
   const r=R+(sel?10:7)
   line(x-r,y,x,y-r,gold);line(x,y-r,x+r,y,gold)
   line(x+r,y,x,y+r,gold);line(x,y+r,x-r,y,gold)
   if(!sel)text('救援',x,y-r-10,11,gold)
  }
  if(a.kind==='core'&&!sel)text('指挥舰 · R 标记',x,y-30,14,gold)
  if(b.thermal&&a.team){
   const heat=g.createRadialGradient(x,y,0,x,y,R*1.8)
   heat.addColorStop(0,'#fffbd8');heat.addColorStop(.35,'#ffad30cc');heat.addColorStop(1,'#fc283000')
   g.fillStyle=heat;g.fillRect(x-R*2,y-R*2,R*4,R*4)
  }
  if(a.kind==='heavy'&&!sel)text(a.dest?(a.bombed?'已投弹':'投弹 '+Math.ceil(a.eta)+' s'):'轰炸机',x,y+R+26,11,gold)
  if(sel){
   const marked=a===b.mark,locked=b.lock>=1,tail=b.tail>=1
   const color=locked?gold:marked?cyan:red
   const extent=a.kind==='core'?63:a.kind==='heavy'?29:16
   const wide=clamp(extent*h/Math.max(1,d),21,72)+6*(1-b.lock)
   const tall=wide*(.59+.28*Math.abs(Math.sin(a.roll||0)))+3
   const notch=clamp(wide*.32,8,15)
   g.save()
   g.lineWidth=2;g.lineJoin='round'
   for(const sx of [-1,1])for(const sy of [-1,1]){
    const X=x+sx*wide,Y=y+sy*tall
    g.beginPath();g.moveTo(X-sx*notch,Y);g.lineTo(X-sx*3,Y);g.lineTo(X,Y-sy*3);g.lineTo(X,Y-sy*notch)
    g.strokeStyle='#06121a96';g.lineWidth=4;g.stroke()
    g.strokeStyle=color;g.lineWidth=1.8;g.stroke()
   }
   const tx=clamp(x,80,w-80),top=y-tall-11,base=y+tall+9
   const name=a.dest&&!a.bombed?'投弹 '+Math.ceil(a.eta)+' s':a.assist>b.time?'协同':a.state==='截击友军'?'救援':a.revenge>b.time?'反杀机会':a.call||names[a.rank||a.kind]||'目标'
   const label=(marked?'◆ ':'')+(priority?b.endless.order.name:name)+'  '+Math.round(d)+' m'
   const status=b.missile?'装填 '+b.missile.toFixed(1):locked?'锁定  轻点右键':b.lock?'锁定 '+Math.floor(b.lock*100)+'%':'待锁定'
   const tag=(v,X,Y,col)=>{
    g.font='600 11px ui-monospace,Menlo,monospace'
    const width=g.measureText(v).width+14
    g.fillStyle='#041420d4';g.fillRect(X-width/2,Y-12,width,17)
    text(v,X,Y,11,col)
   }
   if(top>73)tag(label,tx,top,marked?cyan:white)
   for(let k=0;k<8;k++){
    const bx=x-24+k*6
    g.fillStyle='#051519af';g.fillRect(bx,base-2,5,5)
    g.fillStyle=color;g.fillRect(bx,base-1,5*clamp(8*b.lock-k,0,1),3)
   }
   if(base<h-58)tag(status,tx,base+17,b.missile?white:color)
   const hp=clamp(a.hp/a.max,0,1)
   g.fillStyle='#071923be';g.fillRect(x-wide-7,y-tall,4,tall*2)
   g.fillStyle=hp>.33?white:red;g.fillRect(x-wide-6,y+tall*(1-2*hp),2,tall*2*hp)
   if(a.kind==='jet'&&(b.tail>.05||a.hitUntil>b.time)){
    const left=x>w*.62,dir=left?-1:1
    const X=x+dir*(wide+52)
    const msg=a.hitUntil>b.time?a.part+'受损':tail?'咬尾 ×1.5':'咬尾 '+Math.floor(100*b.tail)+'%'
    tag(msg,X,y+3,tail?gold:cyan)
    line(X-30,y+12,X+30,y+12,'#082338')
    line(X-30,y+12,X-30+60*clamp(b.tail,0,1),y+12,tail?gold:cyan)
   }
   if(b.lead&&d<1000){
    const v=project(b.lead)
    if(v){
     const [u,vv]=v,col=b.gunLine?gold:cyan
     if(Math.hypot(u-x,vv-y)>18){
      g.setLineDash([3,5]);line(x,y,u,vv,'#adffffaa');g.setLineDash([])
     }
     if(guide.zoom>.2&&Math.abs(vv-aimY)>9&&Math.abs(u-aimX)<95){
      const y=aimY+Math.sign(vv-aimY)*Math.min(43,Math.abs(vv-aimY))
      line(aimX-4,y,aimX+4,y,col)
      line(aimX,aimY+Math.sign(vv-aimY)*7,aimX,y,'#a6f7ee87')
     }
     circle(u,vv,guide.zoom>.2?11:8,col)
     for(const sign of [-1,1])line(u+sign*6,vv,u+sign*12,vv,col)
     if(b.gunLine)circle(u,vv,2.6,gold)
    }
   }
   g.restore()
  }else if(a.team){
   for(const s of [-1,1]){line(x+s*R,y-R,x+s*R,y+R,c);for(const t of [-1,1])line(x+s*R,y+t*R,x+s*R*.48,y+t*R,c)}
  }else{line(x-5,y-7,x,y-11,c);line(x,y-11,x+5,y-7,c)}
 }
 if(!b.respawn&&b.time>0){
  if(b.lastWreck!=null&&!b.incoming&&!b.hunter&&b.pieces.some(p=>p.source===b.lastWreck&&!p.side&&p.age<2.6))
   text('按住 Y 观察残骸',mid,h*.80+22,12,white)
  const a=b.rival&&!b.bots[0].lost?b.bots[0]:b.core?.hp?b.core:b.op===1?b.bots.find(q=>q.hp&&q.dest&&!q.bombed)||b.target:b.target,ready=b.target&&b.target.hp>0&&distance(f,b.target)<980&&b.gunLine
  if(b.mark){
   const m=b.mark
   if(!b.task)text(b.faded?'信号中断':'◆ 追踪  ·  Tab 解除',rx,ry-rad-12,11,gold)
   if(!b.faded&&!project(m)){
    const yaw=wrap(Math.atan2(m.x-f.x,f.z-m.z)-f.h)
    const pitch=Math.atan2(m.y-f.y,Math.hypot(m.x-f.x,m.z-f.z))-f.pitch
    const up=Math.abs(pitch)>Math.abs(yaw),side=b.sideHint
    const x=up?mid:mid+side*(mid-79),y=up?(pitch>0?78:h-82):h*.36
    const range=Math.round(distance(f,m))
    g.fillStyle='#041321cb';g.fillRect(x-65,y-19,130,43)
    text(up?(pitch>0?'▲ 拉升':'▼ 俯冲'):(side<0?'◀ A 左转':'D 右转 ▶'),x,y,14,gold)
    text(range+' m  ·  '+Math.round(Math.abs(up?pitch:yaw)*57.296)+'°',x,y+17,12,white)
   }
  }else if(a&&a.hp>0&&!project(a)){
   const yaw=wrap(Math.atan2(a.x-f.x,f.z-a.z)-f.h)
   const pitch=Math.atan2(a.y-f.y,Math.hypot(a.x-f.x,f.z-a.z))-f.pitch
   if(Math.abs(yaw)<Math.abs(pitch))text(pitch>0?'▲ 拉升':'▼ 俯冲',mid,pitch>0?74:h-65,15,gold)
   else text(yaw<0?'◀ 追击':'追击 ▶',mid+Math.sign(yaw)*(mid-56),h*.34,15,gold)
  }
  if(ready||b.hot){
   const q=b.target&&project(b.target)
   const x=q&&Math.abs(q[0]-mid)<130&&Math.abs(q[1]-h*.546)<90?mid+(q[0]<mid?1:-1)*Math.min(158,mid-72):mid
   g.fillStyle='#05151ec9';g.fillRect(x-66,h*.546-16,132,23)
   text(b.hot?'过热 · 松开左键':'对准  /  左键点射',x,h*.546,12,b.hot?gold:green)
  }
 }
 if(b.thermal){
  text('相位贯穿   '+b.thermal.toFixed(1)+' s',mid,h*.18,17,cyan)
  g.shadowBlur=0;g.fillStyle='#75d9f419';for(let j=0;j<h;j+=5)g.fillRect(0,j,w,1)
 }
 const event=[0,5,20,28,45,60,71,75][b.phase]
 if(b.op===2&&b.phase>=2&&b.time-event<3.3&&!b.respawn&&!b.thermal&&!b.incoming){
  const msg=['','','敌机咬尾　 /　 来袭时按 C','舰队弹幕　 /　 按住 B 掠海','友舰求援　 /　 拦截三架轰炸机','相位武器就绪　 /　 按 T 贯穿敌群','发现指挥舰　 /　 等待护盾失效','护盾解除　 /　 按 R 标记指挥舰'][b.phase]
  const y=Math.max(108,h*.17)
  g.fillStyle='#081824c7';g.fillRect(mid-144,y-21,288,32)
  text(msg,mid,y,14,gold)
 }
 if(b.combo>1&&b.time-b.last<5){
  text('×'+b.combo,w-32,h*.26,30,gold,'right')
  g.fillStyle=gold;g.fillRect(w-128,h*.26+9,96*(1-(b.time-b.last)/5),3)
 }
 if(b.time-b.last<.32){
  g.fillStyle='rgba(255,175,78,'+(.115*(1-(b.time-b.last)/.32))+')';g.fillRect(0,0,w,h)
 }
 if(b.hit){for(let i of [-1,1])for(let j of [-1,1])line(aimX+i*6,aimY+j*6,aimX+i*15,aimY+j*15,gold)}
 if(f.shield>0&&!b.respawn)text('保护  '+f.shield.toFixed(1)+' s',22,h-131,11,cyan,'left')
 if(b.hunter?.hp&&!b.incoming&&!b.respawn){
  const a=b.hunter
  const dir=wrap(Math.atan2(a.x-f.x,f.z-a.z)-f.h)
  text((dir<0?'左后方':'右后方')+'追兵  '+Math.round(a.range)+' m   /   '+(b.task?.defend?'僚机回防中':!b.rival&&b.radio<=b.time?'1 呼叫掩护 · Z 自行诱越':b.mark===a?'Z 减速诱越':b.mark?'双按 Tab 换追兵 · Z 减速':'Tab 盯追兵 · Z 减速'),mid,h*.89,14,red)
 }
 if(!b.incoming&&!b.respawn&&b.zone?.site.scan>.08){
  const eta=(1-b.zone.site.scan)*3,y=Math.max(140,h*.245)
  g.fillStyle='#321806d9';g.fillRect(mid-142,y-19,284,31)
  text('舰防锁定  '+eta.toFixed(1)+' s   /   降到 90 m 以下',mid,y+2,13,gold)
 }
 if(b.incoming&&b.threat&&!b.respawn){
  const {gap,yaw,ship}=b.threat
  const pulse=.5+.5*Math.cos(b.time*12)
  const side=yaw<0?-1:1
  const y=Math.max(150,h*.274)
  const dir=Math.abs(yaw)<.6?'正前':Math.abs(yaw)>2.6?'正后':side<0?'左侧':'右侧'
  g.save()
  const wash=g.createLinearGradient(0,0,w,0)
  wash.addColorStop(0,'#ff2900');wash.addColorStop(.18,'#ed240000');wash.addColorStop(.82,'#ed240000');wash.addColorStop(1,'#ff2900')
  g.globalAlpha=.13+.17*pulse;g.fillStyle=wash;g.fillRect(0,0,w,h)
  g.globalAlpha=1
  g.fillStyle='#33080ced';g.fillRect(mid-149,y-25,298,55)
  g.fillStyle='#ff5133';g.fillRect(mid-149,y-25,298,3)
  text((ship?'舰防导弹':'导弹来袭')+'   '+dir+'   '+Math.round(gap)+' m',mid,y-2,16,'#ffb297')
  text(b.flare?(b.evade?'全力转向规避':'空格  /  急闪规避'):'按 C  /  释放热诱弹',mid,y+20,16,white)
  g.translate(rx,ry);g.rotate(yaw);g.fillStyle='#ff5336'
  g.beginPath();g.moveTo(0,-rad+7);g.lineTo(-8,-rad-9);g.lineTo(8,-rad-9);g.fill()
  g.restore()
 }
 if(b.until>b.time&&!b.respawn)text(b.notice,mid,h*.80,18,gold)
 if(b.respawn&&b.rotation&&!b.over){
  const t=types[b.nextJet],tier=b.nextJet===3?'强化调拨':b.nextJet===4?'预备调拨':'常备座机'
  const col=b.nextJet===3?cyan:b.nextJet===4?gold:green
  const y=h*.48
  g.fillStyle='#02090f82';g.fillRect(0,0,w,h)
  g.fillStyle='#061821ee';g.fillRect(mid-186,y-75,372,154)
  text('战机损毁　 /　 '+tier,mid,y-47,13,col)
  text(t.name,mid,y-14,23,white)
  text('耐久 '+t.hp+'　·　导弹补给 '+t.reload.toFixed(2)+' 秒',mid,y+10,13,col)
  text(b.nextJet===4?'跟紧编队 · 按 1 请求掩护':b.nextJet===3?'高速截击 · 近身收油防止冲过头':'从航母后方复飞 · 按住 B 返回战区',mid,y+34,12,white)
  text(b.respawn.toFixed(1)+' 秒后出击',mid,y+61,13,col)
  g.fillStyle=col;g.fillRect(mid-186,y+76,372*(1-b.respawn/2.3),3)
 }else if(b.respawn&&!b.rival&&!b.over){
  g.fillStyle='#040c1688';g.fillRect(0,0,w,h)
  text('战机损毁  /  '+b.cause+' 击落',mid,h*.41,22,red)
  text('来袭按 C 干扰　·　空格急闪',mid,h*.49,17,white)
  text(b.respawn.toFixed(1)+' s  后重新出击',mid,h*.56,15,green)
 }
 if(f.warning)text(f.warning,mid,h*.25,18,gold)
 }
}
