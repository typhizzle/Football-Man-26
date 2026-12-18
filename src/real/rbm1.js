// RUNNING BACK MODE (Tyler 2026-12-01 spec): create an RB (ratings, overall, roster spot), you are the back on the field and your
// team's QB is a real player with his own name; a run play: you get the carry and the yards; a pass play: the QB's passing never
// counts as yours; a catch counts as receiving; the box score shows you on rushing/receiving and your QB passing; a simmed game
// gives you a running back line; QB careers are untouched.
const H=require('/home/claude/real/h.js');
(async()=>{const {b,pg,errs}=await H.open({file:process.env.F,w:390,h:844});
const r=await pg.evaluate(async()=>{const o={f:[]};const F=(c,m)=>{if(!c)o.f.push(m)};const wait=ms=>new Promise(r=>setTimeout(r,ms));try{window.confirm=()=>true;
 // QB career first: untouched
 newC();start();F(!S.q.rb&&/\//.test(sline(S.ss)),'a QB career changed');
 newC();F(!!document.getElementById('pos'),'no position choice');pos.value='RB';rbPosUI();F(/^Create your player$/.test(ui.querySelector('h2').textContent)&&/existing pro RB/.test(ui.innerText),'header (Tyler 2026-12-04: the title is "Create your player" for both positions)');rbt.value='1';start();save=()=>{};
 F(S.q.rb&&typeof qo(S.q)==='number'&&qo(S.q)>30,'RB overall');const L=rost('h.0');F(L[0].n===S.name&&L[0].pos==='RB','roster spot');F(AN.spd==='Speed'&&!AN.acc,'RB attribute names');
 S.wk=1;const e=evt();startGame0(e.o,e.t);ovHide();g.tossD=1;g.paused=0;g.s=[0,0];g.y=30;g.dn=1;g.tg=10;
 pre();await wait(500);F(rbOn()&&g.pl.rb.me&&g.pl.rb.fn===S.name&&g.pl.qb.fn&&g.pl.qb.fn!==S.name,'you are the back, the QB is someone else');
 // a run play
 const runs=[];for(const c in PB)PB[c].forEach((p,i)=>{if(p[1]==='run')runs.push([c,i])});g.rbc=runs[0];pick(runs[0][0],runs[0][1]);await wait(450);hut();kb.y=1;let k=0;while(g.ph==='live'&&k++<300)await wait(50);kb.y=0;
 const y0=g.los;F(g.st.rc===1,'carry not counted ('+g.st.rc+')');F(g.st.att===0,'a run counted as a pass attempt');o.run=[g.st.rc,g.st.ry,g.msg];
 let u=0;while(g.ph==='dead'&&u++<120)await wait(50);ovHide();
 // a pass play: the QB's passing is never yours
 const pas=[];for(const c in PB)PB[c].forEach((p,i)=>{if(p[1]==='pass')pas.push([c,i])});g.ph='pre';pre();await wait(450);g.rbc=pas[0];pick(pas[0][0],pas[0][1]);await wait(450);hut();k=0;while(g.ph==='live'&&k++<300)await wait(50);
 F(g.st.att===0&&g.st.cmp===0&&g.st.yds===0,'QB passing counted as yours');F((g.qst||{}).att>=1||/SACK/i.test(g.msg),'the QB did not throw');u=0;while(g.ph==='dead'&&u++<120)await wait(50);ovHide();
 // a catch
 g.ph='pre';pre();await wait(450);const P=g.pl;g.ph='live';P.passed=true;P.car=P.rb;const rec0=g.st.rec||0,ry0=g.st.recy||0;endPlay(g.los+8,'Caught',{});F((g.st.rec||0)===rec0+1&&(g.st.recy||0)-ry0>=8,'catch not counted as receiving ('+rec0+'/'+ry0+' -> '+g.st.rec+'/'+g.st.recy+')');   /* 2026-12-18: the QB's pass play before can go to you for minus yards, so check the 8 gained, not the total */
 // the box score
 g.st.rbm=1;const snap={...g.st},w0=S.wk||0,oi=g.oi;g.s=[14,7];endGame();const B=S.bx&&S.bx[bxKey(w0,0,oi)];F(!!B,'no box score');
 if(B){const A=B.A,me=(A.rush||[]).find(x=>x.n===S.name),pa=(A.pass||[])[0];F(me&&me.c===snap.rc&&me.y===snap.ry,'your rushing line is wrong');F(pa&&pa.n!==S.name,'the passing line has your name');F(!(A.pass||[]).some(x=>x.n===S.name),'you have a passing line')}
 F(/car/.test(sline(S.ss)),'career line is not a running back line');
 // a simmed game
 ovHide();const c0=S.ss.rc||0,a0=S.ss.att||0;S.wk=2;try{simUser()}catch(e){o.f.push('sim crashed '+e.message)}F((S.ss.rc||0)>c0&&(S.ss.att||0)===a0,'simmed game did not give a running back line');
 }catch(e){o.err=e.message+' '+(e.stack||'').slice(0,300)}o.ok=!o.err&&!o.f.length;return o});
r.pageErrors=errs.filter(e=>!/ERR_FAILED/.test(e)).slice(0,3);if(r.pageErrors.length)r.ok=false;console.log(JSON.stringify(r));await b.close();process.exit(r.ok?0:1)})();
