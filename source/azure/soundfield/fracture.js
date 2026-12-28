import * as T from 'three'

// Clip faces at both wing roots at load time. Interpolate color and normal across the new edges.
function clip(polygon,cut,sign,axis){
 const result=[]
 for(let j=0;j<polygon.length;j++){
  const a=polygon[j],b=polygon[(j+1)%polygon.length]
  const da=sign*(a[axis]-cut),db=sign*(b[axis]-cut)
  if(da>=0)result.push(a)
  if(da*db<0){
   const ratio=da/(da-db)
   result.push(a.map((x,i)=>x+(b[i]-x)*ratio))
  }
 }
 return result
}
export function split(geometry,heavy,axis=0){
 const keys=['position','normal','color'],cut=axis===2?(heavy?7:3.6):heavy?6:2.5
 const attrs=keys.map(k=>geometry.getAttribute(k)),index=geometry.index
 const sets=[[],[],[]]
 function read(n){
  const i=index?index.getX(n):n
  return attrs.flatMap(a=>[a.getX(i),a.getY(i),a.getZ(i)])
 }
 function fan(idx,poly){
  for(let j=2;j<poly.length;j++)sets[idx].push(poly[0],poly[j-1],poly[j])
 }
 for(let n=0;n<(index?index.count:attrs[0].count);n+=3){
  const tri=[read(n),read(n+1),read(n+2)]
  if(tri.some(p=>p[axis]<-cut))fan(0,clip(tri,-cut,-1,axis))
  if(tri.some(p=>p[axis]>cut))fan(2,clip(tri,cut,1,axis))
  fan(1,clip(clip(tri,-cut,1,axis),cut,-1,axis))
 }
 return sets.map(points=>{
  const g=new T.BufferGeometry()
  keys.forEach((k,i)=>{
   const data=new Float32Array(3*points.length)
   for(let n=0;n<points.length;n++)for(let j=0;j<3;j++)data[n*3+j]=points[n][i*3+j]
   g.setAttribute(k,new T.BufferAttribute(data,3))
  })
  g.normalizeNormals()
  return g
 })
}
