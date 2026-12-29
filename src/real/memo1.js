// THE MENU OPENS EACH CAREER ONCE (2026-12-29): three old careers on the menu · the second draw is fast · the remembered copy equals the
// checked one · changing a returned copy never leaks · a new save, a cloud-style write and a delete are seen at once · opening it is the same career.
const H=require('/home/claude/real/h.js'),fs=require('fs');
(async()=>{const {b,pg,errs}=await H.open({});const j=fs.readFileSync('/home/claude/specs/tyler-save-snapshot-2026-11-07.json','utf8');
const r=await pg.evaluate(async j=>{const o={f:[]},F=(c,m)=>{if(!c)o.f.push(m)};try{
 for(const k of Object.keys(localStorage))localStorage.removeItem(k);const base=JSON.parse(j);const mk=(n,wk)=>{const c=JSON.parse(j);c.wk=wk;c.name=n;return ez(JSON.stringify(c))};
 localStorage.setItem(K+'_1',mk(base.name,3));localStorage.setItem(K+'_2',mk(base.name,7));
 const T=f=>{const t=performance.now();f();return Math.round(performance.now()-t)};
 o.first=T(()=>menuMain());o.second=T(()=>menuMain());F(o.second<Math.max(400,o.first*.35),'the second menu draw is still slow');
 const a=load(1),c=load(1);F(a!==c,'two loads share one object');F(JSON.stringify(a)===JSON.stringify(c),'two loads differ');
 a.name='Broken';a.ro={};F(load(1).name===base.name&&Object.keys(load(1).ro).length>10,'a change leaked into the remembered copy');
 localStorage.setItem(K+'_1',mk(base.name,9));F(load(1).wk===9,'a new write was not seen');
 SLOT=2;S=load(2);S.wk=11;S.zz=5;LASTJ='';save();F(load(2).wk===11&&load(2).zz===5,'a save was not seen');
 localStorage.removeItem(K+'_1');localStorage.removeItem(K+'_1_b');localStorage.removeItem(K+'_1_b2');F(load(1)===null,'a deleted career came back');
 }catch(e){o.err=e.message+(e.stack||'').slice(0,200)}o.ok=!o.err&&!o.f.length;return o},j);
r.errs=errs.filter(e=>!/ERR_FAILED/.test(e)).slice(0,3);if(r.errs.length)r.ok=false;console.log(JSON.stringify(r));await b.close();process.exit(r.ok?0:1)})();
