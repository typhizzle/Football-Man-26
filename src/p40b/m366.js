// m366 (2027-01-02) CAREER REPAIR, in the game since V 0.0.6.0000: bringing lost players back is Tyler's standing rule ("Isn't number 2 PLM?"). His rule: "Don't rebuild nothing, don't lose nothing, just recover what I had".
// Finds only the damage shown to him and returns a list of what it did; running it again finds nothing.
// 1. Careers that ran the old "retired again" sweep (S.rbf1) without S.rn2: a generated kid sharing a star's name kept the star out of the league. S.rn2=1 turns on the fixed rule.
// 2. Stars sent into retirement by that namesake (in S.svRet, still of playing age, and a kid of the same name exists): back on their team through svFix, which never pushes a star out.
// 3. The veteran QB you learned behind (S.vetP) who vanished the same way: his own saved record goes back on your bench.
// 4. Two different long-time pros with one name: the later-listed one gets a new last name. OFF (window.CRFN): a rename needs Tyler's OK for that player.
window.crFix=function(dry){const out=[];try{if(!S||!S.ro||S.crf1)return out;
 const kids=new Set([].concat((S.alum||[]).filter(a=>a&&a.cm).map(a=>a.n),(S.retd||[]).filter(a=>a&&a.restored).map(a=>a.n)));
 const star={};PKS.forEach(q=>{if(q[0]>=0)star[q[2]]=[q[6]||POSL[q[1]],q[4]]});QBB.forEach(b=>{if(b[3]>=0)star[b[0]]=['QB',b[2]]});QBP.forEach(q=>star[q[0]]=['QB',q[2]]);
 const have=new Set();for(const k in S.ro)if(Array.isArray(S.ro[k]))S.ro[k].forEach(x=>x&&have.add(x.n));
 const dy=S.stage==='pro'?Math.max(0,(typeof yrN=='function'?yrN():2026)-2026):0;
 if(S.rbf1&&!S.rn2){if(!dry)S.rn2=1;
  if(S.stage!=='pro')[...kids].filter(n=>star[n]).forEach(n=>out.push({k:'soon',n}))}
 if(S.stage==='pro'&&S.pro){
  const back=(S.svRet||[]).filter(n=>star[n]&&kids.has(n)&&!have.has(n)&&n!==S.name&&star[n][1]+dy<=(star[n][0]==='QB'||star[n][0]==='K'?38:33));
  const V=S.vetP,vb=V&&V.n&&star[V.n]&&kids.has(V.n)&&!have.has(V.n)&&V.age+dy<=38&&!(S.txn||[]).some(t=>t&&t.n===V.n&&t.k!=='left the league'&&t.k!=='retired')?V:null;
  if(!dry){if(back.length)S.svRet=S.svRet.filter(n=>!back.includes(n));
   if(vb){const L=S.ro['h.0'];if(L){const x=JSON.parse(JSON.stringify(vb));const used=new Set(L.filter(Boolean).map(y=>+y.num));if(used.has(+x.num)){for(let i=1;i<20;i++)if(!used.has(i)){x.num=i;break}}L.push(x);have.add(x.n)}}
   if(back.length||vb){try{svFix()}catch(e){}
    // he comes back to the job he had: a clearly worse starter slides to the spot svFix gave him (nobody leaves, your own team is never touched)
    back.forEach(n=>{for(const k in S.ro){const L=S.ro[k];if(!Array.isArray(L)||k==='h.0'||!L[0]||L[0].pos!=='QB')continue;const i=L.findIndex(x=>x&&x.n===n);if(i>0&&L[i].pos==='QB'&&L[i].ovr>L[0].ovr+3){const t=L[0];L[0]=L[i];L[i]=t}}})}}
  // opening the career already put him back with made-up seasons: give him his own saved ones
  if(V&&V.n&&star[V.n]&&!vb&&(V.h||[]).length&&!(S.txn||[]).some(t=>t&&t.n===V.n&&t.k==='traded'))for(const k in S.ro){if(!Array.isArray(S.ro[k]))continue;const x=S.ro[k].find(y=>y&&y.n===V.n&&y.sv===1);if(x&&JSON.stringify(x.h)!==JSON.stringify(V.h)&&(x.h||[]).length<=V.h.length){if(!dry){for(const f of ['h','cs','tm','aw','ny','pot'])if(V[f]!==undefined)x[f]=JSON.parse(JSON.stringify(V[f]))}out.push({k:'record',n:V.n,at:gt(k).n})}}
  back.forEach(n=>{let at='';for(const k in S.ro)if(Array.isArray(S.ro[k])){const i=S.ro[k].findIndex(x=>x&&x.n===n);if(i>=0)at=gt(k).n+' #'+i}out.push({k:'back',n,at})});if(vb)out.push({k:'bench',n:vb.n,at:S.T[0].n});
  const by={};if(window.CRFN)for(const k in S.ro)if(Array.isArray(S.ro[k])&&k[0]==='h')S.ro[k].forEach((x,i)=>{if(x&&x.n&&x.pid&&(x.h||[]).length>=3&&!star[x.n])(by[x.n]=by[x.n]||[]).push([k,i,x])});
  for(const n in by){const L=by[n].filter((q,i,a)=>a.findIndex(z=>z[2].pid===q[2].pid)===i);if(L.length<2)continue;L.slice(1).forEach(([k,i,x])=>{const all=new Set();for(const z in S.ro)if(Array.isArray(S.ro[z]))S.ro[z].forEach(y=>y&&all.add(y.n));const f=n.split(' ')[0],j0=NL.indexOf(n.split(' ').slice(1).join(' '));let nw=n,j=Math.max(0,j0);for(let t=0;t<NL.length;t++){j=(j+1)%NL.length;nw=f+' '+NL[j];if(!all.has(nw)&&!star[nw])break}
   if(!dry){x.n=nw;if(S.seal&&S.seal[x.pid])S.seal[x.pid].n=nw}out.push({k:'name',n,to:nw,at:gt(k).n,pid:x.pid})})}}
 if(!dry)S.crf1=1}catch(e){console.warn('crFix',e);out.push({k:'err',n:String(e)})}return out};

// runs once per career, after the career has opened normally; says who came back
(()=>{try{const _h=hub;let on=0;hub=function(){const r=_h.apply(this,arguments);if(on||!S||!S.ro||S.crf1||!S.T)return r;on=1;try{const keep=JSON.stringify([S.name,S.num,S.q,S.cs,S.hist,S.cash]),L=crFix();
  if(JSON.stringify([S.name,S.num,S.q,S.cs,S.hist,S.cash])!==keep)console.warn('m366 own player changed');
  const b=L.filter(x=>x.k==='back'||x.k==='bench').map(x=>x.n);if(b.length){HM='🛠 Back in your league: '+b.join(', ')+'.'}save();if(b.length)_h.apply(this,arguments)}catch(e){console.warn('m366',e)}on=0;return r};window.hub=hub}catch(e){console.log('m366',e)}})();
