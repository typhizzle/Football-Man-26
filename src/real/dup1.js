// NO NEW NAME CLASHES (2026-11-30): a module that declares a function the game already has silently REPLACES it
// (crWalk broke the coaches' records; csAdd broke real players' career totals). The duplicates below existed before
// and are intentional overrides; any NEW duplicate top-level function name fails the gate.
const fs=require('fs');const s=fs.readFileSync('/home/claude/game.js','utf8');
const OK=new Set(['save','load','jr','userForm','qbForm','menuEdit','startInfo','offers','offerView','colRoster','colList','up','career','heisman','portal','mval','negOffer','kneel','punt','kTick','mvmove','lnSt','cfpField','bwPreGo','gToss','otStart','phPrompt','phCanned','hmWoo','kidName','gfLkRoll','potShow','potAns','celFW','celNum','cosWear','crInertia','jsDecide']);
const c={};for(const m of s.matchAll(/(?:^|\n|;|\}) ?function (\w+)\(/g)){const n=m[1];c[n]=(c[n]||0)+1}
const bad=Object.keys(c).filter(n=>c[n]>1&&!OK.has(n));console.log(JSON.stringify({ok:bad.length===0,newDuplicates:bad}));process.exit(bad.length?1:0);
