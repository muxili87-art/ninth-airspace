// Run from the source directory. Accept a folder containing an extracted playable build.
const {chromium}=require('playwright')
const {pathToFileURL}=require('node:url')
const {resolve}=require('node:path')
const assert=require('node:assert/strict')
const folder=process.argv[2]||'../../../projects/azure/soundfield'
const url=pathToFileURL(resolve(folder,'index.html')).href+'#test'
;(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:process.platform==='darwin'?['--use-angle=metal','--enable-gpu']:['--enable-gpu']})
 try{
  const modes=process.argv.slice(3)
  for(const scenario of modes.length?modes:['standard','cloud','stress']){
   const stress=scenario==='stress',errors=[]
   const page=await browser.newPage({viewport:{width:1440,height:900}})
   page.on('pageerror',e=>errors.push(e.message))
   page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
   await page.goto(url)
   await page.waitForSelector('#loading',{state:'hidden',timeout:20000})
   if(scenario==='cloud')await page.keyboard.press('v')
   if(stress){
    const session=await page.context().newCDPSession(page)
    await session.send('Emulation.setCPUThrottlingRate',{rate:4})
   }
   await page.mouse.move(720,390)
   await page.keyboard.press('Enter')
   await page.waitForFunction(()=>testFlight().battle.zone&&testFlight().battle.time>2.5)
   await page.keyboard.press('Tab')
   await page.keyboard.press('1')
   const result=await page.evaluate(stress=>new Promise(resolve=>{
    const frames=[],history=[],keys=new Set()
    let first,last,next=500
    const cv=document.querySelector('#world')
    function frame(t){
     if(!first)first=t
     const ms=t-first
     if(ms>2000)frames.push(t-last)
     last=t
     if(stress){
      for(const [code,on] of [['Digit4',ms>5700&&ms<7100||ms>10400&&ms<12100],['KeyH',ms%2100<680],['KeyC',ms>8000&&ms<8250],['KeyD',ms>3400&&ms<4300],['KeyA',ms>4000&&ms<5500],['ShiftLeft',ms>3000&&ms<6500],['KeyU',ms<3000||ms>12500&&ms<17200],['KeyI',ms<120],['Space',ms>7200&&ms<7400]]){
       if(keys.has(code)===on)continue
       if(on)keys.add(code);else keys.delete(code)
       window.dispatchEvent(new KeyboardEvent(on?'keydown':'keyup',{code}))
      }
     }
     if(ms>next){
      const f=testFlight(),row=[cv.width,cv.height,f.farWidth,f.cloudWidth,f.quality.toFixed(2)]
      if(history.at(-1)?.slice(1).join()!=row.join())history.push([next,...row])
      next+=500
     }
     if(ms<18000)return requestAnimationFrame(frame)
     frames.sort((a,b)=>a-b)
     const f=testFlight()
     resolve({fps:+(frames.length*1000/frames.reduce((a,b)=>a+b,0)).toFixed(1),
      p95:+frames[Math.ceil(frames.length*.95)-1].toFixed(1),long:frames.filter(v=>v>34).length,
      history,owner:f.battle.zone.owner,occupied:f.battle.zone.home+f.battle.zone.away,calls:f.battle.calls,breaks:f.battle.breaks,kills:f.battle.kills,seconds:f.battle.time,perf:document.querySelector('#perf')?.innerText})
    }
    requestAnimationFrame(frame)
   }),stress)
   console.log(scenario,JSON.stringify(result))
   assert.deepEqual(errors,[])
   assert.ok(result.occupied>0&&result.seconds>18&&result.history.length>0)
   if(stress){
    assert.match(result.perf,/P95/)
    await page.mouse.up()
    for(const expected of [.52,1,.84]){
     await page.locator('#quality').click()
     assert.equal(await page.evaluate(()=>testFlight().quality),expected)
    }
   }
   await page.close()
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
