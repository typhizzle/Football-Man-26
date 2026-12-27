// NO NEW NAME CLASHES (2026-11-30): a module that declares a function the game already has silently REPLACES it
// (crWalk broke the coaches' records; csAdd broke real players' career totals). The duplicates below existed before
// and are intentional overrides; any NEW duplicate top-level function name fails the gate.
const fs=require('fs');let s=(()=>{const h=process.env.F||'/mnt/user-data/outputs/football-man.html',t=fs.readFileSync(h,'utf8'),a=[...t.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]).sort((x,y)=>y.length-x.length)[0];return a})();
// the bundled PeerJS library (multiplayer) lives inside its own wrapper: its helper names are private to it, not game functions
{const lib=fs.readFileSync(__dirname+'/../p40b/m301lib.js','utf8').trim();const i=s.indexOf(lib.slice(0,200));if(i>=0)s=s.slice(0,i)+s.slice(i+lib.length)}
const OK=new Set(['save','load','jr','userForm','qbForm','menuEdit','startInfo','offers','offerView','colRoster','colList','up','career','heisman','portal','mval','negOffer','kneel','punt','kTick','mvmove','lnSt','cfpField','bwPreGo','gToss','otStart','phPrompt','phCanned','hmWoo','kidName','gfLkRoll','potShow','potAns','celFW','celNum','cosWear','crInertia','jsDecide']);
const c={};for(const m of s.matchAll(/(?:^|\n|;|\}) ?function (\w+)\(/g)){const n=m[1];c[n]=(c[n]||0)+1}
const bad=Object.keys(c).filter(n=>c[n]>1&&!OK.has(n));console.log(JSON.stringify({ok:bad.length===0,newDuplicates:bad}));process.exit(bad.length?1:0);
