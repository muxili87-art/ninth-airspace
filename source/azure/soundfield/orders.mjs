// Assign a role to a live aircraft. Never respawn, heal or move it on assignment.
export function dispatch(b,f){
 const r=b.endless
 if(!r)return
 if(r.order){
  if(b.time>=r.order.until)resolveOrder(b,r.order.id,null)
  return
 }
 if(b.time<r.next||!f.hp||b.respawn)return
 const hunt=r.issued%2===1
 let pick,best=Infinity
 for(const a of b.bots){
  if(!a.team||!a.hp||a.lost||a.hp<a.max*.7||a.peel>b.time||a===b.target||b.missiles.some(m=>m.target===a))continue
  const range=Math.hypot(a.x-b.zone.x,a.z-b.zone.z)
  const cost=Math.abs(range-(hunt?520:830))+(hunt?a.skill<2?300:0:a.lane===4?400:0)
  if(cost<best){best=cost;pick=a}
 }
 if(!pick){r.next=b.time+1;return}
 r.order={skill:pick.skill,id:pick.id,hunt,name:hunt?'猎隼':'潮眼',until:b.time+36}
 if(hunt)pick.skill=3
 r.issued++
}
export function resolveOrder(b,id,shooter){
 const r=b.endless,o=r?.order
 if(!o||o.id!==id)return
 const aircraft=b.bots.find(a=>a.id===id)
 if(aircraft&&o.hunt)aircraft.skill=o.skill
 const mine=shooter===-1
 if(mine){
  r[o.hunt?'hunts':'raids']++
  b.score+=o.hunt?750:550
 }
 r.message=o.name+(mine?(o.hunt?'  王牌击落  +750':'  指挥中断  +550'):shooter==null?'  任务窗口关闭':'  友军已击落')
 r.messageUntil=b.time+3
 r.order=null
 r.next=b.time+(shooter==null?14:20)
}
export function service(){
 const key='ninth.vanguard.1'
 let hunts=0,raids=0,local=true
 try{
  const v=JSON.parse(localStorage.getItem(key))
  if([v?.hunts,v?.raids].every(n=>Number.isSafeInteger(n)&&n>=0)){hunts=v.hunts;raids=v.raids}
 }catch{local=false}
 const qualified=()=>hunts>=3&&raids>=3
 function sync(b){
  const r=b.endless
  if(!r||r.hunts===r.loggedHunts&&r.raids===r.loggedRaids)return
  const old=qualified()
  hunts+=r.hunts-r.loggedHunts;raids+=r.raids-r.loggedRaids
  r.loggedHunts=r.hunts;r.loggedRaids=r.raids
  if(!old&&qualified())r.message+='  ·  解锁「日蚀」'
  try{localStorage.setItem(key,JSON.stringify({hunts,raids}))}catch{local=false}
 }
 return {qualified,sync,get local(){return local},get raids(){return raids},get hunts(){return hunts}}
}
