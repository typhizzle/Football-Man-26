// ===== 🎮 PLACEMENT & ACCURACY PASSING (controller) =====
// Tyler's spec (2026-11-15/16): receiver icons; hold the receiver's button and a meter fills (tap = lob, medium = touch, full =
// bullet); a blue accuracy window in the meter, its size from your QB's accuracy, smaller on the run or under pressure; the left
// stick places the ball (lead him, back shoulder, toward the sideline), how far from your awareness; "L1 does high throw, LT low".
// Touch, swipe and slingshot throwing are unchanged; this is only the controller.
//  - LOB: floats (35% longer in the air), always as accurate as your QB is. TOUCH: normal speed. BULLET: 20% faster.
//  - Release inside the blue window: your QB throws it as if 10 points more accurate. Outside: up to 26 points less.
//  - LB / L1 held = high (over a defender underneath), LT / L2 held = low (under a defender over the top).
//  - Your throw power still sets the range; nothing here throws farther than your QB can.
window.PAFULL=1.0;window.PA={i:-1};
window.paZones=function(){return [['lob',0,.33],['touch',.33,.7],['bullet',.7,1]]};
// the blue part of a zone: its last stretch; bigger with accuracy, smaller on the run / under pressure
window.paWin=function(kind){try{const Q=S.q||{},P=g.pl,q=P&&P.qb;let f=typeof ptWin=='function'&&kind?ptWin(kind):cl(.3+((Q.acc||60)-60)/100,.18,.7);
 const mov=Math.hypot((inp&&inp.x)||0,(inp&&inp.y)||0)>.2,pr=P&&P.dl&&q&&P.dl.some(d=>d.beat&&Math.hypot(d.x-q.x,d.y-q.y)<3.5);if(mov)f*=.78;if(pr)f*=.7;return f}catch(e){return .35}};
window.paRead=function(m0){const over=m0>1.02;let m=Math.min(1,m0);if(over){const Z=paZones();return {kind:'bullet',z:Z[2],w0:1,inWin:false,over:1,miss:1}}const Z=paZones(),z=Z.find(x=>m<x[2])||Z[2],f=paWin(z[0]),w0=z[2]-(z[2]-z[1])*f;return {kind:z[0],z,w0,inWin:m>=w0,miss:m>=w0?0:(w0-m)/Math.max(.01,w0-z[1])}};
window.paFill=function(){return PA.i<0?0:(performance.now()-PA.t0)/1000/PAFULL};
// one frame, from ctlStep while you have the ball behind the line
window.ctlPA=function(down,edge,lx,ly){try{const P=g.pl;
 if(PA.i<0){for(let i=0;i<5;i++)if(edge(CTL_RB[i])&&ctlRecv()[i]){PA={i,t0:performance.now()};break}return}
 if(!P||P.air||P.car!==P.qb||g.ph!=='live'){PA={i:-1};return}
 PA.hi=PA.hi||!!down[4];PA.lo=!PA.hi&&(PA.lo||!!down[6]);PA.sx=lx||0;PA.sy=ly||0;PA.m=paFill();
 if(!down[CTL_RB[PA.i]]||PA.m>=1.4)paRelease()}catch(e){PA={i:-1}}};
