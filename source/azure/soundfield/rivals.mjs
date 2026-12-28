export const pilots=[
 ['灰鸥','擅长急刹诱越。收油守住机尾，等金圈亮起再开火。'],
 ['逆流','擅长横切和反剪。第一次导弹会被干扰，用机炮跟进。'],
 ['赤隼','借高度俯冲回攻。避开正面，等它转弯时切进内侧。']
]
const starts=[
 ['咬尾','跟住提前量圈，左键短点射'],
 ['交叉','从侧方切入，S 减速缩小转弯半径'],
 ['脱险','后方受威胁，S 诱越或压翼急闪，C 干扰导弹']
]
export function challenge(id){
 if(!Number.isInteger(id)||id<0||id>=9)throw Error('invalid rival')
 const tier=Math.floor(id/3),leg=id%3
 const [name,bio]=pilots[tier],[title,hint]=starts[leg]
 return {id,tier,leg,name,bio,title,hint}
}
export function opponent(b,f,spawnJet){
 const {tier,leg}=b.rival
 const s=tier===1?-1:1
 const [x,z,y,h]=[[245+tier*85,930+tier*85,180+tier*45,-.52],[715+tier*62,720,205+tier*50,-1.65],[-60,-390,167,.11]][leg]
 const a=spawnJet(b,f,'jet',s*x,z,y,s*h)
 const hp=[65,90,114][tier]
 Object.assign(a,{rank:['line','elite','ace'][tier],skill:tier+1,hp,max:hp,v:leg===2?179:112+tier*12,call:b.rival.name,reload:3.6})
 b.mark=a
}
export function settle(b){
 if(!b.endAt&&(b.deaths||b.kills||b.remaining<1e-7)){
  b.success=!!b.kills&&!b.deaths
  b.endAt=b.time+.86
  b.missiles=[];b.rounds=[];b.incoming=0
 }
 if(b.endAt&&b.time>=b.endAt)b.over=true
}
