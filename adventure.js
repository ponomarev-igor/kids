(() => {
'use strict';
const $ = id => document.getElementById(id);
const canvas = $('game'), ctx = canvas.getContext('2d');
const LEVELS = window.BukvikLevels, ROOMS = window.BukvikRooms||[], TRIALS=window.BukvikTrials||{}, KIT = window.BukvikGameKit;
const HEIGHT = 540, STEP = 1 / 120, H = 43, W = 15, SPEED = 320, STORAGE = 'bukvik-adventure-v1';
const clamp = (n,a,b) => Math.max(a, Math.min(b,n));
const toward = (n,t,d) => n < t ? Math.min(t,n+d) : Math.max(t,n-d);
const enemiesFor = e => (e||[]).map((v,j)=>({...v,safe:0,hidden:0,ox:v.x,hp:KIT.skins[v.type]?.hp||1,cycle:0,cooldown:.75+j*.17,aim:1,dive:0}));
const reactive=e=>e.type==='charger'||e.type==='shell'||e.type==='guardian';
const validSet = n => Array.isArray(n) ? n.filter(Number.isInteger).slice(0,4) : [];
const record=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
const list=v=>Array.isArray(v)?v:[];
const modeKey=gentle=>gentle?'walk':'adventure';
let saved = {furthest:0, last:0, totals:{}, done:[], unlocked:[], audio:true, auto:false, gentle:false, rooms:[], checkpoint:null};
try{const s=JSON.parse(localStorage.getItem(STORAGE));if(s && typeof s==='object') saved={...saved,...s,done:validSet(s.done),unlocked:Array.isArray(s.unlocked)?s.unlocked:[],totals:s.totals||{}};}catch{}
const stageIndex=(v,max=LEVELS.length-1)=>Number.isInteger(v)?clamp(v,0,max):0;
saved.furthest=stageIndex(saved.furthest);
saved.last=stageIndex(saved.last,saved.furthest);
saved.totals=record(saved.totals)?saved.totals:{};
saved.rooms=validSet(saved.rooms);saved.trials=validSet(saved.trials);
saved.gentle=saved.gentle===true;saved.audio=saved.audio!==false;saved.auto=saved.auto===true;
saved.modeLast=record(saved.modeLast)?saved.modeLast:{[modeKey(saved.gentle)]:saved.last};
saved.checkpoints=record(saved.checkpoints)?saved.checkpoints:{};
if(record(saved.checkpoint)&&Number.isInteger(saved.checkpoint.i)){
 const k=modeKey(saved.checkpoint.mode===true)+':'+saved.checkpoint.i;
 if(!(k in saved.checkpoints))saved.checkpoints[k]=saved.checkpoint;
}
const slot=(i=index)=>modeKey(saved.gentle)+':'+i;
function save(){try{localStorage.setItem(STORAGE,JSON.stringify(saved));}catch{}}
const keys = new Set(), physicalKeys = new Set(), touches = new Map();
const stick = $('stick'), stickDisc = $('stickDisc');
const portraitPhone = matchMedia('(pointer: coarse) and (max-width: 600px) and (orientation: portrait)');
const mobileStage = matchMedia('(pointer: coarse) and (max-height: 600px) and (orientation: landscape)');
let stickPointer=null, stickAxis=0, stickOrigin=null, rotateBlocked=false, touchJump=false;
let coach=null, coachStep=-1;
const PRACTICE_EDGE=354;
function resetStick(){
 const id=stickPointer;stickPointer=null;stickAxis=0;stickOrigin=null;
 stick.style.setProperty('--stick-x','0px');stick.style.setProperty('--stick-y','0px');
 stick.style.setProperty('--disc-x','0px');stick.style.setProperty('--disc-y','0px');
 stick.classList.remove('active');
 if(id!==null&&stick.hasPointerCapture?.(id))try{stick.releasePointerCapture(id);}catch{}
}
function refreshOrientation(){
 const blocked=portraitPhone.matches;
 if(blocked!==rotateBlocked)clearInputs();
 rotateBlocked=blocked;
 $('rotateGate').hidden=!blocked;
 $('gameShell').inert=blocked;
 document.body.classList.toggle('rotate-blocked',blocked);
}
function hold(key){if(keys.has(key))return true;for(const code of physicalKeys)if(keyName[code]===key)return true;for(const touch of touches.values())if(touch===key)return true;return false;}
const speedHeld = {left:'ArrowLeft',right:'ArrowRight',jump:'Space'};
let scene='landing', index=0, level, P, state, t=0, clock=0, cam=0, camY=0, vw=900, vh=540, scale=1, px=1, sw=900, sh=540, ox=0, oy=0, accum=0, oldTime=0, prevJump=false, cueNote=null, voice=null, buttonRegions=[], particles=[];
let focusLesson=-1, focusSince=0, cueStamp='', hudStamp='', sparkStamp='', reduced=false, room=null, shots=[], doorReady=false, charge=0, fireTime=-1, padActive=false, doorOffered=false, doorWait=-1;
try{reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;}catch{}
let voiceGeneration=0;
function audio(name, force=false){
 if((!saved.audio&&!force)||!name)return;
 const serial=++voiceGeneration;
 const spokenOnly={'ма':'ма','МА':'ма','jump-hint':'Нажми стрелку вверх, чтобы прыгнуть.','gentle-intro':'Барри пойдёт сам. Нажми жёлтую стрелку, когда нужно прыгнуть.','hint-letter':'Послушай и нажми на букву.','mode-help':'Цыплёнок — Барри идёт сам, а ты прыгаешь. Лев — управляешь Барри сам. Наушники — нажимай на буквы и слушай звуки.','sound-room':'Нажимай на буквы и слушай звуки.'};
 const plain=islandPhrases[name]??spokenOnly[name]??({intro:'',correct:''}[name]??name);
 const spoken=()=>{
  if(serial!==voiceGeneration||!plain||(!saved.audio&&!force)||!window.speechSynthesis||!window.SpeechSynthesisUtterance)return;
  const synth=window.speechSynthesis, choices=synth.getVoices(), ru=choices.find(v=>v.lang.toLowerCase().startsWith('ru'));
  if(choices.length&&!ru)return;
  try{const u=new SpeechSynthesisUtterance(plain.toLowerCase());u.lang='ru-RU';u.rate=.86;if(ru)u.voice=ru;synth.speak(u);return true;}catch{}
 };
 try{
  window.speechSynthesis?.cancel();
  if(islandPhrases[name]){voice?.pause?.();if(!spoken()&&name!=='isle-3')audio(islandItems[Number(name.at(-1))].letter,force);return;}
  if(spokenOnly[name]){voice?.pause?.();spoken();return;}
  if(!voice)voice=new Audio();else voice.pause();
  voice.src='audio/'+encodeURIComponent(name.length===1?name.toUpperCase():name)+'.mp3';
  voice.volume=.84;voice.play()?.catch(spoken);
 }catch{spoken();}
}
function feedback(x,y,color,amount=9){
  if(reduced) amount=3;
  for(let k=0;k<amount;k++) particles.push({x,y,vx:Math.cos(k*2.4)*(35+6*k),vy:-32-12*(k%6),a:.65+k*.025,color});
}
const choice = l=>l.kind==='choice'||l.kind==='review';
function solved(i){return state.lessons[i]?.done;}
function firstRequired(){return (level.lessons||[]).findIndex((_,i)=>!solved(i));}
function isGroundX(x,y){
 return level.platforms.some(p=>x>p[0]+5&&x<p[0]+p[2]-5&& Math.abs(y-p[1])<38);
}
function point(a){return Array.isArray(a)?a:[a.x,a.y];}
function init(n){
  index=stageIndex(n);level=LEVELS[index];
  const [x,y]=point(level.spawn);P={x,y,vx:0,vy:0,dir:1,ground:-1,coyote:0,jbuf:0,inv:0,shield:0};
  state={gems:new Set(),secrets:new Set(),check:new Set(),lessons:(level.lessons||[]).map(()=>({done:false,part:0,wrong:-1,tries:0})),ammunition:new Set(),spentObjects:new Set(),enemies:enemiesFor(level.enemies),checkpoint:[x,y],deaths:0,elapsed:0};
  cueNote=null;focusLesson=-1;cueStamp='';hudStamp='';sparkStamp='';coach=null;cam=0;camY=0;clock=0;particles=[];shots=[];charge=!saved.gentle&&index===0?1:0;doorReady=false;doorOffered=false;doorWait=-1;room=null;fireTime=-1;guided=null;readyPad=-1;seenPad=-1;prevJump=false;clearInputs();
  $('stageName').textContent=level.name;$('chapter').textContent='МИР 01 · ЭТАП '+String(index+1).padStart(2,'0');
  saved.last=index;saved.modeLast[modeKey(saved.gentle)]=index;save();updateHud();
}
function clearInputs(){resetStick();touchJump=false;keys.clear();physicalKeys.clear();touches.clear();for(const k of Object.keys(speedHeld)) $(k).classList.remove('active');prevJump=false;if(P) P.jbuf=0;}
const overlays={island:'island',landing:'landing',pause:'menu',map:'map',finish:'complete',sounds:'listenRoom'};
let guided=null, readyPad=-1, seenPad=-1;
const PASSES=[
 [[619,468,795,468],[1282,468,1520,468],[1819,468,2007,468]],
 [[557,468,783,449],[810,449,1014,468],[1144,468,1374,444],[1404,444,1644,468],[2019,468,2211,468]],
 [[491,468,544,402],[575,402,650,342],[709,342,804,277],[836,277,1063,269],[1084,269,1151,259],[1232,259,1332,194],[1400,194,1533,244],[1580,244,1680,310],[1756,310,1820,380],[1862,380,1935,468]],
 [[486,468,676,468],[1032,468,1234,468],[1614,468,1790,468],[1909,468,1930,396],[1973,396,2115,342],[2170,342,2260,284],[2350,284,2444,256]]
];
const LILIES=[[],[[748,449,103,22,'leaf'],[1340,444,105,22,'leaf']],[[1020,269,88,22,'leaf']],[]];
const initialFocus={island:'islandBack',landing:'play',pause:'resume',map:'mapClose',finish:'next',sounds:'listenBack'};
function show(next){
 if(scene==='play'&&next==='pause')storeCheckpoint(true);
 if(scene==='play'&&next!=='play'){voiceGeneration++;voice?.pause?.();window.speechSynthesis?.cancel();}
 if(scene==='island'&&next!=='island'){clearTimeout(islandMove);islandMove=null;}
 scene=next;for(const [name,id] of Object.entries(overlays)) $(id).hidden=name!==next;document.body.classList.toggle('playing',next==='play'||next==='pause'||next==='finish'||next==='map');document.body.classList.toggle('gentle',saved.gentle);document.body.classList.toggle('action-live',next==='play');if(next!=='play'){$('cue').hidden=true;$('door').hidden=true;$('answerRail').hidden=true;cueStamp='';answerStamp='';}if(next==='play')$('door').hidden=!doorReady;
 $('roomBack').hidden=!room;$('stages').hidden=!!room;clearInputs();
 if(!rotateBlocked)(next==='play'?canvas:$(initialFocus[next]))?.focus?.({preventScroll:true});
 updateCoach();
}
const coachCopy=[
 ['↔','Двигай джойстик','Потяни большим пальцем в сторону'],
 ['↑','Прыгни','Нажми жёлтую стрелку справа'],
 ['☄','Кинь искру','Нажми фиолетовую кнопку — ворота откроются'],
 ['✓','Теперь вперёд!','До флажка ты уже умеешь добраться']
];
function updateCoach(){
 if(coach&&!coach.walked&&Math.abs(P.x-coach.start)>=25){coach.walked=true;P.jbuf=0;}
 if(coach&&coach.until!==null&&clock>coach.until)coach=null;
 const step=scene==='play'&&mobileStage.matches&&!rotateBlocked&&coach?(coach.until!==null?3:!coach.walked?0:!coach.jumped?1:2):-1;
 if(step!==coachStep){
  if(step===2){charge=Math.max(1,charge);fireTime=Math.min(fireTime,clock-.25);updateHud();}
  coachStep=step;$('mobileCoach').hidden=step<0;$('coachSkip').hidden=step===3;
  $('stick').classList.toggle('coached',step===0);$('jump').classList.toggle('coached',step===1);$('spark').classList.toggle('coached',step===2);
  if(step>=0){const [icon,title,hint]=coachCopy[step];$('coachIcon').textContent=icon;$('coachTitle').textContent=title;$('coachHint').textContent=hint;}
 }
 if(coach&&coach.walked&&coach.jumped&&coach.threw&&coach.until===null){
  coach.until=clock+1.35;saved.mobileTutorial=true;save();
 }
}
function play(){
 if(mobileStage.matches&&!saved.gentle&&!room&&index===0&&!saved.mobileTutorial&&P.x<150&&!coach){
  coach={start:P.x,walked:false,jumped:false,threw:false,until:null};
  charge=Math.max(1,charge);
 }
 if(mobileStage.matches){const inset=Math.min(vw*.16,104/scale);cam=clamp(P.x-vw*.31,-inset,Math.max(-inset,level.width-vw+inset));}
 snapCameraY();show('play');$('inputNote').textContent='';paintControls();
}
function visualHint(s){return saved.gentle || !saved.audio || s.tries>=1 || clock-focusSince>5.8;}
function note(text,hint='',a=null,forTime=2.5){cueNote={text,hint,a,until:clock+forTime};}
function upgrade(s){if(s&&!saved.unlocked.includes(s)) {saved.unlocked.push(s);save();}}
function completeLesson(i){
  const l=level.lessons[i], s=state.lessons[i];s.done=true;
  const value=l.word||l.letter;upgrade(value);
  feedback(l.x,l.y-55,'#acf5a8',14);
  note(value+' · отлично!',firstRequired()<0?'Дорога открыта':'Продолжай путь',l.sound||value,1.55);storeCheckpoint(true);
}
function optionsFor(l){
  if(l.kind==='blend')return [...new Set(l.options||['М','А'])];
  return l.options||[l.letter,l.letter==='А'?'У':'А'];
}
function optAt(l,o,arr){return [l.x+(o-(arr.length-1)/2)*124,l.y-83];}
function expected(l,s){
  return l.kind==='blend' ? Array.from(l.word||'МА')[s.part] : l.letter;
}
function accept(i,o){
  if(scene!=='play'||rotateBlocked||i!==focusLesson||solved(i))return;
  const l=level.lessons[i], s=state.lessons[i], opts=optionsFor(l), pick=opts[o];if(!pick)return;
  if(pick!==expected(l,s)){
    s.wrong=clock+.65;s.wrongAt=o;s.tries++;
    note(s.tries>=2?'Слушай ещё раз':'Попробуй другую',s.tries>=2?'Повтори звук кнопкой справа':'Ничего не потеряно',l.kind==='blend'?expected(l,s):l.sound||l.letter,1.3);return;
  }
  if(l.kind==='blend' && s.part+1<Array.from(l.word||'МА').length){
    s.part++;storeCheckpoint(true);audio(pick);feedback(l.x,l.y-65,'#ffe395');note(pick+' + …','Теперь найди следующий звук',expected(l,s),.9);return;
  }
  completeLesson(i);
  audio(l.kind==='blend'?(l.word||'МА'):l.sound||l.letter);
}
function storeCheckpoint(allowSpawn=false){
 if(room||!state||(!allowSpawn&&!state.check.size))return;
 saved.checkpoint={i:index,mode:saved.gentle,point:[...state.checkpoint],g:[...state.gems],sec:[...state.secrets],check:[...state.check],done:state.lessons.map(s=>s.done),parts:state.lessons.map(s=>s.part),am:[...state.ammunition],objects:[...state.spentObjects],enemies:state.enemies.map(e=>e.hp),charge,shield:P.shield};
 saved.checkpoints[slot()]=saved.checkpoint;save();
}
function restoreCheckpoint(cp){
 if(cp?.i!==index||cp.mode!==saved.gentle||![...level.checkpoints,point(level.spawn)].some(([x,y])=>x===cp.point?.[0]&&y===cp.point?.[1]))return;
 state.checkpoint=cp.point.slice(0,2);
 [P.x,P.y]=state.checkpoint;
 P.inv=.75;cam=clamp(P.x-vw*.29,0,Math.max(0,level.width-vw));snapCameraY();
 state.gems=new Set(list(cp.g).filter(i=>level.gems[i]));
 state.secrets=new Set(list(cp.sec).filter(i=>level.secrets[i]));
 state.check=new Set(list(cp.check).filter(i=>level.checkpoints[i]));
 state.ammunition=new Set(list(cp.am).filter(i=>Number.isInteger(i)&&courseKit().fruit[i]));
 state.spentObjects=new Set(list(cp.objects).filter(i=>Number.isInteger(i)&&courseKit().objects[i]?.kind==='crate'));
 if(Array.isArray(cp.enemies))state.enemies.forEach((e,i)=>{if(Number.isInteger(cp.enemies[i]))e.hp=clamp(cp.enemies[i],0,e.hp);});
 state.lessons.forEach((a,i)=>{a.done=cp.done?.[i]===true;a.part=cp.parts?.[i]===1?1:0;});
 charge=clamp(Number(cp.charge)||0,0,6);P.shield=cp.shield?1:0;updateHud();
}
const roomEntry=()=>!saved.gentle&&TRIALS[index]?TRIALS[index]:ROOMS[index];
function enterRoom(){
 if(scene!=='play'||!doorReady||room||!ROOMS[index]||(coach&&coach.until===null))return;
 storeCheckpoint(true); // Keep everything on the main route if the app closes in a side room.
 const side=roomEntry();
 room={level,P,state,cam,clock,readyPad,seenPad};
 level=side;const [x,y]=side.spawn;
 P={x,y,vx:0,vy:0,dir:1,ground:-1,coyote:0,jbuf:0,inv:.8,shield:room.P.shield};
 state={gems:new Set(),secrets:new Set(),check:new Set(),lessons:[],runes:new Set(),ammunition:new Set(),spentObjects:new Set(),enemies:enemiesFor(side.enemies),checkpoint:[x,y],deaths:0,elapsed:0};
 cam=0;camY=0;snapCameraY();clock=0;readyPad=-1;seenPad=-1;guided=null;shots=[];particles=[];fireTime=-1;focusLesson=-1;doorReady=false;padActive=false;
 $('stageName').textContent=side.name;$('chapter').textContent=side.icon+' · ТАЙНИК';$('door').hidden=true;
 clearInputs();canvas.focus?.({preventScroll:true});updateHud();note(side.icon,side.hint,null,2.8);
}
function returnRoom(won){
 if(!room)return;
 const trial=!!level.runes;
 const prize=won&&(trial?state.runes.size===level.runes.length:state.gems.size>0);
 const begin=room;room=null;
 ({level,P,state,cam,clock,readyPad,seenPad}=begin);snapCameraY();
 const [x]=ROOMS[index].door;const [ex]=level.exit;
 P.x=clamp(Math.max(P.x,x+58),10,ex-90);P.vx=0;P.inv=1.1;P.ground=-1;
 guided=null;shots=[];particles=[];fireTime=-1;focusLesson=-1;doorReady=false;padActive=false;
 if(prize){P.shield=1;charge=6;if(!saved.rooms.includes(index))saved.rooms.push(index);if(trial&&!saved.trials.includes(index))saved.trials.push(index);save();storeCheckpoint(true);feedback(P.x,P.y-28,'#bbfff1',20);}
 $('stageName').textContent=level.name;$('chapter').textContent='МИР 01 · ЭТАП '+String(index+1).padStart(2,'0');
 show('play');note(prize?'🛡 ✦':'↩',prize?'Щит и искры найдены!':'Снова на главной тропе',null,2);updateHud();
}
function courseKit(){return room?(level.runes?KIT.trials[index]:KIT.rooms[index]):KIT.main[index];}
function hitEnemy(e,method,projectile=null){
 if(e.hp<=0||e.safe>clock)return false;
 if(e.type==='shell'&&method==='spark'&&e.cycle!=='recover'){
  feedback(e.x,enemyFeet(e)-25,'#a9dbf8',8);return true;
 }
 if(e.type==='guardian'&&method==='spark'&&Math.sign(projectile.v)!==(e.direction||1)&&e.cycle!=='recover'){
  feedback(e.x+(e.direction||1)*19,enemyFeet(e)-27,'#a9dbf8',7);return true;
 }
 e.hp -= 1;
 if(e.hp===0){
  feedback(e.x,enemyFeet(e)-25,'#ffda91',17);
  if(e.type==='guardian'){charge=Math.min(6,charge+2);note('★','Страж побеждён',null,1.8);}
 }else {e.safe=clock+.5;e.cycle='recover';e.until=clock+.9;feedback(e.x,enemyFeet(e)-22,'#ffd082',10);}
 return true;
}
function breakCrate(obj,i){
 if(state.spentObjects.has(i))return false;
 state.spentObjects.add(i);charge=Math.min(6,charge+2);
 feedback(obj.x,obj.y,'#dba06e',13);note('✦ +2','Ящик с искрами',null,1.2);
 return true;
}
function fire(){
 if(rotateBlocked)return;
 if(scene!=='play'||saved.gentle||clock<fireTime+.24)return;
 if(charge<=0){fireTime=clock;feedback(P.x+P.dir*21,P.y-24,'#a6c4c2',3);note('🔮 → ☄','Подбери светящуюся ягоду',null,1.8);lessonUI();return;}
 if(coach&&coachStep===2)coach.threw=true;
 fireTime=clock;charge--;shots.push({x:P.x+P.dir*18,y:P.y-25,v:P.dir*545,until:clock+.94});feedback(P.x+P.dir*22,P.y-24,'#ffd58d',4);updateHud();
}
function moveShots(dt){
 for(const shot of shots){
  shot.x+=shot.v*dt;
  for(const e of state.enemies){
   const ey=enemyFeet(e);
   if(e.hp<=0||e.safe>clock||e.hidden>clock||Math.abs(e.x-shot.x)>27||shot.y<ey-48||shot.y>ey+1)continue;
   if(hitEnemy(e,'spark',shot)){shot.until=-1;break;}
  }
  if(shot.until>clock)for(const [i,obj] of courseKit().objects.entries()){
   if(obj.kind==='crate'&&Math.abs(obj.x-shot.x)<24&&Math.abs(obj.y-shot.y)<27&&breakCrate(obj,i)){shot.until=-1;break;}
  }
 }
 shots=shots.filter(s=>s.until>clock&&s.x>0&&s.x<level.width);
}
function updateHud(){
 const glow=!saved.gentle&&!room&&index===0&&P.x<380&&charge>0&&fireTime<0, sparkKey=charge+'|'+glow;
 if(sparkStamp!==sparkKey){sparkStamp=sparkKey;$('spark').classList.toggle('empty',charge<=0);$('spark').classList.toggle('firstSpark',glow);$('sparkCount').textContent=String(charge);}
 const g='✦ '+state.gems.size, chars=level.runes?level.runes.map((r,i)=>state.runes?.has(i)?r.letter:'◇').join(' · '):[...saved.unlocked].filter(x=>typeof x==='string').slice(0,5).join(' · ')||'―', stamp=g+chars;
 if(stamp!==hudStamp){$('gems').textContent=g;$('letters').textContent=chars;hudStamp=stamp;}
}
let answerStamp='', answerTarget='';
function syncAnswers(){
 const actionable=focusLesson>=0&&!solved(focusLesson);
 const box=$('answerRail');
 if(!actionable){if(!box.hidden)box.hidden=true;answerStamp='';return;}
 const l=level.lessons[focusLesson], stateLesson=state.lessons[focusLesson], options=optionsFor(l), target=expected(l,stateLesson);
 answerTarget=l.kind==='blend'?target:l.sound||l.letter;
 const hint=visualHint(stateLesson), mark=[focusLesson,stateLesson.part,hint,saved.audio,...options].join('|');
 if(mark!==answerStamp){
  answerStamp=mark;$('answerAudio').hidden=!saved.audio;
  for(let n=0;n<2;n++){
   const b=$('answer'+n);b.textContent=options[n]||'';b.hidden=!options[n];
   b.setAttribute('aria-label','Выбрать '+(options[n]||''));
   b.classList.toggle('example',hint&&options[n]===target);
  }
 }
 if(box.hidden)box.hidden=false;
}
function lessonUI(){
 syncAnswers();
  if(coach&&mobileStage.matches){if(!$('cue').hidden)$('cue').hidden=true;cueStamp='';return;}
  let o=cueNote&&cueNote.until>clock?cueNote:null;
  if(!o && focusLesson>=0&&!solved(focusLesson)){
    const l=level.lessons[focusLesson], s=state.lessons[focusLesson], target=expected(l,s);
    o={text:l.kind==='blend'?(s.part===0?'Собери слог '+(l.word||'МА'):'М + …'):(saved.audio?'Поймай звук':'Найди '+target),hint:s.tries>=2?'Подсказка: '+target:(visualHint(s)?'Найди такую же букву: '+target:'Выбери букву или прыгни к знаку'),a:l.kind==='blend'?target:l.sound||l.letter};
  }
  if(!o&&saved.gentle&&readyPad>=0)o={text:'↑',hint:'Нажми жёлтую стрелку'};
 if(!o&&!saved.gentle&&!room&&index===0&&P.x<385&&fireTime<0&&charge>0)o={text:'☄ Попробуй бросок',hint:matchMedia('(pointer: coarse)').matches?'Нажми фиолетовую кнопку справа':'Нажми F или фиолетовую кнопку'};
 if(!o&&index===0&&P.x<230)o={text:'Вперёд, Барри!',hint:saved.gentle?'Барри шагает сам. ↑ — прыгать.':(matchMedia('(pointer: coarse)').matches?'Слева — движение. ↑ — прыжок.':'Стрелки — движение. Пробел — прыжок.')};
 if(!o&&!saved.gentle&&!room&&index===0&&P.x>355&&P.x<467&&charge>0)o={text:'✦ Искра',hint:'Фиолетовая кнопка или F бросит искру'};
  if(!o&&!saved.gentle&&!room&&index===0&&P.x>535&&P.x<658)o={text:'Дальше первый обрыв',hint:'Держи движение и прыжок вместе'};
  if(!o&&!saved.gentle&&!room&&index===1&&P.ground>=0&&((P.x>495&&P.x<600)||(P.x>1112&&P.x<1187)))o={text:'Дождись плота',hint:'Прыгни, когда он подплывёт'};
  const stamp=o?[o.text,o.hint,o.a].join('|'):'';
  if(stamp!==cueStamp){cueStamp=stamp;$('cue').hidden=!o;if(o){$('cueText').textContent=o.text; $('cueHint').textContent=o.hint||'';$('listen').hidden=!o.a||!saved.audio;$('listen').dataset.audio=o.a||'';}}
}
function moveAt(m, seconds){
 const cycle=(1-Math.cos(seconds*2*Math.PI/(m.period||3)+(m.phase||0)))/2;
 return [m.x+(m.dx||0)*cycle,m.y+(m.dy||0)*cycle,m.w,m.h,m.kind||'raft'];
}
function solids(time){return level.platforms.concat((level.movers||[]).map(m=>moveAt(m,time)),saved.gentle&&!room?LILIES[index]:[]);}
function autoRight(){
 if(focusLesson>=0&&!solved(focusLesson))return false;
 if(!isGroundX(P.x+40,P.y)&&P.ground>=0&&P.ground<level.platforms.length)return false;
 return true;
}
function respawn(){
 const [x,y]=state.checkpoint;Object.assign(P,{x,y,vx:0,vy:0,ground:-1,jbuf:0,coyote:0,inv:1.45,shield:0});state.deaths++;guided=null;readyPad=-1;cam=clamp(x-vw*.28,0,Math.max(0,level.width-vw));snapCameraY();note('Ещё раз!','Светлячки и буквы остались с тобой',null,1.55);
}
function finish(){
 if(room){returnRoom(true);return;}
 delete saved.checkpoints[slot()];
 if(saved.checkpoint?.i===index&&saved.checkpoint.mode===saved.gentle)saved.checkpoint=null;
 saved.done=Array.from(new Set([...saved.done,index]));
 saved.totals[index]={gems:Math.max(saved.totals[index]?.gems||0,state.gems.size),secrets:Math.max(saved.totals[index]?.secrets||0,state.secrets.size)};
 saved.furthest=Math.max(saved.furthest,Math.min(LEVELS.length-1,index+1));saved.last=Math.min(LEVELS.length-1,index+1);saved.modeLast[modeKey(saved.gentle)]=saved.last;save();
 const final=index===LEVELS.length-1;
 $('endTag').textContent=final?'МИР ПРОЙДЕН':'МАРШРУТ ПРОЙДЕН';
 $('endTitle').textContent=final?'Маяк горит!':level.name+' пройден';
 $('islandFromFinish').textContent='🏝 '+(final?'Маяк и остров':'На острове: '+islandItems[index].word);
 $('endText').textContent='Светлячки: '+state.gems.size+' из '+(level.gems||[]).length+' · Тайники: '+state.secrets.size+' из '+(level.secrets||[]).length;
 $('next').textContent=final?'Открыть карту':'Следующий маршрут →';
 show('finish');audio('correct');
}
function update(dt,paintUI=true){
 if(scene!=='play'||rotateBlocked)return;
 clock+=dt;state.elapsed+=dt;
 const mobile=mobileStage.matches, jump=hold('jump'), right=hold('right'), left=hold('left'), prevSolid=solids(clock-dt), current=solids(clock);
 if(jump&&!prevJump) P.jbuf=mobile?.19:.135;else P.jbuf=Math.max(0,P.jbuf-dt);
 P.coyote=P.ground>=0?(mobile?.14:.105):Math.max(0,P.coyote-dt);P.inv=Math.max(0,P.inv-dt);
 if(P.ground>=level.platforms.length){const a=prevSolid[P.ground],b=current[P.ground];if(a&&b){P.x+=b[0]-a[0];P.y+=b[1]-a[1];}}
 const playerAxis=(right?1:0)-(left?1:0)||stickAxis;
 let direction=Math.sign(playerAxis) || (!right&&!left&&stickPointer===null&&(saved.gentle?(focusLesson<0&&clock>=doorWait):saved.auto&&!coach&&autoRight())?1:0);
 if(saved.gentle && !room && !guided && P.ground>=0){
  const nearby=PASSES[index].findIndex(([x,y])=>Math.abs(x-P.x)<24&&Math.abs(y-P.y)<14);
  if(nearby>=0&&direction>=0&&focusLesson<0){
    readyPad=nearby; direction=0; P.vx=0;
    if(seenPad!==nearby){seenPad=nearby;note('↑','Нажми жёлтую стрелку',null,2.1);audio('jump-hint');}
    if(P.jbuf>0){ guided={pass:PASSES[index][nearby],left:P.x,startY:P.y,when:clock};P.jbuf=0;P.ground=-1;feedback(P.x,P.y,'#fff5a6',8);readyPad=-1; }
  }else readyPad=-1;
 }
 const marking=readyPad>=0&&saved.gentle;
 if(marking!==padActive){padActive=marking;$('jump').classList.toggle('ready',marking);}
 const oldX=P.x, oldY=P.y, downSpeed=P.vy;
 if(guided){
   const [,,tx,ty]=guided.pass, ratio=clamp((clock-guided.when)/.72,0,1);
   P.x=guided.left+(tx-guided.left)*ratio;P.y=guided.startY+(ty-guided.startY)*ratio-105*4*ratio*(1-ratio);
   P.vx=160;P.vy=0;P.dir=1;
   if(ratio>=1){P.vx=0;P.y=ty-.1;guided=null;prevJump=jump;}
 }else {
 const responsive=mobile&&!saved.gentle&&!left&&!right;
 if(direction){
   const reverse=direction*P.vx<0;
   const acceleration=responsive?(P.ground>=0?(reverse?6400:4400):(reverse?3400:2420)):(P.ground>=0?2000:1610);
   P.dir=direction;P.vx=toward(P.vx,(saved.gentle?195:P.boostUntil>clock?450:SPEED)*(playerAxis||direction),acceleration*dt);
 } else P.vx=toward(P.vx,0,(P.ground>=0?(responsive?5600:2560):(responsive?1120:890))*dt);
 let launched=false;
 if(P.jbuf>0&&P.coyote>0&&(!saved.gentle||room)){
   const onBubble=!saved.gentle&&courseKit().objects.some(o=>o.kind==='wave'&&Math.abs(o.x-P.x)<26&&Math.abs(P.y-o.y)<5);
   launched=true;if(coach&&coachStep===1)coach.jumped=true;P.vy=onBubble?-652:-515;P.ground=-1;P.coyote=0;P.jbuf=0;
   feedback(P.x,P.y,onBubble?'#8dfeef':'#f0d8a0',onBubble?12:4);
 }
 // Touch taps still clear a low obstacle; holding keeps the higher jump for gaps.
 const shortJump=touchJump&&mobile?-395:-208;
 if(!jump&&(prevJump||(launched&&touchJump))&&P.vy<shortJump)P.vy=shortJump;
 P.x=clamp(P.x+P.vx*dt,W,level.width-W);
 if(coach&&coach.until===null&&mobile&&P.x>PRACTICE_EDGE){P.x=PRACTICE_EDGE;P.vx=Math.min(0,P.vx);}
 // Solid sides on walking surfaces; one-way ledges can be jumped through from below.
 for(const [x,y,w,h,kind] of current){
   if(kind!=='ground'&&kind!=='wall')continue;
   if(P.y<=y+3||P.y-H>=y+h)continue;
   if(oldX+W<=x+2&&P.x+W>x){P.x=x-W;P.vx=0;}
   if(oldX-W>=x+w-2&&P.x-W<x+w){P.x=x+w+W;P.vx=0;}
 }
 if(!saved.gentle&&jump&&P.ground<0&&courseKit().objects.some(o=>o.kind==='wind'&&Math.abs(o.x-P.x)<o.w*.5&&P.y>o.top&&P.y<o.y+22))P.vy=Math.min(P.vy,-255);
 P.vy=Math.min(900,P.vy+1060*dt);P.y+=P.vy*dt;P.ground=-1;
 let surface=Infinity;
 if(P.vy>=0)current.forEach(([x,y,w],i)=>{
   const prevY=prevSolid[i]?.[1]??y;
   if(P.x+W-4>x&&P.x-W+4<x+w&&oldY<=Math.max(y,prevY)+4&&P.y>=y-.65&&y<surface) {surface=y;P.ground=i;}
 });
 if(P.ground>=0){if(P.vy>320)feedback(P.x,surface,'#cbd6a1',5);P.y=surface;P.vy=0;}
 }
 prevJump=jump;moveShots(dt);
 const kit=courseKit();
 if(!saved.gentle){
  kit.fruit.forEach((f,i)=>{
   if(state.ammunition.has(i)||Math.hypot(P.x-f.x,P.y-25-f.y)>32||charge>=6)return;
   const gain=f.min?Math.max(0,f.n-charge):Math.min(f.n,6-charge);state.ammunition.add(i);charge+=gain;
   feedback(f.x,f.y,'#eed0fb',10);if(gain)note('✦ +'+gain,'Искры собраны',null,1.1);
  });
  kit.objects.forEach((o,i)=>{
   const d=Math.abs(P.x-o.x);
   if(o.kind==='spring'&&P.ground>=0&&Math.abs(P.y-o.y)<3&&d<23&&downSpeed>90){
    P.vy=-o.v;P.ground=-1;P.coyote=0;feedback(o.x,o.y-12,'#ffb3b2',13);
   }else if(o.kind==='boost'&&P.ground>=0&&Math.abs(P.y-o.y)<4&&d<o.w/2&&direction===o.dir){
    if(Math.abs(P.vx)<445)feedback(P.x,P.y-4,'#ffe6a4',4);P.vx=o.dir*455;P.boostUntil=clock+.31;
   }else if(o.kind==='wave'&&d<22&&P.ground>=0&&Math.abs(P.y-o.y)<3&&jump){
    P.vy=-635;P.ground=-1;P.coyote=0;feedback(o.x,o.y-9,'#8dfeef',13);
   }else if(o.kind==='crate'&&d<26&&oldY<o.y-13&&P.y>=o.y-14&&downSpeed>10&&breakCrate(o,i)){
    P.vy=-305;P.ground=-1;
   }
  });
 }
 if(P.y>HEIGHT+115){respawn();updateHud();return;}
 for(const [x,y,w,h] of level.hazards||[]){if(P.inv<=0&&P.x+W>x&&P.x-W<x+w&&P.y>y&&P.y-H<y+h){respawn();return;}}
 state.enemies.forEach(e=>{
   if(e.hp<=0||e.safe>clock||e.hidden>clock)return;
   let dir=e.direction===-1?-1:1, speed=e.type==='guardian'?75:e.type==='flyer'?99:e.type==='hopper'?50:70;
   const dist=Math.abs(P.x-e.x);
   e.cooldown=Math.max(0,e.cooldown-dt);
   if(reactive(e)&&!saved.gentle){
     const guard=e.type==='guardian', shell=e.type==='shell';
     // Readable wind-up, a committed direction, then an opening to counter.
     if(e.cycle==='warn' && clock>=e.until){e.cycle='rush';e.until=clock+(guard?.63:.50);}
     if(e.cycle==='rush' && clock>=e.until){e.cycle='recover';e.until=clock+(shell?1.45:.85);}
     if(e.cycle==='recover' && clock>=e.until){e.cycle=0;e.cooldown=guard?1.08:.55;}
     const aim=P.x<e.x?-1:1, runway=aim<0?e.x-e.min:e.max-e.x;
     if(!e.cycle&&e.cooldown===0&&dist<(guard?216:190)&&Math.abs(e.y-P.y)<65&&(guard||runway>16)){
       e.cycle='warn';e.until=clock+(guard?.38:.56);e.aim=aim;
     }
     if(e.cycle==='rush'){speed=guard?265:shell?220:205;dir=e.aim;}
     else if(e.cycle==='warn'){speed=0;dir=e.aim;}
     else if(e.cycle==='recover')speed=0;
   }
   if(e.type==='flyer'){
     const target=dist<138&&!saved.gentle?52:0;e.dive=toward(e.dive,target,68*dt);
     if(target)speed=135;
   }
   if(e.type==='hopper'&&!saved.gentle&&dist<110)speed=78;
   e.x+=speed*dir*dt;
   if(e.x>e.max||e.x<e.min){
     e.x=clamp(e.x,e.min,e.max);e.direction=-dir;
     if(e.cycle==='rush'){e.cycle='recover';e.until=clock+(e.type==='shell'?1.45:.88);}
   }else e.direction=dir;
   const ey=enemyFeet(e), half=e.type==='guardian'?26:19, hh=e.type==='guardian'?45:34;
   if(Math.abs(P.x-e.x)<W+half-5&&P.y>=ey-hh&&P.y-H<ey){
     if(P.vy>35 && oldY<=ey-hh+10){hitEnemy(e,'stomp');P.vy=-(e.type==='hopper'?520:390);P.ground=-1;feedback(e.x,ey-hh,'#ffe697',8);}
     else if(saved.gentle){e.safe=clock+1.15;feedback(e.x,ey-14,'#caeeb8',5);}
     else if(P.inv<=0&&(!reactive(e)||e.type==='guardian'||e.cycle==='rush'||!e.cycle)){if(P.shield){P.shield=0;P.inv=1.2;P.vx= -P.dir*140;feedback(P.x,P.y-20,'#b1f4ef');}else respawn();}
   }
 });
 (level.gems||[]).forEach((p,i)=>{const [x,y]=point(p);if(!state.gems.has(i) && Math.hypot(P.x-x,P.y-H*.51-y)<32){state.gems.add(i);feedback(x,y,'#f8e57d',5);}});
 (level.secrets||[]).forEach((p,i)=>{const [x,y]=point(p);
 if(!state.secrets.has(i)&&Math.hypot(P.x-x,P.y-22-y)<33){state.secrets.add(i);P.shield=1;note('Тайник найден!','Щит выдержит одно столкновение',null,2);feedback(x,y,'#8bfbdf',14);}
 });
 (level.checkpoints||[]).forEach((p,i)=>{const [x,y]=point(p);if(!state.check.has(i)&&Math.abs(P.x-x)<30&&Math.abs(P.y-y)<38){state.check.add(i);state.checkpoint=[x,y];storeCheckpoint();feedback(x,y-18,'#a6fac4',12);}});
 let nearby=-1,dist=Infinity;
 (level.lessons||[]).forEach((l,i)=>{
  const d=Math.abs(P.x-l.x);if(solved(i)||d>154||Math.abs(P.y-l.y)>136)return;
  if(l.kind==='intro'&&d<54&&Math.abs(P.y-l.y)<73){audio(l.sound||l.letter);completeLesson(i);return;}
  if(l.kind!=='intro'&&d<dist){nearby=i;dist=d;}
 });
 if(nearby!==focusLesson){focusLesson=nearby;focusSince=clock;if(nearby>=0){const l=level.lessons[nearby];audio(l.kind==='blend'?expected(l,state.lessons[nearby]):l.sound||l.letter);}}
 if(focusLesson>=0&&P.ground<0&&!solved(focusLesson)){
   const l=level.lessons[focusLesson],options=optionsFor(l);
   options.some((_,o)=>{const [x,y]=optAt(l,o,options), oldHead=oldY-H+9, head=P.y-H+9;
     if(Math.abs(x-P.x)<28&&P.vy<0&&oldHead>=y+13&&head<=y+13){accept(focusLesson,o);P.vy=Math.max(P.vy,-165);return true;}return false;});
 }
 for(const [i,r] of (level.runes||[]).entries()){
   if(!state.runes.has(i)&&Math.hypot(P.x-r.x,P.y-22-r.y)<33){state.runes.add(i);audio(r.letter);note('◆ '+r.letter,state.runes.size===level.runes.length?'Выход открыт!':'Найди вторую букву',null,1.65);feedback(r.x,r.y,'#a7fff2',18);}
 }
 const entry=roomEntry(), xy=entry?.door;
 const nearDoor=!!xy&&!room&&!(coach&&coach.until===null)&&Math.abs(P.x-xy[0])<87&&Math.abs(P.y-xy[1])<54;
 // The portal stays available throughout its visible approach; no automatic detour.
 if(nearDoor!==doorReady){doorReady=nearDoor;$('door').hidden=!nearDoor;if(nearDoor){if(saved.gentle&&!doorOffered){doorOffered=true;doorWait=clock+2.8;}$('doorCaption').textContent=entry.name;$('door').setAttribute('aria-label','Войти: '+entry.name);}}
 const [ex,ey]=point(level.exit);
 if(Math.abs(P.x-ex)<38&&Math.abs(P.y-ey)<61){
   if(level.runes&&state.runes.size<level.runes.length){
     if(!cueNote||cueNote.until<clock)note('🔒 '+state.runes.size+'/'+level.runes.length,'Вернись за буквами',null,2.0);
   }else if(firstRequired()<0)finish();
   else if(!cueNote||cueNote.until<clock)note('← Маячок ждёт звук','Вернись к светящемуся знаку',null,2.4);
 }
 // On phones, look past the edge a little so Barry isn't hidden under the controls.
 const inset=mobileStage.matches?Math.min(vw*.16,104/scale):0;
 const chase=clamp(P.x-vw*(P.dir===1?.31:.48)+clamp(P.vx*.18,-60,60),-inset,Math.max(-inset,level.width-vw+inset));
 cam=toward(cam,chase,Math.max(180,Math.abs(chase-cam)*5.6)*dt);
 if(mobile){const y=cameraTargetY();camY=toward(camY,y,Math.max(120,Math.abs(y-camY)*7)*dt);}
 if(paintUI)paintControls();
}
function enemyFeet(e){return e.y+(e.type==='flyer'?14*Math.sin(clock*4+e.ox)+e.dive:e.type==='hopper'?-Math.pow(Math.max(0,Math.sin(clock*3.64+e.ox)),1.7)*42:0);}
const pal={
 meadow:['#123b4c','#4f9d86','#cee5a0','#386d53','#76ae64','#194b42','#e7da8c','#62ad68','#32624d'],
 river:['#1b4059','#509ba9','#c6e2c2','#3f827f','#8ac49a','#164457','#d2dca4','#6daf96','#28685b'],
 mill:['#342f5d','#926483','#f6bd84','#866884','#c38384','#553854','#edbc86','#b67f56','#72514b'],
 tower:['#1e284e','#547398','#f0a981','#405c80','#777fa2','#293356','#ecd8a3','#7b89ae','#40486d']
};
const colorSet=()=>pal[level.theme]||pal.meadow;
function shape(x,y,w,h,r,fill,stroke=null,lw=1){
 ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fillStyle=fill;ctx.fill();
 if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw;ctx.stroke();}
}
function ellipse(x,y,rx,ry,fill){
 ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,2*Math.PI);ctx.fillStyle=fill;ctx.fill();
}
function star(x,y,r,fill){
 ctx.beginPath();for(let a=0;a<8;a++){const f=(a%2?r*.37:r),q=(a/4-.5)*Math.PI;ctx.lineTo(x+Math.cos(q)*f,y+Math.sin(q)*f);}ctx.closePath();ctx.fillStyle=fill;ctx.fill();
}
function grad(x,y,x2,y2,colors){
 const g=ctx.createLinearGradient(x,y,x2,y2);colors.forEach((c,i)=>g.addColorStop(i/Math.max(1,colors.length-1),c));return g;
}
function back(){
 const c=colorSet();
 const a=window.BukvikArt;
 if(a?.bg)a.bg(ctx,vw,HEIGHT,{camX:cam,time:t,zone:level.theme==='river'?'stream':level.theme,lite:mobileStage.matches});else {
 ctx.fillStyle=grad(0,0,0,HEIGHT,c.slice(0,3));ctx.fillRect(0,0,vw,HEIGHT);
 const sunX=vw*.76-cam*.016, sunY=132;
 ellipse(sunX,sunY,75,75,'#fff1ad14');ellipse(sunX,sunY,57,57,'#fff1ad35');ellipse(sunX,sunY,42,42,level.theme==='tower'?'#ffc887':'#fff0ac');
 for(let j=0;j<3;j++){
  const speed=.055+j*.068, offset=-(cam*speed)%235, y=325+j*53;
  ctx.beginPath();ctx.moveTo(-250,HEIGHT);
  for(let i=-2;i<Math.ceil(vw/235)+3;i++){
   const x=i*235+offset,h=36+Math.abs(Math.sin(i*8.13+j*11.3))*99;
   ctx.quadraticCurveTo(x-100,y-h,x,y-24);ctx.quadraticCurveTo(x+34,y-2,x+118,y-12);
  }
  ctx.lineTo(vw+250,HEIGHT);ctx.closePath();ctx.fillStyle=c[3+j];ctx.globalAlpha=.57+j*.16;ctx.fill();ctx.globalAlpha=1;
 }
 for(let i=0;i<20;i++){
  const travel=(i*191.3+t*(i%2?4:2)-cam*.28)%(vw+100);
  const x=(travel+vw+100)%(vw+100)-35,y=148+((i*77)%253)+Math.sin(t+i)*6;
  const r=1.6+(i%4)*.6;ellipse(x,y,r*2.5,r*2.5,'#ffe7a41e');ellipse(x,y,r,r,'#fff0a99e');
 }
 }
 if(level.theme==='river'){
  ctx.fillStyle=grad(0,507,0,540,['#408e9d','#25552e']);ctx.fillRect(0,510,vw,32);
  ctx.strokeStyle='#abedeb80'; ctx.lineWidth=2;
  for(let j=0;j<12;j++){const x=((j*103+t*21-cam*.65)%(vw+150)+vw+150)%(vw+150)-60,y=513+j%4*7;ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+26,y-3,x+56,y);ctx.stroke();}
 }
}
function interior(){
 if(!room)return;
 const wood=index===0, stone=index!==0, ceil=wood?169:156, unit=wood?135:176;
 ctx.fillStyle=grad(0,80,0,475,wood?['#3a2630','#95634b','#c1875c']:['#172038','#2e395d','#42547b']);
 ctx.fillRect(0,0,vw,HEIGHT);
 ctx.fillStyle=wood?'#30282f':'#172139';
 ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(vw,0);
 for(let x=vw+unit;x>=-unit;x-=26)ctx.lineTo(x,ceil+Math.sin((x+cam*.7)*.019)*(wood?13:32));ctx.closePath();ctx.fill();
 const offset=-(cam*.68)%unit;
 for(let i=-1;i<Math.ceil(vw/unit)+1;i++){
   const x=i*unit+offset+48, y=275;
   if(wood){
     shape(x-9,194,18,290,4,'#5c423b');shape(x+17,y-27,56,80,10,'#352f3c','#d99e63',4);
     shape(x+24,y-19,42,60,4,'#ffd382');shape(x+42,y-20,5,62,2,'#916745');
   }else{
     shape(x-30,y-41,62,203,28,'#323653','#637291',5);
     shape(x-21,y-28,44,185,18,'#222b48');
     ctx.fillStyle=(index===2?'#ccb3ff':'#9df1dd')+'40';ctx.beginPath();ctx.moveTo(x-25,y+90);ctx.lineTo(x-40,y+53);ctx.lineTo(x-28,y+24);ctx.lineTo(x-14,y+57);ctx.closePath();ctx.fill();
   }
   ellipse(x+41,y+104,32,32,'#ffd88a20');ellipse(x+41,y+104,6,9,'#ffe0a1');
 }
 if(level.runes&&level.theme==='river'){
   ctx.fillStyle=grad(0,500,0,540,['#347888','#193a55']);ctx.fillRect(0,503,vw,38);
   for(let i=-1;i<vw/74+1;i++){const x=i*74-(cam+t*17)%74;ellipse(x,507+(i&1)*6,24,2,'#a7ecde65');}
 }
 if(stone){
   for(let j=0;j<14;j++){
    const x=((j*153 - cam*.37)%(vw+130)+vw+130)%(vw+130)-40, y=200+(j*59)%260;
    star(x,y,3.8,index===2?'#e8b7fc9f':'#a8e4e8b8');
   }
 }
}
function scenery(){
 const a=window.BukvikArt||{}, c=colorSet();
 const kind=level.theme;
 (level.platforms||[]).filter(p=>p[4]==='ground').forEach(([x,y,w], k)=>{
  if(x>cam+vw+100||x+w<cam-100)return;
  for(let z=0;z<w-55;z+=115){
   const X=x+49+z;
   if (X<cam-80||X>cam+vw+80)continue;
   const q=Math.sin(X*1.71);
   if(a.prop&&((z/115|0)%3===0)) {a.prop(ctx,X,y,{kind:kind==='tower'?'crystal':kind==='river'?'reed':'mushroom',scale:.75+q*.18,time:t});continue;}
   for(let i=-1;i<=1;i++){
    ctx.beginPath();ctx.moveTo(X+i*8,y);
    ctx.quadraticCurveTo(X+i*10+q*6,y-20-i*3,X+i*14+q*8,y-28-i*6);
    ctx.quadraticCurveTo(X+i*18+q*4,y-10,X+i*8+2,y);
    ctx.fillStyle=(i===0?c[7]:c[4])+'b7';ctx.fill();
   }
   if(z%230===0){ellipse(X+q*8,y-22,3,4,c[6]);}
  }
 });
 if(kind==='mill'||kind==='tower'){
   const X=(kind==='mill'?1160:2575), y=(kind==='mill'?245:296);
   const base=kind==='mill'?'#8a685e':'#586486', top=kind==='mill'?'#b1936e':'#7f8ca4';
   ctx.globalAlpha=.72;
   shape(X-42,y-104,84,HEIGHT-y+105,15,grad(X-42,0,X+42,0,[base,top,base]));
   if(kind==='tower'){shape(X-43,y-142,86,45,8,state&&firstRequired()<0?'#ffe690':'#a9a0ae','#dce4da',4);}
   else{
    ctx.save();ctx.translate(X,y-125);ctx.rotate(t*.32);
    for(let i=0;i<4;i++){ctx.rotate(Math.PI/2);shape(-5,0,10,82,3,'#4d3e4c');shape(-17,37,28,48,3,'#d2ad89','#6d5863',2);}
    ellipse(0,0,11,11,'#fde0a0');ctx.restore();
   }ctx.globalAlpha=1;
 }
}
function terrain(p){
 const [x,y,w,h,kind]=p,c=colorSet();if(x+w<cam-60||x>cam+vw+60)return;
 const k=kind||'ground', isGround=k==='ground', isStone=k==='stone'||(isGround&&level.theme==='tower');
 const base = isStone?c[7]:k==='leaf'?c[4]:isGround?c[7]:'#b78a5a';
 const edge = isStone?'#becce2':k==='leaf'?'#cae995':isGround?(level.theme==='mill'?'#edd098':'#a9d974'):'#ebc590';
 const body = isStone?c[8]:isGround?c[8]:'#694b3c';
 shape(x+2,y+5,w-3,Math.max(h,10),isGround?10:7,'#182d3f65');
 shape(x,y,w,h,isGround?10:7,grad(0,y,0,y+h,[base,body]),'#1b344171',2);
 shape(x+2,y,w-4,Math.min(10,h),5,edge);
 const from=Math.max(0,Math.floor((cam-x-50)/46)*46);
 const stride=mobileStage.matches?74:46;
 for(let j=from;j<w-15&&x+j<cam+vw+50;j+=stride){
  const cx=x+j+12;
  if(isGround||isStone){
    shape(cx,y+16,20,Math.min(8,h*.27),4,'#fff4c11e');
    if(h>=48)shape(cx+12,y+34,15,7,3,'#162f3355');
  }else {ellipse(cx,y+13,2,2,'#54382a8f');}
 }
 if(k==='raft'){ctx.strokeStyle='#fff7bf80';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x+5,y+13);ctx.lineTo(x+w-5,y+13);ctx.stroke();}
}
function drawLetter(text,x,y,style='option',flicker=false){
 const outline=style==='good'?'#a8fa91':style==='intro'?'#fff0ab':flicker?'#ffaf85':'#a2dec1';
 shape(x-31,y-31,62,62,17,'#102b34aa');
 shape(x-28,y-32,56,56,14,grad(0,y-32,0,y+29,[style==='good'?'#b5ef9d':'#375d60','#16353b']),outline,2.4);
 ctx.fillStyle='#fff8d2';ctx.font='900 '+(text.length>1?29:34)+'px system-ui';ctx.textBaseline='middle';ctx.textAlign='center';ctx.fillText(text,x,y-4);
}
function drawCourseKit(){
 if(saved.gentle)return;
 const kit=courseKit(), a=window.BukvikArt||{};
 kit.fruit.forEach((f,i)=>{
  if(state.ammunition.has(i)||f.x<cam-35||f.x>cam+vw+35)return;
  const y=f.y+(reduced?0:Math.sin(t*3+i)*4);
  ellipse(f.x,y,22,22,'#e0a7ff34');
  ellipse(f.x,y,13,12,'#71469b');ellipse(f.x-2,y-2,9,9,'#b875e7');ellipse(f.x-4,y-6,4,3,'#ffe5ff');
  ellipse(f.x+3,y-12,7,3,'#96da89');star(f.x+15,y-8,4,'#fff3c3');
 });
 kit.objects.forEach((o,i)=>{
  if(o.x<cam-120||o.x>cam+vw+120||state.spentObjects.has(i))return;
  const {x,y}=o;
  if(o.kind==='spring'){
    if(a.prop)a.prop(ctx,x,y,{kind:'bounce',time:t,scale:1.55});
    else ellipse(x,y-13,22,10,'#ed926b');
    star(x+21,y-22,6,'#ffc194');
  }else if(o.kind==='wind'){
    for(let j=0;j<6;j++){const y1=y-((t*72+j*57)%Math.max(40,y-o.top)),x1=x+Math.sin(j*7+y1/42)*o.w*.4;ellipse(x1,y1,3,11,'#f7ecc774');star(x1+4,y1-13,3.8,'#f7e5ae');}
    ellipse(x,y+3,o.w*.38,5,'#fff5c464');
  }else if(o.kind==='wave'){
    ellipse(x,y-3,25,7,'#46b7ae');ellipse(x,y-5,17,4,'#ade9c9');
    for(let j=0;j<4;j++){const phase=(t*1.05+j*.25)%1;
     ellipse(x+7*Math.sin(j*9+phase),y-9-phase*47,4+phase*4,4+phase*4,'#a9fff2'+(j%2?'76':'ad'));
    }
  }else if(o.kind==='boost'){
    shape(x-o.w/2,y-6,o.w,8,4,'#ffe297','#644c4c',2);
    for(let j=0;j<3;j++){ctx.fillStyle='#ffe5a8';ctx.font='900 16px system-ui';ctx.textAlign='center';ctx.fillText('»',x-25+j*24,y-9);}
  }else if(o.kind==='crate'){
    shape(x-22,y-22,44,43,5,'#9a603e','#f3c38c',2);
    shape(x-17,y-17,34,32,4,'#684538','#c78f66',2);star(x,y-2,10,'#ecc4a6');
  }
 });
}
function stageDecor(){
 const a=window.BukvikArt||{};
 drawCourseKit();
 if(coach&&coach.until===null&&mobileStage.matches){
  const x=PRACTICE_EDGE+W+2, y=468;
  shape(x-8,y-163,17,163,8,'#284d49','#ffe19a',3);
  for(let j=0;j<5;j++)shape(x-6,y-144+j*27,13,7,3,'#e9b972');
  shape(x-20,y-132,41,37,10,'#273f3c','#ffebae',2);
  ctx.fillStyle='#fff4bf';ctx.font='900 21px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.fillText(coachCopy[Math.max(0,Math.min(2,coachStep))][0],x,y-113);
 }
 const entry=roomEntry();
 if(!room&&entry){
  const [x,y]=entry.door;
  if(x+62>cam&&x-62<cam+vw){
   const halo=doorReady?'#fff4a58e':'#fff4a540';
   ellipse(x,y-32,49,51,halo);
   shape(x-33,y-66,66,66,15,grad(x-33,y,x+33,y,[doorReady?'#705839':'#5d5044','#243b45']),doorReady?'#f8e596':'#b8a393',3);
   shape(x-21,y-54,42,54,11,'#173843','#8f957c',2);
   ctx.fillStyle='#fff3bd';ctx.font='24px system-ui';ctx.textBaseline='middle';ctx.textAlign='center';ctx.fillText(entry.icon,x,y-31);
   if(entry.runes?saved.trials.includes(index):saved.rooms.includes(index))star(x+29,y-59,9,'#b8f7a6');
   else if(entry.runes){shape(x+17,y-74,30,24,8,'#254e4a','#91eada',1.6);ctx.font='17px system-ui';ctx.fillText('◆',x+32,y-61);}
  }
 }
 for(const [i,r] of (level.runes||[]).entries()){
  if(state.runes.has(i)||r.x<cam-34||r.x>cam+vw+34)continue;
  const dy=reduced?0:Math.sin(t*3+i)*3;
  ellipse(r.x,r.y+dy,28,30,'#91f1dc50');
  shape(r.x-17,r.y+dy-20,34,40,9,'#256b67','#a8fff0',2);
  ctx.font='900 24px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff8cd';
  ctx.fillText(r.letter,r.x,r.y+dy);
 }
 for(const shot of shots){
  ellipse(shot.x-shot.v*.012,shot.y,24,7,'#ffcb6a52');
  star(shot.x,shot.y,11,'#ffd681');star(shot.x,shot.y,5,'#fffbd7');
 }
 (level.gems||[]).forEach((p,i)=>{
  const [x,y]=point(p);if(state.gems.has(i)||x<cam-20||x>cam+vw+20)return;
  const yy=y+(reduced?0:Math.sin(t*3+i)*2.5);ellipse(x,yy,13,13,'#ffe7922a');star(x,yy,9,'#ffe390');ellipse(x,yy,2,2,'#fff9df');
 });
 (level.secrets||[]).forEach((p,i)=>{
  const [x,y]=point(p);if(state.secrets.has(i))return;
  ellipse(x,y,20,20,'#9dfceb42');star(x,y,15,'#a9fff1');star(x,y,7,'#fff9cf');
 });
 (level.checkpoints||[]).forEach((p,i)=>{
  const [x,y]=point(p), active=state.check.has(i);if(x<cam-30||x>cam+vw+30)return;
  shape(x-2,y-45,4,47,2,'#546160');
  shape(x-10,y-43,20,25,6,active?'#aff8ad':'#d7d0a9','#f7f5c8',2);star(x,y-31,6,'#58796b');
 });
 if(saved.gentle&&!room)PASSES[index].forEach(([x,y],i)=>{
  if(x<cam-30||x>cam+vw+30)return;
  const bright=i===readyPad;ellipse(x,y-1,18,4,bright?'#fff6af':'#c8deb985');
  shape(x-14,y-37,28,28,9,bright?'#ffe796':'#2c524b',bright?'#fffbd2':'#bde2ac',1.4);
  ctx.font='900 20px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=bright?'#3a4c37':'#f8efb3';ctx.fillText('↑',x,y-23);
 });
 const [X,Y]=point(level.exit), light=level.runes?state.runes.size===level.runes.length:firstRequired()<0, w=light?17:12;
 if(level.theme==='tower'&&light){
   const ray=grad(X-130,Y-80,X+4,Y-65,['#fff5a500','#fff5a564']);
   ctx.fillStyle=ray;ctx.beginPath();ctx.moveTo(X,Y-70);ctx.lineTo(X-184,Y-149);ctx.lineTo(X-189,Y-92);ctx.closePath();ctx.fill();
 }
 shape(X-17,Y-34,34,34,8,'#6c6560','#f4cd8f',2);
 shape(X-13,Y-83,26,48,12,light?'#f7dc78':'#9fa3a4','#f4cd8f',2);
 ellipse(X,Y-65,light?37:18,light?37:18,light?'#fff6a73b':'#cfccc022');star(X,Y-61,w,light?'#fffad2':'#d2cdc3');
 if(level.runes){
   shape(X-29,Y-124,58,29,8,'#164942','#bad8bb',1.5);
   ctx.fillStyle='#fff8cf';ctx.font='900 17px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';
   ctx.fillText(level.runes.map((r,i)=>state.runes.has(i)?r.letter:'◇').join(' '),X,Y-109);
 }

 if(index===0&&!room&&P.x<230){
   const y=392+(reduced?0:Math.sin(t*4)*4);
   shape(150,y-18,48,31,12,'#144442de','#d5edb0b0',1.8);
   ctx.fillStyle='#fff5c3';ctx.font='900 25px system-ui';ctx.textBaseline='middle';ctx.textAlign='center';ctx.fillText('➜',174,y-1);
 }
 buttonRegions=[];
 (level.lessons||[]).forEach((l,i)=>{
  if(l.x<cam-170||l.x>cam+vw+170)return;
  const s=state.lessons[i], unlocked=s.done;
  if(l.kind==='intro'||unlocked){drawLetter(l.word||l.letter,l.x,l.y-60,unlocked?'good':'intro');return;}
  if(i!==focusLesson){ellipse(l.x,l.y-52,25,25,'#d3f1bc25');star(l.x,l.y-52,15,'#ffe8a0');return;}
  const opts=optionsFor(l);
  opts.forEach((option,o)=>{
    const [x,y]=optAt(l,o,opts);
    drawLetter(option,x,y,'option',s.wrong>clock&&s.wrongAt===o);
    if(s.wrong>clock&&s.wrongAt===o){
      ellipse(x+24,y-24,11,11,'#f5c084');ctx.fillStyle='#542c2c';ctx.font='900 17px system-ui';ctx.fillText('×',x+24,y-25);
    }
    buttonRegions.push({x,y,i,o});
  });
  const hinted=visualHint(s);
  if(hinted||l.kind==='blend'){
    const y=l.y-149, target=expected(l,s);
    shape(l.x-29,y-19,58,38,12,'#123842f4','#e5d38d',2);
    ctx.fillStyle='#fff7ce';ctx.font='900 24px system-ui';ctx.textBaseline='middle';ctx.textAlign='center';
    ctx.fillText(l.kind==='blend'&&!hinted?(l.word||'МА'):target,l.x,y);
  }else{
    const y=l.y-139;
    ellipse(l.x,y,15,15,'#21494e');ctx.font='15px system-ui';ctx.textBaseline='middle';ctx.textAlign='center';ctx.fillText('🔊',l.x,y);
  }
 });
 state.enemies.forEach(e=>{
  if(e.hp<=0||e.x<cam-65||e.x>cam+vw+65||enemyFeet(e)<camY-30||enemyFeet(e)>camY+vh+66)return;
  const kind={bug:'beetle',charger:'beetle',shell:'beetle',hopper:'spring',flyer:'moth',guardian:'guard'}[e.type]||e.type, y=enemyFeet(e), st=e.safe>clock;
  if(a.enemy)a.enemy(ctx,e.x,y,{time:t,dir:e.direction||1,kind,stunned:st,size:e.type==='guardian'?46:e.type==='hopper'?35:undefined});
  else {ellipse(e.x,y-14,22,16,st?'#b89a98':'#c66a82');ellipse(e.x-7,y-19,4,5,'#fffbe4');ellipse(e.x+7,y-19,4,5,'#fffbe4');}
  if(e.type==='shell'&&e.cycle!=='recover'&&!saved.gentle){shape(e.x-20,y-36,40,26,12,'#507fac99','#b7e9ff',2);}
  if((e.type==='charger'||e.type==='shell')&&!saved.gentle){
    if(e.cycle==='warn'){shape(e.x-13,y-58,26,27,7,'#492d3f','#ffc15e',2);ctx.fillStyle='#fff3b2';ctx.font='900 20px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('!',e.x,y-44);}
    if(e.cycle==='rush')ellipse(e.x-(e.direction||1)*23,y-8,24,6,'#ffa06585');
    if(e.cycle==='recover')star(e.x,y-47,8,'#a9ffcb');
  }
  if(e.type==='guardian'&&!saved.gentle){
    const x=e.x+(e.direction||1)*16, sh=e.cycle==='recover';
    if(!sh){shape(x-6,y-31,12,21,5,'#9dc6d9e0','#c9fbfa',1.25);}
    if(e.cycle==='warn'){star(e.x,y-49,11,'#ffba78');}
    if(e.cycle==='rush'){ellipse(e.x-(e.direction||1)*22,y-7,25,6,'#f5a98484');}
  }
 });
 const landing=scene==='landing'||scene==='sounds', pX=landing?Math.max(278,vw*.74):P.x, pY=landing?464:P.y;
 if(pY<HEIGHT+80&&(P.inv<=0||Math.floor(P.inv*12)%2===0)){
  if(a.hero)a.hero(ctx,pX,pY,{time:t,dir:landing?-1:P.dir,vx:landing?0:P.vx,vy:landing?0:P.vy,grounded:landing||P.ground>=0,shield:!!P.shield,size:landing?(vw<460?89:119):51});
  else{ellipse(pX,pY-20,18,20,'#ddb25b');ellipse(pX-4,pY-33,17,15,'#f3ce74');ellipse(pX+2,pY-35,2,3,'#362b30');}
 }
 particles.forEach(e=>{ctx.globalAlpha=clamp(e.a,0,1);star(e.x,e.y,4,e.color);});ctx.globalAlpha=1;
}
function cameraTargetY(){
 if(!mobileStage.matches||!P)return 0;
 const above=P.y-camY<vh*.36, below=P.y-camY>vh*.83;
 return clamp(above?P.y-vh*.36:below?P.y-vh*.83:camY,0,Math.max(0,HEIGHT-vh));
}
function snapCameraY(){camY=mobileStage.matches&&P?clamp(P.y-vh*.79,0,Math.max(0,HEIGHT-vh)):0;}
function resize(){
 const b=canvas.getBoundingClientRect(), mobile=mobileStage.matches;
 sw=Math.max(1,b.width);sh=Math.max(1,b.height);
 px=Math.min(mobile?1.4:2,window.devicePixelRatio||1);
 const w=Math.round(sw*px),h=Math.round(sh*px);if(canvas.width!==w)canvas.width=w;if(canvas.height!==h)canvas.height=h;
 const base=Math.min(sh/HEIGHT,sw/342);
 scale=mobile?Math.max(base,Math.min(base*1.44,sw/510)):base;
 vw=sw/scale;vh=sh/scale;ox=0;snapCameraY();
}
function render(){
 ctx.setTransform(px,0,0,px,0,0);ctx.fillStyle=grad(0,0,0,sh,[colorSet()[0],colorSet()[1],colorSet()[5]]);ctx.fillRect(0,0,sw,sh);
 oy=mobileStage.matches?-camY*scale:(sh-HEIGHT*scale)*.51;
 ctx.translate(ox,oy);ctx.scale(scale,scale);
 back();interior();ctx.save();ctx.translate(-cam,0);if(!room)scenery();for(const s of solids(clock))terrain(s);stageDecor();ctx.restore();
}
function paintControls(){updateHud();updateCoach();if(scene==='play')lessonUI();}
function frame(now){
 const d=oldTime?Math.min(.05,(now-oldTime)/1000):0;oldTime=now;t+=d;
 if(scene==='play'&&!rotateBlocked){
  accum+=d;while(accum>=STEP&&scene==='play'){update(STEP,false);accum-=STEP;}
  paintControls();
  particles=particles.filter(e=>e.a>0);for(const e of particles){e.x+=e.vx*d;e.y+=e.vy*d;e.vy+=210*d;e.a-=d*1.6;}
 }else accum=0;
 if(!rotateBlocked&&!document.hidden)render();requestAnimationFrame(frame);
}
function resumeStage(i){init(i);restoreCheckpoint(saved.checkpoints[slot()]);play();}
const islandItems=[
 {letter:'А',word:'Арка',icon:'🏛',at:[14,68]},
 {letter:'У',word:'Улей',icon:'🐝',at:[32.4,52]},
 {letter:'М',word:'Мост',icon:'🌉',at:[51.2,72]},
 {letter:'МА',word:'Маяк',icon:'✨',at:[69.2,56]}
];
const islandPhrases={'isle-0':'А. Арка.','isle-1':'У. Улей.','isle-2':'М. Мост.','isle-3':'Ма. Маяк.'};
let islandBack='landing', islandMove=null, islandPos=0;
function islandAvatar(i){
 islandPos=i;
 const [x,y]=islandItems[i].at;
 $('islandBarry').style.setProperty('--barry-x',x+'%');
 $('islandBarry').style.setProperty('--barry-y',y+'%');
}
function paintIsland(){
 const count=islandItems.filter((_,i)=>saved.done.includes(i)).length;
 islandItems.forEach(({letter,word,icon},i)=>{
  const won=saved.done.includes(i), locked=i>saved.furthest, route=$('islandStage'+i), tile=$('islandWord'+i);
  $('isleBuild'+i).classList.toggle('built',won);
  route.disabled=locked;route.textContent=locked?'🔒':won?'✓':String(i+1);
  route.setAttribute('aria-label',LEVELS[i].name+(locked?' — закрыто':won?' — пройдено':''));
  tile.disabled=!won;tile.textContent=won?letter+' '+icon:'◇ '+letter;
  tile.setAttribute('aria-label',won?letter+' — '+word+', послушать':letter+' — пройди этап '+(i+1));
 });
 $('isleExtraRiver').classList.toggle('built',saved.trials.includes(1));
 $('isleExtraMine').classList.toggle('built',saved.trials.includes(2));
 $('islandProgress').textContent='Постройки: '+count+' / 4';
 $('islandDetail').textContent=count?'Нажми на букву, чтобы послушать':'Нажми на точку на карте';
}
function openIsland(){
 islandBack=scene;
 paintIsland();islandAvatar(stageIndex(saved.modeLast[modeKey(saved.gentle)],saved.furthest));show('island');
}
function closeIsland(){if(scene==='island')show(islandBack);}
function islandGo(i){
 if(scene!=='island'||i>saved.furthest||islandMove!==null)return;
 if(islandBack==='landing')saved.gentle=false;
 islandAvatar(i);
 if(reduced){resumeStage(i);return;}
 islandMove=setTimeout(()=>{islandMove=null;if(scene==='island'&&!rotateBlocked)resumeStage(i);},370);
}
let mapBack='pause';
function map(){
 mapBack=scene==='finish'?'finish':'pause';
 const box=$('mapList');box.replaceChildren();
 LEVELS.forEach((l,i)=>{const b=document.createElement('button');b.type='button';b.disabled=i>saved.furthest;b.textContent=String(i+1).padStart(2,'0')+' · '+l.name+(saved.done.includes(i)?' ✓':'')+(!saved.gentle&&TRIALS[i]?(saved.trials.includes(i)?'　◆ ✓':'　◇'):'');b.addEventListener('click',()=>resumeStage(i));box.append(b);});show('map');
}
function startMode(gentle){saved.gentle=gentle;resumeStage(stageIndex(saved.modeLast[modeKey(gentle)],saved.furthest));audio(gentle?'gentle-intro':'intro');}
$('play').addEventListener('click',()=>startMode(false));
$('gentle').addEventListener('click',()=>startMode(true));
$('lettersMode').addEventListener('click',()=>{show('sounds');audio('sound-room',true);});
$('modeHelp').addEventListener('click',()=>audio('mode-help',true));
$('listenBack').addEventListener('click',()=>show('landing'));
$('home').addEventListener('click',()=>{if(room)returnRoom(false);storeCheckpoint(true);show('landing');});
$('door').addEventListener('click',enterRoom);
$('roomBack').addEventListener('click',()=>returnRoom(false));
$('spark').addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button!==0)return;e.preventDefault();fire();});
$('spark').addEventListener('click',e=>{if(!e.detail)fire();});
$('spark').addEventListener('contextmenu',e=>e.preventDefault());
$('coachSkip').addEventListener('click',()=>{coach=null;saved.mobileTutorial=true;save();updateCoach();canvas.focus?.({preventScroll:true});});
const soundTiles=typeof document.querySelectorAll==='function'?[...document.querySelectorAll('.soundTiles button')]:[];
for(const b of soundTiles)b.addEventListener('click',()=>{for(const q of soundTiles)q.setAttribute('aria-pressed',String(q===b));audio(b.dataset.clip,true);});
$('pause').addEventListener('click',()=>{if(scene==='play')show('pause');else if(scene==='pause')play();else if(scene==='map')show(mapBack);else if(scene==='island')closeIsland();});
for(const id of ['islandFromHome','islandFromMap','islandFromFinish'])$(id).addEventListener('click',openIsland);
$('islandBack').addEventListener('click',closeIsland);
islandItems.forEach(({letter,word,icon},i)=>{
 $('islandStage'+i).addEventListener('click',()=>islandGo(i));
 $('islandWord'+i).addEventListener('click',()=>{if(scene==='island'&&saved.done.includes(i)){
   $('islandDetail').textContent=letter+' → '+word+' '+icon;audio('isle-'+i,true);
 }});
});
$('resume').addEventListener('click',play);$('stages').addEventListener('click',openIsland);$('mapClose').addEventListener('click',()=>show(mapBack));
$('next').addEventListener('click',()=>{if(index+1>=LEVELS.length){map();return;}resumeStage(index+1);});
$('replay').addEventListener('click',()=>{init(index);play();});
function toggles(){
 $('audio').textContent=saved.audio?'🔊':'🔇';$('audio').setAttribute('aria-pressed',String(saved.audio));
 $('auto').textContent='Автобег: '+(saved.auto?'вкл.':'выкл.');$('auto').setAttribute('aria-pressed',String(saved.auto));
}
$('audio').addEventListener('click',()=>{saved.audio=!saved.audio;if(!saved.audio){voiceGeneration++;voice?.pause?.();window.speechSynthesis?.cancel();}save();toggles();cueStamp='';if(scene==='play')lessonUI();});
$('auto').addEventListener('click',()=>{saved.auto=!saved.auto;save();toggles();});
$('listen').addEventListener('click',()=>audio($('listen').dataset.audio));
$('answerAudio').addEventListener('click',()=>audio(answerTarget,true));
for(let i=0;i<2;i++)$('answer'+i).addEventListener('click',()=>{accept(focusLesson,i);syncAnswers();canvas.focus?.({preventScroll:true});});
const keyName = {ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',Space:'jump',ArrowUp:'jump',KeyW:'jump'};
window.addEventListener('keydown',e=>{
 if(rotateBlocked)return;
 if(e.code==='Escape'){e.preventDefault();if(!e.repeat){if(scene==='play')show('pause');else if(scene==='pause')play();else if(scene==='map')show(mapBack);else if(scene==='island')closeIsland();}return;}
 if(scene==='island'&&(e.code==='ArrowLeft'||e.code==='ArrowRight')){e.preventDefault();islandAvatar(clamp(islandPos+(e.code==='ArrowLeft'?-1:1),0,saved.furthest));$('islandStage'+islandPos).focus?.({preventScroll:true});return;}
 if(scene!=='play')return;
 if(e.code==='KeyE'){e.preventDefault();if(!e.repeat)enterRoom();return;}
 if(e.code==='KeyF'||e.code==='KeyX'){e.preventDefault();if(!e.repeat)fire();return;}
 if((e.code==='Digit1'||e.code==='Digit2')&&focusLesson>=0){e.preventDefault();if(!e.repeat)accept(focusLesson,e.code==='Digit1'?0:1);return;}
 const k=keyName[e.code];if(k){
  if(e.code==='Space'&&e.target?.closest?.('button,a'))return;
  e.preventDefault();if(k==='jump'&&!e.repeat&&!hold(k)){touchJump=false;P.jbuf=.135;}
  physicalKeys.add(e.code);
 }
});
window.addEventListener('keyup',e=>physicalKeys.delete(e.code));
for(const k of Object.keys(speedHeld)){
 const b=$(k);
 b.addEventListener('pointerdown',e=>{if(scene!=='play'||rotateBlocked||(e.pointerType==='mouse'&&e.button!==0))return;e.preventDefault();touches.set(e.pointerId,k);if(k==='jump'){touchJump=true;P.jbuf=mobileStage.matches?.19:.135;}b.classList.add('active');try{b.setPointerCapture(e.pointerId);}catch{}});
 const stop=e=>{if(touches.get(e.pointerId)!==k)return;touches.delete(e.pointerId);b.classList.toggle('active',hold(k));};
 for(const evt of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(evt,stop);
 b.addEventListener('contextmenu',e=>e.preventDefault());
}
// The disc accepts a directional tap; the surrounding thumb zone works as a floating stick.
function moveStick(e){
 if(!stickOrigin)return;
 const {x:cx,y:cy,travel}=stickOrigin;
 const fresh=e.getCoalescedEvents?.().at(-1)||e;
 const dx=fresh.clientX-cx,dy=fresh.clientY-cy,norm=Math.max(1,Math.hypot(dx,dy)/travel);
 stick.style.setProperty('--stick-x',dx/norm+'px');stick.style.setProperty('--stick-y',dy/norm+'px');
 const x=clamp(dx/travel,-1,1);
 stickAxis=Math.abs(x)<.08?0:Math.sign(x)*(.52+.48*(Math.abs(x)-.08)/.92);
}
stick.addEventListener('pointerdown',e=>{
 if(scene!=='play'||rotateBlocked||saved.gentle||stickPointer!==null||(e.pointerType==='mouse'&&e.button!==0))return;
 const area=stick.getBoundingClientRect(), disc=stickDisc.getBoundingClientRect();
 const cx=disc.left+disc.width/2,cy=disc.top+disc.height/2;
 const floating=Math.hypot(e.clientX-cx,e.clientY-cy)>disc.width*.5;
 stickOrigin={x:floating?e.clientX:cx,y:floating?e.clientY:cy,travel:clamp(disc.width*.31,15,32)};
 if(floating){
  stick.style.setProperty('--disc-x',clamp(e.clientX,area.left+disc.width/2,area.left+area.width-disc.width/2)-cx+'px');
  stick.style.setProperty('--disc-y',clamp(e.clientY,area.top+disc.height/2,area.top+area.height-disc.height/2)-cy+'px');
 }
 e.preventDefault();stickPointer=e.pointerId;stick.classList.add('active');
 try{stick.setPointerCapture(e.pointerId);}catch{}
 moveStick(e);
});
stick.addEventListener('pointermove',e=>{if(e.pointerId===stickPointer)moveStick(e);});
for(const evt of ['pointerup','pointercancel','lostpointercapture'])stick.addEventListener(evt,e=>{if(e.pointerId===stickPointer)resetStick();});
stick.addEventListener('contextmenu',e=>e.preventDefault());
window.addEventListener('pointermove',e=>{if(e.pointerId===stickPointer&&!stick.hasPointerCapture?.(e.pointerId)&&e.target!==stick)moveStick(e);});
for(const event of ['pointerup','pointercancel'])window.addEventListener(event,e=>{
 if(e.pointerId===stickPointer)resetStick();
 const key=touches.get(e.pointerId);if(key){touches.delete(e.pointerId);$(key).classList.toggle('active',hold(key));}
});
canvas.addEventListener('pointerdown',e=>{
 if(scene!=='play'||rotateBlocked)return;
 const r=canvas.getBoundingClientRect(), x=(e.clientX-r.left-ox)/scale+cam,y=(e.clientY-r.top-oy)/scale;
 const hitX=Math.min(55,Math.max(32,22/scale)),hitY=Math.max(33,22/scale);
 const b=buttonRegions.find(a=>Math.abs(a.x-x)<=hitX&&Math.abs(a.y-y)<=hitY);
 if(b){e.preventDefault();accept(b.i,b.o);}
});
window.addEventListener('blur',clearInputs);
window.addEventListener('pagehide',()=>{if(scene==='play'||scene==='pause')storeCheckpoint(true);});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&scene==='play')show('pause');});
function refreshViewport(){refreshOrientation();resize();}
window.addEventListener('resize',refreshViewport);
window.visualViewport?.addEventListener('resize',refreshViewport);
const fullscreen=$('full');
fullscreen.hidden=!(document.fullscreenEnabled&&document.documentElement.requestFullscreen)||matchMedia('(display-mode: standalone)').matches;
fullscreen.addEventListener('click',async()=>{
 try{
  if(document.fullscreenElement)await document.exitFullscreen();
  else await document.documentElement.requestFullscreen();
 }catch{}
});
document.addEventListener('fullscreenchange',()=>{
 fullscreen.setAttribute('aria-label',document.fullscreenElement?'Выйти из полноэкранного режима':'На весь экран');
 refreshViewport();
});
portraitPhone.addEventListener?.('change',refreshOrientation);
if(typeof ResizeObserver==='function')new ResizeObserver(resize).observe(canvas);
if(matchMedia('(pointer: coarse)').matches)$('inputNote').textContent='Слева джойстик, справа прыжок и искра';
if(saved.last>0||saved.done.length)$('inputNote').textContent='Прогресс сохранён';
toggles();init(saved.last);refreshOrientation();resize();show('landing');requestAnimationFrame(frame);
if(['127.0.0.1','localhost','local.test'].includes(new URL(location.href).hostname)&&new URLSearchParams(location.search).has('qa')){
 window.BukvikQA={
  snapshot:()=>({scene,index,room:!!room,trial:!!level.runes,runes:state.runes?.size??0,doorReady,charge,shots:shots.length,shield:P.shield,ammunition:state.ammunition.size,spent:state.spentObjects.size,enemyHp:state.enemies.map(e=>e.hp),enemyMotion:state.enemies.map(e=>({x:e.x,dir:e.direction,cycle:e.cycle})),enemyStuns:state.enemies.map(e=>e.safe>clock||e.hp<=0),readyPad,guided:!!guided,focusLesson,gentle:saved.gentle,x:P.x,y:P.y,vx:P.vx,vy:P.vy,ground:P.ground,focus:focusLesson,gems:state.gems.size,secrets:state.secrets.size,lessons:state.lessons.map(s=>({...s})),deaths:state.deaths,checkpoint:[...state.checkpoint],inputs:{left:hold('left'),right:hold('right'),jump:hold('jump'),stick:stickAxis},rotateBlocked,coach:coachStep,saved:{...saved},clock,scale,vw,vh,camY,px}),
  load:n=>{init(n);play();},
  seek:(x,y)=>{Object.assign(P,{x,y,vx:0,vy:0,ground:-1,inv:1});},
  setInput:(k,on)=>on?keys.add(k):keys.delete(k),
  step:(n=1)=>{for(let i=0;i<n;i++) update(STEP);},
  choose:o=>accept(focusLesson,o),enter:enterRoom,leave:returnRoom,fire,
  platforms:time=>solids(time??clock)
 };
}
})();
