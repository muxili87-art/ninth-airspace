import {fields,cells} from './terrain.mjs'
const tau=2*Math.PI
// Trace the positive-height rows once. The display operates in horizontal metres.
const shores=fields.map(f=>{
 const path=new Path2D(),right=[]
 for(let j=0;j<=cells;j+=2){
  let lo=cells,hi=0
  for(let i=0;i<=cells;i++)if(f.values[j*(cells+1)+i]>1){lo=Math.min(lo,i);hi=i}
  if(hi<=lo)continue
  const z=f.z+f.d*(2*j/cells-1)
  path.lineTo(f.x+f.w*(2*lo/cells-1),z)
  right.push([f.x+f.w*(2*hi/cells-1),z])
 }
 for(const point of right.reverse())path.lineTo(...point)
 path.closePath()
 return {path,x:f.x,z:f.z,size:Math.max(f.w,f.d)}
})
const tracks=new WeakMap()
let beam
function sweep(){
 if(beam)return beam
 beam=document.createElement('canvas');beam.width=beam.height=384
 const g=beam.getContext('2d')
 g.translate(192,192)
 for(let i=0;i<96;i++){
  g.fillStyle='rgba(70,255,179,'+(.24*(1-i/96)**2)+')'
  g.beginPath();g.moveTo(0,0);g.arc(0,0,191,-(i+1)*.016,-i*.016);g.fill()
 }
 g.fillStyle='#76ffd58c';g.fillRect(0,-1,191,1.8)
 return beam
}
export function scope(g,b,f,x,y,r,range,deck=false){
 const scale=(r-2)/range,cos=Math.cos(f.h),sin=Math.sin(f.h)
 const px=a=>((a.x-f.x)*cos+(a.z-f.z)*sin)*scale
 const py=a=>((a.z-f.z)*cos-(a.x-f.x)*sin)*scale
 const ring=(radius,color)=>{
  g.beginPath();g.arc(0,0,radius,0,tau);g.strokeStyle=color;g.stroke()
 }
 g.save();g.translate(x,y);g.lineWidth=1;g.textAlign='center';g.textBaseline='middle'
 ring(r+3,'#81dfcd80');g.fillStyle='#021719e8';g.fill()
 g.save();ring(r,'#7cfacbb0');g.clip()
 g.save();g.rotate(-f.h);g.scale(scale,scale);g.translate(-f.x,-f.z)
 g.fillStyle='#15433c';g.strokeStyle='#408372';g.lineWidth=.72/scale
 for(const a of shores)if(Math.abs(a.x-f.x)<range+a.size&&Math.abs(a.z-f.z)<range+a.size){g.fill(a.path);g.stroke(a.path)}
 g.restore()
 for(const q of [.25,.5,.75])ring(q*r,q===.5?'#7ef5cb69':'#70eab937')
 g.fillStyle='#92ffda44';g.fillRect(-r,0,2*r,.7);g.fillRect(0,-r,.7,2*r)
 g.save()
 for(const t of [-.52,.52]){
  g.save();g.rotate(t);g.fillRect(0,-r,.8,r);g.restore()
 }
 g.rotate(-f.h)
 for(let i=0;i<72;i++){
  const major=i%6===0
  g.fillStyle=major?'#cbffea':'#a1efd3a0';g.fillRect(-.5,-r,major?1.6:1,major?7:3)
  g.rotate(tau/72)
 }
 g.restore()
 const phase=(b.time*2.55-f.h)%tau
 if(!deck){g.save();g.rotate(phase);g.drawImage(sweep(),-r,-r,r*2,r*2);g.restore()}
 for(const a of b.bots){
  if(!a.hp||a.lost&&!b.thermal||a===b.mark&&b.faded||a.kind==='core'){
   tracks.delete(a);continue
  }
  let points=tracks.get(a)
  if(!points){points=[];tracks.set(a,points)}
  if(!points.length||b.time-points[0].t>.21){
   points.unshift({x:a.x,z:a.z,t:b.time});if(points.length>6)points.pop()
  }
  const col=a.team?'#ff8169':'#66edff',u=px(a),v=py(a)
  g.fillStyle=col
  for(let i=1;i<points.length;i++){
   g.globalAlpha=.78-i*.12;g.fillRect(px(points[i])-1,py(points[i])-1,2,2)
  }
  g.globalAlpha=1
  const d=Math.hypot(u,v),selected=a===b.mark||a===b.hunter||a===b.target&&b.lock>0
  if(d>r&&!selected&&a.id!==b.task?.wing)continue
  const factor=Math.min(1,(r-6)/(d||1))
  g.save();g.translate(u*factor,v*factor)
  if(selected||a.id===b.task?.wing||a.id===b.endless?.order?.id)ring(7.5,a===b.hunter?'#ff572c':a.team?'#ffcf71':'#8fffff')
  if((phase-Math.atan2(v,u)+tau*100)%tau<.44)ring(5.4,col+'90')
  g.rotate(d>r?Math.atan2(u,-v):a.h-f.h)
  g.lineWidth=1.2;g.strokeStyle='#06171d'
  g.beginPath();g.moveTo(0,-5.7);g.lineTo(4,3.6);g.lineTo(0,2);g.lineTo(-4,3.6);g.closePath();g.stroke();g.fill()
  g.restore()
 }
 g.restore()
 g.font='bold 10px monospace'
 if(r>=60)for(let i=0;i<4;i++){
  const a=i*tau/4-f.h
  g.fillStyle=i?'#c9f4de':'#ffdb8c';g.fillText('NESW'[i],Math.sin(a)*(r+10),-Math.cos(a)*(r+10))
 }
 g.fillStyle='#ffffff';g.strokeStyle='#021618';g.lineWidth=2
 g.beginPath();g.moveTo(0,-7);g.lineTo(5,5);g.lineTo(0,3);g.lineTo(-5,5);g.closePath();g.stroke();g.fill()
 if(!deck){
  g.fillStyle='#02171bc9';g.fillRect(-51,r+16,102,15)
  g.fillStyle='#afffe0';g.fillText(String(Math.round((f.h%tau)*360/tau+360)%360).padStart(3,'0')+'°  /  '+(range/1000).toFixed(1)+' KM',0,r+24)
 }
 g.restore()
}
