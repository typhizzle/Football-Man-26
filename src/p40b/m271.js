// ===== SAVE SLOT OPEN GUARD (Tyler 2026-11-30: "I'm still not able to open my Cameron Nugent saves") =====
// Tapping a save never silently does nothing: if opening throws or the game stays on the list, it retries without the
// locker room, then shows the exact reason on screen with ways to open it (and a screenshot-able error line).
(()=>{try{
 const onList=()=>{try{const ov=document.getElementById('ov');if(ov&&ov.style.display!=='none'&&ov.innerHTML)return false;return ui&&ui.style.display!=='none'&&[...ui.querySelectorAll('button')].some(b=>/Delete Slot/.test(b.textContent||''))}catch(e){return false}};
 const say=e=>{try{return ((e&&(e.message||(e.reason&&(e.reason.message||e.reason))))||String(e)).toString().slice(0,160)}catch(x){return '?'}};
 window.slotFail=function(n,why){try{let el=document.getElementById('slotErr');if(!el){el=document.createElement('div');el.id='slotErr';document.body.appendChild(el)}
  el.style.cssText='position:fixed;left:12px;right:12px;top:18%;z-index:99999;background:#1b1f2a;color:#fff;border:2px solid #f5b301;border-radius:14px;padding:16px;font:15px system-ui;box-shadow:0 8px 30px #000a';
  const cl=!!(window.CL&&CL.d);
  el.innerHTML=`<b>⚠️ Slot ${n} didn't open</b><p style="margin:8px 0;opacity:.9">Your save is safe; nothing was changed. Try one of these. If none works, screenshot this box and send it.</p><p style="font:12px monospace;background:#0006;padding:6px;border-radius:6px;word-break:break-all">${String(why||'').replace(/</g,'&lt;')} · V 0.0.2.0001</p>
  <button onclick="slotErrX();slotOpen(${n})">Try again</button> <button onclick="slotErrX();slotOpen(${n},1)">Open without the locker room</button>${cl?` <button onclick="slotErrX();slotCloud(${n})">Use the cloud copy</button>`:''} <button class=g onclick="slotErrX()">Close</button>`}catch(e){}};
 window.slotErrX=function(){try{const el=document.getElementById('slotErr');if(el)el.remove()}catch(e){}};
 window.slotCloud=async function(n){try{const cs=await cdGet2(CL.d,CL.p+'slot'+n);if(!cs||!cs.T)return slotFail(n,'no cloud copy of slot '+n);(window.CLOFF=window.CLOFF||{})[n]={ts:cs.ts||0};await cloOffer(n,true);setTimeout(()=>slotOpen(n),300)}catch(e){slotFail(n,'cloud: '+say(e))}};
 window.slotOpen=function(n,noLR){const errs=[];const h=e=>errs.push(say(e));addEventListener('error',h);addEventListener('unhandledrejection',h);const done=()=>{removeEventListener('error',h);removeEventListener('unhandledrejection',h)};
  let s=null;try{s=load(n)}catch(e){errs.push('load: '+say(e))}
  if(!s||!s.T){done();return slotFail(n,'this device has no readable copy of slot '+n+(errs.length?' ('+errs[0]+')':''))}
  SLOT=n;S=s;LRNEXT=noLR?0:1;
  try{hub()}catch(e){errs.push('hub: '+say(e)+' @'+String((e&&e.stack)||'').split('\n').slice(0,2).join(' ').slice(0,140));try{SLOT=n;S=load(n);LRNEXT=0;hub()}catch(e2){errs.push('retry: '+say(e2))}}
  setTimeout(()=>{done();if(onList())slotFail(n,errs.join(' | ')||'the game stayed on the save list')},2500)};
 // every "Slot N: name" button that opens a save goes through slotOpen
 document.addEventListener('click',ev=>{try{const b=ev.target&&ev.target.closest&&ev.target.closest('button');if(!b)return;const oc=b.getAttribute('onclick')||'';const m=/^Slot (\d+): (?!New career)/.exec((b.textContent||'').trim());if(!m||!/S=load\(/.test(oc))return;ev.preventDefault();ev.stopImmediatePropagation();slotErrX();slotOpen(+m[1])}catch(e){}},true);
}catch(e){}})();
