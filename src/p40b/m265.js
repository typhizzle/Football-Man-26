// ===== ✍️ SWIPE TRAIL (Tyler 2026-11-30: "show where my finger swipes after each throw ... just put a little line where I'm swiping";
// "make sure it's dragging exactly where my finger is dragging, and also make the line purple") =====
// Records EVERY movement of your finger straight from the screen (same coordinates as your touch, nothing smoothed or skipped),
// draws it live while you drag during a play, and keeps it after the throw with who the ball went to, until the next play starts.
// Purple line, green start, red end. Nothing is paused or slowed. Settings: "Show my swipe" On/Off.
(()=>{let cv=null,tr=null,live=null;const ens=()=>{if(cv)return cv;cv=document.createElement('canvas');cv.id='swtrail';cv.style.cssText='position:fixed;left:0;top:0;width:100vw;height:100vh;pointer-events:none;z-index:9000';document.body.appendChild(cv);return cv};
 const inPlay=()=>{try{return g&&g.ph==='live'&&g.pl&&document.getElementById('cv').style.display!=='none'}catch(e){return false}};
 const draw=()=>{const c=ens(),dpr=window.devicePixelRatio||1;if(c.width!==Math.round(innerWidth*dpr)||c.height!==Math.round(innerHeight*dpr)){c.width=Math.round(innerWidth*dpr);c.height=Math.round(innerHeight*dpr)}const x=c.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,innerWidth,innerHeight);const T=tr;   /* Tyler 2026-12-04: only after a throw (never while you drag the camera) */if(!T||T.pts.length<2)return;
  const p=T.pts;x.lineCap=x.lineJoin='round';x.strokeStyle='rgba(0,0,0,.4)';x.lineWidth=10;x.beginPath();p.forEach((q,i)=>i?x.lineTo(q.x,q.y):x.moveTo(q.x,q.y));x.stroke();x.strokeStyle='rgba(213,0,249,.65)';x.lineWidth=6;x.stroke();
  const a=p[0],b=p[p.length-1];x.fillStyle='#00e676';x.beginPath();x.arc(a.x,a.y,8,0,7);x.fill();x.strokeStyle='#000';x.lineWidth=2;x.stroke();if(!live){x.fillStyle='#ff1744';x.beginPath();x.arc(b.x,b.y,9,0,7);x.fill();x.stroke()}
  if(!live&&T.lab){x.font='800 14px system-ui,sans-serif';const tw=x.measureText(T.lab).width,lx=Math.min(innerWidth-tw-14,Math.max(6,b.x-tw/2)),ly=Math.max(18,b.y-22);x.fillStyle='rgba(0,0,0,.8)';x.fillRect(lx-6,ly-15,tw+12,21);x.fillStyle='#fff';x.fillText(T.lab,lx,ly)}};
 window.swTrailOn=()=>!!(typeof S!='undefined'&&S&&S.swTrail===1);   /* off unless you turn it on (Settings) */
 // the finger itself: every pointer movement, exact screen coordinates
 addEventListener('pointerdown',e=>{try{if(!swTrailOn()||!inPlay())return;live={id:e.pointerId,pts:[{x:e.clientX,y:e.clientY}],pl:g.pl};tr=null;draw()}catch(x){}},{capture:true,passive:true});
 addEventListener('pointermove',e=>{try{if(!live||e.pointerId!==live.id)return;const ev=e.getCoalescedEvents?e.getCoalescedEvents():[e];(ev.length?ev:[e]).forEach(k=>live.pts.push({x:k.clientX,y:k.clientY}));draw()}catch(x){}},{capture:true,passive:true});
 const fin=e=>{try{if(!live||e.pointerId!==live.id)return;live.pts.push({x:e.clientX,y:e.clientY});const L=live;live=null;
  setTimeout(()=>{try{const P=g&&g.pl,a=P&&P.air,thrown=a&&P===L.pl&&P.passed;if(!thrown){draw();return}const w=a.tgt;let lab=w?'→ '+(w.num!=null&&w.num!==''?'#'+w.num+' ':'')+(w.nm||w.n||w.pos||'receiver'):'→ thrown away';if(a.lx<0||a.lx>53.3||a.ly>110)lab+=' · out of bounds';tr={pts:L.pts,lab,pl:P};draw()}catch(x){}},0)}catch(x){}};
 addEventListener('pointerup',fin,{capture:true,passive:true});addEventListener('pointercancel',e=>{try{if(live&&e.pointerId===live.id){live=null;draw()}}catch(x){}},{capture:true,passive:true});
 setInterval(()=>{try{if(tr&&(!g||g.pl!==tr.pl||g.ph==='pre'||g.ph==='ovr'||document.getElementById('cv').style.display==='none')){tr=null;draw()}}catch(x){}},150);
 addEventListener('resize',()=>{try{draw()}catch(x){}});
 window.swTrail=()=>tr;
 const _st=settings;settings=function(){const r=_st.apply(this,arguments);try{const host=ui.firstElementChild||ui,bk=[...host.querySelectorAll('button')].find(x=>x.getAttribute('onclick')=='hub()');const d=document.createElement('div');d.className='card';d.innerHTML=`<b>Show my swipe</b><br><small>Draws your finger's path in purple while you swipe, and keeps it after the throw with who the ball went to, until the next play.</small><div class=row style="gap:8px"><button class="${S.swTrail===1?'':'g'}" onclick="S.swTrail=1;save();settings()">On</button><button class="${S.swTrail===1?'g':''}" onclick="S.swTrail=0;save();settings()">Off</button></div>`;host.insertBefore(d,bk||null)}catch(x){}return r};
})();
