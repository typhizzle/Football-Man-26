
// ---------- RB careers: no "get me the ball" teammate promises ----------
// The locker-room promise ("get me N carries/catches") is a QB thing: the QB decides who gets the ball.
// In an RB career you are not the one handing it off, so teammates never ask, and any promise left over
// in an older save is dropped quietly (no trust penalty, no reward). QB careers are unchanged.
(()=>{
const RBc=()=>{try{return typeof rbCareer==='function'&&!!rbCareer()}catch(e){return false}};
const drop=()=>{try{if(RBc()&&S&&(S.task||S.lrq)){S.task=null;S.lrq=null;return true}}catch(e){}return false};
try{const _t=taskRes;taskRes=function(){if(RBc()){try{S.task=null;S.lrq=null}catch(e){}return ''}return _t.apply(this,arguments)};window.taskRes=taskRes}catch(e){}
try{const _l=lroom;lroom=function(){const r=_l.apply(this,arguments);if(drop())try{save()}catch(e){}return r};window.lroom=lroom}catch(e){}
try{const _h=hub;hub=function(){drop();return _h.apply(this,arguments)};window.hub=hub}catch(e){}
})();
