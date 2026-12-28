import {field} from './field.mjs'
const phrases={
 checkin:'蝰蛇一号，这里是守望，准许交战。',six:'六点钟方向有敌机！',incoming:'导弹来袭，立即规避！',
 splash:'击落一架，打得漂亮。',kill:'目标已摧毁。',support:'僚机正在接近。',radar:'敌方雷达已摧毁。',
 capture:'空域已控制。',lost:'敌军已控制空域。',priority:'已标记优先目标。',reinforce:'增援即将抵达。',respawn:'蝰蛇一号，欢迎归队。'
}
export function radioSettings(){
 const knob=document.querySelector('#radioVolume')
 try{knob.value=localStorage.getItem('echoRadio')??'85'}catch{}
 knob.nextElementSibling.textContent=knob.value+'%'
 knob.oninput=()=>{
  knob.nextElementSibling.textContent=knob.value+'%'
  try{localStorage.setItem('echoRadio',knob.value)}catch{}
 }
}
export function airAudio(ctx,master,pulse){
 const bank={},active=new Set(),events={},released=new WeakSet(),lit=new WeakSet()
 const world=field(ctx,master,bank)
 const panel=document.querySelector('#comms'),knob=document.querySelector('#radioVolume')
 const weapons=ctx.createGain(),radio=ctx.createGain()
 weapons.connect(master);radio.connect(master)
 let turbine,pending,game,gun,lastShot,voice,level,quiet,said,entered,latest=''
 function adjust(){
  radio.gain.value=knob.value/50
  knob.nextElementSibling.textContent=knob.value+'%'
  if(!+knob.value){pending=null;endVoice()}
 }
 knob.addEventListener('input',adjust)
 adjust()
 for(const [id,data] of Object.entries(globalThis.airSounds)){
  const bytes=Uint8Array.from(atob(data),c=>c.charCodeAt(0))
  ctx.decodeAudioData(bytes.buffer).then(v=>bank[id]=v).catch(()=>console.warn('Audio unavailable',id))
 }
 function play(id,gain,pan=0,offset=0,loop=false,bus=weapons){
  if(!bank[id])return
  const s=ctx.createBufferSource(),g=ctx.createGain(),t=ctx.currentTime
  s.buffer=bank[id];s.connect(g)
  if(pan&&ctx.createStereoPanner){
   const p=ctx.createStereoPanner();p.pan.value=pan;g.connect(p);p.connect(bus)
  }else g.connect(bus)
  if(loop){s.loop=true;if(id==='gun'){s.loopStart=.36;s.loopEnd=1.48}}
  if(bus===weapons)s.playbackRate.value=.98+Math.random()*.04
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(gain,t+.006)
  const handle={s,g,stop(){
   if(!active.delete(handle))return
   const now=ctx.currentTime
   g.gain.cancelScheduledValues(now);g.gain.setTargetAtTime(0,now,.008);s.stop(now+.05)
  }}
  active.add(handle)
  s.onended=()=>{active.delete(handle);if(voice===handle)endVoice()}
  s.start(t,offset);events[id]=(events[id]||0)+1
  return handle
 }
 function endVoice(){
  voice?.stop();voice=null;panel.hidden=true
  weapons.gain.setTargetAtTime(1,ctx.currentTime,.07)
 }
 function stop(){
  world.stop()
  for(const h of active)h.stop()
  pending=null;gun=turbine=null;endVoice()
 }
 function say(id,priority,cooldown=6){
  const now=ctx.currentTime
  if(!+knob.value||!bank[id]||said[id]>now)return
  if((voice||now<quiet)&&(priority<4||level>=priority)){
   if(priority===3&&level<4)pending={id,until:now+2.6}
   return
  }
  pending=null
  endVoice()
  level=priority;said[id]=now+cooldown;quiet=now+bank[id].duration+.78
  voice=play(id,1,0,0,false,radio);latest=id
  weapons.gain.setTargetAtTime(priority>=4?.4:.85,now,.028)
  pulse(4700,880,.09,.21,true)
  panel.classList.toggle('urgent',priority>=4)
  panel.firstElementChild.textContent=(['checkin','six','incoming'].includes(id)?'OVERWATCH':'CONTROL')+'   /   UHF  251.0'
  panel.lastElementChild.textContent=phrases[id];panel.hidden=false
 }
 function update(b,f,prev,rise,matrix){
  if(game!==b){
   stop();game=b;said={};quiet=level=0;entered=false
   return
  }
  world.update(b,f,matrix,voice?(level>=4?.29:.58):1)
  // Continuous exhaust bed. Pitch lags throttle, while the intake responds to airspeed.
  if(!turbine)turbine=play('engine',0,0,0,true,master)
  if(turbine){
   const now=ctx.currentTime,cam=b.reel&&b.missiles[0]?.age>.47
   const power=.66*f.throttle+.34*f.boost,flow=Math.min(1,f.v/210)
   const pitch=cam?1.44:.64+.41*power+.18*flow
   const gain=b.respawn?0:b.reel?.hit?.13:cam?1.12:.55+.65*power+.21*flow
   const duck=voice?(level>=4?.4:.68):gun?.68:1
   turbine.g.gain.setTargetAtTime(gain*duck,now,.085)
   turbine.s.playbackRate.setTargetAtTime(pitch,now,cam?.08:.3)
  }
  if(rise('gun')){
   lastShot=b.time
   if(!gun)gun=play('gun',1.95,0,0,true)
   // Keep each muzzle impulse synchronized with the alternating gun ports.
   if(!voice||level<4){pulse(163,53,.114,.46);pulse(6200,880,.047,.43,true)}
   if(!gun)pulse(5200,420,.08,.45,true)
  }else if(gun&&(b.time-lastShot>.092||b.hot||b.respawn)){
   gun.stop();gun=null;play('gun',.95,0,1.935)
  }
  for(const m of b.missiles){
   if(m.host!==f||m.pending)continue
   if(!released.has(m)){released.add(m);pulse(1900,85,.124,.45,true)}
   if(m.lit&&!lit.has(m)){
    lit.add(m)
    pulse(2900,210,.61,.59,true)
    if(!play('launch',2.3,m.slot%2?.43:-.43))pulse(5800,165,.69,.76,true)
   }
  }
  if(b.reel)return
  if(b.respawn){pending=null;if(voice)endVoice();return}
  if(b.incoming&&(!prev.incoming||!said.incoming&&bank.incoming))say('incoming',5,4)
  else if(b.hunter?.hp&&!prev.hunted)say('six',4,10)
  else if(prev.respawn)say('respawn',3)
  else if(prev.site&&!b.zone?.site.hp)say('radar',3)
  else if(rise('calls'))say('support',3)
  else if(rise('kills'))say(b.kills%2?'splash':'kill',2,9)
  else if(b.zone?.owner&&b.zone.owner!==prev.owner)say(b.zone.owner>0?'capture':'lost',2)
  else if(b.mark&&b.mark.id===b.endless?.order?.id&&prev.mark!==b.mark.id)say('priority',2)
  else if(b.endless?.leg>prev.leg)say('reinforce',2)
  else if(pending&&!voice&&ctx.currentTime>=quiet){
   const q=pending;pending=null
   if(q.until>ctx.currentTime)say(q.id,3)
  }
  else if(!entered&&b.time>.22&&b.time<1.7&&bank.checkin){entered=true;say('checkin',1)}
 }
 return {stop,update,ready:()=>!!(bank.engine&&bank.gun&&bank.launch),status:()=>({decoded:Object.keys(bank).length,field:world.status(),active:active.size+world.status().active,latest,events,engine:turbine?.s.playbackRate.value,gun:!!gun})}
}
