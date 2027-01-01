// EXACT OVERALLS (Tyler 2026-11-16): Lamarcus Action 94, Fim Willie 89, Jay Copyright 89 in every save; the ratings-update card
// (with its arrows) is unchanged; their other ratings untouched.
const H=require('/home/claude/real/h.js'),fs=require('fs'),path=require('path');
const dir='/home/claude/specs/cloud-2026-11-16c-flat';const docs={};for(const f of fs.readdirSync(dir)){const d=JSON.parse(fs.readFileSync(path.join(dir,f),'utf8'));docs[f.replace('.json','').replace(/@/g,'~')]=d.data||d}
(async()=>{const {b,pg,errs}=await H.open({file:process.env.OVS_FILE});
const o=await pg.evaluate(async(docs)=>{const o={s:[]};try{const d={doc:k=>({get:async()=>{const id=k.split('/').pop();return {exists:id in docs,data:docs[id]}}})};
 for(let i=1;i<=8;i++){if(!('slot'+i in docs))continue;let s=await cdGet2(d,'x/slot'+i);s.ro=await cdGet2(d,'x/ro'+i);fimFix(s);/* 2027-01-01: his old name's marks move to his new name first */const rt=z=>{const o={};for(const k in z.ro)(Array.isArray(z.ro[k])?z.ro[k]:[]).forEach(x=>{if(x&&OVSET.some(e=>e[0]===x.n))o[x.n]=x.ovr});return o},was=rt(s);const done0=Object.assign({},s.ovSetA||{});S=mig(s);const now=rt(S);for(const n in was)if(OVSET.every(e=>e[0]!==n||done0[e[0]+'|'+e[1]])&&n in now&&now[n]!==was[n])o.moved=(o.moved||'')+' slot '+i+' '+n+' '+was[n]+'->'+now[n];const f={};
  for(const k in S.ro)(S.ro[k]||[]).forEach&&(S.ro[k]||[]).forEach(x=>{if(x&&OVSET.some(e=>e[0]===x.n&&!done0[e[0]+'|'+e[1]]))f[x.n]=x.ovr});o.s.push({i,f,already:Object.keys(done0).length})}   /* 2026-12-18: set ONCE; a save where it was already set has since progressed normally */
 window.confirm=()=>true;localStorage.clear();SLOT=5;newC();tkStart();await new Promise(r=>setTimeout(r,1200));tkGo(tkList()[0].i);try{ovHide()}catch(_){}for(let t=0;t<32;t++)rost('h.'+t);const nf={};for(const k in S.ro)(S.ro[k]||[]).forEach&&(S.ro[k]||[]).forEach(x=>{if(x&&OVSET.some(e=>e[0]===x.n))nf[x.n]=x.ovr});o.s.push({i:'new world',f:nf});
 o.A_ok=!o.moved&&o.s.every(r=>Object.entries(r.f).every(([n,v])=>v===OVSET.find(e=>e[0]===n)[1]))&&o.s.some(r=>Object.keys(r.f).length);
 try{rupdV();o.B_card=/▲|▼/.test(ui.innerText)}catch(e){o.B_card='err'}
}catch(e){o.err=e.message}return o},docs);console.log(JSON.stringify(o));await b.close()})();
