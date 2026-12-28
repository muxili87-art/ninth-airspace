import * as T from 'three'
import {battle,launch,stepBattle} from './battle.mjs'
import {station} from './mounts.mjs'
import {clamp} from './flight.mjs'

// Script only the formation and camera. Use the game's hardpoints, guidance,
// contact, damage, breakup and exhaust systems for the shot.
export function reel(type){
 const b=battle(0),f=launch(type)
 Object.assign(f,{x:0,y:125,z:-95,boost:.66,throttle:.9,v:156})
 const foe=b.bots.find(a=>a.team)
 Object.assign(foe,{hp:65,max:65,v:122,y:146,z:-1150,h:0,rank:'line',skill:1,pitch:0})
 b.bots=[foe];b.candidates=[foe];b.reel={stage:'编队接近',foe,hit:0}
 return {b,f}
}
export function advanceReel(b,f,dt){
 const r=b.reel,a=r.foe
 const flight=b.missiles[0]
 const step=dt*(flight?flight.age<.34?.32:flight.age>1.63?.61:.56:r.hit?tween(b.time-r.hit,.16,.56)*.48+.28:1)
 const t=b.time+step
 f.boost=.22+.75*tween(t,.12,2.6);f.time=t;f.z-=f.v*step
 f.roll=.26*Math.sin(t*1.4)*Math.max(0,1-t/4.5)
 f.pitch=.015*Math.sin(t*1.7)
 f.y=124+Math.sin(t)*3
 if(a.hp){
  a.z-=a.v*step
  a.x=28+172*Math.max(0,1-t/3.4)**2
  a.roll=.37*Math.cos(t*1.07);a.h=-.04*Math.cos(t*1.2)
 }
 stepBattle(b,f,{gun:t>1.12&&t<1.91,missile:t>4.55&&!b.salvo},step)
 if(!a.hp&&!r.hit){r.hit=t;b.bots=[];b.candidates=[]}
 r.stage=r.hit?'目标击毁':b.missiles[0]?.lit?'弹载追踪':b.salvo?'武器离架':t<2.4?'低空接近':t<3.65?'搜索目标':'锁定完成'
 return r.hit&&t-r.hit>2.05
}
function tween(x,a,b){const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)}
const focus=new T.Vector3()
export function reelCamera(view,b,f){
 const t=b.time,r=b.reel,a=r.foe,m=b.missiles[0]
 const orbit=clamp(t/3,0,1),s=orbit*orbit*(3-2*orbit)
 const aspect=view.aspect,wide=aspect>1.13
 let bank=0,pan=wide?.255:.025
 if(r.hit){
  const p=b.pieces.find(q=>!q.side)||a
  const age=t-r.hit,step=tween(age,0,1.95)
  view.position.set(p.x-28-37*step,p.y+7+20*step,p.z+63-77*step)
  focus.set(p.x,p.y+2,p.z)
  view.fov=52+7*Math.exp(-age*8)
  bank=-.13+step*.23+.016*Math.sin(81*age)*Math.exp(-age*7)
  pan=wide?.182:0
 }else if(m?.lit&&m.age>.47){
  const dx=Math.sin(m.h),dz=-Math.cos(m.h)
  const surge=tween(m.age,.47,1.85)
  view.position.set(m.x-dx*(6+surge*4)-2.18,m.y+1.25+surge*.45,m.z-dz*(6+surge*4))
  focus.set(m.x+dx*29,m.y+29*Math.sin(m.pitch),m.z+dz*29)
  bank=.18*(1-surge)-.035
  pan=wide?.16:0
  view.fov=64-19*surge
 }else if(t>4.13){
  const q=m||station(f,0),age=m?.age||0
  const sweep=tween(t,4.13,4.55),kick=tween(age,.18,.47)
  view.position.set(q.x-5.25+sweep*1.32+kick,q.y-1.18+kick*1.92,q.z+1.45+2.28*sweep+2.2*kick)
  focus.set(q.x,q.y,q.z-.4-1.7*kick)
  view.fov=49+13*kick
  bank=-.16+.24*kick
  pan=wide?.21:0
 }else{
  view.position.set(f.x-36*(1-s)-4,f.y+14-5*s,f.z+18+27*s)
  focus.set(f.x,f.y+2+4*s,f.z-2-7*s)
  view.fov=56+clamp(1.45-aspect,0,1)*27
 }
 view.lookAt(focus)
 view.rotateY(pan);view.rotateZ(bank)
 if(!r.hit&&!m?.lit)view.rotateZ(-.085*(1-s))
 view.updateProjectionMatrix()
}
const v=new T.Vector3()
export function reelHud(g,w,h,b,f,cam){
 const r=b.reel,t=b.time
 if(t<2.18||r.hit||t>4.13&&!(b.missiles[0]?.age>.47))return
 v.copy(r.foe).project(cam)
 if(Math.abs(v.x)>1||Math.abs(v.y)>1||v.z>1)return
 const x=(v.x+1)*w/2,y=(1-v.y)*h/2
 const flying=!!b.missiles[0]?.lit
 const lock=clamp((t-2.4)/1.25,0,1)
 const d=Math.round(focus.copy(r.foe).distanceTo(b.missiles[0]||f))
 const col=flying?'#fff0bf':lock===1?'#ffdd81':'#93ffd9'
 const R=clamp(22*h/Math.max(5,d),21,76)+24*(1-lock)
 g.save()
 g.globalAlpha=clamp((t-2.18)*4,0,1)
 g.strokeStyle=col;g.lineWidth=1.7;g.shadowBlur=3;g.shadowColor='#031a28'
 for(const i of [-1,1])for(const j of [-1,1]){
  const X=x+R*i,Y=y+R*.71*j
  g.beginPath();g.moveTo(X-i*12,Y);g.lineTo(X,Y);g.lineTo(X,Y-j*12);g.stroke()
 }
 g.font='bold 12px monospace';g.textAlign='center';g.fillStyle=col
 g.fillText(d+' M',x,y-R*.71-11)
 for(let i=0;i<12;i++){
  g.fillStyle=i<12*lock?col:'#173941aa'
  g.fillRect(x-36+i*6,y+R*.71+8,4,3)
 }
 g.fillStyle=col
 g.fillText(flying?'TRACK  /  01':b.salvo?'FOX  2':lock===1?'LOCK':'SCAN',x,y+R*.71+28)
 if(!flying&&w>830){
  const X=w*.68,Y=h*.71
  g.fillStyle='#071620a6';g.fillRect(X-139,Y-18,278,48)
  g.fillStyle=col;g.fillText('AAM    '+(b.salvo?'03':'04')+'    /    '+(b.salvo?'已发射':lock===1?'发射就绪':'正在锁定'),X,Y)
  for(let i=0;i<38;i++)if(i<38*lock)g.fillRect(X-112+i*6,Y+10,4,6)
 }
 g.restore()
}
