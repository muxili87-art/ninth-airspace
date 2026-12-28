import * as T from 'three'
import {muzzle} from './mounts.mjs'

// Project each segment before expanding it, so a round fired straight away
// from the camera still has a readable, antialiased hot core.
export function streaks(scene){
 const capacity=196
 const geo=new T.InstancedBufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute([0,-1,0,1,-1,0,0,1,0,1,1,0],3))
 geo.setIndex([0,1,2,2,1,3])
 const attr=name=>{
  const a=new T.InstancedBufferAttribute(new Float32Array(4*capacity),4)
  geo.setAttribute(name,a.setUsage(T.DynamicDrawUsage));return a
 }
 const heads=attr('head'),tails=attr('tail'),height={value:720}
 const material=new T.ShaderMaterial({
  uniforms:{height},transparent:true,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false,
  vertexShader:`
  uniform float height;
  attribute vec4 head,tail;
  varying vec4 shape;
  void main(){
   vec3 a=(viewMatrix*vec4(tail.xyz,1.)).xyz;
   vec3 b=(viewMatrix*vec4(head.xyz,1.)).xyz;
   if(max(a.z,b.z)>-1.){gl_Position=vec4(2.,2.,2.,1.);shape=vec4(0.);return;}
   vec2 delta=b.xy/b.z-a.xy/a.z;
   vec2 axis=length(delta)>.00001?normalize(-delta):vec2(0.,1.);
   vec2 normal=vec2(-axis.y,axis.x);
   float u=position.x;
   float radius=clamp(2.+height*.33/(-b.z),2.4,8.)*(head.w>1.5?.63:1.);
   gl_Position=projectionMatrix*vec4(mix(a,b,u),1.);
   gl_Position.xy+=(normal*position.y+axis*(u-.5)*.85)*radius*2./height*
     vec2(projectionMatrix[0][0]/projectionMatrix[1][1],1.)*gl_Position.w;
   shape=vec4(u,position.y,head.w,tail.w);
  }`,
  fragmentShader:`
  varying vec4 shape;
  void main(){
   float u=shape.x,y=abs(shape.y);
   float a=smoothstep(0.,.72,u)*(1.-smoothstep(.88,1.,u));
   float edge=exp(-4.6*y*y),core=exp(-42.*y*y);
   vec3 hue=shape.z<.5?vec3(1.,.42,.074):shape.z<1.5?vec3(1.,.115,.026):vec3(1.,.52,.16);
   vec3 color=hue*(.41*edge+core)+vec3(1.,.94,.68)*core*u*u;
   gl_FragColor=vec4(color,a*shape.w);
  }`
 })
 const mesh=new T.Mesh(geo,material)
 mesh.frustumCulled=false;mesh.renderOrder=3;scene.add(mesh)
 let count=0
 function line(x,y,z,dx,dy,dz,length,type,intensity=1){
  if(count>=capacity)return
  heads.setXYZW(count,x,y,z,type)
  tails.setXYZW(count++,x-dx*length,y-dy*length,z-dz*length,intensity)
 }
 function begin(px){count=0;height.value=px}
 function finish(){
  mesh.visible=!!count;geo.instanceCount=count
  if(count)heads.needsUpdate=tails.needsUpdate=true
 }
 return {begin,line,finish}
}
export function flash(b,f,dot,low){
 if(!b.muzzle||!f.hp)return
 const age=b.time-b.muzzle.time
 if(age>.14)return
 const q=muzzle(f,b.muzzle.side),s=Math.sin(f.h),c=Math.cos(f.h)
 const heat=Math.max(0,1-age/.052)**2
 if(heat){
  const reach=2.6+1.3*Math.sin(b.shots*4.2)
  for(let j=0;j<5;j++){
   const d=reach*j*.25
   dot(q.x+s*d,q.y+Math.sin(f.pitch)*d,q.z-c*d,-(2.4-.25*j),1,.7,.2,heat)
  }
  dot(q.x,q.y+.16,q.z,1.4,1,.97,.68,heat)
  dot(q.x,q.y+.2,q.z,5.4,1,.47,.08,.26*heat)
 }
 if(low)return
 for(let j=0;j<3;j++){
  const d=age*(35+16*j)
  dot(q.x-s*d+c*Math.sin(b.shots+j)*d*.09,q.y+.32+age*6,q.z+c*d,-(.82+d*.28),.52,.49,.45,.28*(1-age/.14))
 }
}
export function contact(e,t,low,dot,line){
 const fade=1-t/e.max,seed=e.serial*2.4
 if(e.kind==='shrapnel'){
  const drag=(1-Math.exp(-5*t))*.2
  const x=e.x+e.vx*drag,y=e.y+e.vy*drag-4.905*t*t,z=e.z+e.vz*drag
  if(t<.085)dot(x,y,z,11,1,.86,.53,1-t/.085)
  dot(x,y,z,-(6+17*t),.35,.29,.26,.67*fade)
  for(let i=0;i<(low?5:11);i++){
   const a=seed+i*2.4,speed=31+26*Math.sin(3.12*a)
   const vx=Math.sin(a)*speed-e.dx*29,vy=Math.cos(a)*speed,vz=Math.sin(2.34*a)*speed-e.dz*29
   line(x+vx*drag,y+vy*drag,z+vz*drag,vx,vy,vz,Math.min(.066,t),2,fade)
  }
  return
 }
 const wet=e.kind==='spout'
 const travel=1-Math.exp(-6*t)
 const rise=wet?10:4
 for(let i=0;i<(low?6:14);i++){
  const a=seed+i*2.4,k=i/14
  const r=(1+4*k)*travel
  const x=e.x+r*Math.sin(a)+e.dx*travel*6*k,z=e.z+r*Math.cos(a)+e.dz*travel*6*k
  const y=e.y+rise*(1-k)*travel*fade
  dot(x,y,z,-(2.4+4*t),wet?.85:.5,wet?.94:.37,wet?1:.22,fade*.85)
  if(wet&&!low)dot(x,y*1.25+.6,z,.84,.93,.97,1,fade)
 }
}
