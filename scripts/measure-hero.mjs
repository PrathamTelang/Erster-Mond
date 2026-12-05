import { spawn } from "node:child_process";
import path from "node:path";
const CHROME="C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT=9335; const BASE="http://localhost:3010";
const sleep=(ms)=>new Promise(r=>setTimeout(r,ms));
class CDP{constructor(ws){this.ws=ws;this.id=0;this.pending=new Map();ws.addEventListener('message',e=>{const m=JSON.parse(e.data); if(m.id){const p=this.pending.get(m.id); if(!p) return; this.pending.delete(m.id); m.error?p.reject(new Error(JSON.stringify(m.error))):p.resolve(m.result);}});} call(method,params={},sessionId){const id=++this.id; const payload={id,method,params}; if(sessionId) payload.sessionId=sessionId; return new Promise((res,rej)=>{this.pending.set(id,{resolve:res,reject:rej}); this.ws.send(JSON.stringify(payload));});}}
async function launch(){const profile=path.join(process.cwd(),'.chrome-audit-profile'); const child=spawn(CHROME,['--headless=new','--disable-gpu','--hide-scrollbars','--no-first-run','--no-default-browser-check',`--remote-debugging-port=${PORT}`,`--user-data-dir=${profile}`,'about:blank'],{stdio:'ignore'});
 let json; for(let i=0;i<40;i++){try{const res=await fetch(`http://127.0.0.1:${PORT}/json/version`); json=await res.json(); break;}catch{await sleep(250);}}
 const ws=new WebSocket(json.webSocketDebuggerUrl); await new Promise((r,j)=>{ws.addEventListener('open',r,{once:true}); ws.addEventListener('error',j,{once:true});}); return {child,cdp:new CDP(ws),ws};}
const {child,cdp,ws}=await launch();
try{
 const {sessionId}=await cdp.call('Target.attachToTarget',{targetId:(await cdp.call('Target.createTarget',{url:'about:blank'})).targetId,flatten:true});
 await cdp.call('Page.enable',{},sessionId); await cdp.call('Runtime.enable',{},sessionId);
 for (const vp of [{width:1440,height:960,name:'desktop'},{width:1024,height:768,name:'laptop'},{width:768,height:1024,name:'tablet'},{width:390,height:844,name:'mobile'}]){
  await cdp.call('Emulation.setDeviceMetricsOverride',{width:vp.width,height:vp.height,deviceScaleFactor:1,mobile:vp.width<500},sessionId);
  await cdp.call('Page.navigate',{url:`${BASE}/`},sessionId); await sleep(1600);
  await cdp.call('Runtime.evaluate',{expression:`new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(r,300))))`,awaitPromise:true},sessionId);
  const r = await cdp.call('Runtime.evaluate',{expression:`(() => {
    const q=s=>document.querySelector(s);
    const rect=s=>{const el=q(s); if(!el) return null; const r=el.getBoundingClientRect(); return {w:Math.round(r.width),h:Math.round(r.height),top:Math.round(r.top),left:Math.round(r.left),right:Math.round(r.right),bottom:Math.round(r.bottom),text:(el.innerText||'').trim().slice(0,40)};}
    const hero = q('section[aria-labelledby="hero-title"]');
    const hr = hero.getBoundingClientRect();
    const h1 = q('#hero-title'); const h1r=h1.getBoundingClientRect();
    const fig = q('[aria-label="A modular interface preview showing a website surface connected to system records"]'); const fr=fig?.getBoundingClientRect();
    const overflow = Array.from(document.querySelectorAll('body *')).filter(el=>{const r=el.getBoundingClientRect(); return r.width>0 && r.height>0 && (r.right>document.documentElement.clientWidth+1 || r.left < -1);}).slice(0,8).map(el=>{const r=el.getBoundingClientRect(); return {tag:el.tagName.toLowerCase(),cls:(el.className&&el.className.toString().slice(0,80))||'',l:Math.round(r.left),r:Math.round(r.right),w:Math.round(r.width)};});
    return JSON.stringify({vp:'${vp.name}', vw:document.documentElement.clientWidth, vh:document.documentElement.clientHeight, docH:document.documentElement.scrollHeight, heroH:Math.round(hr.height), heroTop:Math.round(hr.top), heroBottom:Math.round(hr.bottom), h1:{w:Math.round(h1r.width),h:Math.round(h1r.height),fs:getComputedStyle(h1).fontSize,lh:getComputedStyle(h1).lineHeight,top:Math.round(h1r.top)}, fig: fr?{w:Math.round(fr.width),h:Math.round(fr.height),top:Math.round(fr.top),bottom:Math.round(fr.bottom)}:null, overflow});
  })()`,returnByValue:true},sessionId);
  console.log(r.result.value);
 }
} finally {try{ws.close();}catch{} try{child.kill();}catch{}}
