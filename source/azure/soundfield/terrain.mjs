// Elliptical high islands. Same field for mesh, line of sight and flight clearance.
export const islands=[[-690,-1090,426,570,225],[666,-1570,420,710,304],[1020,-2900,620,450,178],[-950,-4200,590,740,320],[1120,-5700,730,790,216],[-1250,-7540,870,570,310],[850,-9350,560,890,222],[-990,-10900,540,740,236],[-1460,-2260,520,650,320],[920,300,620,450,204],[-540,790,760,420,154],[1640,-840,490,390,120]]
export const cells=80
const stride=cells+1
function hash(i,j){
 let h=Math.imul(i,0x1f123bb5)^Math.imul(j,0x5f356495)
 h=Math.imul(h^(h>>>16),0x45d9f3b)
 return ((h^(h>>>16))>>>0)/2147483648-1
}
export function noise(x,y){
 const i=Math.floor(x),j=Math.floor(y),a=x-i,b=y-j
 const t=a*a*(3-2*a),u=b*b*(3-2*b)
 return ((1-t)*hash(i,j)+t*hash(i+1,j))*(1-u)+((1-t)*hash(i,j+1)+t*hash(i+1,j+1))*u
}
function relief(u,v,h,id){
 const r=u*u+v*v
 if(r>=1)return -8
 const x=u+id*17,y=v-id*29
 const warp=noise(x*3.2,y*3.2)
 const edge=1-r+.15*warp+.077*noise(x*8,y*8)+.035*noise(x*17,y*17)
 if(edge<=0)return -8
 const ridge=.76+.115*Math.sin(8*u+5*v+id)+.09*Math.cos(15*v-3*u+warp)+.032*Math.sin(25*u+21*v)
 const folds=.56-Math.abs(noise(5*x+warp,6*y))-.5*Math.abs(noise(13*x,12*y))-.24*Math.abs(noise(24*x,31*y))
 const height=h*Math.pow(Math.min(1.03,edge),1.62)*(ridge+.25*folds)
 return Math.min(h*1.035,Math.max(-8,height-8-10*Math.max(0,r-.78)))
}
export const fields=islands.map(([x,z,w,d,h],id)=>{
 const values=new Float32Array(stride*stride)
 for(let j=0;j<=cells;j++)for(let i=0;i<=cells;i++)values[i+j*stride]=relief(i*2/cells-1,j*2/cells-1,h,id)
 return {x,z,w,d,values}
})
// Interpolate the same diagonal as the rendered triangles.
export function ground(x,z){
 let max=0
 for(let k=0;k<fields.length;k++){
  const f=fields[k],dx=x-f.x,dz=z-f.z
  if(Math.abs(dx)>=f.w||Math.abs(dz)>=f.d)continue
  const u=(dx/f.w+1)*cells*.5,v=(dz/f.d+1)*cells*.5
  const i=Math.min(cells-1,Math.floor(u)),j=Math.min(cells-1,Math.floor(v))
  const a=u-i,b=v-j,n=i+j*stride,q=f.values
  const y=q[n]*(1-Math.max(a,b))+q[n+stride+1]*Math.min(a,b)+(a>b?q[n+1]*(a-b):q[n+stride]*(b-a))
  max=Math.max(max,y)
 }
 return max
}
export function clear(a,b){
 const steps=Math.ceil(Math.hypot(a.x-b.x,a.z-b.z)/35)
 for(let n=1;n<steps;n++){
  const k=n/steps
  if(ground(a.x+(b.x-a.x)*k,a.z+(b.z-a.z)*k)>a.y+(b.y-a.y)*k)return false
 }
 return true
}
