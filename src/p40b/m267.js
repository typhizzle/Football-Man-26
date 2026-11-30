// ===== 📰 GSPN: HEADLINES = YOUR NEWS · WORLD TAB = EVERYBODY ELSE (Tyler 2026-11-30) =====
// League stories (other players' deaths, the Rodney saga, releases) go to "AROUND THE LEAGUE" in the World tab.
// Headlines keep your news and your team's. A teammate's death is your team's news (both). Your arrest reads
// "<you> arrested for the murder of <name>" and the talk shows react.
window.gpWN=function(h,t){try{const G=gpS();G.wn=G.wn||[];G.wn.unshift({w:gpW(),h,t:t||'n'});if(G.wn.length>80)G.wn.length=80}catch(e){}};
(()=>{const _w=gpWorldH;gpWorldH=function(){let h='';try{const G=gpS(),L=(G.wn||[]).slice(0,15);if(L.length)h=`<div class=gseg><div class=gsb style="background:#2d3436"><b>AROUND THE LEAGUE</b></div>${L.map(x=>`<div class=gtx style="padding:4px 8px">▸ ${x.t=='b'?'<b>BREAKING:</b> ':''}${x.h}<br><small style="opacity:.7">${x.w}</small></div>`).join('')}</div>`}catch(e){}return h+_w.apply(this,arguments)}})();
// deaths: world news always; a headline only when he was YOUR teammate
crDeathNews=function(v){try{if(!v||v.nw)return;v.nw=1;const who=v.n+(v.pos?' ('+v.pos+(v.tm?', '+v.tm:'')+')':''),mate=!!(v.tm&&S.T&&S.T[0]&&v.tm===tn(S.T[0]));gpWN(who+' was found dead','b');if(mate)gpHL('Teammate '+v.n+' found dead','b',1,3);
 gpQ('dn',{tt:'Breaking news',ln:[['as','We are getting tragic news tonight. '+who+' has been found dead.','sad'],['irp','Police have opened a homicide investigation. No arrests yet.','sad'],['bth','Thoughts are with his family'+(mate?' and with '+tn(S.T[0])+', his teammates':' and his teammates')+'. This is bigger than football.','sad']]})}catch(e){}};
window.crDeathNews=crDeathNews;
(()=>{const _k=crKill;crKill=function(n){const v=_k.apply(this,arguments);try{if(S&&S.cr)S.cr.lastVic=n}catch(e){}return v}})();
// your arrest: the right words, a headline (it is your news), and the talk shows
(()=>{const P=window.crCourt;window.crCourt=function(o){try{const c=S.cr||{},O=CRZ.off[o],vic=c.lastVic;let h;if(o==='murder'&&vic)h=S.name+' arrested for the murder of '+vic;else if(o==='attempt'&&vic)h=S.name+' arrested for the attempted murder of '+vic;else if(O)h=S.name+' arrested for '+O.n.toLowerCase();
  if(h&&!(O&&/possession/i.test(O.n))){window.__crArrH=h;gpQ('dn',{tt:'Arrested',ln:[['as',h+'.','shock'],['shs',o==='murder'||o==='attempt'?'I do not even know what to say. You have everything, and you do this?':'He had it all. Why risk it?','sad'],['skb',o==='murder'||o==='attempt'?'This is not a football story anymore. This is a crime story.':'Bad decisions follow you. Every one of them.','angry'],['bth','Let the courts handle it. But his career just changed forever.','sad']]})}}catch(e){}
 const _hl=gpHL;gpHL=function(t,a,b,c){if(window.__crArrH&&/ arrested: /.test(String(t))){t=window.__crArrH;window.__crArrH=null}return _hl.call(this,t,a,b,c)};try{return P.apply(this,arguments)}finally{gpHL=_hl;window.__crArrH=null}}})();
// Rodney / DJ Scones and other league stories: world tab, not your headlines
(()=>{if(typeof RDN=='undefined')return;const wrap=f=>function(){const _hl=gpHL;gpHL=function(t,ty){gpWN(t,ty)};try{return f.apply(this,arguments)}finally{gpHL=_hl}};for(let i=0;i<RDN.length;i++)RDN[i]=wrap(RDN[i])})();
(()=>{const _h=hub;hub=function(){try{const G=S&&S.gp;if(G&&G.hl&&!G.wnmig){G.wnmig=1;const keep=[];G.hl.forEach(x=>{if(/releases Eric Rodney|Mason Reindeer|releases DJ Scones|found dead|COMEBACK: Eric Rodney/.test(x.h)&&!/^Teammate /.test(x.h)){(G.wn=G.wn||[]).push({w:x.w,h:x.h.replace(/^BREAKING: /,''),t:x.t})}else keep.push(x)});G.hl=keep}}catch(e){}return _h.apply(this,arguments)}})();
