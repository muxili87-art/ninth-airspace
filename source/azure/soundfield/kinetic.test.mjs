import assert from 'node:assert/strict'
import {breakup,debrisStep} from './debris.mjs'
import {emit,pressure} from './pressure.mjs'
import {battle} from './battle.mjs'
for(const wing of [-1,0,1])for(const roll of [-1.18,.6])for(const pitch of [-.36,.51]){
 const a={x:25,y:267,z:-810,roll,pitch,h:.78,v:153,kind:'jet',wing,rr:.45,pr:.15,yaw:.27,id:7}
 const b=battle(0)
 breakup(b,a)
 const mean=k=>b.pieces.reduce((sum,p)=>sum+p.mass*p[k],0)/8
 const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-8)
 near(mean('x'),a.x);near(mean('y'),a.y);near(mean('z'),a.z)
 near(mean('dx'),a.v*Math.sin(a.h)*Math.cos(pitch))
 near(mean('dy'),a.v*Math.sin(pitch))
 near(mean('dz'),-a.v*Math.cos(a.h)*Math.cos(pitch))
 for(let k=0;k<120;k++)debrisStep(b,1/120)
 assert.ok(b.pieces.every(p=>Number.isFinite(p.dx+p.dy+p.dz)&&p.source===7))
}
const b=battle(0),origin={x:0,y:100,z:0}
emit(b,origin,1)
b.time=.99;pressure(b,{...origin,x:343},.01);assert.equal(b.shockId,0)
b.time=1;pressure(b,{...origin,x:343},.01);assert.equal(b.shockId,1)
const far=b.shock
emit(b,origin,1);b.time+=.1;pressure(b,{...origin,x:30},.1)
assert.ok(b.shock>far&&b.shockId===2)
for(let n=0;n<100;n++)emit(b,origin,1)
assert.equal(b.wavesFX.length,24)
b.time+=6;pressure(b,{...origin,x:2700},6)
assert.equal(b.wavesFX.length,0);assert.equal(b.shock,0)
