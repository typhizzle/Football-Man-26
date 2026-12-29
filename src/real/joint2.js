// JOINT SAVE, THE OTHER WAYS IN (Tyler 2026-12-28): the device that made the code kept playing before it joined; both played; a third device joins with
// the same PIN; a career pasted from the Claude version is the owner of its code; the same code on the same device never asks.
const H=require('/home/claude/real/h.js'),fs=require('fs');
(async()=>{const F=[],ok=(c,m)=>{if(!c)F.push(m);console.log((c?'ok   ':'BAD  ')+m)},DB={};const o=await H.open({}),pg=o.pg;await pg.exposeFunction('__db',(m,k,v)=>{if(m==='POST')DB[k]=v;return DB[k]||''});
const j=fs.readFileSync('/home/claude/specs/simothy-2037.json','utf8');
const r=await pg.evaluate(async j=>{const o={};try{const of=fetch;window.fetch=async(u,q)=>String(u).includes('textdb')?new Response(await __db((q&&q.method)||'GET',decodeURIComponent(String(u).split('/data/')[1]),q&&q.body),{status:200}):of(u,q);window.confirm=()=>true;window.alert=()=>{};
 const W=async f=>{for(let k=0;k<160;k++){try{if(f())return true}catch(e){}await new Promise(r=>setTimeout(r,100))}return false},w=ms=>new Promise(r=>setTimeout(r,ms)),B=re=>{const b=[...ov.querySelectorAll('button')].find(b=>re.test(b.textContent));if(!b)throw new Error('no '+re+' in '+ov.innerText.slice(0,120));b.click()},OV=()=>ov.style.display==='none'?'':ov.innerText,wk=()=>S.wk+'/'+S.cash;
 // two devices in one page: each keeps its own storage
 const dev={A:{},B:{},C:{}};let cur='A';const to=async d=>{try{zFlush()}catch(e){}ovHide();ov.innerHTML='';dev[cur]={...localStorage};localStorage.clear();Object.entries(dev[d]).forEach(([k,v])=>localStorage.setItem(k,v));cur=d;S=null;LASTJ='';window._jtOpen=null;ui.innerHTML=''};
 const open=async i=>{SLOT=i;S=load(i);LRNEXT=0;hub();await w(300)};const imp=async(c,i)=>{impScreen();$('#xc').value=c;await impS(i)};const sim=async()=>{psim(pevt());ovHide();try{if(LR)lrExit()}catch(x){}ovHide();ov.innerHTML='';hub()};
 const yes=async pin=>{if(!await W(()=>/Make this a joint/.test(OV())))throw new Error('not asked '+OV());B(/Yes, joint/);await W(()=>$('#jqp'));o.t=OV();$('#jqp').value=pin;[...ov.querySelectorAll('button')].find(b=>/^Join$|^Turn on/.test(b.textContent)).click()};const on=()=>W(()=>S&&S.jt&&!OV()&&!_jtBusy);
 SLOT=1;S=mig(JSON.parse(j));LASTJ='';save();settings();$('#scn').value='SIM';await scMake();
 await imp('SIM',4);await w(1500);o.same=OV();o.sameWk=wk();
 await open(1);const a0=wk();await sim();const a1=wk();save();o.moved=a0!==a1;
 await to('B');await imp('SIM',1);await yes('7777');o.bOn=await on();o.bWk=wk()===a0;
 await to('A');await open(1);o.aAsk=await W(()=>/Join your other/.test(OV()));$('#jqp').value='7777';B(/^Join$/);await on();await w(400);o.aKept=wk()===a1&&!OV();o.aErr=jtSt().err;
 await to('B');await open(1);await W(()=>wk()===a1);o.bGot=wk()===a1;
 await to('C');await imp('SIM',2);await yes('1234');o.tC=o.t;await W(()=>/not the PIN/.test(($('#jqm')||{}).textContent));o.cBad=OV();$('#jqp').value='7777';[...ov.querySelectorAll('button')].find(b=>b.textContent==='Join').click();await on();o.cGot=wk()===a1;await imp('SIM',3);await yes('7777');await W(()=>/already have/.test(($('#jqm')||{}).textContent));o.cTwice=OV();ovHide();
 // both moved on before the maker joined
 await to('A');Object.keys(localStorage).forEach(k=>localStorage.removeItem(k));SLOT=1;S=mig(JSON.parse(j));LASTJ='';save();settings();$('#scn').value='BOTH';await scMake();await open(1);S.cash+=1000;await sim();save();const aa=wk();
 await to('B');await imp('BOTH',5);await yes('2222');await on();S.cash+=5;await sim();await w(1500);await W(()=>!_jtBusy&&jtSig(S)===jtSt().sig);const bb=wk();
 await to('A');await open(1);await W(()=>/Join your other/.test(OV()));$('#jqp').value='2222';B(/^Join$/);o.both=await W(()=>/two devices/.test(OV()));o.bothSame=wk()===aa;const n0=(await kpAll()).length;await jtPick(1);await w(500);o.bothPick=wk()===bb;o.bothKept=(await kpAll()).length>n0;
 // turning it off does not bring the question back
 jtOff();await open(1);await w(2500);o.off=!S.jt&&!OV();
 // pasted from the Claude version
 await to('C');SLOT=6;S=mig(JSON.parse(j));LASTJ='';window._scNoRand=1;const full=await mkCode();window._scNoRand=0;S=null;impScreen();await webTake('FMWEB|CASTLE|'+full+'|c123');await impS(6);await w(1500);o.held=S.jm&&S.jm.c;o.heldAsk=OV();
 const txt=await readCode('CASTLE');o.clean=!txt.jm&&!txt.jt;impScreen();$('#xc').value='NOPE9';await impS(7);o.nope=($('#jtcard')||{}).innerText||'';
 }catch(e){o.err=String(e.stack).split('\n').slice(0,3).join(' ')+' STEP '+JSON.stringify(o).slice(0,700)+' ov['+(ov.style.display==='none'?'':ov.innerText.slice(0,200))+'] ui='+ui.style.display+' lr='+!!LR+' cv='+cv.style.display+' jm='+JSON.stringify(S&&S.jm)+' ok='+jmOk()+' busy='+_jtBusy}return o},j);
ok(!r.err,'ran '+(r.err||''));ok(!r.same,'the same code on the device that made it never asks');ok(r.moved&&r.bOn&&r.bWk,'B imports the older code and turns it on');ok(r.aAsk&&r.aKept&&!r.aErr,'A had played on: keeps its week '+(r.aErr||''));ok(r.bGot,'and B gets that week');
ok(/Type the PIN you picked/.test(r.tC)&&/not the PIN/.test(r.cBad),'a third device is asked for the PIN, a wrong one is refused');ok(r.cGot,'the right one opens the newest week');ok(/already have/.test(r.cTwice),'joining twice on one device is refused');
ok(r.both&&r.bothSame&&r.bothPick&&r.bothKept,'both played: it asks, the picked one loads, the other is kept '+JSON.stringify([r.both,r.bothSame,r.bothPick,r.bothKept]));ok(r.off,'turning it off stays off');ok(r.held==='CASTLE'&&!r.heldAsk,'a save pasted from Claude owns its code, no question');ok(r.clean,'a code never carries the link');ok(/Is NOPE9 a joint save/.test(r.nope),'a name that is not a code offers the PIN');
const er=(o.errs||[]).filter(x=>!/Failed to load resource/.test(x));ok(!er.length,'no page errors '+er.slice(0,3).join(' / '));
if(process.env.OUT){await pg.setViewport({width:430,height:900});await pg.evaluate(()=>{S=S||load(6);SLOT=6;hub();window._jq={c:'CASTLE',s0:S,sl:SLOT};jtAsk('CASTLE')});await new Promise(r=>setTimeout(r,900));await pg.screenshot({path:process.env.OUT+'/q1.png'});await pg.evaluate(()=>jtAsk2());await new Promise(r=>setTimeout(r,700));await pg.screenshot({path:process.env.OUT+'/q2.png'})}
console.log((F.length?'FAIL':'PASS')+' joint2 '+F.join('; '));await o.b.close()})().catch(e=>{console.log('FAIL joint2 '+e.stack);process.exit(1)});
