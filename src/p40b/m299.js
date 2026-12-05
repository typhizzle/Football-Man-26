// ===== 🏃 RB: FIRST PERSON, EVERY CAMERA ON YOUR BACK, A TARGET CIRCLE FOR THE BALL =====
// Tyler 2026-12-05: "where the hell is first person? Because that's what people are going to probably end up using the most. Make sure
// all camera angles are there and focus on the right player." + "it should have like a little circle to show where the ball's going".
//  - The camera button cycles, for a back: Behind the play · First-person · All-22 · Behind defense · TV broadcast. (Flick view is the
//    quarterback's throwing aim, it stays a QB camera.) Every one of them follows the play around YOU.
//  - First-person is through your back's eyes: before the snap you look downfield; when you run, your head turns with your run
//    (smoothly, and never so far that "up" on the stick stops meaning downfield); no QB arms or QB ball in your view.
//    Dragging on the screen still runs you (in first person a drag used to turn the QB's head instead).
//  - While a pass is in the air, a circle on the field shows where it's coming down: gold when it's coming to you, white otherwise.
//    The camera slides toward where it comes down so the circle stays on screen; if it ever can't, a gold arrow on the edge points to it.
(()=>{
const RBC=[0,1,3,4,5];
(()=>{const _c=camb;camb=function(){if(!(window.rbOn&&rbOn()&&!(g&&g.watch)))return _c.apply(this,arguments);CAMI=RBC[(RBC.indexOf(CAMI)+1)%RBC.length];LY=0;LP=-.04;
 const e=$('#camb');if(e)e.textContent='🎥 '+(CAMI===0?'Behind the play':CN4[CAMI])};window.camb=camb})();
(()=>{const _s=setup;setup=function(sw){const r=_s.apply(this,arguments);try{if(window.rbOn&&rbOn()){if(!RBC.includes(CAMI))CAMI=0;const e=$('#camb');if(e)e.textContent='🎥 '+(CAMI===0?'Behind the play':CN4[CAMI])}}catch(e){}return r};window.setup=setup})();
// first person for the back: head follows the run, limited so the controls stay field-relative
let lt=0;
(()=>{const _g=camGame;camGame=function(qq,qx,por){try{if(qq&&CAMI==1&&window.rbOn&&rbOn()&&g&&g.pl){const P=g.pl,rb=P.rb,now=performance.now()/1000,dt=Math.min(.1,now-(lt||now))||.016;lt=now;
  let want=0;const v=Math.hypot(rb.vx||0,rb.vy||0);if(g.ph==='live'&&v>1.5&&(rb.vy||0)>-.5)want=cl(Math.atan2(rb.vx||0,Math.max(.5,rb.vy||0))*.6,-.7,.7);
  if(P.air&&P.air.tgt===rb)want=cl(Math.atan2(P.air.lx-rb.x,Math.max(1,P.air.ly-rb.y))*.7,-.9,.9);    // a pass to you: look where it's coming down
  LY+=(want-LY)*Math.min(1,dt*3.2);LP+=((-.06)-LP)*Math.min(1,dt*3)}}catch(e){}return _g.apply(this,arguments)};window.camGame=camGame})();
// no QB arms / QB first-person ball when you are the back
(()=>{try{const _f=fpArms;fpArms=function(P){if(window.rbOn&&rbOn()){try{if(FPA)FPA.visible=false;if(FPB)FPB.visible=false}catch(e){}return}return _f.apply(this,arguments)};window.fpArms=fpArms}catch(e){}})();
(()=>{try{const _q=qbBallG;qbBallG=function(){if(window.rbOn&&rbOn()&&CAMI==1){CAMI=0;try{return _q.apply(this,arguments)}finally{CAMI=1}}return _q.apply(this,arguments)};window.qbBallG=qbBallG}catch(e){}})();
// the ball's landing spot
(()=>{try{const _d=draw;draw=function(){const r=_d.apply(this,arguments);try{if(!(window.rbOn&&rbOn())||!g||!g.pl||g.ph!=='live')return r;const P=g.pl,A=P.air;if(!A||A.lx==null)return r;
  const p=pj(A.lx,A.ly);if(!p||!isFinite(p[0]))return r;const me=A.tgt===P.rb,k=Math.min(1,A.t/A.T),rr=(typeof ringR==='function'?ringR():10)*(me?1.6:1.2)*(1-.25*k),t=performance.now()/1000;
  const on=p[0]>8&&p[0]<W-8&&p[1]>8&&p[1]<H-8;
  if(!on){if(!me)return r;const ex=cl(p[0],22,W-22),ey=cl(p[1],60,H-22),a=Math.atan2(p[1]-ey,p[0]-ex);   // off screen: a gold arrow on the edge points to it
   cx.save();cx.translate(ex,ey);cx.rotate(a);cx.fillStyle='#ffd83b';cx.strokeStyle='#000';cx.lineWidth=2;cx.beginPath();cx.moveTo(14,0);cx.lineTo(-8,-10);cx.lineTo(-8,10);cx.closePath();cx.fill();cx.stroke();cx.restore();return r}
  cx.save();cx.globalAlpha=.9;cx.strokeStyle=me?'#ffd83b':'#ffffff';cx.lineWidth=me?4:3;cx.setLineDash(me?[]:[6,5]);cx.beginPath();cx.ellipse(p[0],p[1],rr*1.3,rr*.55,0,0,7);cx.stroke();
  if(me){cx.globalAlpha=.55+.35*Math.sin(t*10);cx.beginPath();cx.ellipse(p[0],p[1],rr*.45,rr*.2,0,0,7);cx.fillStyle='#ffd83b';cx.fill()}cx.restore()}catch(e){}return r};window.draw=draw}catch(e){}})();
})();
