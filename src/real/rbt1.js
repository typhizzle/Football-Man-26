// RB sweep 2026-12-05: the coach's call card sat on top of the coin toss screen. It must be hidden during the toss and back for the first snap.
const H=require('./h.js');(async()=>{const {b,pg,errs}=await H.open({file:process.env.F,w:390,h:844});const F=[];const ok=(c,m)=>{if(!c)F.push(m)};
await pg.evaluate(()=>{localStorage.clear();window.alert=()=>{};SLOT=4;S=null;newC();posPick('RB');csGo();try{jsave(1)}catch(e){}try{if(LR)lrExit()}catch(e){}hub();let e=evt();if(e.t=='bye'){play();e=evt()}startGame(e.o,e.t);if(typeof g=='undefined'||!g||!g.st){try{ovHide()}catch(x){}startGame(e.o,e.t)}});
await new Promise(r=>setTimeout(r,1500));
const A=await pg.evaluate(()=>{const rc=document.querySelector('.rbcall');return {toss:typeof TST!=='undefined'&&!!TST,shown:!!(rc&&rc.offsetParent!==null&&getComputedStyle(rc).display!='none')}});
ok(A.toss,'coin toss did not start '+JSON.stringify(A));ok(!A.shown,'coach call card visible during the coin toss');
// finish the toss by tapping through whatever the toss screen offers, up to 12 taps
for(let i=0;i<12;i++){const t=await pg.evaluate(()=>typeof TST!=='undefined'&&!!TST);if(!t)break;const bt=await pg.evaluate(()=>{const b=[...document.querySelectorAll('#ov button')].filter(x=>x.offsetParent!==null)[0];if(!b)return null;const q=b.getBoundingClientRect();return [q.left+q.width/2,q.top+q.height/2]});if(bt)await pg.mouse.click(bt[0],bt[1]);await new Promise(r=>setTimeout(r,2500))}
await new Promise(r=>setTimeout(r,1000));
const B=await pg.evaluate(()=>{try{if(g.ph!='pre'){return {skip:g.ph}}g.stage='line';pui()}catch(e){}const rc=document.querySelector('.rbcall');return {toss:typeof TST!=='undefined'&&!!TST,ph:g.ph,shown:!!(rc&&getComputedStyle(rc).display!='none')}});
ok(!B.toss,'toss never finished '+JSON.stringify(B));if(!B.skip)ok(B.shown,'coach call card did not come back after the toss '+JSON.stringify(B));
console.log(JSON.stringify({A,B,F}));console.log(F.length?'FAIL rbt1':'PASS rbt1');await b.close();process.exit(F.length?1:0)})();
