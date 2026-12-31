// DRUG TEST BUTTONS (2026-12-31): a double tap or an old button must not run the test twice or crash; the first tap still counts.
const H=require('/home/claude/real/h.js');
(async()=>{const {b,pg,errs}=await H.open({w:390,h:844});
const r=await pg.evaluate(()=>{const o={f:[]};SLOT=1;newC();start();const c=S.cr||(S.cr={});crTestDue();const set=()=>{S.cr.dt={sk:(S.stage||'hs')+yrN(),wk:0,st:'s'}};
 set();crTestV();if(!/Take the urine test/.test(ui.innerText))o.f.push('testing room not shown');const j=crTestV&&S.cr;j.j.det=j.wn+5;j.tn=0;j.pv=0;j.susp=0;Math.random=(R=>()=>R)(.999);
 crTestGo(0);const t1=S.cr.tn;crTestGo(0);crTestGo(0);if(t1!==1)o.f.push('first tap did not test, tn '+t1);if(S.cr.tn!==t1)o.f.push('double tap tested again: '+t1+' -> '+S.cr.tn);
 for(const f of ['crTestGo','crTestV','crSubAsk']){S.cr.dt=null;try{window[f](0)}catch(e){o.f.push(f+' with no test: '+e.message)}if(ui.style.display==='none'||!ui.innerText.trim())o.f.push(f+' left a blank screen')}
 o.ok=!o.f.length;return o});r.errs=errs.filter(e=>!/ERR_|Failed to load/.test(e)).slice(0,3);if(r.errs.length)r.ok=false;console.log(JSON.stringify(r));await b.close();process.exit(r.ok?0:1)})();
