// A POP-UP BELONGS TO ITS OWN CAREER (2026-12-29): a street offer or arrest waiting in line never opens over the menu or in another career,
// and it still comes up in its own career later.
const H=require('./h.js');(async()=>{const {b,pg,errs}=await H.open({file:process.env.F});const F=[];const ok=(c,m)=>{if(!c)F.push(m)};
const r=await pg.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));window.alert=()=>{};window.confirm=()=>true;const o={};const see=()=>ov.style.display!=='none'&&/Trap Man/.test(ov.innerText);
 const mk=async(sl,nm)=>{S=null;SLOT=sl;newC();posPick('QB');document.getElementById('nm').value=nm;csGo();await W(300);try{if(LR)lrExit()}catch(e){}ovHide();save();zFlush()};
 localStorage.clear();await mk(1,'Owner One');await mk(2,'Other Two');
 SLOT=1;S=load(1);hub();ovHide();await W(300);crQ(()=>crSay('mate','Trap Man','pssst '+S.name,'smug',[['OK','crDone()']]));menuMain();await W(1500);o.menu=see();
 SLOT=2;S=load(2);hub();await W(1500);o.other=see();try{ovHide()}catch(e){}
 crQ(()=>crSay('mate','Trap Man','his own '+S.name,'smug',[['OK','crDone()']]));await W(1200);o.ownStillWorks=see()&&/his own Other Two/.test(ov.innerText);[...ov.querySelectorAll('button')].pop().click();await W(900);o.closed=!see();
 menuMain();SLOT=1;S=load(1);hub();await W(1500);o.back=see()&&/pssst Owner One/.test(ov.innerText);try{menuMain()}catch(e){}await W(200);o.menuClean=!see();
 SLOT=1;S=load(1);hub();await W(300);crQ(()=>crSay('mate','Trap Man','again','smug',[['OK','crDone()']]));await W(1200);o.notStuck=see();return o});
ok(!r.menu,'opened over the menu');ok(!r.other,"opened in another career");ok(r.ownStillWorks,'own pop-up did not open');ok(r.closed,'did not close');ok(r.back,'did not come up in its own career');ok(r.menuClean,'stayed over the menu');ok(r.notStuck,'the line got stuck');
console.log(JSON.stringify(r),F.join(' | '));console.log(F.length?'FAIL popown1':'PASS popown1');await b.close()})();
