import {challenge,pilots} from './rivals.mjs'
export function ladder($,record,fly){
 let id=0
 const active=()=>!$('#ladder').hidden
 function draw(n){
  id=Math.min(8,Math.max(0,n))
  const a=challenge(id),times=record.wins,can=!id||!!times[id-1]
  $('#roster').innerHTML=pilots.map(([name],i)=>'<div><strong>'+name+'</strong>'+[0,1,2].map(k=>{
   const j=i*3+k
   return '<button data-flight="'+j+'" aria-pressed="'+(j===id)+'">'+challenge(j).title+'<small>'+(times[j]?(times[j]/1000).toFixed(2)+' s':j&&!times[j-1]?'待解锁':'可挑战')+'</small></button>'
  }).join('')+'</div>').join('')
  $('#season').textContent=(times.every(Boolean)?'海峡王牌达成':'单机对决')+'　·　'+times.filter(Boolean).length+' / 9　·　'+(record.local?'本机进度':'仅本次有效')
  $('#duelist').textContent='0'+(id+1)+'　'+a.name+'　/　'+a.title
  $('#read').textContent=a.bio
  $('#tip').textContent=a.hint
  $('#fight').disabled=!can
  $('#fight').textContent=!can?'先赢下上一场':times[id]?'刷新纪录 ↵':'迎战 ↵'
 }
 function toggle(on,n){
  $('#ladder').hidden=!on;$('#mission').hidden=on;$('#assigned').hidden=on;$('#intel').hidden=on
  $('#chapter').textContent=on?'海峡王牌':'风云海峡'
  if(on)draw(n??Math.min(8,record.wins.filter(Boolean).length))
 }
 $('#rivals').onclick=()=>toggle(true)
 $('#leave').onclick=()=>toggle(false)
 $('#roster').onclick=e=>{const q=e.target.closest('button');if(q)draw(+q.dataset.flight)}
 $('#fight').onclick=()=>{
  if(id&&!record.wins[id-1])return
  toggle(false);$('#briefing').hidden=true;fly(0,challenge(id))
 }
 return {show:()=>toggle(true),key(e){
  if(!active()){
   if(e.code!=='Digit5'||!$('#garage').hidden)return false
   toggle(true);return true
  }
  if(e.code==='Tab')return true
  e.preventDefault()
  if(!e.repeat){
   if(e.code==='Escape')toggle(false)
   if(e.code==='Enter'||e.code==='Space')$('#fight').click()
   const step={ArrowLeft:-1,ArrowRight:1,ArrowDown:3,ArrowUp:-3}[e.code]
   if(step)draw(id+step)
  }
  return true
 }}
}