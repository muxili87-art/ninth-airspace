const key='ninth.strait.log.1'
export function logbook(){
 const stats={pairs:0,runs:0,tails:0,counters:0,clean:0,accuracy:0,high:0,wins:0}
 try{
  const data=JSON.parse(localStorage.getItem(key))
  for(const k in stats)if(Number.isSafeInteger(data?.[k])&&data[k]>=0)stats[k]=data[k]
 }catch{}
 const missions=[['双翼协同','僚机压制后击落','pairs',[1,4,12,24]],['咬尾猎手','咬尾击落','tails',[1,5,20,50]],['绝地反击','反杀','counters',[1,3,10,30]],['精确点射','机炮命中率（每局至少 30 发）','accuracy',[25,40,55,70]],['海峡守卫','击毁指挥舰','wins',[1,3,10,25]],['全身而退','零阵亡获胜','clean',[1,3,5,10]]]
 let local=true
 function finish(b){
  if(!b.over||b.recorded)return
  b.recorded=true;stats.runs++;stats.pairs+=b.pairs||0;stats.tails+=b.tails;stats.counters+=b.counters
  stats.high=Math.max(stats.high,Math.round(b.score))
  if(b.shots>=30)stats.accuracy=Math.max(stats.accuracy,Math.round(100*b.hits/b.shots))
  if(b.success&&b.op===2){stats.wins++;if(!b.deaths)stats.clean++}
  try{localStorage.setItem(key,JSON.stringify(stats))}catch{local=false}
 }
 function summary(){
  return '<strong>飞行日志　 /　 '+stats.runs+' 架次</strong><br>最佳战绩 '+stats.high+'　·　'+(local?'本机记录':'仅本次有效')+missions.map(([name,label,k,levels])=>{
   const level=levels.filter(v=>v<=stats[k]).length
   return '<div class="badge"><b>'+name+'</b>　'+('◆'.repeat(level)+'◇'.repeat(4-level))+'<br>'+label+'　'+stats[k]+(level===4?'　已完成':' / '+levels[level])+(k==='accuracy'?'%':'')+'</div>'
  }).join('')
 }
 return {finish,summary,stats}
}
