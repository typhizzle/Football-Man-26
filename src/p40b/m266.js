// ===== 📈 RATINGS UPDATE NOV 30, 2026 + 🎙 SPECIAL STORYLINE: ERIC RODNEY RELEASED (Tyler 2026-11-30) =====
// Ratings (new saves, like every ratings update): Ham Luther 88, Number Nine 79, Jacque Hilton III 74, Miguel Penits II 78,
// Skylar Shook 81, DJ Scones 77, Ferb Nandolorean 80. Mason Reindeer (QB 74) is on Pittsburgh.
// One-time scripted storyline (NPC only, never if YOU are Eric Rodney): after week 11 of the 2026 season Rodney goes on
// The Pot McGee Show, rips McCarthy, and Pittsburgh releases him no matter how he is playing. Mason Reindeer starts.
// DJ Scones is released by Indianapolis at the same time (their best backup starts). Both become free agents.
// Rodney's market: ~$1M, teams are wary (he isn't always on the board), never retired by the game.
try{const set=(n,v)=>{const q=QBP.find(x=>x[0]===n);if(q)q[1]=v};set('Ham Luther',88);set('Miguel Penits II',78);set('Skylar Shook',81);set('DJ Scones',77);set('Eric Rodney',85);
 const sb=(n,v)=>{const q=QBB.find(x=>x[0]===n);if(q)q[1]=v};sb('Number Nine',79);sb('Mac Dadderson',(QBB.find(x=>x[0]==='Mac Dadderson')||[0,78])[1]+1);sb('Ferb Nandolorean',80);sb('Jacque Hilton III',74);
 if(!QBB.some(x=>x[0]==='Mason Reindeer'))QBB.push(['Mason Reindeer',74,31,5,2,0]);if(!QBB.some(x=>x[0]==='Andrew Keys'))QBB.push(['Andrew Keys',74,29,29,3,0]);window.QBB30=['Mason Reindeer','Andrew Keys'];
 RUPD.unshift({d:'Nov 30, 2026',L:[['Ham Luther','QB',89,88],['Number Nine','QB',77,79],['Jacque Hilton III','QB',73,74],['Miguel Penits II','QB',79,78],['Skylar Shook','QB',82,81],['DJ Scones','QB',79,77],['Eric Rodney','QB',86,85],['Ferb Nandolorean','QB',79,80],['Mac Dadderson','QB',78,79],['Andrew Keys','QB',73,74],['Mason Reindeer','QB',null,74]]})}catch(e){console.warn('rupd30',e)}
try{if(typeof PKC!='undefined')Object.assign(PKC,{'Mason Reindeer':['QB',3.5,1,'Backup, then Pittsburgh starter']})}catch(e){}
const RD26={y:2026,wk:11};
function rdTeam(code){const pi=TA.indexOf(code);if(pi<0)return null;let key=null,ti=-1;if(S.stage=='pro'&&S.T){ti=S.T.findIndex(t=>pIdx(t)===pi);if(ti>=0)key='h.'+ti}if(!key)key=(typeof add26Key=='function'?add26Key(S,pi):'p.'+pi);let L=null;try{L=S.ro&&S.ro[key]?S.ro[key]:rost(key)}catch(e){}return L?{L,ti,pi,key}:null}
function rdRelease(n,code,next,nextOvr){const T=rdTeam(code);if(!T)return null;const L=T.L,k=L.findIndex(x=>x&&x.n===n);if(k<0)return null;const me=x=>x&&x.n===S.name;
 const x=L[k];let j=next?L.findIndex(y=>y&&y.n===next):-1;
 if(j<0){const bk=[23,24,25].map(i=>({i,p:L[i]})).filter(o=>o.p&&o.p.pos==='QB'&&o.p.n!==n&&!me(o.p)).sort((a,b)=>b.p.ovr-a.p.ovr);if(next){const sl=bk.length?bk[bk.length-1].i:25;L[sl]={n:next,pos:'QB',num:2,ovr:nextOvr,age:31,qp:1,qn:1,ny:0,h:[],cs:{},tm:[],aw:{}};j=sl}else if(bk.length)j=bk[0].i}
 if(j>=0&&k===0&&!me(L[0])){const s=L[j];L[0]=s;L[j]={n:NF[ri(0,NF.length-1)]+' '+NL[ri(0,NL.length-1)],pos:'QB',num:ri(3,19),ovr:ri(60,66),age:ri(22,27),qp:1,qn:1,ny:0,h:[],cs:{},tm:[],aw:{}}}
 else L[k]={n:NF[ri(0,NF.length-1)]+' '+NL[ri(0,NL.length-1)],pos:'QB',num:ri(3,19),ovr:ri(60,66),age:ri(22,27),qp:1,qn:1,ny:0,h:[],cs:{},tm:[],aw:{}};
 // he becomes a free agent (nothing about him is deleted)
 try{const FA=lgFA();if(!FA.some(p=>p&&p.n===n)){delete x.ct;Object.assign(x,{prev:code,prevAll:code,fa:2026,rel26:1});FA.push(x)}}catch(e){}
 return x}
