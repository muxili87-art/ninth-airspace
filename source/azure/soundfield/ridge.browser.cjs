const {chromium}=require('playwright'),assert=require('node:assert/strict')
const {join,resolve}=require('node:path'),{pathToFileURL}=require('node:url')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--use-angle=metal','--enable-gpu']})
 try{
  const page=await browser.newPage({viewport:{width:1440,height:900}})
  const errors=[]
  page.on('console',m=>{if(m.type()==='error')console.error(m.text().slice(0,600))});page.on('pageerror',e=>console.error(e.message))
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(-350))})
  await page.addInitScript(()=>{
   const raf=requestAnimationFrame.bind(window)
   let queue=[],time=0
   window.requestAnimationFrame=fn=>queue.push(fn)
   window.stepFrames=count=>new Promise(done=>raf(()=>{
    for(let n=0;n<count;n++){
     const list=queue;queue=[];time+=1000/30
     for(const fn of list)fn(time)
    }
    raf(()=>done())
   }))
  })
  await page.goto(pathToFileURL(resolve(process.argv[2]||'../../../projects/azure/soundfield','index.html')).href+'#test')
  await page.waitForFunction(()=>window.testFlight!=null,null,{polling:100,timeout:20000})
  const snap=async(tag,n)=>{
   await page.evaluate(n=>stepFrames(n),n)
   console.log(tag,await page.evaluate(()=>{const {x,y,z,h,calls,triangles}=testFlight();return [x,y,z,h,calls,triangles].map(n=>Math.round(n*10)/10)}))
   await page.screenshot({path:join(require('os').tmpdir(),'ridge27'+process.argv[3]+tag+'.jpg'),quality:95})
  }
  const k=page.keyboard
  await page.mouse.move(723,436)
  await k.press('1');await k.press('Enter');await k.press('h')
  await snap('start',4)
  await k.down('a');await k.down('ArrowDown');await page.evaluate(()=>stepFrames(7))
  await k.up('ArrowDown');await page.evaluate(()=>stepFrames(31));await k.up('a')
  await snap('approach',46)
  await snap('shore',69)
  await snap('ridge',53)
  await page.locator('#sun').evaluate(e=>e.click());await snap('sun',1)
  await page.locator('#quality').evaluate(e=>e.click());await snap('low',1)
  assert.deepEqual(errors,[])
 }finally{await browser.close()}
})()
