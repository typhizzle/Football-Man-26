// ===== 🏙️ THE CITY — traffic, people, driving, the club, the HUD, and getting there from home (Tyler 2026-12-12) =====
// Traffic: one lane each way, double yellow between. Cars heading downtown (away from home) keep right of the yellow line, cars heading
// home keep left of it. Every car faces the way it drives, never changes lane, never leaves the road, and stops for whatever is in its lane.
// People walk the sidewalks with routines (walk to the end, turn, stop at a window), step round each other and round you, and you can talk to
// them: directions, their number (your phone), asking her out (the game's own dating odds), and they know who you are once you're famous.
(()=>{
const CY=window.CY=window.CY||{};
const $$=id=>document.getElementById(id);
const rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0];
const ZN=46,ZF=-214,LANE=3;   // cars appear and disappear inside the two tunnels
CY.laneX=(dir,z)=>CY.cx(z)+(dir<0?LANE:-LANE);   // dir -1 = heading downtown (−z, right lane), +1 = heading home (+z)
// ---------------- traffic ----------------
function mkTraffic(){const T=[];const N=8;   /* Tyler 2026-12-13: 8 cars, some spaced out, some following */
 const FR=[0,.075,.42,.7],off=Math.random();
 for(let i=0;i<N;i++){const dir=i%2?1:-1,M=pick(CY.CARS.slice(0,7)),c={m:M[0],c:pick([0xc62828,0x1565c0,0xf5f5f5,0x212121,0x2e7d32,0xffb300,0x8e24aa,0x90a4ae,null]),rim:'std',tint:0};
  const g=CY.carModel(c);PL.add(g);const k=i>>1,f=(FR[k]+off+(dir>0?.5:0)+rnd(-.02,.02))%1,z=ZF+f*(ZN-ZF),fi=dir>0?0:1,vm=k==fi?11.6:k==1-fi?rnd(8.6,9.4):rnd(8.5,11);   /* the car behind in a pair is faster, so it catches up and follows */T.push({g,dir,z,v:rnd(8,10),vmax:vm,len:g.len,stop:0})}return T}
function trafficTick(L,dt){const T=CY.traffic;if(!T)return;const p=L.p,me=L.drive;
 T.forEach(a=>{
  // what is ahead in my lane
  let gap=1e9;T.forEach(b=>{if(b===a||b.dir!==a.dir)return;let d=(b.z-a.z)*a.dir;if(d<0)d+=ZN-ZF;if(d>0&&d-(a.len+b.len)/2<gap)gap=d-(a.len+b.len)/2});
  const inLane=(x,z,w)=>Math.abs(x-CY.laneX(a.dir,z))<w&&(z-a.z)*a.dir>0;
  const ahead=(x,z,w)=>inLane(x,z,w)?((z-a.z)*a.dir-a.len/2):1e9;
  gap=Math.min(gap,ahead(p.x,p.z,2.6)-1);                         // you, on foot, in the road
  if(me)gap=Math.min(gap,ahead(me.p.x,me.p.z,2.8)-2.2);            // your car
  (CY.peds||[]).forEach(q=>{if(q.cross)gap=Math.min(gap,ahead(q.x,q.z,2.2)-1)});
  const want=gap<4?0:gap<14?a.vmax*(gap-4)/10:a.vmax;a.v+=(want-a.v)*Math.min(1,dt*(want<a.v?4:1.2));if(a.v<.02)a.v=0;
  a.z+=a.dir*a.v*dt;
  if(a.dir<0&&a.z<ZF)a.z+=ZN-ZF;if(a.dir>0&&a.z>ZN)a.z-=ZN-ZF;
  const x=CY.laneX(a.dir,a.z),x2=CY.laneX(a.dir,a.z+a.dir);a.x=x;a.g.position.set(x,0,a.z);a.g.rotation.y=Math.atan2(x2-x,a.dir);   // facing the way it goes
 })}
CY.trafficTick=trafficTick;
// ---------------- people on the sidewalks ----------------
const FN_M=['Marcus','Devin','Tyrese','Jake','Luis','Omar','Ryan','Chris','Andre','Kevin','Malik','Ethan','Diego','Brandon','Jamal','Tony','Victor','Darius','Cole','Mason','Isaiah','Trevor','Hector','Calvin','Dante','Wes','Rico','Nate','Felix','Jordan','Quinn','Elijah','Raymond','Terrell','Gavin','Manny','Shawn','Kyle','Rashad','Ben'],
 FN_F=['Jasmine','Ashley','Maria','Kayla','Brianna','Sofia','Megan','Aaliyah','Chloe','Nina','Tasha','Emily','Gabby','Lauren','Destiny','Monica','Rosa','Jada','Kim','Alexis','Bianca','Tiana','Hailey','Vanessa','Erica','Paige','Imani','Lena','Carmen','Brooke','Diana','Keisha','Olivia','Renee','Selena','Tara','Yvette','Crystal','Mya','Nadia'],
 LN=['Brooks','Carter','Diaz','Evans','Foster','Grant','Hughes','Jordan','King','Lopez','Moore','Nash','Owens','Price','Reed','Santos','Turner','Walker','Bell','Coleman','Daniels','Ellis','Flores','Gibson','Harper','Ingram','Jenkins','Kemp','Lawson','Mitchell','Norris','Ortiz','Perry','Quarles','Rivera','Simmons','Tate','Underwood','Vaughn','Watts','Young','Banks','Chavez','Dawson','Fields','Garrett','Holloway','James','Knox','Lambert','Mendez','Newton','Patton','Ramos','Sparks','Thornton','Vega','Wade','Webb','Zamora'];
// The town: a fixed population of named residents (same names, faces and habits every visit, from the save's seed). Each visit
// puts some of them on the sidewalks and in the club. People you already know (friends, past buyers) show up more often.
const RES_N=320;
// Residents Tyler makes himself go here (they take the first spots of the 320). Fields: n name, fem 1/0, and optionally
// weed (true/false), type ('strong','cheap','reg','desp','bulk'), snitch (true/false). Anything left out is rolled like everyone else.
CY.CUSTOM=CY.CUSTOM||[];
CY.STREET_N=35;   // people walking the street at a time (Tyler: 35)
CY.res=function(){const sd=(S.seed||1);if(CY._res&&CY._resS===sd)return CY._res;const g=rng((sd*2654435761+97)>>>0),L=[],seen={};
 CY.CUSTOM.forEach(c=>{if(c&&c.n&&!seen[c.n]&&L.length<RES_N){seen[c.n]=1;L.push({id:L.length,n:c.n,fem:!!c.fem,cu:c})}});
 for(let k=0;L.length<RES_N&&k<5000;k++){const fem=g()<.5,n=(fem?FN_F:FN_M)[g()*40|0]+' '+LN[g()*LN.length|0];if(seen[n])continue;seen[n]=1;L.push({id:L.length,n,fem})}
 CY._resS=sd;return CY._res=L};
CY.resBy=n=>CY.res().find(r=>r.n==n)||null;
CY.pickRes=function(k,skip){const R_=CY.res(),out=[],used={};(skip||[]).forEach(n=>used[n]=1);Object.keys((typeof S!='undefined'&&S&&S.cyDead)||{}).forEach(n=>used[n]=1);   // every resident has the same chance (Tyler); a resident you killed never comes back
 for(let t=0;out.length<k&&t<k*60;t++){const c=R_[Math.random()*R_.length|0];if(!used[c.n]){used[c.n]=1;out.push(c)}}return out};
// people come and go: each stays 7-25 minutes, then walks off at the nearer end and somebody else walks in
CY.STAY=[420,1500];
CY.swapPed=function(q){const L=LR,P=CY.peds;if(!L||!P)return;const i=P.indexOf(q);if(i<0)return;try{if(q.m&&q.m.parent)q.m.parent.remove(q.m)}catch(e){}
 P.splice(i,1);['O','all'].forEach(k=>{const a=L[k];if(a){const j=a.indexOf(q);if(j>=0)a.splice(j,1)}});if(L.cur===q)L.cur=null;if(L.near===q)L.near=null;
 const r=CY.pickRes(1,P.map(x=>x.n))[0];if(!r)return;CY._rids=[r];const n=mkPed(q.ri);CY._rids=null;const end=q.z>-87?19.5:-193.5;n.z=end;n.dir=end>0?-1:1;n.x=n.side*n.lane;n.m.position.set(n.x,0,n.z);
 n.stay=rnd(CY.STAY[0],CY.STAY[1]);n.age=0;P.push(n);L.O.push(n);L.all.push(n);CY.swaps=(CY.swaps||0)+1;return n};
const SKS=[0,1,2,3,4,5,6];
function mkPed(i){const rs=(CY._rids&&CY._rids.length)?CY._rids.shift():null,R0=Math.random;if(rs)Math.random=rng(((S.seed||1)*7919+rs.id*104729+13)>>>0);try{return mkPed0(i,rs)}finally{Math.random=R0}}
// people on the street are your size (Tyler 2026-12-13: "everyone is a midget in the city, they should be my size"): you are drawn at 1.2 here
CY.PSC=1.2;
function mkPed0(i,rs){const fem=rs?rs.fem:i%2==0,side=i%4<2?-1:1;const ap={sk:pick(SKS),hr:fem?pick([4,4,2,5]):pick([0,1,1,2,3,5]),hcl:pick(['#1b1b1b','#3b2412','#5a3825','#c9a227','#7a4a2a']),fh:fem?0:pick([0,0,1,2]),ht:pick([0,1,1,2]),bd:pick([0,1,1,2]),fem:fem?1:0};
 const j={c1:pick(['#e53935','#1e88e5','#43a047','#fdd835','#8e24aa','#f4511e','#00acc1','#3949ab','#6d4c41','#eceff1','#212121']),c2:'#ffffff',d:0,pc:pick(['#263238','#3e2723','#1a237e','#455a64','#5d4037','#212121'])};
 if(rs&&rs.cu){if(rs.cu.c1)j.c1=rs.cu.c1;if(rs.cu.c2)j.c2=rs.cu.c2;if(rs.cu.d!=null)j.d=rs.cu.d;if(rs.cu.pc)j.pc=rs.cu.pc;if(rs.cu.ap)Object.assign(ap,rs.cu.ap)}   // a celebrity's own look (Tyler: "Why sharquille a white guy? Make a model for him")
 const HAT=rs&&rs.cu&&rs.cu.hat;
 let m;try{m=mk3(j,CY.PSC*(fem?.95:1)*((rs&&rs.cu&&rs.cu.sc)||1),0,(rs&&rs.cu&&rs.cu.lb)||{nm:'',num:''},ap,1)}catch(e){m=mk3(j,CY.PSC,0,{nm:'',num:''},null,1)}PL.add(m);
 try{if(rs&&rs.cu&&rs.cu.extra)rs.cu.extra(m)}catch(e){}
 if(HAT){try{const M=new T3.MeshLambertMaterial({color:HAT}),b=new T3.Mesh(new T3.CylinderGeometry(.42,.42,.04,14),M),c=new T3.Mesh(new T3.CylinderGeometry(.2,.24,.2,12),M);b.position.y=2.08;c.position.y=2.2;m.add(b);m.add(c)}catch(e){}}
 const n=rs?rs.n:(fem?pick(FN_F):pick(FN_M))+' '+pick(LN);if(rs)Math.random=CY._R0||Math.random;const z=rnd(-190,18);const lane=Math.random()<.5?9.6:11.3;
 return {k:'cyped',n,rid:rs?rs.id:null,lab:'💬 Talk to '+n.split(' ')[0],fem,ap,side,lane,x:side*lane,z,dir:Math.random()<.5?1:-1,v:rnd(2,2.9),m,act:'sit',lv:0,wait:0,dodge:0,ri:i}}
function pedTick(L,dt,t){const P=CY.peds;if(!P)return;const p=L.p,car=L.drive;
 P.forEach(q=>{if(q.club){clubPedTick(q,dt,t,p);return}
  if(q.talking&&L.near===q){const dx=p.x-q.x,dz=p.z-q.z;q.m.rotation.y=Math.atan2(-dx,-dz);anim(q,0,t);return}
  q.age=(q.age||0)+dt;if(!q.leave&&q.stay&&q.age>q.stay&&!q.talking){q.leave=1;q.wait=0;q.win=0;q.dir=q.z>-87?1:-1}
  let mv=0;if(q.wait>0&&!q.leave){q.wait-=dt;if(q.wait<=0&&q.win)q.win=0}
  else{let blocked=false;const nz=q.z+q.dir*q.v*dt;
   // people in front: step to the other walking line; you in front: wait a beat
   P.forEach(o=>{if(o===q||o.club||o.side!==q.side)return;if(Math.abs(o.z-nz)<1.5&&Math.abs(o.x-q.x)<1.1&&(o.z-q.z)*q.dir>0)q.dodge=1.2});
   if(Math.hypot(p.x-q.x,p.z-nz)<1.6&&(p.z-q.z)*q.dir>0){if(Math.abs(p.x-q.x)<1)q.dodge=1.2;else blocked=true}
   if(car&&Math.hypot(car.p.x-q.x,car.p.z-nz)<4)blocked=true;
   const cols=(LR.hv2.lv[0]||{cols:[]}).cols,solid=(x,z)=>cols.some(c=>x>c[0]-.45&&x<c[1]+.45&&z>c[2]-.45&&z<c[3]+.45);
   if(!blocked&&solid(q.x,nz)){const ox=q.side*(q.lane>10.4?9.6:11.3);if(!solid(ox,nz)&&!solid(ox,q.z)){q.lane=Math.abs(ox);}else q.dir*=-1;blocked=true}
   if(!blocked){q.z=nz;mv=1}
   if(q.z<-194||q.z>20){if(q.leave){CY.swapPed(q);return}q.dir*=-1;q.z=Math.max(-194,Math.min(20,q.z))}
   if(!q.leave&&Math.random()<dt*.04&&!q.win){q.wait=rnd(2.5,5);q.win=1}}
  if(q.dodge>0)q.dodge-=dt;const tx=q.side*(q.dodge>0?(q.lane>10.4?9.6:11.3):q.lane);q.x+=(tx-q.x)*Math.min(1,dt*3);
  q.m.position.set(q.x,0,q.z);let ry=q.win?(q.side<0?Math.PI/2:-Math.PI/2):(q.dir>0?Math.PI:0);if(q.win)ry=q.side<0?-Math.PI/2:Math.PI/2;
  let d=ry-q.m.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));q.m.rotation.y+=d*Math.min(1,dt*6);anim(q,mv,t)})}
