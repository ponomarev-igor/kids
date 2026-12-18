// Node-only browser API stubs for checking gameplay logic; no renderer.
const vm=require('node:vm'), fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..');
function makeHarness(query='?qa=1',storage=new Map(), dims=[390,844]) {
 const listeners=new Map, nodes=new Map;
 const stubctx=new Proxy({}, {get(o,k){
  if(k in o)return o[k];
  if(k==='measureText')return x=>({width:String(x).length*15});
  if(/^create.*Gradient/.test(k))return ()=>({addColorStop(){}});
  if(k==='getImageData')return ()=>({data:new Uint8Array(4)});
  return ()=>{};
 }});
 const node=()=>({style:{setProperty(){}},dataset:{},classList:{values:new Set,add(...k){k.forEach(v=>this.values.add(v))},remove(...k){k.forEach(v=>this.values.delete(v))},contains(k){return this.values.has(k)},toggle(k,state=!this.values.has(k)){if(state)this.values.add(k);else this.values.delete(k);return state}},addEventListener(k,v){const a=this.events.get(k)||[];a.push(v);this.events.set(k,a)},events:new Map,dispatchEvent(e){for(const fn of this.events.get(e.type)||[])fn(e);return true},children:[],append(...c){this.children.push(...c)},appendChild(c){this.children.push(c);return c},replaceChildren(...c){this.children=c},setAttribute(){},removeAttribute(){},setPointerCapture(){},releasePointerCapture(){},hasPointerCapture(){return true},getContext(){return stubctx},getBoundingClientRect(){return {width:dims[0],height:dims[1],left:0,top:0}},focus(){},get clientWidth(){return dims[0]},get clientHeight(){return dims[1]},width:1280,height:720});
 const get=id=>{if(!nodes.has(id))nodes.set(id,node());return nodes.get(id)};
 const doc={baseURI:'https://local.test/',querySelector:get,querySelectorAll:()=>[],getElementById:id=>get('#'+id),body:node(),createElement:node,documentElement:node(),addEventListener(k,f){get('@document').addEventListener(k,f)},removeEventListener(){}};
 const stub={console,URL,URLSearchParams,document:doc,location:{search:query,href:'https://local.test/'+query},innerWidth:dims[0],innerHeight:dims[1],devicePixelRatio:1,performance:{now:()=>0},localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,String(v)),removeItem:k=>storage.delete(k)},requestAnimationFrame(f){return 1},cancelAnimationFrame(){},setTimeout,clearTimeout,fetch:async()=>({ok:false}),navigator:{maxTouchPoints:2},matchMedia:()=>({matches:false,addEventListener(){}}),addEventListener(k,v){const a=listeners.get(k)||[];a.push(v);listeners.set(k,a)},removeEventListener(){},Image:class {}, Audio:class {play(){return Promise.resolve()}}, ResizeObserver:class{observe(){} disconnect(){}}};
 stub.window=stub;stub.self=stub;
 const context=vm.createContext(stub), modules=new Map();
 function module(file){
  if(!modules.has(file))modules.set(file,new vm.SourceTextModule(fs.readFileSync(file,'utf8'),{context,identifier:file,initializeImportMeta(m){m.url='file://'+file}}));
  return modules.get(file)
 }
 async function load(file='main.js'){
  const m=module(path.join(root,file));
  if(m.status==='unlinked')await m.link((name,from)=>module(path.resolve(path.dirname(from.identifier),name)));
  if(m.status!=='evaluated')await m.evaluate();
  return m.namespace
 }
 function event(id,type,fields={}){return get(id).dispatchEvent({type,preventDefault(){},stopPropagation(){},currentTarget:get(id),target:get(id),pointerId:1,pointerType:'touch',button:0,...fields})}
 function boot(transform=(s)=>s) {
  const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
  for(const [,file] of html.matchAll(/<script[^>]+src=["']([^"'?]+)[^"']*["']/g))
    vm.runInContext(transform(fs.readFileSync(path.join(root,file),'utf8'),file),context,{filename:file});
  return stub.BukvikQA;
 }
 return {stub,nodes,storage,load,boot,event,listeners};
}
module.exports={makeHarness};
