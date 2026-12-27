// ===== ⏳ LOADING CIRCLE ON EVERYTHING THAT TAKES A MOMENT =====
// Tyler 2026-12-05: "I clicked my Cameron Nugent save and it took a minute and I thought it wasn't working. You need to
// indicate that it's loading. Maybe just put the moving circle ... If it's something that needs to load, let it be known.
// All instances and cases, please."
// WHY IT LOOKED DEAD: a tap ran its work straight away, before the phone could draw anything, so the screen froze on the old
// picture until the work was done (opening a long pro career: ~2 s on a fast computer, many times that on a phone).
// NOW:
//  - Taps that are known to take a while (open a save, play / sim, start or continue a career, the draft, the offseason,
//    walking into a house / the locker room / the field, the prison, weddings, imports...) first show a dark screen with the
//    moving circle and "Loading…", let the phone draw it, THEN do the work. The circle stays until the new screen is drawn.
//  - Any OTHER tap that turns out to take a while on your phone (over 0.35 s) is remembered on that phone, and from then on
//    it gets the circle too. Nothing has to be added by hand for a slow screen to be covered.
//  - Never during live plays (the controls stay instant), never for taps that open the keyboard, a file picker or copy text.
//  - window.busyGo(label, fn) and busyOn()/busyOff() are there for code that loads in the background (cloud, imports).
(()=>{
const st=document.createElement('style');
st.textContent='#busy{position:fixed;inset:0;z-index:2147483000;display:none;align-items:center;justify-content:center;background:rgba(0,0,0,.5);touch-action:none}#busy.on{display:flex}#busy .bx{background:#111e;color:#fff;border:2px solid #ffffff33;border-radius:16px;padding:16px 22px;font:700 18px system-ui,sans-serif;display:flex;align-items:center;gap:12px;box-shadow:0 6px 24px #000a}#busy .bsp{display:inline-block;width:28px;height:28px;border:4px solid #ffffff44;border-top-color:#fff;border-radius:50%;animation:bspn .8s linear infinite;will-change:transform}@keyframes bspn{to{transform:rotate(360deg)}}';
document.head.appendChild(st);
let el=null,depth=0;window.BUSYLOG=[];
const mk=()=>{if(el)return el;el=document.createElement('div');el.id='busy';el.setAttribute('role','status');el.innerHTML='<div class=bx><span class=bsp></span><span class=bl>Loading…</span></div>';
 ['pointerdown','pointerup','click','touchstart','touchend','mousedown'].forEach(ev=>el.addEventListener(ev,e=>{e.stopPropagation();e.preventDefault()},{capture:true,passive:false}));document.body.appendChild(el);return el};
let safety=0;window.busyOn=function(label){try{clearTimeout(safety);safety=setTimeout(()=>busyOff(1),45000);const e=mk();e.querySelector('.bl').textContent=label||'Loading…';e.classList.add('on');depth++;BUSYLOG.push({on:1,t:performance.now(),l:label||'Loading…'});if(BUSYLOG.length>60)BUSYLOG.shift()}catch(x){}};
window.busyOff=function(force){try{depth=force?0:Math.max(0,depth-1);if(!depth&&el){el.classList.remove('on');BUSYLOG.push({on:0,t:performance.now()})}}catch(x){}};
const after=(n,f)=>{let k=0;const s=()=>{if(++k>=n)f();else requestAnimationFrame(s)};requestAnimationFrame(s)};
// show the circle, let it be drawn, run the work, keep the circle until the next screen has been drawn
window.busyGo=function(label,fn){busyOn(label);after(2,()=>setTimeout(()=>{BUSYLOG.push({run:1,t:performance.now()});let r;try{r=fn()}catch(e){console.error(e)}
 const done=()=>after(2,()=>busyOff());if(r&&typeof r.then==='function')r.then(done,done);else done()},0))};
// which taps get it
const SLOW=new Set(('load play simUser cont skipW seasonRestart start csStart csEnd tkGo rbTkGo rbTcGo tcGo proStart enroll enrollAsk declare '+
 'dnStart dnStartPro dnFinish dnSkipWalk dnToMe dnWatch homeWalk fieldWalk lroom pzWalk wedWalk wedSim offNext offStart pbgStart pbgSim '+
 'ivSim ivStart cmSim cmStart cmNext pbSimTo pztSim lgWeek rsLoad crJStart crSleepWk crYear crSurrender crGo gradEnd retireNow resume resumeG '+
 'trashRec lostSave impS colNext pNext nextYr hvWalk gbEnd bwNext lrExit hmExit fwExit pzExit evExit rsExit cmExit injRest seasonRestart').split(' '));
const LK='fm_slowtaps';let LEARN={};try{LEARN=JSON.parse(localStorage.getItem(LK)||'{}')||{}}catch(e){}
const learn=k=>{try{LEARN[k]=1;localStorage.setItem(LK,JSON.stringify(LEARN))}catch(e){}};
const NOPE=/focus\(|\.click\(|\.select\(|clipboard|execCommand|share\(|Fullscreen|showPicker|prompt\(|navigator\.|download|getUserMedia/i;
const keyOf=code=>{const m=String(code).match(/(?:^|[^.\w$])([A-Za-z_$][\w$]*)\s*\(/);return m?m[1]:''};
const live=()=>{try{return typeof g!=='undefined'&&g&&g.ph==='live'}catch(e){return false}};
window.busyKey=keyOf;window.busySlow=k=>SLOW.has(k)||!!LEARN[k];
const LBL=k=>/^(sim|ivSim|cmSim|pbgSim|pztSim|wedSim|pbSimTo|skipW|lgWeek)/i.test(k)||k==='simUser'?'Simulating…':'Loading…';
window.addEventListener('click',e=>{try{const t=e.target&&e.target.closest&&e.target.closest('[onclick]');if(!t||t.closest('#busy')||t.__bp)return;
  if(t.parentElement&&t.parentElement.closest('[onclick]'))return;   /* nested tap targets keep their normal order */
  const code=t.getAttribute('onclick')||'',k=keyOf(code);if(!k||NOPE.test(code)||live())return;
  if(SLOW.has(k)||LEARN[k]){e.stopImmediatePropagation();e.preventDefault();const who=()=>{try{return S?SLOT+'|'+S.name:''}catch(x){return ''}},w0=who();busyGo(LBL(k),()=>{const w1=who();if(w0&&w1&&w0!==w1)return;/* a tap made in one career never lands in another (2026-12-27) */t.__bp=1;try{t.click()}finally{t.__bp=0}});return}   /* the same tap again once the circle is drawn: every other listener (the save-slot guard...) runs as before */
  const t0=performance.now();setTimeout(()=>{if(performance.now()-t0>350&&!live())learn(k)},0)}catch(x){}},true);
})();
