import {airAudio,radioSettings} from './comms.js'
export function feedback(){
 radioSettings()
 let shafts,air,alarm=0,ctx,noise,volume,hum,wind,prev={},enabled=true
 function unlock(){
  if(!enabled||!window.AudioContext)return
  if(!ctx){
   ctx=new AudioContext()
   volume=ctx.createGain();volume.gain.value=.56
   const limiter=ctx.createDynamicsCompressor()
   limiter.threshold.value=-5;limiter.knee.value=4;limiter.ratio.value=15
   limiter.attack.value=.002;limiter.release.value=.115
   volume.connect(limiter);limiter.connect(ctx.destination)
   air=airAudio(ctx,volume,pulse)
   noise=ctx.createBuffer(1,Math.floor(ctx.sampleRate*.85),ctx.sampleRate)
   const xs=noise.getChannelData(0)
   for(let i=0;i<xs.length;i++)xs[i]=2*Math.random()-1
   hum=ctx.createGain();hum.gain.value=0;hum.connect(volume)
   wind=ctx.createBiquadFilter();wind.frequency.value=320;wind.connect(hum)
   const source=ctx.createBufferSource();source.buffer=noise;source.loop=true;source.connect(wind);source.start()
   shafts=[]
   for(const freq of [86,89,174]){
    const engine=ctx.createOscillator(),mix=ctx.createGain()
    shafts.push({engine,freq});engine.frequency.value=freq;mix.gain.value=freq>100?.105:.21;engine.connect(mix);mix.connect(hum);engine.start()
   }
  }
  if(ctx.state==='suspended')ctx.resume().catch(()=>{})
 }
 function pulse(freq,end,len,gain,rumble=false){
  const t=ctx.currentTime,g=ctx.createGain()
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(gain,t+.006)
  g.gain.exponentialRampToValueAtTime(.0001,t+len);g.connect(volume)
  let src,control
  if(rumble){
   src=ctx.createBufferSource();src.buffer=noise
   const filter=ctx.createBiquadFilter();filter.type='lowpass';src.connect(filter);filter.connect(g);control=filter.frequency
  }else{
   src=ctx.createOscillator();src.type='triangle';src.connect(g);control=src.frequency
  }
  control.setValueAtTime(freq,t);control.exponentialRampToValueAtTime(end,t+len)
  src.start(t);src.stop(t+len)
 }
 function update(b,running,f,matrix){
  if(ctx){
   hum.gain.setTargetAtTime(running&&enabled&&!b.respawn?.17+f.boost*.21:0,ctx.currentTime,.08)
   for(const {engine,freq} of shafts)engine.frequency.setTargetAtTime(freq*(.76+.43*f.throttle+.24*f.boost),ctx.currentTime,.28)
   wind.frequency.setTargetAtTime(130+f.v*2.6+f.boost*1250,ctx.currentTime,.11)
  }
  if(!running||!enabled){if(prev.playing)air?.stop()}
  const now={playing:running&&enabled,hunted:!!b.hunter?.hp,site:b.zone?.site.hp,owner:b.zone?.owner,mark:b.mark?.id,leg:b.endless?.leg,respawn:b.respawn,shockId:b.shockId,search:b.zone?.site.scan>0,locked:b.lock>=1||b.zone?.site.lock>=1,calls:b.calls,breaks:b.breaks,sea:b.seaHits,gun:b.shots,missile:b.missile,kills:b.kills,hit:b.hit,incoming:b.incoming,flare:b.flare,flash:b.flash,tail:b.tail>=1,dash:b.dash,pulse:b.pulse}
  if(running&&enabled&&ctx&&prev.time<=b.time){
   const rise=k=>now[k]>prev[k]
   air.update(b,f,prev,rise,matrix)
   if(b.reel&&prev.playing){
    for(const tick of [2.4,2.9,3.28,3.5])if(prev.time<tick&&b.time>=tick)pulse(940,990,.095,.22)
    if(prev.time<3.65&&b.time>=3.65)pulse(1450,1480,.46,.24)
   }
   if(b.reel&&rise('kills')){
    pulse(93,36,.8,.85);pulse(5600,340,.28,1.3,true)
    pulse(138,29,.81,1.05);pulse(2400,80,.83,1.52,true);pulse(410,50,.81,1.6,true)
   }
   if(rise('calls')){pulse(640,890,.095,.12);pulse(3100,700,.13,.12,true)}
   if(rise('breaks'))pulse(1400,760,.19,.16)
   if(rise('tail'))pulse(690,1420,.18,.2)
   if(rise('dash'))pulse(4800,180,.78,.64,true)
   if(rise('pulse')){pulse(1420,85,.39,.31);pulse(6200,900,.34,.55,true)}
   if(rise('flare'))pulse(2700,680,.34,.48,true)
   if(b.incoming&&(!prev.incoming||b.time>=alarm)){
    const close=b.threat?.gap<400
    alarm=b.time+(close?.21:.39)
    pulse(close?1310:970,750,.16,.27)
    pulse(680,440,.19,.19)
   }
   if(rise('hit'))pulse(1340,580,.065,.14)
   if(rise('flash'))pulse(860,130,.24,.62,true)
   if(rise('sea')){
    const q=b.effects.find(e=>e.kind==='splash'&&e.main&&e.max-e.life<.18)
    if(q){
     const distance=Math.hypot(f.x-q.x,f.y-q.y,f.z-q.z)
     const amp=.55/(1+(distance/390)**2)
     pulse(730,57,.68,amp,true);pulse(3800,560,.53,amp*.44,true)
    }
   }
   if(rise('kills'))pulse(1040,710,.09,.095)
   if(rise('search'))pulse(430,820,.26,.11)
   if(!b.reel&&rise('locked')&&!b.missile)pulse(1180,1260,.065,.06)
   if(b.reel&&rise('shockId')&&b.shock>.018){
    const level=b.shock
    pulse(126,33,.55,.56*level);pulse(590+2750*level,88,.79,.84*level,true)
    pulse(160,47,.8,.48*level,true)
   }
  }
  prev={...now,time:b.time}
 }
 return {unlock,enabled:()=>enabled,ready:()=>!ctx||ctx.currentTime>.1&&air.ready(),status:()=>({...air?.status(),clock:ctx?.currentTime}),update,toggle(){
  enabled=!enabled
  if(enabled)unlock();else air?.stop()
  if(volume)volume.gain.value=enabled?.56:0
  return enabled
 }}
}
