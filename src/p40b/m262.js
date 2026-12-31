// ===== 🎓 START IN COLLEGE OR THE PROS (Tyler 2026-11-30) =====
// Pick stars as always. Starting overall at the level you start: 5★ 79 · 4★ 71 · 3★ 67 · 2★ 60 · 1★ 50.
// Your earlier seasons are simulated for YOUR player only (stats from your stars). Hidden rolls, never shown:
//   high school (per year, 5★ odds, scaled down by stars ×stars/5): state title 27%, state POY 30%, national POY 8%
//   college (per year): Heisman 29.5% for 5★ (scaled the same way); national title by conference: SEC 20%, Big Ten 14%, ACC 7%, Big 12 3%, others 0
// Player Lives Matter: nobody else's name, stats or history is touched; real players are never moved or made up.
const CS_TGT={5:79,4:71,3:67,2:60,1:50},CS_CONF={'South Country Conference':.20,'Large 10 Conference':.14,'Atlantic Country Conference':.07,'Large 12 Conference':.03};
const CS_ODDS={hsChamp:.27,hsPoy:.30,hsNat:.08,heis:.295};window.CS_ODDS=CS_ODDS;window.CS_CONF=CS_CONF;window.CS_TGT=CS_TGT;
let CSOPT={lv:'hs',col:'rand',yrs:'rand'};window.CSOPT=CSOPT;
const csR=(a,b)=>a+Math.random()*(b-a),csI=(a,b)=>Math.round(csR(a,b));
const CS_RNG={hs:{g:[10,13],yds:[[700,1700],[1200,2300],[1800,2900],[2300,3500],[2800,4200]],td:[[6,15],[11,22],[17,30],[24,38],[30,48]],int:[[6,14],[5,12],[4,10],[3,9],[2,8]],pct:[[.50,.58],[.54,.61],[.57,.64],[.60,.67],[.63,.71]],ry:[[50,350],[80,450],[100,550],[150,650],[200,750]],rtd:[[0,3],[1,4],[1,6],[2,7],[3,9]],w:[[3,7],[4,8],[5,10],[6,11],[8,13]]},
 col:{g:[12,14],yds:[[900,2000],[1500,2700],[2200,3300],[2700,3900],[3100,4600]],td:[[6,14],[10,20],[16,27],[22,34],[27,45]],int:[[8,15],[7,13],[6,12],[5,10],[3,9]],pct:[[.52,.58],[.56,.62],[.59,.65],[.62,.68],[.64,.72]],ry:[[40,300],[60,380],[80,450],[120,550],[150,650]],rtd:[[0,3],[0,4],[1,5],[2,7],[3,9]],w:[[3,6],[4,8],[6,10],[7,11],[9,13]]}};
function csSeason(lv,st,champ){const R_=CS_RNG[lv],i=Math.max(1,Math.min(5,st))-1,g=csI(...R_.g),yds=csI(...R_.yds[i]),pct=csR(...R_.pct[i]),ypa=7+i*.55+csR(-.6,.6),att=Math.max(1,Math.round(yds/ypa)),cmp=Math.round(att*pct);
 let w=Math.min(g,csI(...R_.w[i]));if(champ)w=Math.max(w,g-csI(0,1));return{...Z(),g,w,l:g-w,att,cmp,yds,td:csI(...R_.td[i]),int:csI(...R_.int[i]),ry:csI(...R_.ry[i]),rtd:csI(...R_.rtd[i]),sk:csI(8,25),fum:csI(1,6)}}
