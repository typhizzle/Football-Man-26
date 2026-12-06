// ===== 🏃 RB CONTROLS THAT ALWAYS ANSWER + A REAL FIRST-PERSON VIEW · NOTICES NEVER COVER THE GAME (Tyler 2026-12-05) =====
// "First person needs to show a real first person experience, should be able to see you holding the ball. Also sprint doesn't work,
// dive doesn't work, make sure all the moves work" + "Make sure it works, usually Coach just says no" (sub out).
//  1. Move buttons fire the moment your thumb touches them. Before, they waited for a "click", and phones often never send one when
//     your other thumb is already on the run stick, so DIVE/SPIN/JUKE/etc. could do nothing while you were running.
//  2. SPRINT stays on for as long as you hold it, even if your thumb slides a little (it used to drop the moment the thumb drifted
//     off the button), lights up while it's on, and is now clearly faster (jog 82% of your top speed, sprint 100%).
//  3. First person as the running back: your own arms and body. Before the snap your hands are ready; on a handoff you take it in;
//     carrying, the ball is tucked in your arm and your free arm pumps; stiff arm shoots the free arm out; dive pushes the ball
//     forward; a pass coming to you puts your hands up; on a route or a block your arms pump.
//     The ball is carried in the outside arm (toward the nearest sideline) and switches when you cut across; a sprint widens the
//     view a little and bounces more; a stumble or a tackle jolts the camera; red arrows at the screen edge warn you about defenders
//     closing in from where you can't see; a faint facemask frames the bottom of the view.
//  4. Pop-up notices (a new scholarship offer, a text...) never show up during a game: they used to slide over the ⏸ Pause button
//     (so Pause → Request sub hit the notice). They wait and show when the game is over.
(()=>{
// ---- 1 + 2: buttons ----
const fixBar=()=>{try{const b=window.rbBar&&rbBar();if(!b||b._fx)return;b._fx=1;
 b.querySelectorAll('button').forEach(x=>{const f=x.getAttribute('onclick');if(f){x.removeAttribute('onclick');const run=()=>{try{(new Function(f))()}catch(e){}};
   x.addEventListener('pointerdown',e=>{x._pd=performance.now();try{e.preventDefault()}catch(_){}run()});
   x.addEventListener('click',()=>{if(performance.now()-(x._pd||0)>700)run()})}});
 const sp=b.querySelector('[data-rb="SPRINT"]');if(sp){const on=v=>{RBIN.spr=v?1:0;sp.style.background=v?'#66bb6a':'#2e7d32';sp.style.borderColor=v?'#fff':'#ffffff55'};
  // a fresh SPRINT button that only lets go when your thumb really leaves the screen
  const n=sp.cloneNode(true);sp.parentNode.replaceChild(n,sp);n.style.touchAction='none';
  n.addEventListener('pointerdown',e=>{e.stopPropagation();try{n.setPointerCapture(e.pointerId)}catch(_){}n._pid=e.pointerId;window.__sprPid=e.pointerId;on(1)});
  ['pointerup','pointercancel','lostpointercapture'].forEach(ev=>n.addEventListener(ev,e=>{if(n._pid==null||e.pointerId===n._pid){n._pid=null;on(0)}}));
  n.addEventListener('touchstart',e=>{e.stopPropagation();if(window.__sprPid==null)window.__sprPid=-1;on(1)},{passive:true});n.addEventListener('touchend',e=>{if(!e.targetTouches.length)on(0)})}}catch(e){}};
setInterval(fixBar,300);
// the finger that holds SPRINT can lift after the bar was redrawn (the play ended under your thumb): catch that lift anywhere, so sprint
// never stays stuck on into the next play (found by the two-finger test, 2026-12-06)
['pointerup','pointercancel'].forEach(ev=>addEventListener(ev,e=>{if(window.__sprPid!=null&&window.__sprPid!==-1&&e.pointerId===window.__sprPid){window.__sprPid=null;try{RBIN.spr=0}catch(_){}}},true));
addEventListener('touchend',e=>{try{if(window.__sprPid!=null&&!e.touches.length){window.__sprPid=null;RBIN.spr=0}}catch(_){}},true);
try{const _pr=pre;pre=function(){try{if(window.RBIN&&window.__sprPid==null)RBIN.spr=RBIN.padSpr?RBIN.spr:0}catch(e){}return _pr.apply(this,arguments)};window.pre=pre}catch(e){}
// ---- 3: first-person arms for the running back ----
const P_={ready:{R:[.16,-.4,-.62,.85,0,-.35],L:[-.16,-.4,-.62,.85,0,.35]},
 take:{R:[.1,-.36,-.58,.5,0,1.35],L:[-.08,-.44,-.56,.7,0,-1.3]},
 catchUp:{R:[.13,-.12,-.66,.2,0,-.2],L:[-.13,-.12,-.66,.2,0,.2]},
 stiff:[-.17,-.2,-1.0,.05,0,-.25],dive:{R:[.06,-.26,-.82,.5,0,1.3],B:[.05,-.24,-.88,-.6,0,0]}};
let lt=0;
function rbArms(P){if(!FPA||!FPA.R)return;const rb=P&&P.rb,on=CAMI==1&&g&&P&&rb&&!g.sw&&cv.style.display=='block';FPA.visible=!!on;if(FPB)FPB.visible=!!on;if(!on)return;
 const t=performance.now()/1000,dt=Math.min(.05,t-(lt||t))||.016;lt=t;const v=Math.hypot(rb.vx||0,rb.vy||0),mv=Math.min(1,v/6),has=P.car===rb&&!P.air;
 let R=FPP.empty.R.slice(),L=FPP.empty.L.slice(),B=null,ball=false,k=Math.min(1,dt*14);const sw=Math.sin(t*11),cw=Math.cos(t*11);
 if(g.ph=='pre'){R=P_.ready.R;L=P_.ready.L}
 else if(has){const tk=FPP.tuck;R=tk.R.slice();L=tk.L.slice();B=tk.B.slice();ball=true;
  if(P.handed&&P.hdT==null)P.hdT=P.t;const since=P.hdT!=null?P.t-P.hdT:1;if(since<.25){const e=since/.25;R=fpL(P_.take.R,tk.R,e);L=fpL(P_.take.L,tk.L,e);B=fpL([0,-.34,-.6,-.4,.2,0],tk.B,e)}
  else if(mv>.2){L[1]+=sw*.07*mv;L[2]+=cw*.09*mv}
  if((rb.sa||0)>P.t)L=P_.stiff.slice();
  if(rb.dv){R=P_.dive.R;B=P_.dive.B}}
 else if(P.air&&P.air.tgt===rb){R=P_.catchUp.R;L=P_.catchUp.L}
 else if(P.call&&P.call.t==='run'&&!P.handed&&P.car===P.qb){R=P_.take.R;L=P_.take.L}
 else if(mv>.15){R[1]+=sw*.08*mv;R[2]+=cw*.08*mv;L[1]-=sw*.08*mv;L[2]-=cw*.08*mv}
 // the ball goes in the OUTSIDE arm (the one toward the nearest sideline), like a real back protects it; it switches when you cut across
 if(has){const want=rb.x<26.65-2?1:rb.x>26.65+2?0:(P.mir||0);if(want!==P.mir){P.mir=want;P.mirT=t}}const mir=has?!!P.mir:false,sk=has&&P.mirT&&t-P.mirT<.25?Math.min(1,dt*8):k;
 // speed: a sprint bounces more
 const bb=(mv>.05?Math.abs(sw)*.025*mv:Math.sin(t*1.7)*.005)*(RBIN.spr&&mv>.3?1.6:1);
 // hits: a stumble or the tackle jolts the camera
 if((rb.stum>0&&!P.stJ)||(P.done&&P.car===rb&&!P.tkJ)){if(P.done)P.tkJ=1;else P.stJ=1;g.sh=Math.max(g.sh||0,P.done?.45:.25)}if(!(rb.stum>0))P.stJ=0;
 const A1=mir?FPA.Lh:FPA.R,A2=mir?FPA.R:FPA.Lh;fpSet(A1,R,sk,mir);fpSet(A2,L,sk,mir);FPA.R.position.y+=bb;FPA.Lh.position.y+=bb;
 FPA.ball.visible=!!ball;if(ball&&B){fpSet(FPA.ball,B,sk,mir);FPA.ball.position.y+=bb}
 if(FPB){FPB.position.set(rb.x-26.5,0,-rb.y);FPB.rotation.y=-LY;const s=sw*mv;FPB.L[0].rotation.x=s*.9;FPB.L[1].rotation.x=-s*.9}}
window.rbArms=rbArms;
try{const _f=fpArms;fpArms=function(P){if(window.rbOn&&rbOn()){try{return rbArms(P)}catch(e){try{FPA.visible=false}catch(_){}}return}return _f.apply(this,arguments)};window.fpArms=fpArms}catch(e){}

// speed feel: sprinting in first person widens the view a little
let fvK=1;try{const _cg=camGame;camGame=function(qq,qx,por){const fv=_cg.apply(this,arguments);try{if(CAMI==1&&window.rbOn&&rbOn()&&g&&g.pl&&qq){const v=Math.hypot(qq.vx||0,qq.vy||0),w=(RBIN.spr&&v>4)?1.1:1;fvK+=(w-fvK)*.08;return fv*fvK}fvK=1}catch(e){}return fv};window.camGame=camGame}catch(e){}
// defenders you can't see: red arrows at the edge of the screen, bigger the closer they are; a faint facemask at the bottom
window.rbFpThreats=function(){try{const P=g&&g.pl,rb=P&&P.rb;if(!(CAMI==1&&rbOn()&&P&&rb&&g.ph==='live'&&!P.done&&cv.style.display==='block'))return [];const out=[];
 for(const d of P.def){if(!d||d.kd)continue;const dx=d.x-rb.x,dy=d.y-rb.y,dist=Math.hypot(dx,dy);if(dist>9)continue;let rel=Math.atan2(dx,dy)-LY;while(rel>Math.PI)rel-=2*Math.PI;while(rel<-Math.PI)rel+=2*Math.PI;
  if(Math.abs(rel)<.55)continue;out.push({rel,dist})}return out}catch(e){return []}};
try{const _d=draw;draw=function(){const r=_d.apply(this,arguments);try{if(CAMI==1&&window.rbOn&&rbOn()&&g&&g.pl&&cv.style.display==='block'&&!g.sw){const d_=cv.width/W||1;cx.save();cx.setTransform(d_,0,0,d_,0,0);
  rbFpThreats().forEach(o=>{const side=o.rel>0?1:-1,behind=Math.min(1,(Math.abs(o.rel)-.55)/2.2),x=side>0?W-18:18,y=H*(.45+.4*behind),s=10+18*(1-o.dist/9);cx.globalAlpha=.55+.4*(1-o.dist/9);cx.fillStyle='#ff3b30';cx.beginPath();cx.moveTo(x+side*s*.6,y);cx.lineTo(x-side*s*.5,y-s*.7);cx.lineTo(x-side*s*.5,y+s*.7);cx.closePath();cx.fill()});
  cx.globalAlpha=.32;cx.strokeStyle='#1b1b1b';cx.lineWidth=Math.max(4,W*.014);cx.lineCap='round';cx.beginPath();cx.moveTo(W*.08,H*1.01);cx.quadraticCurveTo(W*.5,H*.9,W*.92,H*1.01);cx.stroke();
  cx.beginPath();cx.moveTo(W*.36,H*.94);cx.lineTo(W*.33,H*1.01);cx.moveTo(W*.64,H*.94);cx.lineTo(W*.67,H*1.01);cx.stroke();cx.restore()}}catch(e){}return r};window.draw=draw}catch(e){}
// ---- 4: notices wait for the final whistle ----
const inGame=()=>{try{return cv.style.display==='block'}catch(e){return false}};const Q=[];
try{const _tn=topNote;topNote=function(msg,act){if(inGame()){if(!Q.some(x=>x[0]===msg))Q.push([msg,act]);return}return _tn.apply(this,arguments)};window.topNote=topNote;
 setInterval(()=>{try{if(inGame()){const d=document.getElementById('tnote');if(d&&d.style.transform!=='translateY(-140%)')tnHide();return}if(Q.length&&!topNote._busy){const [m,a]=Q.shift();topNote._busy=1;_tn(m,a);setTimeout(()=>{topNote._busy=0},6000)}}catch(e){}},500)}catch(e){}
})();
