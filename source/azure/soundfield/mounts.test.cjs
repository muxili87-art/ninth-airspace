const T=require('three')
const assert=require('node:assert/strict')
;(async()=>{
 const {launch,battle,stepBattle}=await import('./battle.mjs')
 const {advance}=await import('./flight.mjs')
 const {trim,station,mount,scaleX,scaleZ,release,separation,exhaust}=await import('./mounts.mjs')
 const orientation=f=>new T.Quaternion().setFromEuler(new T.Euler(trim(f),-f.h,-f.roll,'YXZ'))
 let n=0
 for(const type of [0,1,2])for(const speed of [92,245])for(const roll of [-1,0,1])
 for(const bank of [-1,0,1])for(const pitch of [-1,0,1])for(let slot=0;slot<4;slot++){
  const f={...launch(type),v:speed,h:.81,roll,y:23}
  const m={slot,speed:530,path:[]};release(m,f)
  const expected=new T.Vector3().copy(mount(launch(),slot))
  expected.x*=scaleX(f);expected.z*=scaleZ(f)
  expected.applyQuaternion(orientation(f)).add(f)
  assert.ok(expected.distanceTo(station(f,slot))<1e-6)
  assert.ok(expected.distanceTo(m)<1e-6)
  for(let j=0;j<21;j++){
   advance(f,{pitch,bank,gas:0,rudder:0,boost:speed>200,arcade:true,response:1.5,vertical:pitch*1.12},1/120)
   assert.ok(separation(m,1/120,f))
   const q=orientation(f).invert()
   const local=new T.Vector3(m.x-f.x,m.y-f.y,m.z-f.z).applyQuaternion(q)
   const axis=new T.Vector3(Math.sin(m.h)*Math.cos(m.pitch),Math.sin(m.pitch),-Math.cos(m.h)*Math.cos(m.pitch)).applyQuaternion(q)
   assert.ok(local.y+Math.abs(axis.y)*2.13<=-1.08+1e-6)
   assert.ok(!m.lit && !m.path.length)
  }
  assert.equal(separation(m,1/120,f),false)
  exhaust(m);assert.ok(m.lit&&m.path.length===1)
  n++
 }
 const b=battle(),f=launch(),dt=1/120
 for(let i=0;i<80;i++)stepBattle(b,f,{},dt)
 stepBattle(b,f,{missile:true},dt)
 assert.equal(f.spent,1)
 assert.equal(b.missiles.length,2)
 console.log(n,'rack transforms, separation and ignition passed')
})().catch(err=>{console.error(err);process.exitCode=1})
