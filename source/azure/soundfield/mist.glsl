varying vec2 uv0;
uniform highp sampler3D density;
// Integrate both sides of the chase plane in one march (two RGBA8 outputs).
layout(location=1) out highp vec4 veil;
uniform vec3 plane;
uniform vec3 pos;uniform mat3 eyeRot;uniform vec2 lens;
uniform float clock,day,shift,coverBias;
uniform int samples;
float noise3(vec3 p,float level){return textureLod(density,p,max(0.,level)).r;}
void main(){
 veil=vec4(0.);
 vec3 dir=normalize(eyeRot*vec3((uv0-.5)*lens,-1.));
 float vy=abs(dir.y)<.0001?(dir.y<0.?-.0001:.0001):dir.y;
 vec2 crossing=(vec2(182.,447.)+shift-pos.y)/vy;
 float start=max(0.,min(crossing.x,crossing.y));
 float end=min(4150.,max(crossing.x,crossing.y));
 if(end<=start){gl_FragColor=vec4(0.);return;}
 vec3 sun=normalize(vec3(.38,.20-day*.075,-1.));
 float mu=max(0.,dot(dir,sun));
 float silver=pow(mu,12.);
 float glow=pow(mu,58.);
 float split=clamp(dot(plane-pos,dir),0.,85.);
 vec3 lightStep=sun*vec3(.00072,.00168,.00081);
 vec3 light=mix(vec3(1.,.98,.93),vec3(1.,.59,.34),day);
 vec3 ambient=mix(vec3(.245,.343,.49),vec3(.228,.208,.325),day);
 vec4 fog=vec4(0.);
 // Stable midpoint integration. Near-horizontal rays share the same depth
 // intervals, so crossing the horizon does not drag every sample up/down.
 float span=4150.*inversesqrt(1.+18.*vy*vy);
 float stride=length(dir*vec3(.00072,.00168,.00081))*96.;
 float prev=start;

 for(int i=0;i<32;i++){
  if(i>=samples||fog.a>.988||prev>=end)break;
  float f=float(i+1)/float(samples);
  float nextStep=start+span*f*(.13+.87*f*f);
  float next=min(end,nextStep);
  float width=next-prev;
  float t=prev+.5*width;
  // Prefilter the density volume along long steps. Nearby details survive.
  float lod=log2(max(.0625,(nextStep-prev)*stride*.17));
  prev=next;
  vec3 at=pos+dir*t;at.y-=shift;
  vec3 p=(at-vec3(clock*3.2,0.,clock*1.2))*vec3(.00072,.00168,.00081);
  float deck=noise3(p*.49+vec3(.34,.04,.72),lod-1.);
  float top=min(447.,327.+(deck-.46)*390.);
  float body=smoothstep(182.,223.,at.y)*(1.-smoothstep(top-68.,min(447.,top+49.),at.y));
  if(body<.01)continue;
  float base=noise3(p,lod);
  float curls=noise3(p*3.74,lod+1.9)-.5;
  float grain=noise3(p*10.2,lod+3.35)-.5;
  float n=base+coverBias+.36*curls+.16*grain;
  // Small billows advect in world space. Suppress them beyond the resolving
  // power of each integration interval, keeping the stable midpoint grid.
  float close=1.-smoothstep(40.,215.,t);
  float wisp=0.;
  if(close>0. && body>.08){
   vec3 wind=p*vec3(28.,15.,24.)+vec3(.021,-.043,.016)*clock;
   wisp=close*(noise3(wind+vec3(curls,grain,base)*.2,lod+4.36)-.5);
  }
  float d=body*smoothstep(.37,.61,n+.49*(deck-.5)-.21*(1.-body))*(1.-smoothstep(2350.,4140.,t));
  d=clamp(d*(1.+.72*curls+.95*grain+2.8*wisp),0.,1.12);
  if(d<.001)continue;
  // Density differences along the sun give lit lobes, recessed folds and a
  // narrow scattering rim. Coarser samples carry the soft, longer shadow.
  float front=noise3(p+lightStep*39.,lod);
  float back=noise3(p+lightStep*145.,max(1.3,lod));
  float high=smoothstep(182.,max(227.,top+25.),at.y);
  float slope=clamp((n-front)*3.3,-.72,.72);
  float shadow=smoothstep(.31,.70,.64*front+.36*back+.15*(deck-.5));
  float direct=exp(-shadow*(2.45-1.7*high));
  float edge=pow(max(0.,1.-d),2.)*direct;
  float sunlit=clamp(.16+.39*high+.38*direct+.57*slope-.18*d+.6*wisp+.25*grain,0.,1.);
  vec3 colour=ambient*(.82+.27*high)+light*(
     sunlit*(.71+.14*silver)+edge*(.16+.49*silver+.34*glow)+.09*direct);
  // Compress highlights so backlit edges keep colour at the exit.
  vec3 hot=max(colour-.77,vec3(0.));
  colour=colour-hot+hot/(1.+3.9*hot);
  colour=mix(colour,mix(vec3(.67,.785,.86),vec3(.89,.59,.46),day),smoothstep(600.,3800.,t)*.79);
  // The rear volume is blended before the scene. The front volume attenuates
  // the aircraft, its exhaust and trails together, leaving the HUD untouched.
  float nearWidth=clamp(split-(next-width),0.,width);
  float opacity=d*.028;
  if(nearWidth>0.){
   float a=1.-exp(-opacity*nearWidth*.85);
   veil+=(1.-veil.a)*vec4(colour,1.)*a;
  }
  float a=1.-exp(-opacity*(width-nearWidth));
  fog+=(1.-fog.a)*vec4(colour,1.)*a;
 }
 gl_FragColor=fog;
}
