import * as T from 'three'
import {clamp} from './flight.mjs'
export function rig(plane){
 const v=(x,z)=>new T.Vector3(x,-.019*Math.abs(x)*(1.1+.4*Math.exp(-((x/6.5)**4))),z)
 function hinge(name,a,b){
  const part=plane.getObjectByName(name)
  if(!part)throw Error(name)
  const pivot=new T.Group(),axis=b.clone().sub(a).normalize()
  if(axis.x<0)axis.negate()
  plane.add(pivot);pivot.position.copy(a);pivot.add(part);part.position.sub(a)
  return angle=>pivot.quaternion.setFromAxisAngle(axis,-angle)
 }
 const actuators=[]
 for(const s of [-1,1]){
  const l=s<0?'L':'R',prefix='Servo'+l
  const a=v(s*5.04,1.34),b=v(s*7.52,2.74),c=v(s*10.15,1.87),d=v(s*13.97,4.74)
  const inner=hinge(prefix+'1',a,b),outer=hinge(prefix+'2',b,c)
  const upper=hinge(prefix+'Up',c,d),lower=hinge(prefix+'Down',c,d)
  const petals=[1,-1].map(k=>hinge('Petal'+l+(k>0?'Top':'Bottom'),new T.Vector3(s*2.8,(.08+k*.207)*1.48,3.8),new T.Vector3(s*2.8+1,(.08+k*.207)*1.48,3.8)))
  actuators.push(f=>{
   const {elevator,aileron,brake,rudder}=f
   const spread=.55*brake+.57*Math.max(0,s*rudder)
   inner(clamp(.43*elevator+.23*s*aileron,-.45,.51))
   outer(clamp(.3*elevator+.44*s*aileron,-.47,.52))
   const diff=.17*elevator+.18*s*aileron
   upper(diff+spread);lower(diff-spread)
   const open=-.18+.095*f.throttle+.39*f.boost
   petals[0](open);petals[1](-open)
  })
 }
 const hot=new Set()
 plane.traverse(o=>{if(o.material?.name==='Burner')hot.add(o.material)})
 return f=>{
  actuators.forEach(fn=>fn(f))
  for(const m of hot){m.emissiveIntensity=.68+f.throttle*2.1+f.boost*7;m.emissive.setRGB(1,.17+.52*f.boost,.024+.46*f.boost)}
 }
}
