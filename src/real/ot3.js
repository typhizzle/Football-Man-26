// OVERTIME v3 (Tyler 2026-11-30/12-01): every rule at every level, driven through the real game functions.
// PRO: toss → kickoff; both teams get the ball once; match or beat; then next score wins; defensive score ends it; regular season
//      one 10:00 period → tie; playoffs 15:00 periods, a drive carries into the next period, between drives = new kickoff.
// COLLEGE: from the 25, alternate who goes first each round, 2nd OT TD must go for 2, 3rd OT on 2-point tries; def TD ends it.
// HIGH SCHOOL: trade drives from the 10, no forced 2-point rule; def TD ends it. ALL: their possessions are watchable.
const H=require('/home/claude/real/h.js'),fs=require('fs');
(async()=>{const {b,pg,errs}=await H.open({file:process.env.F,w:390,h:844});
const SV={pro:fs.readFileSync('/home/claude/specs/simothy-2037.json','utf8'),col:fs.readFileSync('/home/claude/specs/col-save-2026.json','utf8'),hs:fs.readFileSync('/home/claude/specs/hs-save-2022.json','utf8')};
const r=await pg.evaluate(async(SV)=>{const o={f:[],sc:{}};const F=(c,m)=>{if(!c)o.f.push(m)};
 const ovT=()=>{const v=document.getElementById('ov');return v&&v.style.display!=='none'?v.innerText:''};
 const over=()=>g.ph==='ovr';
 // ---- helpers that play a possession the way the game ends it ----
 const H={
  start(lv,kind,first){S=mig(JSON.parse(SV[lv]));save=()=>{};HM='';try{hub()}catch(e){}ovHide();startGame0(1,kind);ovHide();g.tossD=1;g.paused=0;g.s=[21,21];g.ph='pre';g.clk=3600;g.half=1;chk(0);
   if(lv==='pro'){F(/coin toss/i.test(ovT()),lv+' '+kind+': no OT coin toss');g.otf=first;otPoss();if(first===0){F(/kick off/i.test(ovT()),'pro: no kickoff to you');ovHide();otGo(0,1)}}
   else{F(/coin toss/i.test(ovT()),lv+': no OT coin toss');otPick(first)}},
  td(){g.out={k:'td'};after()},xp(ok=1){F(/Extra point/.test(ovT()),'no extra point choice after a TD ('+ovT().slice(0,60)+')');ovHide();if(ok)g.s[0]++;drvEnd(25,ok?'Touchdown, extra point good':'Touchdown, extra point no good')},
  two(ok){ovHide();two();g.out=ok?{k:'td'}:{k:'play',y:g.y};after()},fg(){g.s[0]+=3;drvEnd(25,'Field goal')},punt(){drvEnd(80,'Punt')},p6(){g.out={k:'p6'};after()},safe(){g.out={k:'safe'};after()},
  opp(pts,res,extra){F(/Watch drive/.test(ovT()),'their possession is not watchable (no Watch drive) at '+g.s.join('-'));g.r=Object.assign({pts,res:res||'x',next:25,sec:g.lv==='pro'?Math.max(0,3600-g.clk-150):0,log:[],pl:[]},extra||{});applyO()}};
 const R=(nm,fn)=>{try{fn()}catch(e){o.f.push(nm+' crashed: '+e.message+' '+(e.stack||'').split('\n')[1])}o.sc[nm]=g.s.join('-')+(over()?' FINAL':' live')};
 // ================= PRO =================
 R('P1 you TD+XP, they TD+XP, then your FG wins',()=>{H.start('pro','reg',0);F(g.y>=6&&g.y<=70,'kickoff spot '+g.y);H.td();H.xp();F(!over(),'P1 game ended after a first-possession TD');H.opp(7,'Touchdown');F(!over(),'P1 ended when they matched');F(g.otH.length===2,'P1 possessions');H.fg();F(over()&&g.s[0]===31&&g.s[1]===28,'P1 your FG did not win it')});
 R('P2 you TD+XP, they TD + 2 = they win',()=>{H.start('pro','reg',0);H.td();H.xp();H.opp(8,'Touchdown · 2-point try good');F(over()&&g.s[1]===29,'P2')});
 R('P3 you FG, their TD walks off (6, no PAT)',()=>{H.start('pro','reg',0);H.fg();F(!over(),'P3 ended after first FG');H.opp(6,'Touchdown');F(over()&&g.s[1]===27,'P3')});
 R('P4 FG / FG, then next score wins',()=>{H.start('pro','reg',0);H.fg();H.opp(3,'Field goal');F(!over(),'P4 ended at 24-24');H.punt();F(!over(),'P4 a punt ended it');H.opp(3,'Field goal');F(over()&&g.s[1]===27,'P4 sudden death')});
 R('P5 pick-six on the first possession ends it',()=>{H.start('pro','reg',0);H.p6();F(over()&&g.s[1]===27,'P5')});
 R('P5b safety on the first possession ends it',()=>{H.start('pro','reg',0);H.safe();F(over()&&g.s[1]===23,'P5b')});
 R('P6 they TD+XP first, your TD must kick, tie goes on',()=>{H.start('pro','reg',1);F(/Watch drive/.test(ovT()),'P6 their first possession not watchable');H.opp(7,'Touchdown');F(/kick off/i.test(ovT()),'P6 no kickoff after their TD');ovHide();otGo(0,1);H.td();F(!over(),'P6 your TD down 1 ended it');H.xp();F(!over()&&g.s[0]===28&&g.s[1]===28,'P6 tie should continue');F(/Watch drive|kick/i.test(ovT()),'P6 nothing next')});
 R('P7 their FG first, your TD walks off',()=>{H.start('pro','reg',1);H.opp(3,'Field goal');ovHide();otGo(0,1);H.td();F(over()&&g.s[0]===27&&g.s[1]===24,'P7 walk-off')});
 R('P8 their FG first, you punt → they win',()=>{H.start('pro','reg',1);H.opp(3,'Field goal');ovHide();otGo(0,1);H.punt();F(over()&&g.s[1]===24,'P8')});
 R('P9 regular season: 10:00 runs out tied = tie',()=>{H.start('pro','reg',0);F(g.clk===3000,'P9 reg OT should be 10:00 (clk '+g.clk+')');g.clk=3600;g.out={k:'play',y:g.y+3};after();F(over()&&g.s[0]===g.s[1],'P9 tie')});
 R('P10 playoffs: clock runs out in your drive → it carries into OT2',()=>{H.start('pro','pp',0);F(g.clk===2700,'P10 playoff OT should be 15:00');g.clk=3600;g.out={k:'play',y:g.y+3};after();F(!over()&&g.otp===2&&g.clk===2700&&g.otH.length===0,'P10 drive did not carry into OT period 2 (otp '+g.otp+' clk '+g.clk+')')});
 R('P11 playoffs: period ends between drives → kickoff',()=>{H.start('pro','pp',0);H.fg();H.opp(3,'Field goal');g.clk=3600;H.punt();F(!over()&&/End of overtime period 1/.test(ovT())&&/Kickoff/.test(ovT()),'P11 no new-period kickoff ('+ovT().slice(0,80)+')')});
 R('P12 playoffs: their drive runs past the period, then they score = win',()=>{H.start('pro','pp',0);H.fg();g.clk=3500;H.opp(3,'Field goal',{used:400});F(!over()&&g.otp===2&&g.clk===3000,'P12 period roll (otp '+g.otp+' clk '+g.clk+')');H.punt();H.opp(3,'Field goal');F(over()&&g.s[1]===27,'P12 next score wins')});
 R('P13 save in OT and resume keeps the possessions',()=>{H.start('pro','reg',0);H.fg();gsnap();const sv=JSON.parse(JSON.stringify(S.gsave));F(sv.ot3&&sv.ot3.otH.length===1,'P13 ot state not saved');S.gsave=sv;resumeG();F(g.otv===3&&g.otH.length===1&&!over()&&/Watch drive/.test(ovT()),'P13 resume');H.opp(6,'Touchdown');F(over()&&g.s[1]===27,'P13 walk-off after resume')});
 R('P14 old OT save (tied) restarts OT with a coin toss',()=>{H.start('pro','reg',0);const sv={...S.gsave||{},oi:g.oi,kind:'reg',s:[21,21],clk:3600,y:25,dn:1,tg:10,ot:1,otn:0,otf:0,opp:0,to:[2,2],st:g.st,stage:'pro'};delete sv.ot3;S.gsave=sv;resumeG();o.p14=ovT().slice(0,120);o.p14b=[g.ot,g.otv,g.ph,g.clk];F(/coin toss/i.test(ovT()),'P14 no toss')});
 // ================= COLLEGE =================
 R('C1 college: start at the 25, alternate, 2nd OT must go for 2, walk-off',()=>{H.start('col','reg',1);F(g.nx===75,'C1 they should start at your 25 (nx '+g.nx+')');H.opp(7,'Touchdown · extra point good');F(g.y===75,'C1 you should start at their 25 (y '+g.y+')');H.td();F(/Extra point/.test(ovT()),'C1 1st OT TD should allow a kick');H.xp();F(!over()&&g.otH.length===2,'C1 tied after OT1');
  // OT2: you go first now
  F(g.otPos===0,'C1 OT2 should start with you (alternating)');H.td();F(!/Extra point/.test(ovT())&&/must go for 2/.test(ovT()),'C1 2nd OT TD must go for 2');H.two(true);F(!over()&&g.s[0]===36,'C1 2-pt good');F(/Watch drive/.test(ovT()),'C1 their OT2 possession not watchable');H.opp(6,'Touchdown · 2-point try failed');F(over()&&g.s[0]===36&&g.s[1]===34,'C1 you win OT2');o.c1=g.s.join('-')});
 R('C2 college 3rd OT: 2-point tries only',()=>{H.start('col','reg',0);H.fg();H.opp(3,'Field goal');H.opp?0:0;F(g.otPos===1||g.otPos===0,'C2');
  // round 2 (they go first)
  H.opp(3,'Field goal');F(g.otPos===0,'C2 your OT2');H.fg();F(!over()&&g.otH.length===4,'C2 tied after OT2');
  // OT3: you first, a 2-point try from the 3
  F(g.two&&g.y===97,'C2 OT3 should be a 2-point try (two '+g.two+' y '+g.y+')');g.out={k:'td'};after();F(!over()&&g.s[0]===29,'C2 your 2-pt');F(/Watch drive/.test(ovT()),'C2 their 2-pt try not watchable');H.opp(0,'Two-point try failed');F(over()&&g.s[0]===29&&g.s[1]===27,'C2 you win in OT3')});
 R('C3 college: pick-six on your first possession ends it',()=>{H.start('col','reg',0);H.p6();F(over()&&g.s[1]===27,'C3')});
 R('C4 college + HS: their OT drives never punt, never run out of time, start at the right spot',()=>{for(const lv of ['col','hs']){H.start(lv,'reg',0);H.punt();let bad=[];for(let k=0;k<300;k++){g.otH=[{t:0,p:0}];const d=otOppDrive();if(d.res==='Punt'||d.res==='Time expired'||(d.pl[0]&&Math.round(d.pl[0].y0)!==(lv==='col'?75:90)))bad.push(d.res+'@'+(d.pl[0]&&d.pl[0].y0))}F(!bad.length,'C4 '+lv+' bad drives: '+bad.slice(0,5).join(', '))}});
 R('C5 college/HS: no punting in overtime',()=>{for(const lv of ['col','hs']){H.start(lv,'reg',0);g.dn=4;g.tg=8;pre();F(!document.querySelector('button[onclick="punt()"]'),lv+' a Punt button is showing in OT');punt();F(/No punts in overtime/.test(ovT())&&g.otH.length===0,lv+' a punt was allowed in OT')}});
 // ================= HIGH SCHOOL =================
 R('H1 high school: from the 10, no forced 2, trade until it breaks',()=>{H.start('hs','reg',0);F(g.y===90,'H1 you should start at their 10 (y '+g.y+')');H.td();H.xp();H.opp(7,'Touchdown');F(!over(),'H1');F(g.otPos===1,'H1 round 2 should start with them');F(g.nx===90,'H1 they start at your 10');H.opp(7,'Touchdown');H.td();F(/Extra point/.test(ovT()),'H1 2nd OT TD must still allow a kick (no forced 2 in HS)');H.xp();F(!over()&&g.otH.length===4,'H1 tied after 2 rounds');H.fg();H.opp(0,'Interception');F(over()&&g.s[0]===38,'H1 HS winner')});
 R('H2 high school: pick-six ends it',()=>{H.start('hs','reg',1);H.opp(7,'Touchdown');H.p6();F(over()&&g.s[1]===34,'H2')});
 // ================= END OF REGULATION =================
 R('R1 regulation: 0:00 with a lead ends the game',()=>{S=mig(JSON.parse(SV.pro));save=()=>{};startGame0(1,'reg');ovHide();g.tossD=1;g.s=[24,21];g.half=1;g.clk=3598;pre();ovHide();g.clk=3600;g.out={k:'play',y:g.y+4};after();F(over(),'R1 game did not end at 0:00')});
 R('R2 regulation: their drive with 10 s left stops at 0:00',()=>{S=mig(JSON.parse(SV.pro));save=()=>{};startGame0(1,'reg');ovHide();g.tossD=1;g.s=[24,21];g.half=1;g.clk=3590;g.nx=30;oppBall();const n=(g.r.pl||[]).length;F(n<=3,'R2 their drive kept going after 0:00 ('+n+' plays)');applyO();F(over(),'R2 game did not end')});
 return o},SV);
r.pageErrors=errs.filter(e=>!/ERR_FAILED/.test(e)).slice(0,5);r.ok=!r.f.length&&!r.pageErrors.length;console.log(JSON.stringify(r,null,1));await b.close();process.exit(r.ok?0:1)})();
