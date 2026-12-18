const Bukvik = (() => {
  const pick = (xs, n) => xs[(n % xs.length + xs.length) % xs.length];
  const letters = (text) => text.split(' ').map(x => ({kind:'letter', answer:x}));
  const builds = (text) => text.split(' ').map(x => ({kind:'build', parts:x.split('-'), answer:x.replaceAll('-','')}));
  const picture = (text, answer, ...choices) => ({kind:'picture', text,answer,choices:[answer,...choices]});
  const reading = [
    ['Первые звуки','А · У · О · М · С',letters('А У О М С')],
    ['Сливаем звуки','МА · МУ · МО · СА · СО',builds('М-А М-У М-О С-А С-О')],
    ['Первые слова','МАМА · СОМ · ОСА', [ ...builds('МА-МА СО-М О-СА'),picture('СОМ','🐟','🐱','🐝'),picture('ОСА','🐝','🐟','🐱') ]],
    ['Новые буквы','Л · Н · И · Т · К',letters('Л Н И Т К')],
    ['Читаем короткие слова','КИТ · КОТ · НОС · ЛУК',[ ...builds('КИ-Т КО-Т НО-С ЛУ-К'),picture('КИТ','🐋','🐱','🐭'),picture('КОТ','🐱','🐋','🐭') ]],
    ['Ещё пять букв','Р · П · Д · Б · В',letters('Р П Д Б В')],
    ['Слова в два слога','РАМА · РЫБА · БАНАН',[...letters('Ы'),...builds('РА-МА РЫ-БА БА-НАН ДО-М'),picture('РЫБА','🐟','🍌','🏠'),picture('БАНАН','🍌','🐟','🏠')]],
    ['Слушаем внимательно','Г · З · Х · Ш · Ж',letters('Г З Х Ш Ж')],
    ['Знакомимся с новыми звуками','Е · Ё · Й · Ч · Ц',letters('Е Ё Й Ч Ц')],
    ['Читаем с картинками','ЁЖ · ЧАЙ · ЦЫПЛЁНОК',[...builds('Ё-Ж ЧА-Й ЗА-МОК'),picture('ЧАЙ','🍵','🐥','🦔'),picture('ЁЖ','🦔','🐥','🍵'),picture('ЦЫПЛЁНОК','🐥','🦔','🍵')]],
    ['Особые буквы и знаки','Щ · Ф · Э · Ю · Я · Ь · Ъ',letters('Щ Ф Э Ю Я Ь Ъ')],
    ['Слова со знаками','КОНЬ · ПОДЪЕЗД · МЯЧ',[...builds('КО-Н-Ь ПОД-ЪЕЗД МЯ-Ч'),picture('МЯЧ','⚽','🐴','🦔'),picture('КОНЬ','🐴','⚽','🦔')]],
    ['Первые предложения','Читаем и выбираем картинку',[
      picture('КОТ СПИТ.','😺💤','😺🧶','🐶💤'),picture('ЛИСА В ЛЕСУ.','🦊🌲','🐻🌲','🦊🏠'),
      picture('У МАМЫ ЗОНТ.','👩☂️','👩🍌','🧒☂️'),picture('У ПАПЫ МЯЧ.','👨⚽','👨📖','🧒⚽'),
      picture('ЁЖ НЕСЁТ ЯБЛОКО.','🦔🍎','🦔🍐','🐿️🍎')]],
    ['Читаем маленькую историю','Три фразы про кота и мяч',[
      picture('У МАШИ КОТ.','👧🐱','👧🐶','👦🐱'),
      picture('МАША ДАЛА КОТУ МЯЧ.','🐱⚽','🐱🥛','🐶⚽'),
      picture('КОТ ИГРАЛ, А ПОТОМ УСНУЛ.','🐱💤','🐶💤','🐱🍽️'),
      picture('С ЧЕМ ИГРАЛ КОТ?','⚽','🧶','🍎')]],
  ];
  const number = (n) => ({kind:'number',answer:String(n),n});
  const count = (n,emoji) => ({kind:'count',answer:String(n),n,emoji});
  const calc = (a,b,op) => ({kind:'calc',answer:String(op==='+'?a+b:a-b),a,b,op});
  const compare = (a,b) => ({kind:'compare',answer:a===b?'=':a>b?'>':'<',a,b,choices:['<','=','>']});
  const seq = (n) => ({kind:'sequence',answer:String(n),n});
  const math = [
    ['Цифры от 0 до 5','Услышь и найди цифру',[0,1,2,3,4,5].map(number)],
    ['Счёт до 5','Один предмет — одно число',[1,3,2,5,0,4].map((n,i)=>count(n,pick(['🍎','🍓','🐟','⭐'],i)))],
    ['Цифры от 6 до 10','Цифры и предметы',[6,7,8,9,10].map(number).concat([7,9,10].map(n=>count(n,'🫐')))],
    ['Кто больше?','Сравни количество',[compare(2,4),compare(5,3),compare(4,4),compare(7,9),compare(10,8)]],
    ['Складываем до 10','Соединяем две группы',[calc(1,2,'+'),calc(2,3,'+'),calc(4,3,'+'),calc(4,4,'+'),calc(6,4,'+')]],
    ['Вычитаем до 10','Убираем часть группы',[calc(3,1,'−'),calc(5,2,'−'),calc(6,3,'−'),calc(8,3,'−'),calc(10,4,'−')]],
    ['Числа от 11 до 15','Знакомимся с числами второго десятка',[11,12,13,14,15].map(number).concat([12,15].map(n=>count(n,'🔵')))],
    ['Числа от 16 до 20','Продолжаем счёт',[16,17,18,19,20].map(number).concat([17,20].map(n=>count(n,'🔵')))],
    ['Числовая дорожка','Найди пропущенное число',[seq(2),seq(5),seq(9),seq(12),seq(16),seq(19)]],
    ['Примеры до 20','Закрепляем сложение и вычитание',[calc(9,4,'+'),calc(15,3,'−'),calc(12,5,'+'),calc(18,6,'−'),calc(11,9,'+'),calc(20,3,'−')]],
  ];
  const tracks = {read:{title:'Чтение',icon:'АБ',summary:'Звуки, буквы, слоги, слова и первые фразы',levels:reading},math:{title:'Математика',icon:'123',summary:'Цифры, счёт, сравнение и примеры до 20',levels:math}};
  const alphabet = 'АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ'.split('');
  const key=(track,i,j)=>[track,i,j].join(':');
  const round=(id)=>{const [t,i,j]=id.split(':');return tracks[t]?.levels[i]?.[2][j];};
  const reviewQueue=(state)=>Object.keys(state.review).filter(id=>state.review[id]>0 && round(id)).slice(0,10);
  const randomOrder=(items,seed)=>{const arr=[...items];for(let i=arr.length-1;i>0;i--){seed=(seed*1664525+1013904223)>>>0;const j=seed%(i+1);[arr[i],arr[j]]=[arr[j],arr[i]];}return arr;};
  const choices=(q, seed, part=0)=>{
    let correct=q.answer, extras=[];
    if(q.kind==='build'){correct=q.parts[part];const pool=correct.length===1?alphabet:['МА','МУ','МО','СА','СО','ЛА','РА','НА','ТА','БА','КА','ПА','НИ','НАМ','ЛОМ','ДОМ'];extras=randomOrder(pool.filter(x=>x!==correct),seed);}
    else if(q.kind==='letter'){extras=randomOrder(q.pool.filter(x=>x!==correct),seed);}
    else if(q.choices){extras=q.choices.filter(x=>x!==correct);}
    else {const n=Number(correct);extras=[n+1,n-1,n+2,n-2].filter(x=>x>=0&&x<=20).map(String);}
    return randomOrder([...new Set([correct,...extras])].slice(0,3),seed+83);
  };
  for(const track of Object.values(tracks)) for(const [,,rounds] of track.levels){
    const pool=rounds.filter(x=>x.kind==='letter').map(x=>x.answer);
    for(const q of rounds) if(q.kind==='letter') q.pool=pool.length>=3?pool:['А','У','Ы','И'];
  }
  const fresh=()=>({done:{},review:{},last:null});
  const nextLevel=(state,track)=>{const i=tracks[track].levels.findIndex((_,i)=>!state.done[track+':'+i]);return i<0?tracks[track].levels.length-1:i;};
  const stars=(state)=>Object.keys(state.done).length;
  return {tracks,alphabet,key,round,reviewQueue,choices,fresh,nextLevel,stars};
})();
if(typeof module!=='undefined')module.exports=Bukvik;
