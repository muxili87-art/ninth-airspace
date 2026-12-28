import {crest} from './swell.mjs'
import * as T from 'three'
// Three cloud probes along the span, each integrating towards the visible sun.
// Only the aircraft materials receive these local changes, not the distant ship.
export function skin(plane,density,field){
 const shot={value:0}
 const paint={value:0},ace={value:0}
 const glint={value:new T.Vector3()}
 const shade={value:new T.Vector3()},water={value:new T.Vector4()}
 const materials=new Set()
 plane.traverse(o=>{if(o.isMesh)materials.add(o.material)})
 for(const m of materials){
  if(!m.isMeshStandardMaterial||m.emissiveIntensity>1||m.name==='Burner')continue
  const hull=m.name==='Ceramic'
  if(hull){
   m.metalness=.81;m.roughness=.91;m.normalScale.multiplyScalar(1.22)
   m.color.setRGB(.85,.913,.98)
   for(const t of [m.map,m.normalMap,m.roughnessMap])if(t)t.anisotropy=4
  }
  m.customProgramCacheKey=()=>hull?'armor04':'trim04'
  m.onBeforeCompile=s=>{
   s.uniforms.shot=shot;s.uniforms.ace=ace;s.uniforms.paint=paint;s.uniforms.glint=glint;s.uniforms.skyCover=shade;s.uniforms.seaFill=water
   s.vertexShader='varying vec3 loc;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n loc=position;')
   s.fragmentShader='varying vec3 loc; uniform float paint,ace,shot; uniform vec3 skyCover,glint; uniform vec4 seaFill;\n'+s.fragmentShader
   if(hull)s.fragmentShader=s.fragmentShader.replace('#include <roughnessmap_fragment>',`
    #include <roughnessmap_fragment>
    float edge=1.-smoothstep(.02,.19,abs(loc.z+7.18-.772*abs(loc.x)));
    float seal=1.-smoothstep(.005,.042,abs(abs(loc.x)-4.98));
    float zone=smoothstep(1.35,3.9,loc.z)*(1.-smoothstep(.76,1.24,abs(abs(loc.x)-2.8)));
    roughnessFactor=clamp(roughnessFactor-.09*seaFill.z-.04*seaFill.x+.085*zone-.16*edge-.08*seal,.265,.93);
    float stripe=abs(abs(loc.x)-10.4-.32*loc.z);
    if(paint>.5 && paint<5.5 && (stripe<.68||abs(stripe-1.05)<.10)){
     diffuseColor.rgb=paint<1.5?vec3(.96,.33,.028):paint<2.5?vec3(.18,.72,1.):vec3(.88,.044,.025);

     roughnessFactor=.47;
    }
    if(paint>6.5){
     float r=abs(loc.x);
     float chevron=abs(r-8.6+.72*loc.z);
     diffuseColor.rgb*=vec3(.21,.26,.39);
     if(r>12.4-.47*loc.z)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.72,.76,.8),.79);
     if(chevron<.65||abs(chevron-1.2)<.12||abs(r-2.6+.14*loc.z)<.19)
       diffuseColor.rgb=vec3(.98,.47,.046);
     roughnessFactor=.39;
    }else if(paint>5.5){
     float r=abs(loc.x);
     float zig=r+.57*loc.z;
     float slash=abs(zig-9.3);
     diffuseColor.rgb*=vec3(.34,.42,.6);
     if(zig>9.3)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.62,.74,.84),.85);
     if(slash<.59||abs(slash-1.)<.105)diffuseColor.rgb=vec3(.16,.86,.49);
     if(abs(r-2.15-.12*loc.z)<.13)diffuseColor.rgb=vec3(.45,1.,.65);
     roughnessFactor=.43;
    }else if(paint>3.5){
     bool elite=paint<4.5;
     diffuseColor.rgb*=elite?vec3(.42,.78,1.04):vec3(.94,.75,.46);
     if(stripe<.67||abs(stripe-1.05)<.10)diffuseColor.rgb=elite?vec3(.04,.77,.89):vec3(.97,.43,.052);
     if(elite&&abs(loc.x)<1.8)diffuseColor.rgb*=.48;
     roughnessFactor=elite?.49:.88;
    }
    if(ace>.5&&abs(loc.x)>12.2&&abs(loc.x)<13.15){diffuseColor.rgb=vec3(1.,.57,.09);roughnessFactor=.34;}
    diffuseColor.rgb*=vec3(1.)+edge*.24-seal*.24-zone*vec3(.08,.13,.17);
   `)
   s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
    float cover=mix(skyCover.y,loc.x<0.?skyCover.x:skyCover.z,min(1.,abs(loc.x)/12.));
    vec3 nWorld=inverseTransformDirection(normal,viewMatrix);
    vec3 reflected=reflect(-normalize(vViewPosition),normal);
    float seaFacing=1.-smoothstep(-.35,.48,inverseTransformDirection(reflected,viewMatrix).y);
    float wave=mix(glint.y,loc.x<0.?glint.x:glint.z,min(1.,abs(loc.x)/12.));
    float ripple=.64*wave+.36*(.5+.5*sin(dot(loc.xz,vec2(.7,1.4))+seaFill.y));
    outgoingLight*=mix(vec3(1.),vec3(.35,.46,.59),cover);
    outgoingLight+=seaFill.x*mix(vec3(.02,.088,.132),vec3(.16,.069,.031),seaFill.w)
     *(.26+.81*seaFacing+.42*max(0.,-nWorld.y))*(.36+1.25*ripple)*(1.-.68*cover);
    outgoingLight=mix(outgoingLight,vec3(.48,.60,.72),seaFill.z*.31);
    vec3 port=loc-vec3(sign(shot)*6.55,.23,-3.36);
    outgoingLight+=vec3(1.,.275,.028)*abs(shot)*3.4/(1.+dot(port,port));
    #include <opaque_fragment>
   `)
  }
 }
 const probe=new T.Vector3(),at={time:0},value=shade.value
 let last=-1
 return (f,day,low)=>{
  shot.value=plane.userData.shot||0
  ace.value=plane.userData.ace?1:0;paint.value=plane.userData.paint||0
  const reset=f.time<=last
  if(!reset&&f.time-last<(low?1/25:1/50))return
  const dt=reset?0:f.time-last
  last=f.time
  for(let i=0;i<3;i++){
   probe.set((i-1)*12,0,0).applyQuaternion(plane.quaternion).add(plane.position)
   const swell=f.y<85?crest(field,probe.x,-probe.z,f.time):0
   glint.value.setComponent(i,T.MathUtils.lerp(glint.value.getComponent(i),T.MathUtils.clamp(.5+.26*swell,0,1),reset?1:-Math.expm1(-10*dt)))
   at.time=f.time
   let sum=0
   const slope=day?.125:.2
   for(let j=0;j<5;j++){
    at.y=201+50*j+(f.deck||0)
    const d=(at.y-probe.y)/slope
    if(d<0)continue
    at.x=probe.x+.38*d;at.z=probe.z-d
    sum+=density(at)*Math.min(1,d*.018)
   }
   const cover=Math.min(.97,(1-Math.exp(-.75*sum))*.76+f.cloud*.68)
   value.setComponent(i,T.MathUtils.lerp(value.getComponent(i),cover,reset?1:-Math.expm1(-8*dt)))
  }
  water.value.set(Math.exp(-Math.max(0,f.y-6)/26),.035*f.x-.027*f.z+f.time*.6,f.cloud,day)
  return value.y
 }
}