window.csSeason=csSeason;
function csMeAdd(lv,s){S.cst=S.cst||{};const B=(S.cst[lv]=S.cst[lv]||{reg:Z(),post:Z()}).reg;for(const k in s){if(typeof s[k]!='number')continue;B[k]=(B[k]||0)+s[k];S.cs[k]=(S.cs[k]||0)+s[k]}}
// the hidden rolls
function csHSRolls(st){const f=st/5;return{ch:Math.random()<CS_ODDS.hsChamp*f,poy:Math.random()<CS_ODDS.hsPoy*f,nat:Math.random()<CS_ODDS.hsNat*f}}
function csColRolls(st,conf){const f=st/5;return{heis:Math.random()<CS_ODDS.heis*f,nc:Math.random()<(CS_CONF[conf]||0)}}
window.csHSRolls=csHSRolls;window.csColRolls=csColRolls;
function csSetOvr(t){const b0={...S.q};let lo=31,hi=160,best=null;for(let i=0;i<30;i++){const m=(lo+hi)/2;S.q={...b0};rescaleTo(m);const o=qo(S.q);if(!best||Math.abs(o-t)<Math.abs(qo(best)-t))best={...S.q};if(o<t)lo=m;else if(o>t)hi=m;else break}S.q=best;S.qoNew=1;S.ovP2={o:t,b:qoBase(S.q,ptGet())}}
window.csSetOvr=csSetOvr;
function csAllCols(){const L=[];(S.col||[]).forEach((c,ci)=>(c.t||[]).forEach(t=>L.push({n:t.n,conf:c.n,ci})));return L}
window.csGo=function(){const o={...CSOPT};start();if(o.lv=='hs'||!S||(S.stage||'hs')!='hs')return;try{
 const st=S.stars||3,tgt=CS_TGT[st]||67;S.csim={lv:o.lv,at:Date.now()};
 // high school: 4 seasons
 for(let y=1;y<=4;y++){const r=csHSRolls(st),s=csSeason('hs',st,r.ch);(S.htm=S.htm||[])[S.hist.length]=S.T[0].n;S.hist.push({y,...s,sim:1});csMeAdd('hs',s);if(r.ch)S.aw.push('Year '+y+': State Champions');if(r.poy)S.aw.push('Year '+y+': State Player of the Year');if(r.nat)S.aw.push('Year '+y+': National HS Player of the Year')}
 S.yr=5;S.age=18;S.grd=S.grd||{};S.grd.hs=1;S.sum=null;S.po=null;S.ss=Z();S.gs=[];
 const all=csAllCols(),pick=o.col!='rand'&&all.find(x=>x.n===o.col)||all[Math.random()*all.length|0];
 if(o.lv=='col'){S.y0=2026-S.hist.length;S.commit=pick.n;enroll(pick.n);csSetOvr(tgt);try{const L=rost('h.0');if(L&&L[0]&&L[0].n===S.name)L[0].ovr=qo(S.q)}catch(e){}HM='🎓 You are a '+st+'★ freshman '+((typeof rbCareer==='function'&&rbCareer())?'RB':'QB')+' at '+pick.n+'. Your high school career is in the books. Week 1 is up.';save();return jersey(1)}
 // the pros: high school + college, then the draft
 const ny=o.yrs=='rand'?(Math.random()<.5?3:4):+o.yrs;S.y0=2026-(S.hist.length+ny);S.commit=pick.n;enroll(pick.n);
 for(let c=1;c<=ny;c++){const r=csColRolls(st,pick.conf),s=csSeason('col',st,r.nc);S.htm[S.hist.length]=pick.n;S.hist.push({y:'C'+c,...s,sim:1});csMeAdd('col',s);if(r.heis)S.aw.push('College yr '+c+': Heisman Trophy');if(r.nc)S.aw.push('College yr '+c+': National Champions')}
 S.cy=ny;S.cdone=ny>=4?1:0;S.grd.col=1;S.age=18+ny;S.ss=Z();S.gs=[];S.csum={aw:[],rk:0,champ:'-',heis:[]};
 csSetOvr(tgt);draftStart();csSetOvr(tgt);try{(S.dr&&S.dr.P||[]).forEach(p=>{if(p&&p.me)p.ovr=qo(S.q)})}catch(e){}
 HM='🏈 '+ny+' years at '+pick.n+' are in the books. Draft day is here.';save();jersey(1)}catch(e){console.warn('csGo',e);try{hub()}catch(x){}}};
// the create screen: where you start, which college, how many college years
(()=>{const _n=newC;newC=function(){const r=_n.apply(this,arguments);try{const bt=[...ui.querySelectorAll('button')].find(x=>x.getAttribute('onclick')=='start()');if(!bt||ui.querySelector('#cslv'))return r;bt.setAttribute('onclick','csGo()');
 const d=document.createElement('div');d.className='card';d.id='cscard';d.innerHTML=`<label>Start your career in<select id=cslv onchange="CSOPT.lv=this.value;csOpts()"><option value=hs>High school (freshman)</option><option value=col>College (freshman, high school simulated)</option><option value=pro>The pros (draft day, high school + college simulated)</option></select></label><div id=csmore></div><small>Starting overall by stars: 5★ 79 · 4★ 71 · 3★ 67 · 2★ 60 · 1★ 50.</small>`;bt.parentNode.insertBefore(d,bt);CSOPT.lv='hs';CSOPT.col='rand';CSOPT.yrs='rand'}catch(e){}return r}})();
window.csOpts=function(){const m=document.getElementById('csmore');if(!m)return;if(CSOPT.lv=='hs'){m.innerHTML='';return}let cols=[];try{cols=(S&&S.col&&S.stage)?[]:[];cols=csPreview()}catch(e){}
 const grp={};cols.forEach(c=>(grp[c.conf]=grp[c.conf]||[]).push(c.n));
 m.innerHTML=`<label>College<select id=cscol onchange="CSOPT.col=this.value"><option value=rand>Random</option>${Object.keys(grp).map(k=>`<optgroup label="${k}">${grp[k].sort().map(n=>`<option value="${String(n).replace(/"/g,'&quot;')}" ${CSOPT.col==n?'selected':''}>${n}</option>`).join('')}</optgroup>`).join('')}</select></label>${CSOPT.lv=='pro'?`<label>Years in college<select id=csyrs onchange="CSOPT.yrs=this.value"><option value=rand>Random (3 or 4)</option><option value=3 ${CSOPT.yrs=='3'?'selected':''}>3 (declared early)</option><option value=4 ${CSOPT.yrs=='4'?'selected':''}>4</option></select></label>`:''}`};
// the create screen has no world yet: list the colleges from a preview of the league (the same schools a new career gets)
// only the schools every new league has (a few smaller schools get made-up names per career; listing those let you pick a school that
// then didn't exist, and you were silently sent somewhere random). Fixed 2026-12-05.
function csPreview(){if(window.CSCOLS)return window.CSCOLS;let L=[];try{const keep=typeof S!='undefined'?S:null;const one=sd=>{const o=[];(mkLg(sd).col||[]).forEach(c=>(c.t||[]).forEach(t=>o.push({n:t.n,conf:c.n})));return o};
 L=one(101);for(const sd of [2027,30331,404141,5051,616161,70707,818181]){const nx=new Set(one(sd).map(x=>x.n));L=L.filter(x=>nx.has(x.n))}try{S=keep}catch(e){}}catch(e){console.warn('csPreview',e)}return window.CSCOLS=L}
window.csPreview=csPreview;
