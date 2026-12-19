// PLM 2026-12-19: nmMig is a ONE-TIME name-variety pass meant for saves made with the old 20x20 name pool.
// New careers were never marked as done, so the FIRST reload of any new career renamed a few
// generated players (a college practice career lost Axel Jean and Jay Copyright this way).
// Every career that gets saved has either already passed nmMig on load, or is brand new, so mark
// it done when it is written. Old saves still go through mig (and nmMig) before they are ever saved.
// Same for laFix (a kid who happens to carry one of Tyler's stars' names at another position gets a new name, once per save):
// it ran on a new career's first RELOAD. Run it the first time the career is written instead, before its rosters are shown.
(()=>{try{if(typeof save!=='function')return;const _sv=save;save=function(){try{if(typeof S!=='undefined'&&S&&S.ro&&S.T){if(!S.la1&&typeof laFix==='function')laFix(S);if(!S.nmv)S.nmv=1}}catch(e){}return _sv.apply(this,arguments)}}catch(e){}})();