function anim(q,mv,t){const s=Math.sin(t*9+q.ri);try{q.m.L[0].rotation.x=mv?s*.7:0;q.m.L[1].rotation.x=mv?-s*.7:0;q.m.A[0].rotation.x=mv?-s*.5:Math.sin(t*1.5+q.ri)*.05;q.m.A[1].rotation.x=mv?s*.5:0}catch(e){}}
CY.pedTick=pedTick;
// talking to someone on the street
const fansN=()=>{try{return fans(S.pop||40)}catch(e){try{return fans()}catch(e2){return 0}}};
CY.knows=function(q){const f=fansN();const ch=Math.min(.92,Math.max(0,Math.log10(Math.max(1,f))-3)*.22);return (Math.abs(hsh(q.n+S.name))%1000)/1000<ch};
CY.ped=function(q){const L=LR;q.talking=1;const known=CY.knows(q),first=q.n.split(' ')[0],fr=(S.cyFr=S.cyFr||{})[q.n];
 const k=wkKey()+'|'+q.n;if(!S.cyMet||S.cyMet.k!==wkKey())S.cyMet={k:wkKey(),l:[]};if(!S.cyMet.l.includes(q.n)){S.cyMet.l.push(q.n);if(S.cyMet.l.length<40){const f=S.cyFr[q.n]||(S.cyFr[q.n]={n:q.n,lv:0});f.lv++}}
 const lv=(S.cyFr[q.n]||{lv:0}).lv;
 const hi=known?pick([`Yo! You're ${S.name}! No way.`,`Hold on… ${S.name}? My little brother has your jersey!`,`${S.name}! Big game coming up, right?`]):lv>=3?pick([`${S.name}! What's good, friend?`,`Hey, it's you again! Good to see you.`]):pick(['Hey. Nice day out, huh?','Oh, hi there.','What\'s up?','Can I help you with something?']);
 const btn=[['🗺️ Ask for directions',`CY.dirs()`]];
 if(known&&S.cySel!==wkKey()+q.n)btn.push(['📸 Take a picture together',`CY.selfie('${q.n.replace(/'/g,'')}')`]);
 btn.push(['📱 Get their number',`CY.num()`]);
 const ok18=(S.stage=='col'||S.stage=='pro')&&(S.age||19)>=18&&!S.gf;
 if(q.fem&&ok18&&!(S.ap&&S.ap.fem))btn.push(['❤️ Ask her out',`CY.askOut()`]);
 btn.push(['💰 Sell something',`ovHide();CY.sellMenu()`]);
 btn.push(['👋 See you',`ovHide();CY.untalk()`]);
 talk('mate',q.n+(lv>=3?' · friend':''),hi,'happy',btn)};
