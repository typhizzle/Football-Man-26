// PLM: NOBODY ON TWO ROSTERS (Tyler 2026-11-17 Ham Luther on two teams; 2026-12-01 "that's PLM"). Every save/load:
// A) the Nov-17 glitch: Bruce Old's slot turns into a second "Ham Luther" → one Ham Luther (the real one, career intact), the slot is
//    Bruce Old again with the stats it earned; B) the same player object in two slots → the copy becomes a new player, the real one keeps
//    everything; C) a free-agent copy of a rostered player is dropped; D) two different made-up players who share a name are left alone;
// E) you are never touched; F) clean saves are not changed at all (every spec save).
const H=require('/home/claude/real/h.js'),fs=require('fs');
(async()=>{const {b,pg,errs}=await H.open({file:process.env.F,w:390,h:844});const j=fs.readFileSync('/home/claude/specs/simothy-2037.json','utf8');
const specs=fs.readdirSync('/home/claude/specs').filter(f=>f.endsWith('.json')).map(f=>fs.readFileSync('/home/claude/specs/'+f,'utf8'));
const r=await pg.evaluate(async(j,specs)=>{const o={f:[]};const F=(c,m)=>{if(!c)o.f.push(m)};try{
 const where=n=>{const w=[];for(const k in S.ro){if(!/^h\.\d+$|^fa$/.test(k))continue;(S.ro[k]||[]).forEach((x,i)=>{if(x&&x.n===n)w.push(k+'#'+i)})}return w};
 const fresh=()=>{S=mig(JSON.parse(j));LASTJ='';save()};   // a save first (it learns the slots)
 // A
 fresh();const hl=where('Ham Luther'),bo=where('Bruce Old');F(hl.length===1&&bo.length===1,'setup');const [bk,bi]=bo[0].split('#');const bx=S.ro[bk][+bi],bh=JSON.stringify(bx.h);const [hk,hi]=hl[0].split('#');const hx=S.ro[hk][+hi],hh=JSON.stringify(hx.h);
 bx.n='Ham Luther';LASTJ='';save();o.A={ham:where('Ham Luther'),bruce:where('Bruce Old'),log:(S.dupLog||[]).slice(-2)};F(where('Ham Luther').length===1&&where('Ham Luther')[0]===hl[0],'A: Ham Luther not back to one (the real one)');F(where('Bruce Old')[0]===bo[0]&&JSON.stringify(S.ro[bk][+bi].h)===bh,'A: Bruce Old not given back his slot and stats');F(JSON.stringify(S.ro[hk][+hi].h)===hh,'A: the real Ham Luther changed');
 // B
 fresh();const k2=Object.keys(S.ro).find(k=>/^h\.\d+$/.test(k)&&k!==hk&&k!=='h.0'&&S.ro[k][24]);const lost=S.ro[k2][24].n;S.ro[k2][24]=S.ro[hk][+hi];LASTJ='';save();F(where('Ham Luther').length===1&&where('Ham Luther')[0]===hl[0]&&JSON.stringify(S.ro[hk][+hi].h)===hh,'B: same object twice not fixed / real one changed');F(S.ro[k2][24].n!=='Ham Luther'&&JSON.stringify(S.ro[k2][24].h||[])!==hh,'B: the copy kept Ham Luther\'s history');o.B=[lost,S.ro[k2][24].n,where('Ham Luther'),hl[0],JSON.stringify(S.ro[hk][+hi].h)===hh,(S.ro[k2][24].h||[]).length,(S.dupLog||[]).slice(-3),k2];
 // C
 fresh();S.ro.fa=S.ro.fa||[];S.ro.fa.push(JSON.parse(JSON.stringify(S.ro[hk][+hi])));LASTJ='';save();F(where('Ham Luther').length===1,'C: free-agent copy not dropped');
 // D
 fresh();const ka=Object.keys(S.ro).filter(k=>/^h\.\d+$/.test(k)).slice(3,5);const p1=S.ro[ka[0]][14],p2=S.ro[ka[1]][15];const nm=p1.n;p2.n=nm;LASTJ='';save();F(S.ro[ka[0]][14].n===nm&&S.ro[ka[1]][15].n===nm,'D: two different people who share a name were changed');
 // E
 fresh();const me=S.ro['h.0'][0];F(me&&me.n===S.name,'E setup');const k3=Object.keys(S.ro).find(k=>/^h\.\d+$/.test(k)&&k!=='h.0');const cp=JSON.parse(JSON.stringify(me));S.ro[k3][24]=cp;LASTJ='';save();F(S.ro['h.0'][0].n===S.name&&JSON.stringify(S.ro['h.0'][0].h)===JSON.stringify(me.h),'E: you were touched');F(where(S.name).length===1,'E: copy of you not fixed');
 // F
 o.F=specs.map(t=>{try{const s=JSON.parse(t);if(!s.ro)return 0;const a=JSON.stringify(s.ro);plDupFix(s);return JSON.stringify(s.ro)===a?0:1}catch(e){return 'err'}});F(o.F.every(x=>x===0),'F: a clean save was changed');
 }catch(e){o.err=e.message+' '+(e.stack||'').slice(0,300)}o.ok=!o.err&&!o.f.length;return o},j,specs);
r.pageErrors=errs.filter(e=>!/ERR_FAILED/.test(e)).slice(0,3);if(r.pageErrors.length)r.ok=false;console.log(JSON.stringify(r));await b.close();process.exit(r.ok?0:1)})();
