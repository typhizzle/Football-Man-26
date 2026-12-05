// ===== 🧍 YOU ARE YOU: your name on your jersey, your starting spot, no nonsense notices on day one =====
// Tyler 2026-12-05 (RB career started by taking over a pro back): "why are random jersey names appearing on the back of my jersey that
// should never happen" — the locker room showed "DUBSTON", the random name the new-career screen had made before he picked his player.
// And "It said this person has replaced your spot on the depth chart ... That's so retarded. Don't do shit like that."
// 1. The name on your back is your own (your last name, or the name plate you typed yourself). Your saved jersey kept the name it was made with, and only the QB takeover
//    updated it, so after an RB takeover (or any name change) the old name stayed. Now it follows your name on every load, every
//    screen and every save. Saves that already have the wrong name get their right name back the moment they open.
// 2. Running backs: on your team the best other back is next in line after you (the free agent who filled the empty roster slot is a
//    bench player, not RB1).
// 3. A brand-new career doesn't open with save-repair notices ("NYPD University moves conferences", "League ages caught up: 454
//    players..."). Those repairs still happen, quietly; the notices are only for old saves that are being updated.
(()=>{
const last=n=>{try{return (typeof nmLast==='function'?nmLast(n):String(n).split(' ').lnPop()).toUpperCase()}catch(e){return String(n||'').toUpperCase()}};
//    The name plate you choose on "Design your jersey" (Name on jersey) is yours and is never changed. It changes only when you become
//    somebody else (any takeover): then it reads the new man's last name. S.jyFor = whose name plate it is.
window.jyFix=function(s){try{s=s||S;if(!s||!s.name||!s.jy)return false;const want=last(s.name);let ch=false;
 if(s.jyFor==null){if((s.tk||s.tkc||s.tkRB)&&s.jy.nm!==want){s.jy.nm=want;ch=true}s.jyFor=s.name}   // older saves: a takeover career's plate must be his name
 else if(s.jyFor!==s.name){s.jy.nm=want;s.jyFor=s.name;ch=true}
 return ch}catch(e){return false}};
(()=>{try{const _m=mig;mig=function(){const r=_m.apply(this,arguments);try{if(r)jyFix(r)}catch(e){}return r}}catch(e){}})();
(()=>{try{const _s=save;save=function(){try{jyFix()}catch(e){}return _s.apply(this,arguments)};window.save=save}catch(e){}})();
// the best other back is next after you
window.rbRoomFix=function(){try{if(!S||!S.T||!(typeof rbCareer==='function'&&rbCareer()))return 0;const st=S.stage||'hs';if(st!=='pro'&&st!=='col')return 0;
 const L=rost('h.0');if(!Array.isArray(L))return 0;const k=(typeof POSL!=='undefined'&&POSL.indexOf('RB')>=0)?POSL.indexOf('RB'):1;const a=L[k];if(!a||a.n===S.name||a.pos!=='RB')return 0;
 let bj=-1;L.forEach((z,j)=>{if(j>=23&&z&&z.pos==='RB'&&z.n!==S.name&&(z.ovr||0)>(a.ovr||0)&&(bj<0||(z.ovr||0)>(L[bj].ovr||0)))bj=j});if(bj<0)return 0;
 const b=L[bj];['dn','qn','qp'].forEach(f=>{const va=a[f],vb=b[f];if(vb!==undefined)a[f]=vb;else delete a[f];if(va!==undefined)b[f]=va;else delete b[f]});L[k]=b;L[bj]=a;return 1}catch(e){return 0}};
// day one: repairs run, notices don't
const QUIET=[/🚔 NYPD University moves into[^)]*\)\. The Cops & Robbers Bowl is now played every year\.\s*/g,/🎂 League ages caught up with the calendar: \d+ players were younger than their years in the league\.\s*/g];
const quiet=()=>{try{if(S&&typeof S.fmsg==='string'){QUIET.forEach(rx=>S.fmsg=S.fmsg.replace(rx,''));S.fmsg=S.fmsg.trim()}if(typeof HM==='string')QUIET.forEach(rx=>HM=HM.replace(rx,''))}catch(e){}};
(()=>{try{const _s=start;start=function(){const r=_s.apply(this,arguments);try{if(S){S.quietFix=1;quiet()}}catch(e){}return r};window.start=start}catch(e){}})();
(()=>{try{const _h=hub;hub=function(){try{if(S){jyFix();rbRoomFix();
  if(S.quietFix){if(S.stage==='pro'&&!S.agefx2&&typeof ageFix==='function')ageFix(S);quiet();if((S.gs&&S.gs.length)||(S.wk||0)>1)delete S.quietFix}}}catch(e){}
 const r=_h.apply(this,arguments);try{if(S&&S.quietFix)quiet()}catch(e){}return r};window.hub=hub}catch(e){}})();
// 4. College RB takeover: picking the school enrolled a stand-in player for a moment, and the coach's redshirt talk fired for HIM, on top of
//    the list of backs (and used up the redshirt decision for a player you never were). While you are still picking, no coach talks;
//    once you are the back you picked, the normal rules apply to you.
(()=>{try{const _r=rsChk;window.rsChk=function(){if(window.__tkPick)return;return _r.apply(this,arguments)};rsChk=window.rsChk}catch(e){}})();
(()=>{try{const _s=window.rbTcSchool;window.rbTcSchool=function(){window.__tkPick=1;return _s.apply(this,arguments)}}catch(e){}})();
(()=>{try{const _g=window.rbTcGo;window.rbTcGo=function(){const r=_g.apply(this,arguments);window.__tkPick=0;try{setTimeout(()=>{try{if(S&&S.stage=='col'&&ui.style.display!='none'&&!OV_open())rsChk()}catch(e){}},80)}catch(e){}return r}}catch(e){}})();
(()=>{try{const _m=menuMain;menuMain=function(){window.__tkPick=0;return _m.apply(this,arguments)};window.menuMain=menuMain}catch(e){}})();
// anything that draws you (locker room, house, field, sideline, celebrations) reads the jersey: make sure it is right first
['lroom','homeWalk','hvWalk','fieldWalk','startGame','pzWalk','wedWalk'].forEach(n=>{try{const f=window[n];if(typeof f!=='function')return;window[n]=function(){try{jyFix()}catch(e){}return f.apply(this,arguments)}}catch(e){}});
})();
