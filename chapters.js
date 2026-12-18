const BarryChapters=(()=>{
  const stageNames=[
    ['Тропа гласных','Ручей согласных','Сундук первых слогов'],
    ['Охота за звуками','Мост соединений','Сторож слогов'],
    ['Ключи к словам','Картинки за ручьём','Сундук слов'],
  ];
  function chapter(track,i,source){
    let rows;
    const intro=source.filter(q=>q.kind==='letter'||q.kind==='number');
    if(track==='read'&&i===0){
      rows=[
        source.slice(0,3),
        [...source.slice(3),source[0]],
        [{kind:'build',parts:['М','А'],answer:'МА'},{kind:'build',parts:['С','О'],answer:'СО'},source[3],source[4]],
      ];
    }else{
      const cut=Math.ceil(source.length/2);
      rows=[source.slice(0,cut),source.slice(cut),source.filter((_,ix)=>ix%2===0).slice(0,4).reverse()];
    }
    const earlyTitles=track==='read'&&i<stageNames.length?stageNames[i]:
      track==='math'?['Собери первые ключи','Переправа с числами','Сундук счётчика']:
      intro.length?['Тропа новых звуков','Переправа с буквами','Сундук звуков']:
      ['Разведка','За зверьком по тропе','Сундук читателя'];
    return rows.map((questions,n)=>({title:earlyTitles[n],questions,phase:n}));
  }
  function levelFor(level,phase){
    const {patterns}=level;
    // Open ground for teaching; alternate traversal in practice, then combine with a final obstacle.
    const finale=['stones','crumble','spring','wind','lift','ice','canyon','raft','bubbles','stairs','conveyor','switch'];
    return {...level,patterns:phase===0?[patterns[0],'meadow',patterns[1]||patterns[0]]:
      phase===1?[patterns[1]||patterns[0],patterns[0],patterns.at(-1)]:
      [patterns.at(-1),finale[(level.i+(level.track==='math'?5:0))%finale.length],patterns[0]],
      stride:level.stride+phase*15,pickup:phase===0?'run':phase===1&&level.pickup==='run'?'jump':phase===2?'mixed':level.pickup};
  }
  return {chapter,levelFor};
})();
if(typeof module!=='undefined')module.exports=BarryChapters;
