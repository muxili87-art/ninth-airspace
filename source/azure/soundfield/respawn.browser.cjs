const {chromium}=require('playwright')
;(async()=>{
const b=await chromium.launch({channel:'chrome',args:['--use-angle=metal','--enable-gpu']})
try{
const p=await b.newPage({viewport:{width:1280,height:720}})
const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
p.on('console',m=>{if(['error','warning'].includes(m.type()))console.log(m.text().slice(-500))})
// Test-only build in memory. A guaranteed hit after spawn protection expires.
const source=require('fs').readFileSync('main.js','utf8').replace('stepBattle(b,f,ctrl,step,density,oceanHeight)',`
 if(b.zone&&b.time>4&&!b.deaths)b.missiles.push({x:f.x,y:f.y,z:f.z,h:0,pitch:0,v:1,life:3,target:f,shooter:77,damage:200})
 stepBattle(b,f,ctrl,step,density,oceanHeight)`)
const js=require('esbuild').buildSync({stdin:{contents:source,resolveDir:process.cwd()},nodePaths:(process.env.NODE_PATH||'').split(':'),bundle:true,minify:true,write:false,loader:{'.glsl':'text'}})
await p.route('**/flight.js',route=>route.fulfill({body:js.outputFiles[0].text,contentType:'text/javascript'}))
await p.addInitScript(()=>{const raf=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>raf(t=>cb(t*1))})
await p.goto('file://'+require('path').resolve(process.argv[2]||'../../../projects/azure/soundfield')+'/index.html#test')
await p.waitForSelector('#loading',{state:'hidden',timeout:18000})
const key=k=>p.keyboard.press(k)
const shot=n=>p.screenshot({path:require('path').join(require('os').tmpdir(),'board24'+n+'.jpg'),quality:94})
const assert=require('node:assert/strict')
await p.evaluate(()=>localStorage.setItem('ninth.sector.rotation.1',JSON.stringify({index:0,high:0,low:1})))
await key('7')
await p.keyboard.down('s');await p.keyboard.down('b')
await p.waitForFunction(()=>{
 const b=testFlight().battle
 if(!b.zone)return false
 return b.respawn>0||b.over
},null,{timeout:90000})
const result=await p.evaluate(()=>testFlight().battle)
console.log(result.time,result.deaths,result.nextJet)
assert.equal(result.nextJet,3)
await p.waitForTimeout(430);await shot('loss')
await p.waitForFunction(()=>testFlight().type===3)
assert.deepEqual(await p.evaluate(()=>testFlight().battle.zone.rotations),[3])
await shot('rejoin')
assert.deepEqual(errors,[])
}finally{await b.close()}
})()
