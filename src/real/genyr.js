// Rebuilds specs/hilton-buggy-2030.json (the original, made by the published build of 2026-11-15, was lost with the old machine).
// What that build did: a Jacque Hilton III takeover (tkY 5) was dated 4 years late, and every player got invented lines for 2026-2029.
// This makes the same shape from a fresh takeover on today's game: no tkyf flag, invented 2026-2029 lines on every roster player,
// a frozen-league entry and news dated in those years. Not anyone's real save.
const H=require('/home/claude/real/h.js'),fs=require('fs');
(async()=>{const {b,pg}=await H.open({file:process.env.F});
await pg.evaluate(()=>{window.confirm=()=>true;window.alert=()=>{};localStorage.clear();SLOT=5;newC();tkStart()});await new Promise(r=>setTimeout(r,1500));
const out=await pg.evaluate(()=>{const e=tkList().find(x=>/Hilton/.test(x.n));tkGo(e.i);try{ovHide()}catch(_){}
 const s=JSON.parse(JSON.stringify(S));const sh=(s.tkY||5)-1;delete s.tkyf;let n=0;const rr=rng(4242);
 for(const k in s.ro){const L=s.ro[k];if(!Array.isArray(L)||!/^h\.\d+$/.test(k))continue;const ti=pIdx(s.T[+k.slice(2)]);L.forEach(x=>{if(!x||!Array.isArray(x.h)||!x.h.length)return;const last=x.h[x.h.length-1];if(!Array.isArray(last)||typeof last[0]!='number')return;
  for(let y=2026;y<2026+sh;y++){const row=[y,ti,...last.slice(2).map(v=>typeof v=='number'?Math.max(0,Math.round(v*(.7+rr()*.6))):v)];x.h.push(row);n++}
  try{const g=SG(x.pos);if(g){x.cs={};(x.h||[]).forEach(h=>csAdd(x,g,h.slice(2)))}}catch(_){} })}
 s.uFz=s.uFz||{};s.uFz['s2028']={x:1};s.uFz['s2027']={x:1};
 return {j:JSON.stringify(s),n,sh,tk:s.tk,tkY:s.tkY}});
fs.writeFileSync('/home/claude/specs/hilton-buggy-2030.json',out.j);console.log(JSON.stringify({invented:out.n,sh:out.sh,tk:out.tk,tkY:out.tkY,bytes:out.j.length}));await b.close()})();
