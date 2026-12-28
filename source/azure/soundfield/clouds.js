import * as T from 'three'
import march from './mist.glsl'
// Generate a tileable multiscale density lattice once, for the local cloud bank.
export function lattice(){
 const n=96, field=new Float32Array(n**3)
 let seed=9123
 for(const [m,gain] of [[4,.55],[8,.28],[16,.16],[32,.09],[48,.055]]){
  const v=Float32Array.from({length:m**3},()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296-.5)*gain)
  const axes=Array.from({length:n},(_,i)=>{
   const p=i*m/n,j=Math.floor(p),f=p-j
   return [j,(j+1)%m,f*f*(3-2*f)]
  })
  let k=0
  for(const [z,Z,c] of axes)for(const [y,Y,b] of axes){
   const a0=m*(z*m+y),a1=m*(z*m+Y),a2=m*(Z*m+y),a3=m*(Z*m+Y)
   for(let i=0;i<n;i++){
    const [x,X,a]=axes[i]
    const lo=(v[a0+x]*(1-a)+v[a0+X]*a)*(1-b)+(v[a1+x]*(1-a)+v[a1+X]*a)*b
    const hi=(v[a2+x]*(1-a)+v[a2+X]*a)*(1-b)+(v[a3+x]*(1-a)+v[a3+X]*a)*b
    field[k++]+=lo*(1-c)+hi*c
   }
  }
 }
 const t=new T.Data3DTexture(Uint8Array.from(field,f=>Math.max(0,Math.min(255,128+f*255))),n,n,n)
 t.format=T.RedFormat;t.wrapS=t.wrapT=t.wrapR=T.RepeatWrapping
 t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter
 t.generateMipmaps=true;t.needsUpdate=true
 return t
}
const vertexShader='varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}'

export function clouds(u,camera,volume){
 const target=new T.WebGLRenderTarget(1,1,{depthBuffer:false,count:2})
 const geo=new T.PlaneGeometry(2,2)
 const draw=(fragmentShader,uniforms,extra={})=>{
  const scene=new T.Scene()
  scene.add(new T.Mesh(geo,new T.ShaderMaterial({vertexShader,fragmentShader,uniforms,depthTest:false,depthWrite:false,...extra})))
  return scene
 }
 const samples={value:28}
 const layer=draw(march,{...u,density:{value:volume},samples})
 const compose=texture=>draw('varying vec2 uv0;uniform sampler2D cloudTexture;void main(){gl_FragColor=texture2D(cloudTexture,uv0);}',{cloudTexture:{value:texture}},{transparent:true,premultipliedAlpha:true})
 const behind=compose(target.textures[0]),front=compose(target.textures[1])
 let reduced=false
 function drawClouds(renderer,destination,preset){
  const h=u.pos.value.y
  if(h>456+u.shift.value&&u.eyeRot.value.elements[7]*-1>Math.hypot(u.lens.value.x*u.eyeRot.value.elements[1],u.lens.value.y*u.eyeRot.value.elements[4])*.72){drawClouds.width=0;return}
  // Stay on one integration grid in auto mode, even when the sea changes scale.
  if(u.budget.value<.58)reduced=true
  if(u.budget.value>.8)reduced=false
  samples.value=u.budget.value<.34?15:preset===1?20:preset===2?32:reduced?20:28
  const w=u.budget.value<.34?195:preset===1?244:preset===2?480:reduced?230:384
  drawClouds.width=w
  target.setSize(w,Math.round(w/u.aspect.value))
  renderer.setRenderTarget(target);renderer.render(layer,camera);renderer.setRenderTarget(destination)
  renderer.render(behind,camera)
  if(Math.max(h,u.plane.value.y)+86>182+u.shift.value && Math.min(h,u.plane.value.y)-86<447+u.shift.value)return front
 }
 return drawClouds
}
