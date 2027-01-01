// m356 (2026-12-31) PLAYER LIVES: AN OLD TEAMMATE IS ONE MAN. proAlumIn/hsAlumIn ran at every rost() call and asked only "is he on THIS team?":
// the day an old college teammate was cut or traded a second copy of him was written over a real player of his first team, again and again
// (a 99 and a 90 were erased in one career), and in college the same happened with old high school teammates who graduated.
// Now: a team gets its old teammates ONCE; a name already in the league (or coming in through the draft) is never added; the man whose
// place he takes keeps his own body, id and history and sits on the bench of the same team; the teammate brings his own college record.
(()=>{try{
 const key=t=>(S.stage||'hs')+'|'+t.n;
 const ens=()=>{if(S.alz)return S.alz;const z=S.alz={};
  // a save from before this: everyone was placed long ago, on every team that has a roster
  if((S.wk||0)>0||(S.stage=='pro'?(S.py||1):(S.cy||1))>1)for(const k in S.ro||{})if(/^[hcp]\.\d+$/.test(k)){try{const t=gt(k);if(t)z[key(t)]=1}catch(e){}}
  return z};
 const inWorld=(n,id)=>{for(const k in S.ro){const L=S.ro[k];if(!Array.isArray(L))continue;if(S.stage=='pro'?/^c\./.test(k):/^p\./.test(k)||k==='fa')continue;if(L.some(x=>x&&(x.n===n||(id&&x.pid===id))))return true}
  return false};
 const drafted=(n,id)=>{const D=S.dr;return !!(S.stage=='pro'&&D&&D.real&&Array.isArray(D.picks)&&Array.isArray(D.P)&&D.picks.some(k=>{const q=D.P[k.pi];return q&&!q.me&&q.pid&&(q.n===n||q.pid===id)}))};
 const wrap=(fn,fld,al,ok)=>function(a,t,L){
  if(!S||!t||!L||!ok(a))return fn.apply(this,arguments);
  const all=S[fld],z=ens(),k=key(t),first=!z[k];if(!Array.isArray(all)||!all.length)return fn.apply(this,arguments);
  const before=L.slice();let r;
  try{S[fld]=first?all.filter(p=>p&&!(S.npx||[]).some(q=>q.n===p.n)&&!inWorld(p.n,p.pid)&&!drafted(p.n,p.pid)):[];r=fn.apply(this,arguments)}finally{S[fld]=all}
  if(first&&!(S.stage=='pro'&&!((S.T||[]).length>1)))z[k]=1;
  if(first)before.forEach((old,j)=>{const x=L[j];if(!old||!x||x===old||x.al!==al||x.n===old.n)return;
   if(al===2){const c=all.find(q=>q.n===x.n)||{},nx={n:x.n,pos:x.pos,num:x.num,ovr:x.ovr,pot:Math.max(x.ovr,x.pot||0),age:22,cls:0,qp:1,qn:1,ny:0,h:[],cs:{},tm:[],aw:{},al:2};
    if(x.dn!=null)nx.dn=x.dn;const e=c.pid&&S.pc&&S.pc.p&&S.pc.p[c.pid];
    if(e&&e.n===x.n){nx.pid=c.pid;if(!e.o.some(o=>o[1]==='drafted'))e.o.push([yrN(),'drafted',tAb(t),''])}else if(x.pid&&x.pid!==old.pid)nx.pid=x.pid;L[j]=nx}
   let q=25;while(L[q])q++;L[q]=old});
  return r};
 proAlumIn=wrap(proAlumIn,'calum',2,()=>S.stage=='pro');
 hsAlumIn=wrap(hsAlumIn,'alum',1,a=>a[0]=='c'||S.stage=='col');
 // his college id comes along, so his career record goes on
 const _c=calumSave;calumSave=function(){const had=S.calum;const r=_c.apply(this,arguments);try{if(!had&&S.calum){const L=S.ro['h.0'];S.calum.forEach(p=>{const x=L.find(y=>y&&y.n===p.n);if(x&&x.pid)p.pid=x.pid})}}catch(e){}return r};
}catch(e){console.log('m356',e)}})();
// RENAMES THAT FORGOT THE CAREER RECORD: these passes gave a same-name man a new name but left his record under the old one, so pcId gave
// him a fresh empty record and his freshman year (and everything before) hung on a man who no longer existed. His record goes with him now.
(()=>{try{
 const wrap=(f,who)=>function(){const M=[];const S0=who(arguments);try{const R=S0&&S0.ro;if(R)for(const k in R){const L=R[k];if(Array.isArray(L))L.forEach(x=>{if(x&&x.pid)M.push([x,x.n])})}}catch(e){}
  const r=f.apply(this,arguments);try{M.forEach(([x,o])=>{if(x.n===o||!x.pid)return;const e=S0.pc&&S0.pc.p&&S0.pc.p[x.pid];if(e&&e.n===o)e.n=x.n;const q=S0.seal&&S0.seal[x.pid];if(q&&q.n===o)q.n=x.n;plRenamed(x,o)})}catch(e){}return r};
 const cur=()=>S,arg=a=>a[0]&&a[0].ro?a[0]:S;
 if(window.nmFixDupes)nmFixDupes=window.nmFixDupes=wrap(window.nmFixDupes,arg);
 if(window.plDupFix)plDupFix=window.plDupFix=wrap(window.plDupFix,arg);
 nmMig=wrap(nmMig,arg);rosDupFix=wrap(rosDupFix,cur);nameDedupe=wrap(nameDedupe,arg);raWorld=wrap(raWorld,cur);
 const _d=rosDedup;rosDedup=function(L){const M=(Array.isArray(L)?L:[]).filter(x=>x&&x.pid).map(x=>[x,x.n]);const r=_d.apply(this,arguments);
  try{M.forEach(([x,o])=>{const e=x.n!==o&&S.pc&&S.pc.p&&S.pc.p[x.pid];if(e&&e.n===o)e.n=x.n})}catch(e){}return r};
}catch(e){console.log('m356 names',e)}})();
// A star rookie joins the pros: a made-up pro who only happens to have his name gets another one (his id, stats and history stay his).
(()=>{try{const _i=npxIns;npxIns=function(a,t,L){const was=(S&&S.stage==='pro'&&S.npx||[]).filter(p=>p.pro&&!p.ins);const r=_i.apply(this,arguments);
 try{was.forEach(p=>{if(!p.ins)return;for(const k in S.ro){if(!/^h\.\d+$|^fa$/.test(k)||!Array.isArray(S.ro[k]))continue;S.ro[k].forEach((x,i)=>{if(x&&x.n===p.n&&x.npx==null&&!(k==='h.0'&&i===0)&&x.n!==S.name)nmSwap(x,[p.n],'npx')})}})}catch(e){}
 return r}}catch(e){console.log('m356 npx',e)}})();
