import * as T from 'three'
import {maxBodies} from './debris.mjs'

import {split} from './fracture.js'
export function wreckage(scene,groups,u){
 const parts={},pool=[],mat=new T.MeshStandardMaterial({vertexColors:true,color:0xc7bbbb,side:T.DoubleSide,roughness:.81})
 for(const [name,group] of Object.entries(groups))parts[name]=split(group.geometry,name==='heavy')
 for(let i=0;i<maxBodies;i++){
  const mesh=new T.Mesh(parts.line[1],mat)
  mesh.visible=false;mesh.frustumCulled=false
  scene.add(mesh);pool.push(mesh)
 }
 const sections={},fins=[]
 for(const [name,group] of Object.entries(parts))sections[name]=split(group[1],name==='heavy',2)
 for(let j=0;j<12;j++){
  const plate=new T.Mesh(sections.line[0],mat)
  plate.visible=false;plate.frustumCulled=false;fins.push(plate);scene.add(plate)
 }
 const light=new T.PointLight(0xff8b39,0,410,2)
 scene.add(light)
 const rings=Array.from({length:4},()=>new T.Vector4())
 u.rings={value:rings};u.ringCount={value:0};u.blastLight={value:new T.Vector4()}
 const pivot=new T.Vector3()
 return (b,f,low,dot)=>{
  let n=0,used=0
  for(const p of b.pieces){
   const distance=Math.hypot(p.x-f.x,p.z-f.z,p.y-f.y)
   if((distance>1900||low&&p.side&&distance>640)&&p.source!==b.lastWreck)continue
   const mesh=pool[n++]
   mesh.visible=true;mesh.geometry=parts[p.type][p.side+1]
   mesh.rotation.set(p.pitch,-p.h,-p.roll,'YXZ')
   mesh.position.copy(p).sub(pivot.set(p.offset,0,0).applyQuaternion(mesh.quaternion))
   // Secondary failure of the centre fuselage. Far wrecks keep one body.
   if(!p.side&&p.sections&&used+2<=fins.length){
    mesh.geometry=sections[p.type][1]
    for(const q of p.sections){
     const part=fins[used++]
     part.geometry=sections[p.type][q.sign+1]
     part.visible=q.y>0
     part.rotation.set(q.pitch,-q.h,q.roll,'YXZ')
     part.position.copy(q).sub(pivot.set(0,0,q.offset).applyQuaternion(part.quaternion))
     if(q.y>0&&q.age<1.43){
      const glow=1-q.age/1.43
      dot(q.x,q.y,q.z,-(2+glow*3),1,.62,.2,glow)
      dot(q.x-q.dx*.055,q.y-q.dy*.055,q.z-q.dz*.055,-6,.19,.17,.15,glow*.48)
     }
    }
   }
   if(p.side&&low)continue
   smoke(p.trail,p.age,!!p.side,low,dot)
  }
  for(let i=used;i<fins.length;i++)fins[i].visible=false
  for(let i=n;i<pool.length;i++)pool[i].visible=false
  let best=0,flash=0
  u.ringCount.value=0
  for(let j=b.effects.length-1;j>=0;j--){
   const e=b.effects[j],t=e.max-e.life
   if(e.kind==='fire'&&t<.82){
    const power=Math.min(1,t*36+.2)*Math.exp(-5*t)
    const value=power/(1500+(f.x-e.x)**2+(f.y-e.y)**2+(f.z-e.z)**2)
    if(value>best){best=value;light.position.copy(e).addScaledVector({x:e.vx,y:e.vy,z:e.vz},(1-Math.exp(-3.8*t))/3.8);flash=power*e.size}
   }
   if(e.kind==='splash'&&u.ringCount.value<4){
    rings[u.ringCount.value++].set(e.x,-e.z,t,e.strength)
   }
  }
  light.intensity=flash*56000
  u.blastLight.value.set(light.position.x,light.position.y,-light.position.z,flash)
 }
}
function smoke(trail,now,side,low,dot){
 const step=low?2:1
 for(let i=0;i<trail.length;i+=step){
  const q=trail[i],age=now-q.t
  if(age>=1.36)continue
  const r=(side?.53:1)*(.91+.19*Math.sin(15*q.t))
  const alpha=(1-age/1.36)*(side?.26:.48)
  const x=q.x+age*(3+3*Math.cos(4*q.t)),y=q.y+age*(11+3*Math.sin(6*q.t))
  const ember=(1-Math.min(1,age*3.6))*Math.max(0,1-now/(side?1.1:5.8))
  dot(x,y,q.z,-r*(9+age*21),.15+.13*age,.134+.11*age,.135+.1*age,alpha)
  if(ember>0){
   dot(x,y,q.z,-r*(8+age*9),1,.49,.12,alpha*ember)
   dot(x,y,q.z,r*3.6,1,.51,.12,ember*.54)
  }
 }
}
export function strike(e,t,low,dot){
 if(t<1.36&&(e.main||!low))smoke(e.trail,e.age+t,!e.main,low,dot)
 const size=e.strength,water=e.kind==='splash'
 const opacity=Math.max(0,1-t/e.max)
 const count=low?16:e.main?42:22
 for(let k=0;k<count;k++){
  const u=t-(k%7)*.021
  if(u<0)continue
  const theta=k*2.4+e.h
  const reach=size*(6+(k*17)%27)*(1-Math.exp(-u*1.2))
  const forward=water?Math.min(110,e.horizontal)*.24*(1-Math.exp(-2*u)):reach*.68
  const x=e.x+Math.sin(theta)*reach+Math.sin(e.h)*forward
  const z=e.z-Math.cos(theta)*reach-Math.cos(e.h)*forward
  if(water){
   const speed=Math.min(33,e.vertical*.62)*( .35+.14*(k%6))*Math.sqrt(size)
   const y=e.y+speed*u-4.905*u*u
   if(y<0)continue
   const width=3.4+size*(3+4*Math.sin(k)**2)+u*3
   dot(x,y,z,-width,.76,.87,.94,opacity*.87)
   dot(x,y+width*.5,z,width*.56,.86,.95,1,opacity*.65)
   if(!low&&k%2===0)dot(x,Math.max(1,y-speed*.15),z,-width*1.2,.65,.74,.82,opacity*.57)
  }else{
   dot(x,e.y+size*(5+u*(4+k%12)),z,-size*(9+21*u),k%3?.34:1,.26,.18,opacity*(k%3?.64:Math.max(0,1-u*2)))
  }
 }
}

