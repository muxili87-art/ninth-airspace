const assert=require('node:assert/strict')
const js=require('esbuild').buildSync({entryPoints:['reel.js'],nodePaths:(process.env.NODE_PATH||'').split(require('path').delimiter),format:'cjs',bundle:true,write:false})
const mod={}
new Function('module','require',js.outputFiles[0].text)(mod,require)
const {advanceReel,reel}=mod.exports
for(let i=0;i<3;i++){
 const {b,f}=reel(i),stages=new Set()
 let done=false
 for(let n=0;n<2000&&!done;n++){
  done=advanceReel(b,f,1/120)
  stages.add(b.reel.stage)
 }
 console.log(i,b.kills,b.time,stages.size)
 assert.ok(done&&b.kills===1&&stages.size===6)
}
