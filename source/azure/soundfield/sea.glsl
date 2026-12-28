uniform vec4 vessel;
uniform vec4 rings[4],blastLight;uniform int ringCount;
uniform sampler2D contact;uniform float activeWake;
uniform sampler2D field,cloudMap;
uniform float clock,day,shift,coverBias,budget,aspect,velocity,bank,alt,heading;
uniform mat3 eyeRot;
uniform vec3 pos,plane;
uniform vec2 lens;
varying vec2 vUv;
float sat(float a){return clamp(a,0.,1.);}
vec3 cloud(vec3 base,vec2 p,vec2 mid,float width,vec3 ambient,vec3 light){
 vec2 f=(p-mid)*vec2(1.,2.)/width+.5;
 vec3 q=texture2D(cloudMap,clamp(f,0.,1.)).rgb;
 float mask=smoothstep(0.,.09,min(min(f.x,f.y),min(1.-f.x,1.-f.y)));
 return mix(base,base*(1.-q.b)+q.b*ambient*.62+q.r*ambient*.54+q.g*light*.78,mask);
}
float band(vec2 q){return .52+.28*sin(q.y*.0029+q.x*.0013)+.2*cos(q.y*.0061-q.x*.0019);}
// Continuous triangular tiling. Change phase per vertex, retain world-space
// derivatives for mip selection and normalize variance in blend regions.
vec2 hashCell(vec2 id){
 uvec2 key=uvec2(ivec2(id));
 uint h=(key.x*1597334677u)^(key.y*3812015801u);
 h=(h^(h>>16u))*2246822519u;
 h^=h>>13u;
 return vec2(h&65535u,h>>16u)/65536.;
}
vec4 phaseSample(vec2 uv,vec2 cell,vec2 dx,vec2 dy){
 return textureGrad(field,uv+hashCell(cell),dx,dy)-.5;
}
vec4 oceanBand(vec2 uv){
 vec2 grid=mat2(1.,0.,-.57735,1.1547)*uv*2.35;
 vec2 base=floor(grid),f=fract(grid);
 float side=step(1.,f.x+f.y);
 vec3 w=abs(vec3(1.-f.x-f.y,f.x-side,f.y-side));
 w=w*w*(3.-2.*w);
 w*=inversesqrt(dot(w,w));
 vec2 dx=dFdx(uv),dy=dFdy(uv);
 return .5+w.x*phaseSample(uv,base+side,dx,dy)+w.y*phaseSample(uv,base+vec2(1,0),dx,dy)+w.z*phaseSample(uv,base+vec2(0,1),dx,dy);
}

