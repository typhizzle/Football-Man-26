// A GAME STARTS LIGHT (2027-01-02). The 79 people on the sidelines were built as close-up models when a game started (11,000 shapes each): slow start, slow frames.
const H=require('/home/claude/real/h.js');(async()=>{const {b,pg,errs}=await H.open({file:process.env.F,w:390,h:844});
const r=await pg.evaluate(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));localStorage.clear();window.alert=()=>{};SLOT=4;S=null;newC();posPick('RB');csGo();try{if(LR)lrExit()}catch(e){}hub();let e=evt();if(e.t=='bye'){play();e=evt()}
 startGame(e.o,e.t);if(typeof g==='undefined'||!g||!g.st){try{ovHide()}catch(x){}startGame(e.o,e.t)}for(let i=0;i<100&&!(typeof TST!=='undefined'&&TST);i++)await sl(100);const T=q=>Math.round((q.index?q.index.count:q.attributes.position.count)/3);let n=0,mx=0,sum=0;
 SDL.traverse(m=>{if(m.isMesh&&m.geometry){const t=T(m.geometry);if(m.isSkinnedMesh){n++;mx=Math.max(mx,t)}sum+=t}});return{people:n,biggest:mx,sum}});
const F=[];if(r.people<20)F.push('no sidelines '+JSON.stringify(r));if(r.biggest>3000)F.push('close-up model on the sideline');if(r.sum>220000)F.push('sidelines too heavy');
console.log(JSON.stringify({...r,F,errs:errs.filter(e=>!/ERR_FAILED/.test(e)).slice(0,3)}));console.log(F.length?'FAIL lite1':'LITE OK');await b.close();process.exit(F.length?1:0)})();
