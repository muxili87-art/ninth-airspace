const {chromium}=require('playwright')
;(async()=>{
const b=await chromium.launch({channel:'chrome',args:['--use-angle=metal','--enable-gpu']})
try{
const p=await b.newPage({viewport:{width:1280,height:720}})
const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
p.on('console',m=>{if(['error','warning'].includes(m.type()))console.log(m.text().slice(-500))})
await p.goto('file://'+require('path').resolve(process.argv[2]||'../../../projects/azure/soundfield')+'/index.html#test')
await p.waitForSelector('#loading',{state:'hidden',timeout:18000})
const key=k=>p.keyboard.press(k)
const stress=process.argv[3]==='stress'
const shot=n=>stress?null:p.screenshot({path:require('path').join(require('os').tmpdir(),'board26'+n+'.jpg'),quality:94})
const assert=require('node:assert/strict')
if(stress){
 const session=await p.context().newCDPSession(p)
 await session.send('Emulation.setCPUThrottlingRate',{rate:4})
 await p.evaluate(()=>{
  window.samples=[]
  let last
  function collect(t){
   if(last)samples.push(t-last)
   last=t
   requestAnimationFrame(collect)
  }
  requestAnimationFrame(collect)
 })
}
await p.mouse.move(640,350)
await key('1');await key('Enter')
await p.waitForFunction(()=>testFlight().running,{},{timeout:4000})
await p.keyboard.down('s')
await p.waitForFunction(()=>testFlight().battle.lock===1,null,{timeout:4000})
await shot('track')
if(stress)await p.evaluate(()=>{samples.length=0})
await p.mouse.down()
await p.waitForFunction(()=>testFlight().battle.kills>0,null,{timeout:4500})
await p.mouse.up()
await p.waitForTimeout(150);await shot('flash')
await p.keyboard.down('y')
const see=()=>p.evaluate(()=>{const f=testFlight(),b=f.battle;return [b.time,b.kills,b.pieces.length,b.seaHits,b.effects.map(e=>e.kind),f.calls]})
console.log(await see())
await p.waitForTimeout(400);await shot('split')
assert.ok(await p.evaluate(()=>testFlight().watching))
await p.waitForTimeout(520);await shot('trail')
await p.waitForFunction(()=>testFlight().battle.seaHits>0,null,{timeout:14000})
console.log(await see())
await p.waitForTimeout(520);await shot('ocean');await p.keyboard.up('y');await p.waitForFunction(()=>!testFlight().watching)
if(stress)console.log(await p.evaluate(()=>{
 const times=samples.slice().sort((a,b)=>a-b)
 const f=testFlight()
 return {fps:times.length*1000/times.reduce((a,b)=>a+b,0),p95:times[Math.ceil(times.length*.95)-1],over34:times.filter(t=>t>34).length,quality:f.quality,shock:f.battle.shockId}
}))
assert.deepEqual(errors,[])
}finally{await b.close()}
})()
