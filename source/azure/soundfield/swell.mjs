// Mirror the two largest ocean bands at the aircraft, without a GPU readback.
export function crest(texture,x,y,t){
 const {width:n,data}=texture.image
 const fract=v=>v-Math.floor(v)
 function lookup(u,v){
  const px=fract(u)*n-.5,py=fract(v)*n-.5,i=Math.floor(px),j=Math.floor(py)
  const sample=(a,b)=>data[4*(((b+n)%n)*n+(a+n)%n)+2]/255-.5
  const lerp=(a,b,k)=>a+(b-a)*k
  return lerp(lerp(sample(i,j),sample(i+1,j),fract(px)),lerp(sample(i,j+1),sample(i+1,j+1),fract(px)),fract(py))
 }
 function band(u,v){
  const a=2.35*(u-.57735*v),b=2.35*1.1547*v,i=Math.floor(a),j=Math.floor(b),r=fract(a),s=fract(b),side=+(r+s>=1)
  function read(ix,iy){
   let h=Math.imul(i+ix,1597334677)^Math.imul(j+iy,3812015801)
   h=Math.imul(h^(h>>>16),2246822519);h^=h>>>13
   return lookup(u+(h&65535)/65536,v+(h>>>16)/65536)
  }
  const smooth=a=>a*a*(3-2*Math.abs(a))
  const f=smooth(1-r-s),g=smooth(r-side),k=smooth(s-side)
  return (f*read(side,side)+g*read(1,0)+k*read(0,1))/Math.hypot(f,g,k)
 }
 const region=band(x*.000134+t*.009*.019,y*.000134-t*.019*.019)
 const power=Math.min(1,Math.max(0,(region+.3)/.58))
 const energy=.72+.64*power*power*(3-2*power)
 const wave=band((.932*x+.362*y)*.00052+t*.009*.24+region*.065,(-.362*x+.932*y)*.00079-t*.019*.24-region*.047)
 return wave*6.2*energy
}
