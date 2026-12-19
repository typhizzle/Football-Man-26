// PRO BOWL: EVERY QB IS HIS OWN PLAYER (Tyler 2026-11-17): Lamarcus Action showed white and wearing 25 (my number). The QB on your side
// wears his own number and skin; mine is only used when it is you.
const H=require('/home/claude/real/h.js'),fs=require('fs');
(async()=>{const {b,pg}=await H.open({});const j=fs.readFileSync('/home/claude/specs/tyler-save-snapshot-2026-11-07.json','utf8');
const r=await pg.evaluate(async(j)=>{S=await readCode(j);SLOT=1;LASTJ='';hub();const o={};try{pbRep44();pbgStart();ovHide();
 let last=null;const _m3=mk3;mk3=function(j,s_,sk,lb,ap,nh,ar){last={num:lb&&lb.num,nm:lb&&lb.nm,ap:ap};return _m3.apply(this,arguments)};const run=q=>{g.clk=(q-1)*900+30;g.ph='pre';setup(0);const P=g.pl,qb=P.qb;last=null;sy(qb,g.mj,P.t,1);return {fn:qb.fn,num:qb.num,sk:qb.sk,drawNum:last&&last.num,drawNm:last&&last.nm,drawAp:last&&last.ap&&last.ap.hcl}};
 const q2=run(2);o.q2=q2;/* whoever plays the 2nd quarter (Lamarcus Action #8 in Tyler's Nov 7 save) must be drawn as himself */
 let me2=null;for(const k in S.ro)(S.ro[k]||[]).forEach(x=>{if(!me2&&x&&x.n===q2.fn&&x.pos==='QB')me2=x});o.q2roster=me2&&[me2.n,me2.num];
 o.A_ownNumber=!!q2.fn&&q2.fn!==S.name&&!!me2&&q2.num===me2.num;o.A_ownSkin=q2.sk===plSkinOf({fn:q2.fn});
 const last2=(q2.fn||'').split(' ').slice(-1)[0].toUpperCase();o.A_drawnOwn=q2.drawNum===q2.num&&(q2.drawNm||'').includes(last2)&&(!PLK[q2.fn]||q2.drawAp===PLK[q2.fn].h);
 const q3=run(3);o.q3=q3;let inPB=false;try{['LFC','RFC'].forEach(cf=>{if((pbPlay(cf,'QB')||[]).some(c=>c&&c.n===S.name))inPB=true})}catch(e){}o.B_inPB=inPB;/* Tyler's save: he was the QB1; a practice career's 68 QB is not picked, and then nobody may be drawn as him */o.B_meWhenMe=inPB?(q3.fn===S.name&&q3.drawNum===S.num):(q3.fn!==S.name&&q3.drawNum===q3.num&&!(q3.drawNm||'').includes(S.name.split(' ').slice(-1)[0].toUpperCase()));
 }catch(e){o.err=e.message+' '+e.stack.slice(0,200)}return o},j);console.log(JSON.stringify(r));await b.close()})();
