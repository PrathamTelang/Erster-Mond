import { spawn } from "node:child_process";
import path from "node:path";
const CHROME="C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT=9336; const BASE="http://localhost:3010";
const sleep=(ms)=>new Promise(r=>setTimeout(r,ms));
class CDP{constructor(ws){this.ws=ws;this.id=0;this.pending=new Map();ws.addEventListener('message',e=>{const m=JSON.parse(e.data); if(m.id){const p=this.pending.get(m.id); if(!p) return; this.pending.delete(m.id); m.error?p.reject(new Error(JSON.stringify(m.error))):p.resolve(m.result);}});} call(method,params={},sessionId){const id=++this.id; const payload={id,method,params}; if(sessionId) payload.sessionId=sessionId; return new Promise((res,rej)=>{this.pending.set(id,{resolve:res,reject:rej}); this.ws.send(JSON.stringify(payload));});}}
async function launch(){const profile=path.join(process.cwd(),'.chrome-audit-profile'); const child=spawn(CHROME,['--headless=new','--disable-gpu','--hide-scrollbars','--no-first-run','--no-default-browser-check',`--remote-debugging-port=${PORT}`,`--user-data-dir=${profile}`,'about:blank'],{stdio:'ignore'});
 let json; for(let i=0;i<40;i++){try{const res=await fetch(`http://127.0.0.1:${PORT}/json/version`); json=await res.json(); break;}catch{await sleep(250);}}
 const ws=new WebSocket(json.webSocketDebuggerUrl); await new Promise((r,j)=>{ws.addEventListener('open',r,{once:true}); ws.addEventListener('error',j,{once:true});}); return {child,cdp:new CDP(ws),ws};}
const {child,cdp,ws}=await launch();
try{
 const {sessionId}=await cdp.call('Target.attachToTarget',{targetId:(await cdp.call('Target.createTarget',{url:'about:blank'})).targetId,flatten:true});
 await cdp.call('Page.enable',{},sessionId); await cdp.call('Runtime.enable',{},sessionId);
 await cdp.call('Emulation.setDeviceMetricsOverride',{width:1440,height:960,deviceScaleFactor:1,mobile:false},sessionId);
 await cdp.call('Page.navigate',{url:`${BASE}/`},sessionId); await sleep(1800);
 const r = await cdp.call('Runtime.evaluate',{expression:`(() => {
  const fig = document.querySelector('[aria-label="A modular interface preview showing a website surface connected to system records"]');
  const hero = document.querySelector('section[aria-labelledby="hero-title"]');
  const h1 = document.querySelector('#hero-title');
  const h1Lines = Array.from(h1.querySelectorAll('span.block')).map(s=>({t:s.innerText.trim(), w:Math.round(s.getBoundingClientRect().width), h:Math.round(s.getBoundingClientRect().height)}));
  return JSON.stringify({fig:!!fig, figRect: fig?{w:Math.round(fig.getBoundingClientRect().width),h:Math.round(fig.getBoundingClientRect().height),top:Math.round(fig.getBoundingClientRect().top)}:null, heroH:Math.round(hero.getBoundingClientRect().height), h1Lines});
 })()`,returnByValue:true},sessionId);
 console.log(r.result.value);
} finally {try{ws.close();}catch{} try{child.kill();}catch{}}