// Tyler 2026-12-28 ("Just fix it"): the marker and the throw use the SAME spot, worked out with the real hang time of that pass (a lob floats
// longer, so he is led farther; a bullet less). Before, the marker and the ball disagreed and lobs came up short of a running man.
window.PAK={lob:1.4,touch:1,bullet:.72};
// Tyler 2026-12-28: "even if you did it poorly, you would still get the same type of throw. That didn't really represent different types of
// throws at all." The arc height was capped the same for every pass. Now a lob is a high rainbow, a touch pass a normal arc, a bullet a flat line;
// a badly timed ball wobbles (ballFx), and held too long it sails.
window.PAH={lob:1.75,touch:.9,bullet:.28};
window.ballFx=function(b,a){try{if(!a||!a.pmiss)return;const k=.25+.45*Math.min(1,a.pmiss),t=performance.now()/1000;b.rotation.x+=Math.sin(t*19)*k;b.rotation.y+=Math.cos(t*19)*k}catch(e){}};
window.paAim=function(w,s,kind){const P=g.pl,q=P.qb,Q=S.q||{},f=(PAK[kind]||1)*(s.hi?1.1:s.lo?.92:1),v=(16+(Q.pow||60)*.1)/f;let T=Math.hypot(w.x-q.x,w.y-q.y)/v;for(let k=0;k<4;k++)T=Math.hypot(w.x+(w.vx||0)*T-q.x,w.y+(w.vy||0)*T-q.y)/v;
 const aw=Q.awr||60;let lx=w.x+(w.vx||0)*T+(s.sx||0)*(1.2+aw/50),ly=w.y+(w.vy||0)*T-(s.sy||0)*(1.5+aw/40);const Rg=thrR(),d=Math.hypot(lx-q.x,ly-q.y);if(d>Rg){lx=q.x+(lx-q.x)*Rg/d;ly=q.y+(ly-q.y)*Rg/d}
 return {lx:cl(lx,1.4,51.9),ly,d:Math.min(d,Rg),Rg}};
window.paRelease=function(){const s={...PA};PA={i:-1};try{const P=g.pl,q=P.qb,w=ctlRecv()[s.i];if(!w||g.ph!=='live'||P.air||P.car!==q)return;const Q=S.q,rd=paRead(s.m||0);
 const am=paAim(w,s,rd.kind),lx=am.lx,ly=am.ly,d=am.d,Rg=am.Rg;
 const a0=Q.acc;Q.acc=cl(a0+(rd.inWin?10:-(8+18*Math.min(1,rd.miss)))-(rd.over?30:0),5,99);
 g.swp={p:Math.round(Math.min(1,d/Rg)*100),t:performance.now()};
 try{doThrow(w,cl(lx,1.4,51.9),ly)}finally{Q.acc=a0}
 // Tyler 2026-11-17: "the meter seems to have no effect on the throw whatsoever". Measured: a release in the black landed 0.2 yds off,
 // the same as a perfect one. Now the meter decides placement: in the color = on the spot; in the black = 2-5 yds off (short, long,
 // behind or wide; 3.5-7.5 yds, worse the deeper in the black, a little less for a better passer of that type: far enough that a receiver
 // can't just run under it); held too long = sails high and long.
 try{const A_=P.air;if(A_){const pr_=(()=>{try{const k={lob:'lob',touch:'tch',bullet:'blt'}[rd.kind];return ((ptGet()[k]||60)-40)/60}catch(e){return .4}})();
  if(rd.over){const a=Math.atan2(A_.lx-q.x,A_.ly-q.y);const o_=9+Math.random()*4;A_.ly+=Math.cos(a)*o_;A_.lx+=Math.sin(a)*o_+(Math.random()-.5)*2;A_.T*=1.12;A_.pmiss=1}
  // graded: a hair early is a slightly bad ball, way early is a terrible one (it used to jump straight to 3.5+ yds off)
  else if(!rd.inWin){const ms=Math.min(1,rd.miss),e=(1+7*ms)*(1-.25*cl(pr_,0,1));let ang=Math.random()*Math.PI*2,ee=e;if(rd.kind==='lob'){ang=Math.atan2(q.x-A_.lx,q.y-A_.ly)+(Math.random()-.5)*1.2;ee=e*1.5}A_.lx+=Math.sin(ang)*ee;A_.ly+=Math.cos(ang)*ee;A_.pmiss=.15+.85*ms}   /* a mistimed lob is underthrown: it floats short, where the defender is */
  A_.lx=cl(A_.lx,-1,54.3)}}catch(e){}
 const A=P.air;if(A){A.hz=PAH[rd.kind]*(s.hi?1.25:s.lo?.8:1)*(rd.over?2.2:1);A.T*=PAK[rd.kind]*(s.hi?1.1:s.lo?.92:1);A.T=Math.max(.25,A.T);A.kind=rd.kind;A.hl=s.hi?'high':s.lo?'low':'';
  g.paLast={kind:rd.kind,inWin:rd.inWin,hl:A.hl,m:+(s.m||0).toFixed(2)};
  try{slRel(innerWidth/2,innerHeight-90,(rd.kind==='lob'?'Lob':rd.kind==='touch'?'Touch':'Bullet')+(A.hl?' · '+A.hl:'')+(rd.over?' · ✗ held too long, it sails':rd.inWin?' · ✓ on target':rd.miss<.35?' · a little early':' · ✗ too early'),!rd.over&&rd.inWin)}catch(e){}}}catch(e){}};
