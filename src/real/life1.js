// PLAY-THROUGH WITH PLAYER-LIVES AUDIT EVERY SEASON (Tyler 2026-12-21: "play a bunch of years, 2 or 3 careers, make sure there's no duplicates,
// everyone has their own career, it all saves properly"). A brand-new career is played HS -> college -> pro, and after every season the whole league
// is audited: nobody twice (name or id), full rosters, histories that make sense, you at the top, and the save reloads to the exact same people.
const H=require('/home/claude/real/h.js');
(async()=>{
 const POS=process.env.POS||'QB',PRO=+(process.env.PRO||12),SEED=process.env.NM||'Life Tester';
 const {b,pg,errs}=await H.open({file:process.env.F});
 await pg.evaluate(require('./stepg.js').src);
 const out=await pg.evaluate(async(POS,PRO,NM)=>{
  const log=[],warn=[],probs=[];const T_=(s,f)=>{try{return f()}catch(e){warn.push(s+': '+e.message);return null}};
  const set=(id,v)=>{const e=document.getElementById(id);if(e)e.value=v};
  window.confirm=()=>true;window.alert=()=>{};
  SLOT=1;T_('newC',()=>newC());set('nm',NM);set('nu','7');set('ht','Dallas');if(POS==='RB'){T_('posPick',()=>posPick('RB'))}
  T_('start',()=>start());
  if(!S||!S.seed)return{fatal:'no career'};
  var wk0n=0;let stallK='',stallN=0;const unstick=()=>{const k=S.stage+'|'+yrN()+'|'+(S.wk||0)+'|'+(S.cy||0);if(k===stallK){stallN++}else{stallK=k;stallN=0}
   if(stallN>=2){const bs=[...ui.querySelectorAll('button')].filter(x=>!x.disabled&&x.offsetParent!==null);const pick=bs.find(x=>/test|continue|ok|next|sim|accept|close|done|collect|got it/i.test(x.textContent))||bs[0];if(pick){T_('unstick',()=>pick.click());probsClicked.push(String(pick.textContent).trim().slice(0,30))}stallN=0}};
  const probsClicked=[];
  const snap=()=>{const o={};Object.keys(S.ro).sort().forEach(k=>(S.ro[k]||[]).forEach((x,i)=>{if(x)o[k+'#'+i]=x.n+'|'+(x.pid||'')}));return o};
  const audit=(label)=>{T_('save',()=>{if(S&&S.T)save()});const P=[];const seenN={},seenP={};let teams=0,players=0;
   for(const k in S.ro){const L=S.ro[k];if(!Array.isArray(L))continue;const isTeam=/^h\.\d+$/.test(k)||/^p\.\d+$/.test(k);if(/^h\.\d+$/.test(k))teams++;
    L.forEach((x,i)=>{if(!x||!x.n)return;if(k!=='fa'&&isTeam){players++;(seenN[x.n]=seenN[x.n]||[]).push(k+'#'+i);if(x.pid)(seenP[x.pid]=seenP[x.pid]||[]).push(k+'#'+i)}
     if(Array.isArray(x.h)){const ys=x.h.filter(r=>Array.isArray(r)&&typeof r[0]=='number').map(r=>r[0]+'/'+r[1]);if(new Set(ys).size!==ys.length){   /* same year AND same team twice = a real repeat; same year on two teams = a mid-season trade */P.push(x.n+' repeated season line: '+JSON.stringify(x.h.filter(r=>Array.isArray(r)).slice(-4)).slice(0,160));
      if(!window.__dumped){window.__dumped=1;const D=[];for(const kk in S.ro)(S.ro[kk]||[]).forEach((y,ii)=>{if(y&&y.n===x.n)D.push(kk+'#'+ii+' pid='+y.pid+' pos='+y.pos+' ovr='+y.ovr+' age='+y.age+' cls='+y.cls+' al='+y.al+' h='+JSON.stringify((y.h||[]).slice(0,3)).slice(0,120))});
       const R=(S.retd||[]).filter(y=>y&&y.n===x.n).map(y=>'RETD pid='+y.pid+' '+JSON.stringify(y).slice(0,200));const pcE=S.pc&&S.pc.p&&Object.keys(S.pc.p).filter(id=>S.pc.p[id].n===x.n).map(id=>'PC '+id+' '+JSON.stringify(S.pc.p[id]).slice(0,200));
       probs.push('DUMP '+x.n+': '+D.join(' || ')+' '+R.join(' ')+' '+(pcE||[]).join(' '))}}for(let j=1;j<ys.length;j++)if(parseInt(ys[j])<parseInt(ys[j-1]))P.push(x.n+' history out of order');}
     if(typeof x.age==='number'&&(x.age<16||x.age>50))P.push(x.n+' age '+x.age);if(x.pid&&S.pc&&S.pc.p&&S.pc.p[x.pid]&&S.pc.p[x.pid].n!==x.n){const old=x.pid,pn=S.pc.p[old].n,rows0=JSON.stringify(S.pc.p[old].r);window.__wrong=(window.__wrong||0)+1;
      try{pcId(x)}catch(e){}   /* the game's own guard: an id on the wrong man is thrown away and he gets his own */
      if(x.pid===old||!S.pc.p[x.pid]||S.pc.p[x.pid].n!==x.n)P.push('NOT HEALED: '+x.n+' still has '+pn+"'s id");
      else if(!S.pc.p[old]||S.pc.p[old].n!==pn||JSON.stringify(S.pc.p[old].r)!==rows0)P.push('HEALING DAMAGED '+pn+"'s record when "+x.n+' got his own id')}})}
   Object.keys(seenN).forEach(n=>{if(seenN[n].length>1){const D=seenN[n].map(w=>{const [k,i]=w.split('#');const x=S.ro[k][+i];return w+' '+x.pos+' ovr'+x.ovr+' age'+x.age+' '+(x.pid||'noid')+' h'+((x.h||[]).length)});
     const ids=new Set(D.map(d=>d.split(' ')[4]));const same=D.every(d=>d.split(' ').slice(1,4).join()===D[0].split(' ').slice(1,4).join());
     if(ids.size<D.length||(ids.has('noid')&&same))P.push('LOOKS LIKE ONE MAN TWICE '+n+': '+D.join(' / '));else (window.__nc=window.__nc||[]).push(n)}});
   Object.keys(seenP).forEach(p=>{if(seenP[p].length>1)P.push('ID TWICE '+p+': '+seenP[p].join(', '))});
   if(S.stage==='pro'){if(teams<32)P.push('only '+teams+' pro teams');for(const k in S.ro)if(/^h\.\d+$/.test(k)){const c=(S.ro[k]||[]).filter(Boolean).length;if(c<40)P.push(k+' has '+c+' players')}}
   const me=S.ro['h.0']&&S.ro['h.0'][0];if(S.stage&&S.stage!=='hs'&&!(me&&me.n===S.name))P.push('you are not at the top of your roster');
   if(P.length)probs.push(label+': '+P.slice(0,6).join(' | '));return players};
  // reload check: pack, unpack, migrate: same people?
  const reloadSame=(label)=>{try{const a=snap();const j=dz(ez(JSON.stringify(S)));const s2=mig(JSON.parse(j));const S0=S;S=s2;const b2=snap();S=S0;const dif=[];new Set([...Object.keys(a),...Object.keys(b2)]).forEach(k=>{if(a[k]!==b2[k])dif.push(k+': '+(a[k]||'-')+' -> '+(b2[k]||'-'))});if(dif.length){try{const ren=dif.find(d=>{const m=d.match(/^(\S+): (.+)\|(p\d+) -> (.+)\|(p\d+)$/);return m&&m[3]===m[5]&&m[2]!==m[4]});if(ren&&!window.__trap){window.__trap=1;const m=ren.match(/^(\S+): (.+)\|(p\d+) -> /);
       const res=[];const strA=JSON.stringify(S),base=dz(ez(strA));if(strA!==base){let q=0;while(q<strA.length&&strA[q]===base[q])q++;res.push('PACKER CHANGED THE TEXT at '+q+' of '+strA.length+': before=['+strA.slice(Math.max(0,q-60),q+60)+'] after=['+base.slice(Math.max(0,q-60),q+60)+']')}else res.push('packer text identical');const names=o=>{const r={};for(const k in o.ro)(o.ro[k]||[]).forEach((x,ii)=>{if(x)r[k+'#'+ii]=x.n});return r};const nm0=names(JSON.parse(base));
       const tryFn=(label,fn)=>{try{const o=JSON.parse(base);fn(o);const n1=names(o);let c=0,ex='';for(const k in nm0)if(nm0[k]!==n1[k]){c++;if(!ex)ex=k+' '+nm0[k]+'->'+n1[k]}res.push(label+': '+c+' renamed'+(ex?' e.g. '+ex:''))}catch(e){res.push(label+': err '+e.message.slice(0,40))}};
       ['plDupFix','laFix','nmMig','rosDupFix','starDedup','rosFix1','grenFix','nmFixLeg'].forEach(f=>{if(typeof window[f]==='function')tryFn(f,o=>window[f](o))});
       tryFn('mig(live S)',o=>{mig(o)});
       const oldN=ren.match(/^(\S+): (.+)\|(p\d+) -> /)[2],newN=ren.match(/ -> (.+)\|(p\d+)$/)[1];const where=[],where2=[];for(const k in S.ro)(S.ro[k]||[]).forEach((x,ii)=>{if(x&&x.n===oldN)where.push(k+'#'+ii+' '+(x.pid||'-')+' ovr'+x.ovr+' h'+((x.h||[]).length));if(x&&x.n===newN)where2.push(k+'#'+ii)});const rr=[];for(let q=0;q<4;q++){const o2=JSON.parse(base);try{mig(o2)}catch(e){}const L2=o2.ro[ren.split(':')[0].split('#')[0]];rr.push(L2&&L2[+ren.split(':')[0].split('#')[1]]?L2[+ren.split(':')[0].split('#')[1]].n:'?')}
       probs.push('RENAME BISECT '+ren+' :: old name held by '+where.length+' ['+where.join('; ')+'] new name held by '+where2.length+' ['+where2.join('; ')+'] ; 4 more mig runs give: '+rr.join(' / ')+' :: '+res.join(' | '))}}catch(e){probs.push('bisect failed '+e.message)}
     const diag=dif.slice(0,3).map(d=>{const old=(d.split(': ')[1]||'').split(' -> ')[0];const pid=(old.split('|')[1]||'');let c=0,where=[];for(const kk in S.ro)(S.ro[kk]||[]).forEach((y,ii)=>{if(y&&y.pid===pid){c++;where.push(kk+'#'+ii+' '+y.n)}});return pid+' held by '+c+': '+where.join(' & ')+(S.pc&&S.pc.p&&S.pc.p[pid]?' | pc has '+S.pc.p[pid].n:'')});probs.push(label+': '+dif.length+' spots differ after reload, e.g. '+dif.slice(0,4).join(' ; ')+' || '+diag.join(' || '))}}catch(e){probs.push(label+': reload crashed '+e.message)}};
  // HS -> college
  T_('jumpCol',()=>jumpCol());T_('enroll',()=>{const L=colPick();enroll(L&&L.length?L[0].n:undefined)});log.push('stage '+S.stage+' '+yrN());audit('after enroll');
  let g=0,lastY=yrN();
  while(S.stage=='col'&&g++<900){const e=T_('cevt',()=>cevt());if(!e)break;if(e.t=='sum'){audit('college '+yrN());reloadSame('college '+yrN());if((S.cy||1)>=3)break;T_('colNext',()=>colNext())}else if(e.o!=null)T_('simUser',()=>simUser());else if(e.t==='cfpbye')T_('cfpAdv',()=>{cfpAdv(0);save()});else if(e.t==='bye')T_('cwb',()=>{cWeek(null);save()});else T_('cWeek',()=>cWeek(null,null));unstick()}
  log.push('UI '+String((ui&&ui.innerText)||'').replace(/\n/g,' / ').slice(0,260)+' task '+JSON.stringify(S.task||null).slice(0,100));log.push('last cevt '+JSON.stringify(T_('ce',()=>cevt())).slice(0,160)+' wk '+S.wk+' ccu '+!!S.ccu+' cb '+!!S.cb+' csum '+!!S.csum);log.push('college end cy '+S.cy+' yr '+yrN()+' guard '+g+' stage '+S.stage);T_('declare',()=>{S.cdone=1;if(S.stage=='col')declare()});T_('draftStart',()=>{if(S.stage!='pro')draftStart()});T_('proStart',()=>{if(S.stage!='pro')proStart(5,10)});
  log.push('pro? '+S.stage+' '+yrN());if(S.stage!='pro')return{fatal:'never reached pro',log,warn,probs};
  const y0=yrN();g=0;lastY=y0;const rows=[];
  while(S.stage=='pro'&&g++<9000&&(yrN()-y0)<PRO){const r=T_('step',()=>gStep());if(r==='ret')break;if(r>25){probs.push('STUCK '+JSON.stringify(__cnt));break}if(r>0)await new Promise(z=>setTimeout(z,60));
   if(yrN()!==lastY){lastY=yrN();
    T_('wk0',()=>{if((S.wk||0)>0)return;const sig=()=>JSON.stringify([S.grk,(S.gr||[]).reduce((a,w)=>a+(w||[]).length,0),Object.keys(S.bx||{}).length,Object.keys(S.ugl||{}).length,(S.T||[]).reduce((a,t)=>a+(t.w||0)+(t.l||0)+(t.t||0),0)]);
     const before=sig();const j=dz(ez(JSON.stringify(S)));const s2=mig(JSON.parse(j));const S0=S;S=s2;let after;try{after=sig()}finally{S=S0}
     if(before!==after)probs.push('week 0 of '+lastY+': a reload changes the results (label, games, box scores, game log, records): '+before+' -> '+after);wk0n++});const n=audit('pro '+lastY);reloadSame('pro '+lastY);rows.push(lastY+': '+n+' players audited, you '+(S.ro['h.0'][0]||{}).n+' ovr '+(S.ro['h.0'][0]||{}).ovr)}}
  log.push('pro seasons played '+(yrN()-y0)+' guard '+g);
  return{log,warn:warn.slice(0,8),probs,rows,clicked:[...new Set(probsClicked)].slice(0,12),inheritedIdsHealed:window.__wrong||0,nmv:S.nmv,la1:S.la1,sameNameDifferentMen:(window.__nc||[]).length,wk0checks:wk0n,advances:__cnt,name:S.name,stage:S.stage,year:yrN()}},POS,PRO,SEED);
 console.log(JSON.stringify(out,null,1).slice(0,6000));console.log('ERRS',errs.filter(e=>!/ERR_FAILED/.test(e)).slice(0,5));await b.close()})();
