const {chromium}=require('playwright')
;(async()=>{
const b=await chromium.launch({channel:'chrome',args:['--use-angle=metal','--enable-gpu']})
try{
const p=await b.newPage({viewport:{width:1280,height:720}})
const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
p.on('console',m=>{if(['error','warning'].includes(m.type()))console.log(m.text().slice(-500))})
await p.addInitScript(()=>{const raf=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>raf(t=>cb(t*5))})
await p.goto('file://'+require('path').resolve(process.argv[2]||'../../../projects/azure/soundfield')+'/index.html#test')
await p.waitForSelector('#loading',{state:'hidden',timeout:18000})
const key=k=>p.keyboard.press(k)
const shot=n=>p.screenshot({path:require('path').join(require('os').tmpdir(),'board25'+n+'.jpg'),quality:94})
const assert=require('node:assert/strict')
await p.mouse.move(640,350);await key('7');await p.keyboard.down('b')
const until=t=>p.waitForFunction(t=>testFlight().battle.time>=t||testFlight().battle.over,t,{timeout:45000})
await until(16)
const state=()=>p.evaluate(()=>{const f=testFlight(),b=f.battle,z=b.zone;return [z.present,f.guide.orbiting,Math.round(Math.hypot(f.x-z.x,f.z-z.z)),f.hp,b.deaths,b.time,z.rotations]})
console.log(await state());await shot('orbit')
assert.deepEqual((await state()).slice(0,2),[true,true])
await p.keyboard.down('a');await p.waitForTimeout(140);await p.keyboard.up('a')
assert.equal((await state())[1],false)
await p.keyboard.up('b');await p.waitForTimeout(120);await p.keyboard.down('b')
await until(22);console.log(await state());assert.ok((await state())[1])
for(let sec=30;sec<=40;sec+=10){
 await until(sec);console.log(await state())
 if(await p.evaluate(()=>testFlight().battle.over))break
}
assert.ok(await p.evaluate(()=>testFlight().battle.zone.patrol));assert.deepEqual(errors,[])
}finally{await b.close()}
})()
