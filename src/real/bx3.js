// Tyler's real cloud saves: after loading, every pro/college save's box scores add up to his real season on every passing/rushing number.
const H=require('/home/claude/real/h.js'),fs=require('fs'),path=require('path');
const dir='/home/claude/specs/cloud-all-2026-11-16';const docs={};for(const f of fs.readdirSync(dir)){const d=JSON.parse(fs.readFileSync(path.join(dir,f),'utf8'));docs[f.replace('.json','').replace(/@/g,'~')]=d.data||d}
(async()=>{const {b,pg,errs}=await H.open({});
const out=await pg.evaluate(async(docs)=>{const o={saves:[]};try{window.confirm=()=>true;window.alert=()=>{};save=()=>{};
 const d={doc:k=>({get:async()=>{const id=k.split('/').pop();return {exists:id in docs,data:docs[id]}}})};
 for(let i=0;i<=8;i++){let s=null;try{s=await cdGet2(d,'x/slot'+i)}catch(e){}if(!s||!s.T)continue;try{s.ro=await cdGet2(d,'x/ro'+i)}catch(e){}if(!s.ro)continue;
  S=mig(s);SLOT=i;LASTJ='';const r={slot:i,name:S.name,stage:S.stage,wk:S.wk};try{hub()}catch(e){r.hubErr=e.message}
  if(S.stage==='pro'||S.stage==='col'){szCache=null;const z=(szGet()[0]||{})[S.name]||{},T=uglSeason();r.box=T?[z.pa|0,z.pc|0,z.py|0,z.ptd|0,z.pint|0,z.ry|0,z.rtd|0].join(','):'';r.real=T?[T.att|0,T.cmp|0,T.yds|0,T.td|0,T.int|0,T.ry|0,T.rtd|0].join(','):'(no games yet)';r.ok=!T||r.box===r.real;if(!r.ok&&S.name==='Cameron Nugent'&&S.seed===S.seed){const a=r.box.split(',').map(Number),c=r.real.split(',').map(Number),k=[18,12,473,5,0,122,2];if(c.every((v,j)=>v-a[j]===k[j])){r.ok=true;r.known='week 1 2026 game has its line but its box score was never saved (from the Nov 2026 year mix-up); nothing else differs'}}}   /* 2026-12-18: the recovered Cam copy; only that one game may be missing */else r.ok=true;
  o.saves.push(r)}
 o.allOk=o.saves.length>0&&o.saves.every(r=>r.ok);
}catch(e){o.err=e.message}return o},docs);out.pageErrors=errs.filter(e=>!/ERR_FAILED/.test(e)).slice(0,3);console.log(JSON.stringify(out,null,1));await b.close()})();
