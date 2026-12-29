// ===== 💾 A SAVE WAITING TO BE WRITTEN IS NEVER REPLACED BY ANOTHER SLOT'S SAVE (2026-12-29) =====
// save() waits 250 ms before writing. If a different slot saved inside that window (import, new career), the first slot's last change was dropped.
(()=>{const _s=save;save=function(){try{if(ZPEND&&ZPEND.slot!==SLOT)zFlush()}catch(e){}return _s.apply(this,arguments)};window.save=save})();
