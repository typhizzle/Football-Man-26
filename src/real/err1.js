// ERRORS SHOW ON SCREEN: a failing click shows its error in a box (Tyler 2026-11-17)
const H=require('/home/claude/real/h.js');
(async()=>{const {b,pg}=await H.open({});const r=await pg.evaluate(async()=>{setTimeout(()=>{throw new Error('boom test')},10);await new Promise(r=>setTimeout(r,300));const e=document.getElementById('errbox');return {ok:!!e&&/boom test/.test(e.textContent)}});console.log(JSON.stringify(r));await b.close()})();
