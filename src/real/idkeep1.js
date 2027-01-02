// EVERY MAN STAYS HIMSELF THROUGH THE OFFSEASON (PLM, 2027-01-02). Three pro seasons with saving on and 150 shared names made on purpose each year:
// nobody with a record is renamed, nobody gets another id, nobody stands in two places, everybody who leaves has a record, and good young players
// do not "retire" in bulk. Old bugs: lgDedup renamed veterans, npxIns overwrote the backup QB, qbbEns/svFix rebuilt named QBs as strangers.
const H=require('/home/claude/real/h.js');(async()=>{const {b,pg,errs}=await H.open({file:process.env.F});
await pg.evaluate(()=>{window.confirm=()=>true;window.alert=()=>{};localStorage.clear();SLOT=5;newC();tkStart()});await new Promise(r=>setTimeout(r,1500));
const r=await pg.evaluate(async()=>{const o={F:[],yrs:[]};rd.render=()=>{};const e=tkList()[0];tkGo(e.i);ovHide();hub();save();const say=t=>{if(o.F.length<12)o.F.push(t)};
 const men=()=>{const L=[];for(const k in S.ro){if(!/^h\.\d+$|^fa$/.test(k))continue;(S.ro[k]||[]).forEach((x,j)=>{if(x&&x.n)L.push({x,k,j})})}return L},stars=new Set(PKS.map(q=>q[2]).concat(QBB.map(q=>q[0]),QBP.map(q=>q[0])));
 for(let yr=0;yr<3;yr++){let g_=0;while(g_++<70){const e=pevt();if(e.t=='pro'||e.t=='pp'||e.t=='pbw')psim(e);else if(e.t=='bye')pWeek(null);else if(e.t=='ppbye')ppAdv(0);else break;try{hub()}catch(x){}}
  if(!S.psum)mkPsum();save();const M=men(),pool=M.filter(q=>q.x.n!==S.name&&!stars.has(q.x.n)&&q.j>=23&&q.x.pid),tg=M.filter(q=>q.x.n!==S.name&&!stars.has(q.x.n)&&q.j>0&&q.j<23);
  for(let i=0;i<150&&i<pool.length;i++){const a=pool[(i*7)%pool.length].x,b=tg[(i*13)%tg.length].x;if(a===b)continue;a.n=b.n;[S.seal&&S.seal[a.pid],S.pc&&S.pc.p&&S.pc.p[a.pid]].forEach(z=>{if(z)z.n=b.n})}
  const B=men().filter(q=>q.x.n!==S.name).map(q=>({pid:q.x.pid,n:q.x.n,age:q.x.age||26,ovr:q.x.ovr,h:(q.x.h||[]).length,at:q.k+'#'+q.j}));
  offStart();let gg=0;while(S.ofs&&gg++<20)offNext();if(S.ofs)pNext();try{hub()}catch(x){}save();
  const id={},nm={};men().forEach(q=>{(id[q.x.pid]=id[q.x.pid]||[]).push(q);(nm[q.x.n]=nm[q.x.n]||[]).push(q)});for(const i in id)if(id[i].length>1)say(yrN()+' twice: '+id[i].map(q=>q.x.n+' '+q.k+'#'+q.j).join(' & '));
  let left=0,young=0;B.forEach(p=>{const at=id[p.pid];if(at){if(at[0].x.n!==p.n)say(yrN()+' renamed '+p.n+' -> '+at[0].x.n+' '+p.at);if((at[0].x.h||[]).length<p.h)say(yrN()+' lost seasons '+p.n);return}
   left++;if(stars.has(p.n)&&(nm[p.n]||[]).some(q=>stars.has(q.x.n)))say(yrN()+' new id for '+p.n+' '+p.pid+' -> '+nm[p.n].map(q=>q.x.pid)+' '+p.at);const z=S.seal&&S.seal[p.pid];if(!z||z.n!==p.n||(z.hL||[]).length<p.h-1)say(yrN()+' no record of '+p.n);if(p.age<29&&p.ovr>=78)young++});
  if(young>8)say(yrN()+' '+young+' good young players out of football');o.yrs.push([yrN(),B.length,left,young])}return o});
const E=errs.filter(e=>!/ERR_FAILED/.test(e));E.slice(0,3).forEach(e=>r.F.push('page error '+e));console.log(JSON.stringify(r));console.log(r.F.length?'FAIL idkeep1':'IDKEEP OK');await b.close();process.exit(r.F.length?1:0)})();
