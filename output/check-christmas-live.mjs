import { spawn } from 'node:child_process';
import { writeFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
const browser=spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',['--headless=new','--no-sandbox','--disable-gpu','--no-proxy-server','--disable-extensions','--no-first-run','--remote-debugging-port=9238','--user-data-dir=D:/pawshion/output/christmas-live-browser-profile','about:blank'],{windowsHide:true,stdio:'ignore'});
const pause=ms=>new Promise(r=>setTimeout(r,ms));let socket;
try {
 let pages;for(let i=0;i<60;i++){try{pages=await(await fetch('http://127.0.0.1:9238/json')).json();if(pages.length)break;}catch{}await pause(200);}
 if(!pages)throw Error('Browser debugging endpoint unavailable');
 socket=new WebSocket(pages.find(p=>p.type==='page').webSocketDebuggerUrl);await new Promise(r=>socket.addEventListener('open',r,{once:true}));
 let id=0;const pending=new Map();
 socket.addEventListener('message',e=>{const m=JSON.parse(e.data),p=pending.get(m.id);if(p){clearTimeout(p.timer);pending.delete(m.id);m.error?p.reject(m.error):p.resolve(m.result);}});
 const call=(method,params={})=>new Promise((resolve,reject)=>{const n=++id,timer=setTimeout(()=>{pending.delete(n);reject(Error(method+' timeout'));},25000);pending.set(n,{resolve,reject,timer});socket.send(JSON.stringify({id:n,method,params}));});
 const js=async expression=>{const r=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(JSON.stringify(r.exceptionDetails));return r.result.value;};
 const wait=async expression=>{for(let i=0;i<100;i++){if(await js(expression))return;await pause(150);}throw Error('Not ready: '+expression);};
 const go=async path=>{await call('Page.navigate',{url:'http://127.0.0.1:3000'+path});await wait('document.readyState === "complete"');await js('document.fonts.ready.then(()=>true)');await pause(400);};
 const shot=async name=>{await js('document.querySelectorAll("img").forEach(i=>i.loading="eager")');await wait('Array.from(document.images).every(i=>i.complete && i.naturalWidth>0)');const r=await call('Page.captureScreenshot',{format:'png',captureBeyondViewport:true});await writeFile('D:/pawshion/output/'+name,Buffer.from(r.data,'base64'));};
 await call('Emulation.setDeviceMetricsOverride',{width:1440,height:1100,deviceScaleFactor:1,mobile:false});
 await go('/lookbook');
 await js('localStorage.removeItem("pawshion-cart-v1")');
 assert.equal(await js('document.querySelectorAll("footer").length'),1);
 assert.equal(await js('document.documentElement.scrollWidth<=innerWidth'),true);
 await shot('lookbook-desktop.png');
 await js(`document.querySelector('main a[href="/lookbook/christmas"]').click()`);
 await wait('location.pathname === "/lookbook/christmas" && !!document.getElementById("snow-day")');
 await shot('christmas-collection-desktop.png');
 for(const productId of ['16','17','18']) assert.ok(await js(`!!document.querySelector('main a[href="/shop/${productId}"]')`));
 assert.equal(await js('document.documentElement.scrollWidth<=innerWidth'),true);
 const names={16:'Pawshion Snow Day Knit Christmas Collection',17:'Pawshion Mistletoe Bow Tie Christmas Collection',18:'Pawshion Starry Night Cape Christmas Collection'};
 for(const productId of ['16','17','18']){
  await go('/shop/'+productId);
  assert.equal(await js('document.querySelector("h1").textContent'),names[productId]);
  assert.equal(await js(`document.querySelectorAll('section[aria-label$="photos"] button').length`),2);
  assert.equal(await js(`getComputedStyle(document.querySelector('main a[href="/lookbook/christmas"] > span')).backgroundColor`),'rgb(0, 200, 150)');
  await js(`document.querySelectorAll('section[aria-label$="photos"] button')[1].click()`);
  await wait(`document.querySelector('section[aria-label$="photos"] p').textContent.includes('On-pet view')`);
  await wait(`document.querySelector('section[aria-label$="photos"] img').complete && document.querySelector('section[aria-label$="photos"] img').naturalWidth>0`);
  assert.equal(await js('document.querySelectorAll("footer").length'),1);
 }
 console.log('PASS lookbook-to-collection navigation, all 3 product pages, paired galleries and mint seasonal tags.');
 await wait('Array.from(document.querySelectorAll("button")).some(b=>b.textContent==="Buy Now"&&!b.disabled)');
 await js('Array.from(document.querySelectorAll("button")).find(b=>b.textContent==="Buy Now").click()');
 await wait('location.pathname === "/account" && new URLSearchParams(location.search).get("next")==="/checkout"');
 assert.deepEqual(await js('JSON.parse(localStorage.getItem("pawshion-cart-v1"))'),[{productId:'18',quantity:1}]);
 console.log('PASS Christmas product Buy Now saves the selection and routes guests to registration with checkout return.');
 await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
 for(const route of ['/lookbook','/lookbook/christmas','/shop/16','/','/shop']){
  await go(route);assert.equal(await js('document.documentElement.scrollWidth<=390'),true,route);
  assert.equal(await js('document.querySelectorAll("footer").length'),1);
  if(route==='/lookbook/christmas')await shot('christmas-collection-mobile.png');
  if(route==='/lookbook')await shot('lookbook-mobile.png');
 }
 console.log('PASS mobile lookbook, collection, product, home and shop layouts without horizontal overflow.');
}finally{socket?.close();browser.kill();}