void main(){
 vec2 coord=(vUv-.5)*vec2(aspect,1.);
 vec3 ray=normalize(eyeRot*vec3((vUv-.5)*lens,-1.));
 ray.z=-ray.z;
 vec3 sun=normalize(vec3(.38,.125+.075*(1.-day),1.));
 float lightDot=max(dot(ray,sun),0.);
 vec3 solar=mix(vec3(1.,.94,.815),vec3(1.,.617,.316),day);
 vec3 haze=mix(vec3(.68,.763,.79),vec3(.92,.626,.49),day);
 vec3 high=mix(mix(vec3(.155,.32,.49),vec3(.045,.14,.31),smoothstep(240.,1650.,pos.y)),vec3(.193,.22,.34),day);
 haze=mix(haze,vec3(.51,.61,.69),clamp(coverBias*17.,0.,1.));
 vec3 sky=mix(haze,high,1.-exp(-max(0.,ray.y)*3.5));
 sky+=solar*(.38*pow(lightDot,19.)+.78*pow(lightDot,375.)+1.44*smoothstep(.99983,.99996,lightDot));

 // Only the distant horizon receives a baked cloud bank. Fade it out above cloud base.
 float distant=1.-smoothstep(135.,355.,pos.y-shift);
 if(distant>.001&&ray.y>0.&&ray.y<.54){
  float longitude=atan(ray.x,ray.z);
  vec3 horizon=sky;
  for(int i=0;i<7;i++){
   float a=float(i);
   float d=longitude-a*.8976+.05*sin(a*5.+.014*clock);
   vec2 uv=vec2(atan(sin(d),cos(d)),ray.y+.00031*pos.y);
   uv.x*=mod(a,2.)>.5?1.:-1.;
   vec3 shadow=mix(vec3(.515,.597,.667),vec3(.39,.34,.414),day);
   horizon=cloud(horizon,uv,vec2(0.,.137+.06*sin(4.*a)),1.04+.27*cos(2.*a),shadow,solar);
  }
  sky=mix(sky,horizon,distant*smoothstep(.008,.094,ray.y)*(1.-smoothstep(.36,.54,ray.y)));
 }
 sky=mix(haze+solar*pow(lightDot,48.)*.32,sky,smoothstep(-.02,.058,ray.y));
 vec3 rgb=sky;
 if(ray.y<0.){

 float depth=min(pos.y/max(-ray.y,.001),34000.);
 vec2 p=vec2(pos.x,-pos.z)+depth*ray.xz;
 vec2 delta=p-vec2(plane.x,-plane.z);
 float ch=cos(heading),sh=sin(heading);
 vec2 local=mat2(ch,sh,-sh,ch)*delta;
 // Long swells, crossed wind seas and capillary detail have different fetches.
 vec2 wind=clock*vec2(.009,-.019);
 vec4 weather=oceanBand(p*.000134+wind*.019);
 vec2 swellUV=mat2(.932,-.362,.362,.932)*p*vec2(.00052,.00079)+wind*.24;
 vec4 swell=oceanBand(swellUV+(weather.b-.5)*vec2(.065,-.047));
 float energy=.72+.64*smoothstep(.2,.78,weather.b);
 vec4 disturbance=vec4(0.);
 if(activeWake>.5&&max(abs(delta.x),abs(delta.y))<121.){
  disturbance=texture2D(contact,vec2(p.x,-p.y)/256.+.5/128.);
  disturbance.rgb-=128./255.;
  disturbance*=1.-smoothstep(98.,121.,length(delta));
 }
 float rise=(swell.b-.5)*6.2*energy+disturbance.r*4.25;
 p-=ray.xz*rise*(1.-smoothstep(68.,380.,depth))/max(.23,-ray.y);
 vec2 u=p*vec2(.00343,.0059);
 vec4 a=oceanBand(mat2(.986,.167,-.167,.986)*u*.467+wind*.56);
 vec2 w=u+.043*(a.rg-.5)+.095*(swell.ba-.5);
 vec4 b=oceanBand(w+wind);
 vec4 f=texture2D(field,mat2(.81,-.58,.58,.81)*w*2.137-wind);
 vec4 detail=budget<.59?f:texture2D(field,u*7.791+wind*2.+.16*b.ba);
 vec2 slope=(mat2(.932,.362,-.362,.932)*(swell.rg-.5)*.52+(a.rg-.5)*.72+(b.rg-.5)*.53+(f.rg-.5)*.39+(detail.rg-.5)*.24)*energy;

 float whitewater=0.;
 for(int i=0;i<4;i++){
  if(i>=ringCount)break;
  vec4 hit=rings[i];
  vec2 offset=p-hit.xy;
  if(dot(offset,offset)>14400.)continue;
  float d=length(offset);
  float age=hit.z;
  float radius=(6.+18.*age)*sqrt(hit.w);
  float gap=d-radius+(b.b-.5)*5.;
  float amplitude=hit.w*(1.-smoothstep(.25,3.4,age));
  float rim=exp(-gap*gap/(13.+age*15.));
  slope+=offset/max(.1,d)*amplitude*rim*sin(.55*gap)*.42;
  whitewater+=amplitude*(.85*rim+exp(-d*d/(50.+age*95.)))*(.45+detail.b);
 }
 float hullShade=0.;
 if(vessel.w>.5){
  vec2 d=(p-vessel.xy)/vessel.z;
  if(abs(d.x)<115.&&d.y<90.&&d.y> -365.){
   float aft=80.-d.y;
   float age=max(0.,aft-145.);
   float x=abs(d.x)+(f.r-.5)*3.+(b.b-.5)*.035*age;
   float bow=x-aft*.255;
   float rim=(1.-smoothstep(.5,3.1+aft*.026,abs(bow)))*smoothstep(0.,12.,aft)*(1.-smoothstep(23.,325.,aft));
   float prop=1.-smoothstep(2.,10.+age*.15,abs(x-5.-age*.058));
   prop*=smoothstep(135.,162.,aft)*(1.-smoothstep(4.,215.,age));
   float edge=smoothstep(12.,43.,aft)*(1.-smoothstep(144.,174.,aft))*(1.-smoothstep(1.,5.,abs(x-11.)));
   whitewater+=(rim*.83+prop*.96+edge*.51)*(.24+1.25*detail.b);
   hullShade=(1.-smoothstep(8.,28.,abs(d.x-4.)))*(1.-smoothstep(62.,93.,abs(d.y)));
   slope.x+=sign(d.x)*rim*.26*sin(bow*1.3);
  }
 }
 slope+=disturbance.gb*1.06;
 vec3 normal=normalize(vec3(slope.x,1.,slope.y));
 vec3 refl=reflect(ray,normal);
 float fres=pow(1.-sat(-dot(ray,normal)),3.);
 float glitter=max(0.,dot(refl,sun));
 float shadowAmt=band(p);
 float wave=sat(.41+slope.y*.88+.21*(b.b-.5)+.27*(weather.a-.5));
 vec3 sea=mix(vec3(.012,.058,.083),vec3(.109,.264,.332),wave);
 sea=mix(sea,mix(high,haze,.45),fres*.47);
 float foam=smoothstep(.68,.91,a.b*.28+b.b*.33+f.b*.29+detail.a*.21);
 foam+=smoothstep(1.42,2.46,rise*.68+.96*(b.b-.38)+.54*(f.a-.45))*(.24+detail.b);

 sea*=1.-.44*hullShade;
 sea*=1.+clamp(disturbance.r,-.26,.1);
 foam+=whitewater;
 foam+=disturbance.a*(.72+1.13*detail.b+.38*(f.a-.5));
 sea=mix(sea,vec3(.74,.85,.88),sat(foam)*.87);
 sea*=.68+.53*shadowAmt;
 sea+=vec3(.19,.22,.23)*(detail.b-.5)*sat(-ray.y*3.);
 sea+=solar*(pow(glitter,48.)*.22+pow(glitter,460.)*1.21+pow(glitter,1800.)*1.85)*(.24+.95*shadowAmt);
 sea+=solar*pow(lightDot,34.)*.27*(.2+shadowAmt);
 sea*=mix(vec3(1.),vec3(.76,.715,.77),day);
 if(blastLight.w>.001){
  vec3 toFlash=blastLight.xyz-vec3(p.x,0.,p.y);
  float spec=pow(max(0.,dot(refl,normalize(toFlash))),27.);
  sea+=vec3(1.,.36,.075)*blastLight.w*(.09+spec*2.3)/(1.+dot(toFlash,toFlash)*.000038);
 }
 // A projection of the flying-wing silhouette onto the ocean, disturbed by wave slope.
 vec2 shadowUV=(local+mat2(ch,sh,-sh,ch)*alt*vec2(.42,.99)+slope*alt*.039)/15.;
 float wingX=abs(shadowUV.x);
 float feather=.036+alt*.00185;
 float block=max(wingX-1.,max(shadowUV.y-.46+.77*wingX,-shadowUV.y-.21-.06*cos(wingX*14.)));
 sea*=1.-.48*(1.-smoothstep(-feather,feather,block))*(1.-smoothstep(40.,125.,alt))*shadowAmt;
 float fog=1.-exp(-depth*(.00052+.008*coverBias));
 rgb=mix(sea,haze+solar*.27*pow(lightDot,36.),fog);
 }

 rgb*=1.-.12*dot(vUv-.5,vUv-.5);
 gl_FragColor=vec4(rgb,1.);
}
