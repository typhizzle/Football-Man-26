// LOADING CIRCLE (Tyler 2026-12-05: "I clicked my Cameron Nugent save and it took a minute and I thought it wasn't working ... put the moving circle ... All instances and cases"):
// a real tap on a long pro career save shows the circle BEFORE the work starts (drawn first), it goes away after, the career opens;
// a slow tap that isn't on the list is learned; nothing in a live play is delayed.
const H=require('./h.js'),fs=require('fs');(async()=>{const {b,pg,errs}=await H.open({file:process.env.F,w:390,h:844});const w=ms=>new Promise(r=>setTimeout(r,ms));const F=[];const ok=(c,m)=>{if(!c)F.push(m)};
const j=fs.readFileSync('/home/claude/specs/simothy-2037.json','utf8');
await pg.evaluate(j=>{localStorage.clear();SLOT=1;S=mig(JSON.parse(j));save();S=null},j);
await pg.reload();await w(4000);
await pg.evaluate(()=>{try{if(window.LR)lrExit()}catch(e){}menuMain();window.FR=[];const f=()=>{FR.push(performance.now());requestAnimationFrame(f)};requestAnimationFrame(f)});await w(400);
const p=await pg.evaluate(()=>{const b=[...ui.querySelectorAll('button')].find(x=>/^Slot 1:/.test(x.textContent));b.scrollIntoView({block:'center'});const q=b.getBoundingClientRect();return [q.left+q.width/2,q.top+q.height/2]});
await pg.mouse.click(p[0],p[1]);
let shot=null;try{shot=await pg.evaluate(()=>{const e=document.getElementById('busy');return e&&e.classList.contains('on')&&getComputedStyle(e).display!=='none'?e.innerText:null})}catch(e){}
await pg.screenshot({path:process.env.SHOT||'/tmp/ld1.png'}).catch(()=>{});
await w(6000);
const o=await pg.evaluate(()=>{const L=BUSYLOG.slice(),on=L.find(x=>x.on===1),run=L.find(x=>x.run),off=L.filter(x=>x.on===0).pop();const drawn=on&&run?FR.filter(t=>t>on.t&&t<run.t).length:0;const e=document.getElementById('busy');
 return {on:!!on,run:!!run,off:!!off,drawn,still:!!(e&&e.classList.contains('on')),S:!!S,name:S&&S.name,shown:(ui.style.display!=='none'||(document.getElementById('lrw')||{}).style?.display==='block')}});
ok(shot&&/Loading/.test(shot),'no Loading circle right after tapping the save: '+shot);ok(o.on&&o.run&&o.drawn>=1,'circle not drawn before the work '+JSON.stringify(o));ok(o.off&&!o.still,'circle never went away '+JSON.stringify(o));ok(o.S&&o.shown,'save did not open '+JSON.stringify(o));
// learning: an unlisted tap that takes > 0.7 s gets the circle next time
const L=await pg.evaluate(async()=>{window.slowX=function(){const t=performance.now();while(performance.now()-t<1100);};const b=document.createElement('button');b.setAttribute('onclick','slowX()');b.textContent='slow';b.style.cssText='position:fixed;left:10px;top:10px;z-index:99';document.body.appendChild(b);return 1});
await pg.mouse.click(30,20);await w(1600);const L0=await pg.evaluate(()=>busySlow('slowX'));ok(!L0,'one slow tap (new models being drawn) already put the circle on the button');await pg.mouse.click(30,20);await w(1600);const L1=await pg.evaluate(()=>busySlow('slowX'));ok(L1,'slow tap was not learned');
const n0=await pg.evaluate(()=>BUSYLOG.filter(x=>x.on===1).length);await pg.mouse.click(30,20);await w(2600);const n1=await pg.evaluate(()=>BUSYLOG.filter(x=>x.on===1).length);ok(n1>n0,'learned slow tap got no circle');
// and once it is quick again the circle stops (Tyler 2026-12-28: "way too many loading screens")
await pg.evaluate(()=>{window.slowX=()=>1});await pg.mouse.click(30,20);await w(900);const m0=await pg.evaluate(()=>BUSYLOG.filter(x=>x.on===1).length);await pg.mouse.click(30,20);await w(700);ok(m0===await pg.evaluate(()=>BUSYLOG.filter(x=>x.on===1).length),'a tap that is quick again still shows the circle');
// a fast tap never gets the circle; live play is never delayed
const n2=await pg.evaluate(()=>{window.fastX=()=>1;const b=document.querySelector('button[onclick="slowX()"]');b.setAttribute('onclick','fastX()');return BUSYLOG.filter(x=>x.on===1).length});await pg.mouse.click(30,20);await w(500);
const n3=await pg.evaluate(()=>BUSYLOG.filter(x=>x.on===1).length);ok(n3===n2&&!(await pg.evaluate(()=>busySlow('fastX'))),'fast tap got the circle');
console.log(JSON.stringify({shot,o,F,errs:errs.filter(e=>!/ERR_FAILED/.test(e)).slice(0,4)}));console.log(F.length?'FAIL ld1':'PASS ld1');await b.close();process.exit(F.length?1:0)})();
