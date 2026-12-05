// Chicago Icemen + Dallas Cattle Boys in all saves (Tyler 2026-11-16).
const H=require('/home/claude/real/h.js'),fs=require('fs'),path=require('path');
const dir='/home/claude/specs/cam-cloud-2026-11-16';const docs={};for(const f of fs.readdirSync(dir)){const d=JSON.parse(fs.readFileSync(path.join(dir,f),'utf8'));docs[f.replace('.json','').replace(/@/g,'~')]=d.data||d}
const sim=fs.readFileSync('/home/claude/specs/simothy-2037.json','utf8');
(async()=>{const {b,pg,errs}=await H.open({});
await pg.evaluate(()=>{window.confirm=()=>true;localStorage.clear();SLOT=5;newC();tkStart()});await new Promise(r=>setTimeout(r,1500));
const o2=await pg.evaluate(()=>{const e=tkList()[0];tkGo(e.i);ovHide();const P=S.pro||[];return {ice:P.some(t=>t.n==='Icemen'),cb:P.some(t=>t.n==='Cattle Boys'),old:P.some(t=>t.n==='Gales'||t.n==='Wildcatters')}});
const out=await pg.evaluate(async([docs,sim])=>{const o={};try{window.confirm=()=>true;window.alert=()=>{};save=()=>{};
 const chk=(S_)=>{const j=JSON.stringify({pro:S_.pro,T:S_.T,tx:S_.tx,gp:S_.gp,tw:S_.tw,law:S_.law});const P=S_.pro||[];return {ice:P.some(t=>t.n==='Icemen'&&/Chicago/.test(t.city)),cb:P.some(t=>t.n==='Cattle Boys'&&/Dallas/.test(t.city)),old:/Chicago Gales|Dallas Wildcatters/.test(j)||P.some(t=>t.n==='Gales'||t.n==='Wildcatters')}};
 const d={doc:k=>({get:async()=>{const id=k.split('/').pop();return {exists:id in docs,data:docs[id]}}})};const s=await cdGet2(d,'x/slot6');s.ro=await cdGet2(d,'x/ro6');
 const raw=JSON.stringify(s);o.A_hadOld=/Gales|Wildcatters/.test(raw);const A=mig(s);o.A=chk(A);
 const B=mig(JSON.parse(sim));o.B=chk(B);
 // the menu shows the new names
 S=A;hub();lgsV&&0;o.D_names=['Icemen','Cattle Boys'].every(n=>(S.pro||[]).some(t=>tn(t).indexOf(n)>=0));
}catch(e){o.err=e.message+' | '+(e.stack||'').split('\n').slice(1,3).join(' ')}return o},[docs,sim]);
out.C=o2;out.pageErrors=errs.filter(e=>!/ERR_FAILED/.test(e)).slice(0,3);console.log(JSON.stringify(out,null,1));await b.close()})();
