(() => {
'use strict';
const D=Bukvik, B=BarryWorlds, C=BarryChapters,$=id=>document.getElementById(id);
const W=$('world'),ctx=W.getContext('2d');
const sprite=new Image();sprite.src='barry.svg';
const F=430,H=525;
const gateAt=i=>B.gate(g.level,i);
const keyAt=(i,j)=>gateAt(i)-254+j*84;
const modeAt=(i)=>B.keyMode(g.level,i);
const keyHeight=(i)=>modeAt(i)==='run'?F-32:modeAt(i)==='high'?F-148:F-108;
const levelFor=(t,i)=>B.byTrack[t][i];
const db='bukvik-platformer-1';
let stats={};try{stats=JSON.parse(localStorage.getItem(db)||'{}')||{};}catch{}
const chapterDB='bukvik-chapters-1';
let chapterScores={};try{chapterScores=JSON.parse(localStorage.getItem(chapterDB)||'{}')||{};}catch{}
let g=null,last=0,frame=0,noticeToken=0,audio=null,voiceSeq=0,menuPhase=0,autoRun=false;
const keyFor=(t,i,n)=>t+':'+i+':'+n;
function chapters(t,i){return C.chapter(t,i,D.tracks[t].levels[i][2]);}
function nextPhase(t,i){const n=chapters(t,i).findIndex(({phase})=>!(keyFor(t,i,phase) in chapterScores));return n<0?0:n;}
function auto(value){
  autoRun=Boolean(value);const b=$('auto-run');
  b.setAttribute('aria-pressed',String(autoRun));b.textContent=autoRun?'Бег вкл.':'Бег выкл.';
}
function scoreboard(){
  if(!g)return;
  $('run-score').textContent='✦ '+g.score;
  $('chapter-progress').textContent=g.j+'/'+g.questions.length+' ворот';
}

const pressed={left:false,right:false,jump:false};
const rint=(v,min,max)=>Math.min(max,Math.max(min,v));
const resetControls=()=>{for(const k in pressed)pressed[k]=false;document.querySelectorAll('.pressed').forEach(b=>b.classList.remove('pressed'));};
const write=()=>{try{localStorage.setItem(db,JSON.stringify(stats));localStorage.setItem(chapterDB,JSON.stringify(chapterScores));}catch{}$('total').textContent='⭐ '+Object.keys(stats).length;};
const path=(dir,k)=>'audio/'+dir+'/'+encodeURIComponent(k)+'.mp3';
function stopVoice(){voiceSeq++;audio?.pause();audio=null;window.speechSynthesis?.cancel();}
function speak(text,asset){
  stopVoice();
  function fallback(){if(!text||!window.speechSynthesis)return;const voices=window.speechSynthesis.getVoices();const voice=voices.find(v=>v.lang.toLowerCase().startsWith('ru'));if(voices.length&&!voice)return;const u=new SpeechSynthesisUtterance(text);u.lang='ru-RU';u.rate=.86;if(voice)u.voice=voice;speechSynthesis.speak(u);}
  if(!asset){fallback();return;}
  const token=voiceSeq;audio=new Audio(asset);audio.play().catch(()=>{if(token===voiceSeq)fallback();});
}
function info(text){const el=$('notice'),token=++noticeToken;el.textContent=text;setTimeout(()=>{if(token===noticeToken)el.textContent='';},2300);}
function title(track,i){return levelFor(track,i).name;}
function levelNote(reset=true){
  const t=$('select-track').value,i=Number($('select-level').value),l=levelFor(t,i);
  if(reset)menuPhase=nextPhase(t,i);
  $('level-note').textContent=D.tracks[t].levels[i][1]+' · '+B.names[l.patterns[0]];
  const bar=$('chapter-select');bar.replaceChildren();
  for(const c of chapters(t,i)){
    const b=document.createElement('button');b.type='button';b.dataset.phase=String(c.phase);
    b.setAttribute('aria-pressed',String(c.phase===menuPhase));
    const unlocked=c.phase<=nextPhase(t,i)||keyFor(t,i,c.phase) in chapterScores||keyFor(t,i,c.phase-1) in chapterScores;
    const visited=keyFor(t,i,c.phase) in chapterScores;
    b.disabled=!unlocked;
    const head=document.createElement('strong'),body=document.createElement('small');
    head.textContent=(c.phase+1)+'/3 '+(visited?'⭐':unlocked?'':'🔒');body.textContent=c.title;b.append(head,body);
    b.onclick=()=>{menuPhase=c.phase;levelNote(false);$('chapter-select').querySelector('[data-phase="'+c.phase+'"]')?.focus();};bar.append(b);
  }
  $('play').textContent=menuPhase?'Продолжить за Барри':'Играть за Барри';
}
function refreshLevels(){
  const t=$('select-track').value;
  $('select-level').replaceChildren(...D.tracks[t].levels.map(([n],i)=>new Option((stats[t+':'+i]?'✓ ':'')+(i+1)+'. '+title(t,i)+' · '+n,i)));
  const i=D.tracks[t].levels.findIndex((_,n)=>!(t+':'+n in stats));$('select-level').value=Math.max(0,i);levelNote();
}
function menu(){
  if($('win').open)$('win').close();
  cancelAnimationFrame(frame);resetControls();auto(false);stopVoice();g=null;document.body.classList.remove('in-game');
  $('menu').hidden=false;$('game').hidden=true;refreshLevels();
}
function start(track=$('select-track').value,i=Number($('select-level').value),phase=menuPhase){
  if($('win').open)$('win').close();
  cancelAnimationFrame(frame);resetControls();auto(false);stopVoice();
  const chapter=chapters(track,i)[phase],questions=chapter.questions,level=C.levelFor(levelFor(track,i),phase);
  const seed=Math.floor(Math.random()*0x3fffffff),geometry=B.geometry(level,questions.length,F);
  const foes=[];
  const bonusPlatform=geometry.platforms.find(o=>o.kind==='plain');
  const shield=phase>0&&bonusPlatform?{x:(bonusPlatform.a+bonusPlatform.b)/2,y:bonusPlatform.y-26,taken:false}:null;
  for(let n=0;n<questions.length;n++){
    if(n===0&&phase===0&&i===0)continue;
    const x=B.gate(level,n)-402;
    // Put patrols well away from symbols and the restart point.
    foes.push({x,range:phase===0?20:34,speed:1.1+phase*.32,phase:n*.67,kind:(phase+n+i)%3===2?'wing':'bug',dead:false});
  }
  if(phase===2)foes.push({x:geometry.total-114,range:24,speed:1.65,phase:0,kind:'keeper',dead:false});
  g={track,i,phase,chapter,level,questions,seed,...geometry,foes,shield,haveShield:false,j:0,part:0,open:false,over:false,score:0,cam:0,elapsed:0,
     p:{x:68,y:F,vy:0,vx:0,dir:1,on:true,support:null,checkpoint:68,walk:0},jumpBuffer:0,jumpHeld:false,
     coyote:.10,keyTakenInJump:false,lastKeyX:-999,helpAt:-1,springReady:true,tileReady:new Set(),falls:0,safeUntil:0};
  $('right').classList.toggle('guide-pulse',track==='read'&&i===0&&phase===0&&!stats['read:0']);
  $('menu').hidden=true;$('game').hidden=false;$('keys').hidden=true;$('notice').textContent='';
  document.body.classList.add('in-game');window.scrollTo(0,0);
  $('stage').textContent=title(track,i);
  $('chapter-step').textContent=(phase+1)+'/3 · '+chapter.title;
  scoreboard();
  cue(chapter.title,phase===0&&i===0?'Удерживай ▶. Чтобы взять ключ, нажми кнопку справа.':B.names[B.stage(level,0)]+' Врагов можно перепрыгнуть.');
  W.dataset.x='68';W.dataset.y=String(F);W.dataset.gates='0';W.dataset.chapter=String(phase+1);W.dataset.foes=String(foes.length);W.dataset.stomps='0';
  fit();last=0;frame=requestAnimationFrame(loop);
}
function cue(text,hint){const box=$('objective');box.replaceChildren();const t=document.createElement('strong'),s=document.createElement('small');t.textContent=text;s.textContent=hint;box.append(t,s);}
function clip(q){
  if(q.kind==='letter')return ['Найди букву '+q.answer,'Прыгни за нужным ключом.',path('prompts',q.answer)];
  if(q.kind==='number')return ['Найди число '+q.answer,'Прыгни за нужным ключом.',path('number-prompts',q.answer)];
  if(q.kind==='picture')return [q.text,'Прочитай и прыгни за картинкой.'];
  if(q.kind==='build')return [q.parts.join(' · '),'Собери по порядку: прыжок за каждым кусочком.'];
  if(q.kind==='count')return [(q.n?Array.from({length:q.n},()=>q.emoji).join(' '):'Пустая корзинка'),'Посчитай предметы.'];
  if(q.kind==='compare')return [q.a+'  ?  '+q.b,'Выбери знак: меньше, равно или больше.'];
  if(q.kind==='sequence')return [(q.n-1)+'  ·  ?  ·  '+(q.n+1),'Какого числа не хватает?'];
  return [q.a+' '+q.op+' '+q.b+' = ?','Реши пример и возьми ключ.'];
}
function choices(q){return D.choices(q,g.seed+g.j*587,g.part);}
function present(fresh){
  const q=g.questions[g.j], [instruction,hint,asset]=clip(q);
  const movement=modeAt(g.j)==='run'?'Подойди к ключу и нажми «Взять».':modeAt(g.j)==='high'?'Прыгни выше за ключом.':'Подпрыгни за ключом.';
  const taught=g.phase===0&&(q.kind==='letter'||q.kind==='number');
  const qTitle=taught?instruction:q.kind==='letter'?'Найди букву':q.kind==='number'?'Найди число':instruction;
  const partial=q.kind==='build'&&g.part?'Уже собрано: '+q.parts.slice(0,g.part).join('')+'. ':'';
  cue(qTitle,partial+movement);
  const keys=$('keys');keys.hidden=false;keys.replaceChildren();
  const repeat=document.createElement('button');repeat.className='quiet';repeat.textContent='🔊 Послушать или выбрать ключ';
  repeat.onclick=()=>{if(!g?.open)return;cue(instruction,partial+movement);sayQuestion(q,asset);
    if(g.helpAt!==g.j){g.helpAt=g.j;repeat.setAttribute('aria-pressed','true');}
    if(!keys.querySelector('button[data-assist]'))appendAssistedChoices(keys,q);
  };keys.append(repeat);
  if(g.helpAt===g.j)appendAssistedChoices(keys,q);
  if(fresh)sayQuestion(q,asset);
}
function appendAssistedChoices(keys,q){
  for(const value of choices(q)){
    const b=document.createElement('button');b.className='goldkey';b.dataset.assist='1';
    b.textContent=value;b.setAttribute('aria-label','Взять ключ: '+value);
    b.onclick=()=>{if(!g?.open)return;const selected=choices(q).indexOf(value);if(selected<0)return;
      g.p.x=keyAt(g.j,selected);g.p.y=F;g.p.vy=0;g.p.on=true;g.p.support=null;g.p.vx=0;g.keyTakenInJump=false;g.lastKeyX=-999;
      if(modeAt(g.j)!=='run'){g.jumpBuffer=.16;resetControls();}else{g.lastKeyX=g.p.x;hitKey(value);}
    };keys.append(b);
  }
}
function sayQuestion(q,asset){
  const [instruction,hint]=clip(q);
  if(q.kind==='picture')speak('Прочитай и выбери картинку.');
  else if(q.kind==='calc')speak(q.a+' '+(q.op==='+'?'плюс':'минус')+' '+q.b+'. Сколько получится?');
  else if(q.kind==='letter'||q.kind==='number')speak(instruction,asset);
  else if(q.kind==='build')speak('Собери '+q.answer.toLowerCase()+'.');
  else speak(hint);
}
function hitKey(value){
  if(!g?.open)return;
  const q=g.questions[g.j], answer=q.kind==='build'?q.parts[g.part]:q.answer;
  if(value!==answer){info('Это не тот ключ. Попробуй ещё!');return;}
  if(q.kind==='build'&&g.part+1<q.parts.length){
    g.part++;present(false);
    info('Есть! Теперь следующий кусочек.');
    return;
  }
  const x=gateAt(g.j);
  g.j++;g.part=0;g.open=false;g.score++;g.p.checkpoint=x+40;g.falls=0;
  $('keys').hidden=true;W.dataset.gates=String(g.j);
  scoreboard();
  cue(g.j===g.questions.length?'Сундук ждёт!':'Ворота открыты!',g.j===g.questions.length?(g.phase===2?'Запрыгни сверху на стража, потом открой сундук.':'Добеги до флажка.'):B.names[B.stage(g.level,g.j-1)]);
  info('🔑 Ключ подошёл!');
  speak(q.kind==='build'?q.answer.toLowerCase():'Верно!');
}
function finish(){
  g.over=true;resetControls();auto(false);stopVoice();const id=g.track+':'+g.i;
  const chapterId=keyFor(g.track,g.i,g.phase);
  chapterScores[chapterId]=Math.max(g.score,chapterScores[chapterId]||0);
  const allDone=chapters(g.track,g.i).every(({phase})=>keyFor(g.track,g.i,phase) in chapterScores);
  if(allDone){const total=chapters(g.track,g.i).reduce((v,{phase})=>v+chapterScores[keyFor(g.track,g.i,phase)],0);stats[id]=Math.max(total,stats[id]||0);}
  write();
  $('win-title').textContent=allDone?'Глава пройдена!':'Этап пройден!';
  $('win-text').textContent=g.chapter.title+': Барри собрал '+g.score+' звёзд и ключей. '+(allDone?'Сундук главы открыт!':'Следующий этап открыт.');
  $('next-level').hidden=g.phase===2&&g.i+1>=D.tracks[g.track].levels.length;
  $('next-level').textContent=g.phase<2?'Дальше: '+chapters(g.track,g.i)[g.phase+1].title:'Следующая глава';
  $('win').showModal();
}
function fall(message=null){
  const p=g.p;p.x=p.checkpoint;p.y=F;p.vy=0;p.vx=0;p.on=true;p.support=null;g.cam=Math.max(0,p.x-170);g.falls++;g.safeUntil=g.elapsed+1.25;
  g.jumpBuffer=0;resetControls();auto(false);
  info(message||(g.falls>1?'Прыгни у самого края, не отпуская стрелку.':'Барри вернулся к последним воротам.'));
}
function enemyPosition(e){
  const x=e.x+Math.sin(g.elapsed*e.speed+e.phase)*e.range;
  const y=e.kind==='wing'?F-46+Math.sin(g.elapsed*2.3+e.phase)*18:F;
  const h=e.kind==='keeper'?58:e.kind==='wing'?27:32;
  return {x,y,h};
}
function meetEnemies(oldY){
  const p=g.p;
  for(const e of g.foes){
    if(e.dead)continue;
    const {x,y,h}=enemyPosition(e);
    const cap=y-h, dx=Math.abs(p.x-x), width=e.kind==='keeper'?36:27;
    if(dx>width)continue;
    if(oldY<=cap+7&&p.y>=cap&&p.vy>=75&&p.y<=y+5){
      e.dead=true;p.y=cap;p.vy=-360;p.on=false;p.support=null;g.score+=2;scoreboard();
      W.dataset.stomps=String((Number(W.dataset.stomps)||0)+1);info(e.kind==='keeper'?'Страж уснул! Сундук открыт.':'Отличный прыжок! +2 ✦');
      return true;
    }
    if(g.elapsed>=g.safeUntil&&p.y>cap+7&&p.y-53<y-3){
      if(g.haveShield){g.haveShield=false;g.safeUntil=g.elapsed+1.25;info('Щит защитил Барри!');return true;}
      fall('Барри на контрольной точке. Перепрыгни врага или прыгни сверху.');
      return true;
    }
  }
  return false;
}
function motion(obj,time){
  if(obj.kind==='raft')return {x:Math.sin(time*1.3+obj.phase)*obj.travel*.56,y:0};
  if(obj.kind==='lift')return {x:0,y:-Math.abs(Math.sin(time*.98+obj.phase))*obj.travel};
  return {x:0,y:0};
}
function currentSurface(obj,time){
  if(obj.hiddenUntil>time)return null;
  const m=motion(obj,time);
  return {a:obj.a+m.x,b:obj.b+m.x,y:obj.y+m.y};
}
function grabStandingKey(){
  if(!g.open||modeAt(g.j)!=='run'||!g.p.on||Math.abs(g.p.y-F)>14)return false;
  const q=g.questions[g.j],list=choices(q);
  const j=list.findIndex((_,i)=>Math.abs(g.p.x-keyAt(g.j,i))<36);
  if(j<0)return false;
  g.lastKeyX=keyAt(g.j,j);
  hitKey(list[j]);
  return true;
}
function update(dt){
  const p=g.p,dx=Number(pressed.right||autoRun)-Number(pressed.left);
  if(p.on&&p.support){
    const before=motion(p.support,g.elapsed-dt),after=motion(p.support,g.elapsed);p.x+=after.x-before.x;p.y+=after.y-before.y;
  }
  const oldY=p.y,terrain=g.grooves.find(o=>p.x>=o.a&&p.x<=o.b);
  if(Math.abs(p.x-g.lastKeyX)>39)g.lastKeyX=-999;
  if(pressed.jump&&!g.jumpHeld)g.jumpBuffer=.16;
  g.jumpHeld=pressed.jump;
  const canGrab=g.open&&modeAt(g.j)==='run'&&p.on&&Math.abs(p.y-F)<14&&[0,1,2].some(j=>Math.abs(p.x-keyAt(g.j,j))<36);
  const action=$('jump');
  const buttonLabel=canGrab?'Взять ключ':'⬆ Прыжок';
  if(action.textContent!==buttonLabel){
    action.textContent=buttonLabel;action.setAttribute('aria-label',canGrab?'Взять ключ':'Прыжок');
  }
  if(g.jumpBuffer>0&&canGrab&&grabStandingKey())g.jumpBuffer=0;
  g.coyote=p.on?.105:Math.max(0,g.coyote-dt);
  const pad=g.pads.find(o=>Math.abs(o.x-p.x)<25);
  if(!pad)g.springReady=true;
  if(pad&&p.on&&g.springReady&&(dx||pressed.jump)){
    p.vy=pad.kind==='bubbles'?-740:-665;p.on=false;p.support=null;g.springReady=false;g.jumpBuffer=0;g.coyote=0;
  }else if(g.jumpBuffer>0&&g.coyote>0){
    p.vy=-535*g.level.jump;p.on=false;p.support=null;g.jumpBuffer=0;g.coyote=0;
  }else g.jumpBuffer=Math.max(0,g.jumpBuffer-dt);
  if(dx){$('right').classList.remove('guide-pulse');p.dir=dx;p.walk+=dt*16;}
  p.vx=terrain?.kind==='ice'?p.vx+(dx*265-p.vx)*Math.min(1,dt*(dx?7:3)):dx*265;
  const drift=terrain?.kind==='wind'&&!p.on?terrain.direction*48:terrain?.kind==='conveyor'&&p.on?terrain.direction*62:0;
  p.x=rint(p.x+(p.vx+drift)*dt,24,g.total+12);
  if(g.j<g.questions.length){
    const x=gateAt(g.j),plate=g.switches.find(o=>o.gate===g.j);
    p.x=Math.min(p.x,x-29);
    if(plate&&p.y>=F-26&&Math.abs(p.x-plate.x)<30&&!g.tileReady.has(g.j)){
      g.tileReady.add(g.j);info('Плитка включила ворота!');
    }
    if(!g.open&&p.x>x-311){
      if(!plate||g.tileReady.has(g.j)){g.open=true;auto(false);present(true);}
      else cue('Плитка открывает ключи','Наступи на жёлтую плитку на дорожке.');
    }
  }
  p.vy+=990*dt;p.y+=p.vy*dt;p.on=false;p.support=null;
  meetEnemies(oldY);
  for(const obj of g.platforms){
    if(obj.kind==='crumble'&&obj.crumbleAt&&g.elapsed>=obj.crumbleAt){obj.hiddenUntil=g.elapsed+1.4;obj.crumbleAt=0;}
  }
  if(p.vy>=0){
    let landing=null, surface=null;
    for(const obj of [...g.platforms,...g.ground]){
      const s=currentSurface(obj,g.elapsed);
      if(s&&p.x+8>s.a&&p.x-8<s.b&&oldY<=s.y+3&&p.y>=s.y&&(!surface||s.y<surface.y)){landing=obj;surface=s;}
    }
    if(landing){
      p.y=surface.y;p.vy=0;p.on=true;p.support=landing;
      if(landing.kind==='crumble'&&!landing.crumbleAt)landing.crumbleAt=g.elapsed+.68;
    }
  }
  if(p.on){g.keyTakenInJump=false;g.lastKeyX=-999;}
  if(g.open){
    const mode=modeAt(g.j),height=keyHeight(g.j),nearShoulder=Math.abs(p.y-34-height)<(mode==='high'?42:36);
    const swinging=mode!=='run'&&!g.keyTakenInJump&&p.vy<-8;
    if(swinging&&nearShoulder){
      const q=g.questions[g.j],list=choices(q);
      for(let j=0;j<list.length;j++){
        const x=keyAt(g.j,j);
        if(Math.abs(p.x-x)<29&&(!Number.isFinite(g.lastKeyX)||Math.abs(g.lastKeyX-x)>34)){
          g.lastKeyX=x;g.keyTakenInJump=true;hitKey(list[j]);
          if(mode!=='run')p.vy=Math.max(p.vy,-125);
          break;
        }
      }
    }
  }
  for(const gem of g.gems){
    if(gem.taken||Math.abs(gem.x-p.x)>26||Math.abs(gem.y-(p.y-32))>36)continue;
    gem.taken=true;g.score++;scoreboard();
  }
  if(g.shield&&!g.shield.taken&&Math.abs(g.shield.x-p.x)<25&&Math.abs(g.shield.y-(p.y-30))<28){
    g.shield.taken=true;g.haveShield=true;g.score++;scoreboard();info('Найден щит! Он защитит от одного столкновения.');
  }
  if(p.y>H+72)fall();
  if(g.j===g.questions.length&&p.x>g.total-56){
    const keeper=g.foes.find(x=>x.kind==='keeper'&&!x.dead);
    if(keeper){p.x=g.total-57;if(!g.open)cue('Сначала страж!','Вернись чуть назад и запрыгни на него сверху.');}
    else{finish();return;}
  }
  const target=p.x-viewW*.33;
  g.cam+=(rint(target,0,Math.max(0,g.total+90-viewW))-g.cam)*Math.min(1,dt*7);
  if(Math.floor(g.elapsed*12)!==Math.floor((g.elapsed-dt)*12)){W.dataset.x=String(Math.round(p.x));W.dataset.y=String(Math.round(p.y));}
}
let viewW=900,scale=1;
function fit(){
  const {width,height}=W.getBoundingClientRect();if(!width||!height)return;
  const dpr=Math.min(2,devicePixelRatio||1);
  W.width=Math.round(width*dpr);W.height=Math.round(height*dpr);
  scale=W.height/H;viewW=W.width/scale;
}
new ResizeObserver(()=>{if(g)fit();}).observe(W);
function rect(x,y,w,h,fill,r=0){
  ctx.fillStyle=fill;
  if(!r)ctx.fillRect(x,y,w,h);else if(ctx.roundRect){ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill();}else ctx.fillRect(x,y,w,h);
}
function oval(x,y,a,b,color){
  ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y,a,b,0,0,Math.PI*2);ctx.fill();
}
function glyph(s,x,y,size,color='#fff5cf'){
  ctx.font='900 '+size+'px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=color;ctx.fillText(s,x,y);
}
function tower(x,unlocked){
  rect(x-16,F-111,34,111,unlocked?'#417f63':'#755d54',8);rect(x-23,F-119,48,21,unlocked?'#91df9b':'#b4785c',7);
  glyph(unlocked?'✓':'✦',x,F-71,22,unlocked?'#c9ffbd':'#ffe694');
  if(!unlocked){rect(x-32,F-166,66,32,'#fff1bc',9);glyph('🔒',x+1,F-150,17,'#4b3b25');}
}
function star(x,y,c){
  ctx.fillStyle=c;ctx.beginPath();
  for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,r=k%2===0?12:5;const xx=x+Math.cos(a)*r,yy=y+Math.sin(a)*r;if(k===0)ctx.moveTo(xx,yy);else ctx.lineTo(xx,yy);}
  ctx.closePath();ctx.fill();
}
const hue=(h,s,l)=>'hsl('+h+' '+s+'% '+l+'%)';
function ground(obj,theme){
  const surf=currentSurface(obj,g.elapsed);
  if(!surf)return;
  let {a,b,y}=surf;
  const {kind}=obj;
  if(kind==='crumble'&&obj.crumbleAt)a+=Math.sin(g.elapsed*57)*2,b+=Math.sin(g.elapsed*57)*2;
  const earth=kind==='raft'?'#98643a':kind==='lift'?'#3d6267':kind==='stone'?'#667d80':kind==='crumble'?'#956d62':y===F?theme.earth:'#987353';
  rect(a,y,b-a,Math.max(16,y===F?H-F+25:22),earth,y===F?0:6);
  rect(a,y-3,b-a,10,kind==='raft'?'#e6bc62':kind==='lift'?'#6fcfb6':kind==='crumble'?'#ffbf8c':theme.grass,5);
  if(y===F){
    for(let x=a+15;x<b-8;x+=37){oval(x,y+24+(x%3)*6,4,2,'#b2a385');oval(x+7,y+55-(x%5)*5,8,3,'#2d413233');}
    for(let x=a+19;x<b-8;x+=71){rect(x,y-10,3,8,theme.grass,1);oval(x+3,y-10,4,2,theme.grass);}
  }else if(kind==='crumble')glyph('≋',a+20,y+12,19,'#4c382d');
  else if(kind==='lift'){glyph('↕',(a+b)/2,y-13,21,'#153c39');}
  else if(kind==='raft'){for(let x=a+12;x<b-2;x+=16)rect(x,y+6,2,13,'#704c39',1);}
}
function scenery(x,n,theme){
  const y=F-103-(n%3)*11, type=g.level.theme[2];
  const tint=n%2?theme.tree:theme.tree2;
  if(type==='fungi'){
    rect(x-8,y+4,16,84,'#d2ab86',8);oval(x,y,37,21,tint);oval(x-12,y-6,5,3,'#f5dfba');oval(x+6,y-11,6,4,'#f5dfba');oval(x+19,y+3,4,2,'#f5dfba');return;
  }
  if(type==='crystals'||type==='coral'){
    for(const [dx,height] of [[-16,57],[5,95],[22,68]]){
      ctx.fillStyle=dx===5?theme.tree2:tint;ctx.beginPath();ctx.moveTo(x+dx-8,F);ctx.lineTo(x+dx-6,F-height+19);ctx.lineTo(x+dx,F-height);ctx.lineTo(x+dx+10,F-height+21);ctx.lineTo(x+dx+8,F);ctx.closePath();ctx.fill();
      rect(x+dx-2,F-height+20,3,height*.55,'#d4fffa70',2);
    }return;
  }
  if(type==='ruins'||type==='towers'){
    rect(x-14,F-107,28,107,tint,2);rect(x-19,F-108,38,6,theme.tree2);
    rect(x-3,F-85,7,12,'#f6c876a0',2);
    for(let d=0;d<3;d++)rect(x-10+d*8,F-115,4,9,tint);
    return;
  }
  if(type==='clouds'){oval(x,y+17,47,11,'#f0ffff77');oval(x-9,y+9,19,12,'#f0ffff77');return;}
  if(type==='reeds'){
    for(let i=0;i<4;i++){const xx=x+(i-2)*12,high=26+(i*13+n*9)%43;rect(xx,F-high,3,high,tint,1);oval(xx+1,F-high,4,11,theme.tree2);}
    return;
  }
  if(type==='peaks'){
    ctx.fillStyle=tint;ctx.beginPath();ctx.moveTo(x-48,F);ctx.lineTo(x-5,y-42);ctx.lineTo(x+53,F);ctx.closePath();ctx.fill();
    ctx.fillStyle='#f8f7e4ba';ctx.beginPath();ctx.moveTo(x-19,y-6);ctx.lineTo(x-5,y-42);ctx.lineTo(x+10,y-9);ctx.lineTo(x-5,y-16);ctx.closePath();ctx.fill();return;
  }
  if(type==='palms'||type==='bamboo'){
    ctx.strokeStyle=tint;ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(x,F);ctx.quadraticCurveTo(x-23,y+32,x+5,y);ctx.stroke();
    for(let i=-1;i<2;i++){oval(x+i*19,y+i*5,24,8,theme.tree2);}
    return;
  }
  rect(x-5,y+15,11,F-y-15,theme.trunk,4);
  if(type==='hedges')rect(x-35,y+12,70,75,tint,23);
  else{oval(x,y,33+(n%4)*5,36+(n%3)*10,tint);oval(x-16,y-8,16,23,theme.tree2);}
  if(type==='fruit'||type==='lights'){
    for(let i=0;i<5;i++)oval(x-22+i*10,y-16+(i%3)*15,3+(i%2),3+(i%2),'#ffd463');
  }
}
function render(){
  ctx.setTransform(scale,0,0,scale,0,0);
  const p=g.p, [skyHue,bioHue]=g.level.theme,night=g.level.night;
  const theme={grass:hue(bioHue,40,night?49:61),earth:hue(bioHue,18,night?32:36),trunk:hue(bioHue,28,31),tree:hue(bioHue,28,night?35:49),tree2:hue(bioHue,37,night?47:63)};
  const sky=ctx.createLinearGradient(0,0,0,H);sky.addColorStop(0,hue(skyHue,night?43:46,night?26:72));sky.addColorStop(1,hue(night?bioHue:skyHue-23,night?38:62,night?49:91));rect(0,0,viewW,H,sky);
  oval(viewW*.83,97,night?34:44,night?34:44,night?'#ffefc8':'#ffe7a1');
  if(night){
    for(let n=0;n<29;n++){const x=(n*137+23)%viewW,y=30+(n*47)%190;oval(x,y,1.4+n%3*.35,1.4+n%3*.35,'#ffe9b9c0');}
  }else for(let n=0;n<5;n++){
    const x=((n*268-g.cam*.17)%(viewW+320)+viewW+320)%(viewW+320)-125,y=115+(n%3)*35;
    oval(x,y,61,12,'#ffffed88');oval(x+12,y-10,32,19,'#ffffed88');
  }
  for(let layer=0;layer<3;layer++)for(let n=-1;n<Math.ceil(viewW/190)+2;n++){
    const x=n*243-(g.cam*(.12+layer*.14)%243),y=378-layer*11+((n+8)%3)*18;
    oval(x,y,210,layer?110:155,hue(bioHue+layer*8,24+layer*5,(night?39:65)-layer*5));
  }
  ctx.save();ctx.translate(-g.cam,0);
  for(let n=0;n<Math.ceil(g.total/136);n++){
    const x=n*136+20;if(x<g.cam-100||x>g.cam+viewW+100)continue;
    scenery(x,n,theme);
  }
  rect(-40,F+23,g.total+410,H-F+18,hue(skyHue+17,39,night?39:58));
  for(let n=0;n<Math.ceil(g.total/48);n++){const x=n*48;if(x>g.cam-48&&x<g.cam+viewW+48)rect(x+Math.sin(g.elapsed+n)*7,F+38+n%4*8,22,2,'#e4ffff66',1);}
  for(const obj of [...g.ground,...g.platforms])if(obj.b>=g.cam-70&&obj.a<=g.cam+viewW+70)ground(obj,theme);
  for(const item of g.grooves){
    if(item.b<g.cam||item.a>g.cam+viewW)continue;
    if(item.kind==='wind'){
      for(let n=0;n<6;n++){const x=item.a+(n*55+g.elapsed*item.direction*55%(item.b-item.a)+item.b-item.a)%(item.b-item.a);rect(x,F-108-(n%3)*18,20,2,'#f5fff8a7',1);}
    }else for(const obj of g.ground){
      const a=Math.max(item.a,obj.a),b=Math.min(item.b,obj.b);if(b<=a)continue;
      rect(a,F-2,b-a,6,item.kind==='ice'?'#bfeaf6':'#966f50');
      for(let x=a+13;x<b-8;x+=30)glyph(item.kind==='ice'?'◇':item.direction>0?'›':'‹',x,F+9,14,'#e6fff0');
    }
  }
  for(const p of g.pads){
    if(p.x<g.cam-30||p.x>g.cam+viewW+30)continue;
    rect(p.x-6,F-26,12,26,'#e0b291',6);oval(p.x,F-27,20,11,p.kind==='bubbles'?'#7ddde0':'#ffd36b');
    glyph('↟',p.x,F-30,16,'#765435');
  }
  for(const s of g.switches){
    if(s.x<g.cam-35||s.x>g.cam+viewW+35)continue;
    rect(s.x-29,F-10,58,13,g.tileReady.has(s.gate)?'#79dbb3':'#ffb74a',5);glyph('◆',s.x,F-19,14,g.tileReady.has(s.gate)?'#bdffcd':'#ffe3a1');
  }
  for(let n=0;n<g.questions.length;n++){const x=gateAt(n);if(x>g.cam-50&&x<g.cam+viewW+50)tower(x,n<g.j);}
  for(const gem of g.gems)if(!gem.taken&&gem.x>g.cam-15&&gem.x<g.cam+viewW+15)star(gem.x,gem.y+Math.sin(g.elapsed*4+gem.x*.1)*4,'#ffdf67');
  if(g.open){
    const list=choices(g.questions[g.j]);
    list.forEach((v,j)=>{
      const x=keyAt(g.j,j),y=keyHeight(g.j)+Math.sin(g.elapsed*4+j)*3;
      oval(x,y,36,30,'#ffe99270');rect(x-29,y-24,58,48,'#fff6c7',9);rect(x-27,y+20,54,6,'#bd8f39',3);glyph(v,x,y-1,v.length>4?17:v.length>2?21:29,'#3e422e');
    });
  }
  if(g.shield&&!g.shield.taken){
    const {x,y}=g.shield, yy=y+Math.sin(g.elapsed*3)*3;
    oval(x,yy,18,17,'#83ffd080');glyph('🛡',x,yy,25,'#16755a');
  }
  for(const e of g.foes){
    if(e.dead)continue;
    const {x,y,h}=enemyPosition(e), big=e.kind==='keeper', fly=e.kind==='wing';
    if(x<g.cam-60||x>g.cam+viewW+60)continue;
    const w=big?31:fly?19:22, bounce=Math.sin(g.elapsed*7+e.phase)*3;
    oval(x,y-2,w*.81,4,'#1c343b44');
    if(fly){oval(x-15,y-h+9+bounce,13,6,'#f9e4f0b0');oval(x+15,y-h+9-bounce,13,6,'#f9e4f0b0');}
    if(!fly){oval(x-12+bounce,y-3,8,4,'#432b51');oval(x+12-bounce,y-3,8,4,'#432b51');}
    oval(x,y-h*.52,w,h*.48,big?'#9458a5':fly?'#de8275':'#826cbe');
    oval(x,y-h*.58,w*.82,h*.28,big?'#bc8ace':fly?'#ffbba3':'#bbadeb');
    oval(x-7,y-h*.57,4,5,'#201f32');oval(x+7,y-h*.57,4,5,'#201f32');
    if(big)glyph('♛',x,y-h-7,29,'#ffda7f');
  }
  const crown=g.total-27;
  rect(crown-2,F-116,5,116,'#f9f0cd',1);rect(crown,F-112,42,27,'#fbbd5c',3);glyph('★',crown+18,F-99,14,'#633f17');
  rect(crown-35,F-40,68,39,'#ad6735',7);rect(crown-36,F-51,70,21,'#d68940',8);rect(crown-7,F-38,14,17,'#ffd368',3);
  oval(p.x,F-3,23,5,'#1e3d3d59');
  ctx.save();ctx.translate(p.x,p.y);ctx.scale(p.dir,1);
  const moving=pressed.left!==Boolean(pressed.right||autoRun), s=moving&&p.on?Math.sin(p.walk)*11:0;
  ctx.lineWidth=7;ctx.lineCap='round';ctx.strokeStyle='#af6129';ctx.beginPath();ctx.moveTo(-16,-18);ctx.lineTo(-20+s,-4);ctx.moveTo(-2,-17);ctx.lineTo(-2-s,-5);ctx.stroke();
  const bounce=moving&&p.on?Math.abs(s)*.32:0;
  if(g.haveShield)oval(0,-35,40,44,'#a0ffca66');
  if(sprite.complete&&sprite.naturalWidth){if(g.elapsed<g.safeUntil&&Math.floor(g.elapsed*9)%2===0)ctx.globalAlpha=.55;ctx.drawImage(sprite,-41,-75-bounce,78,76);}
  else glyph('🦁',0,-30,51);
  ctx.restore();ctx.restore();
}
function loop(now){
  if(!g)return;
  const dt=last?Math.min(.026,(now-last)/1000):.016;last=now;g.elapsed+=dt;
  if(!g.over)update(dt);
  render();
  if(!g.over)frame=requestAnimationFrame(loop);
}
const keyboard={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',ArrowUp:'jump',Space:'jump',KeyW:'jump'};
window.addEventListener('keydown',e=>{const k=keyboard[e.code];if(!g||g.over||!k||e.ctrlKey||e.altKey||e.metaKey)return;e.preventDefault();if(k==='left')auto(false);pressed[k]=true;});
window.addEventListener('keyup',e=>{const k=keyboard[e.code];if(k)pressed[k]=false;});
window.addEventListener('blur',()=>{resetControls();auto(false);});
document.addEventListener('visibilitychange',()=>{if(document.hidden){resetControls();auto(false);stopVoice();}});
document.querySelectorAll('[data-control]').forEach(b=>{
  const k=b.dataset.control;
  b.addEventListener('pointerdown',e=>{e.preventDefault();if(k==='left')auto(false);b.setPointerCapture(e.pointerId);pressed[k]=true;b.classList.add('pressed');if(k==='jump'&&g)g.jumpBuffer=.16;});
  const release=()=>{pressed[k]=false;b.classList.remove('pressed');};
  b.addEventListener('pointerup',release);b.addEventListener('pointercancel',release);b.addEventListener('lostpointercapture',release);
});
$('select-track').onchange=refreshLevels;
$('select-level').onchange=()=>levelNote();
$('auto-run').onclick=()=>auto(!autoRun);
$('play').onclick=()=>start();
$('back').onclick=$('reset-home').onclick=$('win-home').onclick=menu;
$('next-level').onclick=()=>g.phase<2?start(g.track,g.i,g.phase+1):start(g.track,g.i+1,0);
$('win').addEventListener('cancel',e=>{e.preventDefault();menu();});
refreshLevels();write();
})();