// high / low: the defender the throw goes over (high) or under (low) gets less reach; a bullet gives them less time; high/low are a bit harder to catch
(()=>{try{const _l=land;land=function(){const P=g.pl,a=P&&P.air;const und=[];try{if(a&&a.kind){const w=a.tgt,ds=P.db.concat(P.lb).map(d=>({d,e:Math.hypot(d.x-a.lx,d.y-a.ly)})).sort((x,y)=>x.e-y.e),D=ds[0]&&ds[0].d;
  const push=(d,k)=>{const dx=d.x-a.lx,dy=d.y-a.ly,l=Math.hypot(dx,dy)||1;und.push([d,d.x,d.y]);d.x+=dx/l*k;d.y+=dy/l*k};
  if(D){if(a.hl==='high'&&D.y<a.ly-.3)push(D,.9);else if(a.hl==='low'&&D.y>a.ly+.3)push(D,.9);else if(a.kind==='bullet')push(D,.4);
   if(a.kind==='lob'&&a.pmiss>.4){const dx=a.lx-D.x,dy=a.ly-D.y,l=Math.hypot(dx,dy)||1,k=Math.min(l,1.6*a.pmiss);und.push([D,D.x,D.y]);D.x+=dx/l*k;D.y+=dy/l*k}/* a floater gives the defender time to get there */}
  if(w&&(a.hl||a.pmiss||(a.kind==='bullet'&&Math.hypot(a.lx-a.x0,a.ly-a.y0)<10))){und.push([w,null,null,w.hands]);w.hands=Math.max(20,(w.hands||70)-(a.pmiss?(a.kind==='lob'?12+48*a.pmiss:8+24*a.pmiss):5))}   /* a ball released in the black is a bad ball: much harder to catch */}}catch(e){}
 try{return _l.apply(this,arguments)}finally{und.forEach(([o,x,y,h])=>{if(h!=null){o.hands=h;return}if(g.pl&&g.pl.car===o)return;o.x=x;o.y=y})}}}catch(e){}})();
