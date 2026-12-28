// Build a periodic anisotropic wave spectrum with independent phases.
// Derivatives of the smooth height field avoid noise-grid interpolation seams.
export function spectrum(N=512){
 let seed=967;const rand=()=>((seed=1664525*seed+1013904223>>>0)/4294967296)
 const real=new Float32Array(N*N),imag=new Float32Array(N*N)
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){
  const x=i>N/2?i-N:i,y=j>N/2?j-N:j,k2=x*x+y*y
  if(!k2)continue
  const l=Math.sqrt(k2),p=rand()*2*Math.PI
  const power=Math.exp(-145/k2-.000047*k2)*(.16+((.31*x+.95*y)/l)**2)*Math.sqrt(-2*Math.log(Math.max(.0001,rand())))/Math.pow(l,1.9)
  real[j*N+i]=Math.cos(p)*power;imag[j*N+i]=Math.sin(p)*power
 }
 function fft(o,d){
  for(let i=1,j=0;i<N;i++){
   let bit=N>>1
   while(j&bit){j^=bit;bit>>=1}
   j^=bit
   if(i<j){
    let a=o+i*d,b=o+j*d,r=real[a],m=imag[a]
    real[a]=real[b];imag[a]=imag[b];real[b]=r;imag[b]=m
   }
  }
  for(let width=2;width<=N;width*=2){
   const angle=Math.PI*2/width,c=Math.cos(angle),s=Math.sin(angle)
   for(let i=0;i<N;i+=width){
    let u=1,v=0
    for(let j=0;j<width/2;j++){
     let a=o+(i+j)*d,b=a+width/2*d
     const r=real[b]*u-imag[b]*v,m=real[b]*v+imag[b]*u
     real[b]=real[a]-r;imag[b]=imag[a]-m;real[a]+=r;imag[a]+=m
     const tmp=u*c-v*s;v=u*s+v*c;u=tmp
    }
   }
  }
 }
 for(let j=0;j<N;j++)fft(j*N,1)
 for(let i=0;i<N;i++)fft(i,N)
 const buf=new Float32Array(N*N*4),rms=[0,0,0,0]
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){
  const k=j*N+i
  buf[k*4]=real[j*N+(i+1)%N]-real[j*N+(i+N-1)%N]
  buf[k*4+1]=real[(k+N)%real.length]-real[(k+real.length-N)%real.length]
  buf[k*4+2]=real[k];buf[k*4+3]=imag[k]
  for(let a=0;a<4;a++)rms[a]+=buf[4*k+a]**2
 }
 const gain=rms.map(x=>N/Math.sqrt(x))
 return Uint8Array.from(buf,(v,i)=>Math.round(127.5+Math.min(127,Math.max(-127,v*gain[i%4]*(i%4===1?50:38)))))
}
