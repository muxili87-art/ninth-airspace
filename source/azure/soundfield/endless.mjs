const key='ninth.endless.scores.1'
export function duration(time){
 return Math.floor(time/60).toString().padStart(2,'0')+':'+String(Math.floor(time)%60).padStart(2,'0')
}
export function endurance(b){
 b.endless={order:null,issued:0,next:12,hunts:0,raids:0,loggedHunts:0,loggedRaids:0,leg:1,won:0,started:0,toast:'',until:0,reserve:0,elite:0,personal:0}
 b.remaining=0
}
export function advanceLeg(b,f){
 const z=b.zone,r=b.endless
 if(Math.max(z.blue,z.red)<60-1e-7)return
 const won=z.blue>z.red
 const earned=won&&(b.kills+z.captures>r.personal||z.held>(r.held||0)+3)
 if(won)r.won++
 if(earned)b.score+=500
 r.personal=b.kills+z.captures;r.held=z.held
 r.leg++;r.started=b.time
 r.toast=(won?'我方守住空域':'敌军夺取空域')+(earned?'  +500':'')+'　·　第 '+r.leg+' 波增援'
 r.until=b.time+4
 z.blue=z.red=z.owner=z.previous=z.meter=0
 // The same aircraft, ordnance and sensor persist across the shift.
 if(f.hp>0)f.hp=Math.min(f.hp+15,b.maxHull)
}
const valid=n=>Number.isSafeInteger(n)&&n>=0
export function scorebook(){
 let local=true,list=[],last=null,live=null,tick=-1,old=null
 const clean=v=>v&&['score','kills','time','leg','deaths'].every(k=>valid(v[k]))
 try{
  const data=JSON.parse(localStorage.getItem(key))
  if(Array.isArray(data?.list))list=data.list.filter(clean).slice(0,5)
  if(clean(data?.last))last=data.last
  if(clean(data?.live)){last=data.live;list=[...list,last].sort((a,b)=>b.score-a.score).slice(0,5)}
 }catch{local=false}
 function save(){
  try{localStorage.setItem(key,JSON.stringify({list,last,live}))}catch{local=false}
 }
 function update(b,finish=false,force=false){
  if(!b.endless||b.endless.saved||b.time<=0)return
  const score=Math.floor(b.score),time=Math.floor(b.time)
  if(!force&&!finish&&time===tick&&b.kills===old?.kills&&b.deaths===old?.deaths&&b.zone.site.hp===old?.hp)return
  tick=time;old={kills:b.kills,deaths:b.deaths,hp:b.zone.site.hp}
  live={score,time,kills:b.kills,leg:b.endless.leg,deaths:b.deaths}
  if(finish){
   b.endless.record=score>(list[0]?.score||0)
   b.endless.saved=true;last=live
   list=[...list,live].sort((a,b)=>b.score-a.score).slice(0,5)
   live=null;tick=-1;old=null
  }
  save()
 }
 return {update,get local(){return local},get last(){return last},get best(){return list[0]?.score||0},get list(){return list}}
}
