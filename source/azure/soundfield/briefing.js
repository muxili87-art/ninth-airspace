import {conditions,challenge} from './operations.mjs'
import {ops,count,progress,result} from './campaign.mjs'
export function briefing($,book,orders,onFly,onPaint){
 const overlay=$('#briefing')
 const labels=['原装钛灰','琥珀中队','北海冰蓝','赤隼']
 const threshold=[0,2,5,9]
 let selected=0
 function draw(){
  const m=ops[selected],mask=book.masks[selected],mode=orders.mode
  const slot=orders.entry(selected),best=mode?slot.best:book.best[selected]
  $('#conditions').innerHTML=conditions.map((c,i)=>`<button data-plan="${i}" aria-pressed="${mode===i}">${c.name}${i&&orders.entry(selected,i).done?' ◆':''}</button>`).join('')
  $('#contract').hidden=!mode
  $('#contract').textContent=mode?challenge(mode,selected,orders.side(selected))+(slot.done?' · 已达成':' · 首次 +60 功勋'):''
  $('#reward').hidden=!!mode
  $('#opList').innerHTML=ops.map((o,i)=>`<button data-op="${i}" aria-pressed="${selected===i}"><small>0${i+1}</small>${o.title}<i>${book.available(i)?'◆'.repeat(count(book.masks[i]))+'◇'.repeat(3-count(book.masks[i])):'待解锁'}</i></button>`).join('')
  $('#opName').textContent=m.type
  $('#sector').textContent='任务 0'+(selected+1)+'　 /　 '+m.duration+' 秒　 /　 '+((conditions[mode].day??m.day)?'黄昏':'白昼')
  $('#story').textContent=m.brief
  $('#tasks').innerHTML=m.goals.map((v,i)=>`<div><i>${mask&(1<<i)?'◆':'◇'}</i>${v}<small>${i?'挑战':'主目标'}</small></div>`).join('')
  $('#reward').textContent=m.reward
  $('#total').textContent=book.medals()+' / 9 勋章　 '+orders.total()+' / 6 战术挑战　 '+(book.local&&orders.local?'本机进度':'仅本次有效')
  $('#best').textContent=best?'本战况最佳　'+best:''
  $('#depart').disabled=!book.available(selected)
  $('#depart').textContent=book.available(selected)?'起飞　 ↵':'先完成「'+ops[selected-1].title+'」'
  $('#support').textContent=selected===1&&count(book.masks[0])>=2?'援军已就位　 /　 双僚机':selected===2&&book.masks[1]&2?'舰队支援　 /　 相位提前 12 秒':''
  $('#livery').innerHTML=labels.map((name,i)=>`<button data-paint="${i}" aria-pressed="${book.paint===i}" ${book.medals()<threshold[i]?'disabled':''}>${name}${book.medals()<threshold[i]?' · '+threshold[i]+'◆':''}</button>`).join('') + (book.unlocked()?`<button data-paint="4" aria-pressed="${book.paint===4}">破网先锋</button>`:'')+(book.eclipse()?`<button data-paint="5" aria-pressed="${book.paint===5}">日蚀</button>`:'')
 }
 function choose(i){selected=i;draw();onPaint(selected)}
 function fly(){if(book.available(selected)){overlay.hidden=true;onFly(selected)}}
 $('#conditions').onclick=e=>{const t=e.target.closest('[data-plan]');if(t){orders.select(+t.dataset.plan);choose(selected)}}
 $('#opList').onclick=e=>{const t=e.target.closest('[data-op]');if(t)choose(+t.dataset.op)}
 $('#livery').onclick=e=>{if(e.target.dataset.paint){book.select(+e.target.dataset.paint);draw();onPaint(selected)}}
 $('#zoneLaunch').onclick=()=>{overlay.hidden=true;onFly(0,false,false,true)}
 $('#drill').onclick=()=>{overlay.hidden=true;onFly(1,false,true)}
 $('#depart').onclick=fly
 $('#duel').onclick=()=>{overlay.hidden=true;onFly(0,true)}
 return {show(i){overlay.hidden=false;choose(i)},key(e){
  if(e.repeat)return
  if(e.code==='Digit7'){$('#zoneLaunch').click();return}
  if(e.code==='Digit6'){$('#drill').click();return}
  if(e.code==='Digit4'){$('#duel').click();return}
  if(e.code==='KeyV'){orders.select((orders.mode+1)%3);choose(selected)}
  if(e.code==='Enter'||e.code==='Space'){e.preventDefault();fly()}
  if(/^Digit[123]$/.test(e.code))choose(+e.code.at(-1)-1)
  if(e.code==='ArrowRight'||e.code==='ArrowLeft')choose((selected+(e.code==='ArrowLeft'?2:1))%3)
 }}
}
export function debrief(b){
 const team=b.calls?'<br>呼叫 '+b.calls+'　逼退 '+b.breaks+'　协同击落 '+b.pairs:''
 if(b.zone){
  const z=b.zone
  const loans=z.rotations?.length?'<br>复飞 '+z.rotations.length+' 次　星隼 '+z.rotations.filter(x=>x===3).length+'　燕鸥 '+z.rotations.filter(x=>x===4).length:''
  return '<strong>'+(z.tie?'双方战平':b.success?'夺得空域':'空域失守')+'　'+z.blue.toFixed(2)+'　对　'+z.red.toFixed(2)+'</strong><br>参与夺取 '+z.captures+' 次　驻守 '+Math.floor(z.held)+' 秒　阵地易手 '+z.swings+' 次<br>击落 '+b.kills+'　阵亡 '+b.deaths+'　友军击落 '+b.alliedKills+'<br>'+(z.site.hp?'敌雷达运作':'雷达摧毁 +20 功勋')+'　舰防发射 '+z.site.launches+' 次'+loans+team+'<br>'+b.promotion+'<br>Enter 返回　·　N 再战'
 }
 if(b.drill)return '<strong>'+(b.success?'护航成功':'舰队失守')+'　/　'+progress(b)+'</strong><br>敌机投弹 '+b.dropped+' 枚　诱偏 '+b.diverted+' 枚'+team+'<br>演练不计入战役　·　N 重试　·　Enter 返回'
 if(b.rival)return '<strong>'+b.rival.name+'　/　'+(b.success?'击落确认':b.deaths?'战机损毁':'对手脱离')+'</strong><br>'+(b.success?('用时 '+(b.endAt-.86).toFixed(2)+' 秒　'+b.promotion):b.rival.hint)+'<br>N 再战　·　Enter 返回王牌榜'
 if(b.duel)return '<strong>'+(b.success?'追击与反杀完成':'追击与反杀 · 复盘')+'</strong>'+team+'<br>咬尾击落 '+b.tails+' / 2　反杀 '+b.counters+' / 1　总击落 '+b.kills+'　阵亡 '+b.deaths+'<br>'+(b.tails<2?'盯住机尾约一秒，等青圈转金再点射':!b.counters?'追兵接近时按 Z 减速，等它冲到前方再开火':'挑战零阵亡完成追击')+'<br>练习不计入战役　·　N 重飞　·　Enter 返回'
 const mask=result(b),m=ops[b.op]
 const verdict=b.success?['空域夺回','护航成功','海峡突破'][b.op]:['未能夺空','舰队失守','指挥舰脱离'][b.op]
 return '<strong>'+verdict+'　 /　 '+progress(b)+'</strong>'+(b.report?'<br>'+b.report:'')+'<br>'+m.goals.map((g,k)=>(mask&(1<<k)?'◆ ':'◇ ')+g).join('　')+
 '<br>击落 '+b.kills+'　咬尾 '+b.tails+'　反杀 '+b.counters+'　阵亡 '+b.deaths+'　机炮命中率 '+Math.round(100*b.hits/Math.max(1,b.shots))+'%'+
 team+(b.op===1?'<br>舰队诱偏 '+b.diverted+' 枚　·　敌机投弹 '+b.dropped+' 枚':'')+'<br>救援 '+b.saved+'　友军击落 '+b.alliedKills+'　友军损失 '+b.lostAllies+'<br><b>'+b.promotion+'</b><br>战绩 '+Math.round(b.score)+'　新增勋章 '+b.added+'　·　Enter 返回战役　·　N 重飞'
}
