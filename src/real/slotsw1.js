// A SAVE IS NEVER DROPPED WHEN YOU SWITCH SLOTS RIGHT AFTER IT (2026-12-29): change slot 1, then another slot saves 0-150 ms later; slot 1 must
// keep the change, and the other slot must keep its own career.
const H=require('/home/claude/real/h.js'),fs=require('fs');(async()=>{const {b,pg}=await H.open({});const j=fs.readFileSync('/home/claude/specs/simothy-2037.json','utf8');
const r=await pg.evaluate(async j=>{const o={n:0,lost:[],mixed:0};window.confirm=()=>true;const w=ms=>new Promise(r=>setTimeout(r,ms));SLOT=1;S=mig(JSON.parse(j));const nm=S.name;LASTJ='';save();await w(400);
for(let i=0;i<14;i++){const d=[0,1,5,20,60,150,400][i%7];SLOT=1;S=load(1);S.mark=i;S.cash=1000+i;save();if(d)await w(d);const s2=mig(JSON.parse(JSON.stringify(S)));s2.name='Other';s2.mark=-i;SLOT=4;S=s2;LASTJ='';save();
 const x=load(1),y=load(4);o.n++;if(!x||x.mark!==i||x.cash!==1000+i)o.lost.push([i,d,x&&x.mark]);if(!x||x.name!==nm||!y||y.name!=='Other'||y.mark!==-i)o.mixed++}return o},j);
console.log(JSON.stringify(r));console.log(r.n===14&&!r.lost.length&&!r.mixed?'PASS slotsw1':'FAIL slotsw1');await b.close()})().catch(e=>{console.log('FAIL slotsw1 '+e.message);process.exit(1)});
