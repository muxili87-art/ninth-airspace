import * as T from 'three'
// Two curved shells per wing, matched to the swept leading edge of model.py.
// One shared draw; low tier uses only the lower shell.
export function condensation(plane,volume){
 const geometry=new T.BufferGeometry(),pos=[],coords=[],indices=[]
 const nx=32,nz=10
 for(let layer=0;layer<2;layer++)for(let side of [-1,1]){
  for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){
   const a=i/nx,b=j/nz,x=3.85+a*10.75
   const depth=(9.4-5.3*a)*b
   const h=Math.sin(Math.PI*b)**.8*Math.sin(Math.PI*a)**.6
   const k=pos.length/3
   pos.push(side*x,.46-.047*x+h*(.78+layer*.71)+b*.17,-7.18+.772*x+depth-.15)
   coords.push(side*a,b,layer)
   if(i<nx&&j<nz)indices.push(k,k+1,k+nx+1,k+nx+1,k+1,k+nx+2)
  }
 }
 geometry.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geometry.setAttribute('flow',new T.Float32BufferAttribute(coords,3))
 geometry.setIndex(indices)
 const uniforms={volume:{value:volume},state:{value:new T.Vector4()},tint:{value:new T.Color()}}
 const mat=new T.ShaderMaterial({transparent:true,side:T.DoubleSide,depthWrite:false,uniforms,
 vertexShader:`
 attribute vec3 flow; varying vec3 uvw; uniform vec4 state;
 void main(){
  uvw=flow;
  vec3 p=position;
  p.y+=sin(3.14159*flow.y)*(.17*sin(position.x*1.8-state.y*6.+flow.y*8.)+.48*state.x);
  p.z+=flow.y*flow.y*(state.x*3.1+.41*sin(position.x*2.1-state.y*4.));
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }`,
 fragmentShader:`
 varying vec3 uvw; uniform highp sampler3D volume; uniform vec4 state; uniform vec3 tint;
 void main(){
  float a=abs(uvw.x),b=uvw.y;
  float wing=smoothstep(0.,.15,a)*(1.-smoothstep(.66,1.,a));
  vec3 p=vec3(a*.77+state.w+step(0.,uvw.x)*.37,b*.32-state.y*.38,uvw.z*.21+state.y*.093);
  float d=texture(volume,p).r;
  float n=texture(volume,p*3.7+vec3(0.,state.y*.4,0.)).r;
  float front=.095+.12*a+.12*(d-.5);
  float u=b-front;
  float mist=smoothstep(-.08,.085,u)*(1.-smoothstep(.03,.82+.15*(n-.5),u));
  float curl=smoothstep(.25,.74,d+.51*(n-.5)+.21-.42*b);
  float ridge=exp(-100.*u*u)*(.22+.45*n);
  float streak=texture(volume,vec3(p.x*4.,p.y*.59,p.z)).r;
  float tail=smoothstep(.12,.38,b)*(1.-smoothstep(.4,1.,b))*smoothstep(.38,.7,streak+.2*n);
  float alpha=(ridge+mist*(.21+.84*curl)+.49*tail)*smoothstep(0.,.08,b)*wing*state.x*(1.-uvw.z*.38)*state.z;
  gl_FragColor=vec4(tint*(.84+.19*n+.11*ridge),min(.86,alpha));
 }`})
 mat.forceSinglePass=true
 const mesh=new T.Mesh(geometry,mat);mesh.renderOrder=2;plane.add(mesh)
 return (f,day,low)=>{
  mesh.visible=f.time===0||f.vapor>.012
  geometry.setDrawRange(0,indices.length/(low?2:1))
  uniforms.state.value.set(f.vapor,f.time,low?.96:.76,f.h*.02)
  uniforms.tint.value.setRGB(day?1:.88,day?.862:.95,day?.74:1).multiplyScalar(1-.17*f.cloud)
 }
}
