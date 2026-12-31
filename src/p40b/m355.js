// m355 (2026-12-31): A THUMB PUT DOWN BEFORE THE SNAP IS A THUMB ON THE STICK. The stick was only made by a touch that landed after the snap:
// plant your thumb during the snap count (or keep it down from the last play) and the whole play had a dead stick, the back stood still and
// SPRINT did nothing. Now every finger held in the stick corner is remembered, and the moment the ball is live it is the stick.
(()=>{try{let H_=null;const on=(k,f)=>cv.addEventListener(k,f,true);
 on('pointerdown',e=>{try{if(!H_&&e.clientX<W*.38&&e.clientY>H*.6)H_={id:e.pointerId,ox:e.clientX,oy:e.clientY,x:e.clientX,y:e.clientY}}catch(_){}});
 on('pointermove',e=>{if(H_&&e.pointerId===H_.id){H_.x=e.clientX;H_.y=e.clientY}});
 ['pointerup','pointercancel'].forEach(k=>addEventListener(k,e=>{if(H_&&e.pointerId===H_.id)H_=null},true));
 on('lostpointercapture',e=>{if(H_&&e.pointerId===H_.id)H_=null});
 addEventListener('blur',()=>{H_=null});document.addEventListener('visibilitychange',()=>{if(document.hidden)H_=null});
 const take=()=>{try{if(!H_||joy||!g||g.ph!=='live'||g.watch||g.paused)return;if((aim&&aim.id===H_.id)||(lk&&lk.id===H_.id)||(swp&&swp.id===H_.id))return;
  const dx=(H_.x-H_.ox)/45,dy=-(H_.y-H_.oy)/45,l=Math.hypot(dx,dy)||1,m=Math.min(1,l);joy={id:H_.id,ox:H_.ox,oy:H_.oy,x:dx/l*m,y:dy/l*m}}catch(_){}};
 const _d=draw;draw=function(){take();return _d.apply(this,arguments)};window.draw=draw}catch(e){console.log('m355',e)}})();
