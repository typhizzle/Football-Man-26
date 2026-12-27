// ===================== 🏢 BRAND OWNERS + 📄 MY CONTRACTS =====================
// Tyler 2026-12-12: "[Jorton's owner] is now Michael Jordan, make him a celeb now as well, some clothing brands should have a meeting with the
// owner in their office ... maybe he gives you an offer for however many years, for however many money, and you can negotiate for more, there's a
// possibility of him saying yes, depending on your talent level. You could decline, accept, or wait. You should also make a contracts section in
// the player menu ... all your contracts, like your contract with the team, and there should be a sponsorship section ... whenever you first
// negotiate with Michael Jordan, he will probably give you his phone number, but he won't text you back until you sign with Jorton, so if it's
// someone else that they sign with, then he doesn't text back, same thing with the owner of Goaty's" (Tommy Chew Toy).
// The deal itself is an ordinary sponsor contract (S.spc): same pay day, same renewals, same one-clothing-brand-at-a-time rule.
// New save data: S.bo = {jorton:{k,st,pay,yrs,no,up,wk,num}, goat_ap:{...}}. Nothing already in a save is touched.
(()=>{try{
CELB.push(['mjordan','Michael Jordan','jumpmanmike',0,5,0,'#1b1b1b',1,2,1,'#141414','#c1121f','#141414','suit,hoop',3,'the greatest basketball player ever and owner of Jorton, ultra-competitive, turns everything into a bet, short confident sentences, takes everything personally','bald']);
if(typeof CEL_REAL!='undefined')CEL_REAL.mjordan='Michael Jordan';
FKNOWN.unshift([/^Michael Jordan$/,{s:6,h:'#17110e',st:'bald',bd:0,e:'#2e1c12'}]);
BRDEF.Jorton=[...(BRDEF.Jorton||[]),'mjordan'];
{const g=brKey(SPB.find(x=>x[0]=='goat_ap')[1]);if(BRDEF[g]&&!BRDEF[g].includes('tchew'))BRDEF[g]=[...BRDEF[g],'tchew']}
}catch(e){console.warn('owner celeb',e)}
// his look: black suit, white shirt, red tie, gold hoop
try{const _c=celM;celM=function(o){const m=_c.apply(this,arguments);try{if(o&&o.acc&&o.acc.includes('hoop')){
 bx(.3,.62,.03,0xffffff,0,1.62,-.275,m);bx(.1,.56,.03,0xc1121f,0,1.6,-.295,m);[-1,1].forEach(s=>{const l=bx(.1,.6,.03,0x2a2a2a,s*.19,1.62,-.29,m);l.rotation.z=s*.12});
 bx(.03,.12,.09,0xffd54a,-.36,2.22,-.02,m);bx(.24,.04,.03,0x17110e,0,2.27,-.345,m)}}catch(e){}return m};window.celM=celM}catch(e){}

const OWN={jorton:{id:'jorton',cel:'mjordan',first:'Mike',ttl:'JORTON HEADQUARTERS',need:80000,ov:80,mult:1.15},goat_ap:{id:'goat_ap',cel:'tchew',first:'Tommy',ttl:"GOATY'S HEADQUARTERS",need:15000,ov:70,mult:1.1}};
window.BOWN=OWN;
const row=id=>SPB.find(x=>x[0]==id),house=id=>brFam(row(id)[1])||brKey(row(id)[1]),$m=n=>'$'+Math.round(n||0).toLocaleString();
const own=id=>celBy(OWN[id].cel),pays=()=>S.stage=='col'||S.stage=='pro';
window.boOvr=function(){try{return qo(S.q)}catch(e){return 60}};   /* a running back's overall comes from the same place */
const st=id=>{S.bo=S.bo||{};const b=S.bo[id]=S.bo[id]||{};if(b.k!=dk()){const num=b.num;S.bo[id]={k:dk(),st:'',num};return S.bo[id]}return b};
const mine=id=>(S.spc||[]).find(c=>c.id==id);
const rival=id=>{const m=brMine();return m.length&&!m.includes(house(id))?m:null};
// can he see you right now? returns '' or the reason
window.boWhy=function(id){const o=OWN[id];if(!pays())return 'Brand contracts start in college.';const r=rival(id);if(r)return 'You are signed with '+r.join(' and ')+'. No meetings until that deal ends.';
 const c=mine(id);if(c)return '';if((S.spc||[]).some(x=>x.cat==row(id)[2]))return 'You already have a '+SPCAT[row(id)[2]].toLowerCase()+' deal.';
 if(myFans()<o.need&&boOvr()<o.ov)return 'Needs '+o.need.toLocaleString()+' fans or '+o.ov+' overall.';
 const b=st(id);if(b.st=='walk')return own(id).n+' is done talking for this season.';if(b.st=='dec')return 'You turned '+own(id).n+' down. Try again next season.';return ''};
const tal=()=>Math.max(0,Math.min(1,(boOvr()-55)/43));
// his opening number: the brand's usual pay for you, better the better you are
function offer(id){const b=st(id);if(b.st)return b;const w=row(id),t=tal();b.st='open';b.pay=Math.round(spPay(w[5]*OWN[id].mult*(.8+t*.6)*(.94+R()*.12))/500)*500;b.yrs=2+Math.round(t*1.4+R()*1.4);b.no=0;b.up=0;b.wk=wkKey();return b}
const chance=(b,pct)=>Math.max(.03,Math.min(.92,.32+tal()*.62-pct/100*.95-(b.up||0)*.1));
window.boChance=(id,pct)=>chance(st(id),pct);
// the wait is a gamble: he watches your last few games
function recheck(id){const b=st(id);if(b.st!='open'||b.wk==wkKey())return '';b.wk=wkKey();const g=(S.gs||[]).slice(-3);if(!g.length)return '';const a=avg(g);
 if(a>=82){b.pay=Math.round(b.pay*1.08/500)*500;return 'You balled out since we talked. I moved the number up.'}if(a<62){b.pay=Math.round(b.pay*.92/500)*500;return 'I watched the tape since we talked. The number came down a little.'}return 'Same number as last time. I meant it.'}

// ---------- the office ----------
window.brOffice=function(id,from){const why=boWhy(id);if(why){try{crToastS(why)}catch(e){HM=why;spV()}return}const o=OWN[id],c=own(id),J=id=='jorton';
 try{window.cyClose&&cyClose()}catch(e){}try{if(LR&&LR.city&&CY.onExit)CY.onExit()}catch(e){}
 ovHide();ui.style.display='none';cv.style.display=hud.style.display='none';['#lb','#camb','#pb','#spk'].forEach(s=>{const e=$(s);if(e)e.style.display='none'});
 scene('field');M='walk';clr(PL);CHR.visible=false;FLD.visible=EZ.visible=false;scn.fog=null;scn.background=new T3.Color(0xa9d6f5);
 const z0=-48,W=18,D=15,x1=-W/2,x2=W/2,zb=z0-D/2,zf=z0+D/2,O=[],hw=[],props=[];const wc=J?0x26262b:0xf6ead2,tr=J?0xc1121f:0xff8c1a;
 bx(70,.04,70,0x7f8c99,0,-.03,z0,PL);bx(W,.06,D,J?0x5b4636:0xd9b38c,0,.03,z0,PL);bx(7,.03,5.4,J?0x8e0f18:0x7b4bb3,0,.075,z0+.6,PL);bx(6.4,.03,4.8,J?0x1b1b1f:0xffd9ec,0,.09,z0+.6,PL);
 const wl=(w,h,d,x,z,ax,vv,sg,ex)=>{const m=bx(w,h,d,wc,x,h/2,z,PL);hw.push({m,ax,v:vv,sg,h,ex:ex||[]});return m};
 // back wall: a wide window over the city between two solid ends
 const ex=[];wl(4,5.4,.3,x1+2,zb,'z',zb,-1);wl(4,5.4,.3,x2-2,zb,'z',zb,-1);wl(W-8,.9,.3,0,zb,'z',zb,-1);
 bx(W-8,.5,.3,wc,0,5.15,zb,PL);[-5,-1.67,1.67,5].forEach(x=>bx(.12,4,.16,0x222222,x,2.9,zb,PL));
 for(let i=0;i<11;i++){const h=6+((i*37)%11),x=-20+i*4;bx(3.2,h,3,[0x90a4ae,0x78909c,0xb0bec5,0x8d9db6][i%4],x,h/2-3,zb-14-(i%3)*4,PL);for(let r=0;r<4;r++)bx(2.4,.35,.05,0xfff3c4,x,h-4-r*1.2,zb-12.45-(i%3)*4,PL)}
 const L_=[],R_=[];
 // left wall: the product wall · right wall: trophies and framed jerseys
 for(let r=0;r<3;r++){L_.push(bx(.5,.08,8,0x3e2723,x1+.42,1.1+r*1.15,z0,PL));for(let k=0;k<6;k++){const q=J?[0xc1121f,0x111111,0xffffff,0x1565c0][(k+r)%4]:[0xff2d95,0x19d3c5,0xffe93b,0x7bed4a][(k+r)%4],z=z0-3.2+k*1.28;
   if(J){L_.push(bx(.34,.14,.62,0xf5f5f5,x1+.44,1.23+r*1.15,z,PL),bx(.3,.18,.5,q,x1+.44,1.38+r*1.15,z+.04,PL),bx(.3,.2,.2,q,x1+.44,1.55+r*1.15,z+.18,PL))}
   else L_.push(bx(.36,.5,.7,q,x1+.44,1.42+r*1.15,z,PL),bx(.38,.1,.3,0x111111,x1+.44,1.5+r*1.15,z,PL))}}
 props.push([x1,x1+.75,z0-4.1,z0+4.1]);
 [-3,0,3].forEach((q,i)=>{R_.push(bx(.08,1.9,1.6,0xd4af37,x2-.2,2.9,z0+q,PL),bx(.1,1.65,1.35,J?0xffffff:0xfff0f7,x2-.23,2.9,z0+q,PL),bx(.12,1,.9,J?[0xc1121f,0x111111,0xffffff][i]:[0xff8c1a,0x9b59b6,0x19d3c5][i],x2-.26,2.9,z0+q,PL),bx(.13,.4,.34,J?[0xffffff,0xc1121f,0xc1121f][i]:0xffffff,x2-.28,2.9,z0+q,PL))});
 R_.push(bx(.8,1.1,6.6,0x4e342e,x2-.6,.6,z0,PL));for(let k=0;k<6;k++)R_.push(bx(.34,.1,.34,0x222222,x2-.6,1.2,z0-2.6+k*1.04,PL),bx(.14,.34,.14,0xffd54a,x2-.6,1.42,z0-2.6+k*1.04,PL),bx(.34,.24,.34,0xffd54a,x2-.6,1.71,z0-2.6+k*1.04,PL));
 props.push([x2-1.05,x2,z0-3.4,z0+3.4]);
 wl(.3,5.4,D,x1,z0,'x',x1,-1,L_);wl(.3,5.4,D,x2,z0,'x',x2,1,R_);
 {const dr=[];wl(W/2-1.4,5.4,.3,x1/2-.7,zf,'z',zf,1);wl(W/2-1.4,5.4,.3,x2/2+.7,zf,'z',zf,1);dr.push(bx(2.8,1.6,.3,wc,0,4.6,zf,PL));hw[hw.length-1].ex=dr}
 // the desk, his chair, two seats for you and your agent, a sofa, plants
 const dz=zb+4.2;bx(4.6,.16,1.7,J?0x1b1b1f:0xffffff,0,1.22,dz,PL);[-1.9,1.9].forEach(x=>bx(.6,1.08,1.5,J?0x3e2723:0xff8ac2,x,.6,dz,PL));bx(3.2,.7,.1,J?0x3e2723:0xff8ac2,0,.8,dz+.6,PL);
 bx(.9,.55,.06,0x111111,-1.3,1.62,dz-.2,PL);bx(.1,.12,.1,0x333333,-1.3,1.34,dz-.2,PL);bx(.7,.02,.5,0xffffff,.3,1.31,dz+.35,PL);bx(1.2,.22,.1,0xd4af37,1.3,1.42,dz+.55,PL);
 props.push([-2.35,2.35,dz-.9,dz+.9]);
 [-2.6,2.1].forEach(x=>{bx(.95,.14,.95,tr,x,.62,dz+2.5,PL);bx(.95,.95,.14,tr,x,1.1,dz+2.94,PL);[-.38,.38].forEach(a=>[-.38,.38].forEach(b=>bx(.09,.52,.09,0x222222,x+a,.31,dz+2.5+b,PL)));props.push([x-.5,x+.5,dz+2,dz+3.05])});
 [[x1+1.1,zb+1.1],[x2-1.1,zb+1.1]].forEach(([x,z])=>{bx(.7,.7,.7,0xefebe9,x,.42,z,PL);bx(.9,1.3,.9,0x2e7d32,x,1.45,z,PL);bx(.6,.6,.6,0x43a047,x+.1,2.3,z,PL);props.push([x-.45,x+.45,z-.45,z+.45])});
 bx(3.2,.5,1.1,J?0x111111:0xffb6d9,x1+3.4,.42,zf-1.1,PL);bx(3.2,.7,.25,J?0x111111:0xffb6d9,x1+3.4,.98,zf-.62,PL);props.push([x1+1.8,x1+5,zf-1.7,zf]);
 {const b=bnr(o.ttl,'#ffffff');b.position.set(0,6.3,zb);b.scale.set(9,1.1,1);PL.add(b)}
 // him
 const m=celM(c);m.position.set(1.05,.06,dz-1.6);m.rotation.y=Math.PI;PL.add(m);const s=lbl(c.n);s.position.set(0,3.5,0);s.scale.set(3.2,.8,1);m.add(s);
 O.push({k:'eowner',n:c.n,lab:'🤝 Sit down with '+c.n,bid:id,cid:c.id,x:-.75,z:dz+1.75,m});O.push({k:'eoexit',n:'Leave the office',x:0,z:zf-.5});
 const pm=mk3({...DJ(),c1:S.suit?'#1b1b1b':'#2b2b2b',c2:'#ffffff'},1.2,0,{nm:'',num:''},AP(),1);PL.add(pm);
 LR={p:{x:0,z:zf-2.6,ry:0},pm,O,all:[...O],walls:[],props,hw,bd:[x1+.6,x2-.6,zb+.6,zf-.4],field:1,ev:'office',office:id,from:from||'',evMet:[],near:null,tg:null,pend:null,joy:null,pd:null};
 const el=$('#lrw');el.innerHTML=`<div class=top><button onclick="boLeave()">Leave</button><div id=lrs></div></div><div id=lrj><div id=lrk></div></div><div id=lra></div><div id=lrh>🏢 ${c.n}'s office. Walk up to the desk.</div><div id=lrcap></div>`;el.style.display='block';lrPtr();lrStat()};
window.boLeave=function(){const f=LR&&LR.from;ovHide();const w=$('#lrw');w.style.display='none';w.innerHTML='';LR=null;scn.fog=null;FLD.visible=EZ.visible=true;ui.style.display='block';save();
 if(f=='city'&&typeof cityWalk=='function')return cityWalk();if(f=='ct')return myCtV();spV()};
{const _a=evAct;evAct=function(o){if(o&&o.k=='eowner')return boTalk(o.bid);if(o&&o.k=='eoexit')return boLeave();return _a.apply(this,arguments)};window.evAct=evAct}

// ---------- the talk ----------
const SAY={jorton:{hi:n=>`Sit down, ${n}. I don't put my name next to just anybody.`,deal:'That is my number.',yes:['I like that. You remind me of me. Done.','Alright. You earned that one.','Fine. Now go win something.'],no:['No. And I took that personally.','You\'re good. You\'re not THAT good. Yet.'],last:'Ask me one more time and this meeting is over.',walk:'We\'re done here. Come back next season with a ring.',
  sign:'Welcome to Jorton. Losing is not in this contract.',dec:'Your loss. I don\'t chase people.',wait:'Take your time. I\'ll be watching your games.',num:'Here\'s my number. I don\'t text people who aren\'t on my team, so sign first.',in:'Good to see you. You winning? That\'s all I need to hear.',txt:'Welcome to the team. Now you have my number for real. Don\'t embarrass the logo.'},
 goat_ap:{hi:n=>`YOOO ${n}! Sit, sit! You want a snack? This whole building is Goaty's, bro!`,deal:'That\'s what the goat says!',yes:['Man, forget it, YES! My accountant is gonna cry!','Deal! I like you way too much!','Okay okay okay, you got me!'],no:['Broooo I can\'t, I just bought another leopard suit!','Nahhh, that\'s too crazy, even for me!'],last:'My lawyer is staring at me. That\'s really all I got, one more and he drags me out!',walk:'The lawyer said no more talking. Next season, I promise!',
  sign:'GOATY\'S FAMILY! We\'re putting you on EVERY billboard!',dec:'Aw man. Okay. I\'m still gonna wear your jersey.',wait:'Think about it! The offer\'s chilling right here!',num:'Take my number! My phone only works for Goaty\'s people though, so sign first, haha!',in:'MY GUY! The drop sold out again! You\'re the best!',txt:'YOOO it\'s Tommy!! you\'re family now!! wait till you see the leopard cleats'}};
const T_=(id,line,mood,btns,exl,tm)=>{const n=own(id).n,B=b=>`<button style="margin:0;width:100%" onclick="${b[1].replace(/"/g,'&quot;')}">${b[0]}</button>`,two=btns.length==4;
 ovShow(`<div style="display:flex;gap:10px;align-items:center"><div style="flex:none;border:3px solid #000;background:#fff3;border-radius:12px;padding:2px">${face('mate',mood||'happy',n)}</div><div style="font-size:18px;line-height:1.15"><b style="color:#ffe93b">${esc(n)}</b><br>${line}</div></div>${tm?`<div style="background:#0006;border:2px solid #000;border-radius:8px;padding:6px 10px;margin:8px 0 0;font-size:17px;line-height:1.2">${tm}</div>`:''}${exl?`<small style="display:block;margin-top:6px;line-height:1.2">${exl}</small>`:''}<div style="display:grid;grid-template-columns:${two?'1fr 1fr':'1fr'};gap:8px;margin-top:8px">${btns.map(B).join('')}</div>`)};
const terms=b=>`<b>${$m(b.pay)}</b> a season · <b>${b.yrs} seasons</b> · ${$m(Math.round(b.pay*.5/500)*500)} to sign<br>Total ${$m(b.pay*b.yrs+Math.round(b.pay*.5/500)*500)}`;
window.boTalk=function(id){const c=mine(id),W=SAY[id];
 if(c&&c.left>1)return T_(id,W.in,'happy',[['👊','ovHide()'],...(boHasNum(id)?[]:[['📱 Get his number',`boNum('${id}')`]])],`${esc(c.what)} · ${$m(c.pay)} a season · ${c.left} seasons left. He will talk about an extension in the last season.`);
 const first=!st(id).st,b=offer(id),chg=first?'':recheck(id);save();
 if(first&&!boHasNum(id)){boAddNum(id);S.bo[id].num=1;save();b.gave=1}
 boDesk(id,(first?(c?'Last season on your deal. Let\'s run it back. ':'')+W.hi(String(S.name||'kid').split(' ')[0]):(chg||W.deal)),first&&b.gave?'📱 '+W.num:'')};
window.boDesk=function(id,line,note,mood){const b=st(id),o=row(id);if(b.st!='open')return ovHide();
 T_(id,line,mood||'smug',[['✍️ Accept',`boSign('${id}')`],['💬 Negotiate',`boNeg('${id}')`],['⏳ Wait',`boWait('${id}')`],['✕ Decline',`boDec('${id}')`]],note||'',`📄 ${esc(o[1])}: ${esc(o[3])}<br>${terms(b)}`)};
window.boNeg=function(id){const b=st(id),W=SAY[id];if(b.st!='open')return ovHide();const lab=p=>p>=.6?'good chance':p>=.35?'maybe':p>=.15?'long shot':'very unlikely';
 const B=[10,25,50].map(p=>[`+${p}% a season → ${$m(Math.round(b.pay*(1+p/100)/500)*500)} (${lab(chance(b,p))})`,`boAsk('${id}',${p})`]);
 if(b.yrs<5)B.push([`One more season → ${b.yrs+1} seasons (${lab(chance(b,15))})`,`boAsk('${id}',0,1)`]);B.push(['Back',`boDesk('${id}','${W.deal.replace(/'/g,"\\'")}')`]);
 T_(id,'So what do you want?','smug',B,`The better you play, the more he says yes. You are ${boOvr()} overall.`+(b.no?` He already said no ${b.no==1?'once':'twice'}.`:''))};
window.boAsk=function(id,pct,yr){const b=st(id),W=SAY[id];if(b.st!='open')return ovHide();const pk=L=>L[ri(0,L.length-1)];
 if(Math.random()<chance(b,yr?15:pct)){if(yr)b.yrs++;else b.pay=Math.round(b.pay*(1+pct/100)/500)*500;b.up=(b.up||0)+1;save();return boDesk(id,pk(W.yes),'✅ He said yes.','happy')}
 b.no=(b.no||0)+1;if(b.no>=3){b.st='walk';save();return T_(id,W.walk,'angry',[['Leave','boLeave()'],['OK','ovHide()']],'❌ Talks are over until next season.')}
 save();boDesk(id,b.no==2?W.last:pk(W.no),'❌ He said no. The old offer is still on the table.',b.no==2?'angry':'smug')};
window.boWait=function(id){const W=SAY[id];save();T_(id,W.wait,'happy',[['👍 See you','boLeave()'],['Stay a minute','ovHide()']],'The offer stays open until this season ends. Play well and it can go up. Play badly and it can drop.')};
window.boDec=function(id){const b=st(id),W=SAY[id];b.st='dec';save();T_(id,W.dec,'sad',[['Leave','boLeave()'],['OK','ovHide()']],'You can come back next season.')};
window.boSign=function(id){const b=st(id),W=SAY[id],o=row(id);if(b.st!='open'||boWhy(id))return ovHide();const c=mine(id),bonus=Math.round(b.pay*.5/500)*500;S.cash=(S.cash||0)+bonus;
 if(c){c.left+=b.yrs;c.pay=b.pay}else(S.spc=S.spc||[]).push({id,b:o[1],cat:o[2],what:o[3],pay:b.pay,left:b.yrs,cel:null,f0:myFans(),w0:(S.T&&S.T[0]&&S.T[0].w)||0,own:1});
 b.st='sign';try{((S.spo&&S.spo.L)||[]).forEach(x=>{if(x.id==id)x.t=1})}catch(e){}
 S.pop=cl((S.pop||40)+o[6],0,100);hapAdd(1);try{cfAdd(OWN[id].cel,10)}catch(e){}try{twAdd({a:own(id).n,h:own(id).h,v:1,cel:OWN[id].cel,t:'Signed. '+o[1]+' x @'+meH()+'. 🤝'})}catch(e){}
 try{boAddNum(id);const p=phEns().c.find(x=>x.id=='cel:'+OWN[id].cel);if(p){p.th.push({f:'them',t:W.txt});p.un=(p.un||0)+1}}catch(e){}
 save();try{lrStat()}catch(e){}T_(id,W.sign,'happy',[['🤝 Let\'s work','ovHide()'],['Leave','boLeave()']],`${terms(b)}<br>The signing bonus is in your account.`)};

// ---------- his number: he only answers while you are with his brand ----------
window.boHasNum=id=>{try{return phEns().c.some(x=>x.id=='cel:'+OWN[id].cel)}catch(e){return false}};
window.boAddNum=function(id){try{celContact(own(id))}catch(e){}};
window.boNum=function(id){boAddNum(id);save();T_(id,'You\'re on the team. Of course.','happy',[['📱 Saved','ovHide()']],own(id).n+' is in your phone now.')};
window.boGhost=function(c){try{if(!c||!c.cel)return null;for(const id in OWN)if(OWN[id].cel==c.cel&&(id=='jorton'||(S.bo&&S.bo[id]&&S.bo[id].num)))return brMine().includes(house(id))?null:id}catch(e){}return null};
{const ghost=(c,t)=>{c.th.push({f:'me',t});if(c.th.length>80)c.th.splice(0,c.th.length-80);save();phThread(PHT);const ty=$('#phty');if(ty)ty.textContent='Delivered. No reply.'};
 const _s=phSend;phSend=async function(){const c=S.ph&&S.ph.c[PHT],inp=$('#phin');if(boGhost(c)){const t=inp?inp.value.trim():'';if(!t)return;inp.value='';return ghost(c,t)}return _s.apply(this,arguments)};window.phSend=phSend;
 const _i=phInvite;phInvite=async function(){const c=S.ph&&S.ph.c[PHT];if(boGhost(c))return ghost(c,'Wanna come over to my place?');return _i.apply(this,arguments)};window.phInvite=phInvite;
 const _t=phThread;phThread=function(i){const r=_t.apply(this,arguments);try{const c=S.ph.c[i],g=boGhost(c),e=$('#pht');if(g&&e)e.insertAdjacentHTML('beforebegin',`<p data-bog=1><small>🔕 ${esc(c.n)} only texts back people signed with ${esc(house(g))}.</small></p>`)}catch(e){}return r};window.phThread=phThread}

// ---------- the Sponsors list: Jorton sneakers and Goaty's apparel are signed face to face ----------
{const _s=spSign;spSign=function(i){try{const o=spEns().L[i];if(o&&OWN[o.id]&&!o.t&&!boWhy(o.id))return brOffice(o.id)}catch(e){}return _s.apply(this,arguments)};window.spSign=spSign}
const card=from=>`<div class=card data-bom=1><b>🏢 Brand owners</b><br><small>Sit down with the owner, hear the offer, ask for more.</small>${Object.keys(OWN).map(id=>{const w=boWhy(id),c=mine(id),b=S.bo&&S.bo[id]&&S.bo[id].k==dk()?S.bo[id]:{};return `<div class=row style="font-size:16px;gap:6px"><span style="min-width:0"><b>${esc(own(id).n)}</b> <small>${esc(house(id))}</small><br><small>${w?'🔒 '+esc(w):c?'Signed · '+c.left+' season'+(c.left>1?'s':'')+' left':b.st=='open'?'Offer waiting: '+$m(b.pay)+' × '+b.yrs+' seasons':'Ready to meet you'}</small></span><button class=g style="width:auto;flex:none" ${w?'disabled':''} onclick="brOffice('${id}','${from}')">${c?'Visit':'Meet'}</button></div>`}).join('')}</div>`;
{const _v=spV;spV=function(){const r=_v.apply(this,arguments);try{const d=ui.firstElementChild;if(d&&!d.querySelector('[data-bom]')&&pays()){const L=spEns().L;d.querySelectorAll('button[onclick^="spSign("]').forEach(b=>{const o=L[+b.getAttribute('onclick').match(/\d+/)[0]];if(o&&OWN[o.id]&&!o.t&&!b.disabled)b.textContent='Meet'});
  const k=[...d.children].find(e=>e.classList&&e.classList.contains('card')&&/Your deals/.test(e.textContent));if(k)k.insertAdjacentHTML('afterend',card(''))}}catch(e){}return r};window.spV=spV}

// ---------- 📄 MY CONTRACTS ----------
window.myCtV=function(){const C=S.spc||[],t=S.T&&S.T[0],ct=S.ct,D=(S.deals||[]).filter(d=>d.t),s1=n=>n+' season'+(n==1?'':'s');let team;
 if(S.stage=='pro'&&ct&&ct.sal!=null){const M_=n=>'$'+(+n).toFixed(n<10?2:1).replace(/\.?0+$/,'')+'M';team=`<div class=row style="font-size:17px"><span><b>${esc(t?tn(t):ct.team||'')}</b><br><small>${ct.yrs>0?s1(ct.yrs)+' left':'Expires after this season'} · ${M_(ct.sal)} a season${ct.gtd?' · '+ct.gtd+'% guaranteed':''}${ct.inc?'<br>Incentives: up to '+M_(ct.inc)+' a season':''}${ct.yrs>0?'<br>Left on the deal: '+M_(ct.sal*ct.yrs):''}</small></span></div>`}
 else if(S.stage=='col')team=`<div class=row style="font-size:17px"><span><b>${esc(t?t.n:'College')}</b><br><small>Full scholarship · year ${S.cy||1}${S.cpay?' · paid '+$m(S.cpay)+' by the school':''}</small></span></div>`;
 else team='<small>'+(S.stage=='draft'?'You get your first pro contract on draft night.':S.stage=='pro'?'No team contract right now.':'High school players don\'t have contracts. This fills up in college and the pros.')+'</small>';
 const tot=C.reduce((a,c)=>a+(c.pay||0),0);
 ui.innerHTML=`<div><h2>📄 My contracts</h2><div class=card><b>🏈 Team contract</b>${team}</div>
 <div class=card><b>🤝 Sponsorship contracts</b>${tot?' <small>'+$m(tot)+' a season</small>':''}${C.length?C.map((c,i)=>`<div class=row style="font-size:16px;gap:6px"><span style="min-width:0"><b>${esc(c.b)}</b> <small>${SPCAT[c.cat]||''}</small><br><small>${esc(c.what||'')}<br>${$m(c.pay)} a season · ${s1(c.left)} left · ${$m(c.pay*c.left)} to come</small></span><button class=g style="width:auto;flex:none" onclick="myCtEnd(${i})">End</button></div>`).join(''):'<br><small>No sponsors yet.'+(pays()?'':' Brand contracts start in college.')+'</small>'}${(S.spRen||[]).length?`<br><small>📝 ${S.spRen.length} deal${S.spRen.length>1?'s':''} up for renewal in Sponsors.</small>`:''}<button class=g onclick=spV()>🤝 Open Sponsors</button></div>
 ${pays()?card('ct'):''}
 ${D.length?`<div class=card><b>✍️ Endorsements signed this season</b>${D.map(d=>`<div class=row style="font-size:16px"><span>${esc(d.b)}<br><small>Paid ${$m(d.a)} when you signed</small></span></div>`).join('')}</div>`:''}
 <button class=g onclick=hub()>Back</button></div>`;ui.scrollTop=0};
window.myCtEnd=function(i){spDrop(i);myCtV()};
})();
