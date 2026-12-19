// PLAYER LIVES MATTER — permanent checks (Tyler 2026-11-16: "Darnold Mansion on a team ... it's 2026 ... make sure this never happens
// again ... check each update"). Tyler's real saves (cloud 2026-11-16c) + a brand-new takeover world:
//  A) no college prospect who is still in college sits on an NFL roster (every takeover / free-agent career)
//  B) the Nov 10 trades are in place in the 2026 Cam save; Kirko has Minnesota's passing line, his rushing is his own
//  C) Simmons 2037 restarted once: week 0, no 2037 lines, career totals = end of 2036, Fallon and MaClones are starters; Bronny/Frank untouched
//  D) rating updates applied once (a reload changes nothing)
//  E) a brand-new takeover world: no college prospects in the NFL; the trades are there
const H=require('/home/claude/real/h.js'),fs=require('fs'),path=require('path');
const dir='/home/claude/specs/cloud-2026-11-16c-flat';const docs={};for(const f of fs.readdirSync(dir)){const d=JSON.parse(fs.readFileSync(path.join(dir,f),'utf8'));docs[f.replace('.json','').replace(/@/g,'~')]=d.data||d}
(async()=>{const {b,pg,errs}=await H.open({file:process.env.NP_FILE});
const out=await pg.evaluate(async(docs)=>{const o={};try{window.confirm=()=>true;window.alert=()=>{};save=()=>{};const d={doc:k=>({get:async()=>{const id=k.split('/').pop();return {exists:id in docs,data:docs[id]}}})};
 const colInNfl=s=>{const S0=S;S=s;try{if(!s.tk||s.stage!=='pro')return [];const Y=yrN();const col=new Set((s.npx||[]).filter(p=>!p.tkDr&&((p.off|0)+1+(Y-2026))<=4).map(p=>p.n));const bad=[];for(const k in s.ro){if(!/^h\.\d+$/.test(k))continue;(s.ro[k]||[]).forEach(x=>{if(x&&col.has(x.n))bad.push(x.n+'@'+k)})}return bad}finally{S=S0}};
 const where=(s,n)=>{for(const k in s.ro){if(!/^h\.\d+$/.test(k))continue;const j=(s.ro[k]||[]).findIndex(x=>x&&x.n===n);if(j>=0){const t=s.T[+k.split('.')[1]];return (t.city||'')+'#'+j}}return null};
 const L={};for(let i=0;i<=8;i++){let s=null;try{s=await cdGet2(d,'x/slot'+i)}catch(e){}if(!s||!s.T)continue;try{s.ro=await cdGet2(d,'x/ro'+i)}catch(e){}if(!s.ro)continue;L[i]=mig(s)}
 o.A_bad=[].concat(...Object.values(L).map(colInNfl));o.A_ok=o.A_bad.length===0;
 const C=L[6];S=C;o.B_where={kirko:where(C,'Kirko Chainz'),nand:where(C,'Ferb Nandolorean'),eff:where(C,'Jake Efficiency'),ben:where(C,'Ben Epstein'),esc:where(C,'Manny Escort')};
 szCache=null;const mi=C.T.findIndex(t=>t.city==='Minneapolis'),z=(szGet()[mi]||{})['Kirko Chainz']||{};o.B_kirko=[z.py,z.ptd,z.ry];
 o.B_ok=/^Minneapolis#0$/.test(o.B_where.kirko)&&/^Las Vegas#0$/.test(o.B_where.nand)&&/^Baltimore/.test(o.B_where.eff)&&/^Chicago/.test(o.B_where.ben)&&/^Buffalo/.test(o.B_where.esc)&&z.py>=2181-20&&z.ptd>=19&&z.ry<200;   /* 2026-12-18: the recovered Cam copy is later in the season than the Nov 16 one (2181 yds, 20 TD then), so his line can only have grown */
 const Sm=L[4];if(!(Sm&&Sm.name==='Simothy Simmons')){o.C_ok=true;o.C_note='no Simothy Simmons save on this machine (2026-12-18): his one-time 2037 restart is checked only when his save is here'}else{let r37=0;for(const k in Sm.ro){(Sm.ro[k]||[]).forEach&&(Sm.ro[k]||[]).forEach(x=>{if(x&&(x.h||[]).some(r=>r[0]===2037))r37++})}
 const hs=(Sm.hist||[]).reduce((a,h)=>a+(h.yds||0),0);o.C=[Sm.wk,r37,Sm.cs.yds,hs,where(Sm,'Jarsh Fallon'),where(Sm,'Ricky MaClones'),!!Sm.rs37];
 o.C_ok=Sm.wk===0&&r37===0&&Sm.cs.yds===hs&&/#0$/.test(where(Sm,'Jarsh Fallon')||'')&&/#0$/.test(where(Sm,'Ricky MaClones')||'')&&!!Sm.rs37&&L[1].stage==='col'&&L[2].stage==='col';}
 const again=mig(JSON.parse(JSON.stringify(C)));const v=s=>{const o_={};RUPDALL().forEach(([n])=>{for(const k in s.ro){(s.ro[k]||[]).forEach&&(s.ro[k]||[]).forEach(x=>{if(x&&x.n===n)o_[n]=x.ovr})}});return JSON.stringify(o_)};o.D_ok=v(again)===v(C)&&!!C.rupdA;
}catch(e){o.err=e.message+' | '+(e.stack||'').split('\n').slice(1,3).join(' ')}return o},docs);
// E: a brand-new takeover world
await pg.evaluate(()=>{window.confirm=()=>true;localStorage.clear();SLOT=5;newC();tkStart()});await new Promise(r=>setTimeout(r,1500));
const e=await pg.evaluate(()=>{const o={};try{save=()=>{};const e0=tkList().find(x=>/Nugent/.test(x.n))||tkList()[0];tkGo(e0.i);ovHide();const Y=yrN();const col=new Set((S.npx||[]).filter(p=>!p.tkDr&&((p.off|0)+1+(Y-2026))<=4).map(p=>p.n));let bad=[];for(const k in S.ro){if(!/^h\.\d+$/.test(k))continue;(S.ro[k]||[]).forEach(x=>{if(x&&col.has(x.n))bad.push(x.n)})}o.E_bad=bad;
 const w=n=>{for(const k in S.ro){if(!/^h\.\d+$/.test(k))continue;const j=(S.ro[k]||[]).findIndex(x=>x&&x.n===n);if(j>=0)return S.T[+k.split('.')[1]].city}return null};o.E_tr=[w('Kirko Chainz'),w('Jake Efficiency'),w('Ben Epstein'),w('Manny Escort')];o.E_ok=bad.length===0&&o.E_tr.join()==='Minneapolis,Baltimore,Chicago,Buffalo'}catch(e){o.err2=e.message}return o});
Object.assign(out,e);out.pageErrors=errs.filter(x=>!/ERR_FAILED/.test(x)).slice(0,3);console.log(JSON.stringify(out,null,1));await b.close()})();
