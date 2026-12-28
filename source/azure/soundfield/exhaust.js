import * as T from 'three'
// Per-fragment integration through a rectangular, expanding exhaust plume.
export function burner(parent,x,y,z,field){
 const u={noiseMap:field,eye:{value:new T.Vector3()},thrust:{value:0},burn:{value:0},time:{value:0},cheap:{value:false}}
 const box=new T.BoxGeometry(5,4,23).translate(0,0,11.5)
 const mat=new T.ShaderMaterial({transparent:true,premultipliedAlpha:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:u,
 vertexShader:'varying vec3 pt;void main(){pt=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`
 varying vec3 pt;uniform vec3 eye;uniform sampler2D noiseMap;uniform float time,burn,thrust;uniform bool cheap;
 void main(){
 vec3 dir=normalize(pt-eye);
 vec3 h=(vec3(2.5,2.,11.5)-sign(dir)*(pt-vec3(0.,0.,11.5)))/max(abs(dir),vec3(.0001));
 float reach=1.15+4.8*thrust+16.4*burn;
 float stride=min(h.x,min(h.y,h.z))/(cheap?11.:24.);
 vec3 sum=vec3(0.);
 float jitter=fract(dot(gl_FragCoord.xy,vec2(.75488,.56984)));
 for(int i=0;i<24;i++){
  if(cheap&&i==11)break;
  vec3 p=pt+dir*stride*(float(i)+.38+.24*jitter);
  float t=p.z/reach;
  if(t>1.||t<0.)continue;
  vec3 n=texture2D(noiseMap,vec2(p.z*.031-time*.92,p.y*.12+p.x*.051+time*.057)).rba-.5;
  float fire=smoothstep(.04,.94,burn);
  float bands=cos(2.13*p.z+.032*p.z*p.z-.18*sin(time*28.));
  float pinch=1.+.23*bands*fire;
  vec2 q=p.xy+n.yz*(.035+1.32*t*t);
  vec2 section=vec2(.91-.44*t,.23+.21*burn+.31*smoothstep(0.,1.6,p.z)-.26*t*t);
  float r=length(q/section)*pinch;
  float hot=exp(-r*r*3.8)*(1.+.84*bands*fire);
  float cone=1.-smoothstep(.1,1.,t+.54*n.x*t);
  vec3 gas=mix(vec3(1.,.28,.042),vec3(.08,.39,1.),smoothstep(.04,.7,burn));
  gas=mix(gas,vec3(.51,.21,1.),fire*smoothstep(.35,.96,t));
  vec3 plume=gas*(exp(-r*r*1.8)*(.36+.43*burn)+.068*exp(-.66*r*r));
  plume+=vec3(.68,.96,1.)*hot*(.17+1.62*fire);
  plume+=vec3(1.,.46,.09)*exp(-p.z*1.7-r*r);
  sum+=plume*stride*cone*(.43+.78*thrust+.52*burn)*(1.+.43*n.x);
 }
 gl_FragColor=vec4(1.-exp(-sum),0.);
 }`})
 const jet=new T.Mesh(box,mat);jet.position.set(x,y,z);parent.add(jet)
 return (cam,f,cheap)=>{
  jet.updateWorldMatrix(true,false)
  jet.worldToLocal(u.eye.value.copy(cam.position))
  u.time.value=f.time+x*.31;u.burn.value=f.boost;u.thrust.value=f.throttle;u.cheap.value=cheap
 }
}
