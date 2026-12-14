// seal2 twin: run the seal on a save, then run it again on the seal-processed save (Tyler 2026-12-14). Second run must add/restore 0.
const H=require('/home/claude/real/h.js'),fs=require('fs');
(async()=>{const {b,pg}=await H.open({});
const j=fs.readFileSync('/tmp/claude-0/-home-claude/c57e6934-02ef-509f-85a1-506e72ebaaa1/scratchpad/saveX.json','utf8');
const r=await pg.evaluate(async(j)=>{const out={};try{
 let s=await readCode(j);S=s;SLOT=1;LASTJ='';S=mig(S);
 const run=()=>{const r=sealCheck(S);return {restored:r.restored,added:r.added}};
 out.first=run();out.second=run();
 const j2=JSON.stringify(S);S=mig(JSON.parse(j2));
 out.reloadFirst=run();out.reloadSecond=run();
}catch(e){out.err=e.message}return out},j);
console.log(JSON.stringify(r));await b.close()})();
