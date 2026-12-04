// PRISON CELL BLOCK (Tyler 2026-11-30): walk it, 6 inmates + 2 guards, talk, friends/enemies by their attitude and your choice.
const H=require('/home/claude/real/h.js'),fs=require('fs');const D='/tmp/claude-0/-home-user-Football-Man-26/5e6d261b-7bbf-5295-ac15-f9b161a4792b/scratchpad/shots/';
(async()=>{const {b,pg,errs}=await H.open({file:process.env.F,w:390,h:844});const j=fs.readFileSync('/home/claude/specs/simothy-2037.json','utf8');
const r=await pg.evaluate(j=>{const o={f:[]};const F=(c,m)=>{if(!c)o.f.push(m)};try{S=mig(JSON.parse(j));save=()=>{};HM='';hub();ovHide();crJail(80,0);hub();
 F(/Walk the cell block/.test(ui.innerHTML),'no walk button');pzWalk('cell');F(LR&&LR.pz==='cell','not walking');const p=S.cr.pr;F(p.im.length===15&&p.gd.length===2,'people');
 o.names=p.im.map(x=>x.n).concat(p.gd.map(x=>x.n));F(LR.O.filter(x=>x.k==='pzinm').length===15&&LR.O.filter(x=>x.k==='pzgrd').length===2,'not in the room');
 lrAct(LR.O.find(x=>x.k==='pzgrd'));F(/Officer/.test(ov.innerHTML),'guard talk');pzGuardQ(0);F(/release date/.test(ov.innerHTML),'guard release');ovHide();
 const nice=p.im.findIndex(x=>x.w>.4),mean=p.im.findIndex(x=>x.w<-.4);o.ws=p.im.map(x=>x.w);
 if(nice>=0){for(let k=0;k<6;k++)pzDo(nice,'friend');o.niceRel=p.im[nice].rel}
 const t=p.im.findIndex((x,i)=>i!==nice);for(let k=0;k<3;k++)pzDo(t,'enemy');o.trashRel=p.im[t].rel;F(p.im[t].rel<=-4,'trash talk did not make an enemy');
 pzTalk(0);F(/💬 Talk/.test(ov.innerHTML)&&/Fight/.test(ov.innerHTML)&&/Crime/.test(ov.innerHTML),'talk options');{const m_=ov.innerHTML.match(/pzTalkM\((\d+)\)/);if(m_){pzTalkM(+m_[1])}F(/Be friendly/.test(ov.innerHTML)&&/Become enemies/.test(ov.innerHTML)&&/Chat/.test(ov.innerHTML),'friendly / enemies inside Talk')};ovHide();
 lrAct(LR.O.find(x=>x.k==='pzinm'));F(/Talk/.test(ov.innerHTML),'inmate talk via walk');ovHide();
 }catch(e){o.err=e.message+' '+(e.stack||'').slice(0,300)}return o},j);
const ok=!r.err&&!r.f.length;console.log(JSON.stringify({ok,...r}));await b.close();process.exit(ok?0:1)})();
