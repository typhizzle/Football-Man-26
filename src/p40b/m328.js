// A player who comes out of retirement is on a roster AND still in the retired list (the record of his retirement).
// The seal walked both copies as two men with one id, so every pass copied seasons from one to the other and the
// record kept "correcting" itself (seen on a 13-season career with 8 comebacks). The live copy is the man; the
// retired-list copy of someone now active is skipped by every seal pass. Nothing is removed from the save. (2026-12-19)
(()=>{try{const _w=window.sealWalk;if(typeof _w!=='function')return;window.sealWalk=function(s,fn){
 let R=null;try{R=new Set([...((s&&s.retd)||[]),...((s&&s.svRet)||[])])}catch(e){R=new Set()}const live=new Set();
 return _w.call(this,s,function(x,i){try{if(x&&x.pid){if(R.has(x)){if(live.has(x.pid))return}else live.add(x.pid)}}catch(e){}return fn.apply(this,arguments)})};
}catch(e){}})();
