import {types} from './rotation.mjs'
export function hangar($,record,preview,trial){
 let index=record.current
 const active=()=>!$('#garage').hidden
 function refresh(){
  const rank=record.grade()
  $('#grade').textContent=rank.title+'　'+record.xp+' 功勋'+(rank.next?'  /  '+rank.next:'　满级')+(record.local?'':'　仅本次有效')
  $('#xpFill').style.width=100*rank.fraction+'%'
  $('#assigned').textContent=types[record.current].name+'　 /　 机库 H'
  $('#hangar').style.display=active()&&index>=3?'none':''
  $('#hangar .eyebrow').textContent=types[active()?index:record.current].name+'　 ·　机翼涂装'
 }
 function draw(i){
  index=i
  const t=types[i],s=record.stats[i],loan=i>=3,locked=!loan&&!record.available(i)
  $('#fleetList').innerHTML=types.map((a,j)=>`<button data-jet="${j}" aria-pressed="${j===i}">${a.name}<small>${j>=3?'调拨试飞 '+(j+1):record.current===j?'当前座机':record.available(j)?a.role:'差 '+(a.unlock-record.xp)+' 功勋'}</small></button>`).join('')
  $('#modelName').textContent=t.name+'　 /　 '+t.role
  $('#spec').textContent=t.brief
  const rows=[['机体耐久',t.hp,160],['目标航速',Math.round(t.speed*160*3.6)+' km/h',680],['同速转向',Math.round(100*Math.sqrt(t.turn))+'%',125],['导弹补给',t.reload.toFixed(2)+' 秒',5]]
  $('#attributes').innerHTML=rows.map(([key,val,max])=>`<div>${key}<strong>${val}</strong><i><em style="width:${100*parseFloat(val)/max}%"></em></i></div>`).join('')
  $('#master').textContent=loan?'航母争夺　/　临时调拨':(record.mastered(i)?'专精金翼已获得':'专精金翼')+'　 /　 '+s.runs+' 架次　'+s.wins+' 胜'
  $('#objectives').textContent=loan?'每 10 次复飞中有 8 次座机、1 次星隼、1 次燕鸥。燕鸥之间至少间隔 4 次复飞。':'各关获胜 '+[1,2,4].map(k=>s.mask&k?'◆':'◇').join(' ')+'　＋　'+t.job+' '+s.progress+' / '+t.goal
  $('#assign').disabled=locked
  $('#assign').textContent=loan?'试飞 90 秒 ↵':locked?t.unlock+' 功勋解锁':record.current===i?'返回战役 ↵':'设为座机 ↵'
  refresh();preview(i)
 }
 function toggle(open){
  $('#garage').hidden=!open;$('#mission').hidden=open;$('#intel').hidden=open
  $('#assigned').hidden=open
  $('#chapter').textContent=open?'中队机库':'风云海峡'
  if(open)draw(record.current)
  else{preview(record.current);refresh()}
 }
 function confirm(){if(index>=3){toggle(false);trial(index);return}if(record.select(index))toggle(false)}
 $('#assigned').onclick=()=>toggle(true)
 $('#fleetList').onclick=e=>{const t=e.target.closest('[data-jet]');if(t)draw(+t.dataset.jet)}
 $('#assign').onclick=confirm
 $('#cancel').onclick=()=>toggle(false)
 refresh()
 return {refresh,key(e){
  if(e.code==='KeyH'){if(!e.repeat)toggle(!active());return true}
  if(!active())return false
  e.preventDefault()
  if(e.repeat)return true
  if(e.code==='Escape')toggle(false)
  if(e.code==='Enter'||e.code==='Space')confirm()
  if(/^Digit[12345]$/.test(e.code))draw(+e.code.at(-1)-1)
  if(e.code==='ArrowRight'||e.code==='ArrowLeft')draw((index+(e.code==='ArrowLeft'?4:1))%5)
  return true
 }}
}
