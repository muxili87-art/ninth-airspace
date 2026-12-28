const {chromium}=require('playwright')
;(async()=>{
const b=await chromium.launch({channel:'chrome',args:['--use-angle=metal','--enable-gpu']})
try{
const p=await b.newPage({viewport:{width:1440,height:900}})
const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
p.on('console',m=>{if(['error','warning'].includes(m.type()))console.log(m.text().slice(-500))})
await p.addInitScript(()=>{
 const connect=AudioNode.prototype.connect
 AudioNode.prototype.connect=function(dest,...args){
  if(dest instanceof AudioDestinationNode&&!window.rec){
   const sink=this.context.createMediaStreamDestination()
   connect.call(this,sink)
   const rec=window.rec=new MediaRecorder(sink.stream)
   const clips=[]
   rec.ondataavailable=e=>clips.push(e.data)
   window.recorded=new Promise(resolve=>rec.onstop=async()=>{
    const reader=new FileReader()
    reader.onload=()=>resolve(reader.result.split(',')[1])
    reader.readAsDataURL(new Blob(clips))
   })
   rec.start()
  }
  return connect.call(this,dest,...args)
 }
})
await p.goto('file://'+require('path').resolve(process.argv[2]||'../../../projects/azure/soundfield')+'/index.html#test')
await p.waitForSelector('#loading',{state:'hidden',timeout:45000})
const key=k=>p.keyboard.press(k)
const assert=require('node:assert/strict')
const wait=fn=>p.waitForFunction(fn,null,{timeout:30000})
const info=()=>p.evaluate(()=>testFlight().audio)
await key('Enter');await wait(()=>testFlight().running)
await key('2');await p.keyboard.down('a')
await wait(()=>testFlight().h<-.42)
await p.keyboard.up('a')
await p.screenshot({path:require('path').join(require('os').tmpdir(),'preview34.jpg'),quality:95})
console.log(await info())
await wait(()=>testFlight().battle.zone.site.lock===1)
await p.mouse.click(705,410,{button:'right'})
await wait(()=>testFlight().battle.zone.site.hp===0)
await p.waitForTimeout(2000)
await p.mouse.down();await p.waitForTimeout(830);await p.mouse.up()
await p.waitForTimeout(550);await p.mouse.click(720,410);await p.waitForTimeout(520)
const state=await info();console.log(state)
await key('p')
require('fs').writeFileSync(require('path').join(require('os').tmpdir(),'game34.webm'),Buffer.from(await p.evaluate(()=>{rec.stop();return recorded}),'base64'))
assert.equal(state.decoded,18);assert.ok(state.events.launch&&state.events.gun&&state.events.checkin)
assert.equal(state.gun,false);assert.equal((await info()).active,0)
assert.deepEqual(errors,[])
}finally{await b.close()}
})()
