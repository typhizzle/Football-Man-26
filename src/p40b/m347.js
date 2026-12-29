// ===== 👋 A BRAND NEW PERSON CAN FOLLOW IT (2026-12-29, Tyler: "make sure it's ready for friends, and a new person to experience") =====
// Played the friends version from zero on a phone. What a first-timer ran into:
//  1. A new screen opened wherever the last one was scrolled to, so Design your jersey and the first career page opened halfway down
//     and Play game was out of sight. Now a different screen (its heading changed) opens at the top. Redraws of the same screen, upgrades
//     and anything that sets its own scroll keep their place.
//  2. Nobody was told how to throw: the one-line tip on the first play call was drawn once and wiped by the next redraw, and it never
//     mentioned swiping. Now a card opens before the first play a new QB career ever calls, once per device, and stays in the pause menu.
//  3. The front strip of the locker room floor was burnt out to pure white by the sun.
(()=>{
// 1. top of a new screen
try{const key=()=>{const h=ui.querySelector('h2');return h?h.textContent.replace(/[\d.,$]+/g,'').trim():null};let last=key();
 new MutationObserver(()=>{try{const k=key();if(k===last)return;last=k;HID=0;if(k===null||ui.querySelector('#pht'))return;if(!ui.clientHeight){HID=1;return}if(!ui.scrollTop)return;const top=ui.scrollTop,max=ui.scrollHeight-ui.clientHeight;if(top===LASTY||(top<LASTY&&top>=max-1))ui.scrollTop=0}catch(e){}}).observe(ui,{childList:true});
 // drawn while the panel was hidden (you walked into the locker room from the last screen): the browser brings the old scroll back when it shows again
 let HID=0;new MutationObserver(()=>{if(HID&&ui.clientHeight){HID=0;const z=()=>{ui.scrollTop=0;LASTY=0};z();requestAnimationFrame(z)}}).observe(ui,{attributes:true,attributeFilter:['style']});
 // LASTY: where the finger left the panel. A screen that sets its own scroll (a message thread at its newest line) no longer matches it.
 let LASTY=0;ui.addEventListener('scroll',()=>{LASTY=ui.scrollTop},{passive:true});
}catch(e){console.log('m347 scroll',e)}
// 2. how to throw
const isRB=()=>{try{return typeof rbCareer==='function'&&!!rbCareer()}catch(e){return false}};
window.qbHelp=function(from){const m=S&&S.thm||'both',sw='<b>Swipe:</b> flick from the ball to the man you want and let go on him.',sl='<b>Slingshot:</b> pull back, aim with the line, let go.';
 const pad=typeof CTL!=='undefined'&&CTL.mode==='pad';
 const back=from==='pause'?'pm()':from==='settings'?'ovHide();settings()':from?'ovHide()':'qbHelpDone()';
 ovShow(`<h2>🎮 How to play QB</h2><div class=card style="text-align:left;font-size:${innerHeight<760?13:15}px;line-height:${innerHeight<760?1.24:1.32};padding:8px 10px"><b>1.</b> Pick a play, then tap the field to hike.<div style="height:7px"></div><b>2. Throw</b><br>${m==='sling'?'':sw}${m==='both'?'<br>':''}${m==='swipe'?'':sl}<div style="height:7px"></div><b>3. Move</b><br>Left thumb at the bottom left. Run past the line to keep it.<div style="height:7px"></div><b>4. Running</b><br>Swipe sideways to juke, up to truck, diagonal to spin, down to slide.<div style="height:7px"></div><b>Nobody open?</b> Throw it past the sideline.</div>${pad?'<p><small>On a controller: press the button shown over a receiver to throw to him.</small></p>':''}${from||innerHeight<760?'':'<p style="margin:6px 0;font-size:13px">You can open this again from the pause menu ⏸.</p>'}<button onclick="${back}">Got it</button>`)};
// a new running back gets the short version of his controls the same way (the full list stays in the pause menu)
const rbCard=()=>{const f=innerHeight<760?13:15,l=innerHeight<760?1.24:1.32,gp='<div style="height:7px"></div>';ovShow(`<h2>🎮 How to play RB</h2><div class=card style="text-align:left;font-size:${f}px;line-height:${l};padding:8px 10px"><b>1.</b> Pick a play, then tap the field to hike.${gp}<b>2. Run</b><br>Drag anywhere to run. Hold SPRINT to go faster.<br>Green arrows show the hole your blockers open.${gp}<b>3. Beat a tackler</b><br>Swipe left or right to juke, or use the buttons: SPIN, STIFF, TRUCK, HURDLE, DIVE.${gp}<b>4. Catch</b><br>On a pass play, run your route and tap 🙋 OPEN to call for the ball.</div><button onclick="qbHelpDone()">Got it</button>`)};
const K2=K+'_qbh',K3=K+'_rbh';
window.qbHelpDone=function(){try{localStorage.setItem(isRB()?K3:K2,'1')}catch(e){}if(isRB())window.RBH=1;else window.QBH=1;try{if(g)g.paused=0}catch(e){}ovHide();try{if(g)g.hd=1;pui()}catch(e){}};
const fresh=()=>{try{const rb=isRB();if((rb?window.RBH:window.QBH)||localStorage.getItem(rb?K3:K2)||!g||(S&&S.mp)||g.mpGid||g.mpA||g.mpPid||g.mpF||g.watch||g.ph!=='pre'||g.stage!=='call')return false;
  const c=S&&S.cs||{},s=S&&S.ss||{};if((c.att||0)+(s.att||0)+(c.rc||0)+(s.rc||0)+(c.g||0)+(s.g||0)>0)return false;return true}catch(e){return false}};
try{const _p=pui;pui=function(){if(fresh()){g.paused=1;isRB()?rbCard():qbHelp();return}return _p.apply(this,arguments)};window.pui=pui}catch(e){console.log('m347 pui',e)}
const addPm=()=>{try{if(isRB()||!S)return;const o=document.getElementById('ov');if(!o||o.style.display==='none'||o.querySelector('#qbhb'))return;
 const res=[...o.querySelectorAll('button')].find(x=>(x.getAttribute('onclick')||'')==='resume()');if(!res)return;
 const n=document.createElement('button');n.className='g';n.id='qbhb';n.textContent='🎮 How to play QB';n.setAttribute('onclick',"qbHelp('pause')");res.parentNode.insertBefore(n,res.nextSibling)}catch(e){}};
try{new MutationObserver(addPm).observe(document.getElementById('ov'),{childList:true,subtree:true})}catch(e){}
// friends joining a multiplayer career get the same card from the lobby (never on the field there, the other player would be waiting)
try{new MutationObserver(()=>{try{if(window.__mpScr!=='lobby'||!ui.querySelector('.mpv')||ui.querySelector('#mphelp'))return;const b=[...ui.querySelectorAll('button')].find(x=>/mpLeave/.test(x.getAttribute('onclick')||''));if(!b)return;
 const n=document.createElement('button');n.type='button';n.className='g';n.id='mphelp';n.textContent='🎮 How to play';n.onclick=()=>window.qbHelp('lobby');b.parentNode.insertBefore(n,b)}catch(e){}}).observe(ui,{childList:true,subtree:true})}catch(e){}
// headings and the line under your name stay readable on bright team colours
try{const st=document.createElement('style');st.textContent='#ui>div>h2{background:rgba(0,0,0,.62);width:fit-content;max-width:100%;box-sizing:border-box;padding:5px 9px;margin-left:-4px}#ui>div>p:not(:empty){text-shadow:0 0 3px #000,0 0 5px #000,1px 1px 0 #000}';document.head.appendChild(st)}catch(e){}
// 2c. a punt: the camera stayed over the punter, so on a phone the return man ran off the side of the screen. Follow him instead.
try{const _k=kScene;kScene=function(P,o,t){const r=_k.apply(this,arguments);try{P.kret=o&&o.kind==='punt'&&o.ret&&t>.9&&!(r&&r.end)?o.ret:null}catch(e){}return r}}catch(e){console.log('m347 punt',e)}
// 3. locker room light: the room has no roof over the front, soften the sun there (houses, city and offices keep their own light)
try{const soft=()=>{try{if(LR&&!LR.field&&!LR.gr&&M==='walk'&&!(typeof HM_LT!=='undefined'&&HM_LT)&&sun.intensity>.16)sun.intensity=.16}catch(e){}};
 const _r=rd.render.bind(rd);rd.render=function(s,c){if(LR&&!LR.field)soft();return _r(s,c)}}catch(e){console.log('m347 light',e)}
})();
