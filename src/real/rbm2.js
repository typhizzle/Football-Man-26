// RUNNING BACK CAREER, part 2 (Tyler 2026-12-04: "this draft process should be the same as quarterback ... the only thing different in
// this career is the playing style, little less money"; "play as any existing running backs too, from college to pro ... maintain PLM"):
//  draft board lists you as an RB valued by yards from scrimmage / TDs / awards; a decorated back goes high, an average one lower;
//  the Heisman race and Doak Walkin' Award treat you as a back; pro MVP ballot reads your RB line; contract screens use the RB max;
//  simmed pro games use the team's real QB and show your RB line; play as an existing pro RB and college RB: one copy of him,
//  his old spot filled (pro: a free-agent back signs), the team QB still starts; your header says RB.
const H=require('/home/claude/real/h.js'),fs=require('fs');
(async()=>{const {b,pg,errs}=await H.open({file:process.env.F,w:390,h:844});const j=fs.readFileSync('/home/claude/specs/col-save-2026.json','utf8');
const r=await pg.evaluate(async j=>{const o={f:[]};const F=(c,m)=>{if(!c)o.f.push(m)};const wait=ms=>new Promise(r=>setTimeout(r,ms));
 // a tap can sit behind the loading screen on a busy machine: wait for the result itself, up to 8 s
 const until=async f=>{for(let i=0;i<160;i++){try{if(f())return true}catch(e){}await wait(50)}return false};const h2=re=>()=>re.test(ui.querySelector('h2').textContent);
 const copies=n=>{let c=0;for(const k in S.ro){const R_=S.ro[k];if(Array.isArray(R_))R_.forEach(x=>{if(x&&x.n===n)c++})}return c};
 try{window.confirm=()=>true;window.alert=()=>{};
 const mk=elite=>{S=mig(JSON.parse(j));save=()=>{};S.q=elite?{rb:1,spd:95,acl:94,agi:94,str:85,car:92,vis:94,cth:88,elu:94,trk:88,sta:90,mob:94,sec:85,acc:40,pow:40,awr:90}:{rb:1,spd:76,acl:74,agi:74,str:70,car:72,vis:70,cth:64,elu:72,trk:70,sta:70,mob:76,sec:74,acc:40,pow:40,awr:68};S.pos='RB';hub()};
 // college season awards
 mk(1);Object.assign(S.ss,{g:12,w:11,l:1,rc:280,ry:2100,rtd:26,rec:35,recy:420,rectd:4});S.gs=Array(12).fill(88);
 const R=hwRace(),me=R.find(x=>x.me);F(me&&me.pos==='RB'&&/rush yds/.test(me.line),'Heisman race: you are not listed as a back');F(!R.some(x=>x.ti===0&&x.pos==='QB'&&x.me),'listed as a QB');
 const n0=S.aw.length;mkCsum();const aw=S.aw.slice(n0);F(aw.some(a=>/Heisman Trophy/.test(a)),'a 2,100-yard back did not win the Heisman');F(aw.some(a=>/Doak Walkin/.test(a)),'no best-RB award');F(!aw.some(a=>/Golden Arm|O'Brine|All-American QB/.test(a)),'a back got a QB award');
 // draft: decorated back vs average back
 const draft=elite=>{mk(elite);const cs=(S.cst=S.cst||{}).col=(S.cst.col||{reg:Z(),post:Z()});if(elite){Object.assign(cs.reg,{ry:4300,recy:1200,rtd:48,rectd:12});S.aw=(S.aw||[]).concat(['College yr 2: Heisman Trophy','College yr 3: Heisman Trophy','College yr 2: National Champions','College yr 3: National Champions']);S.cgs=[90,93,95]}else{Object.assign(cs.reg,{ry:1500,recy:200,rtd:12,rectd:1});S.cgs=[62,64,66]}
  S.stage='col';S.cy=3;draftStart();const D=S.dr,m=D.P.find(p=>p.me);F(m&&m.pos==='RB','draft board: not listed as an RB');F(D.P.filter(p=>p.n===S.name).length===1,'your name twice on the board');F(S.q.rb,'lost the RB flag');
  let k=0;while(D.pk<224&&!D.mine&&k++<300)dPick();return D.mine?D.mine.pk+1:999};
 const pe=draft(1),pa=draft(0);o.picks=[pe,pa];F(pe<=10,'a 2x Heisman / 2x champion back went No. '+pe);F(pa>pe,'the average back went ahead of the decorated one');
 // pro: as drafted (average back's save continues)
 if(S.dr&&S.dr.mine){proStart(S.dr.mine.ti,S.dr.mine.pk);const L=rost('h.0');F(L[0].n===S.name&&L[0].pos==='RB','pro roster spot');F(copies(S.name)===1,'two of you in the league');F(rbTQ(L).n&&rbTQ(L).n!==S.name,'no team QB');
  F(/RB \d+/.test(ui.innerText),'header does not say RB');
  S.py=3;S.neg=null;S.extd=0;negotiate();F(S.neg&&S.neg.sal<=capMax('RB')+.01,'RB offer over the RB max');F(/elite running backs/.test(ui.innerText),'extension screen talks about QBs');F(capMax('QB')>capMax('RB'),'QB max should stay higher');
  S.gsave=null;const a0=S.ss.att||0,c0=S.ss.rc||0;HM='';psim(pevt());F((S.ss.att||0)===a0,'a simmed pro game gave you passing stats');F(!/\d+\/\d+, \d+ yds, \d+ TD, \d+ INT/.test(HM),'sim message shows a QB line: '+HM.slice(0,80));
  S.ss=Object.assign(Z(),{g:17,rc:330,ry:1900,rtd:17,rec:50,recy:500,rectd:3});S.ssr={...S.ss};S.ssrk='pro'+S.py;S.T[0].w=13;S.psum=null;mkPsum();F(S.psum.aw.includes('MVP'),'2,400 yards from scrimmage, 20 TD, 13 wins: no MVP');const A=S.law[S.py];F(A.w.MVP&&A.w.MVP.me,'MVP ballot winner is not you');const mm=(A.c.MVP||[]).find(z=>z.me);F(mm&&mm.pos==='RB'&&/total yds/.test(mm.ln),'MVP ballot line is not a running back line');
  F(!gpQBR().some(x=>x.me),'you are in the QB rankings')}
 // play as an existing pro RB
 localStorage.clear();SLOT=5;newC();pos.value='RB';rbPosUI();F([...ui.querySelectorAll('button')].some(b=>/existing pro RB/.test(b.textContent)),'no existing pro RB button');tkStart();await until(h2(/existing pro RB/));F(/existing pro RB/.test(ui.querySelector('h2').textContent),'pro RB list');
 const E=rbTkList()[0],fa0=(S.ro.fa||[]).filter(x=>x.pos==='RB').map(x=>x.n);rbTkGo(E.i,E.k);save=()=>{};const L=rost('h.0');F(S.name===E.n&&L[0].n===E.n&&L[0].pos==='RB'&&qo(S.q)===E.ovr,'pro takeover: you are not him');F(copies(E.n)===1,'pro takeover: two of him');
 F(L[1]&&L[1].pos==='RB'&&L[1].n!==E.n&&fa0.includes(L[1].n)&&!(S.ro.fa||[]).some(x=>x.n===L[1].n),'his spot was not filled by a free-agent back');F(rbTQ(L).pos==='QB'&&rbTQ(L).n!==E.n,'pro takeover: no team QB');F(S.ct.sal<=capMax('RB'),'pro takeover contract over the RB max');
 // play as an existing college RB
 localStorage.clear();SLOT=5;newC();pos.value='RB';rbPosUI();tcStart();await until(h2(/existing college RB/));F(/existing college RB/.test(ui.querySelector('h2').textContent),'college RB school list');{const b0=ui.querySelector('.row button');b0.click();await until(()=>!b0.isConnected&&ui.querySelector('.row button')&&ui.querySelector('.row b'))}
 const bk=ui.querySelector('.row button');F(!!bk,'no backs on the school list');if(bk){const nm_=ui.querySelector('.row b').textContent;bk.click();await until(()=>S.name===nm_&&S.stage==='col');save=()=>{};const C=rost('h.0');F(S.name===nm_&&C[0].n===nm_&&C[0].pos==='RB'&&S.stage==='col','college takeover: you are not him');F(copies(nm_)===1,'college takeover: two of him');F(rbTQ(C).n!==nm_,'college takeover: no team QB')}
 // QB careers: the QB lists are still QB lists
 localStorage.clear();SLOT=5;newC();tkStart();await until(h2(/existing QB/));F(/existing QB/.test(ui.querySelector('h2').textContent),'QB takeover list changed');
 }catch(e){o.err=e.message+' '+(e.stack||'').slice(0,300)}o.ok=!o.err&&!o.f.length;return o},j);
r.pageErrors=errs.filter(e=>!/ERR_FAILED/.test(e)).slice(0,3);if(r.pageErrors.length)r.ok=false;console.log(JSON.stringify(r));await b.close();process.exit(r.ok?0:1)})();
