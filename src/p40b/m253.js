// ===== 🔑 SHORT SAVE CODES ONLY (Tyler 2026-11-29: "I don't want any long backup codes in the game whatsoever. I want the short ones only") =====
// Settings: the save-code card is a name box and "Create and copy save code" — no long code box, no "Full backup code" button.
// Import: one small box for the short code (2-10 letters/numbers). The long code still exists inside the game's own storage, never on screen.
window.expS=function(){try{if(typeof scMake==='function')return scMake()}catch(e){}};
(()=>{try{const _s=settings;settings=function(){const r=_s.apply(this,arguments);try{const xc=$('#xc');if(xc){xc.style.display='none';const card=xc.closest('.card');if(card){[...card.querySelectorAll('button')].forEach(b=>{if(/Full backup code/i.test(b.textContent||''))b.remove()});
 const sm=card.querySelector('small');if(sm)sm.textContent='Name a short code (like HILTONIII), tap Create, and type that name under "Import a save code" on any device.';const hb=card.querySelector('b');if(hb&&/Backup save code/i.test(hb.textContent))hb.textContent='Save code'}}}catch(e){}return r};window.settings=settings}catch(e){}})();
(()=>{try{const _i=impScreen;impScreen=function(){const r=_i.apply(this,arguments);try{const xc=$('#xc');if(xc){const inp=document.createElement('input');inp.id='xc';inp.maxLength=10;inp.placeholder='Your code, like HILTONIII';inp.autocapitalize='characters';inp.style.cssText='width:100%;font:20px monospace;padding:8px;background:#1a1a1a;color:#fff;border:3px solid #000;text-transform:uppercase';xc.replaceWith(inp);
 const sm=inp.closest('.card')&&inp.closest('.card').querySelector('small');if(sm)sm.textContent='Type your save code (the short name you made in Settings). Pick a slot: anything in that slot is replaced.'}}catch(e){}return r};window.impScreen=impScreen}catch(e){}})();
// the backup reminder points at the short code
(()=>{try{window.bkGo=function(){try{S.bkDue=0;S.bkG=0;S.bkN=15+Math.floor(Math.random()*6);save();settings();setTimeout(()=>{try{const x=$('#scn');if(x){x.scrollIntoView({block:'center'});x.focus()}}catch(e){}},60)}catch(e){}}}catch(e){}})();
// "Create and copy save code" copies the name the moment you tap (a browser only lets a page copy during the tap itself; after the save
// finished uploading it was too late, so nothing was copied)
(()=>{try{const _m=window.scMake;window.scMake=function(){try{const i=$('#scn');const c=(typeof scClean==='function'?scClean(i&&i.value):String(i&&i.value||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,10));
 if(c&&c.length>=2){let ok=false;try{const p=navigator.clipboard&&navigator.clipboard.writeText(c);if(p&&p.catch)p.catch(()=>{});ok=!!p}catch(e){}
  try{const t=document.createElement('textarea');t.value=c;t.style.cssText='position:fixed;opacity:0;left:0;top:0';document.body.appendChild(t);t.select();document.execCommand('copy');t.remove()}catch(e){}}}catch(e){}
 return _m.apply(this,arguments)}}catch(e){}})();
