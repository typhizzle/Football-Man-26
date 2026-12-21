// A new season starts with its own results (Dec 19, narrowed Dec 21). After the offseason the year turns over at week 0; if the game was
// loaded before the first game of the new season, the load-time repair (grRepair) moved LAST season's results under the new season's label,
// so the new season's standings, leaders and box scores counted both seasons. Now at week 0 the repair does nothing: the label stays the old
// one until the first game (grRec), where the game already starts the new season empty. Mid-season label changes still keep the results
// (the Hilton III fix). (First version wiped the results at load; that disturbed other season bookkeeping: two 2022 lines on a few veterans.)
(()=>{try{if(typeof grRepair!=='function')return;const _r=grRepair;grRepair=function(){try{if(S&&(S.stage==='pro'||S.stage==='col')&&S.grk&&typeof grK==='function'&&S.grk!==grK()&&(S.wk||0)<=0)return 0}catch(e){}return _r.apply(this,arguments)}}catch(e){}})();