CY.untalk=()=>{(CY.peds||[]).forEach(q=>q.talking=0)};
CY.selfie=function(n){S.cySel=wkKey()+n;S.pop=Math.min(100,(S.pop||40)+1);save();try{lrStat()}catch(e){}talk('mate',n,'📸 *click* This is going on my story. Thank you!!','happy',[['👋 Anytime','ovHide();CY.untalk()']],'Fans +')};
CY.num=function(){const q=LR&&LR.cur;if(!q)return ovHide();const P=phEns(),id='p:'+q.n;if(P.c.some(x=>x.id==id))return talk('mate',q.n,'You already have my number!','smug',[['😂','ovHide();CY.untalk()']]);
 const pers=MATEP[Math.abs(hsh(q.n))%MATEP.length];P.c.push({id,n:q.n,role:'Met downtown',pers,team:'',th:[]});const f=(S.cyFr=S.cyFr||{})[q.n]||(S.cyFr[q.n]={n:q.n,lv:0});f.lv=Math.max(f.lv,2);save();
 talk('mate',q.n,'Sure, here. Text me sometime.','happy',[['📱 Saved','ovHide();CY.untalk()']],'📱 '+q.n+' added to your phone.')};
CY.askOut=function(){const q=LR&&LR.cur;if(!q)return ovHide();if(q.tried)return talk('gf',q.n.split(' ')[0],'You already asked me!','smug',[['Fair','ovHide();CY.untalk()']]);q.tried=1;
 const f={n:q.n,age:20+Math.abs(hsh(q.n))%9,why:pick(['conf','humble','fame','work','funny']),team:'Downtown',hc:q.ap.hcl,skc:'#'+((SK[q.ap.sk]||0xd9a066)>>>0).toString(16).padStart(6,'0')};
 let lkq=70;try{lkq=gfLk(f)}catch(e){}const lk=looksEns(),fl=fansN();
 const ch=Math.min(.92,Math.max(.1,(25+(lk-60)*.35-Math.max(0,lkq-lk)*.45+Math.min(25,Math.log10(Math.max(10,fl))*4)+relFit(f.why))/100));
 if(Math.random()<ch){S.gf={cls:0,n:f.n,age:f.age,why:f.why,team:f.team,hc:f.hc,skc:f.skc,aff:relFit(f.why)>=15?50+ri(0,10):30+ri(0,10),af2:1,wks:0,status:'dating',f0:fl};S.pop=Math.min(100,(S.pop||40)+1);save();try{lrStat()}catch(e){}
  talk('gf',f.n.split(' ')[0],'Yes! Text me. I like '+WHYT[f.why]+', so don\'t change.','happy',[['Can\'t wait','ovHide();CY.untalk()']],'You are now dating '+f.n+'.')}
 else talk('gf',f.n.split(' ')[0],pick(['I\'m flattered, but not right now.','I don\'t really date football players. Sorry!','Maybe if we get to know each other first.']),'smug',[['No worries','ovHide();CY.untalk()']])};
