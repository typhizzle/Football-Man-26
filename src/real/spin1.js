// Loading sign (Tyler 2026-12-13: "It should always indicate that it's loading whenever a buffer like that"): a tap on a button whose work
// freezes the game shows the spinner WHILE frozen (screenshot taken mid-freeze), it is gone after, a quick tap never leaves it up,
// and holding the walk stick never shows it.
const H=require('/home/claude/real/h.js');
(async()=>{const {b,pg,errs}=await H.open({file:process.env.F,w:390,h:844});
await pg.setViewport({width:390,height:844,hasTouch:true,isMobile:true,deviceScaleFactor:1});
await pg.evaluate(async()=>{window.confirm=()=>true;S=null;SLOT=9;newC();document.getElementById('nm').value='Spin Tester';csGo();await new Promise(r=>setTimeout(r,1500));
 const mk=(id,ms,y)=>{const b=document.createElement('button');b.id=id;b.textContent=id;b.style.cssText='position:fixed;left:20px;top:'+y+'px;width:150px;height:60px;z-index:2147483000';b.onclick=()=>{const e=document.getElementById('tapw');(window.__sp=window.__sp||[]).push(e?e.classList.contains('go'):null);const t=performance.now();while(performance.now()-t<ms){}};document.body.appendChild(b)};
 mk('slowbtn',2500,700);mk('fastbtn',0,600)});
const cdp=await pg.target().createCDPSession();
const touch=async(type,x,y)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type=='touchEnd'?[]:[{x,y}]});
const center=async()=>{const buf=await pg.screenshot({clip:{x:163,y:390,width:64,height:64}});return buf};
const R={};
// slow button: finger down, lift, then shoot while the click work is still running
await touch('touchStart',95,730);await new Promise(r=>setTimeout(r,80));await touch('touchEnd',95,730);
await new Promise(r=>setTimeout(r,900));const mid=await pg.screenshot({clip:{x:163,y:390,width:64,height:64},timeout:8000}).catch(e=>null);
await new Promise(r=>setTimeout(r,2600));
R.after=await pg.evaluate(()=>{const e=document.getElementById('tapw');return e?e.classList.contains('go'):null});
// fast button
await touch('touchStart',95,630);await new Promise(r=>setTimeout(r,60));await touch('touchEnd',95,630);for(let i=0;i<12;i++){await new Promise(r=>setTimeout(r,200));if(!await pg.evaluate(()=>{const e=document.getElementById('tapw');return !!(e&&e.classList.contains('go'))}))break}   // gone once two frames are drawn; a busy test machine draws slowly

R.fastAfter=await pg.evaluate(()=>{const e=document.getElementById('tapw');return e?e.classList.contains('go'):null});
// walk stick held 1.5 s in the street
await pg.evaluate(async()=>{cityWalk();await new Promise(r=>setTimeout(r,2000))});
await touch('touchStart',80,600);for(let i=0;i<10;i++){await touch('touchMove',80,560-i*2);await new Promise(r=>setTimeout(r,150))}
R.stick=await pg.evaluate(()=>{const e=document.getElementById('tapw');return e?e.classList.contains('go'):false});await touch('touchEnd',80,540);
// mid-freeze pixels: the spinner's dark disc in the middle of the screen
let dark=null;if(mid){const fs=require('fs');fs.writeFileSync('/tmp/claude-0/-home-user-Football-Man-26/5e6d261b-7bbf-5295-ac15-f9b161a4792b/scratchpad/spin_mid.png',mid);
 const {PNG}=(()=>{try{return require('pngjs')}catch(e){return {}}})();if(PNG){const p=PNG.sync.read(mid);const i=(32*p.width+6)*4;dark=[p.data[i],p.data[i+1],p.data[i+2]]}}
R.midShot=!!mid;R.armedAtWork=await pg.evaluate(()=>window.__sp);R.dark=dark;console.log(JSON.stringify(R));
const F=[];if(R.after)F.push('spinner still up after the work finished');if(R.fastAfter)F.push('spinner left up after a quick tap');if(R.stick)F.push('spinner shows while holding the walk stick');
if(!(R.armedAtWork&&R.armedAtWork[0]===true))F.push('spinner was not armed when the slow work started');
console.log(F.length?'FAIL '+F.join('; '):'SPIN OK');await b.close()})();
