// Trilinear lookup in the same repeating density volume used by mist.glsl.
const sat=x=>Math.min(1,Math.max(0,x))
const smooth=x=>sat(x)**2*(3-2*sat(x))
export function cloudSampler({data,width:n},weather={shift:0,cover:0}){
 function noise(x,y,z){
  x=(x-Math.floor(x))*n-.5;y=(y-Math.floor(y))*n-.5;z=(z-Math.floor(z))*n-.5
  const a=Math.floor(x),b=Math.floor(y),c=Math.floor(z)
  let sum=0
  for(let k=0;k<2;k++)for(let j=0;j<2;j++){
   const row=(((c+k+n)%n)*n+(b+j+n)%n)*n
   sum+=((1-(x-a))*data[row+(a+n)%n]+(x-a)*data[row+(a+1)%n])*
    (j?y-b:1-(y-b))*(k?z-c:1-(z-c))
  }
  return sum/255
 }
 return f=>{
  const altitude=f.y-weather.shift
  if(altitude<=182||altitude>=447)return 0
  const x=(f.x-f.time*3.2)*.00072,y=altitude*.00168,z=(f.z-f.time*1.2)*.00081
  const deck=noise(x*.49+.34,y*.49+.04,z*.49+.72),top=Math.min(447,327+(deck-.46)*390)
  const body=smooth((altitude-182)/41)*(1-smooth((altitude-top+68)/(Math.min(447,top+49)-top+68)))
  const d=noise(x,y,z)+.36*(noise(x*3.74,y*3.74,z*3.74)-.5)+.16*(noise(x*10.2,y*10.2,z*10.2)-.5)
  return body*smooth((d+weather.cover+.49*(deck-.5)-.21*(1-body)-.37)/.24)
 }
}
// Tuned specific forces (m/s²). World-space gusts, no frame randomisation.
export function airflow(f,dt,wave,density){
 const x=f.x-3.2*f.time,z=f.z-1.2*f.time,y=f.y
 const q=Math.min(2.4,(f.v/145)**1.55)
 const sea=smooth((44-y+wave)/39)
 const a=.042*x+.058*z+.026*y,b=.083*x-.029*z+.072*y
 const eddy=.011*x+.017*z+.019*y
 const wind=.47*Math.sin(a)+.23*Math.sin(b)+.5*Math.sin(eddy)
 const shear=.41*Math.cos(b)+.24*Math.sin(1.8*a-b)+.58*Math.cos(eddy+.7)
 const force=q*(sea*4.4+density*8.8)
 const gust=(f.wind||0)*Math.cos(f.h)*(3.6+2.1*Math.sin(.005*z+.37*f.time)+1.5*Math.sin(.02*x-.7*f.time))
 const g=1/Math.cos(f.roll)
 const buffet=Math.max(0,g-1.45)*q
 f.cloud=density;f.sea=sea
 f.upAccel=force*wind+sea*q*(1.2+.8*wave)+buffet*1.8*shear-.85*(g-1)+.72*(f.trim-1)
 f.up+=(f.upAccel-1.55*f.up)*dt
 f.slip+=(force*.72*shear-1.25*f.slip+gust)*dt
 f.torque=force*.137*shear+buffet*.72*wind+gust*.105
 f.trim+=(g-f.trim)*-Math.expm1(-.85*dt)
 f.load+=(Math.min(5,f.lift)+f.upAccel/9.81-f.load)*-Math.expm1(-4*dt)
}
