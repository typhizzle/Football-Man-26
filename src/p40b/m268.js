// ===== 🔒 PRISON: THE CELL BLOCK YOU WALK AROUND (Tyler 2026-11-30) =====
// A 3D cell block: your cell and bunk, cells with bars, 6 inmates and 2 guards (names from the game's name pools, fixed for
// your stay). Walk up and talk. Each inmate has a hidden attitude toward you; small talk, trying to make friends or
// talking trash moves the relationship (friend at +4, enemy at -4) depending on what HE wants and what YOU choose.
// Built to expand: rooms live in PZROOMS (only the cell block now). Yard, cafeteria, warden etc. get added there later.
const PZROOMS={cell:{n:'Cell block',build:pzBuildCell}};window.PZROOMS=PZROOMS;
const PZCRIME=['armed robbery','car theft','selling drugs','assault','fraud','a bar fight that went wrong','burglary','illegal gambling','tax evasion','stealing a tractor'];
function pzEns(){const c=crEns(),p=c.pr;if(!p)return null;const r=rng((S.seed||1)*131+hsh('pz|'+(p.y||0)+'|'+(p.tot||0)));const nm=()=>NF[r()*NF.length|0]+' '+NL[r()*NL.length|0];
 if(!p.im){p.im=[];for(let i=0;i<6;i++){const n=(p.inm&&p.inm[i])||nm();p.im.push({n,w:+(r()*2-1).toFixed(2),rel:0,cr:PZCRIME[r()*PZCRIME.length|0],yrs:1+(r()*14|0)})}}
 if(!p.gd){p.gd=[{n:'Officer '+NL[r()*NL.length|0]},{n:'Officer '+NL[r()*NL.length|0]}]}return p}
window.pzEns=pzEns;
const pzLook=n=>{const h=Math.abs(hsh(n));return{sk:h%6,hr:(h>>3)%4,hcl:['#1b1b1b','#3b2a1a','#6b4a2b','#8a8a8a'][(h>>5)%4],fh:(h>>7)%4,ht:1,bd:(h>>9)%3}};
const pzRelTxt=x=>x.rel>=4?'🤝 Friend':x.rel<=-4?'😠 Enemy':x.rel>=2?'Friendly':x.rel<=-2?'Cold':'Stranger';
window.pzWalk=function(room){const p=pzEns();if(!p)return hub();const R_=PZROOMS[room||'cell']||PZROOMS.cell;ovHide();
 ui.style.display='none';try{cv.style.display=hud.style.display='none';['#lb','#camb','#pb','#spk'].forEach(s=>{const e=$(s);if(e)e.style.display='none'})}catch(e){}scene('field');M='walk';clr(PL);CHR.visible=false;FLD.visible=EZ.visible=false;scn.fog=null;scn.background=new T3.Color(0x2b2f36);
 const B=R_.build(p),pm=mk3({...DJ(),c1:'#ff8c1a',c2:'#ff8c1a',d:0,pc:'#ff8c1a'},1.2,0,{nm:'',num:''},AP(),1);PL.add(pm);
 LR={p:{x:B.start[0],z:B.start[1],ry:Math.PI},pm,O:B.O,all:[...B.O],walls:[],props:B.props,hw:B.hw,bd:B.bd,field:1,pz:room||'cell',near:null,tg:null,pend:null,joy:null,pd:null};
 const el=$('#lrw');el.innerHTML=`<div class=top><button onclick="pzExit()">Leave</button><div id=lrs></div></div><div id=lrj><div id=lrk></div></div><div id=lra></div><div id=lrh>🔒 ${R_.n}. Walk up to someone to talk.</div><div id=lrcap></div>`;el.style.display='block';try{lrPtr()}catch(e){}try{lrStat()}catch(e){}save()};
