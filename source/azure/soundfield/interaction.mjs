import {crest} from './swell.mjs'
import {clamp} from './flight.mjs'
// 256 m local height field, in metres. World-addressed circular storage.
export const N=128,cell=2
const key=(x,z)=>(z&127)*N+(x&127)
const zero=()=>new Float32Array(N*N)
export class WaterPhysics{
 constructor(field){
  this.field=field;this.h=zero();this.rate=zero();this.foam=zero()
  this.bytes=new Uint8Array(4*N*N);this.reset()
 }
 reset(){
  this.h.fill(0);this.rate.fill(0);this.foam.fill(0);this.bytes.fill(0)
  this.cx=null;this.cz=null;this.age=100;this.carry=0;this.visible=false
  this.particles=[];this.seed=2199;this.count=[0,0];this.hits=0
 }
 rand(){return (this.seed=Math.imul(this.seed,1664525)+1013904223>>>0)/4294967296}
 surface(x,z,time){
  const base=crest(this.field,x,-z,time)
  return base+this.h[key(Math.round(x/cell),Math.round(z/cell))]
 }
 move(x,z){
  const cx=Math.floor(x/cell),cz=Math.floor(z/cell)
  const clear=i=>{this.h[i]=this.rate[i]=this.foam[i]=0}
  if(this.cx!==null){
   for(let a=Math.min(cx,this.cx);a<Math.max(cx,this.cx);a++)
    for(let i=0;i<N;i++)clear(key(a+64,i))
   for(let a=Math.min(cz,this.cz);a<Math.max(cz,this.cz);a++)
    for(let i=0;i<N;i++)clear(key(i,a+64))
  }
  this.cx=cx;this.cz=cz
 }
 clearance(f){
  if(f.y>38)return 0
  const w=14*Math.cos(f.roll),x=w*Math.cos(f.h),z=w*Math.sin(f.h),dip=13*Math.sin(f.roll)
  const highest=Math.max(this.surface(f.x+x,f.z+z,f.time)+dip,this.surface(f.x-x,f.z-z,f.time)-dip,this.surface(f.x,f.z,f.time))
  return clamp(highest-10.8*Math.abs(Math.sin(f.roll)),0,5)
 }
 // A compact pressure pulse with a shoulder of opposite sign. Its integral is zero.
 pulse(x,z,power){
  const a=Math.round(x/cell),b=Math.round(z/cell)
  for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){
   const k=key(a+i,b+j),r=i*i+j*j
   this.rate[k]+=power*(r===0?-1:r===1?-.45:r===2?.10:r===4?.26:r===5?.17:0)
   if(r<=2)this.foam[k]=Math.min(1,this.foam[k]+power*.105*(1-r*.27))
  }
 }
 // Damped linear wave equation. Gravity and effective mixing depth set propagation speed.
 solve(dt){
  const c2=9.81*4.8/(cell*cell),h=this.h,v=this.rate
  for(let j=-64;j<64;j++){
   let row=((this.cz+j)&127)*N
   for(let i=-64;i<64;i++){
    let k=row+((this.cx+i)&127)
    if(i===-64||i===63||j===-64||j===63){v[k]=h[k]=this.foam[k]=0;continue}
    const lap=h[row+((k+1)&127)]+h[row+((k-1)&127)]+h[(k+N)&16383]+h[(k-N)&16383]-4*h[k]
    v[k]+=dt*(c2*lap-1.58*v[k])
   }
  }
  for(let k=0;k<h.length;k++){
   h[k]+=dt*v[k]
   this.foam[k]=Math.min(1,this.foam[k]*(1-dt*.97)+dt*Math.max(0,Math.abs(v[k])-1.3)*.19)
  }
 }
 emit(f,dt,low){
  const cx=Math.cos(f.h),sz=Math.sin(f.h),speed=f.v*Math.cos(f.pitch)
  for(const side of [-1,1]){
   const offset=side*10.9*Math.cos(f.roll)
   const x=f.x+cx*offset-5*sz,z=f.z+sz*offset+5*cx
   const level=this.surface(x,z,f.time)
   const gap=f.y-10.9*side*Math.sin(f.roll)-level
   const load=clamp((22-gap)/15,0,1.32)**2*clamp((speed/100)**1.34,.08,2.7)
   if(load<.008)continue
   this.age=0
   this.pulse(x,z,load*dt*speed*.56)
   const idx=side>0?1:0
   this.count[idx]+=Math.min(load,2.35)*dt*(low?530:1380)
   const num=Math.floor(this.count[idx]);this.count[idx]-=num
   for(let j=0;j<num&&this.particles.length<(low?1400:3600);j++){
    const seed=this.rand(),r=side*(4+this.rand()*15)*Math.sqrt(load),l=speed*dt*this.rand()
    const dx=(this.rand()-.5)*3.9
    this.particles.push({x:x-l*sz+cx*dx,y:level+.09,z:z+l*cx+sz*dx,
     vx:cx*r-sz*3,vy:(4+seed*14)*Math.sqrt(load),vz:sz*r+cx*3,
     size:.05+.66*this.rand()**3,life:0,base:level})
   }
  }
 }
 integrate(dt,time){
  let count=0
  for(const p of this.particles){
   const drag=1-Math.exp(-dt*(1.22+p.size*4))
   p.vx+=(3.2-p.vx)*drag;p.vz+=(-1.2-p.vz)*drag;p.vy-=9.81*dt
   p.vy*=1-drag;p.life+=dt
   p.x+=p.vx*dt;p.z+=p.vz*dt;p.y+=p.vy*dt
   if(Math.abs(p.x-cell*this.cx)>97||Math.abs(p.z-cell*this.cz)>97||p.life>3.2)continue
   if(p.vy<0&&p.y<=p.base+.65){
    p.base=this.surface(p.x,p.z,time)
    if(p.y<=p.base){
     const k=key(Math.round(p.x/cell),Math.round(p.z/cell))
     this.foam[k]=Math.min(1,this.foam[k]+.018);this.rate[k]+=p.vy*.002
     this.hits++;continue
    }
   }
   this.particles[count++]=p
  }
  this.particles.length=count
 }
 step(f,dt,low){
  if(f.y>39&&this.age>3){if(this.visible)this.reset();return}
  this.move(f.x,f.z);this.age+=dt;this.visible=true
  if(f.y<39)this.emit(f,dt,low)
  this.carry+=dt
  while(this.carry>=1/60-1e-9){this.solve(1/60);this.integrate(1/60,f.time);this.carry-=1/60}
 }
 pack(){
  const h=this.h
  for(let i=0;i<h.length;i++){
   const row=i&~127
   this.bytes[4*i]=clamp(128+h[i]*60,0,255)
   this.bytes[4*i+1]=clamp(128+60*(h[row+((i-1)&127)]-h[row+((i+1)&127)]),0,255)
   this.bytes[4*i+2]=clamp(128+60*(h[(i+128)&16383]-h[(i-128)&16383]),0,255)
   this.bytes[4*i+3]=this.foam[i]*255
  }
 }
}
