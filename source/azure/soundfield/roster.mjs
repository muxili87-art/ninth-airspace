export const types=[
 {name:'A-17 夜潮',role:'多用途',hp:120,turn:1,speed:1,reload:3.65,unlock:0,job:'救援友军',key:'saved',goal:5,brief:'推力和转向均衡。靠近金色菱形标记的追兵，救下友军。'},
 {name:'B-28 海隼',role:'高速截击',hp:140,turn:.77,speed:1.12,reload:2.95,unlock:100,job:'拦截轰炸机',key:'support',goal:16,brief:'加速追赶轰炸机，导弹补给更快。转弯半径大，提前收油切入航线。'},
 {name:'F-09 折翼',role:'近距缠斗',hp:96,turn:1.39,speed:.95,reload:4.25,unlock:320,job:'咬尾击落',key:'tails',goal:12,brief:'小半径转向，适合贴身追击。机体较脆，留好急闪和干扰弹。'}
]
const legacy='ninth.squadron.roster.1',key='ninth.squadron.roster.4'
const natural=v=>Number.isSafeInteger(v)&&v>=0?v:0
const steps=[0,100,320,750,1500,3000,6000]
const ranks=['学员','少尉','中尉','上尉','少校','中校','上校']
export function roster(){
 let xp=0,current=0,local=true
 const zone={raids:0,wins:0,best:0,runs:0}
 const wins=Array(9).fill(0)
 const stats=types.map(()=>({runs:0,wins:0,progress:0,mask:0}))
 const available=i=>!!types[i]&&xp>=types[i].unlock
 const mastered=i=>stats[i].mask===7&&stats[i].progress>=types[i].goal
 try{
  const data=JSON.parse(localStorage.getItem(key)??localStorage.getItem('ninth.squadron.roster.3')??localStorage.getItem('ninth.squadron.roster.2')??localStorage.getItem(legacy))
  for(let i=0;i<9;i++){const t=natural(data?.wins?.[i]);if(!t||t>60000)break;wins[i]=t}
  for(const k in zone)zone[k]=natural(data?.zone?.[k])
  xp=natural(data?.xp)
  if(available(natural(data?.current)))current=natural(data?.current)
  stats.forEach((s,i)=>{
   for(const k in s)s[k]=natural(data?.stats?.[i]?.[k])
   s.mask&=7
  })
 }catch{local=false}
 function save(){
  try{localStorage.setItem(key,JSON.stringify({xp,current,stats,wins,zone}))}catch{local=false}
 }
 function grade(){
  const n=steps.filter(v=>xp>=v).length-1
  return {title:ranks[n],next:steps[n+1],fraction:n===steps.length-1?1:(xp-steps[n])/(steps[n+1]-steps[n])}
 }
 function finish(b){
  if(!b.over||b.promoted)return
  b.promoted=true
  if(b.zone){
   zone.runs++
   zone.best=Math.max(zone.best,Math.floor(b.zone.held))
   const raid=b.zone.site?.hp===0
   if(raid&&b.success)zone.raids++
   const active=raid||b.kills>0||b.zone.captures>0
   if(b.success&&active)zone.wins++
   b.xp=active?(raid?20:0)+Math.min(60,b.kills*4)+Math.min(40,b.zone.captures*10)+(b.success?80:0):0
   xp+=b.xp
   b.promotion='功勋 +'+b.xp+'　累计 '+zone.wins+' 胜　最佳驻守 '+zone.best+' 秒'
   if(raid&&b.success)b.promotion+=zone.raids===3?'　◆ 获得破网先锋':'　破网夺胜 ' +zone.raids
   for(const t of types)if(xp-b.xp<t.unlock&&xp>=t.unlock)b.promotion+='　解锁 '+t.name
   save()
   if(!local)b.promotion+='（仅本次有效）'
   return
  }
  if(b.rival){
   const id=b.rival.id
   b.promotion='本场未取得胜利'
   if(!b.success||!Number.isInteger(id)||id<0||id>=9||(id&&!wins[id-1]))return
   const time=Math.max(1,Math.min(60000,Math.round((b.endAt-.86)*1000)))
   const old=wins[id]
   b.xp=old?0:40
   xp+=b.xp
   wins[id]=old?Math.min(old,time):time
   b.promotion=(old?(old>time?'刷新纪录':'已完成'):'首胜 +40 功勋')+'　最佳 '+(wins[id]/1000).toFixed(2)+' 秒'
   for(const t of types)if(xp-b.xp<t.unlock&&xp>=t.unlock)b.promotion+='　解锁 '+t.name
   if(wins.every(Boolean))b.promotion+='　九战全胜 · 海峡王牌'
   save()
   if(!local)b.promotion+='（仅本次有效）'
   return
  }
  const i=current,s=stats[i],spec=types[i],old=xp,rank=grade().title,done=mastered(i)
  s.runs++;s.progress+=b[spec.key]||0
  if(b.success){s.wins++;s.mask|=1<<b.op}
  // A sortie awards personal actions and victories only. No rewards for elapsed time.
  const skill=b.tails+b.counters+b.saved+b.support
  b.xp=(b.extra||0)+(b.success?80:0)+Math.min(60,b.kills*4)+Math.min(60,skill*10)
  xp+=b.xp
  const awards=types.filter(t=>old<t.unlock&&xp>=t.unlock).map(t=>'解锁 '+t.name)
  if(rank!==grade().title)awards.unshift('晋升'+grade().title)
  if(!done&&mastered(i))awards.push('获得专精金翼')
  b.promotion=spec.name+'　功勋 +'+b.xp+'　'+awards.join(' · ')
  save()
 }
 return {zone,wins,stats,available,mastered,grade,finish,get xp(){return xp},get local(){return local},get current(){return current},
  select(i){if(!Number.isInteger(i)||!available(i))return false;current=i;save();return true}}
}
