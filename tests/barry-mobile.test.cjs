const {makeHarness}=require('./barry-mobile-harness.cjs');
const assert=require('node:assert/strict'),test=require('node:test');
function phone(storage=new Map()){
 const h=makeHarness('?qa=1',storage,[667,205]);
 h.stub.matchMedia=k=>({matches:k.startsWith('(pointer: coarse)')&&!k.includes('orientation: portrait'),addEventListener(){}});
 h.stub.devicePixelRatio=3;
 return {h,q:h.boot(),node:id=>h.nodes.get('#'+id)};
}
test('first mobile run teaches actual movement, jumping and throwing; replay does not impose it again',()=>{
 const {h,q,node}=phone();h.event('#play','click');assert.equal(q.snapshot().coach,0);
 assert.equal(node('stick').classList.contains('coached'),true);
 h.event('#stick','pointerdown',{pointerId:11,clientX:430,clientY:102.5});q.step(24);
 assert.equal(q.snapshot().coach,1);
 h.event('#jump','pointerdown',{pointerId:12});q.step(4);h.event('#jump','pointerup',{pointerId:12});
 assert.equal(q.snapshot().coach,2);assert.equal(q.snapshot().inputs.stick,1);
 h.event('#spark','pointerdown',{pointerId:13});q.step(2);
 assert.equal(q.snapshot().coach,3);assert.equal(q.snapshot().saved.mobileTutorial,true);assert.ok(q.snapshot().shots>=1);
 const again=phone(h.storage);again.h.event('#play','click');assert.equal(again.q.snapshot().coach,-1);
});
test('practice stops before the first foe until finished, and skip immediately restores movement',()=>{
 const {h,q}=phone();h.event('#play','click');h.event('#stick','pointerdown',{pointerId:11,clientX:410,clientY:102.5});
 q.step(180);assert.ok(q.snapshot().x<360&&q.snapshot().deaths===0);assert.equal(q.snapshot().coach,1);
 h.event('#coachSkip','click');assert.equal(q.snapshot().coach,-1);q.step(24);assert.ok(q.snapshot().x>370);
});
test('short screens zoom in with painting resolution capped while desktop retains its view',()=>{
 const {h,q}=phone();h.event('#play','click');
 const s=q.snapshot();assert.ok(s.scale>205/540*1.4);assert.ok(s.camY>80);assert.equal(s.px,1.4);
 const d=makeHarness('?qa=1',new Map(),[1024,540]);const ds=d.boot().snapshot();
 assert.equal(ds.scale,1);assert.equal(ds.camY,0);
});
test('early jump and spark do not bypass their prompts',()=>{
 const {h,q}=phone();h.event('#play','click');q.step(6);
 h.event('#spark','pointerdown',{pointerId:13});
 h.event('#jump','pointerdown',{pointerId:12});q.step(2);
 h.event('#jump','pointerup',{pointerId:12});q.step(120);
 assert.equal(q.snapshot().coach,0);
 h.event('#stick','pointerdown',{pointerId:11,clientX:430,clientY:102.5});q.step(24);
 assert.equal(q.snapshot().coach,1);assert.notEqual(q.snapshot().saved.mobileTutorial,true);
 h.event('#spark','pointerdown',{pointerId:13});
 h.event('#jump','pointerdown',{pointerId:12});q.step(4);h.event('#jump','pointerup',{pointerId:12});
 assert.equal(q.snapshot().coach,2);assert.ok(q.snapshot().charge>=1);
 h.event('#spark','pointerdown',{pointerId:13});q.step(2);
 assert.equal(q.snapshot().coach,3);assert.equal(q.snapshot().saved.mobileTutorial,true);
});