// directions
const PLACES=()=>CY.SHOPS.map(s=>({n:s.n,x:CY.door(s).x,z:CY.door(s).z,side:s.side})).concat([{n:'Team Facilities (stadium)',x:CY.st.x,z:CY.st.z,side:-1},{n:'Practice field',x:-15,z:-161,side:-1},{n:'Training facility',x:CY.tr.door.x,z:CY.tr.door.z,side:-1},{n:'Bus stop home',x:-9,z:26,side:-1}]);
CY.dirs=function(){const L=PLACES();talk('mate','Directions','Where are you trying to go?','happy',L.map((p,i)=>[p.n,`CY.dirTo(${i})`]).concat([['Never mind','ovHide();CY.untalk()']]))};
CY.dirTo=function(i){const P=PLACES()[i],p=LR.p,dz=P.z-p.z,steps=Math.round(Math.abs(dz)/2.2);const fwd=dz<0?'down the street (away from the bus stop)':'back up the street (toward the bus stop)';
 CY.goal={x:P.x,z:P.z,n:P.n};talk('mate','Directions',Math.abs(dz)<6?`${P.n}? You're right there, on the ${P.side<0?'left':'right'} side going downtown.`:`${P.n} is ${fwd}, about ${steps} steps, on the ${P.side<0?'left':'right'} side going downtown. I put it on your map.`,'happy',[['Thanks!','ovHide();CY.untalk()']])};
// ---------------- the nightclub ----------------
function clubPeds(){const c=CY.pl.club,P=[];for(let i=0;i<9;i++){const q=mkPed(100+i);q.club=1;q.x=c.floor.x-4+(i%3)*3.2+rnd(-.5,.5);q.z=c.floor.z-3+(i/3|0)*3+rnd(-.5,.5);q.hx=q.x;q.hz=q.z;q.m.position.set(q.x,.12,q.z);q.dance=1;P.push(q)}
 for(let i=0;i<3;i++){const q=mkPed(120+i);q.club=1;q.x=c.bar.x-2+i*2.2;q.z=c.bar.z+.6;q.hx=q.x;q.hz=q.z;q.m.rotation.y=Math.PI;q.m.position.set(q.x,0,q.z);P.push(q)}return P}
function clubPedTick(q,dt,t,p){if(q.talking&&LR.near===q){const dx=p.x-q.x,dz=p.z-q.z;q.m.rotation.y=Math.atan2(-dx,-dz);anim(q,0,t);return}
 if(q.dance){const s=Math.sin(t*6+q.ri);q.m.position.y=.12+Math.abs(s)*.12;q.m.rotation.y=Math.sin(t*1.2+q.ri)*1.2;try{q.m.A[0].rotation.x=2.6+s*.5;q.m.A[1].rotation.x=2.6-s*.5;q.m.L[0].rotation.x=s*.3;q.m.L[1].rotation.x=-s*.3}catch(e){}}else anim(q,0,t)}
CY.clubDoor=function(o){const st=S.stage||'hs';if(st=='hs')return talk('mate','Bouncer','Nice try. Eighteen and up, my man. Come back after graduation.','smug',[['😤 Fine','ovHide()']]);
 const f=fansN();talk('mate','Bouncer',f>500000?`${S.name}?! VIP, go right in. Booth's on the left.`:'ID… you\'re good. Go on in.','happy',[['🎶 Head in',`ovHide();CY.clubIn()`],['Not tonight','ovHide()']])};
