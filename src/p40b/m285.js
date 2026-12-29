// ===== 🏠 HOUSES v2 — walking in (replaces the one-room box; everything you could do at home still works exactly the same) =====
// Every action from the old home stays, with the same rules: bed (nap / woo-hoo), TV, kitchen, trophies, family, girlfriend, guests,
// dog, gaming setup (if bought), gym (if bought; training points), pool (if bought, size 4+), trophy room (if bought, size 5+),
// the weed table + gear and the package (crime update). Rooms a property comes with (a gym room, a theater, a court) are built in;
// using them still needs the matching item from 🏠 Home, so happiness / training points / prices are unchanged.
(()=>{
window.HVP=window.HVP||{};
// people at home are the size the houses are built for (Tyler 2026-12-05: "Everything has to fit your character"): 2.75 tall, so a door is
// a bit taller than you, the bed a bit longer than you, counters at your waist, seats at your knees
window.HVS=.9;
window.hvOk=function(){try{if(window.HVOFF)return false;const id=hzEns()[0];return typeof HVP[id]==='function'}catch(e){return false}};
const BUY=(what)=>'Buy the '+what+' in 🏠 Home to use it.';
function mkCtx(id,H,own){const has=i=>own.includes(i),sz=H[5];
 const tvL=has('tv3')?3:has('tv2')?2:has('tv1')||id!='garage'?1:0;
 const act=(n,k,name,x,z,ex)=>HV.act(n,k,name,x,z,ex);
 const C={id,H,sz,own,has,tvL,act,
  info(n,x,z,name,say,lab){return act(n,'hvinfo',name,x,z,{say,lab})},
  bed(n,x,z,r,o={}){const P=HF.bed(n,x,z,r,o);const [ax,az]=P.at((o.king?1.5:o.single?.8:1.2)+(o.noStands?.9:1.6),0);if(!o.noAct&&!HV.K.O.some(q=>q.k=='hbed'))act(n,'hbed','Bed',ax,az);return P},
  mattress(n,x,z,r){const P=HF.mattress(n,x,z,r);const [ax,az]=P.at(0,2.4);act(n,'hbed','Mattress',ax,az);return P},
  tv(n,x,z,r,o={}){if(!tvL&&id!='garage')return null;const P=(id=='garage'&&!tvL)?HF.oldTv(n,x+[0,.25,0,-.25][r],z+[.25,0,-.25,0][r],r):HF.tv(n,x,z,r,{size:tvL||1,...o});const [ax,az]=P.at(0,o.d||2.6);if(!HV.K.O.some(q=>q.k=='htv'&&q.lv===n&&Math.hypot(q.x-ax,q.z-az)<4))act(n,'htv','TV',ax,az);return P},
  kitchen(n,x,z,r,o={}){const chef=has('ch')&&sz>=3;const P=HF.kitchen(n,x,z,r,{...o,c:chef?(o.c||0x263238):o.c,top:chef?0xeeeeee:o.top});if(chef){P.b(1.4,.1,.8,0x212121,(o.len||5)*.2,1.42,0).b(1.6,.8,.6,0xb0b7bf,(o.len||5)*.2,2.95,-.1)}
   const [ax,az]=P.at(0,1.8);if(!HV.K.O.some(q=>q.k=='hfr'))act(n,'hfr',chef?'Chef kitchen':'Kitchen',ax,az);return P},
  gaming(n,x,z,r,o={}){const g=has('gm1')||has('gm2');if(g){const P=HF.gaming(n,x,z,r,{pro:has('gm2')});const [ax,az]=P.at(0,2.4);act(n,'hgame','Gaming setup',ax,az);return P}
   if(o.room){const P=HF.desk(n,x,z,r,{w:2.6});const [ax,az]=P.at(0,2.2);C.info(n,ax,az,'Gaming corner',BUY('Gaming setup'),'🎮 Gaming corner');return P}return null},
  gym(n,x,z,r,o={}){const g=has('gy1')||has('gy2');if(!g&&!o.room)return null;const P=HF.gym(n,x,z,r,{pro:has('gy2'),compact:o.compact});const [ax,az]=P.at(0,o.compact?2.3:2.7);
   if(g)act(n,'hgym','Home gym',ax,az);else C.info(n,ax,az,'Gym room','The equipment came with the place. '+BUY('Home gym (training points)'),'🏋️ Gym room');return P},
  pool(n,x,z,w,d,o={}){const mine=has('pool')&&sz>=4;if(!mine&&!o.built)return null;const P=HF.pool(x,z,w,d,{...o,n:n||undefined});const [ax,az]=P.at(0,d/2+1.3);
   if(mine)act(n,'hpool','Pool',ax,az);else C.info(n,ax,az,'Pool','The pool is here. '+BUY('Pool & hot tub'),'🏊 Pool');if(mine&&o.tub!==false){const [tx,tz]=P.at(w/2+2.6,-d/2+1.8);HF.hottub(tx,tz,{n:n||undefined})}return P},
  theater(n,x,z,r,o={}){const P=HF.theater(n,x,z,r,o);const [ax,az]=P.at(0,(o.d||9)/2-1);if(has('th'))act(n,'htv','Home theater',ax,az,{lab:'🎬 Watch in the theater'});else C.info(n,ax,az,'Theater','Rows of red seats and a big screen. '+BUY('Home theater'),'🎬 Theater');return P},
  court(n,x,z,r,o={}){const P=HF.court(n,x,z,r,o);const [ax,az]=P.at(0,0);if(has('bb'))C.info(n,ax,az,'Basketball court','You hit seven threes in a row. Nobody saw it.','🏀 Shoot around');else C.info(n,ax,az,'Basketball court',BUY('Indoor basketball court'),'🏀 Basketball court');return P},
  trophies(n,x,z,a,b){const r=b!=null?a:0,w=b!=null?b:a;HF.trophies(n,x,z,r,w);if(!HV.K.O.some(q=>q.k=='htr'||q.k=='htrs'))act(n,'htrs','Trophies',x+[0,1.8,0,-1.8][r],z+[1.8,0,-1.8,0][r])},
  trophyRoom(n,x,z,w){if(!(has('tr')&&sz>=5))return false;HF.trophies(n,x,z,0,w);HV.pen(n,x,z,0).b(w+.4,.3,.6,0x1b1b1b,0,.15,0).b(w+.4,.05,4,0x7f0000,0,.08,2.2);HV.K.O=HV.K.O.filter(q=>q.k!='htrs');act(n,'htr','Trophy room',x,z+1.8);return true},
  heli(x,z,n){HF.helipad(x,z,n);if(has('heli'))HF.heli(x,z-.5,n,0)},
  dogPark(x0,z0,x1,z1){if(!has('dog'))return;HV.site((x0+x1)/2,(z0+z1)/2,0).b(Math.abs(x1-x0),.03,Math.abs(z1-z0),0x7cb342,0,.06,0).b(1.4,1.2,1.4,0xa1887f,(x1-x0)/2-1.2,.6,(z1-z0)/2-1.2).b(.7,.7,.05,0x3e2723,(x1-x0)/2-1.2,.4,(z1-z0)/2-.48);HF.fence(x0,z0,x1,z0,{h:1});HF.fence(x0,z1,x1,z1,{h:1,gap:[Math.abs(x1-x0)/2,2]});HF.fence(x0,z0,x0,z1,{h:1});HF.fence(x1,z0,x1,z1,{h:1})}};
 return C}
window.hvWalk=function(){ovHide();const id=hzEns()[0],H=hzOf(id),own=S.hzi||[],k=wkKey();
 ui.style.display='none';cv.style.display=hud.style.display='none';['#lb','#camb','#pb','#spk'].forEach(s=>{const e=$(s);if(e)e.style.display='none'});scene('field');M='walk';clr(PL);CHR.visible=false;FLD.visible=EZ.visible=false;scn.fog=null;scn.background=new T3.Color(0x9fd3ff);
 const K=HV.begin(id,{}),C=mkCtx(id,H,own);let R_;
 try{R_=HVP[id](C)||{}}catch(e){console.warn('house plan',id,e);R_=R_||{}}
 HV.finish();
 if(R_.sky!=null)scn.background=new T3.Color(R_.sky);if(R_.fog)scn.fog=new T3.Fog(R_.sky||0x9fd3ff,R_.fog[0],R_.fog[1]);
 const sp=R_.spawn||{x:0,z:0,ry:0},liv=R_.liv||[sp.x,sp.z-4];
 const plv=R_.plv||0,ppl=HF.people({liv,fam:R_.fam,dog:R_.dog,guest:R_.guest,sib:R_.sib},{atParents:id=='parents'||id=='garage',lv:plv});
 const O=K.O.concat(ppl);if(!O.some(o=>o.k=='hbed'))O.push({k:'hbed',n:'Bed',x:sp.x,z:sp.z,lv:R_.lv0||0});
 const lv_=R_.leave||[sp.x,sp.z+3];O.push({k:'hdoor',n:'Front door',x:lv_[0],z:lv_[1],lv:R_.leaveLv!=null?R_.leaveLv:(R_.lv0||0),lab:R_.leaveLab||'🚪 Leave'});
 const pm=mk3({...DJ(),c1:'#2b2b2b',c2:'#ffffff'},HVS,0,{nm:'',num:''},AP(),1);PL.add(pm);
 LR={p:{x:sp.x,z:sp.z,ry:sp.ry||0},pm,O,all:[...O],walls:[],bd:R_.bd||[-60,60,-90,40],field:1,home:1,hk:k,near:null,tg:null,pend:null,joy:null,pd:null,hv2:K,lv:R_.lv0||0,propLv:plv,crSpot:R_.cr?{x:R_.cr[0],z:R_.cr[1],lv:plv,y:plv*HV.ST}:null,pkgSpot:R_.pkg?{x:R_.pkg[0],z:R_.pkg[1],lv:plv,y:plv*HV.ST}:null,frontZ:R_.front?R_.front[1]:null,frontX:R_.front?R_.front[0]:0,yaw:sp.yaw||0};
 HV.wire(LR);
 const el=$('#lrw');el.innerHTML=`<div class=top><button onclick="hmExit()">Leave</button><div id=lrs></div></div><div id=lrj><div id=lrk></div></div><div id=lra></div><div id=lrh>🏠 ${H[1]}. Walk around and tap things to use them.${K.stairs.length?' Walk up the stairs to go upstairs.':''}</div><div id=hvloc style="position:fixed;left:8px;top:calc(env(safe-area-inset-top,0px) + 62px);max-width:92px;background:rgba(0,0,0,.6);color:#fff;font:600 11px/1.3 sans-serif;padding:4px 7px;border-radius:10px;pointer-events:none;z-index:6"></div><div id=lrcap></div>`;el.style.display='block';lrPtr();lrStat();save()};
})();
