const names={KeyW:'加速',KeyS:'减速',KeyQ:'俯冲',KeyE:'抬头',KeyA:'左转',KeyD:'右转',KeyF:'回平',ShiftLeft:'加力',KeyH:'机炮',KeyJ:'导弹',KeyC:'热诱弹',Space:'急闪',Tab:'盯敌',KeyR:'换敌',KeyB:'归队',KeyT:'相位',Digit1:'僚机',Digit2:'对地',Digit3:'任务目标',KeyU:'僚机视角',KeyY:'观察残骸',Digit4:'专注'}
const display=c=>({ShiftLeft:'Shift',Space:'空格',ArrowUp:'↑',ArrowDown:'↓',ArrowLeft:'←',ArrowRight:'→',Comma:',',Period:'.'})[c]||c.replace(/^Key|^Digit/,'')
const reserved=/^(Key[GOPIMNVLK]|Slash|Enter|Escape|ShiftRight)$/
const valid=c=>typeof c==='string'&&!reserved.test(c)&&/^(Key[A-Z]|Digit[0-9]|Space|Tab|ShiftLeft|Arrow(Up|Left|Down|Right)|Comma|Period)$/.test(c)
export function bindings($,mode,ui){
 const root=$('#bindList'),note=$('#bindNote')
 let map={},labels={},selected,pending,storage,local=true
 const key=c=>display(map[c]||c)
 function read(){
  selected=pending=null
  labels={...names}
  if(mode())Object.assign(labels,{KeyQ:'左舵',KeyE:'右舵'})
  if(mode()===1)Object.assign(labels,{KeyW:'抬头',KeyS:'俯冲',KeyX:'加速',KeyZ:'减速'})
  if(mode()===2)Object.assign(labels,{ArrowUp:'抬头',ArrowDown:'俯冲'})
  storage='ninth.controls.1.'+mode()
  map=Object.fromEntries(Object.keys(labels).map(c=>[c,c]))
  try{
   const data=JSON.parse(localStorage.getItem(storage))
   const arr=Object.keys(labels).map(c=>data?.[c])
   if(data&&!data.Digit4)arr[Object.keys(labels).indexOf('Digit4')]=['Digit4','Digit5','Digit6','Digit7','Digit8','Digit9','Digit0','Period','Comma'].find(c=>!arr.includes(c))
   if(arr.every(valid)&&new Set(arr).size===arr.length)for(const c in labels)map[c]=data[c]
  }catch{local=false}
  draw()
 }
 function draw(message){
  note.textContent=message||(local?'点选动作再按新键，Esc 取消。':'仅本次会话有效')
  $('#exchange').hidden=!pending
  root.innerHTML=Object.entries(labels).map(([code,name])=>`<button data-bind="${code}" aria-pressed="${code===selected}">${name}<kbd>${code===selected?'…':key(code)}</kbd></button>`).join('')
 }
 function save(){
  try{localStorage.setItem(storage,JSON.stringify(map))}catch{local=false}
  selected=pending=null;draw(local?'已保存本套键位':'仅本次会话有效');ui()
 }
 root.onclick=e=>{
  const el=e.target.closest('[data-bind]')
  if(!el)return
  pending=null;selected=el.dataset.bind;draw('正在设置「'+labels[selected]+'」 · Esc 取消')
 }
 $('#resetKeys').onclick=()=>{for(const c in labels)map[c]=c;save()}
 $('#exchange').onclick=()=>{
  if(!pending)return
  ;[map[selected],map[pending]]=[map[pending],map[selected]];save()
 }
 function capture(e){
  if(!selected)return false
  e.preventDefault()
  if(e.repeat)return true
  pending=null
  if(e.code==='Escape'){selected=null;draw();return true}
  if(!valid(e.code)){draw('该键保留给界面或系统，请换一个键');return true}
  const other=Object.keys(map).find(c=>map[c]===e.code)
  if(other&&other!==selected){
   pending=other;draw(key(other)+' 已用于「'+labels[other]+'」');return true
  }
  map[selected]=e.code;save();return true
 }
 function translate(c){
  for(const action in map)if(map[action]===c)return action
  if(c in map)return ''
  

  return c
 }
 function hint(str){
  if(typeof str!=='string')return str
  return str.replace(/空格|\b(Tab|Shift|[ABCDEFHJQRSTUWXYZ])\b|[123](?=  (?:标记|解除)| (?:呼叫|请求|召回|打击|返回|回防))/g,c=>{
   if(c==='Z'&&mode()!==1)return key('KeyS')
   return key(c==='空格'?'Space':c==='Shift'?'ShiftLeft':c==='Tab'?c:Number(c)?'Digit'+c:'Key'+c)
  })
 }
 read()
 return {hint,key,read,capture,translate,cancel(){if(selected){selected=pending=null;draw()}}}
}
