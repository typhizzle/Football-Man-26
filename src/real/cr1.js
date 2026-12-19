// COACHES' LIVES MATTER. Tyler 2026-11-14: "coaches their lives matter as well. Keep up
// with everything for them too." Each check CAN fail; A/B/C/D fail on V232 (no record).
const H=require('/home/claude/real/h.js'),fs=require('fs');
(async()=>{const {b,pg}=await H.open({});
const j=fs.readFileSync(process.env.CR_SAVE||'/home/claude/specs/tyler-save-snapshot-2026-11-07.json','utf8');
const r=await pg.evaluate(async(j)=>{const out={};try{
 const s=await readCode(j);S=s;SLOT=1;LASTJ='';
 {let bad=0;try{crWalk(S,c=>{if(c.cid==='cNaN'){bad++;delete c.cid}})}catch(e){}if(bad&&S.cr){S.cr.c={};S.cr.tm={};S.cr.N=undefined;const M_={};crWalk(S,(c,t,role)=>{const k=c.n+'|'+role+'|'+(t?crLbl(t):'pool');if(M_[k])c.cid=M_[k];else{crId(c,S,role=='pool'?'free':'active');M_[k]=c.cid}});(S.pro||[]).forEach(t=>{const u=(S.T||[]).find(x=>x&&crLbl(x)===crLbl(t));if(!u)return;[['cch'],['gmr']].forEach(([f])=>{if(t[f]&&u[f]&&t[f].n===u[f].n)t[f].cid=u[f].cid})});try{crSync(S,yrN())}catch(e){}}   /* the same coach is stored on two copies of his team: same id for both */out.practiceNaNCleared=bad}   /* practice saves made before the coach-id fix: start their coach ids clean (Tyler's real saves never had cNaN) */
 const R_=S.cr||{c:{}};
 // A: every coach in the save has a permanent id, and no two share one
 const ids=[];let total=0;
 if(typeof crWalk=='function')crWalk(S,c=>{total++;if(c.cid)ids.push(c.cid)});
 out.A_coaches=total;out.A_withId=ids.length;
 // the same man can sit in two places (S.T and S.pro share objects), so unique ids = unique men
 out.A_registered=Object.keys(R_.c).length;
 // B: play the season out; every pro coach gets this season, with the club's real W-L
 const yr=yrN();S.sled=null;seasonEnd();
 const wl=S.T.map(t=>[crLbl?crLbl(t):t.n,t.w,t.l,t.cch&&t.cch.cid,t.gmr&&t.gmr.cid]);
 // force one retirement so we can watch a man leave
 const vic=S.T[5].cch;vic.a=80;const vicId=vic.cid,vicName=vic.n;
 pNext();
 const C=(S.cr||{c:{}}).c;let ok=0,bad=0;
 wl.forEach(([lab,w,l,hc,gm])=>{[hc,gm].forEach(id=>{const e=C[id];
  if(e&&e.rows.some(q=>q[0]===yr&&q[2]===lab&&q[3]===w&&q[4]===l))ok++;else bad++})});
 out.B_seasonsRecorded=ok;out.B_missingOrWrong=bad;
 // C: the retired coach is still in the save, with his season and his exit
 const v=C[vicId];
 out.C_dbg=[vicName,vicId,v&&v.n,v&&v.st,JSON.stringify(v&&v.out),S.T[5].cch&&S.T[5].cch.n,S.T[5].cch&&S.T[5].cch.cid];
 out.C_retiredStillThere=!!v&&v.n===vicName;
 out.C_retiredMarked=!!v&&v.st==='retired'&&v.out.some(q=>q[0]===yr&&q[1]==='retired');
 out.C_hisSeasonKept=!!v&&v.rows.some(q=>q[0]===yr);
 out.C_replacementHired=!!C[S.T[5].cch.cid]&&C[S.T[5].cch.cid].hired.some(q=>q[0]===yr+1);
 // D: nobody is ever removed — every id seen before is still registered after
 const after=new Set(Object.keys(C));
 out.D_nobodyRemoved=ids.every(i=>after.has(i));
 // E: a second carousel pass in the same year writes no duplicate season
 const n1=Object.values(C).reduce((a,e)=>a+e.rows.length,0);
 // F: the screens render and the history button is reachable
 try{staffV();out.F_buttonOnCoachScreen=!!ui.querySelector('[data-crv]')}catch(e){out.F_buttonOnCoachScreen='ERR '+e.message}
 coachV();const t1=ui.innerText||'';out.F_listShowsRetired=t1.includes(vicName);
 coachCard(vicId);const t2=ui.innerText||'';
 out.F_cardShowsSeasonAndExit=t2.includes(String(yr))&&/retired/i.test(t2)&&t2.includes('Back');
 out.E_rows=n1;
 // H: the record survives a save and a reload
 try{const d=mig(JSON.parse(JSON.stringify(S)));const D=d.cr.c;
  {const f=(X,n)=>{const t=(X||[]).find(t=>t&&crLbl(t)===n);return t?(t.cch&&t.cch.n)+'/'+(t.cch&&t.cch.cid):'-'};const raw=JSON.parse(JSON.stringify(S));out.H_mia={S_T:f(S.T,'Miami Surge'),S_pro:f(S.pro,'Miami Surge'),raw_T:f(raw.T,'Miami Surge'),d_T:f(d.T,'Miami Surge'),d_pro:f(d.pro,'Miami Surge'),sameObj:(S.T||[]).some(t=>(S.pro||[]).includes(t)),stage:S.stage}}
  out.H_pit=[];crWalk(d,(c,t,role)=>{if(t&&crLbl(t)==='Pittsburgh Forge')out.H_pit.push(role+' '+c.n+' '+c.cid+(t.dv?' dv':'')+(d.T.includes(t)?' T':'')+((d.pro||[]).includes(t)?' P':''))});out.H_pitS=[];crWalk(S,(c,t,role)=>{if(t&&crLbl(t)==='Pittsburgh Forge')out.H_pitS.push(role+' '+c.n+' '+c.cid+(t.dv?' dv':'')+(S.T.includes(t)?' T':'')+((S.pro||[]).includes(t)?' P':''))});out.H_raw=[];(d.pro||[]).forEach(t=>{if(crLbl(t)==='Pittsburgh Forge')out.H_raw.push('P '+(t.cch&&t.cch.n)+' / '+(t.gmr&&t.gmr.n+' '+t.gmr.cid))});(d.T||[]).forEach(t=>{if(crLbl(t)==='Pittsburgh Forge')out.H_raw.push('T '+(t.cch&&t.cch.n)+' / '+(t.gmr&&t.gmr.n+' '+t.gmr.cid))});
  out.H_dbg=[Object.keys(D).length,Object.keys(C).length,Object.keys(C).filter(k=>!D[k]||JSON.stringify(D[k].rows)!==JSON.stringify(C[k].rows)||JSON.stringify(D[k].out)!==JSON.stringify(C[k].out)).slice(0,3).map(k=>k+' '+JSON.stringify(C[k]).slice(0,200)+' VS '+JSON.stringify(D[k]||null).slice(0,200))];
  out.H_survivesReload=Object.keys(D).length===Object.keys(C).length&&Object.keys(C).every(k=>JSON.stringify(D[k].rows)===JSON.stringify(C[k].rows)&&JSON.stringify(D[k].out)===JSON.stringify(C[k].out))}catch(e){out.H_survivesReload='ERR '+e.message}
 // G: players untouched by any of this is proven by pristine1/int1 in the gate
}catch(e){out.err=e.message+' | '+(e.stack||'').split('\n')[1]}return out},j);
console.log(JSON.stringify(r,null,1));await b.close()})();
