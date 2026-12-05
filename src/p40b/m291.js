// ===== 👆 EVERYTHING THAT LOOKS TAPPABLE IS TAPPABLE (Tyler 2026-12-04: "You'll leave stuff that looks like it should be tapped on and then
//        it does nothing ... Nothing should really be added if it's not even tappable") =====
(()=>{
// 1. The yellow "▼ Scroll for more ▼" pill sits at the bottom of the screen. When a button is under it (you scrolled down to "Start career"
//    on the jersey screen, a bottom row of choices, ...), the pill steps aside so your tap reaches the button instead of scrolling.
//    It also checks right away when you scroll, not only twice a second.
const _s=window.scrH;window.scrH=function(){const r=_s.apply(this,arguments);try{const e=document.getElementById('scrh');if(e&&e.style.display!=='none'){const q=e.getBoundingClientRect();
  const pts=[[q.left+4,q.top+q.height/2],[q.left+q.width/2,q.top+q.height/2],[q.right-4,q.top+q.height/2],[q.left+q.width/2,q.top-6],[q.left+q.width/2,q.bottom+2]];
  const pe=e.style.pointerEvents;e.style.pointerEvents='none';let under=false;
  for(const [x,y] of pts){const t=document.elementFromPoint(x,y);if(t&&t!==e&&t.closest&&t.closest('button,a,select,input,textarea,label,[onclick]')){under=true;break}}
  e.style.pointerEvents=pe;if(under)e.style.display='none'}}catch(x){}return r};
try{scrH=window.scrH}catch(e){}
try{ui.addEventListener('scroll',()=>{try{scrH()}catch(e){}},{passive:true})}catch(e){}
})();
