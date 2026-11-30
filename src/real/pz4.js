// PRISON v3 (Tyler 2026-11-30): 16 of 20 cells full at the start (you + 15), 4 open; everyone serves a real sentence and goes home
// (cell opens, friends/foes remembered); a new inmate every two weeks into an open cell; "How long is your sentence?"; last-week
// notification; moving clock (1 s = 1 min); Sim 1 hour stops for the daily fight (join/ignore) and tells you; a fight while you are
// busy elsewhere = "you missed a fight"; 💬 Talk reaches anyone (walks to his bars / calls him over); friends' numbers in your phone
// when you get out; Friends & Foes screen; outside, friends still inside count down and their last week shows in the player menu.
const H=require('/home/claude/real/h.js'),fs=require('fs');
(async()=>{const {b,pg,errs}=await H.open({file:process.env.F,w:390,h:844});const j=fs.readFileSync('/home/claude/specs/simothy-2037.json','utf8');
const r=await pg.evaluate(async(j)=>{const o={f:[]};const F=(c,m)=>{if(!c)o.f.push(m)};const wait=ms=>new Promise(r=>setTimeout(r,ms));const ovT=()=>{const v=document.getElementById('ov');return v&&v.style.display!=='none'?v.innerText:''};
 try{S=mig(JSON.parse(j));save=()=>{};HM='';hub();ovHide();crJail(400,0);hub();const p=pzEns(),Z=p.pz;
 o.n=Z.im.length;const cells=Z.im.map(x=>x.cell);F(Z.im.length===15&&new Set(cells).size===15&&!cells.includes(0)&&cells.every(c=>c>=1&&c<=19),'not 15 inmates in 15 different cells (4 open)');
 F(Z.im.every(x=>typeof x.ro==='number'&&x.ro>pzDn(p)),'not everyone has a sentence');
 // sentence question + last-week notification
 const dn=pzDn(p);Z.im[0].ro=dn+3;Z.im[0].rel=6;pzTalk(0);F(/How long is your sentence/.test(ovT()),'no sentence question');pzDo(0,'sent');o.sent=ovT().slice(0,160);F(/last week/i.test(o.sent)&&/3 days left/.test(o.sent),'sentence answer wrong');ovHide();
 Z.im[1].ro=dn+40;crPrisonV();const nt=(document.getElementById('pztnote')||{}).innerText||'';o.note=nt.slice(0,200);F(nt.includes(Z.im[0].n)&&/last week/.test(nt)&&!nt.includes(Z.im[1].n),'last-week notification wrong');
 // release: day passes, friend goes home, cell opens, remembered
 const fr=Z.im[0].n,frCell=Z.im[0].cell;Z.im[0].ro=dn+1;crSleep();pzEns();pzDay();F(!Z.im.some(x=>x.n===fr),'friend did not go home');F(!Z.im.some(x=>x.cell===frCell)||Z.log.some(l=>/New inmate/.test(l.t)),'cell not open');F((S.cr.ff||[]).some(e=>e.n===fr&&e.st==='out'),'friend not remembered');
 F(Object.keys(Z.rr).every(k=>k.split('_').every(v=>+v<Z.im.length)),'pair keys broken after release');
 // arrivals every two weeks
 const n0=Z.im.length;p.srv+=4;p.day=1;pzDay();o.arr=Z.log.filter(l=>/New inmate/.test(l.t)).length;F(o.arr>=1&&Z.im.length<=19,'no new inmate after two weeks');F(new Set(Z.im.map(x=>x.cell)).size===Z.im.length,'two inmates in one cell');
 // moving clock + sim an hour that stops at the fight
 Z.df=null;Z.evd=null;p.hr=9;p.mn=0;pzWalk('cell');await wait(600);ovHide();for(let k=0;k<60;k++)lrTick(.05);o.clock=pztHM(pztNow(p));F(pztNow(p)>=541&&pztNow(p)<=545,'clock did not move');F(/🕐/.test((document.getElementById('pzclk')||{}).innerText||''),'no clock on screen');
 Z.df={dn:pzDn(p),t:pztNow(p)+20,a:Z.im[2].n,b:Z.im[3].n,done:0};pztSim();F(pztNow(p)===Z.df.t,'sim did not stop at the fight');F(/Jump in/.test(ovT()),'not told about the fight');
 const r2=Z.im[2].rel,r3=Z.im[3].rel;pztJoin(2,3);F(Z.im[2].rel===Math.min(6,r2+2)&&Z.im[3].rel===Math.max(-6,r3-3)&&Z.df.done,'joining the fight did nothing');await wait(400);try{if(typeof PZF!=='undefined'&&PZF)pzFightEnd&&0}catch(e){}ovHide();if(LR){LR.fight=null;LR.tg=null;LR.pend=null}
 // talk to anyone: an inmate in his cell (walk to his bars) and one in the hallway (he comes over)
 pzExit();Z.im.forEach((x,i)=>x.out=i===5);p.hr=13;p.mn=0;Z.df=null;pzWalk('cell');await wait(600);ovHide();pztTalkList();F((ovT().match(/· (hallway|in his cell)/g)||[]).length===Z.im.length,'talk list does not list everyone');
 pztCall(6);for(let k=0;k<600&&!/💬 Talk/.test(ovT());k++)lrTick(.05);F(/💬 Talk/.test(ovT())&&ovT().includes(Z.im[6].n),'could not talk to an inmate in his cell');ovHide();
 {const ob=LR.O.find(q=>q.k==='pzinm'&&q.ix===5);o.c5={pzw:!!(ob&&ob.pzw),d:ob&&Math.hypot(ob.x-LR.p.x,ob.z-LR.p.z)}}pztCall(5);for(let k=0;k<600&&!/💬 Talk/.test(ovT());k++)lrTick(.05);{const ob=LR.O.find(q=>q.k==='pzinm'&&q.ix===5);o.c5b={come:ob&&ob.come,d:ob&&Math.hypot(ob.x-LR.p.x,ob.z-LR.p.z),ov:ovT().slice(0,60)}}F(/💬 Talk/.test(ovT())&&ovT().includes(Z.im[5].n),'inmate did not come over to talk');ovHide();pzExit();
 // a fight while you are busy in the prison menu: you are told you missed it
 p.hr=13;p.mn=0;p.loc='cell';Z.df={dn:pzDn(p),t:13*60+40,a:Z.im[7].n,b:Z.im[8].n,done:0};crAct('rest',2);F(Z.df.done&&Z.log.some(l=>/while you were away/.test(l.t)),'missed fight not reported');F(/missed a fight/.test((document.getElementById('crtoast')||{}).innerText||''),'no missed-fight alert');
 // friends & foes screen; getting out puts friends in your phone
 Z.im[9].rel=6;Z.im[10].rel=-6;ffV();const fv=ui.innerText;F(fv.includes(Z.im[9].n)&&fv.includes(Z.im[10].n)&&fv.includes(fr),'friends & foes screen missing people');
 const stay=Z.im[9].n;Z.im[9].ro=pzDn(p)+10;crRelease();const P=phEns();F(P.c.some(x=>x.id==='pz:'+fr)&&P.c.some(x=>x.id==='pz:'+stay),'prison friends not in the phone');
 // outside: friend still inside counts down; last week shows in the player menu
 const e=S.cr.ff.find(x=>x.n===stay);F(e&&e.st==='in','friend still inside not tracked');HM='';S.wk=(S.wk||0)+1;hub();o.hm=HM||ui.innerText.slice(0,300);F(e.left<=7&&/last week in prison/.test(o.hm+ui.innerText),'no last-week notice outside');F(!!document.getElementById('ffbtn'),'no Friends & Foes button in the player menu');
 }catch(e){o.err=e.message+' '+(e.stack||'').slice(0,400)}o.ok=!o.err&&!o.f.length;return o},j);r.pageErrors=errs.filter(e=>!/ERR_FAILED/.test(e)).slice(0,3);if(r.pageErrors.length)r.ok=false;console.log(JSON.stringify(r));await b.close();process.exit(r.ok?0:1)})();
