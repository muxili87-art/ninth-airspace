const {chromium}=require('playwright')
;(async()=>{
const b=await chromium.launch({channel:'chrome',args:['--use-angle=metal','--enable-gpu']})
try{
const p=await b.newPage({viewport:{width:1280,height:720}})
const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
p.on('console',m=>{if(['error','warning'].includes(m.type()))console.log(m.text().slice(-500))})
await p.addInitScript(()=>{
 const original=requestAnimationFrame.bind(window)
 let queue=[],t=0
 window.requestAnimationFrame=cb=>queue.push(cb)
 window.next=()=>new Promise(done=>original(()=>{
  const list=queue;queue=[];t+=1000/30
  for(const cb of list)cb(t)
  original(()=>done())
 }))
})
await p.goto('file://'+require('path').resolve(process.argv[2]||'../../../projects/azure/soundfield')+'/index.html#test')
await p.waitForFunction(()=>window.testFlight!==undefined,null,{polling:100})
const key=k=>p.keyboard.press(k)
const shot=n=>p.screenshot({path:require('path').join(require('os').tmpdir(),'board26'+n+'.jpg'),quality:94})
const assert=require('node:assert/strict')
const step=n=>p.evaluate(async n=>{for(let j=0;j<n;j++)await next()},n)
await step(2)
await p.mouse.move(640,360)
await key('Enter')
await step(9)
await p.mouse.down()
const dump=async n=>{
 const state=await p.evaluate(()=>{const {battle:b}=testFlight();return [b.time,b.shots,b.hits,b.rounds.length,b.endless?.order?.name,b.mark?.id]})
 console.log(n,state)
 const c=await p.context().newCDPSession(p)
 const {data}=await c.send('Page.captureScreenshot',{format:'jpeg',quality:95})
 require('fs').writeFileSync(require('path').join(require('os').tmpdir(),process.argv[3]+n+'.jpg'),Buffer.from(data,'base64'))
 await c.detach()
}
await step(13);await dump('fire')
await step(1);await dump('burst')
await step(12);await dump('hot')
assert.ok(await p.evaluate(()=>testFlight().battle.shots>6))
await p.mouse.up()
if(process.argv[3]!=='old'){
 await p.keyboard.down('b')
 await p.evaluate(async()=>{while(testFlight().battle.time<12.5)await next()})
 await p.keyboard.up('b')
 await key('3');await step(3)
 await dump('task')
 assert.ok(await p.evaluate(()=>{const b=testFlight().battle;return b.mark&&b.mark.id===b.endless.order.id}))
}
assert.deepEqual(errors,[])
}finally{await b.close()}
})()
