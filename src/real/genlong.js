// Builds a long practice career (new player, HS -> college -> 12 pro seasons) for the history-protection tests. Not anyone's real save.
const H=require('/home/claude/real/h.js');
(async()=>{
 const {b,pg,errs}=await H.open({file:process.env.F});
 await pg.evaluate(n=>{window.SEASONS=n},+(process.env.SEASONS||12));
 const out=await pg.evaluate(async()=>{
  const log=[],warn=[],T_=(s,f)=>{try{return f()}catch(e){warn.push(s+': '+e.message);return null}};
  const key=()=>JSON.stringify([S.stage,S.cy,S.py,S.wk,S.csum?1:0,S.psum?1:0,S.cb&&S.cb.r,S.cb&&S.cb.done,S.pb&&S.pb.r,S.pb&&S.pb.done,S.pb&&S.pb.pbw,typeof yrN=='function'?yrN():0,S.ccu?1:0]);
  const adv=(acts)=>{const k0=key();for(const [n,f] of acts){if(typeof window[n]!=='function'&&!f)continue;T_(n,f||(()=>window[n]()));if(key()!==k0)return true}warn.push('stuck at '+k0);return false};
  window.__adv=adv;
  T_('newC',()=>newC());
  const set=(id,v)=>{const e=document.getElementById(id);if(e)e.value=v};
  set('nm','Soak Tester');set('nu','7');set('ht','Dallas');
  T_('start',()=>start());
  if(typeof S=='undefined'||!S||!S.seed)return{fatal:'no career',log,warn};
  log.push('career started, seed '+S.seed);

  let hsJ=null;{let g0=0;while(S.stage=='hs'&&g0++<40){const e=T_('hevt',()=>typeof hevt=='function'?hevt():null);if(!e)break;if(e.o!=null)T_('simUser',()=>simUser());else break}}
  hsJ=JSON.stringify(S);
  // HS -> college
  T_('jumpCol',()=>jumpCol());
  T_('enroll',()=>{const L=colPick();enroll(L&&L.length?L[0].n:undefined)});
  log.push('stage after enroll: '+S.stage);

  // college: play out up to 4 seasons
  let g=0;const lastC=[];
  while(S.stage=='col'&&g++<600){
   const e=T_('cevt',()=>cevt());
   if(!e)break;
   lastC.push(e.t+(e.o!=null?'*':''));if(lastC.length>8)lastC.shift();
   if(e.t=='sum'){ if((S.cy||1)>=3)break; T_('colNext',()=>colNext()); }
   else if(e.o!=null){ if(!adv([['simUser'],['play'],['cplay']]))break; }
   else { if(!adv([['play'],['cplay'],['cfpAdv',()=>cfpAdv(0)],['cWeek',()=>cWeek(null)]]))break; }
  }
  const colJ=JSON.stringify(S);
  log.push('last col events '+lastC.join(','));log.push('college done cy='+S.cy+' guard='+g);

  // force into the draft and then the pros
  T_('declare',()=>{S.cdone=1;if(S.stage=='col')declare()});
  T_('draftStart',()=>{if(S.stage!='pro')draftStart()});
  T_('proStart',()=>{if(S.stage!='pro')proStart(5,10)});
  log.push('stage now '+S.stage+' year '+(typeof yrN=='function'?yrN():'?'));
  if(S.stage!='pro')return{fatal:'never reached pro',log,warn};

  window.__hsJ=hsJ;window.__colJ=colJ;window.__log=log;window.__warn=warn;return {ok:1,log};
 });
 if(out.fatal){console.log('FATAL',out.fatal,out.log,out.warn);process.exit(1)}
 console.log('pre-pro',JSON.stringify(out.log));
 const NS=+(process.env.SEASONS||12);let y0=await pg.evaluate(()=>yrN());
 for(let k=0;k<NS;k++){const r=await pg.evaluate(()=>{const log=window.__log,warn=window.__warn,adv=window.__adv,T_=(s,f)=>{try{return f()}catch(e){warn.push(s+': '+e.message);return null}};const y1=yrN();let g=0;const lastP=[];
  while(S.stage=='pro'&&g++<1500&&yrN()===y1){const e=T_('pevt',()=>pevt());if(!e){T_('pNext',()=>pNext());continue}
   if(e.t=='fa'&&Array.isArray(S.fa)&&S.fa.length){T_('faSign',()=>faSign(0));continue}
   if(e.t=='ret')return {stop:'retired',y:yrN()};
   let ok=e.o!=null?adv([['simUser'],['play'],['pplay']]):e.t=='pbw'?adv([['pbgSim'],['pbwDo'],['play']]):e.t=='sum'?adv([['offRun',()=>{offStart();let k=0;while(S.ofs&&k++<20)offNext()}],['pNext'],['play'],['pplay']]):adv([['play'],['pplay'],['pNext']]);if(!ok)return {stop:'stuck',y:yrN(),last:lastP.slice(-8),warn:warn.slice(-3)};lastP.push(e.t)}
  return {y:yrN(),g,stage:S.stage,dc:Object.keys(S.dc||{}).length}});
  console.log('season',k+1,JSON.stringify(r));if(r.stop||r.stage!=='pro')break}
 const fin=await pg.evaluate(()=>{const log=window.__log,warn=window.__warn;
  try{save()}catch(e){}
  return {log,warn:warn.slice(0,10),hsJ:window.__hsJ,colJ:window.__colJ,j:JSON.stringify(S),py:S.py,yr:yrN()};
 });
 const out2=fin;
 const fs=require('fs');const OD=process.env.GENOUT||'/home/claude/specs/';fs.writeFileSync(OD+'fresh-long.json',fin.j);fs.writeFileSync(OD+'fresh-hs.json',fin.hsJ);fs.writeFileSync(OD+'fresh-col.json',fin.colJ);
 console.log(JSON.stringify({log:fin.log,warn:fin.warn,bytes:fin.j.length,yr:fin.yr,errs:errs.slice(0,5)}));await b.close()})();
