const BarryWorlds = (() => {
  const names={
    meadow:'По мягкой траве можно просто бежать.', creek:'Перед ручьём нажми «Прыжок».',
    stones:'По камням можно перескочить ручей.', lift:'Прокатись на платформе с фонариком.',
    raft:'Дождись плота или перепрыгни ручей.', spring:'Золотой гриб подбрасывает Барри.',
    ice:'Барри немного скользит; отпускай стрелку заранее.', wind:'В воздухе ветер немного сдвигает Барри.',
    stairs:'Используй ступеньки, чтобы подняться к звёздам.', crumble:'Плитка шатается: прыгни, пока стоит.',
    switch:'Наступи на цветную плитку, чтобы появились ключи.', bubbles:'Прыгни на пузырь-батут, чтобы достать звезду.',
    conveyor:'На ленте стрелки показывают, куда она везёт.', canyon:'В ущелье есть небольшие островки.',
  };
  // Name, biome, alternating terrain, key pickup, ground rhythm, jump strength.
  const raw = {
    read:[
      ['Лужайка светлячков','glade','meadow meadow creek','run',650,1],
      ['Мост из слогов','brook','stones creek stones','jump',716,1],
      ['Грибные батуты','mushroom','spring meadow spring','high',746,1.06],
      ['Башни ветра','peaks','wind stairs wind','jump',768,1.04],
      ['Каменный лабиринт','ruins','stairs canyon stones','run',756,1],
      ['Сад тайных плит','garden','switch creek switch','jump',738,1],
      ['Скользкий дворец','ice','ice meadow ice','run',776,1],
      ['Стеклянная тропа','crystal','crumble stairs crumble','jump',750,1.03],
      ['Облачный лифт','cloud','lift wind lift','high',784,1.08],
      ['Река картинок','lake','raft stones raft','jump',766,1],
      ['Светящиеся пещеры','cave','canyon bubbles canyon','high',790,1.12],
      ['Поющие заросли','bamboo','conveyor switch stairs','run',752,1],
      ['Маяк предложений','dusk','lift raft stones','mixed',812,1.07],
      ['Праздник сказки','aurora','spring switch wind lift','mixed',806,1.1],
    ],
    math:[
      ['Пляж цифр','beach','meadow stones meadow','run',682,1],
      ['Огород сокровищ','orchard','stairs meadow stairs','jump',706,1],
      ['Бухта пузырей','reef','bubbles creek bubbles','high',754,1.09],
      ['Долина двух берегов','river','raft canyon raft','run',792,1.03],
      ['Мельница сложения','mill','conveyor lift conveyor','jump',802,1.03],
      ['Пески вычитания','dunes','wind crumble stones','mixed',778,1.06],
      ['Снежная считалка','snow','ice switch ice','jump',764,1],
      ['Ступени к луне','moon','stairs lift wind','high',798,1.13],
      ['Рельсы чисел','rail','conveyor stones crumble','mixed',814,1.05],
      ['Фестиваль чисел','firefly','bubbles raft spring switch','mixed',820,1.1],
    ],
  };
  const themes={
    glade:[151,78,'trees'],brook:[171,105,'reeds'],mushroom:[279,347,'fungi'],peaks:[199,111,'peaks'],
    ruins:[41,129,'ruins'],garden:[112,145,'hedges'],ice:[196,209,'crystals'],crystal:[254,177,'crystals'],
    cloud:[212,132,'clouds'],lake:[184,128,'reeds'],cave:[231,173,'crystals'],bamboo:[126,67,'bamboo'],
    dusk:[329,176,'towers'],aurora:[276,137,'lights'],beach:[39,171,'palms'],orchard:[62,104,'fruit'],
    reef:[179,145,'coral'],river:[194,86,'reeds'],mill:[70,128,'towers'],dunes:[32,76,'peaks'],
    snow:[205,214,'peaks'],moon:[245,266,'clouds'],rail:[19,150,'ruins'],firefly:[166,97,'lights'],
  };
  const byTrack=Object.fromEntries(Object.entries(raw).map(([track,rows])=>[track,rows.map(([name,biome,patterns,pickup,stride,jump],i)=>({
    name,biome,patterns:patterns.split(' '),pickup,stride,jump,theme:themes[biome],i,track,
    night:['dusk','aurora','cave','moon','firefly'].includes(biome),
  }))]));
  const stage=(level,index)=>level.patterns[index%level.patterns.length];
  const keyMode=(level,index)=>level.pickup==='mixed'?(index%3===0?'run':index%3===1?'jump':'high'):level.pickup;
  const gate=(level,i)=>590+i*level.stride;
  const gaps={meadow:0,creek:105,stones:142,lift:190,raft:205,spring:168,ice:96,wind:126,stairs:115,crumble:166,switch:74,bubbles:171,conveyor:100,canyon:180};
  function geometry(level,count,floor){
    const ground=[],platforms=[],gems=[],special=[],grooves=[],pads=[],switches=[];
    const total=gate(level,count-1)+425;
    let a=0;
    for(let n=0;n<count;n++){
      const x=gate(level,n),id=stage(level,n);
      const tier=54+(n%3)*10+(level.i%3)*7;
      const shelf=(a,b,y,kind='plain',extra={})=>platforms.push({a,b,y,kind,...extra});
      if(n===0||['stairs','canyon','crumble','lift','bubbles','spring'].includes(id)){
        shelf(x-455,x-384,floor-tier,id==='crumble'?'crumble':'plain');
        if(id==='stairs'||id==='canyon'){shelf(x-523,x-459,floor-30);shelf(x-382,x-312,floor-tier-37);}
      }else if(id==='switch')shelf(x-446,x-378,floor-tier);
      else shelf(x-432+(level.i%4)*11,x-353+(level.i%4)*11,floor-tier);
      gems.push({x:x-421,y:floor-tier-29},{x:x-305,y:floor-44},{x:x-20,y:floor-70},{x:x+60,y:floor-41});
      if(id==='switch')switches.push({gate:n,x:x-323});
      if(n>=count-1)continue;
      const left=x+164+(level.i%5)*9+(n%2)*12;
      const type=id, width=gaps[type],right=left+width;
      if(width){ground.push({a,b:left,y:floor,kind:'ground'});a=right;}
      if(type==='stones'||type==='canyon')shelf(left+35,right-27,floor-21,'stone');
      if(type==='raft')shelf(left+25,left+104,floor-10,'raft',{travel:52,phase:n*.7});
      if(type==='lift')shelf(left+56,right-43,floor-27,'lift',{travel:55,phase:n*.31});
      if(type==='crumble')shelf(left+43,right-31,floor-22,'crumble');
      if(type==='spring'||type==='bubbles'){pads.push({x:left-43,kind:type});shelf(left+51,right-26,floor-28,'stone');gems.push({x:left+33,y:floor-190});}
      if(type==='ice'||type==='wind'||type==='conveyor')grooves.push({a:left-118,b:right+108,kind:type,direction:(n+level.i)%3===0?-1:1});
      if(type==='stairs')shelf(left+27,right-25,floor-23,'stone');
      if(width)special.push({a:left,b:right,kind:type});
    }
    ground.push({a,b:total+350,y:floor,kind:'ground'});
    return {total,ground,platforms,gems,special,grooves,pads,switches};
  }
  return {byTrack,stage,keyMode,gate,geometry,names};
})();
if(typeof module!=='undefined')module.exports=BarryWorlds;
