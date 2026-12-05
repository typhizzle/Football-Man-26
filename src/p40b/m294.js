// ===== 📣 FANS v2: every message shows the real number of fans won or lost; songs can win OR lose fans =====
// Tyler 2026-12-05: "all the things that would say like +3 fans ... Should be like minus or whatever. Minus however many fans.
// Usually it would be at least hundreds, if not thousands, every time you add something that does fans ... when you record a
// song, it's like +3 fans. Should be more than that ... You could possibly lose fans, win fans ... recording songs with
// TyPhizzle & Wesscoastt".
// WHAT WAS WRONG: the real-number rewrite (m163) only caught a capital "Fans +", so lines like the studio's "fans +3" and GSPN's
// "fans +3" still showed popularity points, and one popularity point was worth as little as 40 fans.
// NOW:
//  - "fans +3" / "Fans -1" in any message (any capital letter) shows the real number: "📣 Fans +2,350" / "📣 Fans -1,180".
//  - one popularity point is worth at least 150 fans (or 0.5% of your fans, whichever is more), so a small thing is
//    hundreds, a big thing thousands, and a star's moves are tens or hundreds of thousands.
//  - songs: how good the verse came out decides it. A hit wins a lot (1.5–4% of your fans, at least 2,000), a solid song wins
//    some, a flop LOSES fans (0.4–1.2%, at least 300). The message says which and how many; the song list keeps it.
(()=>{
// 1. bigger minimum per popularity point (same rule as m163 otherwise: up when popularity goes up, down when it goes down)
window.fanTick=function(){try{if(!S)return;if(S.fanN==null){S.fanN=myFans();S.popSeen=S.pop;return}const k=(S.pop||0)-(S.popSeen==null?S.pop:S.popSeen);
 if(k>0){const add=Math.max(150*k,Math.round(S.fanN*.005*k));S.fanN=Math.min(FANMAX,S.fanN+add)}
 else if(k<0){const lose=Math.max(150*-k,Math.round(S.fanN*.005*-k));S.fanN=Math.max(0,S.fanN-lose)}S.popSeen=S.pop}catch(e){}};
// 2. any "fans +N" / "Fans -N" / "fans +" -> the real change since the last message that mentioned fans
const RX=/(📣 )?([Ff])ans ([+-])\d*(?=[\s.,;:)·!]|$)/g;
window.fanMsg=function(t){try{if(typeof t!=='string'||!S||!/[Ff]ans [+-]/.test(t.replace(/📣 [Ff]ans [+-][\d,.]+( billion)?/gu,'')))return t;fanTick();const d=(S.fanN||0)-(S.fanMsgN==null?(S.fanN||0):S.fanMsgN);S.fanMsgN=S.fanN;
 return t.replace(RX,(m,ic,F,sg)=>{if(ic)return m;  // already a real number
  let n=d;if(n===0){n=sg==='-'?-150:150;S.fanN=Math.max(0,Math.min(FANMAX,(S.fanN||0)+n));S.fanMsgN=S.fanN}  // popularity was already maxed: the fans still come
  return '📣 '+F+'ans '+(n<0?'-':'+')+fanFmt(Math.abs(n))})}catch(e){return t}};
// the hub / talk wrappers in m163 call the old fanMsg by name: point them at this one, and also catch lower-case lines
(()=>{try{const _h=hub;hub=function(){try{if(typeof HM==='string'&&/[Ff]ans [+-]/.test(HM))HM=fanMsg(HM);if(S&&typeof S.fmsg==='string'&&/[Ff]ans [+-]/.test(S.fmsg))S.fmsg=fanMsg(S.fmsg)}catch(e){}return _h.apply(this,arguments)};window.hub=hub}catch(e){}})();
(()=>{try{const _t=talk;talk=function(){const a=[...arguments];try{for(let i=2;i<a.length;i++)if(typeof a[i]==='string'&&/[Ff]ans [+-]/.test(a[i]))a[i]=fanMsg(a[i])}catch(e){}return _t.apply(this,a)};window.talk=talk}catch(e){}})();
(()=>{try{if(typeof crToast==='function'){const _c=crToast;crToast=function(m){try{if(typeof m==='string'&&/[Ff]ans [+-]/.test(m))m=fanMsg(m)}catch(e){}return _c.apply(this,[m,...[...arguments].slice(1)])};window.crToast=crToast}}catch(e){}})();
// 3. songs: a hit, a solid one, or a flop
const fanSet=d=>{S.fanN=Math.max(0,Math.min(FANMAX,(S.fanN||0)+d));S.popSeen=S.pop;S.fanMsgN=S.fanN};
(()=>{try{const _m=songMake;songMake=function(k,fl,sim){try{fanTick()}catch(e){}const n0=(S.songs||[]).length,pop0=S.pop,f0=S.fanN||0,base=Math.max(1000,(typeof myFans==='function'?myFans():f0)||1000);
 let said=null;const _t=talk;talk=function(){const a=[...arguments];said=a;return undefined};
 try{_m.call(this,k,fl,sim)}finally{talk=_t;window.talk=_t}
 if(!said)return;
 const made=(S.songs||[]).length>n0?S.songs[S.songs.length-1]:null;if(!made){return _t.apply(this,said)}  // "already cooked one this week"
 // how good it came out: the streams the game rolled tell it (they scale with the verse's quality roll)
 const q=Math.max(0,Math.min(1.6,((made.st/(made.k==='rbs'?1.8:made.k==='new'?1:1.4))/base-2)/6));
 S.pop=pop0;S.popSeen=pop0;S.fanN=f0;  // the song's fans are counted here, not through popularity points
 let d,tag;if(q>=.95){d=Math.max(2000,Math.round(f0*(.015+R()*.025)));tag='🔥 A hit'}else if(q>=.55){d=Math.max(600,Math.round(f0*(.004+R()*.01)));tag='👍 Solid'}else{d=-Math.max(300,Math.round(f0*(.004+R()*.008)));tag='🥶 It flopped'}
 S.pop=Math.max(0,Math.min(100,pop0+(d>0?(q>=.95?3:1):-1)));fanSet(d);made.fans=d;made.q=Math.round(q*100)/100;
 if(d<0){said[2]=q<.3?'Man... not everybody gonna feel that one. We\'ll get the next one.':'It\'s different. Some people ain\'t ready for it.';said[3]='happy'}
 said[5]=String(said[5]||'').replace(/ · (📣 )?[Ff]ans [+-][\d,.]*( billion)?/gu,'')+' · '+tag+': 📣 Fans '+(d<0?'-':'+')+fanFmt(Math.abs(d));
 try{save()}catch(e){}return _t.apply(this,said)};window.songMake=songMake}catch(e){}})();
})();
