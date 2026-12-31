// AN OLD TEAMMATE IS ONE MAN (player lives, 2026-12-31): old high school / college teammates join a team once, nobody is erased for them,
// and cutting or trading one never makes a second copy of him.
const H=require('/home/claude/real/h.js');(async()=>{const {b,pg,errs}=await H.open({});
const o=await pg.evaluate(()=>{const F=[],R={};window.confirm=()=>true;window.alert=()=>{};SLOT=1;newC();start();
 const all=()=>{const m={};for(const k in S.ro)if(/^h\.|^fa$/.test(k))(S.ro[k]||[]).forEach((x,i)=>{if(x&&x.n)(m[x.n]=m[x.n]||[]).push([k,i,x.pid,x.ovr])});return m};
 const touch=()=>{for(let i=0;i<S.T.length;i++)rost('h.'+i)};
 const phase=(lab,fld,al)=>{const base=[];touch();const list=(S[fld]||[]).filter(p=>p.pos&&(fld==='calum'||p.cm));let M=all();const there=list.filter(p=>M[p.n]);R[lab+' listed']=list.length;R[lab+' placed']=there.length;
  if(!there.length)F.push(lab+': no old teammate in the league');there.forEach(p=>{if(M[p.n].length>1)F.push(lab+' '+p.n+' is there '+M[p.n].length+' times at the start')});
  const names0=Object.keys(M);let moved=0;
  there.slice(0,6).forEach((p,q)=>{const [k,i]=M[p.n][0];const L=S.ro[k],x=L[i];if(x.al!==al)return;const to='h.'+((+k.slice(2)+3)%S.T.length||1);let z=25;while(S.ro[to][z])z++;S.ro[to][z]=x;L[i]={n:'Filler Man'+al+q,pos:x.pos,num:1,ovr:50,cls:1,age:23,h:[],cs:{},tm:[],aw:{},qp:1,ny:0,pot:50};moved++});
  for(let n=0;n<3;n++){touch();save()}
  const s2=mig(JSON.parse(JSON.stringify(S)));S=s2;touch();M=all();R[lab+' moved']=moved;
  there.forEach(p=>{const n=(M[p.n]||[]).length;if(n!==1)F.push(lab+' '+p.n+' is there '+n+' times after changing teams')});
  const gone=names0.filter(n=>!M[n]);if(gone.length)F.push(lab+': erased '+gone.length+' '+gone.slice(0,4))};
 // nobody loses his place in the world when they join: compare with the same rosters before they come
 const erased=(lab,go)=>{const h0=hsAlumIn,p0=proAlumIn;let was=null;const lost=[];const watch=f=>function(a,t,L){const B=L?L.filter(Boolean).slice():[];const r=f.apply(this,arguments);if(L)B.forEach(x=>{if(!L.includes(x))lost.push(x.n+' '+x.ovr)});return r};
  hsAlumIn=watch(h0);proAlumIn=watch(p0);try{go()}finally{hsAlumIn=h0;proAlumIn=p0}if(lost.length)F.push(lab+': '+lost.length+' men written over '+lost.slice(0,4))};
 S.yr=4;erased('college',()=>{jumpCol();const C=colPick();enroll(C[0].n);if(!(S.alum||[]).some(p=>p.cm)){S.alum=S.alum||[];['WR','RB','CB','LT'].forEach((pos,i)=>S.alum.push({n:'Oldhs Mate'+'ABCD'[i],pos,num:80+i,ovr:75,cm:S.T[2+i].n,yr:4}));delete S.alz}touch()});phase('college','alum',1);
 erased('pro',()=>{S.cy=4;S.cdone=1;declare();draftStart();if(S.stage!='pro')proStart(5,10);touch();hub()});if(S.stage!=='pro')F.push('stage '+S.stage);phase('pro','calum',2);
 R.ids=(S.calum||[]).filter(p=>p.pid).length;(S.calum||[]).forEach(p=>{const m=all()[p.n];if(m&&p.pid&&m[0][2]!==p.pid&&S.pc.p[p.pid]&&S.pc.p[p.pid].n===p.n)F.push(p.n+' lost his college record '+m[0][2]+' vs '+p.pid)});
 return {ok:!F.length,F:F.slice(0,12),R}});
o.E=errs.filter(e=>!/ERR_|Failed to load/.test(e)).slice(0,3);if(o.E.length)o.ok=false;console.log(JSON.stringify(o));await b.close();process.exit(o.ok?0:1)})();
