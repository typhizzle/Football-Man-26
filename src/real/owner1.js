// 🏢 Brand owners + 📄 My contracts (Tyler 2026-12-12): Michael Jordan is a celebrity; meet him (and Tommy Chew Toy) in a real office you walk
// through; he makes an offer (years + money); accept / negotiate / wait / decline all work; a better player gets more yeses; three no's end talks for
// the season; first meeting puts his number in your phone but he never answers until you sign with HIS brand, and stops if you sign with a rival;
// the deal is a normal sponsor contract that pays every season; My contracts shows team + sponsorship contracts; loading an old save adds nothing.
const H=require('/home/claude/real/h.js'),fs=require('fs');const OUT=process.env.OUT;
(async()=>{const {b,pg,errs}=await H.open({file:process.env.F,w:390,h:844});const j=fs.readFileSync('/home/claude/specs/fresh-long.json','utf8');const w=ms=>new Promise(r=>setTimeout(r,ms));const F=[],ok=(c,m)=>{if(!c)F.push(m)};
const shot=async n=>{if(OUT){await w(500);await pg.screenshot({path:OUT+'/'+n+'.png'})}};
const A=await pg.evaluate(async j=>{window.confirm=()=>true;window.alert=()=>{};S=await readCode(j);SLOT=9;hub();await new Promise(r=>setTimeout(r,800));const o={};o.boOnLoad=S.bo===undefined;o.btn=[...ui.querySelectorAll('button')].filter(b=>/My contracts/.test(b.textContent)).length;
 S.spc=[];S.spRen=[];S.bo=undefined;myCtV();o.ct=ui.innerText;return o},j);
ok(A.boOnLoad,'opening the menu added owner data to the save');ok(A.btn===1,'My contracts buttons: '+A.btn);ok(/Team contract/.test(A.ct)&&/Forge/.test(A.ct)&&/3\.6M/.test(A.ct),'team contract missing: '+A.ct.slice(0,200));ok(/Sponsorship contracts/.test(A.ct)&&/Michael Jordan/.test(A.ct)&&/Tommy/.test(A.ct),'sponsorship section/owners missing');await shot('1ct');
const step=async(id)=>pg.evaluate(async id=>{brOffice(id,'ct');await new Promise(r=>setTimeout(r,900));if(!LR||LR.office!==id)return {no:1};const L=LR,o={};L.tg={x:-.75,z:-48-7.5+4.2+1.75};let n=0;while(Math.abs(L.p.z-L.tg.z)>.5&&n++<400){lrTick(1/30);if(!L.tg)break}o.pos=[+L.p.x.toFixed(1),+L.p.z.toFixed(1)];L.tg=null;for(let i=0;i<30;i++)lrTick(1/30);o.near=L.near&&L.near.k;return o},id);
const m1=await step('jorton');ok(m1.near==='eowner','could not walk to the desk '+JSON.stringify(m1));await shot('2office');
const B=await pg.evaluate(async()=>{const o={},t=()=>document.getElementById('ov').innerText.replace(/\s+/g,' ');boTalk('jorton');o.open=t();const c=phEns().c.find(x=>x.id=='cel:mjordan');o.num=!!c;o.st=JSON.parse(JSON.stringify(S.bo.jorton));return o});await shot('3offer');const vis=await pg.evaluate(()=>[...document.querySelectorAll('#ov button')].map(b=>{const r=b.getBoundingClientRect(),e=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return [b.textContent,b===e||b.contains(e)]}));ok(vis.length===4&&vis.every(v=>v[1]),'offer buttons hidden '+JSON.stringify(vis));
ok(/a season/.test(B.open)&&/seasons/.test(B.open)&&/Accept/.test(B.open)&&/Negotiate/.test(B.open)&&/Wait/.test(B.open)&&/Decline/.test(B.open),'offer screen: '+B.open);ok(B.num,'no phone number after the first meeting');ok(B.st.yrs>=2&&B.st.yrs<=5&&B.st.pay>50000,'odd offer '+JSON.stringify(B.st));
await pg.evaluate(()=>boNeg('jorton'));await shot('4neg');
const C=await pg.evaluate(async()=>{const o={};const wt=ms=>new Promise(r=>setTimeout(r,ms));
 // he doesn't answer before you sign
 const i=()=>S.ph.c.findIndex(x=>x.id=='cel:mjordan');const say=async()=>{phThread(i());document.getElementById('phin').value='yo';const n=S.ph.c[i()].th.length;await phSend();await wt(600);return S.ph.c[i()].th.slice(n).map(x=>x.f).join()};o.pre=await say();
 // chances: better player, more yeses; bigger ask, fewer
 const r0=Math.random;const ch=v=>{const p=window.boOvr;S.bo.jorton.up=0;window.boOvr=()=>v;const x=[10,25,50].map(p=>boChance('jorton',p));window.boOvr=p;return x};o.lo=ch(60);o.hi=ch(95);
 const save0=JSON.stringify(S.bo.jorton);
 // yes path
 Math.random=()=>0;const p0=S.bo.jorton.pay,y0=S.bo.jorton.yrs;S.bo.jorton.yrs=3;boAsk('jorton',25);o.up=S.bo.jorton.pay/p0;boAsk('jorton',0,1);o.yr=S.bo.jorton.yrs;
 // three no's
 Math.random=()=>.999;const p1=S.bo.jorton.pay;boAsk('jorton',10);o.no1=[S.bo.jorton.st,S.bo.jorton.pay===p1];boAsk('jorton',10);boAsk('jorton',10);o.walk=S.bo.jorton.st;o.walkWhy=boWhy('jorton');
 S.bo.jorton=JSON.parse(save0);boDec('jorton');o.dec=boWhy('jorton');S.bo.jorton=JSON.parse(save0);boWait('jorton');o.wait=[S.bo.jorton.st,boWhy('jorton')];Math.random=r0;
 // sign
 const cash=S.cash,pay=S.bo.jorton.pay,yrs=S.bo.jorton.yrs;boDesk('jorton','x','');boSign('jorton');o.sign={bonus:S.cash-cash===Math.round(pay*.5/500)*500,spc:S.spc.length,c:JSON.parse(JSON.stringify(S.spc[0])),pay,yrs};boSign('jorton');o.twice=S.spc.length;o.goatyLocked=boWhy('goat_ap');o.txt=S.ph.c[i()].un;
 boLeave();o.after=ui.innerText.includes('My contracts');const real=phAI;phAI=async()=>'win something';o.post=await say();
 const c1=S.cash;spYear();o.paid=S.cash-c1===pay&&S.spc[0].left===yrs-1;
 myCtV();o.ct2=ui.innerText;
 // signed elsewhere: silence again
 const keep=S.spc;S.spc=[{id:'nyk',b:'Nyk',cat:'cleats',what:'x',pay:1000,left:2}];o.rival=await say();o.rivalWhy=boWhy('jorton');phAI=real;S.spc=keep;save();return o});
ok(C.pre==='me','he answered before you signed: '+C.pre);ok(C.hi.every((x,i)=>x>C.lo[i])&&C.lo[0]>C.lo[1]&&C.lo[1]>C.lo[2],'chances '+JSON.stringify([C.lo,C.hi]));ok(Math.abs(C.up-1.25)<.02&&C.yr===4,'a yes did not raise the deal '+C.up+' '+C.yr);ok(C.no1[0]==='open'&&C.no1[1],'a no changed the offer');ok(C.walk==='walk'&&C.walkWhy,'three nos: '+C.walk);ok(/next season/.test(C.dec),'decline: '+C.dec);ok(C.wait[0]==='open'&&C.wait[1]==='','wait: '+C.wait);
ok(C.sign.bonus&&C.sign.spc===1&&C.sign.c.pay===C.sign.pay&&C.sign.c.left===C.sign.yrs,'sign '+JSON.stringify(C.sign));ok(C.twice===1,'signed twice');ok(/Jorton/.test(C.goatyLocked),'rival rule: '+C.goatyLocked);ok(C.txt>0,'no welcome text');ok(C.after,'leaving did not return to My contracts');ok(/^me,them/.test(C.post),'he does not answer after signing: '+C.post);ok(C.paid,'season pay');ok(/Jorton/.test(C.ct2),'contract not listed');ok(C.rival==='me','he answered while you were with Nyk: '+C.rival);ok(/Nyk/.test(C.rivalWhy),'rival why '+C.rivalWhy);
await pg.evaluate(()=>{myCtV()});await shot('5ct2');
// Tommy, and a save + reload keeps the deal and the number
const D=await pg.evaluate(async()=>{const o={};const sv=JSON.stringify(S);S=mig(JSON.parse(sv));o.kept=S.spc.length===1&&S.bo.jorton.st==='sign'&&S.ph.c.some(c=>c.id=='cel:mjordan');S.spc=[];S.bo={};return o});ok(D.kept,'reload lost the deal');
const m2=await step('goat_ap');ok(m2.near==='eowner','Tommy desk '+JSON.stringify(m2));await shot('6tommy');await pg.evaluate(()=>boTalk('goat_ap'));await shot('7tommy');
// Jorton store upstairs button + the Sponsors page
const E=await pg.evaluate(async()=>{const o={};boLeave();spV();o.sp=ui.innerText.includes('Brand owners');o.cel=CELB.filter(c=>c[1]==='Michael Jordan').length;cityWalk();await new Promise(r=>setTimeout(r,2500));CY.kicks('jorton');o.shop=document.getElementById('cysh').innerText;[...document.querySelectorAll('#cysh button')].find(b=>/Go up/.test(b.textContent)).click();await new Promise(r=>setTimeout(r,1200));o.up=LR&&LR.office;boLeave();await new Promise(r=>setTimeout(r,2500));o.back=!!(LR&&LR.city);return o});
ok(E.sp,'Sponsors page has no owner card');ok(E.cel===1,'celeb rows '+E.cel);ok(/Michael Jordan's office/.test(E.shop),'store: '+E.shop.slice(0,120));ok(E.up==='jorton','go up: '+E.up);ok(E.back,'leaving did not go back to the street');
const er=errs.filter(e=>!/Failed to load resource/.test(e));ok(!er.length,'errors '+er.slice(0,3).join(' | '));
console.log(F.length?'FAIL '+F.join('; '):'OWNER OK');await b.close()})();
