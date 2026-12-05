// ONE NUMBER PER TEAM (2026-12-05: on the Chills, Jarsh Fallon came in as the starter wearing his 17 while Makai Neal kept 17 on the bench):
// after the hub, no two players on any team in your league share a number; you and the cover athlete keep yours; reload keeps the fix.
const H=require('./h.js'),fs=require('fs');(async()=>{const {b,pg,errs}=await H.open({file:process.env.F,w:390,h:844});const F=[];const ok=(c,m)=>{if(!c)F.push(m)};
const chk=async(lab,j,pos)=>pg.evaluate(([lab,j,pos])=>{if(j)S=mig(JSON.parse(j));else{localStorage.clear();SLOT=3;S=null;newC();posPick(pos);csGo();try{jsave(1)}catch(e){}try{if(LR)lrExit()}catch(e){}}
 for(let i=0;i<32;i++){try{rost('h.'+i)}catch(e){}}hub();const d=[];for(const k in S.ro){const L=S.ro[k];if(!Array.isArray(L)||!/^h\./.test(k))continue;const m={};L.forEach(x=>{if(!x)return;if(m[x.num])d.push(k+' #'+x.num+' '+m[x.num]+' / '+x.n);m[x.num]=x.n})}
 const face=typeof FACE!=='undefined'?FACE:'';let fnum=null;for(const k in S.ro){const L=S.ro[k];if(Array.isArray(L)){const f=L.find(x=>x&&x.n===face);if(f)fnum=f.num}}
 const me=S.ro['h.0']&&S.ro['h.0'][0];const re=mig(JSON.parse(JSON.stringify(S)));let d2=0;for(const k in re.ro){const L=re.ro[k];if(!Array.isArray(L)||!/^h\./.test(k))continue;const m={};L.forEach(x=>{if(!x)return;if(m[x.num])d2++;m[x.num]=1})}
 return {lab,d:d.slice(0,8),n:d.length,fnum,face,meOk:!me||+me.num===+S.num,d2}},[lab,j,pos]);
const R=[await chk('hs',null,'QB'),await chk('pro',fs.readFileSync('/home/claude/specs/simothy-2037.json','utf8')),await chk('col',fs.readFileSync('/home/claude/specs/col-save-2026.json','utf8'))];
R.forEach(r=>{ok(r.n===0,r.lab+' numbers worn twice: '+r.d.join('; '));ok(r.meOk,r.lab+' your number changed');ok(r.d2===0,r.lab+' doubles back after reload: '+r.d2);if(r.fnum!=null)ok(+r.fnum===17,r.lab+' cover athlete lost 17: '+r.fnum)});
console.log(JSON.stringify({R,F}));console.log(F.length?'FAIL num1':'PASS num1');await b.close();process.exit(F.length?1:0)})();
