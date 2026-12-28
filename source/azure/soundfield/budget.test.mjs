import assert from 'node:assert/strict'
import {controller,layout,tiers} from './budget.mjs'
const auto=controller()
const smooth=Array(30).fill(1/60),slow=Array(30).fill(1/30)
const spike=[.18,...smooth.slice(1)]
assert.equal(auto.observe(spike).quality,.84)
assert.equal(auto.observe(smooth).quality,.84)
const mixed=[...slow.slice(0,6),...smooth.slice(6)]
assert.equal(auto.observe(mixed).quality,.84)
assert.equal(auto.observe(mixed).quality,.68)
assert.equal(auto.observe(slow).quality,.68)
assert.equal(auto.observe(slow).quality,.54)
for(let j=0;j<12;j++)auto.observe(slow)
assert.equal(auto.observe(slow).quality,.31)
assert.equal(auto.observe(smooth).quality,.31)
for(let j=0;j<45;j++)auto.observe(smooth)
assert.equal(auto.observe(smooth).quality,1)
auto.reset()
assert.equal(auto.observe(smooth).quality,.84)
for(const [w,h,d] of [[1440,792,1],[1920,970,1],[1280,630,2],[3840,2160,1],[860,820,1]]){
 let last=0
 for(const tier of tiers){
  const [x,y,a,b]=layout(w,h,d,tier)
  assert.ok(a<=x&&b<=y&&a>=last)
  assert.ok(x*y<1922000&&a*b<1742000)
  assert.ok(Math.abs(a/b-w/h)<.012)
  last=a
 }
}
assert.deepEqual(layout(1440,792,1,1),[1440,792,1440,792])
console.log('Resolution caps, isolated stalls, hysteresis, recovery and cooldown passed')
