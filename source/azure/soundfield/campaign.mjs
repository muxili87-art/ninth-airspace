export const ops=[
 {title:'破云',type:'夺取空域',duration:60,day:1,
  brief:'击落金色菱形标记的追兵，救下友军加入战斗。击落得 1 点，咬尾或反杀各额外得 2 点。',
  goals:['取得 6 点制空分','完成 2 次咬尾击落','完成 1 次反杀'],
  reward:'夺取空域后解锁护航。夺得第二枚勋章，可获得护航僚机支援。'},
 {title:'守潮',type:'舰队护航',duration:60,day:0,
  brief:'拦截三批轰炸机。漏防时飞到舰旁 390 米内，降到 115 米以下按 C 诱偏一枚。按住 B 归队。',
  goals:['保住至少 2 艘友舰','保住全部 3 艘友舰','拦截全部 6 架轰炸机'],
  reward:'保住全部友舰，终战提前 12 秒开放相位支援。'},
 {title:'断矛',type:'旗舰突袭',duration:90,day:1,
  brief:'穿越防空区，阻止轰炸机破坏护航编队。最后 15 秒浮空指挥舰解除护盾，集中火力摧毁它。',
  goals:['摧毁浮空指挥舰','拦截全部 3 架轰炸机','零阵亡完成突袭'],
  reward:'完成突袭赢得海峡战役。重飞任意任务可补齐勋章，解锁机翼涂装。'}
]
export const control=b=>b.kills+2*(b.tails+b.counters)
export const fleet=b=>b.ships.filter(s=>s.protected&&s.hp>0).length
export function progress(b){
 if(b.op===0)return '制空分  '+control(b)+' / 6'
 if(b.op===1)return '友舰  '+fleet(b)+' / 3　拦截  '+b.support+' / 6'
 return b.success?'指挥舰已摧毁':b.core?'指挥舰  '+Math.ceil(b.core.hp*100/b.core.max)+'%':'护航编队  '+b.fleet+'%'
}
export function result(b){
 let earned
 if(b.op===0)earned=[control(b)>=6,b.tails>=2,b.counters>0]
 else if(b.op===1)earned=[fleet(b)>=2,fleet(b)===3,b.support===6]
 else earned=[!!b.success,b.support===3,!b.deaths]
 return earned[0]?1+2*Number(earned[1])+4*Number(earned[2]):0
}
export const count=n=>(n&1)+((n>>1)&1)+((n>>2)&1)
const key='ninth.strait.campaign.1'
export function campaign(unlocked=()=>false,eclipse=()=>false){
 const masks=[0,0,0],best=[0,0,0]
 let local=true,paint=0
 const medals=()=>masks.reduce((n,v)=>n+count(v),0)
 try{
  const saved=JSON.parse(localStorage.getItem(key))
  for(let i=0;i<3;i++){
   if(i&&!masks[i-1])break
   if([1,3,5,7].includes(saved?.masks?.[i]))masks[i]=saved.masks[i]
   if(Number.isSafeInteger(saved?.best?.[i])&&saved.best[i]>0)best[i]=saved.best[i]
  }
  if(saved?.paint===5&&eclipse())paint=5
  if(saved?.paint===4&&unlocked())paint=4
  if([1,2,3].includes(saved?.paint)&&medals()>=[0,2,5,9][saved.paint])paint=saved.paint
 }catch{local=false}
 function save(){try{localStorage.setItem(key,JSON.stringify({masks,best,paint}))}catch{local=false}}
 const available=i=>i===0||i===1&&!!masks[0]||i===2&&!!masks[1]
 return {masks,best,medals,available,unlocked,eclipse,get local(){return local},get paint(){return paint},
  select(n){if(n===5?eclipse():n===4?unlocked():medals()>=[0,2,5,9][n]){paint=n;save()}},
  finish(b){
   if(!b.over||b.settled||!available(b.op))return
   b.settled=true
   const i=b.op,old=medals()
   masks[i]|=result(b)
   best[i]=Math.max(best[i],Math.round(b.score))
   b.added=medals()-old;save()
  }}
}
