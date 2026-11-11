import { spawn } from 'node:child_process';
import { writeFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
const browser=spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',['--headless=new','--no-sandbox','--disable-gpu','--no-proxy-server','--disable-extensions','--no-first-run','--remote-debugging-port=9236','--user-data-dir=D:/pawshion/output/blog-browser-profile','about:blank'],{windowsHide:true,stdio:'ignore'});
const pause=ms=>new Promise(r=>setTimeout(r,ms));let socket;
try {
 let pages;for(let i=0;i<60;i++){try{pages=await(await fetch('http://127.0.0.1:9236/json')).json();if(pages.length)break;}catch{}await pause(200);}
 if(!pages)throw Error('Browser debugging endpoint unavailable');
 socket=new WebSocket(pages.find(p=>p.type==='page').webSocketDebuggerUrl);await new Promise(r=>socket.addEventListener('open',r,{once:true}));
 let id=0;const pending=new Map();
 socket.addEventListener('message',e=>{const m=JSON.parse(e.data),p=pending.get(m.id);if(p){clearTimeout(p.timer);pending.delete(m.id);m.error?p.reject(m.error):p.resolve(m.result);}});
 const call=(method,params={})=>new Promise((resolve,reject)=>{const n=++id,timer=setTimeout(()=>{pending.delete(n);reject(Error(method+' timeout'));},25000);pending.set(n,{resolve,reject,timer});socket.send(JSON.stringify({id:n,method,params}));});
 const js=async expression=>{const r=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(JSON.stringify(r.exceptionDetails));return r.result.value;};
 const wait=async expression=>{for(let i=0;i<100;i++){if(await js(expression))return;await pause(150);}throw Error('Not ready: '+expression);};
 const go=async path=>{await call('Page.navigate',{url:'http://127.0.0.1:3003'+path});await wait('document.readyState === "complete"');await js('document.fonts.ready.then(()=>true)');await pause(400);};
 const shot=async name=>{await js('document.querySelectorAll("img").forEach(i=>i.loading="eager")');await wait('Array.from(document.images).every(i=>i.complete && i.naturalWidth>0)');const r=await call('Page.captureScreenshot',{format:'png',captureBeyondViewport:true});await writeFile('D:/pawshion/output/'+name,Buffer.from(r.data,'base64'));};
 await call('Emulation.setDeviceMetricsOverride',{width:1440,height:1100,deviceScaleFactor:1,mobile:false});
 await go('/blog');
 assert.equal(await js('document.querySelectorAll("main article").length'),4);
 assert.equal(await js('getComputedStyle(document.querySelector("h1")).fontFamily.includes("Pangolin")'),true);
 assert.equal(await js('document.documentElement.scrollWidth<=innerWidth'),true);
 await shot('blog-desktop.png');
 for(const category of ['Guide & Tips','Style & Trends','Sustainability','Gift Guide']) {
  await js(`Array.from(document.querySelectorAll('nav[aria-label="Blog categories"] button')).find(b=>b.textContent===${JSON.stringify(category)}).click()`);
  await wait(`document.querySelectorAll('main article').length===1 && document.querySelector('main article').textContent.includes(${JSON.stringify(category)})`);
  assert.equal(await js('document.querySelector("main article").textContent.includes('+JSON.stringify(category)+')'),true);
 }
 await js(`document.querySelector('nav[aria-label="Blog categories"] button').click()`);await wait('document.querySelectorAll("main article").length===4');
 console.log('PASS desktop, all 4 category filters, reset, image loading and fonts.');
 await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});await pause(250);
 assert.equal(await js('document.documentElement.scrollWidth<=innerWidth'),true);await shot('blog-mobile.png');
 for(const slug of ['how-to-measure-your-pet','transitioning-into-autumn-style','eco-friendly-fabrics-for-sensitive-pets','gifts-for-modern-pet-parents']){
  await go('/blog/'+slug);
  assert.equal(await js('document.querySelectorAll("h1").length'),1);
  assert.equal(await js('document.documentElement.scrollWidth<=innerWidth'),true);
  assert.equal(await js(`Array.from(document.querySelectorAll('nav[aria-label="In this article"] a[href^="#"]')).every(a=>!!document.querySelector(a.getAttribute('href')))`),true);
 }
 await go('/blog/how-to-measure-your-pet');await shot('blog-article-mobile.png');
 console.log('PASS mobile blog and all 4 article pages, table of contents targets and images.');
}finally{socket?.close();browser.kill();}

