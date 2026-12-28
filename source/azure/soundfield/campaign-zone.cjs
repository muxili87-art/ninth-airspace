const {chromium}=require('playwright')
;(async()=>{
const b=await chromium.launch({channel:'chrome',args:['--use-angle=metal','--enable-gpu']})
try{
const p=await b.newPage({viewport:{width:1280,height:720}})
const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
p.on('console',m=>{if(['error','warning'].includes(m.type()))console.log(m.text().slice(-500))})
await p.addInitScript(()=>{const raf=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>raf(t=>cb(t*6))})
await p.goto('file://'+require('path').resolve(process.argv[2]||'../../../projects/azure/soundfield')+'/index.html#test')
await p.waitForSelector('#loading',{state:'hidden',timeout:18000})
const key=k=>p.keyboard.press(k)
const shot=n=>p.screenshot({path:require('path').join(require('os').tmpdir(),'board23'+n+'.jpg'),quality:94})
const assert=require('node:assert/strict')
await p.mouse.move(640,345);await key('7')
await p.waitForFunction(()=>testFlight().battle.time>.1)
const result=await p.evaluate(()=>new Promise(resolve=>{
 const pressed=new Set()
 function frame(){
  const f=testFlight(),b=f.battle,z=b.zone,q=b.lead
  if(b.over){resolve([z.blue,z.red,z.swings,b.kills,b.deaths,b.promotion,z.held]);return}
  if(b.respawn)pressed.clear()
  else{
   const dx=q?Math.atan2(q.x-f.x,f.z-q.z)-(f.guide.h??f.h):0
   const dy=q?Math.atan2(q.y-f.y,Math.hypot(q.x-f.x,q.z-f.z))-f.guide.p:0
   const move=(name,value)=>{if(pressed.has(name)===value)return
    if(value)pressed.add(name);else pressed.delete(name)
    window.dispatchEvent(new KeyboardEvent(value?'keydown':'keyup',{code:name}))}
   move('KeyB',!z.present);move('KeyJ',b.lock===1&&!b.missile);move('KeyC',!!b.incoming)
   if(z.present&&q)document.querySelector('#world').dispatchEvent(new MouseEvent('mousemove',{bubbles:true,movementX:Math.round(Math.max(-90,Math.min(90,Math.atan2(Math.sin(dx),Math.cos(dx))*850))),movementY:Math.round(Math.max(-85,Math.min(85,-dy*850)))}))
  }
  requestAnimationFrame(frame)
 }
 requestAnimationFrame(frame)
}))
console.log(result,await p.locator('#hint').innerText());await shot('end')
assert.ok(result[5])
await key('Enter');await p.reload();await p.waitForSelector('#loading',{state:'hidden'})
console.log(await p.locator('#zoneRecord').innerText())
assert.ok((await p.locator('#zoneRecord').innerText()).includes(String(Math.floor(result[6]))))
assert.equal(await p.evaluate(()=>localStorage.getItem('ninth.strait.campaign.1')),null)
assert.deepEqual(errors,[])
}finally{await b.close()}
})()