function pzBuildCell(p){const z0=-48,W=26,D=16,x1=-W/2,x2=W/2,zb=z0-D/2,zf=z0+D/2,O=[],hw=[],props=[],wallC=0x8d8d8d,mk=(j,ap,x,z,ry,lb)=>{const m=mk3(j,1.2,0,null,ap,1);m.position.set(x,0,z);m.rotation.y=ry||0;PL.add(m);if(lb){const s=lbl(lb);s.position.set(0,3.4,0);s.scale.set(3,.75,1);m.add(s)}return m};
 bx(W,.06,D,0x5f6368,0,.04,z0,PL);const wl=(w,h,d,x,z,ax,v,sg)=>{const m=bx(w,h,d,wallC,x,h/2,z,PL);hw.push({m,ax,v,sg,h});return m};
 wl(W,5,.3,0,zb,'z',zb,-1);wl(.3,5,D,x1,z0,'x',x1,-1);wl(.3,5,D,x2,z0,'x',x2,1);wl(W,5,.3,0,zf,'z',zf,1);
 // six cells along the back wall; yours is the first one (open door)
 const cw=W/6,cz=zb+3.2;for(let i=0;i<6;i++){const cx=x1+cw*(i+.5);if(i>0)bx(.2,4,6.4,0x6d6d6d,x1+cw*i,2,zb+3.2,PL);bx(1.8,.5,.9,0x795548,cx-cw/2+1.3,.45,zb+.9,PL);bx(1.6,.1,.8,0xeceff1,cx-cw/2+1.3,.73,zb+.9,PL);bx(.6,.5,.6,0xb0bec5,cx+cw/2-.6,.25,zb+.7,PL);
  for(let b=0;b<9;b++){if(i===0&&b>=3&&b<=5)continue;bx(.07,4,.07,0x37474f,x1+cw*i+.25+b*(cw-.5)/8,2,zb+6.4,PL)}if(i>0)props.push([x1+cw*i,x1+cw*(i+1),zb,zb+6.5]);else{props.push([x1+cw*i,x1+cw*i+.45*cw-.1,zb+6.2,zb+6.6]);props.push([x1+cw*i+.85*cw,x1+cw*(i+1),zb+6.2,zb+6.6])}}
 O.push({k:'pzbunk',n:'Your bunk',x:x1+cw*.5-cw/2+1.3+1.2,z:zb+2.2});
 {const s=lbl('YOUR CELL');s.position.set(x1+cw*.5,4.6,zb+6.4);s.scale.set(3,.6,1);PL.add(s)}
 // inmates: some in their cells (talk through the bars), some out in the block
 p.im.forEach((x,i)=>{const inCell=i<3,cx=inCell?x1+cw*(i+1.5):x1+4+i*3.2,zz=inCell?zb+4.2:z0+2+((i%2)*1.6),m=mk({c1:'#ff8c1a',c2:'#ff8c1a',d:0,pc:'#ff8c1a'},pzLook(x.n),cx,zz,inCell?0:Math.PI*(i%2?.5:-.5),x.n.split(' ')[0]);O.push({k:'pzinm',n:x.n,ix:i,x:cx,z:inCell?zb+7.2:zz+.9,m:inCell?null:m})});
 // two guards at the ends of the block
 p.gd.forEach((x,i)=>{const gx=i?9:5,gz=z0+4.5,m=mk({c1:'#1f3a5f',c2:'#cfd8dc',d:0,pc:'#1f3a5f'},pzLook(x.n),gx,gz,Math.PI,x.n);O.push({k:'pzgrd',n:x.n,ix:i,x:gx,z:gz-.9,m})});
 O.push({k:'pzexit',n:'Cell block door',x:0,z:zf-.6});
 return{O,hw,props,bd:[x1+.6,x2-.6,zb+.6,zf-.6],start:[x1+cw*.5,zb+3.6]}}
window.pzExit=function(){const w=$('#lrw');w.style.display='none';w.innerHTML='';LR=null;FLD.visible=EZ.visible=true;ui.style.display='block';save();crPrisonV()};
// talking
function pzAct(o){const p=pzEns();if(!p)return;if(o.k==='pzexit')return pzExit();
 if(o.k==='pzbunk')return talk('mate','Your bunk','A thin mattress and a scratchy blanket. It is home for now.','sad',[['😴 Lie down','ovHide()'],['Get up','ovHide()']]);
 if(o.k==='pzgrd'){const g_=p.gd[o.ix];return talk('staff',g_.n,crPick(['Keep it moving, inmate.','Lights out at ten. Do not make me tell you twice.','Stay out of trouble and your time goes faster.','You got a problem? Then you do not have a problem.']),'smug',[['When do I get out?',`pzGuardQ(${o.ix})`],['Nothing, officer','ovHide()']])}
 if(o.k==='pzinm')return pzTalk(o.ix)}