// the meter: a curved arc right by the receiver (Madden style), so you never look away from him.
// Tyler 2026-11-16: "touch pass blue, lob pass green, bullet pass ... a good purple"; "a little curved bar meter ... by the player".
// LOB green · TOUCH blue · BULLET bright purple; the precision window in each is the bright white band; the fill glows as it charges.
window.PAC={lob:'#3ddc6e',touch:'#3d9bff',bullet:'#b84dff'};
window.paIconY=5.9;   // button icons float above the receiver (not over his face or his defender)
(()=>{try{const _d=draw;draw=function(){const r=_d.apply(this,arguments);try{if(PA.i>=0&&g&&g.ph==='live'&&g.pl&&!g.pl.air){const P=g.pl,q=P.qb,w=ctlRecv()[PA.i];if(!w)return r;
  const m=Math.min(1,paFill()),f=paWin(),s=pj(w.x,w.y,paIconY);if(!s||!isFinite(s[0]))return r;/* he is out of view: the meter stays at the edge of the screen on his side */s[0]=cl(s[0],64,W-64);s[1]=cl(s[1],96,H-120);
  cx.save();{const d_=cv.width/W||1;cx.setTransform(d_,0,0,d_,0,0)};const R=40,a0=Math.PI*1.08,a1=Math.PI*1.92,A=t=>a0+(a1-a0)*t;
  cx.lineCap='butt';cx.lineWidth=10;cx.strokeStyle='#000b';cx.beginPath();cx.arc(s[0],s[1],R,A(0)-.04,A(1)+.04);cx.stroke();
  paZones().forEach(([k,a,b])=>{const wf=paWin(k),wa=b-(b-a)*wf;cx.lineWidth=7;cx.strokeStyle='#000';cx.beginPath();cx.arc(s[0],s[1],R,A(a)+.01,A(wa));cx.stroke();cx.strokeStyle=PAC[k]+'66';cx.beginPath();cx.arc(s[0],s[1],R,A(wa),A(b)-.01);cx.stroke();
   if(m>a){cx.strokeStyle=PAC[k];cx.shadowColor=PAC[k];cx.shadowBlur=8;cx.beginPath();cx.arc(s[0],s[1],R,A(a)+.01,A(Math.min(m,b))-.01);cx.stroke();cx.shadowBlur=0}
   {cx.lineWidth=3;cx.strokeStyle='#ffffff';cx.beginPath();cx.arc(s[0],s[1],R+6,A(wa),A(b)-.01);cx.stroke()}});
  if(paFill()>1.02){cx.lineWidth=7;cx.strokeStyle='#ff3b3b';cx.shadowColor='#ff3b3b';cx.shadowBlur=10;cx.beginPath();cx.arc(s[0],s[1],R,A(1)+.03,A(1)+.03+Math.min(.5,(paFill()-1)*1.2));cx.stroke();cx.shadowBlur=0}const ang=A(m);cx.fillStyle='#fff';cx.beginPath();cx.arc(s[0]+Math.cos(ang)*R,s[1]+Math.sin(ang)*R,4.5,0,7);cx.fill();
  const rd=paRead(Math.min(paFill(),1.3));{const msg=paFill()>1.02?'TOO LONG':rd.inWin?'RELEASE!':'WAIT…',mc=paFill()>1.02?'#ff3b3b':rd.inWin?'#3dff7a':'#ffffff';cx.font='900 18px sans-serif';cx.textAlign='center';cx.lineWidth=4;cx.strokeStyle='#000';cx.strokeText(msg,s[0],s[1]-R-26);cx.fillStyle=mc;cx.fillText(msg,s[0],s[1]-R-26)}cx.font='bold 12px sans-serif';cx.textAlign='center';cx.fillStyle=PAC[rd.kind];cx.fillText(rd.kind.toUpperCase()+(PA.hi?' · HIGH':PA.lo?' · LOW':''),s[0],s[1]-R-10);
  // the spot the ball is going
  const am=paAim(w,PA,rd.kind),lx=am.lx,ly=am.ly;const sp=pj(lx,ly,0);
  if(sp&&isFinite(sp[0])){cx.strokeStyle=PAC[rd.kind];cx.lineWidth=3;cx.beginPath();cx.arc(sp[0],sp[1],11,0,7);cx.stroke();cx.beginPath();cx.moveTo(sp[0]-16,sp[1]);cx.lineTo(sp[0]+16,sp[1]);cx.moveTo(sp[0],sp[1]-16);cx.lineTo(sp[0],sp[1]+16);cx.stroke()}
  cx.restore()}}catch(e){}return r}}catch(e){}})();
// the button guide
(()=>{try{const _g=window.ctlLegend;window.ctlLegend=function(){_g.apply(this,arguments);try{const lg=document.getElementById('ctlleg'),P=g&&g.pl;if(lg&&g&&g.ph==='live'&&P&&P.car===P.qb&&!P.air&&!ctlRoot()){const G=k=>ctlGlyph(k),hi=CTL.kind==='ps'?'L1':'LB',lo=CTL.kind==='ps'?'L2':'LT';
  const t=`Hold ${G(0)} ${G(1)} ${G(2)} ${G(3)} ${G(4)}: tap lob · hold bullet · let go in the color, not the black · L-stick place · ${hi} high · ${lo} low`;if(lg.textContent!==t)lg.textContent=t}}catch(e){}}}catch(e){}})();
