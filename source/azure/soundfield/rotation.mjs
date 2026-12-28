import {types as owned} from './roster.mjs'
export const types=[...owned,
 {name:'X-31 星隼',role:'强化截击',hp:152,turn:1.45,speed:1.16,reload:2.55,brief:'双垂尾，快速补弹。利用加速切进侧后方，避免冲过目标。'},
 {name:'R-12 燕鸥',role:'预备轻型',hp:92,turn:1.02,speed:.94,reload:4.5,brief:'耐久较低，补弹慢。尽量跟队，遇到追兵按 1 呼叫掩护。'}
]
const key='ninth.sector.rotation.1'
const slot=x=>Number.isInteger(x)&&x>=0&&x<10
// Assign one pair of special sorties per block. Do not roll on a restart.
function block(previous,random){
 const pairs=[]
 for(let high=0;high<10;high++)for(let low=0;low<10;low++){
  if(high===low)continue
  if(previous&&(10+low-previous.low<5||10+high-previous.high>14))continue
  pairs.push({high,low,index:0})
 }
 return pairs[Math.floor(random()*pairs.length)]
}
export function rotation(random=Math.random){
 let data,local=true
 try{data=JSON.parse(localStorage.getItem(key))}catch{local=false}
 function save(){
  try{localStorage.setItem(key,JSON.stringify(data))}catch{local=false}
 }
 if(!slot(data?.index)||!slot(data.high)||!slot(data.low)||data.high===data.low){
  data=block(null,random);save()
 }
 return {get local(){return local},get position(){return data.index+1},
  peek(base){return data.index===data.high?3:data.index===data.low?4:base},
  commit(){if(++data.index===10)data=block(data,random);save()}
 }
}
