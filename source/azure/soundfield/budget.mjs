// Auto levels cap pixel counts separately for scenery and geometry.
// FX and physics remain on the same time base when render resolution changes.
export const tiers=[.31,.42,.54,.68,.84,1]
export function layout(w,h,ratio,q){
 const area=Math.max(1,w*h)
 const cap=q<.34?535000:q<.48?830000:q<.6?1190000:q<.8?1480000:1920000
 const scale=Math.min(ratio,1.5,Math.sqrt(cap/area))
 const x=Math.max(2,Math.round(w*scale)),y=Math.max(2,Math.round(h*scale))
 const far=Math.min(1,Math.sqrt(1740000/(x*y))*q)
 return [x,y,Math.max(2,Math.round(x*far)),Math.max(2,Math.round(y*far))]
}
export function controller(){
 let index=4,slow=0,fast=0,settle=0,wait=0
 function clear(){slow=0;fast=0;settle=0;wait=0}
 function observe(seconds){
  const n=seconds.length
  const fps=n/seconds.reduce((a,b)=>a+b,0)
  const sorted=seconds.slice().sort((a,b)=>a-b)
  const missed=seconds.filter(t=>t>.027).length/n
  const p95=sorted[Math.ceil(.95*n)-1]*1000
  if(wait)wait--
  if(settle)settle--
  else{
   // Ignore isolated compile stalls. Repeated missed deadlines drive a step down.
   const pressure=missed>=.16||fps<49&&missed>=.08||sorted[Math.floor(n/2)]>.022
   slow=pressure?slow+1:0
   fast=fps>=57&&missed<.067?fast+1:0
   if(index>0&&(slow>=2||missed>.52)){
    index--;slow=fast=0;settle=1;wait=9
   }else if(index<tiers.length-1&&!wait&&fast>=6){
    index++;slow=fast=0;settle=1
   }
  }
  return {fps,p95,quality:tiers[index]}
 }
 return {observe,reset(){index=4;clear()},clear}
}
