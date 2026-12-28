export const conditions=[
 {name:'标准',shift:0,cover:0,wind:0},
 {name:'低云伏击',shift:-60,cover:.035,wind:0,day:0},
 {name:'侧风突袭',shift:162,cover:-.04,wind:1,day:1}
]
const goals=[
 [],
 [['below',2,'云底下击落'],['support',4,'拦截轰炸机'],['skim',8,'掠海秒数']],
 [['saved',1,'救援友军'],['support',5,'拦截轰炸机'],['streak',5,'最高连击']]
]
export function objective(b){
 const [key,need,label]=goals[b.mode][b.op],value=Math.floor(b[key])
 return {done:value>=need,text:label+' '+value+' / '+need}
}
export const direction=side=>side===1?'右':'左'
export const challenge=(mode,op,side)=>{
 if(!mode)return ''
 const [,need,label]=goals[mode][op]
 const hint=mode===1?(op===0?'按住 B 降至云底下':op===2?'防空区按 B 低于 35 m':'低于 122 m 避云'):(side===1?'东风向西':'西风向东')+'，注意漂移'
 return hint+' · '+direction(side)+'侧'+['夹击','主攻','旗舰'][op]+' · 胜利且'+label+' ≥ '+need
}
export function operations(){
 const key='ninth.weather.operations.1'
 const records=Array.from({length:6},()=>({runs:0,best:0,done:false,last:0}))
 let mode=0,local=true
 try{
  const saved=JSON.parse(localStorage.getItem(key))
  if([1,2].includes(saved?.mode))mode=saved.mode
  records.forEach((r,i)=>{
   const src=saved?.records?.[i]
   if(!src)return
   for(const k of ['runs','best'])if(Number.isSafeInteger(src[k])&&src[k]>0)r[k]=src[k]
   r.done=src.done===true
   if(src.last===1||src.last===-1)r.last=src.last
  })
 }catch{local=false}
 const save=()=>{try{localStorage.setItem(key,JSON.stringify({mode,records}))}catch{local=false}}
 const entry=(op,m=mode)=>records[(m-1)*3+op]
 const side=op=>mode?(-entry(op).last||((op+mode)%2?1:-1)):1
 function finish(b){
  if(!b.over||!b.mode||b.evaluated)return
  b.evaluated=true
  const r=entry(b.op,b.mode)
  r.runs++;r.last=b.side;r.best=Math.max(r.best,Math.round(b.score))
  const task=objective(b)
  b.extra=b.success&&task.done&&!r.done?60:0
  r.done||=b.success&&task.done
  b.report=conditions[b.mode].name+' · '+task.text+' · '+(b.extra?'首次达成 +60 功勋':!b.success?'需获胜':task.done?'已达成':'未达成')
  save()
 }
 return {get mode(){return mode},get local(){return local},entry,side,finish,
  total:()=>records.filter(r=>r.done).length,
  select(m){if([0,1,2].includes(m)){mode=m;save()}}}
}
