// COLLEGE PICKER (found 2026-12-05): "Start in college / the pros" lists schools; every school listed must exist in the league you then get
// (some small schools are named per career; those were listed and picking one sent you to a random school). 8 fresh leagues.
const H=require('./h.js');(async()=>{let {b,pg,errs}=await H.open({file:process.env.F,w:390,h:844});
const r=await pg.evaluate(()=>{const I=csPreview().map(x=>x.n);const bad=[];let got=0;for(let k=0;k<8;k++){localStorage.clear();S=null;SLOT=1;window.__mpRawNew=1;newC();window.__mpRawNew=0;$("#nm").value="Al Test";start();const real=new Set();(S.col||[]).forEach(c=>(c.t||[]).forEach(t=>real.add(t.n)));I.forEach(n=>{if(!real.has(n))bad.push(n)})}
 // and a pick through the real screen lands at that school
 localStorage.clear();S=null;SLOT=1;window.__mpRawNew=1;newC();window.__mpRawNew=0;$("#nm").value="Al Test";const sel=$('#cslv');sel.value='col';sel.onchange();const cc=$('#cscol');const pick=I[I.length-3];cc.value=pick;cc.onchange();csGo();got=S.T[0].n;
 return {n:I.length,bad:[...new Set(bad)],pick,got}});
const F=[];if(r.n<60)F.push('too few schools '+r.n);if(r.bad.length)F.push('listed but missing: '+r.bad.join(', '));if(r.got!==r.pick)F.push('picked '+r.pick+' got '+r.got);
console.log(JSON.stringify({r,F}));console.log(F.length?'FAIL colpick1':'PASS colpick1');await b.close();process.exit(F.length?1:0)})();
