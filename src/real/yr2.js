// Every way to start a career begins in the right year (Tyler 2026-11-16: "check if pro starts in the wrong year sometimes. check if
// playing as an existing college QB starts in the right year"). Each mode is started in a fresh world; the year shown must be 2026
// for existing pro / free-agent / existing college QB, 2022 for a new high-school career; and a takeover played one season is 2027.
const H=require('/home/claude/real/h.js');
(async()=>{const out={};for(const mode of ['hs','pro','fa','col']){const {b,pg,errs}=await H.open({file:process.env.YR_FILE});
 await pg.evaluate(()=>{window.confirm=()=>true;window.alert=()=>{};localStorage.clear();SLOT=5;newC()});await new Promise(r=>setTimeout(r,800));
 if(mode==='pro')await pg.evaluate(()=>tkStart());if(mode==='col')await pg.evaluate(()=>tcStart());if(mode==='fa')await pg.evaluate(()=>tkStart());await new Promise(r=>setTimeout(r,1500));
 out[mode]=await pg.evaluate(async(mode)=>{const o={};try{save=()=>{};
  if(mode==='pro'){const e=tkList()[0];tkGo(e.i);ovHide()}
  if(mode==='fa'){const L=faqList();o.n=L.length;if(L.length){faqGo(encodeURIComponent(L[0].n));faqSign(0)}ovHide()}
  if(mode==='col'){const L=tcList();o.n=L.length;tcGo?tcGo(0):null;ovHide()}
  if(mode==='hs'){try{if(!S||!S.T){start()}}catch(e){}}o.stage=S&&S.stage;o.year=yrN();hub();const t=ui.innerText;o.menuYear=(t.match(/20\d\d/g)||[]).slice(0,4);
  if(mode==='col'){let g=0;while(g++<60){const e=cevt();if(e.t=='reg'||e.t=='cc'||e.t=='cfp')csim(e);else if(e.t=='bye'||e.t=='cfpbye'){try{cWeek(null)}catch(x){}}else break;try{hub()}catch(x){}}o.colEvt=cevt().t;try{colNext()}catch(e){o.cn=e.message}o.after1=yrN();o.stage2=S.stage}
  if(mode==='pro'||mode==='fa'){let g=0;while(g++<60){const e=pevt();if(e.t=='pro'||e.t=='pp'||e.t=='pbw')psim(e);else if(e.t=='reg'||e.t=='cc'||e.t=='cfp'){try{csim?csim(e):simUser()}catch(x){break}}else if(e.t=='bye')pWeek(null);else if(e.t=='ppbye')ppAdv(0);else break;hub()}try{if(!S.psum)mkPsum()}catch(e){}try{pNext()}catch(e){o.pn=e.message}o.after1=yrN()}
 }catch(e){o.err=e.message+' | '+(e.stack||'').split('\n')[1]}return o},mode);await b.close()}
 console.log(JSON.stringify(out,null,1))})();
