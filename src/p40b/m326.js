// ===== 👆 TAPS THAT ALWAYS LAND, AND A LOADING SIGN WHEN THE GAME IS BUSY (Tyler 2026-12-13) =====
// "There's too many instances in this game where this game freezes because it's loading something, but it doesn't indicate that you're
//  loading. It should always indicate that it's loading" / "almost every tap is not working in the street right now ... if it just needs
//  to load, it needs to be letting people know" / "Camera freezes sometimes, and then it makes you start walking weird in the street."
(()=>{
// ---- 1. the walk-around action button is ONE button that stays put ----
// It used to be thrown away and rebuilt every time the nearest person changed; on the street people walk past all the time, so a finger
// already on the button lost its tap. Now the same button only changes its words, it keeps whoever you had when your finger went down,
// and the nearest person has to be clearly closer before the prompt switches to them.
window.lraSet=function(nr){const a=document.getElementById('lra');if(!a)return;let b=document.getElementById('lrab');
 if(!b){a.innerHTML='';b=document.createElement('button');b.id='lrab';b.setAttribute('onclick','lraGo()');
  b.addEventListener('pointerdown',()=>{if(typeof LR!='undefined'&&LR){LR.lraHold=LR.near;LR.lraT=performance.now()}},true);a.appendChild(b)}
 if(!nr){b.style.display='none';return}const t=lrLabel(nr);if(b.textContent!==t)b.textContent=t;b.style.display=''};
window.lraGo=function(){const L=(typeof LR!='undefined')?LR:null;if(!L)return;const o=(L.lraHold&&performance.now()-(L.lraT||0)<4000)?L.lraHold:L.near;L.lraHold=null;if(o)lrAct(o)};
window.lraKeep=function(L,p,nr){const c=L.near;if(!c||c===nr)return false;
 if(L.lraHold&&performance.now()-(L.lraT||0)<1500)return true;   // a finger is on the button: never swap it out
 if(L.O.indexOf(c)<0)return false;const dc=Math.hypot(c.x-p.x,c.z-p.z),lim=(c.m?2.6:3.4)+.8;if(dc>lim)return false;
 if(!nr)return dc<lim;return Math.hypot(nr.x-p.x,nr.z-p.z)>dc-.7};
// ---- 2. a finger the game never saw lift no longer jams the camera or the stick ----
// When a menu or the loading screen opens under your finger, the walk screen never hears the finger lift, keeps it as "still down",
// and from then on two fingers read as a pinch (camera stuck, zooming) or the stick stays pushed (walking on its own).
const purge=keep=>{const L=(typeof LR!='undefined')?LR:null;if(!L||!L.pts)return;let n=0;for(const id in L.pts){if(String(id)===String(keep))continue;const d=L.pts[id];delete L.pts[id];n++;
  if(d&&!d.look){L.joy=null;const j=document.getElementById('lrj');if(j)j.style.display='none'}}if(n)L.pz=null;return n};
window.lrPurge=purge;
addEventListener('pointerdown',e=>{if(e.isPrimary)purge(e.pointerId)},true);   // first finger down: nothing else can still be down
['pointerup','pointercancel'].forEach(k=>addEventListener(k,e=>{const id=e.pointerId;setTimeout(()=>{const L=(typeof LR!='undefined')?LR:null;if(!L||!L.pts||!L.pts[id])return;const d=L.pts[id];delete L.pts[id];L.pz=null;
  if(!d.look){L.joy=null;const j=document.getElementById('lrj');if(j)j.style.display='none'}},0)},true));
addEventListener('blur',()=>purge(null));document.addEventListener('visibilitychange',()=>{if(document.hidden)purge(null)});
// ---- 3. the loading sign ----
// Armed on every tap. It only shows if the game is still busy a moment later, and it spins on the graphics chip, so it keeps moving
// even while the game itself is frozen working. It goes away as soon as the game has drawn the next screen.
const st=document.createElement('style');st.textContent=
 '#tapw{position:fixed;left:50%;top:50%;width:64px;height:64px;margin:-32px 0 0 -32px;z-index:2147483100;pointer-events:none;opacity:0;visibility:hidden;border-radius:50%;background:rgba(10,14,24,.78);box-shadow:0 2px 12px #0008}'+
 '#tapw:after{content:"";position:absolute;left:12px;top:12px;width:40px;height:40px;box-sizing:border-box;border-radius:50%;border:5px solid #ffffff33;border-top-color:#ffd600;animation:tapsp .7s linear infinite}'+
 '#tapw.go{visibility:visible;animation:tapin .15s .5s ease-out forwards}'+
 '@keyframes tapsp{to{transform:rotate(360deg)}}@keyframes tapin{from{opacity:0}to{opacity:1}}';
document.head.appendChild(st);
const el=()=>{let e=document.getElementById('tapw');if(!e){e=document.createElement('div');e.id='tapw';e.setAttribute('aria-label','Loading');document.body.appendChild(e)}return e};
let arm=0,safety=0,held=0,lifted=0;const off=()=>{arm=0;clearTimeout(safety);const e=document.getElementById('tapw');if(e)e.classList.remove('go')};
const after2=f=>requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(f,0)));
window.TAPW={on(){const e=el();e.classList.remove('go');void e.offsetWidth;e.classList.add('go');arm=1;clearTimeout(safety);safety=setTimeout(off,20000)},off};
const tappable=t=>t&&t.closest&&t.closest('button,a,select,label,[onclick],.btn');   // not the walk/field screens: a held thumb there is moving, not loading
// 2026-12-28: never inside a game, and never just because a finger is resting on a button (holding SPRINT used to bring it up)
addEventListener('pointerdown',e=>{const t=tappable(e.target);if(!t)return;try{if(window.inGameNow&&inGameNow()&&!tapLeaves(t.getAttribute&&t.getAttribute('onclick')))return;TAPW.on();const n=++held;setTimeout(()=>requestAnimationFrame(()=>setTimeout(()=>{if(arm&&held===n&&!lifted)off()},90)),420)/* while a slow frame is being drawn the lift is still waiting in line: let it in before calling this a held finger */}catch(_){}lifted=0},true);
addEventListener('pointerup',()=>{lifted=1},true);
// work done for this tap runs on pointerup / click; once two frames have been drawn after it, the sign goes
addEventListener('click',()=>{if(arm)after2(()=>{if(arm)off()})},true);   // the click's own work runs right after this, so these frames come after it
addEventListener('pointerup',()=>{if(arm)setTimeout(()=>{if(arm)after2(()=>{if(arm)off()})},350)},true);   // no click came (finger slid off): still goes
addEventListener('pointercancel',()=>{if(arm)after2(off)},true);
// the game's own busy screen covers the same moment: don't show two
if(window.busyOn){const _b=window.busyOn;window.busyOn=function(){off();return _b.apply(this,arguments)}}
})();
