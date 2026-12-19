// A new season starts with its own results (Dec 19). After the offseason the year turns over at week 0; if the game was loaded before
// the first game of the new season, the load-time repair (grRepair) moved LAST season's results under the new season's label, so the new
// season's standings, leaders and box scores counted both seasons. At week 0 a new label now starts empty, exactly like the first game
// of a season already does (grRec). Mid-season label changes still keep the results (the Hilton III fix).
(()=>{try{if(typeof grRepair!=='function')return;const _r=grRepair;grRepair=function(){try{if(S&&(S.stage==='pro'||S.stage==='col')&&S.grk&&typeof grK==='function'){const K=grK();if(S.grk!==K&&(S.wk||0)<=0){S.gr=[];S.grk=K}}}catch(e){}return _r.apply(this,arguments)}}catch(e){}})();