function rdGo(){if(!S||S.rd26)return;if(S.name==='Eric Rodney'||S.tk==='Eric Rodney')return;const y=yrN();if(y!==RD26.y)return;if(!((S.wk||0)>=RD26.wk))return;if(S.stage!=='pro'&&S.stage!=='col'&&S.stage!=='draft'){}
 // a save that is already past 2026 and never had him in Pittsburgh: nothing to tell
 S.rd26=1;const r=rdRelease('Eric Rodney','PIT','Mason Reindeer',74);rdRelease('DJ Scones','IND',null);if(!r){save();return}
 S.rd26w=gpW?1:0;S.rd26q=[0,1,2,3,4];S.rd26k=null;rdNews(0);save()}
window.rdGo=rdGo;
// GSPN: a running story over several weeks, never just one broadcast
const RDN=[
 ()=>{gpHL('BREAKING: Pittsburgh releases Eric Rodney after his Pot McGee Show appearance','b',1,3);gpHL('Mason Reindeer named Pittsburgh starter','n',1,2);gpHL('Indianapolis releases DJ Scones','n',1,2);
  gpQ('dn',{tt:'The Pot McGee Show',ln:[['pmg','Eric Rodney is on with us. Eric, what is going on in Pittsburgh?','smug'],['pmg','Rodney says McCarthy falls asleep in quarterback meetings. Snoring. His words: "That is not healthy, man."','shock'],['ahk','He says McCarthy misses offensive meetings and walkthroughs, and he barely knows the opponent on film.','shock'],['pmg','And the assistant. Rodney says McCarthy has a guy whose whole job is bringing him ice cream sandwiches.','smug'],['ahk','He said he found out he was benched from a teammate. Not from his coach.','sad']]});
  gpQ('dn',{tt:'Breaking news',ln:[['as','Sources: Pittsburgh has released Eric Rodney, hours after his comments about McCarthy. The team did not care how he was playing. Mason Reindeer starts.','smug'],['irp','I am told the locker room is split. Some of the defense says McCarthy never built a relationship with them.','smug']]})},
 ()=>{gpQ('dn',{tt:'Rodney vs. McCarthy: who is right?',ln:[['shs','Rodney stood up for himself and his teammates. Somebody had to say it. Asleep in meetings? That is unacceptable.','angry'],['skb','No. You handle that in house. He went on a podcast and torched the organization. That is unprofessional and a distraction.','angry'],['cnu','Why release the quarterback instead of fixing the coach? Everybody else was scared to talk.','smug'],['bth','Both sides blew it. McCarthy lost the room and Rodney lit the match on live TV.','sad']]})},
 ()=>{gpQ('dn',{tt:'The halftime huddle',ln:[['pmg','Rodney said at halftime against Philadelphia, McCarthy broke the huddle with "1, 2, 3, PACKERS!" In Pittsburgh!','smug'],['ahk','That goes back to Green Bay. These two never got along. Rodney wanted the play-calling changed for years.','sad'],['shs','Mike Tomlin never slept through a meeting in his life. Tomlin had that building.','angry'],['skb','And Rodney still has the ice cream sandwich thing going? Come on. Grow up, both of you.','smug']]})},
 ()=>{gpQ('dn',{tt:'Is Eric Rodney done?',ln:[['as','Teams I have talked to are wary. The age, the comments, the circus that follows him.','smug'],['skb','He is done. Nobody signs that headache.','smug'],['shs','He can still throw it. A team takes a cheap shot on a veteran who knows every defense.','happy'],['irp','If anyone calls, it is a small deal. Around a million. He does not need the money.','smug']]})},
 ()=>{gpQ('dn',{tt:'Still unsigned',ln:[['pmg','Still no call for Eric. You think he is retired, he says he is not.','sad'],['bth','Talent was never the question. The question is whether a coach wants that phone call every week.','sad']]})}];
