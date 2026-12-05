// Lookalikes renamed (Tyler 2026-11-16): made-up players with a star's exact name at another position get new random names; none left; stars untouched.
const H=require('/home/claude/real/h.js'),fs=require('fs'),path=require('path');
const dir='/home/claude/specs/cloud-all-2026-11-16';const docs={};for(const f of fs.readdirSync(dir)){const d=JSON.parse(fs.readFileSync(path.join(dir,f),'utf8'));docs[f.replace('.json','').replace(/@/g,'~')]=d.data||d}
(async()=>{const {b,pg}=await H.open({file:process.env.LA_FILE});
console.log(await pg.evaluate(async(docs)=>{window.confirm=()=>true;save=()=>{};const d={doc:k=>({get:async()=>{const id=k.split('/').pop();return {exists:id in docs,data:docs[id]}}})};
 const star={};PKS.forEach(q=>star[q[2]]=POSL[q[1]]);QBB.forEach(q=>star[q[0]]='QB');QBP.forEach(q=>star[q[0]]='QB');try{ADD26.forEach(q=>star[q[2]]=POSL[q[1]])}catch(e){}try{FA26.forEach(q=>star[q[0]]=q[1])}catch(e){}try{Object.entries(PKC).forEach(([n,v])=>{if(!star[n])star[n]=v[0]})}catch(e){}
 const grp=p=>laGrp(p);const out=[];
 for(let i=0;i<=8;i++){let s=null;try{s=await cdGet2(d,'x/slot'+i)}catch(e){}if(!s||!s.T)continue;try{s.ro=await cdGet2(d,'x/ro'+i)}catch(e){}if(!s.ro)continue;S=mig(s);
  for(const k in S.ro){const L=S.ro[k];if(!Array.isArray(L))continue;L.forEach((x,j)=>{if(!x||!x.n||x.n===S.name||!(x.n in star))return;if(grp(x.pos)!==grp(star[x.n]))out.push('STILL '+S.name+' | '+x.n+' '+x.pos)})}(S.laLog||[]).forEach(l=>out.push(S.name+': '+l.was+' ('+l.pos+') -> '+l.now));const st=laStars();let realOk=0,realN=0;for(const k in S.ro){const L=S.ro[k];if(Array.isArray(L))L.forEach(x=>{if(x&&x.n in st&&laGrp(x.pos)===laGrp(st[x.n])){realN++}})}out.push(S.name+' real stars still there: '+realN)}
 return JSON.stringify({still:out.filter(x=>/^STILL/.test(x)).length,renamed:out.filter(x=>/ -> /.test(x)).length,lines:out})},docs));await b.close()})();
