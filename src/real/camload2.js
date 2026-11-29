// CAM SAVE WITH MISSING ROSTERS (Tyler 2026-11-29): the Mac's copy of Cameron Nugent lost its rosters, so tapping him did nothing. Tapping him now
// opens the Divisional Round overtime vs Detroit (21-21, coin toss) from the full save built into the private game; done only once it works.
const H=require('/home/claude/real/h.js'),fs=require('fs');const D='/home/claude/specs/cam-after-ot/';
(async()=>{const {b,pg}=await H.open({file:process.env.F});const docs={};for(const f of fs.readdirSync(D)){const o=JSON.parse(fs.readFileSync(D+f,'utf8'));docs[f.replace('.json','').replace(/@/g,'~')]=o.data||o}
const r=await pg.evaluate(async(docs)=>{const o={};try{const fake={doc:k=>({get:async()=>docs[k]?{exists:true,data:docs[k]}:{exists:false}})};
 const full=await cdGet2(fake,'slot6');const raw=JSON.parse(JSON.stringify(full));raw.ro={};raw.otfx3=1;   // the broken copy: no rosters, and the old restore already marked "done"
 S=mig(raw);SLOT=6;o.noro=!!S._noro;hub();await new Promise(r=>setTimeout(r,4000));
 const ov=(document.getElementById('ov')||{}).innerText||'';o.name=S&&S.name;o.rosters=S&&Object.keys(S.ro||{}).filter(k=>/^h\./.test(k)).length;o.ot=g&&g.ot;o.score=g&&g.s;o.opp=g&&g.o&&g.o.n;o.toss=/coin toss/i.test(ov);o.done=S&&S.otfx4;
 o.ok=o.noro&&o.name==='Cameron Nugent'&&o.rosters>=32&&o.ot===1&&o.toss&&o.done===1;
 }catch(e){o.err=e.message+' '+e.stack.slice(0,200)}return o},docs);console.log(JSON.stringify(r));await b.close()})();
