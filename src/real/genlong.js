// Builds a long practice career (new player, HS -> college -> 12 pro seasons) for the history-protection tests. Not anyone's real save.
const H=require('/home/claude/real/h.js');
(async()=>{
 const {b,pg,errs}=await H.open({file:process.env.F});
 await pg.evaluate(n=>{window.SEASONS=n},+(process.env.SEASONS||12));
 const out=await pg.evaluate(async()=>{
  const log=[],warn=[],T_=(s,f)=>{try{return f()}catch(e){warn.push(s+': '+e.message);return null}};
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
   else if(e.o!=null){ T_('simUser',()=>simUser()); }
   else { T_('play',()=>play()); }
  }
  const colJ=JSON.stringify(S);
  log.push('last col events '+lastC.join(','));log.push('college done cy='+S.cy+' guard='+g);

  // force into the draft and then the pros
  T_('declare',()=>{S.cdone=1;if(S.stage=='col')declare()});
  T_('draftStart',()=>{if(S.stage!='pro')draftStart()});
  T_('proStart',()=>{if(S.stage!='pro')proStart(5,10)});
  log.push('stage now '+S.stage+' year '+(typeof yrN=='function'?yrN():'?'));
  if(S.stage!='pro')return{fatal:'never reached pro',log,warn};

  // 10 pro seasons
  const y0=yrN(); g=0;const lastP=[];
  while(S.stage=='pro'&&g++<6000&&(yrN()-y0)<(+(window.SEASONS)||10)){
   const e=T_('pevt',()=>pevt());
   if(!e){T_('pNext',()=>pNext());continue}
   if(e.o!=null)T_('simUser',()=>simUser()); else if(e.t=='pbw')T_('pbgSim',()=>pbgSim()); else T_('play',()=>play());lastP.push(e.t);if(lastP.length>8)lastP.shift();
  }
  log.push('last pro events '+lastP.join(','));log.push('pro sim: '+(yrN()-y0)+' seasons, guard='+g+', now '+yrN());

  try{save()}catch(e){}
  return {log,warn:warn.slice(0,10),hsJ,colJ,j:JSON.stringify(S),py:S.py,yr:yrN()};
 });
 if(out.fatal){console.log('FATAL',out.fatal,out.log,out.warn);process.exit(1)}
 const fs=require('fs');fs.writeFileSync('/home/claude/specs/fresh-long.json',out.j);fs.writeFileSync('/home/claude/specs/fresh-hs.json',out.hsJ);fs.writeFileSync('/home/claude/specs/fresh-col.json',out.colJ);
 console.log(JSON.stringify({log:out.log,warn:out.warn,bytes:out.j.length,yr:out.yr,errs:errs.slice(0,5)}));await b.close()})();
