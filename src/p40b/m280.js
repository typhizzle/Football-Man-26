// ===== 🏃 RUNNING BACK MODE — the draft (Tyler 2026-12-04: "this draft process should be the same as quarterback ... the only thing
//        different in this career is the playing style, little less money ... a different position") =====
// Same board, same picks, same green room, same guaranteed-round rule from your coach grades as a QB. What changes for a back:
//  • you are listed as an RB with your running back overall;
//  • your college résumé counts yards from scrimmage (rushing + receiving) and total touchdowns instead of passing touchdowns,
//    plus the same awards (each Heisman and each national title counts) and the same coach grades;
//  • a team whose starting back is weak values a back a little more (the QB-need bump stays for QBs);
//  • projections say "RB No." and count running backs.
(()=>{
const RBC=()=>{try{return typeof rbCareer==='function'&&rbCareer()}catch(e){return false}};
// résumé bonus for a back, on the same scale as the QB one (QB: min(9, awards*1.5 + Heisman 4 + passTD/40) + grade term)
window.rbDraftB=function(){const aw=(S.aw||[]).filter(a=>a.startsWith('College')),cs=(S.cst&&S.cst.col&&S.cst.col.reg)||S.cs||{},
 cg=(S.cgs||[]).length?avg(S.cgs):(S.gs&&S.gs.length?avg(S.gs):64),ysc=(cs.ry||0)+(cs.recy||0),td=(cs.rtd||0)+(cs.rectd||0),
 hz=aw.filter(a=>a.includes('Heisman Trophy')).length,nc=aw.filter(a=>a.includes('National Champions')).length;
 const prod=cl(ysc/1500,0,4)+cl(td/22,0,3);   // ~5,500 yds from scrimmage & 60 TD ≈ the QB passing-TD term at its best
 return Math.min(10,aw.length*1.2+(hz?4+(hz-1)*1.5:0)+Math.max(0,nc-1)*.8+prod)+cl((cg-64)/4,-5,7)};
// the user's line on the board
(()=>{const _d=draftStart;draftStart=function(){const was=S&&S.stage;const r=_d.apply(this,arguments);
 try{if(RBC()&&was==='col'&&S.dr&&Array.isArray(S.dr.P)){const me=S.dr.P.find(p=>p.me);if(me){me.pos='RB';me.ovr=qo(S.q);me.b=rbDraftB();if(!S.dr.pk)delete S.dr.ev;save();try{hub()}catch(e){}}}}catch(e){console.warn('rb draft',e)}
 return r};window.draftStart=draftStart})();
// rescaling your ratings for the pros keeps the running-back flag
(()=>{const _r=rescaleTo;rescaleTo=function(T){const rb=S&&S.q&&S.q.rb;const r=_r.apply(this,arguments);if(rb)S.q.rb=rb;return r};window.rescaleTo=rescaleTo})();
// team need: a weak starting back makes a team lean toward a back (small, like the QB bump; never over the best player by itself)
(()=>{const _s=dSel;dSel=function(){const s=_s.apply(this,arguments);try{const D=S.dr;if(!s||!RBC()||!D)return s;const me=D.P.findIndex(p=>p.me);if(me<0||D.P[me].tk||s.i===me)return s;
  if(D.guar&&!D.mine&&D.pk==D.guar*32-1)return s;
  const L=rost('p.'+s.ti),rb=(L||[]).filter(x=>x&&x.pos==='RB').reduce((a,x)=>Math.max(a,x.ovr||0),0);if(rb>=76)return s;
  const p=D.P[s.i],mp=D.P[me];if(dsc(mp)+3+(R()-.5)*3>dsc(p)+((p.pos==='QB'&&rost('p.'+s.ti)[0].ovr<72)?5:0))return{ti:s.ti,i:me}}catch(e){}return s};window.dSel=dSel})();
// projections: RB rank among running backs
(()=>{const _g=gpDraftProj;gpDraftProj=function(){const r=_g.apply(this,arguments);try{if(!RBC()||!r)return r;
  if(S.stage=='draft'&&S.dr&&S.dr.P){const D=S.dr,me=D.P.find(p=>p.me);if(me){r.qb=D.P.filter(p=>p.pos=='RB'&&!p.me&&dsc(p)>dsc(me)).length+1;r.rb=r.qb}return r}
  const ds=projPro()+rbDraftB(),ov=ds>=83?1:cl(Math.round(32*Math.pow((83-ds)/12,1/.55)-1),1,260);Object.assign(r,{ov,qb:Math.min(1+Math.floor((ov-1)/16),15),rd:ov<=224?Math.ceil(ov/32):8,ds});r.rb=r.qb}catch(e){}return r};window.gpDraftProj=gpDraftProj})();
// words: "QB No. 3" -> "RB No. 3" wherever the draft / prospect lines are drawn
const fixTxt=()=>{try{if(!RBC()||!ui)return;const st=S.stage;if(st!=='col'&&st!=='draft')return;ui.querySelectorAll('.card,small,b,span,p,div').forEach(el=>{if(el.children.length>3)return;for(const n of el.childNodes){if(n.nodeType===3&&/\bQB No\./.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(/\bQB No\./g,'RB No.')}})}catch(e){}};
(()=>{const _h=hub;hub=function(){const r=_h.apply(this,arguments);fixTxt();return r};window.hub=hub})();
// green room friend: a former teammate at running back must never take YOUR name (Player Lives Matter: one name, one man)
(()=>{const _p=palPick;palPick=function(){const D=S.dr,nm=D&&D.P?D.P.map(p=>p.n):null;const r=_p.apply(this,arguments);try{if(nm&&D.pal!=null){const p=D.P[D.pal];if(p&&!p.me&&p.n===S.name)p.n=nm[D.pal]}}catch(e){}return r};window.palPick=palPick})();
})();
