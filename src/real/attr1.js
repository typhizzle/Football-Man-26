// Every star has his own attributes and they reach the field; overalls are never changed (Tyler 2026-12-28).
const H=require('./h.js');(async()=>{const {b,pg,errs}=await H.open({file:process.env.F});
const r=await pg.evaluate(async()=>{window.confirm=()=>true;const F=[],o={},W8=ms=>new Promise(r=>setTimeout(r,ms)),A=REALAT,g_={RB:'RB',WR:'RC',TE:'RC',DT:'DL',DE:'DL',MLB:'LB',OLB:'LB',CB:'DB',S:'DB'};
 o.none=[];PKS.forEach(q=>{const t=g_[q[6]||POSL[q[1]]];if(t&&!A[t][q[2]])o.none.push(q[2])});if(o.none.length)F.push('no attributes: '+o.none);
 [...QBP.map(q=>[q[0],q[1]]),...QBB.map(q=>[q[0],q[1]])].forEach(([n,v])=>{const q=qbShape(n,v);if(!q)return F.push('QB without ratings '+n);const m=Math.round((q.acc+q.pow+q.awr+q.mob+q.sec+q.trk)/6);if(Math.abs(m-v)>1&&!(typeof QBX26!=='undefined'&&QBX26[n]))F.push(n+' overall '+v+' -> '+m)});
 PKS.filter(q=>A.RB[q[2]]).forEach(q=>{const s=rbShape(q[2],q[3]);if(rbcOvr(s)!==q[3])F.push(q[2]+' overall '+q[3]+' -> '+rbcOvr(s));if(s.spd!==A.RB[q[2]][0])F.push(q[2]+' speed')});
 SLOT=1;newC();start();await W8(200);const av=(n,i,k)=>{const q=PKS.find(q=>q[2]===n);let s=0;for(let j=0;j<40;j++){const o={sp:0};rateApply(o,{n,ovr:q[3],pos:'X'},i);s+=o[k]}return s/40};
 o.f={worthy:av('Zavier Pennies',2,'sp'),kupp:av('Hooper Bol',2,'sp'),bol:av('Hooper Bol',2,'rr'),achane:av('DaBron Eight-Chains',1,'sp'),skat:av('Cameron Skat',1,'sp'),surt:av('Matthew Curtain',18,'cov'),digg:av('Tradonte Shovel',18,'cov')};
 if(!(o.f.worthy>o.f.kupp+.8))F.push('burner not faster');if(!(o.f.achane>o.f.skat+.8))F.push('RB speed');if(!(o.f.surt>o.f.digg+15))F.push('coverage');
 // no roster overall moves
 const e=rbTkList().find(x=>x.n==='Daniel Hate'),before={};(S.pro||[]).forEach((t,i)=>rost('p.'+i).forEach(x=>{if(x)before[x.n]=x.ovr}));rbTkGo(e.i,e.k);await W8(400);o.hate=S.q;if(qo(S.q)!==e.ovr||rost('h.0')[0].ovr!==e.ovr)F.push('your overall '+qo(S.q)+' vs '+e.ovr);if(S.q.spd<94||S.q.str>80)F.push('he does not play like himself');
 let ch=0;rost('h.0').slice(1).forEach(x=>{if(x&&before[x.n]!=null&&before[x.n]!==x.ovr)ch++});if(ch)F.push(ch+' overalls moved');
 // Jah Sawyer careers already going: his build once, same overall, old ratings kept, nobody else touched
 S=null;SLOT=1;newC();start();await W8(200);const j=rbTkList().find(x=>x.n==='Jah Sawyer');rbTkGo(j.i,j.k);await W8(400);const fresh=JSON.stringify(S.q);jahFix();if(JSON.stringify(S.q)!==fresh)F.push('a new career was reshaped');
 for(const v of [82,90,98,99]){RBK.forEach(k=>S.q[k]=cl(v+(k==='str'||k==='trk'?6:k==='spd'?-8:0),30,99));const ov=qo(S.q),q0=JSON.stringify(S.q),rs=JSON.stringify(rost('h.0').slice(1));delete S.jahQ;delete S.qOld;jahFix();if(qo(S.q)!==ov)F.push('overall '+ov+' -> '+qo(S.q));if(!S.qOld||JSON.stringify(S.qOld)!==q0)F.push('old ratings not kept at '+v);if(S.q.spd<96)F.push('speed '+S.q.spd);if(JSON.stringify(rost('h.0').slice(1))!==rs)F.push('teammates changed');(o.jah=o.jah||[]).push([ov,RBK.map(k=>S.q[k]).join('/')]);S.q.str=55;const q1=JSON.stringify(S.q);jahFix();if(JSON.stringify(S.q)!==q1)F.push('it ran twice')}
 return {F,o}});
const pe=errs.filter(e=>!/ERR_|favicon|net::|Failed to load/.test(e));if(pe.length)r.F.push('errors '+pe.slice(0,2));console.log(JSON.stringify(r.o));console.log(r.F.length?'FAIL attr1 '+r.F.slice(0,14).join('; '):'PASS attr1');await b.close()})();
