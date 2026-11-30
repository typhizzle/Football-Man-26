// ===== 🔫 GUN DEALERSHIP · NEW WEAPONS · GSPN DEATH & ARREST NEWS (Tyler 2026-11-30) =====
// Kill chance is Tyler's number. Chance of getting caught = the save's base (70% or 75%) + the weapon's modifier (locker room: always).
CRZ.wp={ak:{n:'AK-47',p:10000,ok:.85,det:.15},rev:{n:'Revolver',p:6500,ok:.80,det:.05},dag:{n:'Dagger',p:700,ok:.65,det:0},pipe:{n:'Pipe',p:450,ok:.45,det:-.05},rope:{n:'Rope',p:95,ok:.35,det:-.10}};
CRZ.hitPlace.lock.d='';
(()=>{const _ce=crEns;crEns=function(){const c=_ce.apply(this,arguments);try{if(c&&c.wp&&c.wp.length){c.wp=c.wp.map(k=>k=='knife'?'dag':k).filter(k=>CRZ.wp[k])}}catch(e){}return c}})();
// the shop is a gun dealership now
(()=>{const _p=window.crPawnV;window.crPawnV=function(){const r=_p.apply(this,arguments);try{const h=ui.querySelector('h2');if(h)h.textContent='🔫 Gun Dealership';ui.querySelectorAll('.row small').forEach(s=>{s.innerHTML=s.innerHTML.replace(/^(Premium|Standard|Cheaper|Cheapest) · /,'')})}catch(e){}return r}})();
(()=>{const _a=window.crApps;window.crApps=function(){return (_a.apply(this,arguments)||[]).map(a=>a[2]=='crPawnV()'?['🔫','Gun dealer','crPawnV()']:a)}})();
// no hint about witnesses before a locker-room murder: you should just know better
(()=>{const _h=window.crHitPick2;window.crHitPick2=function(n,pl){const r=_h.apply(this,arguments);try{const host=crWlk()?document.getElementById('ov'):ui;const g=host.querySelector('.glc');if(g)g.innerHTML=g.innerHTML.replace('⚠️ In front of everyone: you will be arrested on the spot.','This is murder. The most serious crime in the game.')}catch(e){}return r}})();
(()=>{const _w=window.crWho;window.crWho=function(){const r=_w.apply(this,arguments);try{const host=crWlk()?document.getElementById('ov'):ui;host.querySelectorAll('small').forEach(s=>{if(s.style.color=='rgb(239, 154, 154)')s.style.color='#90a4ae'});host.querySelectorAll('.cl small').forEach(s=>{if(!s.textContent.trim())s.remove()});const pb=[...host.querySelectorAll('button')].find(b=>/Pawn shop/.test(b.textContent));if(pb)pb.textContent='🔫 Gun dealer';const ps=[...host.querySelectorAll('.stat,p')].find(p=>/pawn shop sells them/.test(p.textContent));if(ps)ps.textContent='You have no weapon. The gun dealer sells them.'}catch(e){}return r}})();
(()=>{const _c=window.crCrimeV;window.crCrimeV=function(){const r=_c.apply(this,arguments);try{const b=[...ui.querySelectorAll('button')].find(x=>/Pawn shop/.test(x.textContent));if(b)b.textContent='🔫 Gun dealer'}catch(e){}return r}})();
// GSPN: a player's death is breaking news right away
function crDeathNews(v){try{if(!v||v.nw)return;v.nw=1;const who=v.n+(v.pos?' ('+v.pos+(v.tm?', '+v.tm:'')+')':'');gpHL('BREAKING: '+who+' found dead','b',1,3);
 gpQ('dn',{tt:'Breaking news',ln:[['mk','We are getting tragic news tonight. '+who+' has been found dead. He was '+(v.tm?'a member of the '+v.tm:'a player in this league')+'.','sad'],['as','Police have opened a homicide investigation. No arrests yet.','sad'],['bth','Thoughts are with his family and his teammates. This is bigger than football.','sad']]})}catch(e){}}
window.crDeathNews=crDeathNews;
(()=>{const _k=crKill;crKill=function(n){const v=_k.apply(this,arguments);try{if(v)crDeathNews(v)}catch(e){}return v}})();
// deaths from before this update get their story once (e.g. the one in the Ricky MaClones save)
(()=>{const _h=hub;hub=function(){try{if(S&&S.cr&&S.cr.vic)S.cr.vic.forEach(crDeathNews)}catch(e){}return _h.apply(this,arguments)}})();
// an arrest is news too
(()=>{const _c=window.crCourt;window.crCourt=function(o){try{const O=CRZ.off[o];if(O&&!/possession/i.test(O.n))gpHL(S.name+' arrested: '+O.n.toLowerCase(),'b',1,o=='murder'||o=='attempt'?3:2)}catch(e){}return _c.apply(this,arguments)}})();
