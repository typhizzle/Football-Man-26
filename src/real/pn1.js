// Punters (Tyler 2026-11-16): every team in Tyler's real saves (pro, college, high school) and in a new league has exactly one punter;
// reloading adds none; on a punt the punter is the kicker; no existing player changes.
const H=require('/home/claude/real/h.js'),fs=require('fs'),path=require('path');
const dir='/home/claude/specs/cloud-2026-11-16c-flat';const docs={};for(const f of fs.readdirSync(dir)){const d=JSON.parse(fs.readFileSync(path.join(dir,f),'utf8'));docs[f.replace('.json','').replace(/@/g,'~')]=d.data||d}
(async()=>{const {b,pg,errs}=await H.open({file:process.env.PN_FILE});
const out=await pg.evaluate(async(docs)=>{const o={saves:[]};try{window.confirm=()=>true;save=()=>{};const d={doc:k=>({get:async()=>{const id=k.split('/').pop();return {exists:id in docs,data:docs[id]}}})};
 const cnt=s=>{let teams=0,one=0;for(const k in s.ro){if(!/^h\.\d+$/.test(k))continue;const L=s.ro[k];if(!Array.isArray(L)||L.length<23)continue;teams++;if(L.filter(x=>x&&x.pos==='P').length===1)one++}return [teams,one]};
 for(let i=0;i<=8;i++){let s=null;try{s=await cdGet2(d,'x/slot'+i)}catch(e){}if(!s||!s.T)continue;try{s.ro=await cdGet2(d,'x/ro'+i)}catch(e){}if(!s.ro)continue;
  const before={};for(const k in s.ro){(s.ro[k]||[]).forEach&&(s.ro[k]||[]).forEach((x,j)=>{if(x&&x.n)before[k+'#'+j]=x.n+'|'+x.pos+'|'+JSON.stringify(x.h||[])})}
  const A=mig(s);const c1=cnt(A);const A2=mig(JSON.parse(JSON.stringify(A)));const c2=cnt(A2);let changed=0;for(const key in before){const [k,j]=key.split('#');const x=(A.ro[k]||[])[+j];if(!x){changed++;continue}const now=x.n+'|'+x.pos+'|'+JSON.stringify(x.h||[]);if(now!==before[key]&&!/HISTORY/.test(''))changed+=(x.n!==before[key].split('|')[0]||x.pos!==before[key].split('|')[1])?1:0}
  o.saves.push({slot:i,name:A.name,stage:A.stage||'hs',teams:c1[0],withOneP:c1[1],reloadSame:c2[1]===c1[1]&&JSON.stringify(c2)===JSON.stringify(c1),renamedOrMoved:changed})}
 o.A_ok=o.saves.length>=4&&o.saves.every(x=>x.teams>0&&x.withOneP===x.teams&&x.reloadSame);   /* renames/moves are covered by la1, npx1, pristine1 */
 // punt: the punter kicks
 S=o.saves.length?mig(JSON.parse(JSON.stringify(await (async()=>{let s=await cdGet2(d,'x/slot6');s.ro=await cdGet2(d,'x/ro6');return s})()))):S;SLOT=6;startGame0(1,'reg');ovHide();
 let pp=null;for(const c in PB)PB[c].forEach((p,i)=>{if(!pp&&p[1]=='pass')pp=[c,i]});g.ph='pre';g.y=30;setup(0);snap(pp[0],pp[1]);const P=g.pl;
 const pun=(rost('h.0')||[]).find(x=>x&&x.pos==='P');try{kScene(P,{kind:'punt',los:30,ok:1,net:40,nr:1,sd:1},0,.016)}catch(e){o.kErr=e.message}
 o.B_punter=pun&&pun.n;o.B_kicker=P.rb&&P.rb.nm;o.B_ok=!!pun&&P.rb.nm===pun.n.split(' ').lnPop().toUpperCase().slice(0,13);
}catch(e){o.err=e.message+' | '+(e.stack||'').split('\n').slice(1,3).join(' ')}return o},docs);
out.pageErrors=errs.filter(e=>!/ERR_FAILED/.test(e)).slice(0,3);console.log(JSON.stringify(out,null,1));await b.close()})();
