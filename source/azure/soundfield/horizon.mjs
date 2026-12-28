// Distant visual sorties occupy fixed corridors above the islands. No target locks or scoring.
export function horizon(b,f,low,dot,plane){
 if(!b.bots.length)return
 const sector=Math.round(-f.z/1840)
 for(let i=sector-2;i<=sector+2;i++){
  const z=-1840*i-850,side=i%2?-1:1
  const t=((b.time+i*6.77+442)%17+17)%17
  const x=(t-8)*202*side,y=435+97*Math.sin(t*.51+i)
  const dz=z+122*Math.cos(t*.52)
  const d=Math.hypot(x-f.x,y-f.y,dz-f.z)
  if(d>3900||d<400||(x-f.x)*Math.sin(f.h)-(dz-f.z)*Math.cos(f.h)<-500)continue
  const fade=Math.min(1,(3900-d)/1150,t*.7,(17-t)*.8,(d-400)/520)
  const dzdt=-63*Math.sin(t*.52),h=Math.atan2(202*side,-dzdt)
  const pitch=Math.atan2(49*Math.cos(t*.51+i),202)
  const age=t-9.7
  for(let j=0;j<3;j++){
   const rear=j>0
   if(!rear&&age>0)continue
   const px=x-[0,322,430][j]*side,py=y+[0,51,105][j],pz=dz+[0,84,180][j]
   plane(px,py,pz,h,pitch,side*.45*Math.sin(t*.52),rear!==!!(i%2),fade)
   const steps=low?15:26
   for(let k=0;k<steps;k++){
    const u=k/steps,v=t-u*2.15
    dot(px-202*side*(t-v),py+97*(Math.sin(v*.51+i)-Math.sin(t*.51+i)),
      pz+122*(Math.cos(v*.52)-Math.cos(t*.52)),(low?36:22)+u*32,.89,.92,.96,fade*(low?.11:.17)*(1-u))
   }
   if(j===1&&age<0&&t>3&&t%1.6<.99){
    for(let k=0;k<9;k++){
     const u=(t*3.8-k*.021)%1
     dot(px+u*(x-px),py+u*(y-py)+Math.sin(t*32)*7,pz+u*(dz-pz),6,1,.69,.22,fade*(1-k*.09))
    }
   }
  }
  if(age>0&&age<5.1){
   const hitX=1.7*202*side,hitZ=z+122*Math.cos(9.7*.52),hitY=435+97*Math.sin(9.7*.51+i)
   const n=low?20:36
   for(let k=0;k<n;k++){
    const u=Math.max(0,age-k*3/n)
    if(u<=0||u>4.4)continue
    const r=29+54*k/n
    dot(hitX+side*298*(1-Math.exp(-u*.65))+16*u,hitY-24*u*u+9*Math.sin(u*6),hitZ+u*34,
     -r,k<2?1:.17,.18,.18,.72*(1-k/n)*fade)
   }
   if(age<.85)dot(hitX,hitY,hitZ,125+age*83,1,.63,.21,fade*(1-age/.85))
  }
 }
}
