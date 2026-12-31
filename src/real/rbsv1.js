// A SIMMED RUNNING BACK GAME NEVER SAVES OR SHOWS SOMEBODY ELSE'S RATINGS (player lives, 2026-12-31). The sim borrows a quarterback's ratings for
// the team's passer; the career was saved and the hub drawn in the middle of that. After every simmed game (HS, college, pro) the career is
// reopened from the device exactly as it was left: same ratings, still an RB, same starter; the header says RB.
const H=require('./h.js');(async()=>{const {b,pg,errs}=await H.open({file:process.env.F,w:390,h:844});
const o=await pg.evaluate(async()=>{window.confirm=()=>true;window.alert=()=>{};const F=[],bad=m=>{if(F.length<8)F.push(m)};let n=0;const w=ms=>new Promise(r=>setTimeout(r,ms));
 for(const lv of ['hs','col','pro']){SLOT=6;S=null;newC();posPick('RB');start();if(lv!=='hs'){jumpCol();enroll(colPick()[0].n)}if(lv==='pro'){S.cdone=1;declare();if(S.stage!=='pro')draftStart();if(S.stage!=='pro')proStart(1)}ovHide();hub();save();
  for(let i=0;i<4;i++){const e=(S.stage||'hs')==='hs'?evt():S.stage==='col'?cevt():pevt();if(e.t==='bye'){lv==='pro'?pWeek(null):lv==='col'?cWeek(null):play();save();continue}if(S.cr&&S.cr.dt)S.cr.dt=null;
   const q0=S.q.rb;simUser();n++;const h=(ui.querySelector('h2')||{}).textContent||'';if(/\bQB \d/.test(h))bad(lv+' game '+i+' header: '+h.slice(0,60));
   const t=JSON.stringify(S.q),z=load(6);if(!z||JSON.stringify(z.q)!==t)bad(lv+' game '+i+' device copy ratings '+JSON.stringify(z&&z.q).slice(0,70)+' real '+t.slice(0,50));if(z&&z.sq!==S.sq)bad(lv+' starter rating '+z.sq+' real '+S.sq);if(S.q.rb!==q0)bad('lost rb');
   await w(30);ovHide();hub()}}
 // what the player sees after closing right after a sim
 {const S1=load(6);S=S1;hub();if(!rbCareer()||!/\bRB \d/.test((ui.querySelector('h2')||{}).textContent||''))bad('reopened: '+((ui.querySelector('h2')||{}).textContent||'').slice(0,60))}
 return{F,n}});o.errs=errs.filter(e=>!/ERR_F|Failed to load/.test(e)).slice(0,3);o.ok=!o.F.length&&!o.errs.length&&o.n>=8;console.log(JSON.stringify(o));await b.close();process.exitCode=o.ok?0:1})();
