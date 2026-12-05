// COPS OFF (Tyler 2026-12-05: "turn off cops ... you can do anything illegal you want ... every day is the purge").
// Real taps on Settings → Cops. With cops ON a murder arrest jails you (proves the test can see an arrest); with cops OFF the same
// arrest, a detective investigation and a traffic-stop search do nothing; turning cops off while locked up frees you; ON again works.
const H=require('./h.js');(async()=>{const {b,pg,errs}=await H.open({file:process.env.F,w:390,h:844});const F=[];const ok=(c,m)=>{if(!c)F.push(m)};const w=ms=>new Promise(r=>setTimeout(r,ms));
await pg.evaluate(()=>{localStorage.clear();window.alert=()=>{};window.confirm=()=>true;SLOT=4;S=null;newC();csGo();try{jsave(1)}catch(e){}try{if(LR)lrExit()}catch(e){}hub();crEns()});
const tap=async(sel,txt)=>{const q=await pg.evaluate((sel,txt)=>{const e=[...document.querySelectorAll(sel)].filter(x=>x.offsetParent!==null&&(!txt||x.textContent.trim()===txt))[0];if(!e)return null;e.scrollIntoView({block:'center'});const r=e.getBoundingClientRect();const top=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return {x:r.left+r.width/2,y:r.top+r.height/2,hit:top===e||e.contains(top)}},sel,txt);if(!q)return 'missing';if(!q.hit)return 'covered';await pg.mouse.click(q.x,q.y);await w(400);return 'ok'};
// 1. cops ON (default): an arrest for murder puts you in prison
const arrest=async(o)=>{await pg.evaluate(o=>{try{crArrest(o,'Detectives linked you to the death of a test.')}catch(e){window.__ae=e.message}},o);await w(500);const shown=await pg.evaluate(()=>/under arrest/i.test(document.body.innerText));const t=shown?await tap('button','Go to court'):'no screen';await w(300);return {shown,t,pr:await pg.evaluate(()=>!!S.cr.pr),on:await pg.evaluate(()=>!copsOff())}};
let A=await arrest('murder');
ok(A.on,'cops should default to ON');ok(A.pr,'control: with cops ON a murder arrest should jail you '+JSON.stringify(A));
// 2. Settings → Cops → Off, by a real tap (you are in prison: it must free you)
await pg.evaluate(()=>{try{ovHide()}catch(e){}settings()});const t1=await tap('#copsc button','Off');ok(t1==='ok','Cops Off button not tappable: '+t1);
let B=await pg.evaluate(()=>({off:copsOff(),saved:!!S.copsOff,pr:!!S.cr.pr,esc:!!S.cr.esc,offSel:document.querySelector('#copsc button.g')&&document.querySelector('#copsc button.g').textContent}));
ok(B.off&&B.saved,'Off tap did not turn cops off '+JSON.stringify(B));ok(!B.pr,'turning cops off while locked up should free you');ok(B.offSel==='On','after Off the highlighted (other) button should be On, the settings card is wrong '+JSON.stringify(B));
// 3. with cops OFF nothing can arrest you
const M2=await arrest('murder');ok(!M2.shown,'cops off: the arrest screen still showed');
await pg.evaluate(()=>{const c=S.cr;window.__rec0=c.rec.length;c.inv2={w:c.wn,o:'murder',t:'Detectives linked you.'};try{hub()}catch(e){window.__e2=e.message}});await w(1500);
const inv=await pg.evaluate(()=>({pr:!!S.cr.pr,pend:!!S.cr.inv2,scr:/under arrest/i.test(document.body.innerText)}));ok(!inv.pr&&!inv.pend&&!inv.scr,'cops off: an investigation still led to an arrest '+JSON.stringify(inv));
const C=await pg.evaluate(()=>{const c=S.cr,r={};const rec0=window.__rec0;r.murder=!!c.pr;r.e2=window.__e2;r.inv=false;
 try{crArrest('poss','Police searched your car')}catch(e){r.e3=e.message}r.poss=!!c.pr;c.esc=1;try{crCaught('x')}catch(e){r.e4=e.message}r.esc=!!c.pr||!!c.esc;r.rec=c.rec.length-rec0;return r});
ok(!C.murder,'cops off: murder arrest still jailed you');ok(!C.inv,'cops off: an investigation still led to an arrest');ok(!C.poss,'cops off: traffic search still jailed you');ok(!C.esc,'cops off: escapee was caught');ok(!C.rec,'cops off: a criminal record entry was still written '+C.rec);['e1','e2','e3','e4'].forEach(k=>ok(!C[k],'threw '+k+' '+C[k]));
// 4. survives save/load
const D=await pg.evaluate(()=>{save();const s=load(4);return {off:!!(s&&s.copsOff)}});ok(D.off,'cops off not kept in the save');
// 5. back ON by a real tap: arrests work again
await pg.evaluate(()=>{try{ovHide()}catch(e){}settings()});const t2=await tap('#copsc button','On');ok(t2==='ok','Cops On button not tappable: '+t2);
const E=await arrest('murder');ok(E.on&&E.pr,'cops back ON: arrest should jail you again '+JSON.stringify(E));
const pe=errs.filter(e=>!/ERR_FAILED|favicon/.test(e));if(pe.length)F.push('page errors '+pe.slice(0,3));
console.log(JSON.stringify({A,B,C,D,E,F}));console.log(F.length?'FAIL cops1':'PASS cops1');await b.close();process.exit(F.length?1:0)})();
