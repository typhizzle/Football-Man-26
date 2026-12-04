// ===== 🔧 0.0.2.0001 FIXES (Tyler 2026-12-04) =====
(()=>{
// 1. 0:00 means 0:00 (Tyler: "Zero is on the clock. They're still going, they're still calling timeouts"). A watched drive stops the
//    moment the half / the game runs out, at every level: no more plays, no timeouts, and a score from a play that would have come
//    after 0:00 does not count. (Overtime keeps its own clock rules.)
const halfEnd=c=>c<1800?1800:3600;
const clkOn=()=>!g.ot||(g.otT&&typeof otPlayoff==='function'&&!otPlayoff());   /* regular-season OT has a hard 10:00 too */
(()=>{const _w=wStart;wStart=function(){try{if(W_&&g&&g.r&&clkOn()&&W_.i>0&&W_.c0!=null){const end=halfEnd(W_.c0);if(g.clk>=end-.01){
  const L=g.r.pl||[],done=L.slice(0,W_.i),scored=done.some(e=>e.td||(e.k==='fg'&&e.ok));
  if(!scored&&(g.r.pts||0)>0){g.r.pts=0;g.r.res='Time expired'}else if(!scored)g.r.res='Time expired';
  g.r.pl=done;g.r.sec=0;g.clk=end;return wFin()}}}catch(e){console.warn('wStart 0:00',e)}return _w.apply(this,arguments)};window.wStart=wStart})();
// the clock while watching never runs past the end of the half / game
(()=>{const _t=wTick;wTick=function(dt){const r=_t.apply(this,arguments);try{if(W_&&g&&clkOn()&&W_.c0!=null){const end=halfEnd(W_.c0);if(g.clk>end)g.clk=end}}catch(e){}return r};window.wTick=wTick})();
// 2. Prison: the talk button stays on the person you walked up to (two prisoners next to you no longer swap it many times a second,
//    which swallowed your tap on a phone).
(()=>{const _t=lrTick;lrTick=function(dt){const L=LR;const prev=L&&L.pz?L.near:null,prevH=prev?((document.getElementById('lra')||{}).innerHTML||''):'';const r=_t.apply(this,arguments);
 try{if(L&&L.pz&&prev&&L.near!==prev){const now=performance.now()/1000,d=Math.hypot(prev.x-L.p.x,prev.z-L.p.z);if(d<3.4&&!(prev.dead)){L.near=prev;const a=document.getElementById('lra');if(a&&a.innerHTML!==prevH)a.innerHTML=prevH}}}catch(e){}return r};window.lrTick=lrTick})();

// 3. Simmons 2038 (Tyler 2026-12-04: "I'm pretty sure we had taken [an] L against Buffalo and it put us down for ties ... I would just
//    make them L"): his three ties that season were overtime games where their score came after the OT clock ran out (the 0:00 bug
//    above). Once, only in that save: weeks 1, 16 and 17 become losses by 6; both teams' records follow. Nothing else changes.
(()=>{const _m=mig;mig=function(s){s=_m.apply(this,arguments);try{if(s&&s.name==='Simothy Simmons'&&!s.tieFix38&&s.T&&s.gr&&s.grk==='pro2038'){
  const W=[[1,18,28],[16,16,23],[17,1,26]];let n=0;W.forEach(([w,o,p])=>{const L=s.gr[w]||[];const gm=L.find(x=>x&&x[0]===0&&x[1]===o&&x[2]===p&&x[3]===p);if(!gm)return;gm[3]=p+6;n++;
   const me=s.T[0],op=s.T[o];if(me){me.t=Math.max(0,(me.t||0)-1);me.l=(me.l||0)+1}if(op){op.t=Math.max(0,(op.t||0)-1);op.w=(op.w||0)+1}
   [s.ss,s.cs].forEach(z=>{if(z){z.t=Math.max(0,(z.t||0)-1);z.l=(z.l||0)+1}});try{const B=s.cst&&s.cst.pro&&s.cst.pro.reg;if(B){B.t=Math.max(0,(B.t||0)-1);B.l=(B.l||0)+1}}catch(e){}
   try{for(const k in (s.bx||{})){if(k.indexOf('|'+w+'|')>0&&k.split('|').slice(2).map(Number).sort((a,b)=>a-b).join()==[0,o].sort((a,b)=>a-b).join()){const B=s.bx[k];if(B&&B.s){const i0=B.A&&B.A.ti===0?0:1;B.s[1-i0]=p+6}}}}catch(e){}});
  if(n)s.tieFix38=n}}catch(e){console.warn('tieFix38',e)}return s};window.mig=mig})();

// 4. Retired jerseys (Tyler 2026-12-04): only players who peaked at 91+ AND played at least 10 seasons are recommended (from now on;
//    numbers already retired stay). The retired-numbers screen wraps long names instead of running off the screen.
(()=>{try{const _c=cpuRet;cpuRet=function(x,t){const n0=(S.rjc||[]).length;const r=_c.apply(this,arguments);try{const C=S.rjc||[];for(let k=n0;k<C.length;k++){const z=C[k];if((z.pk||0)<91||(z.ny||0)<10)z.rec=0}}catch(e){}return r};window.cpuRet=cpuRet}catch(e){}})();
(()=>{try{const _v=rjV;rjV=function(){const r=_v.apply(this,arguments);try{ui.querySelectorAll('.row,label.row').forEach(el=>{el.style.flexWrap='wrap';el.style.maxWidth='100%'});ui.querySelectorAll('.row span,label.row span').forEach(sp=>{sp.style.flex='1 1 0';sp.style.minWidth='0';sp.style.overflowWrap='anywhere';sp.style.wordBreak='break-word';sp.style.whiteSpace='normal'});ui.querySelectorAll('select').forEach(x=>{x.style.maxWidth='100%'})}catch(e){}return r};window.rjV=rjV}catch(e){}})();
})();
