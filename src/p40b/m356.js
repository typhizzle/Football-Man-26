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
  try{S[fld]=first?all.filter(p=>p&&!inWorld(p.n,p.pid)&&!drafted(p.n,p.pid)):[];r=fn.apply(this,arguments)}finally{S[fld]=all}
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
