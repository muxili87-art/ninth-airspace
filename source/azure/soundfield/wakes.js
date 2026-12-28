import * as T from 'three'
// History is sampled by distance, so wake length is independent of frame cadence.
export function wakes(scene){
 const station=[],sides=[-1,1],strips=[]
 for(let s of sides){
  const geo=new T.BufferGeometry(),index=[]
  const positions=new T.BufferAttribute(new Float32Array(60*3),3)
  const uv=new T.BufferAttribute(new Float32Array(60*2),2)
  for(let i=0;i<30;i++){
   uv.setXY(i*2,0,i/29);uv.setXY(i*2+1,1,i/29)
   const j=i*2
   if(i<29)index.push(j,j+1,j+2,j+2,j+1,j+3)
  }
  geo.setIndex(index);geo.setAttribute('position',positions);geo.setAttribute('uv',uv)
  const material=new T.ShaderMaterial({uniforms:{power:{value:0}},transparent:true,side:T.DoubleSide,depthWrite:false,
   vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
   fragmentShader:'varying vec2 q;uniform float power;void main(){float x=abs(q.x*2.-1.);gl_FragColor=vec4(.87,.94,1.,power*exp(-6.*x*x)*pow(1.-q.y,2.2));}'})
  const mesh=new T.Mesh(geo,material);mesh.frustumCulled=false;scene.add(mesh);strips.push(mesh)
 }
 let old=null
 const sample=(f,s)=>new T.Vector3(s*14.65,-.28,4.73).multiply(f.scale).applyEuler(f.rotation).add(f.position)
 return (f,plane,day,height,quality)=>{
  for(const strip of strips)strip.visible=f.hp>0
  if(!f.hp){old=null;station.length=0;return}
  if(!old||f.time===0||old.d>f.distance){station.length=0;old=null}
  const here={d:f.distance,pos:new T.Vector4(f.x,f.y,f.z,f.h),wing:sides.map(s=>sample(plane,s))}
  if(!old||here.d-old.d>=2){
   let start=old?old.d+2:here.d
   for(let d=start;d<=here.d;d+=2){
    const t=old?(d-old.d)/(here.d-old.d):1
    let h=here.pos.w
    if(old)h=old.pos.w+t*Math.atan2(Math.sin(h-old.pos.w),Math.cos(h-old.pos.w))
    station.unshift(old?{d,pos:old.pos.clone().lerp(here.pos,t).setW(h),wing:old.wing.map((v,j)=>v.clone().lerp(here.wing[j],t))}:here)
   }
   if(station.length>30)station.length=30
   old=station[0]
  }
  const full=station.length
  strips.forEach((strip,k)=>{
   const a=strip.geometry.attributes.position
   for(let i=0;i<30;i++){
    const v=(i?station[Math.min(i,full-1)]:here).wing[k]
    const r=.08+i*.035
    a.setXYZ(i*2,v.x-r,v.y-r*.7,v.z+r*.4)
    a.setXYZ(i*2+1,v.x+r,v.y+r*.7,v.z-r*.4)
   }
   a.needsUpdate=true;strip.geometry.setDrawRange(0,Math.max(0,full-1)*6)
   strip.material.uniforms.power.value=.018+.15*Math.abs(f.roll)+.08*f.boost+.49*f.vapor+.24*Math.abs(f.pr)
  })
 }
}
