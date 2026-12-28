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
await p.waitForTimeout(18000)
const state=await info()
console.log(JSON.stringify(state))
await key('p')
require('fs').writeFileSync(require('path').join(require('os').tmpdir(),'airspace34.webm'),Buffer.from(await p.evaluate(()=>{rec.stop();return recorded}),'base64'))
assert.ok(state.field.counts.air&&state.field.counts.fire)
assert.ok(state.field.peak<=14)
assert.equal((await info()).active,0)
assert.deepEqual(errors,[])
}finally{await b.close()}
})()
