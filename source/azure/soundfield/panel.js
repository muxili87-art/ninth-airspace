const key='ninth.strait.v1'
export function panel($){
 const tuning={gain:66,camera:65,assist:25}
 try{
  const saved=JSON.parse(localStorage.getItem(key))
  for(const k in tuning)if(Number.isFinite(saved?.[k])&&saved[k]>=(k==='assist'?0:20)&&saved[k]<=(k==='assist'?100:110))tuning[k]=Number(saved[k])
 }catch{}
 $('#assist').oninput=e=>{tuning.assist=Number(e.target.value);draw();save()}
 function save(){try{localStorage.setItem(key,JSON.stringify(tuning))}catch{$('#saved').textContent='仅本次有效'}}
 function draw(){
 $('#assistValue').textContent=tuning.assist?tuning.assist+'%':'关闭'
 $('#assist').value=tuning.assist
 for(const k of ['gain','camera'])$('#v'+k).value=$('#'+k).value=tuning[k]}
 for(const [k,label] of [['gain','鼠标灵敏度'],['camera','镜头跟随']]){
  const row=document.createElement('label')
  row.innerHTML=label+'<output id="v'+k+'"></output><input id="'+k+'" type="range" min="20" max="110">'
  $('#fields').append(row)
  $('#'+k).oninput=e=>{tuning[k]=+e.target.value;draw();save()}
 }
 $('#restore').onclick=()=>{Object.assign(tuning,{gain:66,camera:65});draw();save()}
 draw()
 return {tuning}
}
