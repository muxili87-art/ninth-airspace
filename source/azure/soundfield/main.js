import {plot} from './tactical.js'
import {readiness} from './wing.mjs'
import {holdTime} from './aim.mjs'
import {bindings} from './bindings.js'
import {reel,advanceReel,reelCamera} from './reel.js'
import {service} from './orders.mjs'
import {duration,endurance,scorebook} from './endless.mjs'
import {crest} from './swell.mjs'
import {controller,layout} from './budget.mjs'
import {conditions,operations} from './operations.mjs'
import {rotation,types} from './rotation.mjs'
import {roster} from './roster.mjs'
import {hangar} from './hangar.js'
import {campaign,ops} from './campaign.mjs'
import {briefing,debrief} from './briefing.js'
import {closest,coverStatus} from './convoy.mjs'
import {ladder} from './ladder.js'
import {logbook} from './career.mjs'
import {trim} from './mounts.mjs'
import {feedback} from './feedback.js'
import {direct,stick,mouse} from './director.mjs'
import {battle,launch,stepBattle} from './battle.mjs'
import {theatre} from './theatre.js'
import {skin} from './skin.js'
import {condensation} from './vapor.js'
import {spindrift} from './spindrift.js'
import {rig} from './rig.js'
import {wakes} from './wakes.js'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {archipelago} from './islands.js'
import {panel} from './panel.js'
import {advance,approach,clamp,wrap,ceiling} from './flight.mjs'
import {hud} from './hud.js'
import {burner} from './exhaust.js'
import {spectrum} from './spectrum.js'
import water from './sea.glsl'
import {cloudSampler} from './airflow.mjs'
import {clouds,lattice} from './clouds.js'
const $=s=>document.querySelector(s)
async function start(){
 const out=$('#world'),stage=out.parentElement,drawHud=hud($('#hud'))
 const renderer=new T.WebGLRenderer({canvas:out,antialias:true,powerPreference:'high-performance'})
 const scene=new T.Scene(),view=new T.PerspectiveCamera(53,1,.4,15000)
 const [model,cloud]=await Promise.all([
  new GLTFLoader().parseAsync(Uint8Array.from(atob(hullData[0]),v=>v.charCodeAt(0)).buffer,''),
  new T.TextureLoader().loadAsync('data:image/png;base64,'+hullData[1])])
 const plane=model.scene,sun=new T.DirectionalLight(0xffedd3,3.1),sky=new T.HemisphereLight(0xd6edff,0x446075,2.15)
 const rim=new T.DirectionalLight(0xb1d4ff,1.15);rim.position.set(-.7,.29,.6)
 scene.add(plane,sun,sky,rim)
 renderer.info.autoReset=false
 scene.fog=new T.FogExp2(0xacccda,.00053)
 // Compact sky environment for glossy aircraft skin.
 const env=document.createElement('canvas');env.width=256;env.height=128
 const ctx=env.getContext('2d'),grad=ctx.createLinearGradient(0,0,0,128)
 for(const [k,v] of [[0,'#628caa'],[.4,'#c4d4e2'],[.49,'#fff6dd'],[.52,'#566f85'],[1,'#0e202c']])grad.addColorStop(k,v)
 ctx.fillStyle=grad;ctx.fillRect(0,0,256,128)
 ctx.fillStyle='#fff';ctx.fillRect(41,23,49,7)
 const lighting=new T.CanvasTexture(env);lighting.mapping=T.EquirectangularReflectionMapping;lighting.colorSpace=T.SRGBColorSpace
 scene.environment=lighting;scene.environmentIntensity=1.7

 const n=512,field=new T.DataTexture(spectrum(n),n,n)
 field.wrapS=field.wrapT=T.RepeatWrapping;field.magFilter=T.LinearFilter;field.minFilter=T.LinearMipmapLinearFilter;field.generateMipmaps=true;field.needsUpdate=true
 const u={field:{value:field},cloudMap:{value:cloud},eyeRot:{value:new T.Matrix3()},lens:{value:new T.Vector2()},pos:{value:view.position},plane:{value:plane.position}}
 for(let k of ['clock','velocity','bank','heading','alt','aspect','day','budget','shift','coverBias'])u[k]={value:0}
 const land=archipelago(u);scene.add(land)
 const background=new T.Scene(),quad=new T.OrthographicCamera(-1,1,1,-1,0,1)
 const sea=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:u,depthWrite:false,depthTest:false,vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:water}))
 background.add(sea)
 const orders=operations()
 let deployment=1
 const volume=lattice(),samplers=conditions.map(c=>cloudSampler(volume.image,c)),density=f=>samplers[b.mode](f)
 const cloudpass=clouds(u,quad,volume)
 // Keep pixel-heavy sky and sea independent from the aircraft and instruments.
 const distant=new T.WebGLRenderTarget(1,1,{depthBuffer:false})
 const composite=new T.Scene()
 composite.add(new T.Mesh(sea.geometry,new T.ShaderMaterial({
  vertexShader:sea.material.vertexShader,depthWrite:false,depthTest:false,
  uniforms:{skySea:{value:distant.texture}},
  fragmentShader:'varying vec2 vUv; uniform sampler2D skySea;void main(){gl_FragColor=texture2D(skySea,vUv);}'
 })))
 const animate=rig(plane)
 let cover=0
 const illuminate=skin(plane,density,field),vapor=condensation(plane,volume)
 const seaState=spindrift(scene,u)
 const wake=wakes(scene)
 const flames=[-1,1].map(s=>burner(plane,s*2.8,.12,3.97,u.field))
 const oceanHeight=(x,z,t)=>crest(field,x,-z,t)
 const stageBattle=theatre(scene,plane,u)
 let f,b,day=1,detail=false,guide=stick(),hidden=false,running=false,resume=false,carry=0
 const auto=controller()
 let preset=0,quality=.84,previous=0,dirty=true,camYaw=0,camPitch=0,camRoll=0,heave=0,sway=0,frames=[],rate='–'
 const sound=feedback()
 const keys=new Set(),taps=new Set()
 const held=(...names)=>+names.some(n=>keys.has(n))
 let rightStart=null,zoom=0,returning=false,restoreFlight=false
 const pausedDeck=()=>!$('#tactical').hidden
 const focused=()=>running&&!b.respawn&&(keys.has('Digit4')||rightStart!=null&&performance.now()-rightStart>=holdTime)
 let edges=false,edge=0
 const layouts=['power','keys','mouse']
 let layoutMode=0
 try{layoutMode=Math.max(0,layouts.indexOf(localStorage.getItem('ninth.input')))}catch{}
 let keyboard=layoutMode!==2
 const binds=bindings($,()=>layoutMode,ui)
 $('#changeLayout').onclick=togglePilot
 $('#resumePilot').onclick=()=>toggle('#tuner')
 const pilotTip=()=>binds.hint(['W S 调速　E 抬头　Q 俯冲　A D 转向','W 抬头　S 俯冲　X Z 调速　A D 转向','鼠标引导　W S 调速　A D 转向'][layoutMode])
 function togglePilot(){
  layoutMode=(layoutMode+1)%3;keyboard=layoutMode!==2;binds.read()
  try{localStorage.setItem('ninth.input',layouts[layoutMode])}catch{}
  if(document.pointerLockElement)document.exitPointerLock()
  rightStart=null;zoom=0;keys.clear();taps.clear();edge=0;edges=false;guide=stick();guide.p=f.pitch
  ui()
 }
 const duty=service()
 const lab=panel($),career=logbook(),record=roster(),book=campaign(()=>record.zone.raids>=3,duty.qualified)
 const scores=scorebook()
 let introDeadline=0,cinema=false,still=matchMedia('(prefers-reduced-motion: reduce)').matches,reelSound=false,marathon=false
 let pool,trial=null,op=0,duel=false,drill=false,sector=false
 const menu=()=>!$('#briefing').hidden
 const airframes=[
  ['本机','',40,''],
  ['无人机','drone',29,'无尾短翼　 /　 航向平稳，抓住第一次交叉点射'],
  ['战斗机','line',33,'双垂尾　 /　 留意减速诱越，收油保持在它身后'],
  ['截击机','elite',39,'前翼与三角主翼　 /　 横切抢位，防备高空王牌俯冲'],
  ['轰炸机','heavy',71,'宽翼四发　 /　 优先拦截，舰炮削弱后再发射导弹']
 ]
 let inspect=0
 const buttons=airframes.map(([title],index)=>{
  const el=document.createElement('button');el.textContent=title
  el.onclick=()=>identify(index);$('#types').append(el);return el
 })
 function identify(index){
  inspect=index
  buttons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)))
  $('#trait').textContent=airframes[index][3]
  $('#intel .eyebrow').textContent='机型识别　 /　 0'+(index+1)+' — 05'
  $('#hangar').hidden=!!index
  dirty=true
 }
 identify(0)
 const garage=hangar($,record,i=>{identify(0);f=launch(i);dirty=true},i=>{trial=i;$('#briefing').hidden=true;deploy(0,true)})
 const deploy=(i,practice=false,training=false,domination=false)=>{sector=domination;drill=training;identify(0);duel=practice;op=i;deployment=orders.side(i);reset();play(true)}
 const rivals=ladder($,record,deploy)
 const board=briefing($,book,orders,deploy,i=>{
  day=conditions[orders.mode].day??ops[i].day;dirty=true
 })
 function restartReel(){
  ;({b,f}=reel(record.current));guide=stick();carry=0;day=1;watch=null;seaState.reset()
  $('#reelStage').textContent='01　 /　低空接近'
  dirty=true
 }
 function home(){
  if(b)play(false)
  trial=null;drill=duel=sector=marathon=false;op=0;hidden=detail=false
  $('#perf').hidden=true
  if(!$('#garage').hidden)$('#cancel').click()
  if(!$('#ladder').hidden)rivals.key({code:'Escape',preventDefault(){}})
  board.show(0);garage.refresh();identify(0)
  if(!sound.enabled()){
   reelSound=false;$('#frontSound').textContent='▶ 有声重播  ·  M'
  }
  cinema=true;$('#briefing').classList.add('cinema')
  $('#rankList').hidden=true
  $('#pilotTip').textContent=pilotTip()+binds.hint('　F 回平')
  $('#duty').textContent='日蚀涂装　 /　潮眼 '+duty.raids+'　猎隼 '+duty.hunts+(duty.qualified()?'　已解锁 · 作战中心':'　各击落 3 架')+(duty.local?'':'　仅本次有效')
  $('#topRun').textContent=scores.best.toLocaleString()
  $('#lastRun').textContent=scores.last?scores.last.score.toLocaleString()+'  /  '+duration(scores.last.time):'—'
  $('#localNote').textContent=scores.local?'本机挑战记录':'仅本次会话有效'
  $('#reelToggle').textContent=still?'播放演出':'暂停演出'
  restartReel();ui()
 }
 function leaveFront(){
  out.style.opacity='';cinema=false;$('#briefing').classList.remove('cinema')
  reset();board.show(Math.min(2,book.masks.filter(Boolean).length));ui()
 }
 function run(){
  if(cinema)leaveFront()
  if(!$('#garage').hidden)$('#cancel').click()
  if(!$('#ladder').hidden)rivals.key({code:'Escape',preventDefault(){}})
  $('#briefing').hidden=true
  marathon=true;trial=null;deploy(0,false,false,true)
 }
 function retire(){
  if(b.over){home();return}
  play(false);scores.update(b,true);b.over=true;ui()
 }
 $('#homePage').onclick=home
 $('#scramble').onclick=$('#returnRun').onclick=run
 $('#campaigns').onclick=leaveFront
 $('#garageLink').onclick=()=>{leaveFront();$('#assigned').click()}
 $('#ranks').onclick=()=>{
  const el=$('#rankList')
  el.hidden=!el.hidden
  el.innerHTML=scores.list.map((v,i)=>'<div>0'+(i+1)+'　'+v.score.toLocaleString()+' 分　·　'+v.kills+' 击落　·　'+duration(v.time)+'</div>').join('')||'首次出击后记录前五名'
 }
 $('#reelToggle').onclick=e=>{still=!still;e.currentTarget.textContent=still?'播放演出':'暂停演出';dirty=true}
 function toggleIntroSound(){
  reelSound=!reelSound
  if(reelSound){
   if(!sound.enabled()){sound.toggle();$('#sound').textContent='音效 开'}
   sound.unlock()
   if(!still){introDeadline=performance.now()+4000;restartReel()}
  }
  $('#frontSound').textContent=reelSound?'演出音效 开  ·  M':'▶ 有声重播  ·  M'
  dirty=true
 }
 $('#frontSound').onclick=toggleIntroSound
 $('#front').addEventListener('click',e=>{
  if(!reelSound&&!still&&!e.target.closest('button,a,input'))toggleIntroSound()
 })
 addEventListener('pagehide',()=>scores.update(b,false,true))
 function showBoard(){
  play(false)
  const back=b.rival
  const next=!sector&&!drill&&!duel&&b.over&&b.success?Math.min(2,op+1):op
  trial=null;sector=false;drill=false;duel=false;$('#perf').hidden=true;reset();board.show(next);garage.refresh();if(back)rivals.show();ui()
 }
 function ui(){
  $('#zoneRecord').textContent=record.zone.wins+' 胜 · 驻守 '+record.zone.best+' s · '+(record.zone.raids>=3?'◆ 破网先锋':'破网夺胜 '+record.zone.raids+' / 3')
  $('#cycle').textContent='换敌 '+binds.key('KeyR')
  $('#tactics').disabled=b.over
  if(cinema)$('#pilotTip').textContent=pilotTip()+binds.hint('　F 回平')
  $('#pilot').textContent=['键盘 Ⅰ O','键盘 Ⅱ O','鼠标 O'][layoutMode]
  $('#lock').hidden=keyboard
  $('footer aside').textContent=pilotTip()
  $('#desc').textContent=pilotTip()+binds.hint('。F 回平，Shift 加力，按 O 循环切换驾驶方式。')+(keyboard?'轻点微调，松手保持角度，鼠标只开火。':'主动向青圈移动时微调，开火不接管方向。')
  $('#lock').textContent=edges?'关闭边转 L':document.pointerLockElement?'释放鼠标 L':'锁鼠标 L'
  
  
  $('#start').textContent=b.endless&&b.over?'主界面 ↵':b.over?(b.rival?'王牌榜 ↵':'战役 ↵'):running?'暂停 P':b.time?'继续 P':'出击 ↵'
  $('#hint').hidden=menu()||pausedDeck()||running||!$('#help').hidden||!$('#tuner').hidden
  if(b.over&&!b.endless&&(b.rival||b.zone))record.finish(b)
  if(b.over&&!b.zone&&!b.duel&&!b.drill){book.finish(b);career.finish(b);orders.finish(b);record.finish(b)}
  if(!$('#tuner').hidden)$('#log').innerHTML=career.summary()
  $('#hint').innerHTML=b.over?debrief(b):'已暂停　·　按 P 继续'
  if(b.endless&&b.over)$('#hint').innerHTML='<strong>'+(b.endless.record?'刷新纪录':'返航完成')+'　'+Math.floor(b.score).toLocaleString()+' 分</strong><br>'+duration(b.time)+'　击落 '+b.kills+'　阵亡 '+b.deaths+'　守住 '+b.endless.won+' 轮<br>潮眼 '+b.endless.raids+'　猎隼 '+b.endless.hunts+'　 /　累计各 3 架解锁日蚀<br>最高分 '+scores.best.toLocaleString()+'　'+(scores.local?'已存本机':'仅本次有效')+'<br>Enter 主界面　·　N 再战'
  $('#restart').hidden=!!b.endless&&!b.over
  $('#map').textContent=b.endless?(b.over?'主界面':'返航结算'):b.over?'战役':'返回战役'
  $('#strike').hidden=!b.zone
  $('#commandWing').hidden=!!b.rival
  $('#skim').hidden=!sector&&op===0&&b.mode!==1;$('#thermal').hidden=op!==2
  $('#skim').textContent=(sector?(returning?'解除归队':'归队'):op===0?'压低':op===1?'归队':'掠海')+' '+binds.key('KeyB')
  $('header em').textContent=b.endless?'无尽前线　/　5 对 5':trial?types[trial].name+'　/　试飞':sector?'航母争夺　/　5 对 5':b.drill?'护航演练　/　60 秒':b.rival?'海峡王牌　/　'+b.rival.name:b.duel?'追击与反杀　/　练习':'0'+(op+1)+'　/　'+ops[op].title+' · '+ops[op].type
  $('#detail').classList.toggle('active',detail)
  $('#changeLayout').textContent=['键盘 Ⅰ ⇆ O','键盘 Ⅱ ⇆ O','鼠标 ⇆ O'][layoutMode]
  $('#tune').classList.toggle('active',!$('#tuner').hidden)
  $('#sun').textContent=day?'落日':'白昼'
  $('#quality').textContent=['自动','流畅','精细'][preset]+' '+rate+' FPS'
  dirty=true
 }
 function play(v){
  if(!v&&b?.endless)scores.update(b,false,true)
  if(v)sound.unlock()
  if(!v){edges=false;edge=0}
  if(!v&&document.pointerLockElement)document.exitPointerLock()
  if(!v)sound.update(b,false,f)
  rightStart=null;zoom=0;running=v;keys.clear();taps.clear();frames=[];auto.clear();previous=0;ui()
 }
 function reset(){
  returning=false
  seaState.reset();f=launch(trial??record.current);b=battle(op,book.masks,duel?.name ? 0 : orders.mode,deployment,duel,sector);b.drill=drill;day=conditions[b.mode].day??ops[op].day;carry=0
  if(sector){pool??=rotation();b.rotation=pool;b.baseJet=record.current;b.zone.rotations=[]}
  if(marathon){endurance(b);b.endless.best=scores.best}
  camYaw=f.h;camPitch=camRoll=heave=sway=0
  detail=hidden=false;guide=stick();play(false)
 }
 function startMatch(){if(b.over){if(b.endless)home();else showBoard();return}play(!running)}
 function toggle(id){
  if(id==='#tuner'){
   binds.cancel()
   $('#tuner article').scrollTop=0
  }
  const el=$(id)
  if(el.hidden){resume=running;el.hidden=false;play(false)}
  else{el.hidden=true;play(resume)}
 }
 const toggleHelp=()=>toggle('#help')
 function fallback(){
  if(!running||edges)return
  edges=true;edge=0;b.notice='未能锁定 · 靠左右边缘持续转向，L 关闭';b.until=b.time+4;ui()
 }
 function lockMouse(){
  if(keyboard)return
  if(document.pointerLockElement){document.exitPointerLock();return}
  if(edges){edges=false;edge=0;ui();return}
  if(b.over)return
  if(!running)play(true)
  if(!out.requestPointerLock)return fallback()
  try{out.requestPointerLock()?.catch(fallback)}catch{fallback()}
 }
 function closeDeck(resumeFlight=restoreFlight){
  $('#tactical').hidden=true;play(resumeFlight)
 }
 function openDeck(){
  if(b.over||menu()||!$('#tuner').hidden||!$('#help').hidden)return
  restoreFlight=running;$('#tactical').hidden=false;play(false)
  const q=readiness(b,f),k=binds.key
  plot(b,f,$('#scope'),$('#bearing'))
  $('#backPilot').textContent=(restoreFlight?'继续飞行':'返回暂停')+'　Esc'
  $('#supportKey').textContent=k('Digit1')
  $('#supportTitle').textContent=q.recall?'召回僚机':q.defend?'请求掩护':'呼叫增援'
  $('#supportText').textContent=q.reason?q.reason+(b.rival||b.respawn||b.radio>b.time?'。':'。用 '+k('Tab')+' 盯住敌机，接近后再呼叫。'):q.recall?b.task.name+'正在'+(b.task.defend?'掩护你':'夹击目标')+'。点击召回，恢复编队。':q.defend?'有追兵咬尾，点击让附近僚机回防。':'点击派附近僚机夹击当前敌机。再次下令可召回。'
  $('#supportNow').disabled=!!q.reason
  $('#homeNow').disabled=!b.zone||!!b.respawn
  $('#homeTitle').textContent=returning?'解除自动归队':'自动归队'
  $('#homeKey').textContent=k('KeyB')
  $('#homeText').textContent=b.respawn?'等待复飞。':!b.zone?'自动归队仅在航母争夺和无尽前线可用。':returning?'点击恢复手动驾驶。归队巡逻期间不计个人占点。':'点击返回航母并巡逻。手动转向、俯仰或加力可接管。飞行中也可按住 '+k('KeyB')+' 临时归队。'
  $('#aimSteps').textContent=k('Tab')+' 盯敌　→　自己转向青色提前量圈　→　按住右键或 '+k('Digit4')+' 放大微调　→　金圈时左键点射。短按右键发导弹。辅助只在主动修正后轻补俯仰，不代替转向。'
  $('#deckHelp').textContent=b.endless?'归队不结束挑战。返航结算将保存本次成绩并结束飞行。':'按 G 设置键位与辅助，Alt 或 Esc 关闭面板。'
  $('#endNow').hidden=!b.endless
  $('#deckAssist').value=lab.tuning.assist;$('#deckValue').textContent=$('#assistValue').textContent
  guide.intent=0;guide.override=false
  $('#commandDeck').scrollTop=0
 }
 $('#deckAssist').oninput=e=>{
  $('#assist').value=e.target.value;$('#assist').dispatchEvent(new Event('input'))
  $('#deckValue').textContent=$('#assistValue').textContent
 }
 $('#backPilot').onclick=()=>closeDeck()
 $('#supportNow').onclick=()=>{closeDeck(true);taps.add('Digit1')}
 $('#homeNow').onclick=()=>{returning=!returning;closeDeck(true)}
 $('#endNow').onclick=()=>{closeDeck(false);retire()}
 $('#tactical').onclick=e=>{if(e.target===$('#tactical'))closeDeck()}
 const actions={tactics:openDeck,map:()=>{
  if(b.endless){retire();return}
  if(!b.over&&b.time>0&&!confirm('返回战役将放弃当前架次，已结算的勋章保留。'))return
  showBoard()
 },pilot:togglePilot,lock:lockMouse,sound:()=>{$('#sound').textContent=sound.toggle()?'音效 开':'音效 关'},start:startMatch,detail:()=>{detail=!detail},
  tune:()=>toggle('#tuner'),done:()=>toggle('#tuner'),restart:()=>{if(b.endless&&!b.over)return;reset();play(true)},
  sun:()=>{day=1-day;},quality:()=>{preset=(preset+1)%3;quality=[.84,.52,1][preset];frames=[];auto.reset()},
  full:()=>document.fullscreenElement?document.exitFullscreen():$('main').requestFullscreen?.(),manual:toggleHelp,close:toggleHelp}
 for(let [id,fn] of Object.entries(actions))$('#'+id).onclick=e=>{
  if(!$('#help').hidden&&id!=='close'&&id!=='manual')return
  if(!$('#tuner').hidden&&!['done','tune'].includes(id))return
  fn();ui();e.currentTarget.blur()
 }
 const weapons={Digit3:"priority",Digit2:'strike',Digit1:'command',Space:'dodge',KeyJ:'missile',KeyC:'flare',KeyT:'thermal',KeyR:'cycle',KeyB:'skim'}
 const controls=['Digit4','KeyH','KeyY','KeyU','KeyX','KeyZ','KeyW','KeyA','KeyS','KeyD','KeyQ','KeyE','ArrowRight','ArrowLeft','ArrowUp','ArrowDown','ShiftLeft','ShiftRight',...Object.keys(weapons)]
 function press(code){
  if(b.over||b.respawn||!$('#help').hidden||!$('#tuner').hidden)return
  if(!running)play(true)
  keys.add(code);if(weapons[code])taps.add(code)
 }
 for(const [code,name] of Object.entries(weapons)){
  if(code==='Digit3')continue
  const el=$(code==='Digit1'?'#commandWing':'#'+name)
  el.onpointerdown=e=>{e.preventDefault();el.setPointerCapture(e.pointerId);press(code)}
  el.onlostpointercapture=()=>keys.delete(code)
  el.onclick=e=>{if(e.detail===0){press(code);keys.delete(code)}}
 }
 addEventListener('keydown',e=>{
  const alt=e.code==='AltLeft'||e.code==='AltRight'
  if(pausedDeck()){
   if(e.repeat)return
   if(alt||e.code==='Escape'){e.preventDefault();closeDeck()}
   else if(e.code==='KeyG'){closeDeck();actions.tune()}
   else if(binds.translate(e.code)==='Digit1')$('#supportNow').click()
   else if(binds.translate(e.code)==='KeyB')$('#homeNow').click()
   return
  }
  if(alt&&!menu()&&!e.repeat&&$('#tuner').hidden&&$('#help').hidden){e.preventDefault();openDeck();return}
  if(e.metaKey||e.altKey||e.ctrlKey)return
  if(!$('#tuner').hidden){
   if(binds.capture(e)||e.repeat)return
   if(e.code==='KeyG'||e.code==='Escape')actions.tune()
   if(e.code==='KeyO')togglePilot()
   return
  }
  if(menu()){
   if(e.repeat)return
   if(cinema&&e.code==='KeyM'){toggleIntroSound();return}
   if(cinema&&e.code==='KeyG'){actions.tune();return}
   if(e.code==='Digit8'||cinema&&['Enter','Space'].includes(e.code)){e.preventDefault();run();return}
   if(cinema){
    if(!/^(Digit[1-7]|KeyH|KeyV|Escape)$/.test(e.code))return
    leaveFront();if(e.code==='Escape')return
   }else if(e.code==='Escape'&&$('#garage').hidden&&$('#ladder').hidden){home();return}
   if(!rivals.key(e)&&!garage.key(e))board.key(e);return}
  if(!e.repeat&&$('#help').hidden&&e.code==='KeyG'){actions.tune();return}
  const code=binds.translate(e.code)
  if(e.code==='Tab'||e.code==='Space'||e.code.startsWith('Arrow'))e.preventDefault()
  if(code.startsWith('Arrow')||code==='Space')e.preventDefault()
  if(code==='Tab'&&running&&$('#help').hidden&&!b.over){e.preventDefault();if(!e.repeat&&!b.respawn)taps.add('Tab');return}
  if(e.repeat)return
  if(code==='Slash'||!$('#help').hidden&&code==='Escape'){toggleHelp();return}
  if(!$('#help').hidden)return
  
  if(controls.includes(code)){press(code);return}
  if(code==='KeyO'){togglePilot();return}
  if(code==='KeyI')$('#perf').hidden=!$('#perf').hidden
  if(code==='KeyK'&&!b.respawn)hidden=!hidden
  if(code==='KeyL')lockMouse()
  if(code==='KeyF'){returning=false;guide=stick();b.focus=0;b.mark=null}
  const id={KeyM:'sound',KeyP:'start',Enter:'start',KeyN:'restart',KeyV:'detail'}[code]
  if(id&&(!b.over||code==='Enter'||code==='KeyN'))actions[id]()
  if(code==='Escape'&&running)play(false)
  ui()
 })
 addEventListener('keyup',e=>{const c=binds.translate(e.code);keys.delete(c)})
 addEventListener('blur',()=>{if(running)play(false)})
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&running)play(false);if(document.hidden&&cinema)sound.update(b,false,f)})
 stage.oncontextmenu=e=>e.preventDefault()
 stage.addEventListener('mousedown',e=>{if(e.button===1)e.preventDefault()})
 document.addEventListener('pointerlockchange',()=>{
  $('#lock').textContent=document.pointerLockElement?'释放鼠标 L':'锁鼠标 L'
 })
 document.addEventListener('pointerlockerror',fallback)
 stage.onmouseleave=()=>edge=0
 stage.onmousemove=e=>{
  edge=0
  if(keyboard||!running||b.respawn||watch||(e.buttons&4)||e.target!==out)return
  if(edges)edge=e.offsetX<stage.clientWidth*.055?-1:e.offsetX>stage.clientWidth*.945?1:0
  if(Math.abs(e.movementX)+Math.abs(e.movementY)>6)b.focus=0
  mouse(guide,f,lab.tuning.gain*(guide.precision??1),e.movementX,e.movementY,stage.clientHeight)
 }
 // Mouse buttons can overlap. Pointerdown alone misses the second button.
 stage.onmousedown=e=>{
  if(b.over||b.respawn||!$('#help').hidden||!$('#tuner').hidden||e.button===1)return
  if(!running)play(true)

  if(e.button===2)rightStart=performance.now()
  if(e.button===0){keys.add('MouseGun');taps.add('MouseGun')}
 }
 addEventListener('mouseup',e=>{if(e.button===0)keys.delete('MouseGun');if(e.button===2){
   if(rightStart!=null&&running&&!b.respawn&&performance.now()-rightStart<holdTime)taps.add('KeyJ')
   rightStart=null
  }})
 stage.addEventListener('wheel',e=>{
  if(keyboard||e.ctrlKey||e.metaKey||b.over||b.respawn||!$('#help').hidden||!e.deltaY)return
  e.preventDefault()
  const magnitude=e.deltaMode?1:Math.min(1,Math.abs(e.deltaY)/70)
  f.throttle=clamp(f.throttle-Math.sign(e.deltaY)*magnitude*.075,0,1)
  dirty=true
 },{passive:false})
 new ResizeObserver(()=>{if(inspect&&innerWidth<=820)identify(0);dirty=true}).observe(stage)
 const pivot=new T.Vector3()
 let watch=null
 function observe(){
  if(keys.has('KeyY')&&b.lastWreck!=null&&running&&!b.respawn&&!b.incoming){
   const wreck=b.pieces.find(p=>p.source===b.lastWreck&&!p.side)||
    b.effects.find(e=>e.source===b.lastWreck&&e.main&&e.max-e.life<1.85)
   if(wreck)return wreck
  }
  if(b.incoming||!keys.has('KeyU')||!running||b.respawn||b.rival)return null
  if(b.op!==1)return b.bots.find(q=>q.hp&&!q.team&&q.id===b.lastWing)||b.bots.find(q=>q.hp&&!q.team&&!q.distress)
  if(watch&&b.ships.includes(watch))return watch
  return b.payloads[0]?.ship||b.ships.reduce((a,s)=>Math.abs(s.z-f.z)<Math.abs(a.z-f.z)?s:a)
 }
 function camera(dt){
  const yaw=f.h+f.yaw*.21,pitch=f.pitch
  camYaw=dt===0&&f.time>0?camYaw:dt?camYaw+wrap(yaw-camYaw)*-Math.expm1(-dt*(4+lab.tuning.camera*.13)):yaw
  camPitch=dt===0&&f.time>0?camPitch:dt?approach(camPitch,pitch,4+lab.tuning.camera*.13,dt):pitch
  camRoll=dt===0&&f.time>0?camRoll:dt?approach(camRoll,-f.roll*.18,4,dt):0
  const aspect=stage.clientWidth/stage.clientHeight
  zoom=running?approach(zoom,focused()&&!watch?1:0,13,dt):0
  view.aspect=aspect;view.fov=55-17*zoom+9*f.boost+6*b.dash+clamp((1.44-aspect)*13,0,14)
  view.updateProjectionMatrix()
  const arm=((detail?34:47)+3*f.boost)*Math.max(1,1.32/aspect)
  const angle=camPitch-(detail?.54-.222*zoom:.318)
  view.position.set(f.x-arm*Math.sin(camYaw)*Math.cos(angle),Math.max(4,f.y-arm*Math.sin(angle)),f.z+arm*Math.cos(camYaw)*Math.cos(angle))
  view.position.y=Math.max(view.position.y,ceiling(view.position.x,view.position.z)+3)
  // Spring lag comes from integrated gust velocity and bank load.
  heave=approach(heave,clamp(.26*f.up-.44*(f.load-1),-1.5,1.5),5,dt)
  sway=approach(sway,clamp(.32*f.slip-.33*f.rr,-1.2,1.2),4,dt)
  pivot.copy(plane.position)
  pivot.y-=heave
  pivot.x-=Math.cos(camYaw)*sway
  pivot.z-=Math.sin(camYaw)*sway
  view.lookAt(pivot)
  view.rotateX((detail?.115+.067*zoom:.182-.163*clamp((25-f.y)/18,0,1))*(1+.13*zoom));view.rotateZ(camRoll)
  const kick=.005*b.shock+.013*b.flash+.018*b.gun
  view.rotateX(kick*Math.sin(f.time*89));view.rotateY(kick*.62*Math.sin(f.time*108))
  watch=observe()
  if(watch?.course!=null){
   const c=Math.cos(watch.course),s=Math.sin(watch.course)
   const age=watch.age+(watch.main?watch.max-watch.life:0)
   const r=48+Math.min(40,age*7)
   view.position.set(watch.x+r*(c-.46*s),watch.y+14+Math.min(24,age*4),watch.z+r*(s+.46*c))
   view.position.y=Math.max(view.position.y,ceiling(view.position.x,view.position.z)+8)
   view.lookAt(watch.x,watch.y+(watch.main?10:4),watch.z)
   view.fov=52;view.updateProjectionMatrix()
  }else if(watch?.kind==='ally'){
   const side=watch.side*11,arm=45
   view.position.set(watch.x-arm*Math.sin(watch.h)+side*Math.cos(watch.h),
     watch.y+15-arm*Math.sin(watch.pitch),watch.z+arm*Math.cos(watch.h)+side*Math.sin(watch.h))
   view.position.y=Math.max(view.position.y,ceiling(view.position.x,view.position.z)+8)
   view.lookAt(watch.x+44*Math.sin(watch.h),watch.y+44*Math.sin(watch.pitch)+4,watch.z-44*Math.cos(watch.h))
   view.rotateZ(-watch.roll*.18)
   view.fov=53;view.updateProjectionMatrix()
  }else if(watch){
   // A single camera looking across the formation from a chase aircraft.
   const side=watch.x<f.x?1:-1
   view.position.set(f.x+side*65,Math.max(98,f.y+38),f.z+32)
   view.position.y=Math.max(view.position.y,ceiling(view.position.x,view.position.z)+10)
   view.lookAt(watch.x,24,watch.z)
   view.fov=clamp(2*Math.atan2(watch.id===42?180:106,Math.hypot(view.position.x-watch.x,view.position.y-24,view.position.z-watch.z))*180/Math.PI,26,72)
   view.updateProjectionMatrix()
  }
  if(cinema)reelCamera(view,b,f)
  else if(menu()){
   view.fov=40
   const r=airframes[inspect][2]*Math.max(1,1.66/aspect)*(inspect&&innerHeight<660?1.15:1)
   if(inspect)view.position.set(f.x-r*.38,f.y+r*.73,f.z-r*.67)
   else view.position.set(f.x-r*.57,f.y+r*.315,f.z+r*.78)
   view.lookAt(plane.position)
   view.updateProjectionMatrix()
   view.projectionMatrix.elements[8]=-.38
   view.projectionMatrixInverse.copy(view.projectionMatrix).invert()
  }
  view.updateMatrixWorld()
  u.eyeRot.value.setFromMatrix4(view.matrixWorld)
  u.lens.value.set(2/view.projectionMatrix.elements[0],2/view.projectionMatrix.elements[5])
 }
 function render(dt){
  const w=stage.clientWidth,h=stage.clientHeight
  const [x,y,farW,farH]=layout(w,h,devicePixelRatio,quality)
  distant.setSize(farW,farH)
  if(out.width!==x||out.height!==y)renderer.setSize(x,y,false)
  plane.position.set(f.x,f.y,f.z)
  plane.rotation.set(trim(f),-f.h,-f.roll,'YXZ')
  plane.userData.paint=f.type===3?4:f.type===4?5:book.paint>=4?book.paint+2:book.paint;plane.userData.ace=f.type<3&&record.mastered(f.type)
  plane.userData.shot=b.muzzle&&f.hp?b.muzzle.side*Math.max(0,1-(b.time-b.muzzle.time)/.064)**2:0
  animate(f)
  const weather=conditions[menu()&&!cinema?orders.mode:b.mode]
  f.deck=weather.shift;u.shift.value=weather.shift;u.coverBias.value=weather.cover
  scene.fog.density=.00053+weather.cover*.006
  cover=illuminate(f,day,quality<.65)??cover;vapor(f,day,quality<.65)
  camera(dt)
  land.userData.update(view.position,quality,f.time,b.zone?.site)
  stageBattle(menu()&&!cinema?{...b,bots:[],ships:[],preview:airframes[inspect][1]}:b,f,y,quality<.65,watch,view)
  wake(f,plane,day,y,quality);seaState.draw(y)
  for(const [k,v] of Object.entries({clock:f.time,alt:f.y,velocity:f.v,bank:f.roll,heading:f.h,aspect:w/h,day,budget:quality}))u[k].value=v
  sun.position.set(190,day?62.5:100,-500);sun.color.set(day?0xffb372:0xffefd3)
  sky.intensity=menu()?1.94:day?1.18:2.1;scene.environmentIntensity=menu()?2.15:day?1.16:1.72
  scene.fog.color.set((menu()?orders.mode:b.mode)===1?(day?0xad998c:0x8199aa):day?0xd69d8a:0xa7c6d4)
  for(const flame of flames)flame(view,f,quality<.65)
  renderer.info.reset()
  renderer.setRenderTarget(distant)
  renderer.autoClear=false;renderer.render(background,quad)
  const veil=cloudpass(renderer,distant,preset)
  renderer.setRenderTarget(null);renderer.clear()
  renderer.render(composite,quad)
  renderer.render(scene,view)
  if(veil)renderer.render(veil,quad)
  out.classList.toggle('thermal',b.thermal>0)
  sound.update(b,running||cinema&&reelSound&&!still&&!document.hidden,f,view.matrixWorld.elements)
  drawHud(f,view,guide,hidden||menu(),b,watch,binds.hint)
  if(b.zone){
   const q=b.zone.site,key=$('#strike')
   key.disabled=!q.hp
   const label=!q.hp?'雷达已毁':(q.selected?'空战 ':'对地 ')+binds.key('Digit2')
   if(key.textContent!==label)key.textContent=label
   key.classList.toggle('active',q.selected)
  }
  if(cinema){
   const label='0'+(['低空接近','搜索目标','锁定完成','武器离架','弹载追踪','目标击毁'].indexOf(b.reel.stage)+1)+'　 /　'+b.reel.stage
   if($('#reelStage').textContent!==label)$('#reelStage').textContent=label
   return
  }
  const cmd=$('#commandWing')
  const caption=b.task?'召回 '+binds.key('Digit1'):b.radio>b.time?'增援冷却 '+Math.ceil(b.radio-b.time)+'s':(b.hunter?.hp?'掩护 ':'增援 ')+binds.key('Digit1')
  if(cmd.textContent!==caption)cmd.textContent=caption
  cmd.classList.toggle('active',!!b.task||!!b.hunter?.hp&&b.radio<=b.time)
  const left=Math.ceil(b.remaining)
  for(const [id,value] of [['blue','击落  '+b.kills],['red',(b.endless?'挑战  ':'战绩  ')+Math.floor(b.score)],['time',b.endless?'∞ '+duration(b.time):String(Math.floor(left/60)).padStart(2,'0')+':'+String(left%60).padStart(2,'0')]]){
   const el=$('#'+id);if(el.textContent!==value)el.textContent=value
  }
  for(const [id,title,timer] of [['dodge','急闪',b.evade?Math.ceil(b.evade)+'s':'空格'],['thermal','相位',b.charge>=1?'T':Math.floor(100*b.charge)+'%'],['missile','导弹',b.missile?Math.ceil(b.missile)+'s':'右键'],['flare','干扰',b.flare?Math.ceil(b.flare)+'s':'C']]){
   const el=$('#'+id),v=title+' '+binds.hint(timer);if(el.textContent!==v)el.textContent=v
   el.classList.toggle('active',id==='missile'?(b.zone?.site.selected?b.zone.site.lock:b.lock)>=1&&!b.missile:id==='thermal'?b.charge>=1:id==='dodge'?b.dash>0:(b.incoming>0||b.op===1&&!coverStatus(closest(b),f))&&!b.flare)
  }
 }
 function frame(t){
  const dt=previous?(t-previous)*.001:0;previous=t
  if(cinema&&!still&&!document.hidden){
   if(!reelSound||sound.ready()||performance.now()>introDeadline)carry+=Math.min(.09,dt)
   while(carry>=1/120){
    carry-=1/120
    if(advanceReel(b,f,1/120)){restartReel();break}
   }
   const fade=b.reel.hit?Math.max(0,(b.time-b.reel.hit-1.66)/.39):Math.max(0,1-b.time/.32)
   out.style.opacity=String(1-.96*fade)
   dirty=true
  }
  if(running){
   const input={keyboard,assist:lab.tuning.assist,zoom:focused(),gas:layoutMode===1?held('KeyX')-held('KeyZ'):held('KeyW','KeyX')-held('KeyS','KeyZ'),boost:held('ShiftLeft','ShiftRight'),rudder:layoutMode===0?0:held('KeyE')-held('KeyQ'),
    bank:held('KeyD','ArrowRight')-held('KeyA','ArrowLeft'),
    pitch:layoutMode===0?held('KeyE','ArrowUp')-held('KeyQ','ArrowDown'):keyboard?held('KeyW','ArrowUp')-held('KeyS','ArrowDown'):held('ArrowUp')-held('ArrowDown')}
   if(returning&&(input.bank||input.pitch||input.rudder||input.boost||input.gas||input.zoom||keys.has('KeyB')||guide.intent>0||taps.has('Tab')||taps.has('Digit3'))){returning=false;ui()}
   guide.latch=returning;guide.zoom=zoom;guide.assist=input.assist
   carry+=Math.min(dt,.15)
   while(carry>=1/120&&!b.over){
    const step=1/120;carry-=step
    const ctrl={...input,mark:taps.has('Tab')}
    for(const code in weapons)ctrl[weapons[code]]=keys.has(code)||taps.has(code)
    if(returning)ctrl.skim=true
    ctrl.gun=keys.has('KeyH')||taps.has('KeyH')||keys.has('MouseGun')||taps.has('MouseGun')
    for(const k of ['Digit3','Digit1','Digit2','Space','KeyR','KeyT','KeyC'])ctrl[weapons[k]]=taps.has(k)
    taps.clear()
    if(!b.respawn&&edge&&edges)guide.h=wrap(f.h+edge*.31)
    if(!b.respawn)direct(guide,f,ctrl,b,step)
    if(!b.respawn){
     let floor=seaState.clearance(f)
     for(const ship of b.ships){
      if(!ship.hp)continue
      const big=ship===b.ships[2]
      const dx=f.x-ship.x,dz=f.z-ship.z
      if(Math.abs(dx)+Math.abs(dz)>520)continue
      const side=Math.abs(dx*Math.cos(ship.h)+dz*Math.sin(ship.h))
      const along=Math.abs(dx*Math.sin(ship.h)-dz*Math.cos(ship.h))
      floor=Math.max(floor,(big?75:41)-Math.max(0,side-(big?47:19),along-(big?181:82))*.87)
     }
     f.wind=-b.side*conditions[b.mode].wind
     advance(f,ctrl,step,floor,density(f))
     seaState.step(f,step,quality<.65)
    }else f.time+=step
    const dead=b.respawn
    stepBattle(b,f,ctrl,step,density,oceanHeight)
    if(!dead&&b.respawn){
     returning=false;rightStart=null;zoom=0;ui()
     keys.clear();taps.clear();hidden=false
     guide=stick()
    }
    if(dead&&!b.respawn){f.time=b.time;camYaw=f.h;camPitch=camRoll=heave=sway=0;seaState.reset();ui()}
   }
   if(b.endless){duty.sync(b);scores.update(b)}
   if(b.over){play(false);hidden=false}
  }
  if(running||cinema&&!still&&!document.hidden){
   if(dt>0&&dt<.4)frames.push(dt)
   if(frames.length>=30){
    const sample=auto.observe(frames)
    rate=Math.round(sample.fps)
    if(!preset)quality=sample.quality
    const info='机体 '+out.width+'×'+out.height+'　海面 '+distant.width+'×'+distant.height+'　云层 '+cloudpass.width+' px'
    $('#quality').title=info+' · 按 I 查看性能'
    if(!$('#perf').hidden)$('#perf').textContent=info+'\n帧时 P95  '+sample.p95.toFixed(1)+' ms　绘制 '+renderer.info.render.calls+' 次'
    frames=[]
    $('#quality').textContent=['自动','流畅','精细'][preset]+' '+rate+' FPS'
   }
  }
  if(dirty||running){render(running||cinema&&!still?Math.min(.1,dt||.016):0);dirty=false}
  requestAnimationFrame(frame)
 }
 function battleSnapshot(){return JSON.parse(JSON.stringify(b))}
 reset()
 home()
 if(location.hash==='#test')window.testFlight=()=>({...f,audio:sound.status(),zoom,returning,fov:view.fov,keyboard,layoutMode,cinema,watching:watch?.course!=null,tuning:lab.tuning,guide,battle:battleSnapshot(),cover,drops:seaState.particles.length,hits:seaState.hits,quality,running,farWidth:distant.width,cloudWidth:cloudpass.width,calls:renderer.info.render.calls,triangles:renderer.info.render.triangles})
 render(0);$('#loading').hidden=true;requestAnimationFrame(frame)
}
start().catch(err=>{console.error(err);$('#loading').textContent='无法加载试飞。请检查 WebGL2 硬件加速和资源文件。'})
