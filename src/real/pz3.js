// PRISON v2.1/v3 (fight = the scheduled daily fight with join/ignore; roll call from the 6 AM clock, then 'Roll call is over')
// PRISON v2.1 (Tyler 2026-11-30): prisoner-vs-prisoner brawl plays out and a guard breaks it up; enemies plant contraband / snitch
// (cell searched) and a friend can warn you; roll call lines everyone up, you at your door = fine, missing twice = write-up.
const H=require('/home/claude/real/h.js'),fs=require('fs');
(async()=>{const {b,pg,errs}=await H.open({file:process.env.F,w:390,h:844});const j=fs.readFileSync('/home/claude/specs/simothy-2037.json','utf8');
const r=await pg.evaluate(async(j)=>{const o={f:[]};const F=(c,m)=>{if(!c)o.f.push(m)};try{S=mig(JSON.parse(j));save=()=>{};HM='';hub();ovHide();crJail(400,0);hub();
 const p=pzEns(),Z=p.pz;
 // brawl: make two prisoners hate each other, force one
 Z.im.forEach(x=>{x.out=true});Object.keys(Z.rr).forEach(k=>Z.rr[k]=0);Z.rr['0_1']=-6;F(JSON.stringify(pzzPair(Z))==='[0,1]','pair picking');
 p.hr=12;p.mn=30;Z.df={dn:pzDn(p),t:750,a:Z.im[0].n,b:Z.im[1].n,done:0};pzWalk('cell');await new Promise(r=>setTimeout(r,700));F(!!LR.brawl&&LR.brawl.hold,'no fight started (with a join/ignore choice)');o.fightDlg=(document.getElementById('ov')||{}).innerText.slice(0,500);F(/Jump in/.test(o.fightDlg)&&/Ignore/.test(o.fightDlg),'no join/ignore choice');pztIgnore();
 for(let k=0;k<400&&LR.brawl;k++)lrTick(.05);F(!LR.brawl,'brawl never ended');F(Z.log.some(l=>/beat/.test(l.t)),'no brawl result');pzExit();
 // enemy plot: a smart enemy plants a shiv; a friend warns
 Z.im[2].rel=-6;Z.im[2].per='smart';Z.im[3].rel=6;Z.pbox={};const rr2=Math.random;Math.random=()=>.01;Z.ld=-5;pzDay();Math.random=rr2;F(Z.pbox.shiv>=1||Z.log.some(l=>/searched your cell|found/.test(l.t)),'enemy did nothing');o.plantLog=Z.log.slice(0,4).map(l=>l.t);
 // roll call: at your door = fine; away twice = warning, then write-up
 const tot0=p.tot;for(const at of [true,false,false]){Z.evd=null;Z.df=null;p.hr=6;p.mn=0;pzWalk('cell');await new Promise(r=>setTimeout(r,700));F(!!LR.roll,'no roll call at 6:00');if(at){LR.p.x=LR.roll.me[0];LR.p.z=LR.roll.me[1]}else{LR.p.x=LR_B.x2-3;LR.p.z=LR_B.zf-2}for(let k=0;k<700&&LR.roll;k++){if(at){LR.p.x=LR.roll.me[0];LR.p.z=LR.roll.me[1]}else{LR.p.x=LR_B.x2-3;LR.p.z=LR_B.zf-2}lrTick(.05)}F(!LR.roll,'roll call never ended');F(/Roll call is over/.test((document.getElementById('crtoast')||{}).innerText||''),'no "roll call is over" message');pzExit()}
 o.rcMiss=Z.rcMiss;o.log=Z.log.slice(0,3).map(l=>l.t);F(Z.rcMiss===2&&p.tot>tot0,'missing roll call had no consequence');F(Z.log.some(l=>/checked you off/.test(l.t)),'being at the door not recognized');
 }catch(e){o.err=e.message+' '+(e.stack||'').slice(0,400)}o.ok=!o.err&&!o.f.length;return o},j);r.pageErrors=errs.filter(e=>!/ERR_FAILED/.test(e)).slice(0,3);if(r.pageErrors.length)r.ok=false;console.log(JSON.stringify(r));await b.close();process.exit(r.ok?0:1)})();
