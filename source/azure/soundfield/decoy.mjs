// The glowing head and its wake share the same time-parametrised flight path.
export function dispense(b,f){
 const e={kind:'flare',life:2.35,max:2.35,born:b.time,ports:[],id:f.id}
 const c=Math.cos(f.h),s=Math.sin(f.h),u=Math.cos(f.pitch),v=Math.sin(f.pitch)
 const l=Math.cos(f.roll),r=Math.sin(f.roll)
 for(let j=0;j<3;j++)for(const side of [-1,1]){
  const delay=j*.086
  const right=side*(f.id===-1?9:5),lateral=side*(52+13*j),vertical=-21+j*16
  const x=l*right,across=l*lateral+r*vertical,up=l*vertical-r*lateral
  const travel=f.v*delay-3
  e.ports.push({delay,x:f.x+c*x+s*(travel*u-right*r*v),y:f.y+travel*v-right*r*u,z:f.z+s*x-c*(travel*u-right*r*v),
   vx:c*across+s*((f.v-34)*u+up*v),vy:(f.v-34)*v+up*u,vz:s*across-c*((f.v-34)*u+up*v)})
 }
 b.effects.push(e)
 return e
}
export function position(p,t,out){
 const a=(1-Math.exp(-1.67*t))/1.67
 out.x=p.x+a*p.vx;out.y=p.y+a*p.vy-4.905*t*t;out.z=p.z+a*p.vz
 return out
}
export function divert(m,e){
 m.target=null;m.lure=e;m.ghost={hp:1}
}
export function ghost(m,time){
 if(!m.lure)return null
 const t=time-m.lure.born
 if(t>1.85){m.lure=null;return null}
 return position(m.lure.ports[m.slot%2||0],t,m.ghost)
}
