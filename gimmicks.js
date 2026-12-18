/* Original character abilities and course-specific challenges. All visual items are game-world objects. */
(() => {
 const fruit=(x,y,n=2,min=false)=>({x,y,n,min}), bounce=(x,y,v=650)=>({kind:'spring',x,y,v}), air=(x,y,top,w=100)=>({kind:'wind',x,y,top,w}), trail=(x,y,w,dir)=>({kind:'boost',x,y,w,dir}), box=(x,y)=>({kind:'crate',x,y}), pad=(x,y)=>({kind:'wave',x,y});
 const main=[
   {name:'Пружинные грибы',fruit:[fruit(172,439,3,true),fruit(510,344),fruit(1590,436),fruit(2141,434)],objects:[bounce(291,412),bounce(1115,401),bounce(1770,393,630),box(248,447)]},
   {name:'Плоты и пузырьки',fruit:[fruit(152,437,3),fruit(1028,433),fruit(1648,436),fruit(2316,438)],objects:[pad(546,468),pad(1129,468),pad(2014,468)]},
   {name:'Потоки воздуха',fruit:[fruit(150,439,3),fruit(701,313),fruit(1164,230),fruit(1928,436)],objects:[air(680,341,160,84),air(971,392,150,114),air(2221,343,165,92)]},
   {name:'Разгонные дорожки',fruit:[fruit(150,438,3),fruit(727,437),fruit(1251,435,3),fruit(1860,437)],objects:[trail(373,467,80,1),trail(1230,467,90,1),trail(1800,467,105,1)]}
 ];
 const rooms=[
   {name:'Ящики с припасами',fruit:[fruit(157,438)],objects:[box(351,448),box(509,319),box(722,448)]},
   {name:'Подводные гейзеры',fruit:[fruit(141,435),fruit(493,442),fruit(874,322)],objects:[pad(317,396),pad(481,468),pad(804,468)]},
   {name:'Кристаллы над потоком',fruit:[fruit(150,435),fruit(452,323,3),fruit(641,278)],objects:[air(426,451,250,115),air(776,467,249,85)]},
   {name:'Щит стража и ящики',fruit:[fruit(150,438,3),fruit(379,358),fruit(765,438)],objects:[box(319,447),box(725,447),trail(989,467,87,1)]}
 ];
 const trials={
   1:{fruit:[fruit(240,439,3),fruit(633,436,3),fruit(1196,436,3)],objects:[pad(584,468),pad(1086,468)]},
   2:{fruit:[fruit(143,438,3),fruit(677,439,4),fruit(1026,437,3)],objects:[bounce(240,406,560),air(461,425,259,82),box(903,447)]}
 };
 const skins={
  bug:{hp:1,art:'beetle'},
  charger:{hp:1,art:'beetle'},
  shell:{hp:1,art:'beetle'},
  hopper:{hp:1,art:'spring'},
  flyer:{hp:1,art:'moth'},
  guardian:{hp:2,art:'guard'}
 };
 window.BukvikGameKit={main,rooms,trials,skins};
})();
