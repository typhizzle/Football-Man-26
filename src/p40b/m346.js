// ===== 🚨 A POP-UP BELONGS TO ITS OWN CAREER (2026-12-29, found by colcash1) =====
// Street offers, Gary, arrests and funerals wait in a line (CRQ) for the screen to be free. The line did not know whose it was: leave for the
// menu at the wrong moment and the pop-up opened over the menu, or in the next career you opened (his arrest became yours).
(()=>{try{const own=()=>S?SLOT+'|'+S.seed+'|'+S.name:null,atMenu=()=>{try{return ui.style.display!=='none'&&!!ui.querySelector('.mpan')}catch(e){return false}};
crQ=function(f){const h=function(){return f()};h.own=own();CRQ.push(h);setTimeout(()=>crNext(),30)};window.crQ=crQ;
const _n=crNext;crNext=function(){if(CRMOD||!CRQ.length||!S||atMenu())return;   /* hub() starts the line again */
 const me=own(),i=CRQ.findIndex(f=>!f.own||f.own===me);if(i<0)return;if(i>0)CRQ.unshift(CRQ.splice(i,1)[0]);return _n.apply(this,arguments)};window.crNext=crNext;
const _h=hub;hub=function(){const r=_h.apply(this,arguments);try{if(CRQ.length)setTimeout(()=>crNext(),60)}catch(e){}return r};window.hub=hub;
const _m=menuMain;menuMain=function(){try{if(CRMOD){CRMOD=0;ovHide()}}catch(e){}return _m.apply(this,arguments)};window.menuMain=menuMain;
}catch(e){console.log('m346',e)}})();
