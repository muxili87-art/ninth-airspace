// Approximate sound arrival at the moving listener. Retain wavefronts after the fire fades.
// Fixed-step events survive short tracer lifetimes between visual frames.
export function soundEvent(b,e){
 const list=b.acoustics??=[]
 if(list.length>=32)list.shift()
 list.push({...e,at:b.time})
}
export function emit(b,a,size){
 if(b.wavesFX.length>=24)b.wavesFX.shift()
 b.wavesFX.push({x:a.x,y:a.y,z:a.z,size,start:b.time})
}
export function pressure(b,f,dt){
 b.shock=Math.max(0,b.shock-2.85*dt)
 let n=0
 for(const q of b.wavesFX){
  const radius=(b.time-q.start)*343
  const d=Math.hypot(f.x-q.x,f.y-q.y,f.z-q.z)
  if(d<=radius){
   const amp=Math.min(1,q.size/(1+(d/285)**2))
   b.shock=Math.max(b.shock,amp)
   b.shockId++;soundEvent(b,q)
  }else if(radius<1800)b.wavesFX[n++]=q
 }
 b.wavesFX.length=n
}
