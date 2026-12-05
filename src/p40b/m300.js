// ===== 🚓 COPS ON / OFF — CRIME SANDBOX (Tyler 2026-12-05) =====
// "there should be a way to turn off cops. Basically, if you turn off cops, you can do anything illegal you want. Basically, every day
// is the purge. Kind of like a crime sandbox mode."
//  - Settings → Cops: On / Off. Saved in this career (S.copsOff). Default On: nothing changes unless you pick Off.
//  - Off: nobody is ever arrested, charged, fined, searched, investigated or sent to jail for a crime. Every arrest in the game goes
//    through crArrest (traffic-stop searches, detectives after a hit, theft reports, the locker room), so that is where it stops.
//    Pending investigations are dropped, nothing is confiscated, an escapee is never re-caught.
//  - Turning cops Off while you're locked up or on the run frees you: there is nobody left to hold you.
//  - The league's own drug tests are not the police and still happen.
(()=>{
window.copsOff=()=>!!(typeof S!=='undefined'&&S&&S.copsOff);
const wrap=(name,fn)=>{try{const o=window[name];if(typeof o!=='function')return;const w=function(){if(copsOff())return fn.apply(this,arguments);return o.apply(this,arguments)};window[name]=w;try{eval(name+'=w')}catch(e){}}catch(e){}};
// arrests: drop it and carry on with whatever the crime queue was doing
wrap('crArrest',function(){try{const c=crEns();if(c){c.inv2=null;c.inv2f=null}}catch(e){}try{CRMOD=0}catch(e){}try{return crNext()}catch(e){try{hub()}catch(_){}}});
wrap('crCaught',function(){try{const c=crEns();if(c)c.esc=0}catch(e){}return 0});
wrap('crConfiscate',function(){});
wrap('crCourt',function(){try{CRMOD=0}catch(e){}try{crDone()}catch(e){}try{hub()}catch(e){}});
// anything you did during the purge stays done: no investigation is ever opened while cops are off (so turning them back on later can't
// arrest you for it)
try{const _h=hub;hub=function(){try{if(copsOff()&&S&&S.cr){S.cr.inv2=null;S.cr.inv2f=null}}catch(e){}return _h.apply(this,arguments)};window.hub=hub}catch(e){}
window.copsSet=function(off){if(!S)return;off=!!off;if(off===!!S.copsOff)return;S.copsOff=off?1:0;let freed='';
 if(off){try{const c=crEns();if(c){c.inv2=null;c.inv2f=null;if(c.pr||c.esc){freed=c.pr?' You walked out of prison: there is nobody left to hold you.':' Nobody is looking for you any more.';c.pr=null;c.esc=0;c.escP=null}}}catch(e){}}
 try{save()}catch(e){}try{settings()}catch(e){}try{crToast(off?'🚓 Cops OFF. Every day is the purge.'+freed:'🚓 Cops are back ON.')}catch(e){}};
// the Settings card, right after Injuries
try{const _s=settings;settings=function(){const r=_s.apply(this,arguments);try{if(!S||document.getElementById('copsc'))return r;const cards=[...ui.querySelectorAll('.card')],inj=cards.find(c=>/^\s*Crime & prison/.test(c.textContent))||cards.find(c=>/^\s*Injuries/.test(c.textContent));
 const d=document.createElement('div');d.className='card';d.id='copsc';const off=copsOff();
 d.innerHTML='<b>🚓 Cops</b><br><small>Off = crime sandbox: every day is the purge. Nobody is ever arrested, charged, fined, searched or jailed for anything you do. League drug tests still happen (that\'s the league, not the police).</small><div class=row style="gap:8px"><button type=button class="'+(off?'g':'')+'" onclick="copsSet(0)">On</button><button type=button class="'+(off?'':'g')+'" onclick="copsSet(1)">Off</button></div>';
 if(inj&&inj.parentNode)inj.parentNode.insertBefore(d,inj.nextSibling);else (ui.firstElementChild||ui).appendChild(d)}catch(e){}return r};window.settings=settings}catch(e){}
})();
