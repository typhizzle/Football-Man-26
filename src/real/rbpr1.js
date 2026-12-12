// Tyler 2026-12-12: "Why does it ask for Jonah king to get carries when I'm the running back"
// In an RB career no teammate asks for carries/catches (you don't hand the ball off), an old promise in a save is dropped
// with no trust penalty, and the post-game line never says "Promise broken". QB careers keep the promise exactly as before.
const H=require('/home/claude/real/h.js');
(async()=>{const {b,pg,errs}=await H.open({file:process.env.F,w:390,h:844});
const r=await pg.evaluate(async()=>{const o={f:[]};const F=(c,m)=>{if(!c)o.f.push(m)};const wait=ms=>new Promise(r=>setTimeout(r,ms));try{window.confirm=()=>true;save=()=>{};
 // ---- RB career
 newC();pos.value='RB';rbPosUI();start();save=()=>{};F(S.q.rb,'not an RB career');
 S.wk=1;F(lrGameNext(),"RB: no game next (test setup)");const tt0=S.tt||50;
 // a leftover promise from an older save
 S.task={ri:1,pos:'RB',n:6,nm:'Jonah King'};S.lrq={ri:1,pos:'RB'};hub();
 F(!S.task&&!S.lrq,'RB: old promise not dropped on the hub');F(!/Promise: get/.test(ui.innerText),'RB: hub still shows the promise');
 F((S.tt||50)===tt0,'RB: trust changed when dropping the promise');
 // the locker room never creates one, no matter how often you go in
 let made=0;for(let i=0;i<40;i++){S.lrw=null;S.task=null;try{lroom()}catch(e){o.f.push('lroom threw '+e.message);break}if(S.lrq)made++}
 F(made===0,'RB: locker room asked for the ball '+made+'/40 times');try{ovHide();hub()}catch(e){}
 // a game result line never mentions a promise
 S.task={ri:1,pos:'RB',n:6,nm:'Jonah King'};const t1=taskRes(0);F(t1===''&&!S.task,'RB: taskRes still reports "'+t1+'"');F((S.tt||50)===tt0,'RB: trust dropped from a promise');
 // ---- QB career: unchanged
 newC();start();save=()=>{};S.wk=1;F(lrGameNext(),"QB: no game next (test setup)");F(!S.q.rb,'QB career is RB');
 let qm=0;for(let i=0;i<40;i++){S.lrw=null;S.task=null;try{lroom()}catch(e){o.f.push('QB lroom threw '+e.message);break}if(S.lrq)qm++}
 F(qm>5,'QB: teammates stopped asking ('+qm+'/40)');try{ovHide();hub()}catch(e){}
 const q0=S.tt||50;S.task={ri:1,pos:'RB',n:6,nm:'Mate'};const t2=taskRes(2);F(/Promise broken/.test(t2)&&(S.tt||50)===q0-4,'QB: broken promise changed: '+t2);
 S.task={ri:1,pos:'RB',n:3,nm:'Mate'};const t3=taskRes(5);F(/Promise kept/.test(t3),'QB: kept promise changed: '+t3);
 }catch(e){o.f.push('threw '+e.message+' '+(e.stack||'').slice(0,300))}return o});
const bad=errs.filter(e=>!/favicon|net::|ERR_|agent-proxy|peerjs|WebSocket/i.test(e));if(bad.length)r.f.push('page errors: '+bad.slice(0,3).join(' | '));
console.log(JSON.stringify(r));console.log(r.f.length?'FAIL rbpr1 '+r.f.join('; '):'PASS rbpr1');await b.close()})();
