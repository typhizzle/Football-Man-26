// ===== 🎚 SEVEN DIFFICULTY LEVELS (Tyler 2026-11-29) =====
// One table holds every number (DIFF below). Pro = 1.0 everywhere, so Pro plays exactly as before. Nothing here boosts a CPU rating or
// makes an interception/drop happen on its own: each level only scales the SAME rating-based formulas the game already uses
//  · cs   how fast defenders close on the man they cover (scaled further by each defender's coverage rating via rw)
//  · rx   how long a defender takes to react to the throw (lower = quicker)
//  · sep  your receivers' route speed (scaled further by each receiver's own rating via rw)
//  · int  interception chance where a defender can reach the ball (still built from coverage, distance, accuracy, contested)
//  · ctc  contested-catch base · drop  uncontested catch adjustment
//  · rw   how strongly ratings decide outcomes (1 = today; higher = elite players feel more elite, weak ones weaker)
//  · thr  a ball thrown into defenders with no receiver near: chance it is picked (only when a defender can actually reach it)
//  · dbl  extra pick chance when 2+ defenders are around the catch point (double coverage)
//  · qbf  YOUR QB tackled without sliding: Generational/Greatest use Carrying as the main factor (60 Carrying ~17.5% on Generational);
//         other levels scale today's formula. CPU backs/receivers keep today's (uncommon) fumbles.
window.DIFF={
 greatest:    {n:'The Greatest',       cs:1.12, rx:.55, sep:.96, int:1.8, ctc:.80, drop:-.06, rw:1.8, thr:.92, dbl:.25, qbf:{at60:.22}},
 generational:{n:'Generational Talent',cs:1.085,rx:.68, sep:.97, int:1.5, ctc:.86, drop:-.045,rw:1.5, thr:.60, dbl:.15, qbf:{at60:.175}},
 allpro:      {n:'All-Pro',            cs:1.02, rx:.92, sep:.99, int:1.12,ctc:.96, drop:-.01, rw:1.15,thr:.15, dbl:.04, qbf:{mult:1.1}}   /* Tyler: just a little harder than Pro, still plays like Pro */,
 pro:         {n:'Pro',                cs:1,    rx:1,   sep:1,   int:1,   ctc:1,   drop:0,    rw:1,   thr:0,   dbl:0,   qbf:{mult:1}},
 rookie:      {n:'Rookie',             cs:.96,  rx:1.2, sep:1.03,int:.7,  ctc:1.08,drop:.02,  rw:.9,  thr:0,   dbl:0,   qbf:{mult:.7}},
 heisman:     {n:'Heisman',            cs:.92,  rx:1.4, sep:1.06,int:.45, ctc:1.15,drop:.04,  rw:.8,  thr:0,   dbl:0,   qbf:{mult:.5}},
 varsity:     {n:'Varsity',            cs:.86,  rx:1.7, sep:1.10,int:.2,  ctc:1.25,drop:.06,  rw:.7,  thr:0,   dbl:0,   qbf:{mult:.3}}};
window.DIFFORD=['greatest','generational','allpro','pro','rookie','heisman','varsity'];
window.dfK=function(){try{return (S&&DIFF[S.diff])?S.diff:'pro'}catch(e){return 'pro'}};
window.DF=function(){return DIFF[dfK()]};
// defender closing speed on a pass play (ratings matter more on higher levels): Pro returns exactly 1
window.dfCov=function(d){const f=DF();if(f.cs===1&&f.rw===1)return 1;return f.cs*(1+(f.rw-1)*(((d&&d.cov)||70)-70)/300)};
// your QB tackled while running (not a sack, not a slide): Carrying decides it on the two hardest levels
window.dfQbFum=function(base){const f=DF().qbf,sec=(S&&S.q&&S.q.sec)||60;if(f.at60!=null)return cl(f.at60*Math.pow(Math.max(5,100-sec)/40,1.5),.01,.45);return cl(base*(f.mult||1),.0002,.08)};
// receivers' route speed when you have the ball (each receiver's own rating counts more on higher levels)
(()=>{try{const _s=setup;setup=function(sw){const r=_s.apply(this,arguments);try{const f=DF();if(!sw&&!(f.sep===1&&f.rw===1)&&g.pl&&g.pl.wr)g.pl.wr.forEach(w=>{if(!w)return;const rr=w.rr||w.elu||70;w.sp=w.sp*f.sep*(1+(f.rw-1)*(rr-70)/350)})}catch(e){}return r};window.setup=setup}catch(e){}})();
// settings: pause menu and Settings
window.diffT=function(){const i=DIFFORD.indexOf(dfK());S.diff=DIFFORD[(i+1)%DIFFORD.length];try{save()}catch(e){}};
(()=>{try{const _p=pm;pm=function(){const r=_p.apply(this,arguments);try{const ov_=document.getElementById('ov'),b=ov_&&[...ov_.querySelectorAll('button')].find(x=>/^Camera:/.test(x.textContent));if(b&&!ov_.querySelector('#dfb')){const n=document.createElement('button');n.className='g';n.id='dfb';n.textContent='Difficulty: '+DF().n;n.onclick=()=>{diffT();pm()};b.parentNode.insertBefore(n,b)}}catch(e){}return r};window.pm=pm}catch(e){}})();
(()=>{try{const _s=settings;settings=function(){const r=_s.apply(this,arguments);try{if(!ui.querySelector('#dfs')){const d=ui.firstElementChild||ui,c=document.createElement('div');c.className='card';c.id='dfs';
 c.innerHTML='<b>Difficulty</b><br><small>Hardest to easiest. Pro is the standard game. Harder levels: tighter coverage, quicker defenders, better defensive hands, and ratings decide more.</small><select id=dfsel style="width:100%;font-size:18px">'+DIFFORD.map(k=>'<option value='+k+(k===dfK()?' selected':'')+'>'+DIFF[k].n+'</option>').join('')+'</select>';
 d.insertBefore(c,d.children[1]||null);c.querySelector('#dfsel').onchange=e=>{S.diff=e.target.value;try{save()}catch(_){}}}}catch(e){}return r};window.settings=settings}catch(e){}})();
