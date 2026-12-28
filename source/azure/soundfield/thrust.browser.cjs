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
await p.waitForSelector('#loading',{state:'hidden',timeout:18000})
const key=k=>p.keyboard.press(k)
const assert=require('node:assert/strict')
const wait=fn=>p.waitForFunction(fn,null,{timeout:9000})
const info=()=>p.evaluate(()=>testFlight().audio)
await p.locator('#frontSound').click()
await wait(()=>testFlight().audio?.events?.gun)
console.log('burst',await info())
await wait(()=>testFlight().audio?.events?.launch)
console.log('launch',await info())
await wait(()=>document.querySelector('#reelStage').textContent.includes('目标击毁'))
await p.waitForTimeout(1450)
await key('m')
await wait(()=>testFlight().audio.active===0)
require('fs').writeFileSync(require('path').join(require('os').tmpdir(),'intro34.webm'),Buffer.from(await p.evaluate(()=>{rec.stop();return recorded}),'base64'))
console.log('muted',await info())
await key('Enter');await wait(()=>testFlight().running&&testFlight().audio.engine>0)
await p.keyboard.down('s');await p.waitForTimeout(1800)
const low=(await info()).engine
await p.keyboard.up('s');await p.keyboard.down('w');await p.waitForTimeout(2100)
const high=(await info()).engine
console.log('pitch',low,high);assert.ok(high>low+.1)
await key('p');await wait(()=>testFlight().audio.active===0)
assert.deepEqual(errors,[])
}finally{await b.close()}
})()
