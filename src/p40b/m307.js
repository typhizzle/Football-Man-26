// ===== RB: CAMERA YOU PICK STAYS PICKED, CLEAN FIRST PERSON (Tyler 2026-12-07) =====
// "the camera angle still switches after every play" / "first person, make sure you can see all that happening".
// 1. The camera a back picks on offense is remembered in the save (S.rbCam) and put back at every snap, after
//    watching the other team's drive (where the camera button runs the sideline views), after kicks, and next game.
// 2. First person: a player who gets right on top of you (the tackler) is not drawn inside your eyes as giant
//    blocks covering the screen; the hit still shakes the camera.
// 3. A back wears gloves on both hands (the bare throwing hand is the QB's).
(()=>{
const RBC=[0,1,3,4,5];
const isRB=()=>{try{return !!(window.rbCareer&&rbCareer())}catch(e){return false}};
const lab=()=>{try{const e=$('#camb');if(e&&!(g&&g.watch))e.textContent='🎥 '+(CAMI===0?'Behind the play':CN4[CAMI])}catch(e){}};
// remember only a choice made on our own offense (not the watch-drive sideline views, not mid-kick)
try{const _c=camb;camb=function(){let r=_c.apply(this,arguments);try{if(isRB()&&g&&!g.watch&&!RBC.includes(CAMI))r=_c.apply(this,arguments)/* between plays the button could land on the QB's Flick view, and the next snap threw the pick away */;if(isRB()&&g&&!g.watch&&!g.kk&&RBC.includes(CAMI)&&S){S.rbCam=CAMI}}catch(e){}return r};window.camb=camb}catch(e){}
const put=()=>{try{if(isRB()&&S&&S.rbCam!=null&&RBC.includes(S.rbCam)&&g&&!g.watch&&!g.kk&&CAMI!==S.rbCam){CAMI=S.rbCam;lab()}}catch(e){}};
try{const _s=setup;setup=function(){const r=_s.apply(this,arguments);put();return r};window.setup=setup}catch(e){}
try{const _w=wFin;wFin=function(){const r=_w.apply(this,arguments);put();return r};window.wFin=wFin}catch(e){}
try{const _p=pre;pre=function(){const r=_p.apply(this,arguments);put();return r};window.pre=pre}catch(e){}
// gloves on both hands for a back
try{const _b=fpBuild;fpBuild=function(j){const r=_b.apply(this,arguments);try{if(isRB()&&FPA&&FPA.R){const sk=SK[S.ap?S.ap.sk:1],lefty=S.hand=='Left',c1=j.c1,c2=j.c2||'#ffffff';const o=FPA.R;const n=fpHand(c1,c2,sk,0x1b1b1b,lefty);n.position.copy(o.position);n.rotation.copy(o.rotation);FPA.remove(o);FPA.R=n;FPA.add(n);FPA.A=[FPA.Lh,FPA.R]}}catch(e){}return r};window.fpBuild=fpBuild}catch(e){}
// nobody drawn inside your head in first person
const NEAR=1.7;let hid=[];
const unhide=()=>{if(!hid.length)return;hid.forEach(o=>{try{if(o.__fpH){o.__fpH=0;o.visible=true}}catch(e){}});hid=[]};
window.rbFpNear=()=>hid.length;
try{const _f=fpArms;fpArms=function(P){const r=_f.apply(this,arguments);try{
 const on=CAMI==1&&window.rbOn&&rbOn()&&g&&g.pl&&cv.style.display=='block';
 if(!on){unhide();return r}
 const c=cm.position,me=g.pl.rb,keep=[];
 ['ol','wr','def','tr'].forEach(k=>(g.pl[k]||[]).forEach(o=>{if(!o||!o.m||o===me)return;const d=Math.hypot(o.x-26.5-c.x,-o.y-c.z);if(d<NEAR){if(o.m.visible||o.m.__fpH){o.m.visible=false;o.m.__fpH=1;keep.push(o.m)}}}));
 if(g.pl.qb&&g.pl.qb.m&&g.pl.qb!==me){const o=g.pl.qb;const d=Math.hypot(o.x-26.5-c.x,-o.y-c.z);if(d<NEAR&&(o.m.visible||o.m.__fpH)){o.m.visible=false;o.m.__fpH=1;keep.push(o.m)}}
 hid.forEach(m=>{if(!keep.includes(m)&&m.__fpH){m.__fpH=0;m.visible=true}});hid=keep}catch(e){}return r};window.fpArms=fpArms}catch(e){}
})();
// ---- "Sim this game" when there is no game this week (a second tap on a stale button: bye, season over, CFP bye) ----
// It used to crash on the missing opponent (found by carry1, 2026-12-11, in the live version too). Now the tap just shows the
// hub for where the career really is; nothing is simmed twice and nothing is lost.
(()=>{try{const _s=simUser;simUser=function(){try{if(S&&S.T&&!(S.gsave)){const st=S.stage||'hs';const e=st==='pro'&&window.pevt?pevt():st==='col'&&window.cevt?cevt():(st==='hs'||!st)?evt():null;
 if(e&&(e.o==null||!S.T[e.o])&&(st==='pro'||st==='col'||st==='hs')){try{hub()}catch(x){}return}}}catch(x){}return _s.apply(this,arguments)};window.simUser=simUser}catch(e){}})();