CY.clubIn=function(){const L=LR,c=CY.pl.club;CY.clubOpen=1;L.p.x=c.ent.x+2;L.p.z=c.ent.z;L.p.ry=-Math.PI/2;L.yaw=-Math.PI/2;L.tg=null;CY.cp=null;try{CY.music(1)}catch(e){}};
CY.club=function(o){const w=o.w,k=wkKey(),age=S.age||19;
 if(w=='dance'){CY.dancing=3.2;const d=new Date().toDateString();if(S.cyDn!==k){S.cyDn=k;hapAdd(2);save()}const f=fansN();return crToast(f>200000?'💃 The whole floor makes a circle around you.':'💃 You hit the floor. Not bad!')}
 if(w=='bar'){const L=age>=21?[['🍹 Cocktail',18],['🍺 Beer',9],['🥂 Champagne round for the bar',900],['🥤 Soda',4]]:[['🥤 Soda',4],['🧃 Mocktail',8]];
  return talk('mate','Bartender',age>=21?'What can I get you?':'Under 21, so it\'s soft drinks for you.','happy',L.map(x=>[x[0]+' · $'+x[1],`ovHide();CY.drink('${x[0]}',${x[1]})`]).concat([['Nothing','ovHide()']]))}
 if(w=='dj')return talk('mate','DJ Spinz','Request something? I got you.','happy',[['🔥 Hype it up','ovHide();CY.music(2)'],['😎 Something smooth','ovHide();CY.music(3)'],['🏈 Play my walkout song','ovHide();CY.music(4);crToast(\'🔊 The DJ shouts you out. The club goes nuts.\')'],['Keep it going','ovHide()']]);
 if(w=='booth'){return talk('mate','VIP Host','Bottle service and the booth for the night: $2,500.','happy',[['💎 Book it','ovHide();CY.vip()'],['Maybe later','ovHide()']])}};
CY.drink=function(n,p){if((S.cash||0)<p)return crToast('Not enough cash.');S.cash-=p;if(p>=500&&S.cyRound!==wkKey()){S.cyRound=wkKey();S.pop=Math.min(100,(S.pop||40)+1)}save();try{lrStat()}catch(e){}crToast(n+(p>=500?' — the whole bar toasts you.':' — cheers.'))};
CY.vip=function(){if((S.cash||0)<2500)return crToast('Not enough cash.');S.cash-=2500;if(S.cyVip!==wkKey()){S.cyVip=wkKey();hapAdd(2);S.pop=Math.min(100,(S.pop||40)+1)}save();try{lrStat()}catch(e){}crToast('💎 Booth is yours tonight. People keep coming by to say hi.')};
// a little club beat (WebAudio, only while you're inside the club)
CY.music=function(style){try{const A=CY.ac||(CY.ac=new (window.AudioContext||window.webkitAudioContext)());if(A.state=='suspended')A.resume();CY.mstyle=style||CY.mstyle||1;if(CY.mg)return;const G=A.createGain();G.gain.value=0;G.connect(A.destination);CY.mg=G;
 let nt=A.currentTime+.1,step=0;CY.mtimer=setInterval(()=>{if(!LR||!LR.city){CY.musicStop();return}const bpm=CY.mstyle==3?96:CY.mstyle==2?132:122,b=60/bpm/2;
  while(nt<A.currentTime+.3){const st=step%8,v=CY.mstyle;
   if(st%2==0){const o=A.createOscillator(),g=A.createGain();o.frequency.setValueAtTime(140,nt);o.frequency.exponentialRampToValueAtTime(45,nt+.12);g.gain.setValueAtTime(.9,nt);g.gain.exponentialRampToValueAtTime(.001,nt+.18);o.connect(g);g.connect(G);o.start(nt);o.stop(nt+.2)}
   if(st%2==1){const o=A.createOscillator(),g=A.createGain();o.type='square';o.frequency.value=6000;g.gain.setValueAtTime(.05,nt);g.gain.exponentialRampToValueAtTime(.001,nt+.04);o.connect(g);g.connect(G);o.start(nt);o.stop(nt+.05)}
   {const o=A.createOscillator(),g=A.createGain();o.type=v==3?'sine':'sawtooth';const notes=v==4?[55,55,65,73,55,82,73,65]:v==3?[49,49,58,65,49,49,44,52]:[55,55,55,65,49,49,58,65];o.frequency.value=notes[st];g.gain.setValueAtTime(.12,nt);g.gain.exponentialRampToValueAtTime(.001,nt+b*.9);o.connect(g);g.connect(G);o.start(nt);o.stop(nt+b)}
   nt+=b;step++}},120)}catch(e){}};
CY.musicStop=function(){try{clearInterval(CY.mtimer);CY.mtimer=null;if(CY.mg){CY.mg.disconnect();CY.mg=null}}catch(e){}};
// ---------------- your car ----------------
const ZONES=[[13,40,-118,-98],[13,36,-144,-134],[13,40,-178,-146],[5,14,-118,-98],[5,14,-144,-134],[5,17,-178,-146]];   // the lot, the repair forecourt, the gas apron + their driveways
const onRoad=(x,z)=>Math.abs(x-CY.cx(z))<CY.RW-1.3;
const inZone=(x,z)=>ZONES.some(r=>x>r[0]&&x<r[1]&&z>r[2]&&z<r[3]);
CY.canDrive=(x,z)=>onRoad(x,z)||inZone(x,z);
CY.parkMine=function(){const L=LR;if(!L||!L.city)return;if(CY.mine){PL.remove(CY.mine.g);L.O=L.O.filter(o=>o!==CY.mine.o);L.all=L.all.filter(o=>o!==CY.mine.o);CY.mine=null}
 const c=CY.myCar();if(!c||!S.carAt||S.carAt=='home')return;const g=CY.carModel(c);g.position.set(S.carAt.x,0,S.carAt.z);g.rotation.y=S.carAt.h||0;PL.add(g);
 const o={k:'cymycar',x:S.carAt.x,z:S.carAt.z,lv:0,lab:'🚗 Drive your '+CY.car(c.m)[1]};L.O.push(o);L.all.push(o);CY.mine={g,o,c};CY.carObj=o};
