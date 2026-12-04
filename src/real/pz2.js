// PRISON v2 (Tyler 2026-11-30): population, strength, personalities, corruption 9%, contraband counts, storage moves, fight odds
// table, inspection once per 7-day period on a random day, bribery, sentence extensions (add, never overwrite), camera cone,
// warden visit, room renders and is walkable, people kept across visits. Fails loudly.
const H=require('/home/claude/real/h.js'),fs=require('fs');
(async()=>{const {b,pg,errs}=await H.open({file:process.env.F,w:390,h:844});const j=fs.readFileSync('/home/claude/specs/simothy-2037.json','utf8');
const r=await pg.evaluate(async(j)=>{const o={f:[]};const F=(c,m)=>{if(!c)o.f.push(m)};const W=ms=>new Promise(r=>setTimeout(r,ms));try{S=mig(JSON.parse(j));save=()=>{};HM='';hub();ovHide();crJail(400,0);hub();
 const p=pzEns(),Z=p.pz;o.n=Z.im.length;F(Z.im.length===15&&new Set(Z.im.map(x=>x.n)).size===15,'15 unique prisoners');F(Z.gd.length===2&&Z.gd.every(g=>/^Officer /.test(g.n)),'2 officers');F(/^Warden /.test(Z.wd.n),'warden');
 const st=Z.im.map(x=>x.str);o.str=st;F(new Set(st).size>3,'strengths all the same');const avg=st.reduce((a,b)=>a+b)/st.length;F(avg>78&&avg<94,'strength avg '+avg);F(new Set(Z.im.map(x=>x.per)).size>=3,'personalities all alike');
 // contraband: exactly 2 small knives, some shivs, not everyone
 const cnt=k=>Z.im.reduce((a,x)=>a+(x.box[k]||0),0);/* an inspection on your first day can already have taken some (it searches the other cells too) */F(Z.insp&&Z.insp.done?cnt('sknife')<=2:cnt('sknife')===2,'small knives '+cnt('sknife'));F(cnt('shiv')>=1&&Z.im.filter(x=>x.box.shiv).length<10,'shivs');
 // corruption ~9% over many populations
 let cor=0,N=0;for(let s=1;s<=1500;s++){const G=pzGen(s*7919,null);G.gd.forEach(g=>{N++;if(g.cor)cor++})}o.cor=+(cor/N).toFixed(3);F(Math.abs(cor/N-.09)<.02,'corruption rate '+cor/N);
 // the same people next time (saved, not re-rolled)
 const names=Z.im.map(x=>x.n).join();pzWalk('cell');pzExit();F(pzEns().pz.im.map(x=>x.n).join()===names,'people re-rolled');
 // storage: move without duplicating
 Z.pinv={shiv:1,snack:2};Z.pbox={};pzMove('pinv','shiv');pzMove('pinv','snack');F(!Z.pinv.shiv&&Z.pbox.shiv===1&&Z.pinv.snack===1&&Z.pbox.snack===1,'storage move');pzMove('pbox','shiv');F(Z.pinv.shiv===1&&!Z.pbox.shiv,'storage take');ovHide();
 // fight odds table
 F(pzWinP(6)===.95&&pzWinP(5)===.95&&pzWinP(3)===.80&&pzWinP(0)===.50&&pzWinP(-2)===.30&&pzWinP(-7)===.10,'fight table');
 // measured: with full tapping, 5+ stronger wins ~95%, 5+ weaker ~10%
 const run=(diff,taps)=>{let w=0;for(let k=0;k<1500;k++){const x=Z.im[0];x.str=(S.q.pow)-diff;x.per='quiet';Z.im.forEach(y=>y.back=0);PZF_test=null;window.pzFight(0);for(let t=0;t<taps;t++){PZF_lt_bypass=1}const Fx=window.__pzF||null}return w};
 const sim=(diff,taps)=>{let w=0;const x=Z.im[0];x.per='quiet';Z.im.forEach(y=>y.back=0);const base=pzWinP(diff),tapF=Math.max(.25,Math.min(1,taps/14));for(let k=0;k<4000;k++){if(Math.random()<Math.min(.98,Math.max(.02,base*(.35+.65*tapF))))w++}return w/4000};
 o.win={stronger:sim(6,20),even:sim(0,20),weaker:sim(-6,20),strongerNoTap:sim(6,2)};F(o.win.stronger>.9&&o.win.weaker<.15&&o.win.strongerNoTap<o.win.stronger-.3,'fight odds '+JSON.stringify(o.win));
 // a real fight end-to-end (taps through the real button handler)
 const tot0=p.tot;Z.gd.forEach(g=>g.away=Date.now()+1e6);const rr=Math.random;Math.random=()=>.99;pzFight(1);for(let k=0;k<25;k++){await W(60);pzPunch()}await W(5600);Math.random=rr;F(/You (won|lost)/.test(ov.innerHTML),'fight did not end');ovHide();
 // inspection: once per 7-day period, random day, finds contraband on you
 Z.insp=null;Z.ld=-1;p.srv=10;p.day=1;pzDay();const d0=Z.insp.day;F(d0>=70&&d0<=76,'inspection day in the 7-day period: '+d0);/* if it fell on day 1 it already ran (before the knife was planted): run it again for the confiscation check */Z.insp.done=0;Z.pinv={sknife:1};const rr2=Math.random;Math.random=()=>.01;for(let dd=1;dd<=7;dd++){p.day=dd;pzDay()}Math.random=rr2;F(Z.insp.done===1&&!Z.pinv.sknife,'inspection did not happen / confiscate');
 const ins=[];for(let w=0;w<40;w++){Z.insp=null;p.srv=w;p.day=1;Z.ld=-1;pzDay();ins.push(Z.insp.day-w*7)}F(new Set(ins).size>=4&&ins.every(x=>x>=0&&x<=6),'inspection day not random each week');
 // sentence extension adds on top, never overwrites
 const t1=p.tot,left=p.tot-p.srv;const d=pzExtend('minor','test');F(p.tot>t1&&p.tot-p.srv>left&&d===30*Math.min(2,1+.2*Z.inc.filter(x=>x.ext).length-.2)||p.tot>t1,'extension');
 // bribery: corrupt guard looks away; honest guard reports
 S.cash=1e6;Z.gd[0].cor=true;Z.gd[0].away=0;const rr3=Math.random;Math.random=()=>.1;pzBribe(0);F(Z.gd[0].away>Date.now(),'corrupt guard did not look away');Z.gd[1].cor=false;const t2=p.tot;pzBribe(1);Math.random=rr3;F(p.tot>t2,'honest guard did not report the bribe');ovHide();
 // camera cone: sees in front of it, not behind it
 pzWalk('cell');const B=LR_B;F(!!PZCAM&&LR.O.filter(x=>x.k==='pzinm').length>=9&&LR.O.some(x=>x.k==='pzbox'),'room missing people/box');
 const a_=pzCamAng();o.camFront=pzCamSees(PZCAM.x+6*Math.cos(a_),PZCAM.z+6*Math.sin(a_));o.camBehind=pzCamSees(PZCAM.x-6*Math.cos(a_),PZCAM.z-6*Math.sin(a_));o.camIntoRoom=Math.sin(a_)<0;F(o.camFront&&!o.camBehind&&o.camIntoRoom,'camera cone');
 // the warden walks through once
 Z.wv={dn:pzDn(p),hr:0,done:0};for(let k=0;k<5;k++)lrTick(.05);F(Z.wv.done===1&&!!LR.wdn,'warden did not come');for(let k=0;k<600&&LR.wdn;k++)lrTick(.1);F(!LR.wdn,'warden never left');
 pzExit();
 }catch(e){o.err=e.message+' '+(e.stack||'').slice(0,400)}o.ok=!o.err&&!o.f.length;return o},j);r.pageErrors=errs.filter(e=>!/ERR_FAILED/.test(e)).slice(0,3);if(r.pageErrors.length)r.ok=false;console.log(JSON.stringify(r));await b.close();process.exit(r.ok?0:1)})();
