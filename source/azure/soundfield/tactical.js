import {scope} from './radar.js'
// Heading-up plot. Draw once on opening the paused command deck.
export function plot(b,f,canvas,readout){
 const ctx=canvas.getContext('2d')
 ctx.setTransform(2,0,0,2,0,0)
 ctx.clearRect(0,0,200,188)
 const ch=Math.cos(f.h),sh=Math.sin(f.h),zone=b.zone
 const target=b.hunter?.hp?b.hunter:b.mark?.hp?b.mark:b.target
 const range=a=>Math.hypot(a.x-f.x,a.z-f.z)
 const radius=Math.ceil(Math.max(1550,zone?range(zone)+zone.radius:0,target?range(target)+120:0)/500)*500
 const k=80/radius
 const rel=a=>[(a.x-f.x)*ch+(a.z-f.z)*sh,(a.z-f.z)*ch-(a.x-f.x)*sh]
 scope(ctx,b,f,100,94,82,radius,true)
 ctx.translate(100,94)
 const ring=(x,y,r,color,fill)=>{
  ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);ctx.strokeStyle=color;ctx.stroke()
  if(fill){ctx.fillStyle=fill;ctx.fill()}
 }
 ctx.save();ctx.beginPath();ctx.arc(0,0,82,0,7);ctx.clip()
 if(zone){
  const [x,y]=rel(zone)
  const col=zone.owner>0?'#74e5cd':zone.owner<0?'#ff8067':'#ffc56c'
  ring(k*x,k*y,k*zone.radius,col,col+'16')
  ctx.fillStyle=col;ctx.fillRect(k*x-3,k*y-6,6,12)
 }
 if(zone?.site.hp){
  const [x,y]=rel(zone.site)
  ctx.fillStyle='#ff8469';ctx.fillRect(x*k-3,y*k-3,6,6)
 }
 ctx.restore()
 const visible=target?.hp&&!target.lost
 const ref=visible?target:zone
 const lines=['机头朝上　 /　外圈 '+(radius/1000).toFixed(1)+' km']
 if(ref){
  const [x,y]=rel(ref)
  const angle=Math.round(Math.atan2(x,-y)*180/Math.PI)
  lines.push((visible?(b.hunter===target?'追兵':'目标'):'航母')+'　'+(Math.abs(angle)<3?'正前方':(angle<0?'左':'右')+Math.abs(angle)+'°')+'　'+Math.round(range(ref))+' m')
  if(visible){
   const delta=Math.round(target.y-f.y)
   lines.push(Math.abs(delta)<5?'与目标基本同高':('目标比你'+(delta>0?'高':'低')+' '+Math.abs(delta)+' m'))
  }
 }
 if(zone)lines.push(zone.present?'已进入争夺区':f.y>zone.ceiling?'降至 '+zone.ceiling+' m 以下':'距战区 '+Math.round(Math.max(0,range(zone)-zone.radius))+' m')
 lines.push('白色为本机，青色为友机，红色为敌机。'+(zone?'矩形为航母。':''))
 readout.textContent=lines.join('\n')
}
