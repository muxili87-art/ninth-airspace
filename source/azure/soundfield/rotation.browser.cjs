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
const shot=n=>p.screenshot({path:require('path').join(require('os').tmpdir(),'board24'+n+'.jpg'),quality:94})
const assert=require('node:assert/strict')
for(const id of [3,4]){
 await key('h');await key(String(id+1))
 await p.waitForTimeout(240);await shot('model'+id)
 await key('Enter');await p.waitForFunction(()=>testFlight().running&&testFlight().battle.time>.5)
 assert.equal(await p.evaluate(()=>testFlight().type),id)
 await p.keyboard.down('Shift');await p.waitForTimeout(670);await shot('fly'+id)
 await p.keyboard.up('Shift');await key('n');assert.equal(await p.evaluate(()=>testFlight().type),id)
 p.once('dialog',d=>d.accept());await p.locator('#map').click()
 assert.equal(await p.evaluate(()=>testFlight().type),0)
}
assert.equal(await p.evaluate(()=>localStorage.getItem('ninth.sector.rotation.1')),null)
assert.deepEqual(errors,[])
}finally{await b.close()}
})()
