import * as T from 'three'
import {fields,cells as N,noise,ground} from './terrain.mjs'
import {outposts} from './outposts.js'
const stride=N+1
function surface({x,z,w,d,values:q,shade}){
 const positions=[],indices=[],light=[]
 for(let j=0;j<=N;j++)for(let i=0;i<=N;i++){
  const n=i+j*stride,y=q[n]
  positions.push(x+w*(2*i/N-1),y,z+d*(2*j/N-1))
  if(i*j&&Math.max(y,q[n-1],q[n-stride],q[n-stride-1])>0)indices.push(n-stride-1,n-1,n,n-stride-1,n,n-stride)
  let occlusion=0,skyline=-.5
  // Four local horizons for cavity shading, then a longer ray toward the sun.
  for(const k of [1,3,6]){
   const dx=(q[n+Math.min(k,N-i)]+q[n-Math.min(k,i)]-2*y)/w
   const dz=(q[n+Math.min(k,N-j)*stride]+q[n-Math.min(k,j)*stride]-2*y)/d
   occlusion+=Math.max(0,(dx+dz)*N/(8*k))
  }
  for(let k=1;k<=j;k+=k<8?1:3){
   const a=Math.round(i+.38*k*d/w)
   if(a>N)break
   skyline=Math.max(skyline,(q[a+(j-k)*stride]-y)*N/(2.14*d*k))
  }
  light.push(Math.exp(-.53*occlusion-.56*Math.min(1.8,shade[n])),skyline)
 }
 const mesh=new T.BufferGeometry()
 mesh.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 mesh.setAttribute('exposure',new T.Float32BufferAttribute(light,2))
 mesh.setIndex(indices);mesh.computeVertexNormals();mesh.computeBoundingSphere()
 return mesh
}
export function archipelago(u){
 const group=new T.Group()
 const mat=new T.MeshLambertMaterial()
 mat.onBeforeCompile=shader=>{
  shader.uniforms.jet=u.plane;shader.uniforms.bearing=u.heading;shader.uniforms.rock=u.field;shader.uniforms.tide=u.clock
  shader.uniforms.detailLevel=u.budget;shader.uniforms.sunset=u.day
  shader.vertexShader='attribute vec2 exposure;varying vec2 horizon;varying vec3 landPos;varying vec3 faceN;\n'+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   faceN=normal;landPos=position;horizon=exposure;`)
  shader.fragmentShader=`uniform vec3 jet;uniform float bearing;uniform sampler2D rock;uniform float tide,detailLevel,sunset;
   varying vec2 horizon;varying vec3 landPos;varying vec3 faceN;
   `+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float y=landPos.y;
   vec2 uv=landPos.xz+vec2(.13,-.16)*y;
   vec4 broad=texture2D(rock,uv*.00092)-.5;
   vec4 grain=texture2D(rock,vec2(uv.x+.71*uv.y,uv.y-.71*uv.x)*.0053)-.5;
   vec4 grit=texture2D(rock,uv*.019)-.5;
   if(detailLevel>.64){
    vec2 cliff=vec2(landPos.x+.52*landPos.z,y+.14*landPos.z);
    vec4 cut=texture2D(rock,cliff*vec2(.004,.009))-.5;
    grain=mix(grain,cut,.7*smoothstep(.1,.38,1.-faceN.y));
   }
   float bands=sin(y*.35+.12*uv.y+grain.z*11.+broad.w*15.);
   float ridge=.42*broad.z+.68*grain.w+.45*grit.x;
   float slope=1.-normalize(faceN).y+.32*ridge;
   float rockMask=smoothstep(.072,.24,slope+.021*bands+.052*smoothstep(100.,270.,y));
   float canopy=smoothstep(2.5,14.,y+ridge*13.)*(1.-rockMask);
   vec3 grass=mix(vec3(.043,.075,.052),vec3(.21,.215,.083),clamp(.47+1.8*broad.w+grain.y,0.,1.));
   vec3 stone=mix(vec3(.081,.084,.087),vec3(.34,.29,.217),clamp(.5+1.8*grain.z+.084*bands+.6*grit.w,0.,1.));
   vec3 albedo=mix(stone,grass,canopy);
   float shade=1.-smoothstep(.09,.29,horizon.y+.064*sunset);
   float erosion=clamp(.94+ridge*1.12+grain.x*.72+grit.g*.55,.36,1.62);
   albedo*=mix(.47,1.,horizon.x)*mix(.66,1.15,shade)*erosion;
   albedo+=vec3(.096,.057,.024)*shade*sunset*(.6+broad.z);
   float wash=.54+.27*sin(1.9*tide+.08*uv.x+.12*uv.y+grain.z*6.)+grit.z*.36;
   vec3 sand=mix(vec3(.124,.112,.079),vec3(.49,.389,.237),smoothstep(.6,2.6,y))*erosion;
   albedo=mix(sand,albedo,smoothstep(1.4,6.2,y+grain.z*5.+rockMask*3.));
   albedo+=vec3(.52,.68,.67)*(1.-smoothstep(.06,.59,abs(y-wash)))*(.7+grain.y);
   float agl=jet.y-y;
   if(agl>0.&&agl<125.){
    vec2 delta=(landPos.xz-jet.xz)*vec2(1.,-1.)+vec2(.42,.99)*agl;
    float c=cos(bearing),s=sin(bearing);
    vec2 p=mat2(c,s,-s,c)*delta/15.;
    float a=abs(p.x),blur=.04+.002*agl;
    float hull=max(a-1.,max(p.y-.46+.77*a,-p.y-.21-.06*cos(a*14.)));
    albedo*=1.-.46*(1.-smoothstep(-blur,blur,hull))*(1.-smoothstep(40.,125.,agl))*shade;
   }
   diffuseColor.rgb=albedo;
   if(y<0.)discard;`).replace('#include <normal_fragment_begin>',`#include <normal_fragment_begin>
    vec2 pits=grain.xy*.32+grit.xy*.17;
    if(detailLevel>.64)pits+=.14*(texture2D(rock,uv*.051).xy-.5);
    normal=normalize(normal+mat3(viewMatrix)*vec3(pits.x,.0,pits.y)*(.65+rockMask));
   `)
 }
 const stations=outposts(fields,ground,noise,u)
 for(const f of fields){group.add(new T.Mesh(surface(f),mat));delete f.shade}
 group.add(stations)
 group.userData.update=stations.userData.update
 return group
}
