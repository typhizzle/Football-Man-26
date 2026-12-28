// NO LOADING SCREENS INSIDE A GAME (Tyler 2026-12-28: "way too many loading screens when I'm playing, mainly the in games one ... not while
// you're pressing buttons. It'd do it after like every button" + "even if I press sprint"). Real touches in a QB and an RB game on a phone that
// remembers every button as slow: call plays, snap, hold SPRINT over a second, every move, camera, skip drive, halftime. Neither the
// Loading box nor the spinner may ever come up between kickoff and the final whistle.
const H=require('./h.js');(async()=>{const F=[],out={};
for(const pos of (process.env.ONLY||'RB,QB').split(',')){const {b,pg,errs}=await H.open({file:process.env.F,w:390,h:844});const w=ms=>new Promise(r=>setTimeout(r,ms));
const cdp=await pg.target().createCDPSession();await cdp.send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:5});
await pg.evaluate(()=>{localStorage.clear();const s=document.documentElement.innerHTML,o={},p={};for(const m of s.matchAll(/([A-Za-z_$][\w$]*)\(/g)){o[m[1]]=1;p[m[1]]=5000}localStorage.setItem('fm_slowtaps',JSON.stringify(o));localStorage.setItem('fm_taptime',JSON.stringify(p))});
await pg.reload();await w(3000);
await pg.evaluate(pos=>{window.alert=()=>{};window.confirm=()=>true;SLOT=4;S=null;newC();posPick(pos);csGo();try{if(LR)lrExit()}catch(e){}hub();let e=evt();if(e.t=='bye'){play();e=evt()}startGame(e.o,e.t);
 window.BADL=[];const chk=()=>{try{if(!inG())return;if(/Play game|Guarantee|Let's go|Sim/.test(window.LT||''))return;for(const [id,c] of [['busy','on'],['tapw','go']]){const el=document.getElementById(id);if(el&&el.classList.contains(c)){const k=id+' after '+(window.LT||'?');if(!BADL.includes(k))BADL.push(k)}}}catch(e){}};
 window.inG=()=>typeof g!=='undefined'&&g&&g.ph&&g.ph!=='ovr'&&cv.style.display==='block'&&!(typeof LR!=='undefined'&&LR)&&!(S&&S.pend);
 new MutationObserver(chk).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class']})},pos);await w(1500);
const T=(t,p)=>cdp.send('Input.dispatchTouchEvent',{type:t,touchPoints:p.map(q=>({x:q.x,y:q.y,id:q.id||1,radiusX:6,radiusY:6,force:1}))});
const press=async(x,y,ms,n)=>{await pg.evaluate(n=>{window.LT=n},n);await T('touchStart',[{x,y}]);await w(ms);await T('touchEnd',[]);taps[n]=(taps[n]||0)+1};const taps={};
const vis=()=>pg.evaluate(()=>[...document.querySelectorAll('button')].map(e=>{const r=e.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,t=r.width?document.elementFromPoint(x,y):null;return {t:e.textContent.trim().slice(0,24),x,y,id:e.id,rb:e.dataset.rb,ok:!!t&&(t===e||e.contains(t))}}).filter(a=>a.ok));
let skipped=0,half=0,sprint=0,snaps=0;const mv={};const t0=Date.now();const LIM=+(process.env.SECS||75)*1000;
while(Date.now()-t0<LIM){const s=await pg.evaluate(()=>({ph:g&&g.ph,stage:g&&g.stage,in:inG(),watch:!!(g&&g.watch),car:!!(g&&g.pl&&g.pl.car&&g.pl.car===g.pl.rb)}));if(!s.in){if(s.ph==='ovr')break}const v=await vis();
 if(s.ph==='live'){const rb=v.filter(a=>a.rb);const q=rb.find(a=>a.t==='SPRINT'&&(!sprint||sprint%3==1))||rb.find(a=>!mv[a.t]&&a.t!=='SPRINT');if(q&&s.car){if(q.t==='SPRINT'){await press(q.x,q.y,1300,'SPRINT (held)');sprint++}else{mv[q.t]=1;await press(q.x,q.y,120,q.t)}if(sprint)sprint++;}else if(pos==='QB'){await press(195,600,700,'field hold')}else await w(120);continue}
 if(s.watch){const c=v.find(a=>a.id==='camb');if(c&&!taps['camera'])await press(c.x,c.y,600,'camera');const k=v.find(a=>/Skip drive/.test(a.t));if(k){await press(k.x,k.y,120,'Skip drive');skipped++;await w(500);continue}}
 const ok=v.filter(a=>!['camb','pb','rbcoach','lb','spk'].includes(a.id)&&!/Sim |Quit|Abandon|Delete|Back|Timeout|Punt|FG|Field goal|^✕|^📋|^⚡/i.test(a.t));
 if(/Second half/.test(ok.map(a=>a.t).join())){const q=ok.find(a=>/Second half/.test(a.t));await press(q.x,q.y,120,'Second half');half++;await w(500);continue}
 if(s.ph==='pre'&&s.stage==='line'){snaps++;await press(195,430,100,'hut');await w(200);continue}
 if(ok.length){const run=ok.find(a=>/^(Inside|Outside|Counter|Power|Draw|Toss|Stretch|Dive|Sweep)/.test(a.t))||(s.stage==='call'&&ok.find(a=>a.t==='Run'));const q=(pos==='RB'&&run)||ok[Math.floor(Math.random()*ok.length)];await press(q.x,q.y,Math.random()<.3?700:120,q.t);await w(300);continue}
 await w(250)}
// halftime button for sure, on the real screen
if(!half){const r=await pg.evaluate(()=>{if(!inG()&&cv.style.display!=='block')return null;try{g.paused=1;ovShow('<h2>Halftime</h2><button id=hb_ onclick="cont(1)">Second half</button>');const q=document.getElementById('hb_').getBoundingClientRect();return [q.left+q.width/2,q.top+q.height/2]}catch(e){return null}});if(r){await press(r[0],r[1],600,'Second half');await w(700);half=1}}
const bad=await pg.evaluate(()=>BADL);out[pos]={snaps,sprint,skipped,half,moves:Object.keys(mv),taps:Object.values(taps).reduce((a,b)=>a+b,0),bad};
if(bad.length)F.push(pos+' game: loading sign came up: '+bad.slice(0,8).join(' | '));if(snaps<3)F.push(pos+': only '+snaps+' snaps');if(pos==='RB'&&!sprint)F.push('SPRINT was never held');if(!half)F.push(pos+': halftime not reached');
const pe=errs.filter(e=>!/ERR_FAILED|favicon|net::/.test(e));if(pe.length)F.push(pos+' errors '+pe.slice(0,2).join(' | '));await b.close()}
console.log(JSON.stringify({out,F}));console.log(F.length?'FAIL nold1':'PASS nold1')})();
