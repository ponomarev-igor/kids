(() => {
const B=(x,y,w,k='wood')=>[x,y,w,22,k], G=(x,y,n,d=37)=>Array.from({length:n},(_,i)=>[x+i*d,y]);
const floor=w=>[0,468,w,72,'ground'], ground=(x,w)=>[x,468,w,72,'ground'];
const art={house:'🏠',tunnel:'🚪',cave:'⛏',vault:'🗝'};
window.BukvikRooms=[
 {door:[319,468],icon:art.house,name:'Домик светлячков',theme:'meadow',width:972,spawn:[82,468],exit:[889,468],platforms:[floor(972),B(205,398,151),B(379,339,161,'leaf'),B(570,398,139)],gems:[...G(126,437,5),...G(245,369,3),...G(415,307,3),...G(651,434,5)],enemies:[],movers:[],hint:'Загляни на чердак'},
 {door:[1031,468],icon:art.tunnel,name:'Тоннель под ручьём',theme:'river',width:1112,spawn:[82,468],exit:[1010,468],platforms:[floor(1112),B(232,396,155,'stone'),B(588,396,148,'stone'),B(800,355,123,'stone')],gems:[...G(127,437,5),...G(275,365,3),...G(455,438,7),...G(837,323,2)],enemies:[{x:667,y:468,min:610,max:778,type:'hopper'}],movers:[{x:391,y:392,w:92,h:22,dx:143,dy:-10,period:3.1,kind:'raft'}],hint:'Прокатись на подземном плоту'},
 {door:[1137,259],icon:art.cave,name:'Пещера звонких кристаллов',theme:'mill',width:1096,spawn:[76,468],exit:[1005,468],platforms:[floor(1096),B(182,391,143,'stone'),B(545,305,182,'stone'),B(761,388,152,'stone')],gems:[...G(130,438,4),...G(233,360,2),...G(585,276,4),...G(716,436,7)],enemies:[{x:734,y:356,min:678,max:830,type:'flyer'}],movers:[{x:387,y:410,w:106,h:21,dx:44,dy:-110,period:3.4,kind:'lift'}],hint:'Поймай подъёмник между кристаллами'},
 {door:[1258,468],icon:art.vault,name:'Сокровищница стража',theme:'tower',width:1344,spawn:[84,468],exit:[1256,468],platforms:[floor(1344),B(299,391,163,'stone'),B(527,336,205,'stone'),B(856,398,132,'stone')],gems:[...G(132,437,5),...G(350,362,3),...G(569,307,4),...G(961,431,6)],enemies:[{x:544,y:468,min:429,max:680,type:'guardian'},{x:906,y:369,min:825,max:983,type:'flyer'}],movers:[],hint:'Можно перепрыгнуть стража или пустить искру'}
].map(room=>({...room,checkpoints:[[95,468]],lessons:[],secrets:[]}));
const [house,river,mill,vault]=window.BukvikRooms;
// The short, flat rooms remain separate from these optional arcade trials.
window.BukvikTrials={
 1:{...river,name:'Подземная река',hint:'Найди две буквы. Сверху и у воды!',width:1660,
   spawn:[82,468],exit:[1577,468],checkpoints:[[95,468],[770,468],[1320,468]],
   platforms:[ground(0,395),ground(576,324),ground(1080,580),
     B(158,405,111,'stone'),B(276,350,117,'stone'),B(603,402,114,'stone'),
     B(738,366,115,'stone'),B(1100,405,117,'stone'),B(1224,355,110,'stone')],
   movers:[{x:386,y:449,w:107,h:21,dx:121,dy:-12,period:3.6,kind:'raft'},
     {x:883,y:443,w:96,h:21,dx:137,dy:-23,period:3.8,kind:'raft'}],
   runes:[{x:329,y:318,letter:'У'},{x:1130,y:439,letter:'А'}],
   gems:[...G(127,437,3),...G(201,374,2),...G(322,320,2),...G(616,433,5),
     ...G(759,335,2),...G(1097,438,4),...G(1238,326,3),...G(1400,435,4)],
   enemies:[{x:848,y:468,min:796,max:876,type:'hopper'},
     {x:1258,y:468,min:1170,max:1292,type:'charger'},
     {x:1440,y:468,min:1364,max:1507,type:'bug'}]},
 2:{...mill,name:'Кристальные шахты',hint:'Одна буква высоко, другая за жуком',width:1480,
   spawn:[76,468],exit:[1390,468],checkpoints:[[95,468],[674,468],[995,468]],
   platforms:[floor(1480),B(185,406,124,'stone'),B(301,355,130,'stone'),B(439,302,101,'stone'),
     B(521,242,114,'stone'),B(665,326,95,'stone'),B(765,381,139,'stone'),
     B(1030,398,126,'stone'),B(1164,346,117,'stone')],
   movers:[{x:399,y:412,w:91,h:22,dx:25,dy:-129,period:4.2,kind:'lift'}],
   runes:[{x:580,y:209,letter:'М'},{x:1123,y:437,letter:'А'}],
   gems:[...G(130,438,4),...G(312,324,3),...G(550,211,3),...G(663,438,5),...G(1054,369,3),...G(1182,317,3),...G(1270,438,3)],
   enemies:[{x:806,y:353,min:738,max:922,type:'flyer'},{x:857,y:468,min:779,max:951,type:'hopper'},
     {x:1145,y:468,min:1058,max:1234,type:'shell'}]}
};
})();
