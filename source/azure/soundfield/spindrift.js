import * as T from 'three'
import {WaterPhysics,N,cell} from './interaction.mjs'
export function spindrift(scene,u){
 const sim=new WaterPhysics(u.field.value)
 const grid=new T.DataTexture(sim.bytes,N,N)
 grid.wrapS=grid.wrapT=T.RepeatWrapping;grid.magFilter=grid.minFilter=T.LinearFilter;grid.needsUpdate=true
 u.contact={value:grid};u.activeWake={value:0}
 const geometry=new T.BufferGeometry()
 const pos=new T.BufferAttribute(new Float32Array(3600*3),3).setUsage(T.DynamicDrawUsage)
 const sizes=new T.BufferAttribute(new Float32Array(3600*2),2).setUsage(T.DynamicDrawUsage)
 geometry.setAttribute('position',pos);geometry.setAttribute('drop',sizes)
 const height={value:1}
 const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{height,day:u.day,field:u.field},
 vertexShader:`
 attribute vec2 drop;uniform float height;varying float age,radius;
 void main(){
  vec4 v=viewMatrix*vec4(position,1.);
  radius=drop.x;age=drop.y;
  gl_Position=projectionMatrix*v;
  gl_PointSize=clamp((radius*(1.2+age*3.)+.045)*height/max(1.,-v.z),1.,65.);
 }`,
 fragmentShader:`
 varying float age,radius;uniform float day;uniform sampler2D field;
 void main(){
  vec2 p=gl_PointCoord*2.-1.;
  float a=1.-dot(p,p);if(a<0.)discard;
  float noise=texture2D(field,p*.038+vec2(age*.17,radius)).b;
  float alpha=mix(.95,.44,smoothstep(.04,.27,radius))*smoothstep(0.,.035,age)*(1.-smoothstep(.55,1.3,age));
  gl_FragColor=vec4(mix(vec3(.85,.94,1.),vec3(1.,.81,.61),day),a*a*alpha*(.45+noise));
 }`})
 const mist=new T.Points(geometry,mat);mist.frustumCulled=false;scene.add(mist)
 sim.draw=h=>{
  height.value=h;u.activeWake.value=+sim.visible
  if(sim.visible){sim.pack();grid.needsUpdate=true}
  const count=sim.particles.length
  for(let i=0;i<count;i++){const p=sim.particles[i];pos.setXYZ(i,p.x,p.y,p.z);sizes.setXY(i,p.size,p.life)}
  geometry.setDrawRange(0,count)
  if(count)for(const a of [pos,sizes]){
   a.clearUpdateRanges();a.addUpdateRange(0,count*a.itemSize);a.needsUpdate=true
  }
 }
 return sim
}
