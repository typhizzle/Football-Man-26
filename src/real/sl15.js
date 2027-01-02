// V 0.0.3.0001 — 15 save slots without losing anything (Tyler 2026-12-04: "make sure no progress is gonna be lost ... That is the most
// important thing to protect"), the compact save list, "Create your player" with position buttons, Halloween decorations in the inventory.
const H=require('./h.js');(async()=>{const {b,pg,errs}=await H.open({file:process.env.F});const wait=ms=>new Promise(r=>setTimeout(r,ms));const F=[];const ok=(c,m)=>{if(!c)F.push(m)};
const sj=require('fs').readFileSync('/tmp/claude-0/sv/save.json','utf8');
// A: eight existing careers (the old maximum) are untouched by the update: same bytes after the menu, a reload, and opening each one's list row
const A=await pg.evaluate(j=>{localStorage.clear();const base=mig(JSON.parse(j));const before={};for(let i=1;i<=8;i++){const s=JSON.parse(JSON.stringify(base));s.name='Career '+i;s.ts=Date.now()-i*1000;localStorage.setItem(K+'_'+i,ez(JSON.stringify(s)));before[i]=localStorage.getItem(K+'_'+i)}
 S=null;menuMain();const t=ui.innerText;const same=Object.keys(before).every(i=>localStorage.getItem(K+'_'+i)===before[i]);
 return {NSLOT,same,listed:[1,2,3,4,5,6,7,8].every(i=>t.includes('Slot '+i+': Career '+i)),newBtn:[...ui.querySelectorAll('button')].filter(b=>/Start a new career/.test(b.textContent)).map(b=>b.textContent),
  oldNew:[...ui.querySelectorAll('button')].filter(b=>/New career$/.test(b.textContent)).length,rows:ui.querySelectorAll('.slr').length,dels:[...ui.querySelectorAll('.slr .sldel')].map(b=>b.textContent).slice(0,2),before}},sj);
ok(A.NSLOT===15,'NSLOT '+A.NSLOT);ok(A.same,'existing saves changed by the menu');ok(A.listed,'not every career listed');ok(A.newBtn.length===1&&/7 empty slots/.test(A.newBtn[0]),'new-career button '+JSON.stringify(A.newBtn));ok(A.oldNew===0,'empty slots not folded');ok(A.rows===8,'rows '+A.rows);ok(A.dels.every(t=>/Delete Slot \d+/.test(t)),'delete buttons '+A.dels);
await pg.reload();await wait(1500);
const A2=await pg.evaluate(b4=>{const same=Object.keys(b4).every(i=>localStorage.getItem(K+'_'+i)===b4[i]);const n=[1,2,3,4,5,6,7,8].filter(i=>{const d=load(i);return d&&d.name==='Career '+i&&(d.hist||[]).length>0}).length;return {same,n}},A.before);
ok(A2.same,'existing saves changed by a reload');ok(A2.n===8,'careers loading after reload '+A2.n);
// B: the "save never goes backwards" guard covers slots 10-15 (it used to read only one digit)
const B=await pg.evaluate(()=>{const r={};for(const i of [1,9,10,12,15])r[i]=kpSlotOf(K+'_'+i);r.x16=kpSlotOf(K+'_16');r.b=kpSlotOf(K+'_12_b');r.hw=kpSlotOf(K+'_hw12');return r});
ok(B[1]===1&&B[9]===9&&B[10]===10&&B[12]===12&&B[15]===15&&!B.x16&&!B.b&&!B.hw,'kpSlotOf '+JSON.stringify(B));
const B2=await pg.evaluate(async j=>{const s=mig(JSON.parse(j));s.name='Fourteen';s.wk=9;SLOT=14;S=s;save();zFlush();await kpFlush();const older=JSON.parse(JSON.stringify(s));older.wk=3;localStorage.setItem(K+'_14',ez(JSON.stringify(older)));const warn=!!KPWARN[14];/* read at once: the open career's own autosave may put the newest copy back a moment later, which rightly clears it */await kpFlush();await new Promise(r=>setTimeout(r,300));
 const top=await kpGet('top_14');return {warn,top:!!(top&&top.m&&top.m.p===s.hist.length*100+9),hw:kpHw(14)&&kpHw(14).p}},sj);
ok(B2.warn&&B2.top,'slot 14 going backwards was not caught '+JSON.stringify(B2));
// C: a slot still loading from the cloud, or whose cloud copy failed, is never folded into "new career" and never picked for a new career
const C=await pg.evaluate(()=>{localStorage.removeItem(K+'_14');S=null;CLST[12]='loading';CLFAIL[13]={name:'Cloud Guy',stage:'pro',py:3,why:'test'};menuMain();const t=ui.innerText;
 const spin=/Slot 12: checking your cloud backup/.test(t),warn=/⚠️ Slot 13: Cloud Guy/.test(t);let picked=0;const _n=newC;newC=function(){picked=SLOT};slotNew();newC=_n;if(!picked&&/Single-player career/.test(ui.textContent))picked=SLOT;delete CLST[12];delete CLFAIL[13];return {spin,warn,picked}});
ok(C.spin,'loading slot hidden');ok(C.warn,'failed cloud slot hidden');ok(C.picked===9,'new career went to slot '+C.picked+' (should skip loading/failed slots and use 9)');
// D: create screen: "Create your player", two position buttons, running back hides QB-only menus and the QB takeover buttons
const D=await pg.evaluate(()=>{SLOT=9;newC();const h=ui.querySelector('h2').textContent,b=[...document.querySelectorAll('.posb button')];const q=b.map(x=>x.classList.contains('on'));posPick('RB');
 return {h,n:b.length,q,rb:b.map(x=>x.classList.contains('on')),v:$('#pos').value,h2:ui.querySelector('h2').textContent,ar:getComputedStyle($('#ar').parentElement).display,rbt:getComputedStyle($('#rbtL')).display,ex:[...ui.querySelectorAll('button')].filter(x=>/existing/.test(x.textContent)).map(x=>x.textContent).join('|'),arrow:getComputedStyle($('#hst')).backgroundImage.includes('svg')}});
ok(D.h==='Create your player'&&D.h2==='Create your player','title '+D.h+' / '+D.h2);ok(D.n===2&&D.q[0]&&!D.q[1]&&!D.rb[0]&&D.rb[1]&&D.v==='RB','position buttons '+JSON.stringify(D));ok(D.ar==='none'&&D.rbt!=='none','RB menus');ok(/existing pro RB/.test(D.ex)&&/existing college RB/.test(D.ex),'takeover buttons '+D.ex);ok(D.arrow,'white menu arrow missing');
// E: a new running back saved in slot 9 survives a reload; the 8 older careers still byte-identical
await pg.evaluate(()=>{$('#nm').value='Nine Back';start()});await wait(1200);await pg.evaluate(()=>{save();zFlush()});await pg.reload();await wait(1500);
const E=await pg.evaluate(b4=>{const d=load(9);return {nm:d&&d.name,rb:!!(d&&d.q&&d.q.rb),same:Object.keys(b4).every(i=>localStorage.getItem(K+'_'+i)===b4[i])}},A.before);
ok(E.nm==='Nine Back'&&E.rb,'slot 9 RB '+JSON.stringify(E));ok(E.same,'older careers changed after a new career');
// F: Halloween decorations: after the event they stay in the inventory (not on the house) until you put them out
const Fx=await pg.evaluate(()=>{SLOT=1;S=load(1);famEns();S.hwdec=1;S.dogBand=1;delete S.hwdOut;const n0=hwDecOn();homeV();const inv=/Inventory/.test(ui.innerText)&&/stored away/.test(ui.innerText);hwDecTog();const n1=hwDecOn(),out=/<b>out<\/b>/.test(ui.innerHTML);hwDecTog();return {n0,inv,n1,out,n2:hwDecOn(),evt:hwOn()}});
ok(Fx.evt||(!Fx.n0&&Fx.inv),'decorations out after the event '+JSON.stringify(Fx));ok(Fx.n1===!Fx.n0&&Fx.n2===Fx.n0,'toggle '+JSON.stringify(Fx));
const bad=errs.filter(e=>!/ERR_FAILED|favicon/.test(e));ok(!bad.length,'errors: '+bad.slice(0,3).join(' | '));
console.log(F.length?'FAIL sl15: '+F.join(' ;; '):'PASS sl15');await b.close();process.exit(F.length?1:0)})();
