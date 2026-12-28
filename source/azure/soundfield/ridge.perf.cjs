const {chromium}=require('playwright'),assert=require('node:assert/strict')
const {resolve}=require('node:path'),{pathToFileURL}=require('node:url')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--use-angle=metal','--enable-gpu']})
 try{
  for(const folder of process.argv.slice(2)){
   const page=await browser.newPage({viewport:{width:1440,height:900}})
   const errors=[]
   page.on('pageerror',e=>errors.push(e.message))
   page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(-350))})
   await page.goto(pathToFileURL(resolve(folder,'index.html')).href+'#test')
   await page.waitForSelector('#loading',{state:'hidden',timeout:25000})
   const session=await page.context().newCDPSession(page)
   await session.send('Emulation.setCPUThrottlingRate',{rate:4})
   await page.mouse.move(723,436)
   await page.keyboard.press('1');await page.keyboard.press('Enter')
   const out=await page.evaluate(()=>new Promise(resolve=>{
    let last,first,frames=[],i=0,at=2700,lowest=2000,peak=0
    const events=[[110,'KeyA',true],[110,'ArrowDown',true],[340,'ArrowDown',false],[1370,'KeyA',false]]
    function sample(t){
     first??=t
     const ms=t-first
     while(i<events.length&&events[i][0]<=ms){
      const [,code,down]=events[i++]
      window.dispatchEvent(new KeyboardEvent(down?'keydown':'keyup',{code}))
     }
     if(ms>=at){
      const f=testFlight()
      lowest=Math.min(lowest,f.y);peak=Math.max(peak,f.triangles)
      at+=500
     }
     if(ms>2000)frames.push(t-last)
     last=t
     if(ms<11500)return requestAnimationFrame(sample)
     frames.sort((a,b)=>a-b)
     const f=testFlight()
     resolve({fps:+(frames.length*1000/frames.reduce((a,b)=>a+b,0)).toFixed(1),p95:+frames[Math.ceil(frames.length*.95)-1].toFixed(1),over34:frames.filter(t=>t>34).length,lowest,peak,x:f.x,z:f.z,quality:f.quality})
    }
    requestAnimationFrame(sample)
   }))
   console.log(folder,out)
   assert.ok(out.x< -670&&out.lowest<100&&out.peak>0)
   assert.deepEqual(errors,[])
   await page.close()
  }
 }finally{await browser.close()}
})()
