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
 new MutationObserver(()=>{try{const k=key();if(k===last)return;last=k;if(k===null||!ui.scrollTop||ui.querySelector('#pht'))return;const top=ui.scrollTop,max=ui.scrollHeight-ui.clientHeight;if(top===LASTY||(top<LASTY&&top>=max-1))ui.scrollTop=0}catch(e){}}).observe(ui,{childList:true});
 // LASTY: where the finger left the panel. A screen that sets its own scroll (a message thread at its newest line) no longer matches it.
 let LASTY=0;ui.addEventListener('scroll',()=>{LASTY=ui.scrollTop},{passive:true});
}catch(e){console.log('m347 scroll',e)}
// 2. how to throw
const isRB=()=>{try{return typeof rbCareer==='function'&&!!rbCareer()}catch(e){return false}};
window.qbHelp=function(from){const m=S&&S.thm||'both',sw='<b>Swipe:</b> flick from the ball to the man you want and let go on him.',sl='<b>Slingshot:</b> pull back, aim with the line, let go.';
 const pad=typeof CTL!=='undefined'&&CTL.mode==='pad';
 const back=from==='pause'?'pm()':from==='settings'?'ovHide();settings()':from?'ovHide()':'qbHelpDone()';
 ovShow(`<h2>🎮 How to play QB</h2><div class=card style="text-align:left"><b>1.</b> Pick a play, then tap the field to hike.<br><br><b>2. Throw</b><br>${m==='sling'?'':sw}${m==='both'?'<br>or<br>':''}${m==='swipe'?'':sl}<br><br><b>3. Move</b><br>Left thumb at the bottom left. Run past the line to keep it.<br><br><b>4. Running</b><br>Swipe sideways to juke, up to truck, diagonal to spin, down to slide.<br><br><b>Nobody open?</b> Throw it past the sideline.</div>${pad?'<p><small>On a controller: press the button shown over a receiver to throw to him.</small></p>':''}<p><small>${from?'':'You can open this again from the pause menu ⏸.'}</small></p><button onclick="${back}">Got it</button>`)};
const K2=K+'_qbh';
window.qbHelpDone=function(){try{localStorage.setItem(K2,'1')}catch(e){}window.QBH=1;try{if(g)g.paused=0}catch(e){}ovHide();try{pui()}catch(e){}};
const fresh=()=>{try{if(window.QBH||localStorage.getItem(K2)||isRB()||!g||g.mpGid||g.mpA||g.mpPid||g.mpF||g.watch||g.ph!=='pre'||g.stage!=='call')return false;
  const c=S&&S.cs||{},s=S&&S.ss||{};if((c.att||0)+(s.att||0)+(c.g||0)+(s.g||0)>0)return false;return true}catch(e){return false}};
try{const _p=pui;pui=function(){if(fresh()){g.paused=1;qbHelp();return}return _p.apply(this,arguments)};window.pui=pui}catch(e){console.log('m347 pui',e)}
const addPm=()=>{try{if(isRB()||!S)return;const o=document.getElementById('ov');if(!o||o.style.display==='none'||o.querySelector('#qbhb'))return;
 const res=[...o.querySelectorAll('button')].find(x=>(x.getAttribute('onclick')||'')==='resume()');if(!res)return;
 const n=document.createElement('button');n.className='g';n.id='qbhb';n.textContent='🎮 How to play QB';n.setAttribute('onclick',"qbHelp('pause')");res.parentNode.insertBefore(n,res.nextSibling)}catch(e){}};
try{new MutationObserver(addPm).observe(document.getElementById('ov'),{childList:true,subtree:true})}catch(e){}
// friends joining a multiplayer career get the same card from the lobby (never on the field there, the other player would be waiting)
try{new MutationObserver(()=>{try{if(window.__mpScr!=='lobby'||!ui.querySelector('.mpv')||ui.querySelector('#mphelp'))return;const b=[...ui.querySelectorAll('button')].find(x=>/mpLeave/.test(x.getAttribute('onclick')||''));if(!b)return;
 const n=document.createElement('button');n.type='button';n.className='g';n.id='mphelp';n.textContent='🎮 How to play';n.onclick=()=>window.qbHelp('lobby');b.parentNode.insertBefore(n,b)}catch(e){}}).observe(ui,{childList:true,subtree:true})}catch(e){}
// 3. locker room light: the room has no roof over the front, soften the sun there (houses, city and offices keep their own light)
try{const soft=()=>{try{if(LR&&!LR.field&&!LR.gr&&M==='walk'&&!(typeof HM_LT!=='undefined'&&HM_LT)&&sun.intensity>.16)sun.intensity=.16}catch(e){}};
 const _r=rd.render.bind(rd);rd.render=function(s,c){if(LR&&!LR.field)soft();return _r(s,c)}}catch(e){console.log('m347 light',e)}
})();
