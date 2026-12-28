// A-17 assisted flight envelope, SI units. Fictional reference mass and area.
const mass=18500,area=154,g=9.81,weight=mass*g
const sat=x=>Math.max(0,Math.min(1,x))
const smooth=x=>sat(x)**2*(3-2*sat(x))
export function wingForces(f,dt){
 const rho=1.225*Math.exp(-Math.max(f.y,0)/8500)
 const q=.5*rho*f.v*f.v
 const pressure=q*area/weight
 const level=Math.max(.22,Math.cos(f.pitch))/Math.cos(f.roll)
 const pull=Math.min(2.4,Math.max(-.7,f.pr*f.v*.048))
 const demand=Math.max(.08,level+pull)
 const cl=Math.min(1.18,demand/Math.max(.001,pressure))
 const alpha=(cl-.05)/4.5
 f.alpha+=(alpha-f.alpha)*-Math.expm1(-6*dt)
 f.lift=pressure*Math.max(0,.05+4.5*f.alpha)
 f.q=q
 // Sustained turns at low dynamic pressure can exceed available lift.
 f.authority=sat(1.18*pressure/level)
 const induced=.088*pressure*Math.max(0,cl*cl-(1/pressure)**2)*g
 f.drag=induced+q*area/mass*.0048*Math.sin(f.roll)**2
 // Local pressure depression and estimated humidity over the ocean.
 const moisture=.73+.21*f.sea+.24*f.cloud
 const suction=q*(.19+.44*cl)*Math.max(0,f.lift-1.02)
 const target=smooth((suction*moisture-1350)/4750)*smooth((f.v-100)/75)
 f.vapor+=(target-f.vapor)*-Math.expm1(-dt*(target>f.vapor?6.8:3.7))
}
