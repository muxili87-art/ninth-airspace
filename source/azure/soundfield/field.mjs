// World coordinates in metres. The listener is on the jet; orientation follows the image.
const clamp=(x,a,b)=>Math.max(a,Math.min(x,b))
export function bearing(a,f,m){
 const x=a.x-f.x,y=a.y-f.y,z=a.z-f.z,d=Math.hypot(x,y,z),s=Math.max(1,d)
 const side=m?(x*m[0]+y*m[1]+z*m[2]):x*Math.cos(f.h)+z*Math.sin(f.h)
 const rear=m?(x*m[8]+y*m[9]+z*m[10]):z*Math.cos(f.h)-x*Math.sin(f.h)
 return {d,pan:clamp(1.28*side/s,-.98,.98),hz:(1200+13500/(1+(d/410)**2))*(1-.53*Math.max(0,rear/s))}
}
export function passPoint(t,f){
 const a=t.from,x=t.to.x-a.x,y=t.to.y-a.y,z=t.to.z-a.z
 const u=clamp(((f.x-a.x)*x+(f.y-a.y)*y+(f.z-a.z)*z)/(x*x+y*y+z*z||1),0,1)
 return {x:a.x+u*x,y:a.y+u*y,z:a.z+u*z,u}
}
export const attenuation=(d,r)=>1/Math.sqrt(1+(d/r)**2)
export function field(ctx,master,bank){
 const mix=ctx.createGain(),voices=new Set(),jets=new Map(),counts={}
 mix.connect(master)
 let last=-1,nextZip=0,nextBoom=0,nextGun=0,peak=0,observer,basis
 const delayed=[]
 function stop(){
  for(const v of voices)v.fade()
  jets.clear();delayed.length=0;last=-1;nextZip=nextBoom=nextGun=0
 }
 function play(key,clip,pos,gain,rate=1,len=0,loop=false){
  if(!bank[clip])return
  if(voices.size>=14){
   if(key==='fire'||key==='air')return
   const v=[...voices].find(v=>v.key==='fire'||v.key==='debris')
   if(!v)return
   v.fade()
  }
  const s=ctx.createBufferSource(),g=ctx.createGain(),p=ctx.createStereoPanner(),filter=ctx.createBiquadFilter()
  const now=ctx.currentTime
  s.buffer=bank[clip];s.loop=loop;s.playbackRate.value=rate
  filter.Q.value=-.5
  s.connect(filter);filter.connect(g);g.connect(p);p.connect(mix)
  p.pan.value=pos.pan;filter.frequency.value=pos.hz
  g.gain.value=gain
  if(len){
   g.gain.setValueAtTime(gain,now+len*.72)
   g.gain.exponentialRampToValueAtTime(.0001,now+len)
  }
  const v={key,s,p,g,filter,fade(){
   if(!voices.delete(v))return
   const t=ctx.currentTime
   g.gain.cancelScheduledValues(t);g.gain.setTargetAtTime(0,t,.024);s.stop(t+.14)
  }}
  s.onended=()=>voices.delete(v)
  s.start(now,loop?Math.random()*4:0)
  if(len)s.stop(now+len)
  voices.add(v);counts[key]=(counts[key]||0)+1;peak=Math.max(peak,voices.size)
  return v
 }
 function track(v,pos,gain,rate){
  const now=ctx.currentTime
  v.p.pan.setTargetAtTime(pos.pan,now,.022)
  v.filter.frequency.setTargetAtTime(pos.hz,now,.065)
  if(gain!=null)v.g.gain.setTargetAtTime(gain,now,.055)
  if(rate)v.s.playbackRate.setTargetAtTime(rate,now,.07)
 }
 function aircraft(b){
  const near=[]
  for(const a of b.bots){
   if(!a.hp||a.kind==='core')continue
   const pos=bearing(a,observer,basis)
   if(pos.d<1250)near.push({a,pos})
  }
  near.sort((l,r)=>l.pos.d*(jets.has(l.a)?.85:1)-r.pos.d*(jets.has(r.a)?.85:1))
  near.length=Math.min(4,near.length)
  for(const [a,v] of jets)if(!near.some(q=>q.a===a)){v.fade();v.pass?.fade();jets.delete(a)}
  for(const {a,pos} of near){
   let v=jets.get(a)
   if(!v){
    v=play('air','engine',pos,0,1,0,true)
    if(!v)continue
    v.d=pos.d;v.t=b.time;v.ready=0;jets.set(a,v)
   }
   const d=pos.d,closure=(v.d-d)/Math.max(.001,b.time-v.t)
   v.d=d;v.t=b.time
   const speed=clamp(closure,-240,240)
   const rate=clamp(.96+(a.v-120)*.001+speed*.00195,.58,1.56)
   const gain=1.52*attenuation(d,135)*clamp((1250-d)/500,0,1)*(.79+Math.abs(speed)/340)
   track(v,pos,gain,rate)
   if(d<225&&speed>65&&v.ready<b.time){
    v.ready=b.time+4
    v.pass=play('pass','pass',pos,.01,1.2)
   }
   if(v.pass&&voices.has(v.pass))track(v.pass,pos,2.18*attenuation(d,115),rate)
  }
 }
 function update(b,f,m,duck){
  if(b.reel||b.respawn){if(last>=0)stop();return}
  observer=f;basis=m
  mix.gain.setTargetAtTime(duck,ctx.currentTime,.05)
  if(last<0)last=b.time-.001
  aircraft(b)
  for(const e of b.acoustics||[]){
   if(e.at<=last)continue
   if(e.from){
    if(delayed.length<24)delayed.push(e)
    const q=passPoint(e,f),gap=bearing(q,f,m).d
    if(gap>46||q.u<.03||b.time<nextZip)continue
    nextZip=b.time+.145
    const pos=bearing(gap<2?e.from:q,f,m)
    pos.hz=15500
    const v=play('zip','zip',pos,2.35*attenuation(gap,24),.89+Math.random()*.26)
    if(v){
     const end=bearing(e.to,f,m).pan
     // A brief falling resonance distinguishes the pass from the distant gun report.
     v.filter.type='bandpass';v.filter.Q.value=1.4
     v.filter.frequency.setValueAtTime(7100,ctx.currentTime)
     v.filter.frequency.exponentialRampToValueAtTime(1250,ctx.currentTime+.115)
     v.p.pan.setValueAtTime(pos.pan,ctx.currentTime)
     v.p.pan.linearRampToValueAtTime(q.u<.98?end:pos.pan*.45,ctx.currentTime+.095)
    }
   }else if(b.time>=nextBoom){
    const pos=bearing(e,f,m),level=Math.min(2.3,2.12*e.size*attenuation(pos.d,370))
    nextBoom=b.time+.095
    const v=play('boom','boom',pos,level,.86+Math.random()*.16)
    if(v)v.anchor=e
    play('debris','launch',pos,level*1.45,.67,1.25)
   }
  }
  for(let i=delayed.length-1;i>=0;i--){
   const shot=delayed[i],pos=bearing(shot.from,f,m),radius=(b.time-shot.at)*343
   if(radius<pos.d&&radius<1750)continue
   delayed.splice(i,1)
   if(pos.d>1750||b.time<nextGun)continue
   nextGun=b.time+.075
   play('fire','gun',pos,1.48*attenuation(pos.d,330),.82+Math.random()*.33,.22+Math.random()*.18)
  }
  for(const v of voices)if(v.anchor)track(v,bearing(v.anchor,f,m))
  last=b.time
 }
 return {update,stop,status:()=>({counts,peak,active:voices.size})}
}
