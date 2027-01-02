// RB PLAY CALLING + CARD + CONTROLS IN MENUS (Tyler 2026-12-05, screenshot of the coach's-call card over the field): "there's no way to get
// this out of the way ... running back controls should just probably be in the main menu ... maybe just the settings as well ... you still
// need to be able to call the plays like you're the quarterback". Real taps on a phone-sized screen.
const H=require('./h.js'),fs=require('fs');(async()=>{const {b,pg,errs}=await H.open({file:process.env.F,w:390,h:844});const w=ms=>new Promise(r=>setTimeout(r,ms));const F=[];const ok=(c,m)=>{if(!c)F.push(m)};
const tapEl=async(sel)=>{const r=await pg.evaluate(sel=>{const el=eval(sel);if(!el)return {err:'missing '+sel};el.scrollIntoView({block:'nearest'});const q=el.getBoundingClientRect(),x=q.left+q.width/2,y=q.top+q.height/2,t=document.elementFromPoint(x,y);return {x,y,cov:t&&t!==el&&!el.contains(t)?(t.id||t.className||t.tagName)+' '+(t.textContent||'').slice(0,30):null}},sel);if(r.err)return r;await pg.mouse.click(r.x,r.y);await w(500);return r};
await pg.evaluate(()=>{localStorage.clear();window.alert=()=>{};window.confirm=()=>true;SLOT=4;S=null;newC();posPick('RB');csGo();try{jsave(1)}catch(e){}try{if(LR)lrExit()}catch(e){}hub();let e=evt();if(e.t=='bye'){play();e=evt()}startGame(e.o,e.t);if(typeof g=='undefined'||!g||!g.st){try{ovHide()}catch(x){}startGame(e.o,e.t)}});for(let i=0;i<40&&!(await pg.evaluate(()=>typeof TST!=='undefined'&&!!TST));i++)await new Promise(r=>setTimeout(r,250));await new Promise(r=>setTimeout(r,300));
for(let i=0;i<12;i++){const t=await pg.evaluate(()=>typeof TST!=='undefined'&&!!TST);if(!t)break;const bt=await pg.evaluate(()=>{const b=[...document.querySelectorAll('#ov button')].filter(x=>x.offsetParent!==null)[0];if(!b)return null;const q=b.getBoundingClientRect();return [q.left+q.width/2,q.top+q.height/2]});if(bt)await pg.mouse.click(bt[0],bt[1]);await w(2500)}
await w(800);
// your offense, first down: the playbook
const A=await pg.evaluate(()=>{try{ovHide()}catch(e){}g.paused=0;g.ph='pre';g.stage='call';g.am=0;g.dn=1;g.two=0;g.tab='Run';pui();const o=document.getElementById('ov');const tabs=[...o.querySelectorAll('.tabs button')].map(b=>b.textContent);return {ovOn:getComputedStyle(o).display!=='none',tabs,coach:(o.querySelector('#rbcoach')||{}).textContent||null,plays:o.querySelectorAll('.pc').length}});
ok(A.ovOn&&A.plays>0,'no playbook for the back '+JSON.stringify(A));ok(['Run','Short','Deep','Screen','Play Action'].every(t=>A.tabs.includes(t)),'playbook tabs '+A.tabs);ok(!A.tabs.includes('Option')&&!A.tabs.includes('QB Run'),'QB-keeper tabs shown to a back '+A.tabs);ok(/Coach's call: /.test(A.coach||''),'no coach call button');
// tap the Short tab, then a play card
let r=await tapEl(`[...document.querySelectorAll('#ov .tabs button')].find(b=>b.textContent==='Short')`);ok(!r.err&&!r.cov,'Short tab tap '+JSON.stringify(r));
r=await tapEl(`document.querySelectorAll('#ov .pc')[2]`);ok(!r.err&&!r.cov,'play card tap '+JSON.stringify(r));await w(400);
console.error('state',await pg.evaluate(()=>JSON.stringify({uiD:ui.style.display,uiC:getComputedStyle(ui).display,uiL:ui.innerHTML.length,ov:getComputedStyle(document.getElementById('ov')).display,paused:g.paused,stage:g.stage,ph:g.ph})));
const B=await pg.evaluate(()=>{const d=document.getElementById('rbnote');const on=d&&getComputedStyle(d).display!=='none';const q=on?d.getBoundingClientRect():null;
 const cov=[];['#camb','#pb'].concat([...document.querySelectorAll('#lb button')].map((b,i)=>'#lb button:nth-of-type('+(i+1)+')')).forEach(s=>{const e=document.querySelector(s);if(!e||e.offsetParent===null)return;const r=e.getBoundingClientRect();const t=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);if(t&&d&&d.contains(t))cov.push(s)});
 return {stage:g.stage,sel:PB[g.sel[0]][g.sel[1]][0],on,txt:d&&d.textContent,h:q&&q.height,wd:q&&q.width,cov,lbH:document.getElementById('lb').getBoundingClientRect().height}});
ok(B.stage==='line','picking a play did not go to the line '+JSON.stringify(B));ok(B.on,'no note about your job on the play');ok(B.on&&B.h<=80&&B.wd<=390*.63,'note too big '+B.h+'x'+B.wd);ok(!B.cov.length,'note covers '+B.cov);ok(B.lbH<120,'left buttons stretched '+B.lbH);ok(!/RB controls/.test(B.txt||''),'controls button still on the field');
await pg.screenshot({path:(process.env.SHOT||'/tmp')+'/rbpc1_line.png'});
r=await tapEl(`document.querySelector('#rbnote button')`);ok(!r.err&&!r.cov,'✕ tap '+JSON.stringify(r));await w(400);
const C=await pg.evaluate(()=>{const d=document.getElementById('rbnote');return !!(d&&getComputedStyle(d).display!=='none')});ok(!C,'✕ did not close the note');
// change play from the line (📋), then the coach's pick
const D=await pg.evaluate(()=>{g.stage='call';pui();return !!document.querySelector('#rbcoach')});ok(D,'coach button missing on change play');
r=await tapEl(`document.querySelector('#rbcoach')`);ok(!r.err&&!r.cov,'coach call tap '+JSON.stringify(r));await w(300);
const E=await pg.evaluate(()=>({stage:g.stage,sel:g.sel.join(),rbc:g.rbc&&g.rbc.join(),note:(()=>{const d=document.getElementById('rbnote');return !!(d&&getComputedStyle(d).display!=='none')})()}));ok(E.stage==='line'&&E.sel===E.rbc,'coach call did not pick it '+JSON.stringify(E));ok(E.note,'note not back for the new play');
// pause menu → RB controls → Got it → pause menu
r=await tapEl(`document.querySelector('#pb')`);ok(!r.err&&!r.cov,'pause tap '+JSON.stringify(r));await w(300);
await w(600);console.error('after pause',await pg.evaluate(()=>JSON.stringify({paused:g.paused,ph:g.ph,ov:getComputedStyle(document.getElementById('ov')).display,b:[...document.querySelectorAll('#ov button')].map(x=>x.textContent+'|'+x.getAttribute('onclick')).slice(0,4)})));
r=await tapEl(`document.querySelector('#rbhb')`);ok(!r.err&&!r.cov,'pause menu RB controls '+JSON.stringify(r));
let t=await pg.evaluate(()=>document.getElementById('ov').innerText);ok(/Running back controls/.test(t)&&/Keyboard/.test(t),'controls not shown from pause');
r=await tapEl(`[...document.querySelectorAll('#ov button')].find(b=>/Got it/.test(b.textContent))`);ok(!r.err&&!r.cov,'Got it '+JSON.stringify(r));
t=await pg.evaluate(()=>({p:!!document.querySelector('#rbhb'),paused:g.paused}));ok(t.p&&t.paused,'Got it did not go back to the pause menu '+JSON.stringify(t));
// Settings → RB controls
await pg.evaluate(()=>{try{ovHide();g.paused=0}catch(e){}try{endGame&&0}catch(e){}ui.style.display='block';settings()});await w(800);await pg.evaluate(()=>{try{ovHide()}catch(e){}settings()});await w(300);
r=await tapEl(`document.querySelector('#rbhs')`);ok(!r.err&&!r.cov,'settings RB controls '+JSON.stringify(r));t=await pg.evaluate(()=>document.getElementById('ov').innerText);ok(/Running back controls/.test(t),'controls not shown from settings');
r=await tapEl(`[...document.querySelectorAll('#ov button')].find(b=>/Got it/.test(b.textContent))`);ok(!r.err&&!r.cov,'settings Got it '+JSON.stringify(r));t=await pg.evaluate(()=>(ui.querySelector('h2')||{}).textContent);ok(/Settings/.test(t),'Got it did not go back to Settings: '+t);
// a QB still sees every tab and no coach button
const Q=await pg.evaluate(()=>{S.q.rb=0;const was=window.rbOn;g.ph='pre';g.stage='call';g.tab='Run';pui();const o=document.getElementById('ov');const tabs=[...o.querySelectorAll('.tabs button')].map(b=>b.textContent);const r={tabs,coach:!!o.querySelector('#rbcoach')};S.q.rb=1;return r});
ok(Q.tabs.includes('Option')&&Q.tabs.includes('QB Run')&&!Q.coach,'QB playbook changed '+JSON.stringify(Q));
const pe=errs.filter(e=>!/ERR_FAILED|favicon/.test(e));ok(!pe.length,'page errors '+pe.slice(0,3));
console.log(JSON.stringify({A,B,E,Q,F},null,1));console.log(F.length?'FAIL rbpc1':'PASS rbpc1');await b.close();process.exit(F.length?1:0)})();
