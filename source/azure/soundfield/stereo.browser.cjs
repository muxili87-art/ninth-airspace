const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('fs')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
  const p=await browser.newPage()
  await p.addScriptTag({content:fs.readFileSync('field.mjs','utf8').replaceAll('export function','function').replace('export const','const')+';window.makeField=field'})
  const out=await p.evaluate(async data=>{
   const asset=await new OfflineAudioContext(2,44100,44100).decodeAudioData(Uint8Array.from(atob(data),c=>c.charCodeAt(0)).buffer)
   const results=[]
   for(const x of [-120,120,1000]){
    const ctx=new OfflineAudioContext(2,44100,44100),mix=window.makeField(ctx,ctx.destination,{boom:asset})
    mix.update({bots:[],time:1,acoustics:[{x,y:0,z:0,at:1,size:1}]},{x:0,y:0,z:0,h:0},null,1)
    const audio=await ctx.startRendering()
    results.push([0,1].map(i=>Math.sqrt(audio.getChannelData(i).reduce((a,v)=>a+v*v,0)/audio.length)))
   }
   return results
  },fs.readFileSync('audio/boom.mp3').toString('base64'))
  console.log('stereo RMS',out)
  const [l,r,far]=out
  assert.ok(l[0]>l[1]*4&&r[1]>r[0]*4&&r[1]>far[1]*2)
 }finally{await browser.close()}
})()