// Expanding fuel and hot metal separate: vapor sheds its forward velocity faster.
export function rupture(e,t,low,dot,tracer){
 const s=e.size,h=e.h,c=Math.cos(h),n=Math.sin(h),seed=e.seed
 const shift=(1-Math.exp(-3.8*t))/3.8
 const x=e.x+e.vx*shift,y=e.y+e.vy*shift,z=e.z+e.vz*shift
 const life=Math.max(0,1-t/e.max)
 const expansion=s*(2+11*(1-Math.exp(-4*t)))
 for(let i=0;i<(low?8:15);i++){
  const theta=i*2.399+seed,side=Math.sin(theta)*expansion,up=Math.cos(theta)*expansion
  const drift=shift*(.18+.155*(i%5))
  const u=x+c*side-e.vx*drift,v=y+up-e.vy*drift+13*t,w=z+n*side-e.vz*drift
  const heat=Math.max(0,1-t/(.48+.12*(i%5)))
  const r=expansion*(1.1+.21*(i%4))
  dot(u,v,w,-r*(1.3+t),.125+.18*heat,.135+.06*heat,.14,.52*life*Math.min(1,t*3.5))
  if(heat)dot(u,v-3*t,w,-r*1.65,1,.42,.09,Math.sqrt(heat))
 }
 if(t<.62){
  const heat=1-t/.62
  dot(x,y,z,-expansion*2.3,1,.54,.15,heat)
  dot(x,y,z,expansion*3.2,1,.48,.12,.39*heat)
 }
 if(t<.85)for(let j=0;j<(low?11:22);j++){
  const theta=seed+j*2.399,impulse=18+(j*31)%49
  const dx=Math.cos(theta)*impulse,dz=Math.sin(theta)*impulse,dy=Math.sin(j*7.31)*impulse
  const distance=(1-Math.exp(-1.48*t))/1.48
  const fade=1-t/.85
  const vx=dx+e.vx,vy=dy+e.vy,vz=dz+e.vz
  tracer(e.x+vx*distance,e.y+vy*distance-4.905*t*t,e.z+vz*distance,
   vx,vy-9.81*t,vz,Math.min(distance,.04*fade),2,fade*1.48)
 }
 if(t<.21)dot(x,y,z,s*(36+t*110),1,.855,.52,Math.exp(-t*17))
}