window.pzGuardQ=function(i){const p=pzEns();talk('staff',p.gd[i].n,'Your release date is '+crRelDate()+'. You have '+crLeft()+' left.','smug',[['OK','ovHide()']])};
window.pzTalk=function(i,msg){const p=pzEns(),x=p.im[i];talk('mate',x.n,msg||crPick(x.rel<=-4?['What do you want?','Walk away.','You got some nerve.']:x.rel>=4?['My guy! What is good?','You good in here? Anybody bothering you?','Yo, saved you a seat at chow.']:['…','You new?','Yeah?','What?']),x.rel<=-4?'angry':x.rel>=4?'happy':'smug',
 [['💬 Small talk',`pzDo(${i},'talk')`],['🤝 Try to be friends',`pzDo(${i},'friend')`],['😤 Talk trash',`pzDo(${i},'trash')`],['What are you in for?',`pzDo(${i},'why')`],['Walk away','ovHide()']],pzRelTxt(x))};
window.pzDo=function(i,a){const p=pzEns(),x=p.im[i],w=x.w;let say='',d=0;
 if(a==='why'){say='I got '+x.yrs+' year'+(x.yrs>1?'s':'')+' for '+x.cr+'. '+(w>.2?'Long story. I will tell you sometime.':'Mind your business.')}
 else if(a==='talk'){if(w>-.3){d=1;say=crPick(['The food in here is a crime by itself.','You play ball, right? I seen you on TV.','Day by day, man. Day by day.'])}else{d=0;say=crPick(['I did not ask.','Uh huh.'])}}
 else if(a==='friend'){if(w+x.rel*.12+Math.random()*.6>.55){d=2;say=crPick(['Aight. You cool with me.','We good. Somebody comes at you, they come at me.','Bet. I got you in here.'])}else{d=-1;say=crPick(['I do not need friends in here.','Nah. I do not know you like that.','Back up.'])}}
 else if(a==='trash'){d=-2;say=w>.5?'Wow. I was being nice to you.':crPick(['Say that again. I dare you.','You want problems? You found them.','Keep talking. See what happens.'])}
 const was=pzRelTxt(x);x.rel=cl(x.rel+d,-6,6);const now=pzRelTxt(x);save();pzTalk(i,say+(now!==was&&/Friend|Enemy/.test(now)?(now==='🤝 Friend'?' (You are friends now.)':' (He is your enemy now.)'):''))};
(()=>{const _a=lrAct;lrAct=function(o){if(LR&&LR.pz)return pzAct(o);return _a.apply(this,arguments)}})();
(()=>{if(typeof lrLabel!='function')return;const _l=lrLabel;lrLabel=function(o){if(o&&o.k==='pzinm'){const x=(pzEns()||{im:[]}).im[o.ix];return '💬 Talk to '+o.n+(x?' · '+pzRelTxt(x):'')}if(o&&o.k==='pzgrd')return '👮 Talk to '+o.n;if(o&&o.k==='pzbunk')return '🛏 Your bunk';if(o&&o.k==='pzexit')return '🚪 Leave the cell block';return _l.apply(this,arguments)}})();
// the prison screen: walk the cell block (the menu's Cell button opens it)
(()=>{const _v=window.crPrisonV;window.crPrisonV=function(msg){const r=_v.apply(this,arguments);try{if(!S.cr||!S.cr.pr)return r;const host=ui.firstElementChild||ui,cards=host.querySelectorAll('.card');if(cards[0]&&!host.querySelector('#pzw')){const d=document.createElement('div');d.className='card';d.innerHTML='<button id=pzw onclick="pzWalk(\'cell\')">🚶 Walk the cell block</button><small>Meet the inmates and the guards. Make friends, or enemies.</small>';cards[0].parentNode.insertBefore(d,cards[0].nextSibling)}
 host.querySelectorAll('button').forEach(b=>{if(/^🛏 Cell/.test(b.textContent))b.setAttribute('onclick',"pzWalk('cell')")});
 const fr=(S.cr.pr.im||[]).filter(x=>x.rel>=4).length,en=(S.cr.pr.im||[]).filter(x=>x.rel<=-4).length;if(fr||en){const s=document.createElement('small');s.textContent='Friends inside: '+fr+' · Enemies: '+en;const c0=host.querySelector('.card');if(c0)c0.appendChild(s)}}catch(e){}return r}})();
