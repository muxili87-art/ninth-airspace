// Fictional A-17 mesh coordinates and timing for a readable launch animation.
// Forward is -Z. Same YXZ order as the renderer, including roll and trim.
export const slots=[-8.9,8.9,-6.1,6.1]
export const trim=a=>a.id===-1?a.pitch+.026+Math.max(-.042,Math.min(.16,a.alpha-.04))*.66:a.pitch
export const scaleX=a=>a.type===3?.88:a.type===4?1.06:a.type===2?.82:1
export const scaleZ=a=>a.type===3?1.24:a.type===4?.89:a.type===1?1.18:1
export function mount(a,slot){
 const player=a.id===-1
 return {x:player?slots[slot]*scaleX(a):Math.sign(slots[slot])*4.5,
  y:player?-1.08:-1,z:player?(slot<2?.94:-.36)*scaleZ(a):.7}
}
function rotate(a,x,y,z){
 const c=Math.cos(a.roll),s=Math.sin(a.roll),p=trim(a)
 const X=c*x+s*y,Y=c*y-s*x,Z=Y*Math.sin(p)+z*Math.cos(p)
 return {x:X*Math.cos(a.h)-Z*Math.sin(a.h),y:Y*Math.cos(p)-z*Math.sin(p),z:X*Math.sin(a.h)+Z*Math.cos(a.h)}
}
export function station(a,slot){
 const q=mount(a,slot),v=rotate(a,q.x,q.y,q.z)
 return {x:a.x+v.x,y:a.y+v.y,z:a.z+v.z}
}
export function release(m,a){
 Object.assign(m,station(a,m.slot))
 const down=rotate(a,0,-1,0)
 const forward=a.v*Math.cos(a.pitch)
 m.inherit={x:forward*Math.sin(a.h)+down.x*14+(a.slip||0)*Math.cos(a.h),
  y:a.v*Math.sin(a.pitch)+down.y*14+(a.up||0),
  z:-forward*Math.cos(a.h)+down.z*14+(a.slip||0)*Math.sin(a.h)}
 m.h=a.h;m.pitch=trim(a);m.roll=a.roll;m.age=0;m.v=a.v;m.pending=false
}
export function separation(m,dt,host){
 m.age+=dt
 if(m.age<.18){
  const v=m.inherit
  m.x+=v.x*dt;m.y+=v.y*dt;m.z+=v.z*dt
  v.y-=9.81*dt;clearWing(m,host)
  return true
 }
 if(!m.lit){
  const {x,y,z}=m.inherit
  m.h=Math.atan2(x,-z);m.pitch=Math.atan2(y,Math.hypot(x,z));m.v=Math.hypot(x,y,z)
  m.lit=true
 }
 m.burn=1-Math.min(1,Math.max(0,(m.age-1.36)/.4))
 m.v=Math.min(m.speed,m.v+dt*(m.burn*987-17-9.81*Math.sin(m.pitch)))
 if(!m.burn)m.pitch-=9.81*dt*Math.cos(m.pitch)/Math.max(1,m.v)
 m.roll*=Math.exp(-dt*6)
 return false
}
export function exhaust(m){
 // Store the actual path of the tail. Never extrapolate a line through the wing.
 const r=2.05*Math.cos(m.pitch)
 const x=m.x-r*Math.sin(m.h),y=m.y-2.05*Math.sin(m.pitch),z=m.z+r*Math.cos(m.h)
 const prev=m.path[0]
 if(!prev||Math.hypot(x-prev.x,y-prev.y,z-prev.z)>2.7){
  m.path.unshift({x,y,z})
  if(m.path.length>21)m.path.pop()
 }
}
// Arcade aircraft can reverse bank in a fraction of a second. Keep the
// rendered round below the wing envelope until its tail clears the model.
export function clearWing(m,host){
 if(!host?.hp||m.age>.75)return
 const x=m.x-host.x,y=m.y-host.y,z=m.z-host.z
 if(x*x+y*y+z*z>23*23)return
 const down=rotate(host,0,-1,0),forward=rotate(host,0,0,-1)
 const along=x*forward.x+y*forward.y+z*forward.z
 if(Math.abs(along)>10.8)return
 const nose=Math.cos(m.pitch)*(down.x*Math.sin(m.h)-down.z*Math.cos(m.h))+down.y*Math.sin(m.pitch)
 const extension=2.15*Math.abs(nose)
 const drop=1.08+Math.min(1.4,9*m.age)+extension
 const push=drop-(x*down.x+y*down.y+z*down.z)
 if(push>0){m.x+=down.x*push;m.y+=down.y*push;m.z+=down.z*push}
}
// Paired fictional shoulder cannons. Shared by the rack mesh, flash and shot.
export const gunPort={x:6.55,y:.23,z:-3.36}
export function muzzle(a,side){
 const v=rotate(a,side*gunPort.x*scaleX(a),gunPort.y,gunPort.z*scaleZ(a))
 return {x:a.x+v.x,y:a.y+v.y,z:a.z+v.z}
}