CY.carRefresh=function(c){if(CY.mine&&CY.mine.c===c){const g=CY.mine.g,p=g.position.clone(),r=g.rotation.y;PL.remove(g);const n=CY.carModel(c);n.position.copy(p);n.rotation.y=r;PL.add(n);CY.mine.g=n}};
CY.drive=function(){const L=LR,c=CY.myCar();if(!L||!c||!CY.mine)return;if(c.cond<=5)return talk('mate','Your '+CY.car(c.m)[1],'It won\'t start. It needs the repair shop.','sad',[['OK','ovHide()']]);
 L.drive={p:{x:CY.mine.g.position.x,z:CY.mine.g.position.z},h:CY.mine.g.rotation.y,v:0,c,g:CY.mine.g};L.O=L.O.filter(o=>o!==CY.mine.o);L.pm.visible=false;L.yaw=L.drive.h+Math.PI;CY.cp=null;CY.hud()};
CY.getOut=function(){const L=LR,d=L&&L.drive;if(!d)return;if(Math.abs(d.v)>1.2)return crToast('Slow down first.');if(onRoad(d.p.x,d.p.z)&&!inZone(d.p.x,d.p.z))return crToast('🅿️ Pull into a lot to park: the dealership lot, the repair shop or the gas station.');
 S.carAt={x:d.p.x,z:d.p.z,h:d.h};const sx=Math.cos(d.h),sz=-Math.sin(d.h);L.p.x=d.p.x-sx*2.6;L.p.z=d.p.z-sz*2.6;L.pm.visible=true;L.drive=null;CY.mine.o.x=S.carAt.x;CY.mine.o.z=S.carAt.z;L.O.push(CY.mine.o);save();CY.hud()};
CY.driveHome=function(){S.carAt='home';save();cyHome()};
function driveTick(L,dt,jy,kx,ky){const d=L.drive,c=d.c,M=CY.car(c.m);let thr=0,st=0;if(jy){thr=-(jy.z||0);st=jy.x||0}if(kx||ky){thr=ky||0;st=kx||0}
 if(c.fuel<=0)thr=Math.min(0,thr),CY.oog||(CY.oog=1,crToast('⛽ Out of gas. The gas station is at the far end on the right.'));
 const vmax=M[5]*(c.cond<30?.6:1),acc=thr>0?7:thr<0?(d.v>0?14:4):0;d.v+=thr*acc*dt;if(!thr)d.v*=Math.pow(.35,dt);d.v=Math.max(-5,Math.min(vmax,d.v));
 d.h-=st*dt*1.9*Math.max(-1,Math.min(1,d.v/6));
 const nx=d.p.x+Math.sin(d.h)*d.v*dt,nz=d.p.z+Math.cos(d.h)*d.v*dt,cols=(LR.hv2.lv[0]||{cols:[]}).cols;
 const hitW=cols.some(q=>nx>q[0]-1.3&&nx<q[1]+1.3&&nz>q[2]-1.3&&nz<q[3]+1.3);let hitC=null;(CY.traffic||[]).forEach(a=>{if(Math.hypot(a.x-nx,a.z-nz)<(a.len/2+2))hitC=a});
 const okA=CY.canDrive(nx,nz)&&nz<CY.Z_N+40&&nz>CY.Z_F+4;
 let pedNear=(CY.peds||[]).some(q=>!q.club&&Math.hypot(q.x-nx,q.z-nz)<2.4)||false;
 if(hitW||hitC||!okA||pedNear){const sp=Math.abs(d.v);if((hitW||hitC)&&sp>4){c.cond=Math.max(0,c.cond-(sp-4)*.7);crToast(hitC?'💥 You hit a car.':'💥 Bang.');save()}d.v=-d.v*.15;if(hitC)hitC.v=0}
 else{const dist=Math.hypot(nx-d.p.x,nz-d.p.z);d.p.x=nx;d.p.z=nz;c.fuel=Math.max(0,c.fuel-dist*.033);c.odo=(c.odo||0)+dist;if(c.fuel>0)CY.oog=0}
 d.g.position.set(d.p.x,0,d.p.z);d.g.rotation.y=d.h;L.p.x=d.p.x;L.p.z=d.p.z;
 let dy=(d.h+Math.PI)-L.yaw;dy=Math.atan2(Math.sin(dy),Math.cos(dy));L.yaw+=dy*Math.min(1,dt*3)}