function rdNews(i){try{RDN[i]()}catch(e){console.warn('rdNews',e)}}
// one more piece of the story each new week, then follow his free agency
(()=>{const _h=hub;hub=function(){try{if(S&&S.T){rdGo();if(S.rd26&&S.rd26q&&S.rd26q.length){const k=wkKey();if(S.rd26k!==k){if(S.rd26k!=null){S.rd26q.shift();if(S.rd26q.length)rdNews(S.rd26q[0])}S.rd26k=k}}
 if(S.rd26&&!S.rd26s){const FA=(S.ro&&S.ro.fa)||[];if(!FA.some(p=>p&&p.n==='Eric Rodney')){let tm='';try{const t_=(S.tx||[]).find(t=>t&&t.n==='Eric Rodney'&&t.t==='sign');if(t_)tm=t_.to}catch(e){}if(tm||yrN()>2026){S.rd26s=1;if(tm){gpWN('COMEBACK: Eric Rodney signs with '+tm,'b');gpQ('dn',{tt:'Rodney gets another shot',ln:[['as','Eric Rodney has signed with '+tm+'. A small, low-risk deal for a veteran quarterback.','smug'],['shs','Told you. The man can still play.','happy'],['skb','We will see how long this lasts.','smug']]})}}}}}}catch(e){console.warn('rd26',e)}return _h.apply(this,arguments)}})();
// his market: about $1M, and teams are wary (some offseason rounds he is simply not on anyone's board); the game never retires him
(()=>{if(typeof lgMkt!='function')return;const _m=lgMkt;lgMkt=function(p){if(p&&p.rel26&&p.n==='Eric Rodney')return 1;return _m.apply(this,arguments)}})();
const rdHide=f=>function(){const FA=(S&&S.ro&&S.ro.fa)||[],i=FA.findIndex(p=>p&&p.rel26&&p.n==='Eric Rodney'),p=i>=0?FA[i]:null,hide=p&&(f.noRet||Math.random()<.7);if(hide)FA.splice(i,1);try{return f.apply(this,arguments)}finally{if(hide&&!FA.includes(p))FA.push(p)}};
(()=>{if(typeof lgMarket=='function'){lgMarket=rdHide(lgMarket)}if(typeof lgOffC=='function'){const f=lgOffC;f.noRet=1;lgOffC=rdHide(f)}})();

// during the rest of 2026 a team that really needs a quarterback MAY take a cheap chance on Rodney (nobody has to)
(()=>{const _h=hub;hub=function(){try{if(S&&S.rd26&&!S.rd26s&&S.stage=='pro'&&yrN()===2026){const k=wkKey();if(S.rd26m!==k){S.rd26m=k;const FA=lgFA(),i=FA.findIndex(p=>p&&p.n==='Eric Rodney');if(i>=0){const p=FA[i];
 let pick=null;lgTeams().forEach(T=>{if(T.i===0||pick)return;const st=T.L[0];if(!st||st.pos!=='QB')return;const need=st.inj?1:Math.max(0,(80-(st.ovr||70))/20);if(need>0&&Math.random()<.04*need+(st.inj?.05:0))pick=T});
 if(pick){FA.splice(i,1);lgCtNew(p,1,1,'fa');const sl=[25,24,23].find(j=>!pick.L[j]||pick.L[j].pos==='QB')||25;const old=pick.L[sl];if(old&&old.n){FA.push(Object.assign(old,{prev:pick.code}))}pick.L[sl]=p;lgTx({t:'sign',n:p.n,pos:'QB',ovr:p.ovr,age:p.age,from:'PIT',to:pick.code,d:'1 yr · $1M/yr',big:1})}}}}}catch(e){console.warn('rdSign',e)}return _h.apply(this,arguments)}})();
