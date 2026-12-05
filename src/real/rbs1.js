// RUNNING BACK SWEEP (Tyler 2026-12-04: "do a bug check on these running backs before I do it" + "make sure everything is tappable").
// Plays an RB career the way a person does, with real taps where it matters, and checks every bug the sweep found stays fixed.
const H=require('./h.js');(async()=>{let {b,pg,errs}=await H.open({file:process.env.F,w:390,h:844});const w=ms=>new Promise(r=>setTimeout(r,ms));const F=[];const ok=(c,m)=>{if(!c)F.push(m)};
// a real tap: scroll the thing into view like a thumb would, wait, then tap its middle; report anything covering it
const tap=async(fn)=>{await pg.evaluate(fn=>{const el=eval(fn);if(el)el.scrollIntoView({block:'nearest'})},fn);await w(700);
 const r=await pg.evaluate(fn=>{const el=eval(fn);if(!el)return {err:'missing'};const q=el.getBoundingClientRect(),x=q.left+q.width/2,y=q.top+q.height/2,t=document.elementFromPoint(x,y);return {x,y,cov:t&&t!==el&&!el.contains(t)?(t.id||t.className||t.tagName)+' '+(t.textContent||'').slice(0,30):null}},fn);
 if(r.err)return r;await pg.mouse.click(r.x,r.y);await w(500);return r};
const B=re=>`[...document.querySelectorAll('button')].filter(b=>b.offsetParent!==null&&${re}.test(b.textContent)).pop()`;
await pg.evaluate(()=>{localStorage.clear();window.confirm=()=>true;window.alert=()=>{};menuMain()});await w(500);
// A. create a running back by tapping (the yellow "scroll for more" pill used to sit on "Start career", so the tap scrolled instead)
let r=await tap(B('/Start a new career/'));ok(!r.cov,'A new-career button covered: '+r.cov);r=await tap(B('/Single-player career/'));ok(!r.cov&&!r.err,'A single-player button '+JSON.stringify(r));
r=await tap(`document.querySelector('.posb button[data-v=RB]')`);ok(!r.cov,'A RB button covered: '+r.cov);
r=await tap(B('/^Start career$/'));ok(!r.cov,'A create Start career covered: '+r.cov);
let st=await pg.evaluate(()=>(ui.querySelector('h2')||{}).textContent);ok(/Design your jersey/.test(st),'A Start career tap did not reach the jersey screen: '+st);
r=await tap(B('/^Start career$/'));ok(!r.cov,'A jersey Start career covered: '+r.cov);await w(1200);
st=await pg.evaluate(()=>({rb:!!(S&&S.q&&S.q.rb),lr:!!LR}));ok(st.rb,'A no RB career after the taps '+JSON.stringify(st));
await pg.evaluate(()=>{try{if(LR)lrExit()}catch(e){}hub()});await w(400);
// B. training: the 10 running back ratings; a real tap on Agility's +1 raises Agility and the RB overall uses it
const T=await pg.evaluate(()=>{S.pts=40;hub();const card=[...ui.querySelectorAll('.card')].find(c=>/^Training points/.test((c.querySelector('b')||{}).textContent||''));return {rows:[...card.querySelectorAll('.row span')].map(s=>s.textContent),txt:ui.innerText}});
ok(T.rows.join()==='Speed,Acceleration,Agility,Strength,Carrying,Vision,Catching,Elusiveness,Trucking,Stiff arm','B training rows '+T.rows.join());
ok(!/Accuracy|Throw power/.test(T.rows.join()),'B QB ratings in RB training');
const a0=await pg.evaluate(()=>({agi:S.q.agi,pts:S.pts,ovr:rbcOvr(S.q)}));
r=await tap(`[...ui.querySelectorAll('button')].find(b=>b.getAttribute('onclick')==="up('agi')")`);ok(!r.cov,'B +1 Agility covered '+r.cov);
const a1=await pg.evaluate(()=>({agi:S.q.agi,pts:S.pts,ovr:rbcOvr(S.q)}));ok(a1.agi===a0.agi+1&&a1.pts===a0.pts-2,'B Agility tap did not train it '+JSON.stringify([a0,a1]));
const sp=await pg.evaluate(()=>{const p=S.pts,v=S.q.spd;up('spd');return {cost:p-S.pts,up:S.q.spd-v}});ok(sp.cost===4&&sp.up===1,'B Speed costs 4 like a QB\'s speed '+JSON.stringify(sp));
const msg=await pg.evaluate(()=>{S.pts=1;up('vis');return ui.innerText.match(/[^\n]*costs \d+ training points[^\n]*/)?.[0]||ui.innerText.slice(0,300)});ok(/\+1 Vision costs 2 training points/.test(msg),'B the not-enough-points message names the rating: '+msg);
// C. words: no "throws right", no "sacked" on a back's hub; mirror ratings follow (sim fumbles read Carrying)
const C=await pg.evaluate(()=>{S.q.car=88;save();hub();return {t:ui.innerText,sec:S.q.sec,mob:S.q.mob,spd:S.q.spd,pow:S.q.pow,str:S.q.str}});
ok(!/throws (right|left)/.test(C.t),'C "throws right" on an RB hub');ok(!/\d+ sacked/.test(C.t),'C "sacked" on an RB hub');
ok(C.sec===88&&C.mob===C.spd&&C.pow===C.str,'C old QB-named ratings do not follow the RB ones '+JSON.stringify(C).slice(-120));
// D. Coach Lane's advice names real ratings for every RB type
const D=await pg.evaluate(()=>{const out=[];for(const t of RBT){S.arch=t.n;rbAN();let said='';try{said=lrAdv(1)}catch(e){said='ERR '+e.message}out.push(t.n+': '+said)}return out});
D.forEach(s=>ok(s&&!/undefined|ERR| a [AEIOU]/.test(s),'D Coach Lane says: '+s));
// E. the coach grade judges a back by what he did with his touches; a backup is never "benched"
const E=await pg.evaluate(()=>{const g1=rbGsc({rbm:1,rc:6,ry:40,rec:1,recy:9},1),g2=rbGsc({rbm:1,rc:6,ry:12,rec:1,recy:3},1),g3=rbGsc({rbm:1,rc:20,ry:110,rtd:1,rec:3,recy:30},1),g4=rbGsc({rbm:1,rc:18,ry:40,fum:2},0);
 S.instS=0;const top=rbRoomTop();S.q.spd=S.q.acl=S.q.agi=S.q.str=S.q.car=S.q.vis=S.q.cth=S.q.elu=S.q.trk=S.q.sta=Math.max(30,top-15);const backupOk=rbBenchOk();S.instS=1;const starterOk=rbBenchOk();return {g1,g2,g3,g4,backupOk,starterOk}});
ok(E.g1>=70,'E a backup with 6.7 a carry should grade well: '+E.g1);ok(E.g2<E.g1,'E a bad backup game should grade lower');ok(E.g3>=80,'E a big starter game: '+E.g3);ok(E.g4<45,'E two fumbles and 2.2 a carry: '+E.g4);
ok(E.backupOk===false&&E.starterOk===true,'E only a starting back can be benched '+JSON.stringify(E));
// F. the weight room and drills (prison) raise running back ratings, with running back words
const Fp=await pg.evaluate(()=>{const s0={str:S.q.str,trk:S.q.trk,agi:S.q.agi,vis:S.q.vis,elu:S.q.elu,cth:S.q.cth};try{crJail(80,0)}catch(e){return {err:e.message}}const p=S.cr.pr;const msgs=[];
 for(let i=0;i<5;i++){p.hr=10;p.loc='weights';crAct('lift',1);msgs.push(ui.innerText.match(/[^\n]*(weight room|Good lift)[^\n]*/)?.[0]||'')}
 for(let i=0;i<6;i++){p.hr=10;p.loc='yard';crAct('drill',1);msgs.push(ui.innerText.match(/[^\n]*(drills|Cone cuts|Sharp work)[^\n]*/)?.[0]||'')}
 const s1={str:S.q.str,trk:S.q.trk,agi:S.q.agi,vis:S.q.vis,elu:S.q.elu,cth:S.q.cth};return {msgs,gain:Object.keys(s0).reduce((a,k)=>a+(s1[k]-s0[k]),0)}});
ok(!Fp.err,'F prison '+Fp.err);if(!Fp.err){ok(Fp.gain===2,'F lift + drills should give 2 RB rating points: '+Fp.gain);ok(!Fp.msgs.some(m=>/QB drills|throws|undefined/.test(m)),'F QB words in RB prison training: '+Fp.msgs.join(' | '))}
// G. college pages: the RB room and the start chance against the school's running back
const G=await pg.evaluate(()=>{S.cr.pr=null;hub();colList();const t=ui.innerText;colRoster(0,1);return {t,room:[...ui.querySelectorAll('.card b')].map(b=>b.textContent).filter(x=>/room/.test(x)),rb:rbTeamRB(S.col[0].t[1]).length}});
ok(/its RB room/.test(G.t),'G college list still says QB room');ok(G.room.length&&G.room.every(x=>/^RB room/.test(x)),'G school page rooms: '+G.room.join(' / '));ok(G.rb>=1,'G no running back found for the school');
// H. in a game: no throw hint for a back, the paused grade reads a letter, the camera skips the QB-only views
console.error('H');const Hh=await pg.evaluate(()=>{hub();let e=evt();if(e.t=='bye'){play();e=evt()}S.instS=1;const said=[];const _f=CanvasRenderingContext2D.prototype.fillText;CanvasRenderingContext2D.prototype.fillText=function(s){said.push(String(s));return _f.apply(this,arguments)};
 return new Promise(res=>{const T0=setTimeout(()=>res({err:'timeout'}),9000);try{startGame(e.o,e.t);if(typeof g=='undefined'||!g||!g.st){try{ovHide()}catch(x){}startGame(e.o,e.t)}}catch(x){}setTimeout(()=>{try{try{ovHide()}catch(x){}try{g.ph='pre';setup()}catch(x){}const cams=[];for(let i=0;i<6;i++){camb();cams.push(CAMI)}
  g.st.rc=8;g.st.ry=50;let grade='';const _o=ovShow;ovShow=function(h){grade=h;return _o.apply(this,arguments)};try{pm()}catch(x){grade='ERR '+x.message}ovShow=_o;
  setTimeout(()=>{CanvasRenderingContext2D.prototype.fillText=_f;clearTimeout(T0);res({cams,grade:(grade.match(/Coach grade this game: <b>[^<]*/)||[''])[0],thr:said.filter(s=>/TO THROW|= THROW/.test(s)).length,lbl:$('#camb').textContent})},600)}catch(x){clearTimeout(T0);CanvasRenderingContext2D.prototype.fillText=_f;res({err:x.message+' '+(x.stack||'').split('\n')[1]})}},1500)})});
ok(!Hh.err,'H game section: '+Hh.err);if(Hh.err)Hh.cams=[];
ok(Hh.cams.includes(1)&&!Hh.cams.includes(2),'H RB camera: first-person must be in the cycle (Tyler 2026-12-05), the QB flick view must not '+Hh.cams);ok(!/QB/.test(Hh.lbl),'H camera label '+Hh.lbl);
ok(/Coach grade this game: <b>[A-F]/.test(Hh.grade),'H paused grade for a back: '+Hh.grade);ok(Hh.thr===0,'H throw hint drawn for a back');
// I. a pro back taken over through the real buttons: "Starting RB", no QB pass-type card; a QB's pass-type +1 with no points says why
console.error('I: fresh page');await b.close();({b,pg,errs}=await H.open({file:process.env.F,w:390,h:844}));
await pg.evaluate(()=>{localStorage.clear();window.confirm=()=>true;window.alert=()=>{};SLOT=2;S=null;newC();posPick('RB')});await w(300);console.error('I: tap existing pro');
r=await tap(B('/existing pro RB/'));await w(1200);
console.error('I: pick');r=await tap(`[...ui.querySelectorAll('[onclick]')].filter(e=>/rbTkGo/.test(e.getAttribute('onclick')))[3]`);await w(1500);
const I=await pg.evaluate(()=>{try{if(LR)lrExit()}catch(e){}hub();const t=ui.innerText;return {stage:S.stage,rb:!!S.q.rb,startQB:/(Starting|Backup) QB/.test(t),startRB:/(Starting|Backup|Benched) RB/.test(t),pt:/Pass types/.test(t)}});
ok(I.stage==='pro'&&I.rb,'I pro RB takeover by taps failed '+JSON.stringify(I));ok(!I.startQB&&I.startRB,'I pro hub role line '+JSON.stringify(I));ok(!I.pt,'I QB pass types card shown to a back');
console.error('I: leaderboard');r=await tap(`[...ui.querySelectorAll('[onclick]')].find(e=>/ldAll\\('P'\\)/.test(e.getAttribute('onclick')))`);await w(800);const LB=await pg.evaluate(()=>(ui.querySelector('h2')||{}).textContent||'');ok(r&&!r.err&&!r.cov&&/^League stats/.test(LB),'I pro Leaderboard heading: '+LB+' '+JSON.stringify(r));
console.error('I2');const I2=await pg.evaluate(()=>{SLOT=3;S=null;newC();posPick('QB');csGo();try{jsave(1)}catch(e){}try{if(LR)lrExit()}catch(e){}S.pts=0;hub();const b=[...ui.querySelectorAll('button')].find(x=>/ptUp/.test(x.getAttribute('onclick')||''));if(!b)return 'no pass type button for a QB';b.click();return ui.innerText.match(/[^\n]*costs 2 training points[^\n]*/)?.[0]||'nothing said'});
ok(/Lob pass costs 2 training points|Touch pass costs|Bullet pass costs/.test(I2),'I QB pass-type +1 with no points: '+I2);
const pe=errs.filter(e=>!/ERR_FAILED|favicon/.test(e));ok(!pe.length,'page errors '+pe.slice(0,3));
console.log(JSON.stringify({I,I2,D,msg,T:T.rows,a0,a1,E,F:Fp,G:G.room,H:Hh,F_:F},null,1));console.log(F.length?'FAIL rbs1':'PASS rbs1');await b.close();process.exit(F.length?1:0)})();