// A MADE-UP PLAYER NEVER GETS A REAL PLAYER'S NAME (new careers). The name maker could hand a high school kid the exact name of a pro star; when
// the kid graduated the star was taken for the retired man and removed from the pros. Existing careers keep the names they have.
(()=>{try{let B=null,at=-1;const names=()=>{if(B&&at===NRES.size)return B;at=NRES.size;B=new Set(NRES);const add=(L,i)=>{try{L.forEach(q=>q&&q[i]&&B.add(q[i]))}catch(e){}};
  add(QBP,0);add(QBB,0);add(PKS,2);try{add(QBX,0)}catch(e){}try{Object.keys(DUPM).forEach(n=>B.add(n))}catch(e){}B.add('Femmifer'+' Allen');B.add('Jaquan'+' Barker');B.add('Christopher McCunn'+'gingham');try{Object.keys(laStars()).forEach(n=>B.add(n))}catch(e){}return B};
 const _n=nmOK;nmOK=function(f,l,s){let n=_n.apply(this,arguments);try{if(s!==' '||(S&&S.rbf1&&!S.rn2))return n;const N=names();if(!N.has(n))return n;let j=NL.indexOf(l),k=0;do{j=(j+1)%NL.length;n=_n(f,NL[j],s)}while(N.has(n)&&k++<NL.length)}catch(e){}return n}}catch(e){console.log('m356 nmOK',e)}})();
