// SUB-OUT RULES, EXACT (Tyler 2026-12-05): "up by 35 with 5:00 in the 3rd or after. Up by 31 with 10:00 in the 4th. Up by 28 with
// 5:00 left [changed same day: 5:25]. Up by 20 with 4:00 left, and 17 with 2:30 left" (+ the existing: down 35 in the second half, the coach pulls you).
// Each rule at its exact moment, one second before it, and one point short. Plus the running back hears it as a running back.
const H=require('./h.js');(async()=>{const {b,pg,errs}=await H.open({file:process.env.F,w:390,h:844});const F=[];const ok=(c,m)=>{if(!c)F.push(m)};
const run=(pos,cases)=>pg.evaluate((pos,cases)=>{localStorage.clear();window.alert=()=>{};window.confirm=()=>true;SLOT=3;S=null;newC();if(pos==='RB')posPick('RB');csGo();try{if(LR)lrExit()}catch(e){}save=()=>{};
 return cases.map(([d,clk])=>{startGame0(1,'reg');ovHide();g.clk=clk;g.s=d>=0?[d,0]:[0,-d];let said='';const _t=talk;talk=function(w,nm,line){said=line;return _t.apply(this,arguments)};try{subReq()}catch(e){said='ERR '+e.message}talk=_t;return {d,clk,yes:!/Absolutely not/.test(said)&&!/^ERR/.test(said),said}})},pos,cases);
const C=[ // [lead, game clock elapsed of 3600, expected]
 [35,2400,1],[35,2399,0],[34,2400,0],            // 35 from 5:00 left in the 3rd
 [31,3000,1],[31,2999,0],[30,3000,0],            // 31 with 10:00 left
 [28,3275,1],[28,3274,0],[27,3275,0],            // 28 with 5:25 left
 [20,3360,1],[20,3359,0],[19,3360,0],            // 20 with 4:00 left
 [17,3450,1],[17,3449,0],[16,3450,0],            // 17 with 2:30 left
 [-35,1800,1],[-35,1799,0],[-34,3000,0],         // down 35 in the second half
 [32,3600-368,1]];                                // Tyler's old case: up 32 with 6:08 left
for(const pos of ['QB','RB']){const r=await run(pos,C.map(c=>[c[0],c[1]]));r.forEach((x,i)=>ok(x.yes===!!C[i][2],pos+' lead '+x.d+' at '+Math.floor((3600-x.clk)/60)+':'+String((3600-x.clk)%60).padStart(2,'0')+' left should be '+(C[i][2]?'ALLOWED':'refused')+': "'+x.said+'"'));
 if(pos==='RB'){ok(r.every(x=>!/quarterback/i.test(x.said)),'a running back must never hear "quarterback" '+JSON.stringify(r.map(x=>x.said)));}}
const pe=errs.filter(e=>!/ERR_FAILED|favicon|ERR_INTERNET|net::/.test(e));if(pe.length)F.push('page errors '+pe.slice(0,3).join(' | '));
console.log(JSON.stringify({F},null,1));console.log(F.length?'FAIL sub1':'PASS sub1');await b.close();process.exit(F.length?1:0)})().catch(e=>{console.log('crash',e);console.log('FAIL sub1');process.exit(1)});
