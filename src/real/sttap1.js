// Street taps on a touch phone (Tyler 2026-12-13: "almost every tap is not working in the street right now"): every visible street button,
// tapped with a real touch, must fire its click, and how long the game freezes after each tap is measured.
const H=require('/home/claude/real/h.js');
(async()=>{const {b,pg,errs}=await H.open({file:process.env.F,w:390,h:844});
await pg.setViewport({width:390,height:844,hasTouch:true,isMobile:true,deviceScaleFactor:1});
await pg.evaluate(async()=>{window.confirm=()=>true;window.alert=()=>{};S=null;SLOT=9;newC();document.getElementById('nm').value='Tap Tester';const l=document.getElementById('cslv');if(l)l.value='pro';csGo();await new Promise(r=>setTimeout(r,1500));S.cash=50000;cityWalk();await new Promise(r=>setTimeout(r,2500));
 window.__clk=[];document.addEventListener('click',e=>{const t=e.target.closest('button,[onclick]');window.__clk.push(t?(t.id||t.textContent.trim().slice(0,24)):'(none:'+e.target.id+')')},true);
 window.__lt=[];try{new PerformanceObserver(l=>l.getEntries().forEach(x=>window.__lt.push([Math.round(x.startTime),Math.round(x.duration)]))).observe({entryTypes:['longtask']})}catch(e){}});
const list=async()=>pg.evaluate(()=>[...document.querySelectorAll('#lrw button, #cyhud button, #lra')].filter(x=>x.offsetParent&&getComputedStyle(x).visibility!='hidden').map(x=>{const r=x.getBoundingClientRect();return {id:x.id,t:x.textContent.trim().slice(0,24),x:r.x+r.width/2,y:r.y+r.height/2,w:r.width,h:r.height}}).filter(o=>o.w>4&&o.h>4&&o.x>0&&o.y>0&&o.x<390&&o.y<844));
const res=[];const L0=await list();
for(const o of L0){if(/Leave|Home|🏠/.test(o.t))continue;
 await pg.evaluate(()=>{window.__clk=[];window.__lt=[]});const t0=Date.now();await pg.touchscreen.tap(o.x,o.y);await new Promise(r=>setTimeout(r,900));
 const r=await pg.evaluate(()=>({clk:window.__clk.slice(),lt:window.__lt.slice(),ov:(()=>{const v=document.getElementById('ov');return v&&v.style.display!='none'?v.innerText.replace(/\s+/g,' ').slice(0,60):''})()}));
 res.push({btn:o.id||o.t,clicked:r.clk.length>0,clk:r.clk,maxTask:Math.max(0,...r.lt.map(x=>x[1])),ov:r.ov});
 await pg.evaluate(()=>{try{ovHide()}catch(e){}try{cyClose&&cyClose()}catch(e){}});await new Promise(r=>setTimeout(r,300))}
console.log(JSON.stringify(res,null,0).replace(/\},\{/g,'},\n{'));
const F=res.filter(r=>!r.clicked).map(r=>'dead tap: '+r.btn);const E=errs.filter(e=>!/Failed to load resource/.test(e));if(E.length)F.push('errors '+E.slice(0,3).join(' | '));
console.log(F.length?'FAIL '+F.join('; '):'STTAP OK '+res.length+' taps');await b.close()})();
