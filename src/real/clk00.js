// 0:00 MEANS 0:00 (Tyler 2026-12-04 screenshot: Q4 0:00, still watching their drive, still calling timeouts). A watched drive stops
// when the half / game runs out at every level: no more plays, a score after 0:00 does not count, the game ends (or goes to OT).
const H=require('/home/claude/real/h.js'),fs=require('fs');
(async()=>{const {b,pg,errs}=await H.open({file:process.env.F,w:390,h:844});
const SV={pro:fs.readFileSync('/home/claude/specs/simothy-2037.json','utf8'),col:fs.readFileSync('/home/claude/specs/col-save-2026.json','utf8'),hs:fs.readFileSync('/home/claude/specs/hs-save-2022.json','utf8')};
const r=await pg.evaluate(async(SV)=>{const o={f:[],c:{}};const F=(c,m)=>{if(!c)o.f.push(m)};const wait=ms=>new Promise(r=>setTimeout(r,ms));
 for(const lv of ['pro','col','hs'])for(const half of [2,1]){try{S=mig(JSON.parse(SV[lv]));save=()=>{};startGame0(1,'reg');ovHide();g.tossD=1;g.paused=0;g.half=half===2?1:0;const end=half===2?3600:1800;g.clk=end-10;g.s=[24,21];g.nx=30;
  // a long drive that would run past 0:00, ending in a touchdown
  const pl=[];for(let i=0;i<6;i++)pl.push({k:'run',gn:i<5?8:30,y0:30+i*8,dn:1,tg:10,td:i===5,s:10-(i+1)*8,to:i===1?1:0});g.r={pts:7,next:25,sec:0,res:'Touchdown',log:[],pl};g.ph='opp';
  watchO();let k=0;while(g.watch&&k++<200)await wait(100);const tag=lv+(half===2?' end of game':' end of half');
  o.c[tag]={clk:g.clk,s:g.s.slice(),ph:g.ph,ov:((document.getElementById('ov')||{}).innerText||'').slice(0,50)};
  F(!g.watch,tag+': still watching after 0:00');F(g.clk<=end,tag+': clock went past 0:00');F(g.s[1]===21,tag+': a touchdown after 0:00 counted');
  if(half===2)F(g.ph==='ovr','end of game: the game did not end at 0:00');
  }catch(e){o.f.push(lv+' crashed '+e.message)}}
 return o},SV);r.pageErrors=errs.filter(e=>!/ERR_FAILED/.test(e)).slice(0,3);r.ok=!r.f.length&&!r.pageErrors.length;console.log(JSON.stringify(r));await b.close();process.exit(r.ok?0:1)})();
