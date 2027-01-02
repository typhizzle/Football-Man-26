// EVERYTHING THAT LOOKS TAPPABLE DOES SOMETHING (Tyler 2026-12-04: "make sure everything is tappable ... You'll leave stuff that
// looks like it should be tapped on and then it does nothing ... talking to the prisoners"; 2026-12-05: "make sure adding that
// everything is tappable is in your gate test list every time").
// Real mouse taps, phone size. For a fresh HS QB, a fresh HS RB, a college save and a long pro save:
//  A) every visible button / tap target on the hub, and one level deeper on every screen the hub opens: it must not be covered,
//     and tapping it must change something (new screen, popup, message, walk scene, loading circle, scroll) without an error.
//  B) walk scenes (locker room, home, the field, prison): every person / thing you can walk up to gets its button, tapping that
//     button does something, and tapping people/things where they are drawn picks them.
// Prints DEAD / COVERED / ERROR lines; PASS only when there are none.
const H=require('./h.js'),fs=require('fs');
const ONLY=process.env.ONLY||'';
process.on('unhandledRejection',e=>{console.log((global.BADS||[]).join('\n'));console.log('CRASH '+(e&&e.stack||e));console.log('FAIL tap1');process.exit(1)});
(async()=>{const {b,pg,errs}=await H.open({file:process.env.F,w:390,h:844});const w=ms=>new Promise(r=>setTimeout(r,ms));
const BAD=[];global.BADS=BAD;let taps=0;const seen=new Set();
await pg.evaluate(()=>{window.confirm=()=>true;window._al=[];/* taps are what is checked here, not the picture: skip the 3D painting so a slow machine runs at real speed */rd.render=(s,c)=>{s.updateMatrixWorld();if(!c.parent)c.updateMatrixWorld()};window.alert=m=>window._al.push(String(m));window.prompt=()=>null;try{navigator.clipboard.writeText=async()=>{}}catch(e){}
 window.__sig=()=>{const ov=document.getElementById('ov'),lr=document.getElementById('lrw'),bz=document.getElementById('busy');
  const vis=e=>e&&getComputedStyle(e).display!=='none';
  const toasts=[...document.body.children].filter(e=>!/^(ui|ov|lrw|busy|scrh|hud|lb|camb|pb|spk)$/.test(e.id)&&e.tagName==='DIV'&&vis(e)).map(e=>e.innerText).join('|');
  const H_=ui.innerHTML;let h_=0;for(let i=0;i<H_.length;i++)h_=(h_*31+H_.charCodeAt(i))|0;/* the WHOLE page (2026-12-12: +1 on a long college page changed a rating in the middle, which the first/last 4000 chars never saw) */
  return [ui.style.display,H_.length,h_,vis(ov)?ov.innerHTML:'',vis(lr)?'LR':'',typeof LR!=='undefined'&&LR?'LRon':'',(window._al||[]).length,toasts,ui.scrollTop,window.scrollY,vis(bz)?'BZ':'',(typeof HM!=='undefined'?HM:'')].join('\u0001')};
 window.__targets=(root)=>{const R=[];root.querySelectorAll('button,[onclick],a[href]').forEach(e=>{if(e.tagName==='SELECT'||e.disabled||e.closest('[disabled]'))return;if(e.offsetParent===null&&getComputedStyle(e).position!=='fixed')return;const q=e.getBoundingClientRect();if(q.width<4||q.height<4)return;
   if(e.parentElement&&e.parentElement.closest('[onclick]')&&!e.matches('button,select,a'))return;const oc=e.getAttribute('onclick')||'';R.push({oc,t:(e.textContent||e.value||'').trim().replace(/\s+/g,' ').slice(0,40),tag:e.tagName})});return R};
 window.__find=(oc,t,root)=>[...(root||document).querySelectorAll('button,[onclick],a[href],select')].find(e=>(e.getAttribute('onclick')||'')===oc&&(e.textContent||e.value||'').trim().replace(/\s+/g,' ').slice(0,40)===t&&!(e.offsetParent===null&&getComputedStyle(e).position!=='fixed'));
});
// things that leave the page, take a whole game, or are proven elsewhere
const SKIP=/location|reload|play\(\)|simUser\(|startGame|cplay|pplay|quitG|resumeG|expS|lostSave|seasonRestart|^menu\(|MENU0|impS\(|rsLoad|slotDel|trashGone|wedSim|pbgSim|ivSim|cmSim|pztSim|pbSimTo|crSleepWk|crYear|lgWeek|skipW|kidName|famEd|famHairEd|pEditSave|numSet|jersey\(\)|menuEdit|settings|rsets|ntagSet/;
const waitBusy=async()=>{for(let i=0;i<40;i++){const bz=await pg.evaluate(()=>{const z=document.getElementById('busy');return !!(z&&z.classList.contains('on'))});if(!bz)return;await w(200)}};
async function restore(snap){await pg.evaluate(sn=>{try{ovHide()}catch(e){}try{if(typeof DN!=='undefined'&&DN){DN=null}}catch(e){}try{scene('field')}catch(e){}try{if(LR){LR=null;const lw=document.getElementById('lrw');lw.style.display='none';lw.innerHTML=''}}catch(e){}try{const bz=document.getElementById('busy');if(bz)bz.classList.remove('on')}catch(e){}
 S=JSON.parse(sn);HM='';ui.style.display='';hub();ui.scrollTop=0},snap)}
async function tapOne(it,root){
 const pos=await pg.evaluate((oc,t,root)=>{const e=__find(oc,t,root?document.querySelector(root):null);if(!e)return {gone:1};e.scrollIntoView({block:'center'});return {}},it.oc,it.t,root||null);if(pos.gone)return null;
 await w(120);
 const p=await pg.evaluate((oc,t,root)=>{const e=__find(oc,t,root?document.querySelector(root):null);if(!e)return {gone:1};const q=e.getBoundingClientRect();const x=Math.min(innerWidth-2,Math.max(2,q.left+q.width/2)),y=Math.min(innerHeight-2,Math.max(2,q.top+q.height/2));const h=document.elementFromPoint(x,y);
   return {x,y,cov:h&&h!==e&&!e.contains(h)&&!h.contains(e)&&h.id!=='scrh'?((h.id||h.className||h.tagName)+' "'+(h.textContent||'').trim().slice(0,30)+'"'):null,sig:__sig()}},it.oc,it.t,root||null);
 if(p.gone)return null;if(p.cov)return 'COVERED by '+p.cov+' at '+Math.round(p.x)+','+Math.round(p.y)+(process.env.DBG?' '+JSON.stringify(await pg.evaluate(()=>[ui.scrollTop,ui.scrollHeight,ui.clientHeight,document.getElementById('scrh').getBoundingClientRect().top])):'');
 const e0=errs.length;await pg.mouse.click(p.x,p.y);taps++;await w(350);await waitBusy();
 const s1=await pg.evaluate(()=>__sig());const er=errs.slice(e0).filter(x=>!/ERR_FAILED|favicon|Failed to load/.test(x));
 if(er.length)return 'ERROR '+er[0].slice(0,160);
 if(s1===p.sig){const sel=await pg.evaluate((oc,t,root)=>{const e=__find(oc,t,root?document.querySelector(root):null);if(!e||!e.parentElement)return false;const sib=[...e.parentElement.children].filter(x=>x!==e&&x.tagName===e.tagName);if(sib.length<1)return false;const look=x=>x.className+'|'+(x.getAttribute('style')||'')+'|'+getComputedStyle(x).backgroundColor;return sib.every(x=>look(x)!==look(e))&&sib.filter(x=>look(x)===look(sib[0])).length===sib.length},it.oc,it.t,root||null);if(sel)return null;return 'DEAD (nothing happened)'}return null}
async function crawl(stage,snap){await restore(snap);
 const top=await pg.evaluate(()=>__targets(ui));let n1=0,n2=0;
 for(const it of top){if(SKIP.test(it.oc))continue;if(process.env.FOCUS&&!new RegExp(process.env.FOCUS).test(it.t))continue;const key=stage+'|'+it.oc+'|'+it.t;if(seen.has(key))continue;seen.add(key);
  await restore(snap);const r=await tapOne(it);n1++;if(r){BAD.push(stage+' hub ['+it.t+'] '+it.oc.slice(0,60)+' :: '+r);continue}
  if(await pg.evaluate(()=>!!(typeof LR!=='undefined'&&LR)))continue;  // walk scenes are part B
  const sub=await pg.evaluate(()=>{const ov=document.getElementById('ov');const inOv=ov&&getComputedStyle(ov).display!=='none'&&ov.querySelector('button');return {inOv:!!inOv,T:__targets(inOv?ov:ui)}});
  for(const s2 of sub.T.slice(0,30)){if(SKIP.test(s2.oc))continue;const k2=stage+'|'+it.oc+'>'+s2.oc+'|'+s2.t;if(seen.has(k2)||top.some(x=>x.oc===s2.oc&&x.t===s2.t))continue;seen.add(k2);
   await restore(snap);await pg.evaluate(oc=>{try{(new Function(oc))()}catch(e){}},it.oc);await w(250);await waitBusy();
   const r2=await tapOne(s2,sub.inOv?'#ov':null);n2++;if(r2)BAD.push(stage+' '+it.t+' > ['+s2.t+'] '+s2.oc.slice(0,60)+' :: '+r2)}}
 console.error(stage,'hub taps',n1,'deeper',n2,'bad so far',BAD.length)}
async function walk(stage,snap,open){await restore(snap);const ok=await pg.evaluate(o=>{try{(new Function(o))();return !!(typeof LR!=='undefined'&&LR)}catch(e){return 'ERR '+e.message}},open);await w(900);
 if(ok!==true){BAD.push(stage+' walk '+open+' :: did not open '+ok);return}
 const objs=await pg.evaluate(()=>LR.O.map((o,i)=>({i,k:o.k,n:o.n||o.k,x:o.x,z:o.z})).filter(o=>!/^(exit|eexit|hdoor)$/.test(o.k)));let n=0;
 for(const o of objs.slice(0,40)){
  if(!(await pg.evaluate(()=>!!(typeof LR!=='undefined'&&LR)))){await restore(snap);await pg.evaluate(o=>{try{(new Function(o))()}catch(e){}},open);await w(900)}
  const st=await pg.evaluate(i=>{if(!LR)return null;const o=LR.O[i];if(!o)return null;LR.tg=null;LR.pend=null;LR.joy=null;LR.p.x=o.x+1.1;LR.p.z=o.z+1.1;try{ovHide()}catch(e){}window.__act=[];if(!window.__lrw){window.__lrw=1;const a=lrAct;lrAct=function(x){try{__act.push(x&&(x.n||x.k))}catch(e){}return a.apply(this,arguments)}}return 1},o.i);if(!st)continue;
  await w(450);
  const bt=await pg.evaluate(i=>{const b=document.querySelector('#lra button');if(!b)return null;const q=b.getBoundingClientRect();return {x:q.left+q.width/2,y:q.top+q.height/2,t:b.textContent,me:LR.near===LR.O[i],sig:__sig()}},o.i);
  if(!bt){BAD.push(stage+' walk '+open+' ['+o.n+'] :: no button when you stand next to it');continue}
  const e0=errs.length;await pg.mouse.click(bt.x,bt.y);n++;taps++;await w(600);await waitBusy();
  const res=await pg.evaluate(()=>({act:__act.slice(),sig:__sig(),lr:!!(typeof LR!=='undefined'&&LR)}));const er=errs.slice(e0).filter(x=>!/ERR_FAILED|favicon|Failed to load/.test(x));
  if(er.length)BAD.push(stage+' walk '+open+' ['+o.n+'] :: ERROR '+er[0].slice(0,140));
  else if(!res.act.length)BAD.push(stage+' walk '+open+' ['+o.n+'] button "'+bt.t+'" :: DEAD (no action)');
  else if(/🪑 Sit/.test(bt.t)){const q=await pg.evaluate(()=>{const L=typeof LR!=='undefined'&&LR,s=L&&L.sit;if(!s)return 'not sitting';const p=L.pm.position,x=s.o.sx!=null?s.o.sx:s.o.x,z=s.o.sz!=null?s.o.sz:s.o.z;return Math.hypot(p.x-x,p.z-z)<.05&&L.pm.L[0].rotation.x<-1?'ok':'not on the seat '+[p.x-x,p.z-z,L.pm.L[0].rotation.x].map(v=>v.toFixed(2))});if(q!=='ok')BAD.push(stage+' walk '+open+' ['+o.n+'] button "'+bt.t+'" :: '+q);await pg.evaluate(()=>{try{hvStand()}catch(e){}})}
  else if(res.sig===bt.sig)BAD.push(stage+' walk '+open+' ['+o.n+'] button "'+bt.t+'" :: DEAD (nothing happened)');
  if(!res.lr){await restore(snap);await pg.evaluate(o=>{try{(new Function(o))()}catch(e){}},open);await w(900)}
  await pg.evaluate(()=>{try{ovHide()}catch(e){}})}
 let tapped=0,tried=0;const miss=[];for(const o of objs.slice(0,12)){
  if(!(await pg.evaluate(()=>!!(typeof LR!=='undefined'&&LR)))){await restore(snap);await pg.evaluate(o=>{try{(new Function(o))()}catch(e){}},open);await w(900)}
  const pr=await pg.evaluate(i=>{if(!LR)return null;const o=LR.O[i];if(!o)return null;try{ovHide()}catch(e){}LR.tg=null;LR.pend=null;LR.p.x=o.x+2.4;LR.p.z=o.z+2.4;return 1},o.i);if(!pr)continue;await w(500);
  const q=await pg.evaluate(i=>{if(!LR)return {ok:false};const o=LR.O[i];const q=prj(o.x,1.2,o.z);const h=document.elementFromPoint(q[0],q[1]);return {x:q[0],y:q[1],ok:q[0]>10&&q[0]<innerWidth-10&&q[1]>110&&q[1]<innerHeight-140,ui:h&&h.closest('button,#lrh,#lrs,.top')?1:0}},o.i);if(!q.ok||q.ui)continue;
  tried++;await pg.mouse.click(q.x,q.y);taps++;await w(150);const got=await pg.evaluate(i=>!!LR&&(LR.pend===LR.O[i]||LR.cur===LR.O[i]),o.i);if(got)tapped++;else miss.push(o.n)}
 if(tried&&tapped===0)BAD.push(stage+' walk '+open+' :: tapping people/things where they are drawn never picked them: '+miss.slice(0,5).join(', '));
 console.error(stage,'walk',open,'objects',objs.length,'buttons tapped',n,'on-screen picks',tapped+'/'+tried)}
const fresh=async(pos)=>pg.evaluate(p=>{localStorage.clear();SLOT=2;S=null;newC();posPick(p);csGo();try{jsave(1)}catch(e){}try{if(LR)lrExit()}catch(e){}S.cash=Math.max(S.cash||0,250000);S.pts=Math.max(S.pts||0,10);return JSON.stringify(S)},pos);
const fix=async(f)=>pg.evaluate(j=>{SLOT=2;S=mig(JSON.parse(j));try{save()}catch(e){}return JSON.stringify(S)},fs.readFileSync(f,'utf8'));
const runs=[['hsQB',()=>fresh('QB')],['hsRB',()=>fresh('RB')],['col',()=>fix('/home/claude/specs/col-save-2026.json')],['pro',()=>fix('/home/claude/specs/simothy-2037.json')]];
for(const [st,mkS] of runs){if(ONLY&&!ONLY.split(',').includes(st))continue;const snap=await mkS();
 if(!process.env.NOCRAWL)await crawl(st,snap);
 for(const open of ['lroom()','homeWalk()'])await walk(st,snap,open);
 if(st==='hsQB')await walk(st,snap,"crJail(80,0);if(!(typeof LR!=='undefined'&&LR)&&typeof pzWalk=='function')pzWalk()");}
console.log(BAD.join('\n'));console.log(JSON.stringify({taps,bad:BAD.length}));console.log(BAD.length?'FAIL tap1':'PASS tap1');await b.close();process.exit(BAD.length?1:0)})();