// ---------------- the HUD: clock, map, buttons ----------------
const DAYS=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
CY.hud=function(){const h=$$('cyhud');if(!h)return;if(!$$('cyclk')){h.innerHTML=`<style>@media(orientation:portrait){#lrs{font-size:12px!important;max-width:calc(100vw - 178px);box-sizing:border-box}}</style><div id=cyclk style="position:fixed;left:8px;top:calc(env(safe-area-inset-top,0px) + 86px);background:rgba(10,20,40,.82);color:#fff;border:2px solid #000;border-radius:10px;padding:3px 8px;font:800 12px system-ui,sans-serif;z-index:7;pointer-events:none;white-space:nowrap"></div>
<canvas id=cymap width=220 height=220 style="position:fixed;left:8px;top:calc(env(safe-area-inset-top,0px) + 116px);width:104px;height:104px;border:3px solid #000;border-radius:12px;background:#2b2f36;z-index:7;pointer-events:none"></canvas>
<div id=cyb style="position:fixed;right:10px;bottom:calc(env(safe-area-inset-bottom,0px) + 118px);display:flex;flex-direction:column;gap:8px;z-index:8;align-items:flex-end"></div>
<div id=cydash style="position:fixed;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom,0px) + 70px);background:rgba(10,20,40,.85);color:#fff;border:2px solid #000;border-radius:10px;padding:4px 10px;font:700 13px system-ui;z-index:7;display:none;white-space:nowrap"></div>`}
 const b=$$('cyb'),L=LR;if(!b||!L)return;const c=CY.myCar(),d=L.drive;let html='';
 html+=`<button id=cysp style="width:auto;padding:10px 14px;border-radius:14px;border:3px solid #000;background:${CY.sprint?'#ffd600':'#37474f'};color:${CY.sprint?'#000':'#fff'};font:800 15px system-ui" onclick="CY.sprint=!CY.sprint;CY.hud()">🏃 Sprint${CY.sprint?' ON':''}</button>`;
 if(d){html=`<button style="width:auto;padding:10px 14px;border-radius:14px;border:3px solid #000;background:#c62828;color:#fff;font:800 15px system-ui" onclick="CY.getOut()">🚪 Get out</button>`;if(d.p.z>16)html+=`<button style="width:auto;padding:10px 14px;border-radius:14px;border:3px solid #000;background:#2e7d32;color:#fff;font:800 15px system-ui" onclick="CY.driveHome()">🏠 Drive home</button>`}
 if(b.innerHTML!==html)b.innerHTML=html;const ds=$$('cydash');if(ds){ds.style.display=d?'block':'none';if(d){const t=`🚗 ${Math.round(Math.abs(d.v)*4.2)} mph · ⛽ ${Math.round(c.fuel)}% · 🔧 ${Math.round(c.cond)}%`;if(ds.textContent!==t)ds.textContent=t}}};
function clockTick(dt){CY.min=(CY.min||18*60)+dt*1.2;if(CY.min>=26*60)CY.min=17*60;const m=Math.floor(CY.min)%(24*60),hh=Math.floor(m/60),mm=m%60,ap=hh>=12?'PM':'AM',h12=((hh+11)%12)+1;
 const wk=(S.wk||0)+1,day=DAYS[((S.wk||0)*3+1)%7];const t=`${S.stage=='pro'?'Week':'Week'} ${wk} · ${day} ${h12}:${String(mm).padStart(2,'0')} ${ap}`;const e=$$('cyclk');if(e&&e.textContent!==t)e.textContent=t}
function mapTick(L){const cv_=$$('cymap');if(!cv_)return;const t=cv_.getContext('2d'),W_=220,s=.9,p=L.p;t.setTransform(1,0,0,1,0,0);t.fillStyle='#38423b';t.fillRect(0,0,W_,W_);
 t.save();t.translate(W_/2,W_/2+30);t.rotate(L.yaw||0);t.translate(-p.x*s,-p.z*s);
 t.fillStyle='#3a6b34';t.fillRect(-170*s,-260*s,340*s,330*s);
 t.fillStyle='#555a63';for(let z=CY.Z_N+40;z>CY.Z_F-40;z-=4){const x=CY.cx(z);t.fillRect((x-CY.RW)*s,z*s,CY.RW*2*s,4.6*s)}
 t.fillStyle='#d0cbc1';t.fillRect(-13*s,-200*s,7*s,234*s);t.fillRect(6*s,-200*s,7*s,234*s);
 t.fillStyle='#1e3f8f';t.fillRect(-150*s,-150*s,104*s,154*s);t.fillStyle='#43a047';t.fillRect(-88*s,-182*s,72*s,30*s);t.fillStyle='#546e7a';t.fillRect(-130*s,-184*s,40*s,34*s);
 CY.SHOPS.forEach(sh=>{t.fillStyle=sh.bg;const x0=sh.side<0?-30:13;t.fillRect(x0*s,sh.z1*s,17*s,(sh.z0-sh.z1)*s)});
 (CY.traffic||[]).forEach(a=>{t.fillStyle='#ffeb3b';t.fillRect((a.x-1)*s,(a.z-2)*s,2*s,4*s)});
 if(CY.mine&&!L.drive){t.fillStyle='#00e5ff';t.fillRect((CY.mine.g.position.x-1.4)*s,(CY.mine.g.position.z-1.4)*s,2.8*s,2.8*s)}
 if(CY.goal){t.fillStyle='#ff1744';t.beginPath();t.arc(CY.goal.x*s,CY.goal.z*s,6,0,7);t.fill()}
 t.restore();
 t.fillStyle='#fff';t.beginPath();t.moveTo(W_/2,W_/2+30-14);t.lineTo(W_/2-9,W_/2+30+9);t.lineTo(W_/2,W_/2+30+4);t.lineTo(W_/2+9,W_/2+30+9);t.closePath();t.fill();t.strokeStyle='#000';t.lineWidth=2;t.stroke();
 t.fillStyle='#fff';t.font='bold 22px system-ui';t.textAlign='center';const nx=Math.sin(-(L.yaw||0))*0,ang=-(L.yaw||0);t.save();t.translate(W_/2,W_/2+30);t.rotate(ang);t.fillText('N',0,-92);t.restore();
 if(CY.goal&&Math.hypot(CY.goal.x-p.x,CY.goal.z-p.z)<5)CY.goal=null}
