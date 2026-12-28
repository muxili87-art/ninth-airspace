import {position as ember} from './decoy.mjs'
import {streaks,flash,contact} from './gunnery.js'
import {gunPort} from './mounts.mjs'
import {burner} from './exhaust.js'
import {wreckage,strike,rupture} from './wreckage.js'
import {airframe} from './debris.mjs'
import {silhouette} from './variants.js'
import {horizon} from './horizon.mjs'
import {carrier} from './carrier.js'
import {mount,station,scaleX,scaleZ,trim} from './mounts.mjs'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
function solid(parts){
 const array=parts.map(([w,h,d,x,y,z,color,angle=0])=>{
  const geo=new T.BoxGeometry(w,h,d).rotateY(angle).translate(x,y,z)
  const rgb=new T.Color(color),n=geo.attributes.position.count,c=new Float32Array(n*3)
  for(let i=0;i<n;i++)rgb.toArray(c,i*3)
  geo.setAttribute('color',new T.BufferAttribute(c,3))
  return geo
 })
 return mergeGeometries(array)
}
function roundGeometry(){
 const {shell,prism,boxes,bake}=shapeKit()
 function skin(c,...pairs){shell(0,0,pairs.map(([z,r])=>[z,r,r]),c,24)}
 skin(0x26384a,[-2.13,0],[-2.08,.075],[-1.95,.118])
 skin(0xd1d7d3,[-1.95,.118],[-1.76,.162],[-1.38,.188],[-1.22,.19],[1.67,.19])
 skin(0x253142,[1.67,.192],[1.86,.177],[1.99,.158])
 skin(0x9e8773,[1.96,.164],[2.01,.165],[2.01,.121])
 skin(0x181d23,[2.01,.121],[1.84,.108],[1.8,0])
 for(const [z,width,c] of [[-1.22,.044,0x353a45],[-1.07,.091,0xf69329],[-.53,.026,0x525d60],[.18,.016,0x747f84],[.83,.087,0x885342],[1.04,.048,0x344555],[1.64,.035,0x445461]])
  skin(c,[z,.194],[z+width,.194])
 for(let k=0;k<4;k++){
  const r=(k+.5)*Math.PI/2
  prism([[.18,.67],[.53,1.38],[.53,1.69],[.18,1.56]],.024,-.012,0x607789,r)
  prism([[.18,1.58],[.53,1.71],[.53,1.82],[.18,1.78]],.018,-.009,0x232e36,r)
  prism([[.18,-.96],[.38,-.64],[.38,-.51],[.18,-.59]],.021,-.01,0x758992,r)
 }
 boxes([[.062,.038,1.82,0,.192,.48,0x7f8e94],[.041,.02,1.41,0,.215,.53,0xbec6c4]])
 return bake()
}
function shapeKit(){
 const parts=[]
 function add(geo,color){
  const g=geo.index?geo.toNonIndexed():geo
  g.deleteAttribute('uv');g.computeVertexNormals()
  const rgb=new T.Color(color),colors=new Float32Array(g.attributes.position.count*3)
  for(let i=0;i<colors.length;i+=3)rgb.toArray(colors,i)
  g.setAttribute('color',new T.BufferAttribute(colors,3));parts.push(g)
 }
 function shell(x,y,rings,color,sides=10){
  const pos=[],row=([z,r,h,offset=0],k)=>[x+r*Math.cos(k*2*Math.PI/sides),y+offset+h*Math.sin(k*2*Math.PI/sides),z]
  for(let j=1;j<rings.length;j++)for(let i=0;i<sides;i++){
   const a=rings[j-1],b=rings[j]
   pos.push(...row(a,i),...row(a,i+1),...row(b,i),...row(b,i),...row(a,i+1),...row(b,i+1))
  }
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));add(geo,color)
 }
 function prism(points,h,y,c,rot=0,x=0){
  const shape=new T.Shape(points.map(([a,b])=>new T.Vector2(a,-b)))
  add(new T.ExtrudeGeometry(shape,{depth:h,bevelEnabled:false}).rotateX(-Math.PI/2).rotateZ(rot).translate(x,y,0),c)
 }
 function boxes(list){parts.push(solid(list).toNonIndexed().deleteAttribute('uv'))}
 return {shell,prism,boxes,bake:()=>mergeGeometries(parts)}
}
function fighter(close=false){
 const {shell,prism,boxes,bake}=shapeKit()
 shell(0,0,[[-11,0,0],[-7,.69,.7],[-3,1.38,1.08],[2,1.85,.97],[7,.75,.65],[8,0,0]],0x485662)
 shell(0,.72,[[-7,0,0],[-5,.67,.85],[-3,.65,.94],[-.8,0,0]],0x102334)
 for(const s of [-1,1]){
  const wing=(p,t,y,c)=>prism(p.map(([x,z])=>[x*s,z]),t,y,c)
  wing([[.7,-5],[9.6,2],[9.65,3.6],[1.2,3.1]],.28,-.05,0x667583)
  wing([[1.2,-3.8],[7.8,2.6],[3.7,1.8]],.06,.24,0x394551)
  wing([[7.86,1],[8.43,1.46],[8.5,3.5],[7.98,3.5]],.07,.24,0xac562b)
  wing([[1,3.4],[5.6,7.4],[5.4,8.1],[1,7.5]],.24,-.3,0x49566a)
  prism([[0,2.4],[3.1,5.9],[3.2,7.4],[0,6.8]],.18,.3,0x303e51,Math.PI/2-s*.42,s*1.6)
  shell(s*1.39,-.08,[[-3.9,0,0],[-3.3,.69,.66],[1.1,1.03,.91],[6.8,.84,.82]],0x344351)
  shell(s*1.39,-.08,[[6.75,.84,.82],[8,.68,.7],[8.01,0,0]],0x131b24)
  if(close){
   const x=s*1.39
   shell(x,-.08,[[7.2,.81,.79],[7.4,.85,.84],[7.9,.76,.74],[8.05,.73,.72]],0x858993,24)
   shell(x,-.08,[[8.05,.74,.72],[8.11,.62,.61],[8.13,0,0]],0x10161e,24)
   for(let i=0;i<16;i++){
    const a=i*Math.PI/8
    boxes([[.074,.075,.62,x+.784*Math.cos(a),-.08+.773*Math.sin(a),7.69,0x363946]])
   }
   for(let j=0;j<5;j++)boxes([[.47,.065,.085,x,.798,2+j*.21,0x1c2b32]])
   wing([[4.3,2.16],[7.7,2.43],[7.8,3.29],[4.18,3.09]],.032,.239,0x374756)
   wing([[3,-.91],[6.3,1.37],[4.3,.55]],.036,.244,0xa8bbc1)
   wing([[3.1,-.62],[5.8,1.2],[3.5,.15]],.036,.282,0x2f4351)
   prism([[1.15,4.4],[1.43,4.72],[1.43,7.09],[1.15,7.06]],.206,.3,0xe0ca99,Math.PI/2-s*.42,s*1.6)
   boxes([[.3,.28,2.6,s*6.05,-.21,1.85,0x243644],[.27,.27,3.9,s*6.05,-.45,1.6,0xa9b8be]])
  }
  boxes([[.18,.24,2.7,s*9.54,.12,2.9,0x3b454c]])
 }
 return bake()
}
function frigate(){
 const {prism,boxes,bake}=shapeKit()
 const plan=[[0,-82],[9,-48],[11,-18],[11,62],[8,72],[-8,72],[-11,62],[-11,-18],[-9,-48]]
 prism(plan,10,-2,0x283443);prism(plan,.45,8,0x5a6671)
 prism([[0,-33],[8,-21],[8,43],[-8,43],[-8,-21]],6,8.5,0x455569)
 boxes([[13,6,25,0,17,-10,0x4e6370],[14,1.6,9,0,20,-18,0x0b1b26],[11,2,9,0,21.8,-18,0x455465],
 [4,13,5,0,26,-6,0x4a5668],[1,11,1,0,35,-6,0x273441],[12,.67,2,0,29,-6,0x202931],
 [7,2.7,7,0,9.6,-48,0x647784],[.75,.74,10,0,11,-55,0x213440],[8,4,9,0,16,21,0x2e3c4d],[9,1,9,0,18.5,21,0x1d2531],
 [11,.1,1,0,8.51,59,0xb8b4a3],[1,.1,10,0,8.51,54,0xb8b4a3]])
 // Fold deck paint, deck fittings, mast and sensor arrays into the same instanced draw.
 const details=[],white=0xe3e5d9,iron=0x243141,steel=0x85959c
 const rect=(x,y,z,w,h,d,c,angle=0)=>details.push([w,h,d,x,y,z,c,angle])
 rect(0,8.52,55,18,.1,23,0x333e46)
 for(let k=0;k<32;k++){
  const a=k*Math.PI/16
  rect(7*Math.cos(a),8.64,55+7*Math.sin(a),.29,.09,1.47,white,-a)
 }
 rect(0,8.69,55,4,.09,.7,white)
 for(const s of [-1,1]){
  rect(s*2,8.68,55,.64,.09,6,white)
  rect(s*8.9,8.69,54,.18,.1,21,0xf2b74c)
  rect(s*8.1,11,19,.32,4,21,steel)
  rect(s*7.2,17,-9,.36,2,17,iron)
  rect(s*6,25,-6,.17,12,.17,iron)
  rect(s*4,32,-6,.2,5,.2,steel)
  rect(s*2.15,17,21,3,4,7,iron)
  rect(s*4,31,-6,3.6,1.7,.5,steel)
  for(let k=0;k<11;k++)rect(s*8.14,12,20+k*1.7,.39,.54,.98,iron)
  for(let k=0;k<25;k++)rect(s*10.35,8.7,-17+k*3.1,.16,.6,2.7,k%4?steel:0xf2b74c)
  for(let k=0;k<5;k++)rect(s*(1+k*1.24),20,-22.56,.15,1.9,.2,steel)
  for(let k=0;k<3;k++)rect(s*9,11,-8+k*9,1.45,2.1,5.7,0x3c525e)
 }
 for(let k=0;k<6;k++)for(let j=-2;j<=2;j++)rect(j*1.32,8.66,-41+k*1.36,1.16,.24,1.2,iron)
 rect(0,11.5,43.2,10,4.6,.45,iron)
 for(let k=0;k<7;k++)rect(0,10+k*.55,43.5,9,.19,.28,steel)
 rect(0,16,35,6,3,8,steel)
 rect(0,18,35,3.5,2,3.5,iron)
 rect(0,18,40,.36,.36,8,iron)
 boxes(details)
 return bake()
}
export function theatre(scene,plane,u){
 const metal=new T.MeshStandardMaterial({vertexColors:true,roughness:.65})
 const tint=new T.Color(),farScale=new T.Vector3()
 const finish=metal.clone()
 finish.roughness=.48;finish.metalness=.38
 // Avoid extra fragment work on combat batches. Close inspection uses local-space panel joints.
 finish.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec3 shapePos;\n'+shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n shapePos=position;')
  shader.fragmentShader='varying vec3 shapePos;\n'+shader.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
   vec3 u=shapePos;
   u.x=abs(u.x);
   vec2 panel=vec2(u.x*.43,u.z*.34-.15*u.x);
   panel.x+=floor(panel.y)*.37;
   vec2 seam=abs(fract(panel+.5)-.5);
   vec2 cut=1.-smoothstep(.002+fwidth(panel)*.23,.005+fwidth(panel)*.85,seam);
   float grain=fract(sin(dot(floor(u.xz*62.),vec2(12.9898,78.233)))*43758.);
   diffuseColor.rgb*=1.-.24*max(cut.x,cut.y)+.09*(grain-.5);
   diffuseColor.rgb*=.97+.06*fract(dot(floor(panel),vec2(.331,.617)));
  `)
 }
 const groups={}
 for(const type of ['line','drone','elite','heavy']){
  const batch=new T.InstancedMesh(type==='line'?fighter():silhouette(shapeKit(),type),metal,type==='line'?44:26)
  batch.frustumCulled=false;groups[type]=batch;scene.add(batch)
 }
 const hero=new T.Mesh(fighter(true),finish)
 scene.add(hero)
 const plumes=[-1,1].map(s=>burner(hero,s*1.39,-.08,8.14,u.field))
 const jetState={time:0,boost:0,throttle:0}
 const fragments=wreckage(scene,groups,u)
 u.vessel={value:new T.Vector4()}
 const fleet=carrier();scene.add(fleet)
 const escort=new T.InstancedMesh(frigate(),metal,8)
 escort.frustumCulled=false;scene.add(escort)
 const fort=[[21,14,91,0,0,0,0x404958],[16,5,26,0,8,-13,0x1a2a3c],[8,2,16,0,11,-14,0xed7336]]
 for(const s of [-1,1]){
  fort.push([71,7,25,39*s,0,1,0x536476,-s*.36],[18,12,62,41*s,1,7,0x313749],[15,8,4,41*s,1,39,0xff8239],[15,4,44,74*s,0,12,0x586070],[3,12,17,44*s,8,21,0x525666])
 }
 const kit=shapeKit()
 kit.boxes(fort.slice(1,3))
 kit.shell(0,0,[[-62,0,0],[-32,12,6],[-7,17,10],[36,14,9],[55,5,5],[56,0,0]],0x313d50,8)
 for(const s of [-1,1]){
  kit.prism([[7*s,-36],[80*s,6],[76*s,20],[54*s,16],[31*s,24],[8*s,20]],5,-3,0x586476)
  kit.prism([[11*s,-28],[61*s,0],[56*s,8],[12*s,-10]],1,2,0x2f3d52)
  kit.prism([[17*s,6],[50*s,40],[42*s,43],[10*s,27]],3,0,0x445568)
  kit.shell(41*s,1,[[-28,0,0],[-11,9,7],[27,10,9],[39,8,5],[40,0,0]],0x233343,8)
  kit.shell(74*s,0,[[-16,0,0],[-3,5,5],[29,6,5],[32,0,0]],0x334557,8)
  kit.prism([[0,-5],[14,22],[13,31],[0,21]],2,5,0x425066,s*1.06,s*41)
  kit.boxes([[15,7,3,41*s,1,39,0xff7234],[9,3,2,74*s,0,31,0xe99e58]])
 }
 const boss=new T.Mesh(kit.bake(),metal);scene.add(boss)
 const dummy=new T.Object3D()
 const rounds=new T.InstancedMesh(roundGeometry(),metal,48)
 rounds.frustumCulled=false;scene.add(rounds)
 let used=0
 function showRound(q,p,h,r){
  if(used>=48)return
  dummy.position.copy(q);dummy.rotation.set(p,-h,-r,'YXZ');dummy.updateMatrix()
  rounds.setMatrixAt(used++,dummy.matrix)
 }
 const racks=[]
 for(let i=0;i<4;i++){
  const q=mount({id:-1},i)
  racks.push([.23,.68,1.44,q.x,-.53,q.z,0x394955],[.34,.1,2.02,q.x,-.83,q.z,0x1d282e])
 }
 for(const side of [-1,1]){
  const x=gunPort.x*side,y=gunPort.y,z=gunPort.z
  racks.push([.53,.42,2.1,x,y-.1,z+1.56,0x303941],[.26,.26,.92,x,y,z+.46,0x151b21],[.32,.31,.16,x,y,z+.14,0x87694b])
 }
 plane.add(new T.Mesh(solid(racks),metal))
 // Tapered, canted fins share a single mesh per variant. Roots sit inside the wing.
 function surfaces(compact){
  const kit=shapeKit()
  for(const s of [-1,1]){
   const x=s*(compact?4.02:12.75),y=compact?.21:-.31
   const angle=Math.PI/2-s*(compact?.47:.94)
   const height=compact?2.84:2.04,front=compact?-1.52:2.56,back=compact?3.35:4.86
   const wing=(points,c,h=.12)=>kit.prism(points,h,y,c,angle,x)
   wing([[0,front],[height,back-.94],[height,back+.07],[0,back-.31]],0x344350)
   wing([[.12,front+.61],[height*.77,back-1.03],[height*.7,back-.69],[.12,back-.85]],0x536778,.14)
   wing([[height*.84,back-1],[height*.96,back-.89],[height*.96,back+.02],[height*.84,back-.02]],compact?0xd38a48:0x77b0c2,.145)
   wing([[.15,back-.75],[height*.74,back-.56],[height*.7,back-.12],[.16,back-.34]],0x1c2832,.15)
   if(compact)kit.shell(s*4.04,.26,[[-2.4,0,0],[-.51,.51,.39],[2.27,.31,.31],[3.4,.03,.02]],0x374558,8)
  }
  const mesh=new T.Mesh(kit.bake(),metal)
  plane.add(mesh);return mesh
 }
 const fins=surfaces(true),panels=surfaces(false)
 // Loan airframes share the rig, control surfaces and four stations.
 function conversion(high){
  const kit=shapeKit()
  if(!high){
   const fin=(points,h,c)=>kit.prism(points,h,.32,c,Math.PI/2,.08)
   fin([[0,-2],[3.1,2.12],[3.35,4.7],[0,4.22]],.16,0x46483b)
   fin([[2.44,1.42],[3.1,2.11],[3.35,4.7],[2.66,4.58]],.2,0xda8733)
   fin([[.42,3.17],[2.42,3.66],[2.5,4.52],[.42,4.22]],.22,0x2c3133)
  }
  for(const s of [-1,1]){
   const wing=(points,y,h,c)=>kit.prism(points.map(([x,z])=>[s*x,z]),h,y,c)
   if(high){
    const r=Math.PI/2-.62*s
    const fin=(points,h,c)=>kit.prism(points,h,.06,c,r,s*4.7)
    fin([[0,-2.2],[3.8,2.1],[4.1,4.04],[0,3.35]],.16,0x142735)
    fin([[.21,-1.64],[3.48,2.08],[3.56,2.83],[.21,1.76]],.19,0x547689)
    fin([[2.7,.86],[3.27,1.51],[3.48,3.9],[2.9,3.78]],.21,0x34c6d5)
    kit.shell(s*4.72,.06,[[-3,0,0],[-1.2,.4,.52],[2,.48,.46],[4,.06,.06]],0x263842,10)
    wing([[1,-5.84],[5.75,-2.47],[5.68,-2.1],[1,-3.16]],.05,.14,0x2f4653)
    wing([[1.9,-4.97],[5.62,-2.42],[4.38,-2.79]],.2,.02,0x9edfe9)
    wing([[7.38,1.81],[11.4,4],[8.55,5.72],[4.5,4.42]],-.17,.17,0x23364a)
    wing([[7.6,4.66],[10.92,4.1],[8.5,5.51]],.01,.035,0x608998)
   }else{
    kit.shell(s*10.83,-.55,[[.82,0,0],[1.42,.29,.3],[4.9,.31,.33],[5.92,0,0]],0x605c47,10)
    kit.shell(s*10.83,-.55,[[1.45,.301,.31],[1.8,.312,.316]],0xd6832d,10)
    wing([[.12,2.1],[4.8,5.04],[4.74,6.12],[.12,4.68]],-.09,.18,0x414633)
    wing([[3.7,4.56],[4.04,4.79],[4,5.81],[3.7,5.72]],.1,.02,0xdb8122)
   }
  }
  const mesh=new T.Mesh(kit.bake(),finish);plane.add(mesh);return mesh
 }
 const interceptor=conversion(true),reserve=conversion(false)
 // Reuse the volumetric exhaust on the closest burning rocket only.
 const engine=new T.Group(),powerState={time:0,boost:0,throttle:1}
 scene.add(engine)
 const nozzle=burner(engine,0,0,0,u.field)
 const spark={},past={},pastVector=new T.Vector3()
 const bolts=streaks(scene),tracer=bolts.line
 const batches=Object.values(groups)
 const count=3500,data=new Float32Array(count*3),rgba=new Float32Array(count*4),sizes=new Float32Array(count)
 const geo=new T.BufferGeometry()
 for(const [key,arr,n] of [['position',data,3],['tone',rgba,4],['diameter',sizes,1]])geo.setAttribute(key,new T.BufferAttribute(arr,n).setUsage(T.DynamicDrawUsage))
 // Bake a tileable turbulence field once. Negative diameters mark smoke and flame.
 const texture=new T.DataTexture(new Uint8Array(128*128),128,128,T.RedFormat)
 let seed=317
 for(let i=0;i<128*128;i++){
  seed=(1664525*seed+1013904223)>>>0
  texture.image.data[i]=seed>>>24
 }
 texture.wrapS=texture.wrapT=T.RepeatWrapping;texture.magFilter=T.LinearFilter
 texture.minFilter=T.LinearMipmapLinearFilter;texture.generateMipmaps=true;texture.needsUpdate=true
 const height={value:1}
 const points=new T.Points(geo,new T.ShaderMaterial({uniforms:{height,turbulence:{value:texture}},transparent:true,depthWrite:false,
 vertexShader:`attribute vec4 tone;attribute float diameter;uniform float height;varying vec4 c;varying vec3 puff;
 void main(){vec4 v=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*v;
 puff=vec3(position.xz*.001,diameter);
 gl_PointSize=clamp(abs(diameter)*height/max(1.,-v.z),1.,205.);c=tone;}`,
 fragmentShader:`uniform sampler2D turbulence; varying vec4 c;varying vec3 puff;
 void main(){
  vec2 p=2.*gl_PointCoord-1.;float d=dot(p,p);if(d>1.)discard;
  if(puff.z>=0.){gl_FragColor=vec4(c.rgb,c.a*(1.-smoothstep(.04,1.,d)));return;}
  vec2 uv=p*.022+puff.xy;
  float n=.54*texture2D(turbulence,uv).r+.3*texture2D(turbulence,uv*2.41).r+.16*texture2D(turbulence,uv*6.7).r;
  float density=smoothstep(.04,.73,1.27*n-.67*d)*(1.-smoothstep(.66,1.,d));
  vec3 rgb=c.rgb*(.48+n);
  if(c.r>.95){
   float heat=clamp(n*1.6-.48*d+.32*c.a-.24,0.,1.);
   rgb=mix(vec3(.27,.063,.018),vec3(1.,.32,.035),smoothstep(.12,.62,heat));
   rgb=mix(rgb,vec3(1.,.98,.73),smoothstep(.55,.98,heat));
  }
  gl_FragColor=vec4(rgb,c.a*density);
 }`}))
 points.frustumCulled=false;scene.add(points)
 let n
 function dot(x,y,z,size,r,g,b,a){
  if(n>=count)return
  data[n*3]=x;data[n*3+1]=y;data[n*3+2]=z;rgba[n*4]=r;rgba[n*4+1]=g;rgba[n*4+2]=b;rgba[n*4+3]=a;sizes[n++]=size
 }
 return (b,f,pixels,low,watch,cam)=>{
  hero.visible=watch?.kind==='ally'
  if(hero.visible){
   hero.position.copy(watch);hero.rotation.set(watch.pitch,-watch.h,-watch.roll,'YXZ')
   jetState.time=b.time;jetState.throttle=Math.min(1,watch.v/174)
   jetState.boost=Math.min(.83,Math.max(.04,(watch.v-130)/100))
   for(const jet of plumes)jet(cam,jetState,low)
  }
  n=0;height.value=pixels
  interceptor.visible=f.type===3;reserve.visible=f.type===4
  fins.visible=f.type===2;panels.visible=f.type===1
  plane.visible=f.hp>0&&!b.preview;plane.scale.set(scaleX(f),1,scaleZ(f))
  used=0
  if(plane.visible)for(let slot=0;slot<4;slot++){
   if(!(f.spent&(1<<slot)))showRound(station(f,slot),trim(f),f.h,f.roll)
  }
  fleet.visible=false
  let ships=0,near=1100,nearShip=null
  u.vessel.value.w=0
  for(const ship of b.ships){
   const d=Math.hypot(ship.x-f.x,ship.z-f.z)
   if((ship.protected||b.zone)&&ship.hp&&d<near){
    near=d;nearShip=ship;u.vessel.value.set(ship.x,-ship.z,ship.id===42||ship.carrier?2.25:1,1)
   }
  }
  for(const a of b.ships){
   if(a.protected&&a.hp<2){
    if(!a.sunk||b.time-a.sunk<9)for(let k=0;k<24;k++){
     const u=(k/24+b.time*.28)%1
     dot(a.x+u*42,13+u*118,a.z+u*16,-(14+u*54),.14,.14,.14,.8*(1-u))
    }
    if(!a.hp&&a.y< -115)continue
   }
   if(a===b.ships[2]||b.ships.length<3&&a===b.ships[0]){
    fleet.visible=Math.hypot(a.x-f.x,a.z-f.z)<3100;fleet.position.copy(a);fleet.rotation.set(a.list*.38||0,-a.h,a.list||0,'YXZ')
   }else{
    if(Math.hypot(a.x-f.x,a.z-f.z)>3100)continue
    dummy.position.copy(a);dummy.rotation.set(a.list*.38||0,-a.h,a.list||0,'YXZ');dummy.updateMatrix()
    escort.setMatrixAt(ships++,dummy.matrix)
   }
   if(a.hp&&a!==nearShip&&Math.hypot(f.x-a.x,f.z-a.z)<2300)for(let k=0;k<28;k++){
    const l=k*5+(b.time*18)%5
    for(const side of [-1,1]){
     const x=side*(10+l*.24)
     dot(a.x+x*Math.cos(a.h)-Math.sin(a.h)*(l+65),1,a.z+x*Math.sin(a.h)+Math.cos(a.h)*(l+65),9+.18*l,.82,.95,1,.18*(1-k/28))
    }
   }
  }
  escort.count=ships;escort.instanceMatrix.needsUpdate=true
  boss.visible=!!b.core?.hp
  if(boss.visible){
   boss.position.copy(b.core);boss.rotation.set(b.core.pitch,-b.core.h,-b.core.roll,'YXZ')
   for(const side of [-1,1]){
    const v=new T.Vector3(41*side,1,41).applyQuaternion(boss.quaternion).add(boss.position)
    dot(v.x,v.y,v.z,40,1,.32,.04,.75);dot(v.x,v.y,v.z,17,1,.95,.65,1)
   }
  }
  for(const batch of batches)batch.count=0
  for(const a of [...b.bots,f]){
   if(!a.hp)continue
   if(a!==f&&a.kind!=='core'){
    dummy.position.copy(a);dummy.rotation.set(a.pitch,-a.h,-a.roll,'YXZ');dummy.updateMatrix()
    if(a!==watch){
    const jets=groups[airframe(a)]
    const j=jets.count++
    jets.setColorAt(j,tint.set(a.hitUntil>b.time&&a.hitUntil-b.time>.33?0xffb56d:a.rank==='ace'?0xff6651:a.rank==='elite'?0xffb987:a.team?0xffffff:0x98daff))
    jets.setMatrixAt(j,dummy.matrix)
    }
    if(!a.team||(!low&&Math.abs(a.x-f.x)+Math.abs(a.z-f.z)<750))for(let k=1;k<31;k++){
     const l=k*1.95
     for(const side of [-1,1]){
      const x=side*(a.kind==='heavy'?22:8.7)
      dot(a.x+x*Math.cos(a.h)*Math.cos(a.roll)-Math.sin(a.h)*l,a.y-x*Math.sin(a.roll)-l*Math.sin(a.pitch),a.z+x*Math.sin(a.h)*Math.cos(a.roll)+Math.cos(a.h)*l,2.6+.078*l,.93,.93,1,.15*(1-k/31))
     }
    }
    if(a===watch)continue
    const rear=a.kind==='heavy'?10:a.rank==='drone'?4:a.skill>=2?9:8
    for(const side of [-1,1]){
     const off=side*(a.kind==='heavy'?7:a.rank==='drone'?.87:1.38)
     dot(a.x-rear*Math.sin(a.h)+off*Math.cos(a.h)*Math.cos(a.roll),
      a.y-off*Math.sin(a.roll)-rear*Math.sin(a.pitch),
      a.z+rear*Math.cos(a.h)+off*Math.sin(a.h)*Math.cos(a.roll),a.kind==='heavy'?5:2.7,1,.58,.25,1)
    }
   }
   if(a.part||a.hp<a.max*.45||a===f&&f.hp<45)for(let k=1;k<22;k++){
    const l=k*3+(b.time*70)%3
    const w=(a.wing||0)*7
    dot(a.x-l*Math.sin(a.h)+w*Math.cos(a.h),a.y+l*.12-l*Math.sin(a.pitch)-w*Math.sin(a.roll),a.z+l*Math.cos(a.h)+w*Math.sin(a.h),2+l*.19,.09,.1,.12,.68-k*.03)
   }
  }

  engine.visible=false
  for(const m of b.missiles){
   if(m.pending)continue
   showRound(m,m.pitch,m.h,m.roll)
   if(!m.lit||m.burn===0)continue
   const power=m.burn??1
   for(let k=Math.min(m.path.length,low?12:21)-1;k>=1;k--){
    const q=m.path[k]
    dot(q.x,q.y,q.z,-(.51+k*.22),.81,.84,.87,.36*power*(1-k/22))
    if(!low&&k<10)dot(q.x,q.y,q.z,-(.36+k*.089),.88,.85,.79,.34*power*(1-k/10))
   }
   // Anchor light to the live nozzle, independent of smoke sample cadence.
   const noz=2.13*Math.cos(m.pitch)
   dot(m.x-noz*Math.sin(m.h),m.y-2.13*Math.sin(m.pitch),m.z+noz*Math.cos(m.h),1.28,1,.45,.11,.42*power)
   if(!engine.visible&&cam.position.distanceToSquared(m)<2500&&(!low||b.reel)){
    engine.visible=true
    engine.rotation.set(m.pitch,-m.h,m.roll,'YXZ')
    engine.position.copy(m).add(pastVector.set(0,0,2.005).applyQuaternion(engine.quaternion))
    engine.scale.set(.168,.27,.61*power)
    powerState.time=b.time;powerState.throttle=.94;powerState.boost=.044
    nozzle(cam,powerState,low)
    continue
   }
   const steps=low?7:15
   for(let k=steps;k>=0;k--){
    const t=k/steps,l=2.01+t*power*(3.55+.32*Math.sin(b.time*82)),flat=l*Math.cos(m.pitch)
    dot(m.x-flat*Math.sin(m.h),m.y-l*Math.sin(m.pitch),m.z+flat*Math.cos(m.h),
     .49-.27*t,1,.97-.61*t,.83-.76*t,power*(.98-.77*t))
   }
  }
  for(const q of b.payloads){
   const pitch=Math.atan2(q.dy,Math.hypot(q.dx,q.dz))
   showRound(q,pitch,q.h,0)
   const count=low?6:14
   for(let k=0;k<count;k++){
    const t=k*.4/count
    dot(q.x-q.dx*t,q.y-q.dy*t-4.905*t*t,q.z-q.dz*t,1.45+3*t,1,q.decoy?.94:.52,q.decoy?.88:.21,.83*(1-k/count))
   }
  }
  rounds.count=used;rounds.instanceMatrix.needsUpdate=true
  bolts.begin(pixels)
  flash(b,f,dot,low)
  for(const q of b.rounds){
   tracer(q.x,q.y,q.z,q.dx,q.dy,q.dz,Math.min(42,1000-q.life),0,q.serial%3===0?.74:1)
   dot(q.x,q.y,q.z,1.05,1,.91,.45,.81)
  }
  for(const a of b.traces){
   const u=Math.min(1,1-a.life/.105+.05)
   const dx=a.to.x-a.from.x,dy=a.to.y-a.from.y,dz=a.to.z-a.from.z
   const l=Math.hypot(dx,dy,dz)||1
   const x=a.from.x+dx*u,y=a.from.y+dy*u,z=a.from.z+dz*u
   tracer(x,y,z,dx/l,dy/l,dz/l,Math.min(19,l*u),a.team)
   dot(x,y,z,1.5,1,a.team?.41:.91,.28,.94)
  }

  const site=b.zone?.site
  if(site&&site.downAt!=null){
   const age=b.time-site.downAt
   for(let i=0;i<(low?11:22);i++){
    const t=(b.time*.89+i*.29)%6
    if(t>age)continue
    dot(site.x+1.7*t+Math.sin(3*t+i)*t,site.y-4+t*8,site.z-1.8*t,-(9+t*5),.16,.165,.17,(1-t/6)*.56)
   }
   if(age<12)dot(site.x,site.y-2,site.z,-12-3*Math.sin(13*b.time),1,.62,.21,.87*(1-age/12))
  }
  fragments(b,f,low,dot)
  for(const e of b.effects){
   const t=e.max-e.life,p=t/e.max
   if(e.kind==='shrapnel'||e.kind==='spout'||e.kind==='grit'){contact(e,t,low,dot,tracer);continue}
   if(e.kind==='splash'||e.kind==='dust'){strike(e,t,low,dot);continue}
   if(e.kind==='beam'){
    const steps=low?65:120
    for(let k=0;k<steps;k++){
     const u=k/steps
     dot(f.x+(e.x-f.x)*u,f.y+(e.y-f.y)*u,f.z+(e.z-f.z)*u,5+u*24,.4,.9,1,(1-p)*.84)
    }
   }else if(e.kind==='fire'){
    rupture(e,t,low,dot,tracer)
   }else if(e.kind==='impact'||e.kind==='spark'){
    const blast=e.kind==='spark',u=1-Math.exp(-t*7),radius=(blast?14:7)*u
    for(let k=0;k<(blast?12:6);k++){
     const angle=k*2.4+e.x
     const dx=Math.sin(angle)*radius+(e.vx||0)*u/7,dy=Math.cos(angle)*radius+(e.vy||0)*u/7,dz=Math.sin(angle*3)*radius+(e.vz||0)*u/7
     tracer(e.x+dx,e.y+dy-4.905*t*t,e.z+dz,dx,dy,dz,.43*(1-p),2,1.6*(1-p))
    }
   }else if(e.kind==='flare'){
    for(const port of e.ports){
     const age=t-port.delay
     if(age<0)continue
     const heat=Math.max(0,1-age/1.87)
     ember(port,age,spark);ember(port,Math.max(0,age-.046),past)
     if(spark.y>0&&heat){
      tracer(spark.x,spark.y,spark.z,spark.x-past.x,spark.y-past.y,spark.z-past.z,1,2,heat*2.5)
      dot(spark.x,spark.y,spark.z,.88,1,.96,.72,heat)
      dot(spark.x,spark.y,spark.z,3.6,1,.51,.12,.2*heat)
     }
     const count=low?18:46
     for(let j=1;j<count;j++){
      const lag=.91*(j/count)**1.35,u=age-lag
      if(u<0)break
      ember(port,u,past)
      const fade=(1-j/count)*(1-p)
      dot(past.x+lag*Math.sin(u*15),past.y+lag*2,past.z,-(1.23+lag*6),.82,.84,.86,.49*fade)
      if(j<5)dot(past.x,past.y,past.z,-.64,1,.5,.15,heat*fade*.46)
     }
    }
   }
  }
  bolts.finish()
  for(const batch of batches)batch.material=b.preview?finish:metal
  if(b.preview){
   const group=groups[b.preview]
   dummy.position.copy(f);dummy.rotation.set(0,0,0);dummy.updateMatrix()
   group.setColorAt(0,tint.set(0xffffff));group.setMatrixAt(0,dummy.matrix);group.count=1
  }
  horizon(b,f,low,dot,(x,y,z,h,p,r,team,fade)=>{
   const batch=groups.line
   dummy.position.set(x,y,z);dummy.rotation.set(p,-h,-r,'YXZ');dummy.updateMatrix()
   dummy.matrix.scale(farScale.setScalar(1.3*fade))
   batch.setColorAt(batch.count,tint.set(team?0x98daff:0xffffff))
   batch.setMatrixAt(batch.count++,dummy.matrix)
  })
  for(const batch of batches){
   batch.visible=batch.count>0
   if(batch.visible){batch.instanceColor.needsUpdate=true;batch.instanceMatrix.needsUpdate=true}
  }
  geo.setDrawRange(0,n)
  if(n)for(const a of Object.values(geo.attributes)){
   a.clearUpdateRanges();a.addUpdateRange(0,n*a.itemSize);a.needsUpdate=true
  }
 }
}
