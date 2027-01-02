// RB sweep 2026-12-05: the coach's call card sat on top of the coin toss screen. It must be hidden during the toss and back for the first snap.
const H=require('./h.js');(async()=>{const {b,pg,errs}=await H.open({file:process.env.F,w:390,h:844});const F=[];const ok=(c,m)=>{if(!c)F.push(m)};
await pg.evaluate(()=>{localStorage.clear();window.alert=()=>{};SLOT=4;S=null;newC();posPick('RB');csGo();try{jsave(1)}catch(e){}try{if(LR)lrExit()}catch(e){}hub();let e=evt();if(e.t=='bye'){play();e=evt()}startGame(e.o,e.t);if(typeof g=='undefined'||!g||!g.st){try{ovHide()}catch(x){}startGame(e.o,e.t)}});
for(let i=0;i<40&&!(await pg.evaluate(()=>typeof TST!=='undefined'&&!!TST));i++)await new Promise(r=>setTimeout(r,250));await new Promise(r=>setTimeout(r,300));
const A=await pg.evaluate(()=>{const rc=document.querySelector('.rbcall');return {toss:typeof TST!=='undefined'&&!!TST,shown:!!(rc&&rc.offsetParent!==null&&getComputedStyle(rc).display!='none')}});
ok(A.toss,'coin toss did not start '+JSON.stringify(A));ok(!A.shown,'coach call card visible during the coin toss');
// finish the toss like a player: tap whatever button shows (toss, receive/defer, kickoff, game-night intro), waiting through the coin flip
for(let i=0;i<40;i++){const st=await pg.evaluate(()=>({pa:g.paused,ph:g.ph,toss:typeof TST!=='undefined'&&!!TST,call:/Coach's call/.test(document.getElementById('ov').textContent)&&getComputedStyle(document.getElementById('ov')).display!=='none'}));if((st.ph==='pre'&&!st.pa&&!st.toss&&!st.call)||st.ph==='watch'||st.ph==='opp')break;
 const q=await pg.evaluate(()=>{const v=[...document.querySelectorAll('#hyp button,#ov button')].filter(x=>x.offsetParent!==null)[0];if(!v)return null;const r=v.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]});if(!q){await new Promise(r=>setTimeout(r,1000));continue}await pg.mouse.click(q[0],q[1]);await new Promise(r=>setTimeout(r,900))}
await new Promise(r=>setTimeout(r,800));
const B=await pg.evaluate(()=>{try{if(g.ph!='pre'){return {skip:g.ph}}}catch(e){}const rc=document.querySelector('.rbcall');return {toss:typeof TST!=='undefined'&&!!TST,ph:g.ph,shown:!!(rc&&getComputedStyle(rc).display!='none')}});
ok(!B.toss,'toss never finished '+JSON.stringify(B));if(!B.skip)ok(B.shown,'coach call card did not come back after the toss '+JSON.stringify(B));
console.log(JSON.stringify({A,B,F}));console.log(F.length?'FAIL rbt1':'PASS rbt1');await b.close();process.exit(F.length?1:0)})();
