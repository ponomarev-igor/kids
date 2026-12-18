/* Original Bukvik 3D-rendered characters, offline. Render source in assets/art. */
(function(root){
'use strict';
const script=document.currentScript;
const sheet=new Image();
sheet.src=new URL('assets/art/paperwood.png',script&&script.src||document.baseURI).href;
const T=112, AX=56, AY=100, PI=Math.PI, TAU=PI*2;
const colors={
  meadow:['#133d48','#76b6a0','#ffe6a7','#dceeb6','#83ae8f','#415d58','#203c3d','#e2f8b8'],
  stream:['#164156','#67aeb6','#ffeab7','#d7eed0','#77a49c','#3b7776','#285c65','#edffdb'],
  mill:['#272d55','#ba8fac','#ffe6ad','#f2d8b5','#b58e9c','#786c8b','#513f5f','#fff0ba'],
  tower:['#1c294a','#426389','#eabbb0','#dcc9c2','#778eaa','#485c7f','#293d62','#ffc987'],
};
const getZone=(zone)=>{
  if(typeof zone==='number')return ['meadow','stream','mill','tower'][zone%4]||'meadow';
  const q=String(zone||'meadow').toLowerCase();
  if(/stream|river|brook|creek|water|плот|руч/.test(q))return 'stream';
  if(/mill|wind|мельниц/.test(q))return 'mill';
  if(/tower|chase|keep|ruin|маяк|башн/.test(q))return 'tower';
  return 'meadow';
};
const ell=(ctx,x,y,rx,ry,fill,rot=0)=>{
  ctx.beginPath();ctx.ellipse(x,y,Math.max(.05,rx),Math.max(.05,ry),rot,0,TAU);ctx.fillStyle=fill;ctx.fill();
};
const rand=(n)=>{const x=Math.sin(12.9898*n+4.787)*43758.5453;return x-Math.floor(x)};
const lerp=(a,b,v)=>a+(b-a)*v;
const grad=(ctx,y1,y2,c1,c2)=>{
  const g=ctx.createLinearGradient(0,y1,0,y2);
  g.addColorStop(0,c1);g.addColorStop(1,c2);return g;
};
function silhouette(ctx,x,base,p,dir){
  const r=Math.max(1,p*.23);
  const g=ctx.createRadialGradient(x,base,1,x,base,r);
  g.addColorStop(0,'rgba(17,34,34,.24)');g.addColorStop(1,'rgba(17,34,34,0)');
  ell(ctx,x,base,r,r*.34,g);
}
function hero(ctx,x,y,s={}){
  const {time=0,vx=0,vy=0,grounded=(Math.abs(vy)<3),shield=false}=s;
  const dir=s.dir===-1?-1:1, size=Number(s.size)||51, scale=size/51*.76;
  const running=Math.abs(vx)>4||s.running;
  const phase=Math.floor(time*14)%8;
  let row=0, frame=Math.floor(time*2.2)%2;
  if(!grounded||s.pose==='jump'){row=2;frame=0;}
  else if(running||s.pose==='run'){row=1;frame=phase;}
  else if(time>0&&time%3.7<.1){row=3;frame=0;}
  if(grounded&&s.shadow!==false)silhouette(ctx,x,y-1,size*1.15,dir);
  ctx.save();ctx.translate(x,y-2);ctx.scale(dir,1);
  if(shield){
    const pulse=.5+.22*Math.sin(time*5);
    ctx.save();ctx.strokeStyle='rgba(131,246,225,'+pulse+')';
    ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(0,-size*.53,size*.51,size*.63,-.12,0,TAU);ctx.stroke();ctx.restore();
  }
  if(sheet.complete&&sheet.naturalWidth){ctx.drawImage(sheet,T*frame,T*row,T,T,-AX*scale,-AY*scale,T*scale,T*scale);}
  else{
    ell(ctx,0,-14,11,15,'#dd7b31');ell(ctx,0,-34,17,16,'#ad4929');
    ell(ctx,-10,-46,4.4,5.4,'#e69047');ell(ctx,10,-46,4.4,5.4,'#e69047');
    ell(ctx,2,-34,12,12,'#f6ae52');ell(ctx,5,-29,8,5,'#ffcf83');
    ell(ctx,1,-37,1.9,3,'#392937');ell(ctx,8,-37,1.9,3,'#392937');
    ell(ctx,7,-32,3,1.8,'#613e31');ell(ctx,0,-23,10,2.7,'#2bad92');
    ell(ctx,-5,-3,5,3,'#ef984e');ell(ctx,5,-3,5,3,'#ef984e');
  }
  ctx.restore();
}
function enemy(ctx,x,y,s={}){
  const {time=0,stunned=false}=s;
  let kind=String(s.kind||'beetle');
  if(/fly|bat|flutter|wasp/.test(kind))kind='moth';
  if(/jump|bounce|frog/.test(kind))kind='spring';
  if(/boss|keeper/.test(kind))kind='guard';
  const row=stunned?8:({beetle:4,spring:5,moth:6,guard:7})[kind]||4;
  const frame=Math.floor(time*(kind==='moth'?18:9)+(Number(s.phase)||0))%8;
  const size=Number(s.size)||(kind==='guard'?37:29), scale=size/30*.79;
  const dir=s.dir===-1?-1:1;
  if(kind!=='moth'&&s.shadow!==false)silhouette(ctx,x,y,size,dir);
  ctx.save();ctx.translate(x,y);ctx.scale(dir,1);
  if(sheet.complete&&sheet.naturalWidth)ctx.drawImage(sheet,T*frame,T*row,T,T,-AX*scale,-AY*scale,T*scale,T*scale);
  else{
    const c=kind==='moth'?'#986ac0':kind==='spring'?'#e6a64f':kind==='guard'?'#687b69':'#668bc0';
    ell(ctx,0,-8,14,8,c);ell(ctx,7,-7,8,6,'#b2c4c8');
    for(let i=0;i<2;i++){ell(ctx,i*5+5,-8,2,2.8,'#fff2d5');ell(ctx,i*5+5.5,-8,1,1.8,'#22273c')}
  }
  ctx.restore();
}
function hill(ctx,w,h,y,cam,d,c,amp,seed){
  ctx.beginPath();ctx.moveTo(-1,h+1);
  const k=.006+d*.015;
  for(let x=0;x<=w+24;x+=18){
    const q=x+cam*d;
    ctx.lineTo(x,y+Math.sin(q*k+seed)*amp+Math.sin(q*k*2.24+seed*.7)*amp*.27);
  }
  ctx.lineTo(w+24,h+1);ctx.closePath();ctx.fillStyle=c;ctx.fill();
}
function cloud(ctx,x,y,z,color,opacity){
  ctx.save();ctx.globalAlpha*=opacity;
  for(let j=0;j<5;j++){
    const v=rand(j*1.8+Math.round(z*10));
    ell(ctx,x+j*z*.76,y+v*z*.22,z*(1.1+.25*v),z*(.21+.12*v),color);
  }
  ctx.restore();
}
function foliage(ctx,w,h,cam,c,seed,y){
  const step=61, start=Math.floor(cam*.30/step)-3;
  for(let j=start;j<start+w/step+8;j++){
    const v=rand(j+seed), x=j*step-cam*.30+rand(j*5+seed)*32, b=y+v*32;
    const size=12+rand(j*6+seed)*38;
    ctx.fillStyle=c;ctx.beginPath();
    ctx.moveTo(x-1,b+5);ctx.quadraticCurveTo(x+3,b-size*.16,x-3,b-size*.63);ctx.lineTo(x+4,b-size*.66);
    ctx.quadraticCurveTo(x+9,b-size*.27,x+6,b+4);ctx.closePath();ctx.fill();
    ell(ctx,x-2,b-size*.54,size*.28,size*.55,c,-.13);
    ell(ctx,x+size*.18,b-size*.36,size*.25,size*.42,c,.37);
    ell(ctx,x-size*.18,b-size*.38,size*.22,size*.41,c,-.47);
  }
}
function bg(ctx,w,h,s={}){
  // World-independent far layers, optional for the game renderer. Coordinates are screen pixels.
  const {camX=0,time=0,lite=false}=s, z=getZone(s.zone), c=colors[z];
  ctx.save();
  const sky=ctx.createLinearGradient(0,0,0,h);
  sky.addColorStop(0,c[0]);sky.addColorStop(.6,c[1]);sky.addColorStop(1,c[3]);ctx.fillStyle=sky;ctx.fillRect(0,0,w,h);
  const sunX=w*.75-camX*.018,sunY=h*.217,sunR=Math.max(h*.08,25);
  const halo=ctx.createRadialGradient(sunX,sunY,sunR*.40,sunX,sunY,sunR*2.25);
  halo.addColorStop(0,'rgba(255,246,198,.54)');halo.addColorStop(1,'rgba(255,226,159,0)');
  ell(ctx,sunX,sunY,sunR*2.25,sunR*2.25,halo);
  ell(ctx,sunX,sunY,sunR*.72,sunR*.72,c[2]);
  for(let j=0;j<(lite?4:9);j++){const u=j*177-camX*.07-time*1.1;cloud(ctx,((u%(w+360))+(w+360))%(w+360)-180,h*(.16+.18*rand(j)),17+rand(j*3+5)*17,c[3],.27+rand(j*3+17)*.24);}
  hill(ctx,w,h,h*.58,camX,.12,c[4],h*.084,1.47);
  // In the tower zone a ruined silhouette gives the route a visual destination.
  if(z==='tower'){
    const tx=w*.75-camX*.10, ty=h*.65;
    ctx.fillStyle=c[4];ctx.fillRect(tx-24,ty-130,48,130);ctx.fillRect(tx-31,ty-139,62,12);
    for(let j=0;j<3;j++)ctx.fillRect(tx-31+j*24,ty-148,14,14);
    ctx.fillStyle=c[2];ctx.fillRect(tx-2,ty-119,4,9);
  }
  hill(ctx,w,h,h*.69,camX,.21,c[5],h*.053,3.53);
  if(!lite)foliage(ctx,w,h,camX,c[5],z.length,h*.73);
  ctx.globalAlpha=.52;hill(ctx,w,h,h*.83,camX,.36,c[6],h*.052,5.28);
  ctx.globalAlpha=1;
  for(let j=0;j<(lite?8:25);j++){
    const x=w*((rand(j+99)+time*.0025+rand(j+45)*.03*Math.sin(time+j)+camX/w*.009)%1);
    const y=h*(.32+rand(j+19)*.64)+Math.sin(time*1.05+j*.44)*4;
    ctx.globalAlpha=.16+(.5+.5*Math.sin(time*2.1+j))* .35;
    ell(ctx,x,y,1.1+rand(j+52)*1.3,1.1+rand(j+52)*1.3,c[7]);
  }
  ctx.restore();
}
function prop(ctx,x,y,s={}){
  const {kind='lantern',time=0,scale=1}=s;
  ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
  if(kind==='lantern'||kind==='checkpoint'||kind==='beacon'){
    const active=s.active!==false, pulse=.65+.08*Math.sin(time*4);
    const halo=ctx.createRadialGradient(0,-26,2,0,-26,37);
    halo.addColorStop(0,active?'rgba(255,218,124,'+pulse+')':'rgba(201,198,145,.13)');halo.addColorStop(1,'rgba(255,211,114,0)');
    ell(ctx,0,-26,37,37,halo);
    ell(ctx,0,-1,10,3,'#264245');ctx.fillStyle='#674936';ctx.fillRect(-2,-30,4,29);
    ell(ctx,0,-25,8,10,'#664537');ell(ctx,0,-25,5.8,8,active?'#ffcb7c':'#aa9e7f');
    ell(ctx,-1,-25,3.2,5.7,active?'#fff0be':'#cec199');
    ell(ctx,0,-34,8,3,'#443735');ell(ctx,0,-16,8,2.6,'#594138');
    ctx.strokeStyle='#4b3734';ctx.lineWidth=1.2;ctx.strokeRect(-3,-32,6,14);
  }else if(kind==='mushroom'||kind==='bounce'){
    ell(ctx,0,0,13,3,'#32443b');ell(ctx,0,-6,4,8,'#edcd94');
    ell(ctx,0,-13,14,4,'#93593e');ell(ctx,0,-16,13,6,'#eda577');
    for(let i=0;i<3;i++)ell(ctx,-7+i*7,-16-i%2*2,2.2,1.25,'#ffe0b7');
  }else if(kind==='crystal'){
    ctx.beginPath();ctx.moveTo(-8,-5);ctx.lineTo(-7,-18);ctx.lineTo(0,-26);ctx.lineTo(8,-17);ctx.lineTo(7,-5);ctx.lineTo(0,0);
    ctx.closePath();ctx.fillStyle=grad(ctx,-26,0,'#ffedaa','#55afa7');ctx.fill();
    ctx.beginPath();ctx.moveTo(-1,-25);ctx.lineTo(2,-6);ctx.lineTo(7,-15);ctx.closePath();ctx.fillStyle='#e8faca';ctx.fill();
  }else{
    ell(ctx,0,0,10,2.5,'#3c5449');
    for(let j=0;j<5;j++){
      const a=j-2;ell(ctx,a*2.7,-5-Math.cos(a)*3,2.1,5.1,'#65a17c',a*.47+Math.sin(time*2)*.08);
    }
  }
  ctx.restore();
}
root.BukvikArt={hero,enemy,bg,prop,ready:()=>sheet.complete&&sheet.naturalWidth>0};
})(window);
