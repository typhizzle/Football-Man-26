// m358 (2027-01-01) Tyler: "Femmifer Allen is now Fin Willie" / "Fim*". The Chicago quarterback is Fim Willie. He is the same man: in a career that
// already knows him under the old name, the name is changed everywhere it is written (rosters, records, awards, contracts, trades, old seasons),
// once, before anything else reads the save. His id, number, ratings, stats and history are not touched.
(()=>{try{const OLD='Femmifer'+' Allen',NEW='Fim Willie',OA='F.'+' Allen',NA='F. Willie';
 window.fimFix=function(s,again){if(!s||typeof s!=='object'||(s.fw1&&!again))return 0;let n=0;const seen=new Set();
  const str=v=>{if(v.indexOf(OLD)<0)return v;n++;return v.split(OLD).join(NEW)};
  const walk=o=>{if(!o||typeof o!=='object'||seen.has(o))return;seen.add(o);
   if(Array.isArray(o)){for(let i=0;i<o.length;i++){const v=o[i];if(typeof v==='string'){const w=str(v);if(w!==v)o[i]=w}else if(v&&typeof v==='object')walk(v)}return}
   if(o.n===OLD&&o.a===OA)o.a=NA;
   for(const k of Object.keys(o)){const v=o[k];if(typeof v==='string'){const w=str(v);if(w!==v)o[k]=w}else if(v&&typeof v==='object')walk(v);
    if(k.indexOf(OLD)>=0){const k2=k.split(OLD).join(NEW);n++;if(!(k2 in o))o[k2]=o[k];delete o[k]}}};
  const me=s.name===OLD;walk(s);if(me&&s.jy&&String(s.jy.nm||'').toUpperCase()==='ALLEN')s.jy.nm='WILLIE';s.fw1=1;return n};
 const _m=mig;mig=function(s){try{fimFix(s)}catch(e){console.log('m358',e)}return _m.apply(this,arguments)};
 // a custom roster saved before the change still has the old name in it: fix it as it is loaded into a career
 const _l=rsLoad;rsLoad=function(){const r=_l.apply(this,arguments);try{if(S&&fimFix({ro:S.ro},1))save()}catch(e){}return r};window.rsLoad=rsLoad;
 const _q=rsApplyQ;rsApplyQ=function(){const r=_q.apply(this,arguments);try{if(S)fimFix({ro:S.ro},1)}catch(e){}return r};window.rsApplyQ=rsApplyQ;
 const _w=rsWorkGet;window.rsWorkGet=rsWorkGet=function(){const r=_w.apply(this,arguments);try{if(r)fimFix(r,1)}catch(e){}return r};
 // new careers never need it
 const _s=save;save=function(){try{if(S&&!S.fw1)S.fw1=1}catch(e){}return _s.apply(this,arguments)};window.save=save;
}catch(e){console.log('m358',e)}})();