// Tooth Nah (Tua) is released by Atlanta at the same point (after week 11 of 2026) and stays a free agent.
// DJ Scones, cut by Indianapolis, signs with the Falcons and takes that roster spot. Saves that already had the Rodney story get this once.
function rdMoves(){if(!S||!S.rd26||S.rdTua||S.name==='Tooth Nah')return;S.rdTua=1;try{const T=rdTeam('ATL');let k=T?T.L.findIndex(x=>x&&x.n==='Tooth Nah'):-1;if(rdRelease('Tooth Nah','ATL',null))gpWN('Atlanta releases Tooth Nah','n');
 const FA=lgFA(),j=FA.findIndex(p=>p&&p.n==='DJ Scones');if(T&&j>=0&&S.name!=='DJ Scones'){const dj=FA.splice(j,1)[0];if(k<0||k===0)k=[23,24,25].find(i=>T.L[i]&&T.L[i].pos==='QB')||25;dj.prev='IND';lgCtNew(dj,1,1.5,'fa');T.L[k]=dj;lgTx({t:'sign',n:dj.n,pos:'QB',ovr:dj.ovr,age:dj.age,from:'IND',to:'ATL',d:'1 yr · $1.5M/yr'});gpWN('Atlanta signs DJ Scones','n')}}catch(e){console.warn('rdMoves',e)}save()}
window.rdMoves=rdMoves;
(()=>{const _g=rdGo;rdGo=function(){const r=_g.apply(this,arguments);try{rdMoves()}catch(e){}return r}})();

// PLAYER LIVES MATTER: Mason Reindeer and Andrew Keys exist only in saves started after this update (S.qbb30). Older saves never get them
// pushed onto a roster by the backup-QB filler (qbbEns) or the star restorer (svFix): those see the list WITHOUT the two new names.
['start','tkStart','tcStart'].forEach(f=>{try{const _f=window[f];if(typeof _f!='function')return;window[f]=function(){const r=_f.apply(this,arguments);try{if(S)S.qbb30=1}catch(e){}return r}}catch(e){}});
const qbbHide=f=>function(){if(S&&!S.qbb30){const sv=[];for(let i=QBB.length-1;i>=0;i--)if(QBB30.includes(QBB[i][0]))sv.push(QBB.splice(i,1)[0]);try{return f.apply(this,arguments)}finally{sv.reverse().forEach(b=>QBB.push(b))}}return f.apply(this,arguments)};
(()=>{if(typeof qbbEns=='function')qbbEns=qbbHide(qbbEns);if(typeof svFix=='function')svFix=qbbHide(svFix);if(typeof proFill=='function')proFill=qbbHide(proFill)})();
// A player the 2026 story moved in mid-season (Rodney, Tooth Nah, DJ Scones) keeps every game he played that season:
// his season line adds up his box scores from every team, not only the one he finishes with (gate bx4).
(()=>{try{const _a=szArchiveV;szArchiveV=function(ti,x,g){try{if(x&&x.rel26&&yrN()===2026&&S&&S.T){const z={py:0,ptd:0,pint:0,pc:0,ry:0,rtd:0,recy:0,rectd:0,sck:0,intc:0,tkl:0};let any=0;for(let j=0;j<S.T.length;j++){const o=szOne(j,x.n);if(!o)continue;any=1;for(const k in z)z[k]+=o[k]||0}
 if(any){if(g=='q')return [z.py,z.ptd,z.pint,z.pc,z.ry,z.rtd];if(g=='r')return [z.ry,z.rtd,z.recy,z.rectd];if(g=='w')return [z.recy,z.rectd];if(g=='d')return [z.sck];if(g=='b')return [z.intc,z.tkl]}}}catch(e){}return _a.apply(this,arguments)};window.szArchiveV=szArchiveV}catch(e){}})();