// ---------------- the tick ----------------
CY.tick=function(L,dt){const t=performance.now()/1000;
 trafficTick(L,dt);pedTick(L,dt,t);clockTick(dt);
 if(!CY._mt||t-CY._mt>.12){CY._mt=t;mapTick(L);CY.hud()}
 // the club: lights in time, the music only while you are inside
 const cl=CY.pl&&CY.pl.club;if(cl){const inC=L.p.x>13&&L.p.x<36&&L.p.z<-54&&L.p.z>-76;const beat=Math.floor(t*2.2);
  if(inC||Math.hypot(L.p.x-24,L.p.z+65)<26){cl.tiles.forEach((m,i)=>{const h=((i*37+beat*53)%360)/360;m.material.color.setHSL(h,.9,(i+beat)%3==0?.55:.25)});cl.ball.rotation.y+=dt*1.5}
  if(inC&&!CY.mg)CY.music(CY.mstyle||1);if(CY.mg){CY.mg.gain.value=inC?.22:Math.max(0,.22-(Math.hypot(L.p.x-24,L.p.z+65)-11)*.02)}
  if(!inC&&CY.mg&&Math.hypot(L.p.x-24,L.p.z+65)>24)CY.musicStop()}
 if(CY.dancing>0){CY.dancing-=dt;const s=Math.sin(t*9);try{L.pm.A[0].rotation.x=2.5+s*.6;L.pm.A[1].rotation.x=2.5-s*.6;L.pm.position.y=Math.abs(s)*.15;L.pm.rotation.y+=dt*3}catch(e){}}
 // preview: the camera comes round to look at you
 if(CY.front&&!L.drive){const mv=L.joy||L.tg||kb.x||kb.y;if(mv){CY.front=0}else{const tyw=(L.p.ry||0)+Math.PI;let d=tyw-L.yaw;d=Math.atan2(Math.sin(d),Math.cos(d));L.yaw+=d*Math.min(1,dt*4)}}
 // 🏠 home stop label changes when you can drive there
};
// driving: feed the stick to the car instead of your legs
(()=>{const _t=lrTick;lrTick=function(dt){const L=LR;if(!L||!L.city||!L.drive)return _t.apply(this,arguments);const jy=L.joy,kx=kb.x,ky=kb.y,tg=L.tg;L.joy=null;kb.x=kb.y=0;L.tg=null;let r;try{driveTick(L,dt,jy,kx,ky);r=_t.apply(this,arguments)}finally{L.joy=jy;kb.x=kx;kb.y=ky}return r};window.lrTick=lrTick})();
// ---------------- entering / leaving ----------------
CY.onEnter=function(o){const L=LR;CY.traffic=mkTraffic();CY.peds=[];CY._R0=Math.random;CY._rids=CY.pickRes(CY.STREET_N+23);for(let i=0;i<CY.STREET_N;i++)CY.peds.push(mkPed(i));CY.peds=CY.peds.concat(clubPeds());try{if(CY.shopPeds)CY.peds=CY.peds.concat(CY.shopPeds(mkPed));if(CY.cashiers)CY.cash=CY.cashiers()}catch(e){console.warn('shop people',e)}CY._rids=null;
 CY.peds.forEach(q=>{L.O.push(q);L.all.push(q);if(!q.club){q.stay=rnd(CY.STAY[0],CY.STAY[1]);q.age=rnd(0,q.stay*.9)}});CY.goal=null;CY.sprint=0;CY.dancing=0;CY.front=0;CY.mine=null;CY.cp=null;CY.oog=0;
 // the dealership lot: one of each car to look at
 CY.lotCars=[];CY.CARS.forEach((M,i)=>{if(i>=8)return;const col=i%4,row=i/4|0,x=19+col*5.6,z=-102-row*9;const g=CY.carModel({m:M[0],c:null,rim:i>5?'chr':'std',tint:i>5?1:0});g.position.set(x,.18,z);g.rotation.y=Math.PI;PL.add(g);const a={k:'cycar',id:M[0],x,z:z+4.4,lv:0,lab:'🚗 '+M[1]+' · $'+M[2].toLocaleString()};L.O.push(a);L.all.push(a);CY.lotCars.push({id:M[0],x,z});HV.cur&&0;});
 // keep you off the lot cars
 const cols=(L.hv2.lv[0]||{cols:[]}).cols;CY.lotCars.forEach(c=>cols.push([c.x-1.6,c.x+1.6,c.z-3.4,c.z+3.4]));
 // high schoolers can't get into the club
 if((S.stage||'hs')=='hs')cols.push([12.6,14.2,-67,-63]);
 if(o&&o.drive&&CY.myCar()){S.carAt={x:CY.laneX(-1,30),z:30,h:Math.PI};CY.parkMine();CY.drive()}else CY.parkMine();
 CY.hud()};
CY.onExit=function(){CY.musicStop();if(LR&&LR.drive&&LR.drive.c){S.carAt='home'}CY.traffic=null;CY.peds=null;CY.mine=null;CY.lotCars=null;CY.goal=null;try{const e=$$('cysh');if(e)e.remove()}catch(e){}CY.prv=null;CY.tatPrev=null;CY.front=0};
// ---------------- from home: the front door asks where you're headed; 🏠 Home has a Go downtown button ----------------
CY.goTown=function(from){ovHide();const c=CY.myCar&&CY.myCar();const atHome=c&&(S.carAt=='home'||!S.carAt);
 const go=drive=>{try{if(LR&&(LR.home||LR.hv2))hmExit(1)}catch(e){}cityWalk({from,drive})};
 if(atHome)return talk('mate','Heading to the street','Walk or take the '+CY.car(c.m)[1]+'?','happy',[['🚶 Walk',`ovHide();CY._go(0)`],['🚗 Drive',`ovHide();CY._go(1)`],['Stay','ovHide()']]),CY._go=go;
 go(0)};
(()=>{const _a=hmAct;hmAct=function(o){if(o&&o.k=='hdoor'&&!(window.VISIT&&VISIT.real))return talk('mate','Front door','Where to?','happy',[['🏙️ Enter the street','ovHide();CY.goTown(\'home\')'],['🚪 Leave (menu)','ovHide();hmExit()'],['Stay home','ovHide()']]);return _a.apply(this,arguments)};window.hmAct=hmAct})();
(()=>{const _h=homeV;homeV=function(){const r=_h.apply(this,arguments);try{const b=ui.querySelector('button[onclick="homeWalk()"]');if(b&&!ui.querySelector('[data-cy]'))b.insertAdjacentHTML('afterend','<button data-cy=1 onclick="CY.goTown(\'menu\')">🏙️ Enter the street</button>')}catch(e){}return r};window.homeV=homeV})();
})();
