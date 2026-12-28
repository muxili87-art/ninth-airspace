const {chromium}=require('playwright')
;(async()=>{
const b=await chromium.launch({channel:'chrome',args:['--use-angle=metal','--enable-gpu']})
try{
const p=await b.newPage({viewport:{width:1440,height:900}})
const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
p.on('console',m=>{if(['error','warning'].includes(m.type()))console.log(m.text().slice(-500))})
await p.goto('file://'+require('path').resolve(process.argv[2]||'../../../projects/azure/soundfield')+'/index.html#test')
await p.waitForSelector('#loading',{state:'hidden',timeout:18000})
const key=k=>p.keyboard.press(k)
const stress=process.argv[3]==='stress'
const shot=n=>stress?null:p.screenshot({path:require('path').join(require('os').tmpdir(),'board28'+n+'.jpg'),quality:94})
const assert=require('node:assert/strict')
// Isolated Chrome profile, testing the menu after the unlock threshold.
const swatch=p.locator('[data-paint="4"]')
assert.equal(await swatch.count(),0)
await p.evaluate(()=>localStorage.setItem('ninth.squadron.roster.4',JSON.stringify({zone:{raids:3}})))
await p.reload();await p.waitForSelector('#loading',{state:'hidden'});await p.locator('#campaigns').click()
await swatch.click()
assert.equal(await swatch.getAttribute('aria-pressed'),'true')
await p.reload();await p.waitForSelector('#loading',{state:'hidden'});await p.locator('#campaigns').click()
assert.equal(await swatch.getAttribute('aria-pressed'),'true')
await shot('paint')
await key('7')
await p.waitForFunction(()=>testFlight().battle.time>1)
await shot('flight')
for(const w of [1440,1280,1024]){
 await p.setViewportSize({width:w,height:780})
 assert.ok(await p.evaluate(()=>{const q=document.querySelector('footer');return q.scrollWidth<=q.clientWidth}))
}
assert.deepEqual(errors,[])
}finally{await b.close()}
})()
