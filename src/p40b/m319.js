// ===== 💰 SELLING ON THE STREET (Tyler 2026-12-12) =====
// Talk to anyone downtown -> "Sell something". You can sell anything you own (weed first, then smoking gear, weapons, clothes and
// jewelry, cars) and YOU set the price. Every resident has their own habits, fixed for the whole save (from the seed + their name):
//  - 55% buy weed. 2% are snitches. Someone who has bought weed from you before never turns snitch.
//  - Each weed buyer has a personal top price per gram (same spread as phone buyers), connoisseurs pay more for top strains,
//    and some are in a time of need and pay well over the going rate.
//  - Items: most people value an item below the store price, some about at it, a few above what you paid.
//  - Ask too much and they counter with what they'd actually pay, or walk away. Three bad offers and they leave.
// A snitch reports a weed sale the same way phone buyers do (same chance), and only real cannabis counts: Delta 8 from the
// Smoke Shop in a non-legal state is legal and never reported. Pets and houses are not for sale here.
(()=>{
const CY=window.CY=window.CY||{};
const ESC=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pick=a=>a[Math.random()*a.length|0];
const money=n=>'$'+Math.round(n).toLocaleString();
CY.SELLZ={weed:.55,snitch:.02,askNum:.75,tries:3,txt:.18,txtMax:3,
 // weed buyer types (share of buyers): only strong strains, only cheap, regular, desperate (pays more), bulk (big orders, small discount)
 types:[['strong',.20],['cheap',.25],['reg',.35],['desp',.12],['bulk',.08]]};
// Crit Morton (Tyler): rich, buys almost anything at 15%+ over what you paid, never anything illegal, never snitches,
// gives his number only at friendship 60+. On the street most visits, in a dark suit.
if(!CY.CUSTOM.some(c=>c.n=='Crit Morton'))CY.CUSTOM.unshift({n:'Crit Morton',fem:0,weed:false,snitch:false,rich:1,c1:'#15151a',pc:'#15151a'});
// Sheriff Buford T. Justice (Tyler): the one police officer among the 320. If he's close when you make a deal, you're under arrest.
if(!CY.CUSTOM.some(c=>c.n=='Sheriff Buford T. Justice'))CY.CUSTOM.unshift({n:'Sheriff Buford T. Justice',fem:0,weed:false,snitch:false,cop:1,c1:'#c2a878',pc:'#5d4037',hat:0x6d4c41});
// TyPhizzle & Wesscoastt (Tyler): two of the residents. TyPhizzle almost always buys, only 4★+, never much over market (+10%).
if(!CY.CUSTOM.some(c=>c.n=='TyPhizzle'))CY.CUSTOM.push({n:'TyPhizzle',fem:0,weed:true,snitch:false,type:'strong',minQ:4,mkCap:1.1});
// Wesscoastt (Tyler): any quality, but only buys from you about 60% of the time (rolled once per trip downtown), never over ~15% above market.
if(!CY.CUSTOM.some(c=>c.n=='Wesscoastt'))CY.CUSTOM.push({n:'Wesscoastt',fem:0,weed:true,snitch:false,type:'reg',minQ:1,mkCap:1.15,buyP:.6});
// Tommy Chew Toy (Tyler): owner of Goaty's, rich, funny, never buys weed, never a snitch.
if(!CY.CUSTOM.some(c=>c.n=='Tommy Chew Toy'))CY.CUSTOM.push({n:'Tommy Chew Toy',fem:0,weed:false,snitch:false,wealthy:1,c1:'#7b1fa2',pc:'#212121',
 hi:["Tommy Chew Toy! Yes, that's my real name. No, you can't chew on me.","Hey, it's Tommy Chew Toy. I own Goaty's. I also own a jet ski I can't drive.",
  "You need a new fit. Goaty's. Tell 'em Tommy sent you. They won't care, but tell 'em.","I'm so rich my dog has a lawyer. The lawyer has a dog. That dog is broke.",
  "Tommy Chew Toy, at your service. Mostly at my own service, but hey."],
 no:["Weed? Man, I get anxious enough watching my stock prices.","I don't smoke. I chew. It's right there in the name.","Nah. Last time I smoked I bought a boat. I already had a boat."]});
// Sharquille O'Beall (Tyler): never buys weed, never snitches. A big man.
if(!CY.CUSTOM.some(c=>c.n=="Sharquille O'Beall"))CY.CUSTOM.push({n:"Sharquille O'Beall",fem:0,weed:false,snitch:false,
 // Tyler: "Make a model for him" / "Make him look more like Shaq" / "sharquille would be taller than me". Big man: about a head taller than you,
 // wide build, deep skin, bald, full beard, purple-and-gold #34.
 sc:1.12,c1:'#552583',c2:'#fdb927',d:2,pc:'#552583',lb:{nm:'',num:'34'},
 // Tyler picked this look ("This looks more like Shaq, Shaq is bald"): bald (nothing on top of the head), full beard, no add-ons.
 ap:{sk:5,hr:0,hcl:'#111111',fh:3,ht:2,bd:2},
 hi:["Sharquille O'Beall! Don't worry, I'll duck under the streetlight.","Big Sharq in the building. Well, on the sidewalk.","You play ball? Me too. Bigger ball. Bigger me."],
 no:["Nah, I don't smoke. Sharq-fu stays clean.","I'm good, big fella. Never touched it."]});
// Snoop Hogg (Tyler): only 5★, always buys it, pays up to 250% of market. Asks for your number 17% of the time; buys
// from other people too, so phone orders only every 2-3 months (8-13 game weeks). On the street: any 5★, every time.
if(!CY.CUSTOM.some(c=>c.n=='Snoop Hogg'))CY.CUSTOM.push({n:'Snoop Hogg',fem:0,weed:true,snitch:false,type:'strong',minQ:5,mkCap:2.5,askP:.17,ordGap:[8,13],
 // Tyler 2026-12-13 sent 5 photos: "Change Snoop Dogg's model to look more like this". Cornrows into long braids down the back and over the
 // shoulders, gold aviator shades with brown lenses, a thin mustache and a chin goatee, slim and tall, purple top with white sleeves, gold chain.
 c1:'#3f2f86',c2:'#ffffff',d:0,pc:'#e9e9ee',sc:.98,
 ap:{sk:5,hr:0,hcl:'#111111',fh:0,ht:2,bd:0},extra:m=>{const K=0x161616,K2=0x2a2a2a,GD=0xd4af37,LN=0x6b3a1f;
  // (person-model coordinates: head 2.05-2.65 x/z -.31..+.31, face front z -.31, eyes y 2.4, neck 1.98, shoulders 1.8-1.96)
  bx(.64,.04,.64,K,0,2.67,0,m);[-.21,-.07,.07,.21].forEach(x=>bx(.04,.025,.5,0x000000,x,2.7,.06,m));   // cornrows: flat to the head, combed straight back
  [-1,1].forEach(o=>bx(.04,.22,.52,K,o*.325,2.53,.06,m));bx(.64,.5,.04,K,0,2.42,.325,m);   // hair at the temples and over the back of the head
  [-.24,-.12,0,.12,.24].forEach((x,k)=>bx(.07,.75+(k%2)*.1,.07,K,x,2.25-(k%2)*.05,.37,m));   // braids down the back
  [-1,1].forEach(o=>{[[-.2,.36],[-.08,.4]].forEach(([z,x])=>{bx(.07,.56,.07,K,o*x,2.29,z,m);   // braids from the temples past the ears (they stop above the collar)...
    bx(.07,.05,z+.415,K,o*x,2.015,(z+.035-.38)/2,m);   // ...lie over the top of the shoulder (resting on the collar, not through it)...
    bx(.07,.53,.06,K,o*x,1.775,-.35,m)})});   // ...and hang down the front of his shirt
  bx(.44,.07,.22,0x5c3a21,0,2.03,-.205,m);                 // a longer chin
  [-1,1].forEach(o=>{bx(.2,.13,.03,LN,o*.13,2.4,-.372,m);bx(.22,.025,.035,GD,o*.13,2.48,-.372,m);bx(.03,.03,.38,GD,o*.325,2.44,-.18,m)});bx(.08,.025,.035,GD,0,2.44,-.372,m);   // gold aviators
  bx(.3,.025,.04,K,0,2.265,-.335,m);bx(.03,.12,.04,K,-.145,2.2,-.335,m);bx(.03,.12,.04,K,.145,2.2,-.335,m);bx(.09,.18,.04,K,0,2.08,-.335,m);   // thin mustache + chin goatee
  (m.A||[]).forEach(A=>bx(.28,.34,.32,0xffffff,0,-.38,0,A));       // white sleeves (they swing with the arms) and shoulders
  bx(.05,.05,.05,GD,-.13,2.01,-.25,m);bx(.05,.05,.05,GD,.13,2.01,-.25,m);bx(.04,.2,.04,GD,-.1,1.88,-.335,m);bx(.04,.2,.04,GD,.1,1.88,-.335,m);bx(.2,.04,.04,GD,0,1.77,-.335,m);bx(.1,.16,.04,GD,0,1.67,-.34,m)},   // gold chain + pendant
 hi:["Fo shizzle, it's Snoop Hogg.","What's crackin', nephew? Snoop Hogg in the street.","Sniff, sniff… somebody smells like top shelf."],
 no:["Nah nephew, I only smoke that top shelf. Five stars or nothin'.","That ain't five stars, cuz. Come back with the good stuff."]});
CY.SHERIFF_D=10.3;   // "pretty close": about three sidewalk-widths. Farther than that and the deal goes through.
CY._res=null;
// ---- fans and haters: how famous you are decides how many people on the street know you ----
// Big time (100M+ fans): 65% fans, 8% haters, the rest don't know you. Fewer fans -> fewer of both (a 0..1 fame scale on log fans).
const fansN0=()=>{try{return fans(S.pop||40)}catch(e){return 0}};
CY.fame=function(){let F=0;try{F=S.fanN!=null?S.fanN:fansN0()}catch(e){}return Math.pow(Math.max(0,Math.min(1,(Math.log10(Math.max(1,F))-2.5)/5.5)),1.2)};
CY.FANZ={fan:.65,hater:.08};
CY.att=function(n){if((S.cyLost||{})[n])return 'none';const s=CY.fame(),u=rng(((S.seed||1)*69069+hsh('att|'+n))>>>0)();
 if(u<CY.FANZ.fan*s)return 'fan';if(u>1-CY.FANZ.hater*s)return 'hater';return 'none'};
CY.knows=q=>CY.att(q.n)!='none';
CY.fr=n=>{const f=(S.cyFr||{})[n];return f?(f.fr||0):0};
const TYPEN={strong:'only wants strong stuff',cheap:'only wants it cheap',reg:'pays a regular price',desp:'desperate, pays more',bulk:'buys in bulk'};CY.TYPEN=TYPEN;
const px5Tier=g=>{const u=g();return u<.075?10+g()*9.99:u<.333?20+g()*19.99:u<.45?40+g()*9.99:50+g()*20};   // same spread as phone buyers
CY.trait=function(n){const g=rng(((S.seed||1)*48271+hsh('res|'+n))>>>0),Z=CY.SELLZ,r=CY.resBy?CY.resBy(n):null,cu=(r&&r.cu)||{};
 const t={n,weed:g()<Z.weed,snitch:g()<Z.snitch,askNum:g()<Z.askNum};
 let u=g(),acc=0;t.type='reg';for(const [k,w] of Z.types){acc+=w;if(u<acc){t.type=k;break}}
 t.px5=px5Tier(g);const q1=g()<.5;
 if(t.type=='strong'){t.px5*=1.15;t.minQ=4}
 else if(t.type=='cheap'){t.px5=Math.min(t.px5,12+g()*13);t.minQ=1;t.flat=1}
 else if(t.type=='desp'){t.px5*=1.4+g()*.4;t.minQ=1;t.flat=1}
 else if(t.type=='bulk'){t.px5*=.85;t.minQ=2}
 else t.minQ=q1?1:2;
 t.gMax=t.type=='bulk'?[14,28,28][g()*3|0]:t.type=='desp'?[1,3.5,7][g()*3|0]:[1,3.5,3.5,7,7,14][g()*6|0];t.gMin=t.type=='bulk'?7:0;
 t.wealth=Math.round(Math.exp(4.6+g()*7.6));              // ~$100 .. ~$200,000 he could spend on one thing
 t.att=CY.att(n);if(t.att=='hater')t.snitch=true;   // a hater turns you in if you sell him something illegal
 if(cu.weed!=null)t.weed=!!cu.weed;if(cu.snitch!=null)t.snitch=!!cu.snitch;if(cu.rich){t.rich=1;t.wealth=1e12}if(cu.cop){t.cop=1;t.weed=false;t.snitch=false;t.askNum=false}if(cu.type&&TYPEN[cu.type])t.type=cu.type;if(cu.minQ)t.minQ=cu.minQ;if(cu.askP){t.askNum=true;t.askP=cu.askP}if(cu.ordGap)t.ordGap=cu.ordGap;if(cu.buyP)t.buyP=cu.buyP;if(cu.wealthy){t.wealthy=1;t.wealth=1e12;t.askNum=false}if(cu.hi)t.hi=cu.hi;if(cu.no)t.no=cu.no;if(cu.mkCap){t.mkCap=cu.mkCap;t.flat=0;t.px5=Math.max(t.px5||0,999);t.gMin=1}
 t.int={cl:.45,jw:.35,gear:t.weed?.6:.12,wp:.2,car:.08};
 const B=CY.buyerOf(n);if(B&&!B.sn)t.snitch=false;        // a past buyer never turns
 return t};
CY.buyerOf=n=>(S.cyWB||{})[n]||null;
// what he'd pay a gram for this strain (0 = won't buy it)
CY.buyRoll=function(t){if(CY._bpL!==LR){CY._bpL=LR;CY._bp={}}if(CY._bp[t.n]==null)CY._bp[t.n]=Math.random()<t.buyP;return CY._bp[t.n]};
CY.weedTop=function(t,q){if(!t.weed&&!t.snitch)return 0;if(t.buyP&&!CY.buyRoll(t))return 0;if(q<(t.minQ||1))return 0;const m=t.flat?.8+.04*q:(CRZ.qPx[q]||1);let v=t.px5*m;if(t.mkCap)v=Math.min(v,CRZ.psale[q]/CRZ.pG*t.mkCap);return Math.round(v*100)/100};
CY.weedNo=function(t,q){if(t.cop)return 'Son, are you trying to sell weed to a sheriff?';if(t.rich)return "I don't touch that. But relax, I didn't see anything.";if(t.no)return pick(t.no);if(t.buyP&&CY._bp&&CY._bp[t.n]===false)return pick(["Nah, not today.","I'm straight right now. Catch me another time.","Not feeling it today, bro."]);if(!t.weed&&!t.snitch)return pick(["Nah, I don't smoke.","Not my thing.","Weed? Nah, I'm good."]);if(t.type=='strong')return pick(["That's weak. I only smoke the strong stuff.","Come back with something stronger."]);return pick(["That's mid. I'm not smoking that.","Nah, that quality's not for me."])};
// what he'd pay for an item worth `mk` (deterministic per person + item)
CY.itemVal=function(n,key,mk,cat,paid){const t=CY.trait(n),g=rng(((S.seed||1)*16807+hsh(n+'|'+key))>>>0);if(t.rich)return g()<.95?Math.round((paid||mk)*(1.15+g()*.2)):0;if(g()>=(t.int[cat]||.2))return 0;
 const u=g();let f=u<.6?.35+g()*.5:u<.9?.85+g()*.2:1.05+g()*.35;if(cat=='cl'&&t.att=='fan')f*=1.2;return Math.min(Math.round(mk*f),t.wealth)};
// ---- what you own that can be sold ----
const SHOPCAT={ring:'jw',band:'jw',jewelry:'jw',her:'jw',suit:'cl',groom:'cl'};
CY.sellable=function(){const c=crEns(),L=[];
 for(let q=1;q<=5;q++)if((c.wd[q]||0)>=.5)L.push({k:'w'+q,cat:'weed',q,n:crName(q),have:c.wd[q],mk:Math.round(CRZ.psale[q]/CRZ.pG*100)/100});
 const G=window.CRG||{};Object.keys((c.gear&&c.gear.own)||{}).forEach(k=>{const x=G[k];if(c.gear.own[k]&&x&&x.t!='cons')L.push({k:'g_'+k,cat:'gear',id:k,n:x.n,mk:x.p})});
 const W={};(c.wp||[]).forEach(k=>{const w=CRZ.wp[k];if(!w||W[k])return;W[k]=1;L.push({k:'p_'+k,cat:'wp',id:k,n:w.n,mk:w.p,cnt:(c.wp||[]).filter(x=>x==k).length})});
 const seen={};(S.inv||[]).forEach(id=>{if(seen[id])return;seen[id]=1;if(/^h[wx]/.test(id))return;const it=(typeof SHOP!='undefined'?SHOP:[]).find(x=>x[0]==id);if(!it||!(it[3]>0))return;
  const cat=SHOPCAT[it[1]]||(/^(gp_|nyk|jor|ck_)/.test(id)||['top','bot','shoe','cleat','gday'].includes(it[1])?'cl':null);if(!cat)return;L.push({k:'i_'+id,cat,id,n:it[2],mk:it[3]})});
 try{(CY.carsEns()||[]).forEach(cr=>{const M=CY.car(cr.m);if(!M)return;const here=LR&&LR.city&&((LR.drive&&LR.drive.c===cr)||(S.car===cr.id&&S.carAt&&S.carAt!=='home'));if(here)return;
  L.push({k:'c_'+cr.id,cat:'car',id:cr.id,n:M[1],paid:M[2],mk:Math.round(M[2]*.8*Math.max(.3,(cr.cond==null?100:cr.cond)/100))})})}catch(e){}
 return L};
const CATN={weed:'🌿 Weed',gear:'🫧 Smoking gear',wp:'🎯 Weapons',cl:'👕 Clothes & shoes',jw:'💍 Jewelry',car:'🚗 Cars'};
CY.sellMenu=function(){const q=LR&&LR.cur;if(!q||q.k!=='cyped')return;CY.sq=q;if(q.walked)return talk('mate',q.n,"I'm good, man. Find somebody else.",'angry',[['OK','ovHide();CY.untalk()']]);
 const L=CY.sellable();let h='';
 if(!L.length)h='<div class=note>You have nothing on you to sell. Weed from 🌿 Green Leaf or the Smoke Shop, gear, weapons, clothes, jewelry and cars all show up here.</div>';
 ['weed','gear','wp','cl','jw','car'].forEach(cat=>{const R_=L.filter(x=>x.cat==cat);if(!R_.length)return;h+=`<div class=note style="font-weight:900;font-size:15px;margin-top:8px;color:#fff">${CATN[cat]}</div>`;
  R_.forEach(x=>{const sub=cat=='weed'?`${crStars(x.q)} · ${+x.have.toFixed(1)}g on you · going rate ${money(x.mk)}/g`:`store price ${money(x.mk)}${x.cnt>1?' · you have '+x.cnt:''}`;
   h+=`<div class=it><span><b>${ESC(x.n)}</b><br><small>${sub}</small></span><button onclick="CY.sellPick('${x.k}')">Sell</button></div>`})});
 CY.sheet('💰 Sell to '+ESC(q.n.split(' ')[0]),h+`<div class=note>You name the price. Lower than the going rate sells easier. Some people pay more.</div>`,{id:'sell'})};
CY.sellPick=function(k,keep){const x=CY.sellable().find(y=>y.k==k);if(!x)return CY.sellMenu();CY.sx=x;let h=`<div class=it><span><b>${ESC(x.n)}</b><br><small>${x.cat=='weed'?'going rate '+money(x.mk)+' a gram':'store price '+money(x.mk)}</small></span></div>`;
 if(x.cat=='weed'){const gs=[1,3.5,7,14,28].filter(g=>g<=x.have+1e-9);CY.sg=CY.sg&&gs.includes(CY.sg)?CY.sg:gs[Math.min(1,gs.length-1)];
  h+=`<div class=note style="font-weight:900;font-size:15px;margin-top:8px;color:#fff">How much</div><div class=it style="flex-wrap:wrap;gap:6px">${gs.map(g=>`<button ${g==CY.sg?'class=dim':''} onclick="CY.sg=${g};CY.sellPick('${k}',+(document.getElementById('cyprc')||{}).value||0)">${g}g</button>`).join('')}</div>
   <div class=note style="font-weight:900;font-size:15px;margin-top:8px;color:#fff">Your price per gram</div><div class=it><input id=cyprc type=number min=1 step=1 value="${keep>0?keep:Math.max(1,Math.round(x.mk))}" style="width:110px;font-size:18px" oninput="CY.sellTot()"> <span id=cyst></span></div>`}
 else h+=`<div class=note style="font-weight:900;font-size:15px;margin-top:8px;color:#fff">Your price</div><div class=it><input id=cyprc type=number min=1 step=1 value="${Math.max(1,Math.round(x.mk))}" style="width:140px;font-size:18px" oninput="CY.sellTot()"> <span id=cyst></span></div>`;
 h+=`<div class=it><button onclick="CY.sellOffer()">🤝 Make the offer</button><button class=g onclick="CY.sellMenu()">⬅ Back</button></div>`;
 CY.sheet('💰 Sell to '+ESC(CY.sq.n.split(' ')[0]),h,{id:'sell'});CY.sellTot()};
CY.sellTot=function(){const e=document.getElementById('cyprc'),o=document.getElementById('cyst'),x=CY.sx;if(!e||!o||!x)return;const v=Math.max(0,+e.value||0);o.textContent=x.cat=='weed'?'= '+money(v*CY.sg)+' for '+CY.sg+'g':''};
CY.sellClose=function(){try{cyClose()}catch(e){try{const el=document.getElementById('cysh');if(el)el.remove()}catch(e2){}}};
CY.sellOffer=function(px){const q=CY.sq,x=CY.sx;if(!q||!x)return;const e=document.getElementById('cyprc');if(px==null)px=Math.max(1,Math.round(+(e&&e.value)||0));CY.sellClose();
 const t=CY.trait(q.n),first=q.n.split(' ')[0],bk=[['⬅ Sell something else','ovHide();CY.sellMenu()'],['👋 See you','ovHide();CY.untalk()']];
 const bad=()=>{q.tries=(q.tries||0)+1;if(q.tries>=CY.SELLZ.tries){q.walked=1;return 1}return 0};
 if(x.cat=='weed'){const top=CY.weedTop(t,x.q),g=CY.sg||1;
  if(t.cop)return CY.sheriffBust('You tried to sell cannabis to the sheriff.');
  if(!top)return talk('mate',q.n,CY.weedNo(t,x.q),'sad',bk);
  if(t.gMin&&g<t.gMin-1e-9)return talk('mate',q.n,`I buy big. ${t.gMin}g minimum.`,'smug',x.have>=t.gMin?[[`Sell ${t.gMin}g`,`ovHide();CY.sg=${t.gMin};CY.sellOffer(${px})`]].concat(bk):bk);
  if(g>t.gMax+1e-9)return talk('mate',q.n,`That's a lot. I'd only take ${t.gMax}g.`,'smug',[[`Sell ${t.gMax}g`,`ovHide();CY.sg=${t.gMax};CY.sellOffer(${px})`]].concat(bk));
  if(px>top+1e-9){const cnt=Math.floor(top);if(bad())return talk('mate',q.n,"You're wasting my time.",'angry',[['OK','ovHide();CY.untalk()']]);
   return cnt>=1&&px<=top*1.6?talk('mate',q.n,`${money(px)} a gram? ${t.type=='cheap'?'I just want something cheap.':'Nah.'} I'd do ${money(cnt)} a gram.`,'smug',[[`Deal at ${money(cnt)}/g`,`ovHide();CY.sellOffer(${cnt})`]].concat(bk)):talk('mate',q.n,`${money(px)} a gram? You're crazy.`,'angry',bk)}
  return CY.sellWeed(q,x.q,g,px)}
 const val=CY.itemVal(q.n,x.k,x.mk,x.cat,x.paid);
 if(!val)return talk('mate',q.n,pick(["Nah, I don't need that.","Not interested, sorry.","I'm good, thanks."]),'sad',bk);
 if(px>val){if(bad())return talk('mate',q.n,"You're wasting my time.",'angry',[['OK','ovHide();CY.untalk()']]);
  return val>=px*.3?talk('mate',q.n,`${money(px)}? I'd give you ${money(val)} for it.`,'smug',[[`Deal at ${money(val)}`,`ovHide();CY.sellOffer(${val})`]].concat(bk)):talk('mate',q.n,`${money(px)}? Way out of my budget.`,'sad',bk)}
 return CY.sellItem(q,x,px)};
CY.sheriffNear=function(){const L=LR;if(!L||!L.city||!CY.peds)return null;const p=L.p;return CY.peds.find(o=>{const t=o.n&&CY.resBy(o.n);return t&&t.cu&&t.cu.cop&&Math.hypot(o.x-p.x,o.z-p.z)<CY.SHERIFF_D})||null};
CY.sheriffBust=function(why,o){const L=LR;if(!L||!L.city)return;CY.cop={x:L.p.x,z:L.p.z,m:null,who:'Sheriff Buford T. Justice',o:o||'deal',why,t:0,done:0,hold:1,sh:1};CY.copBanner(1);
 talk('staff','Sheriff Buford T. Justice',"🚔 I saw that, boy! You're under arrest for "+((CRZ.off[o||'deal']||{}).n||'that').toLowerCase()+'.','angry',[['🙌 Let them arrest you','CY.copArrest()'],['🏃 Run for it','CY.copRun()']],why)};
CY.sellWeed=function(q,qq,g,px,back){if(!back&&LR&&LR.city){const tq=CY.trait(q.n);if(tq.cop)return CY.sheriffBust('You tried to sell cannabis to the sheriff.','deal');const sh=CY.sheriffNear();if(sh&&sh!==q)return CY.sheriffBust('The sheriff was right there and saw the deal.','deal')}
 const c=crEns(),nx=back?[['OK','ovHide();'+back]]:[['💰 Sell something else','ovHide();CY.sellMenu()'],['👋 See you','ovHide();CY.untalk()']];if((c.wd[qq]||0)+1e-9<g)return talk('mate',S.name,`You only have ${+(c.wd[qq]||0).toFixed(1)}g of that.`,'sad',back?nx:[['OK','ovHide();CY.sellMenu()']]);
 const t=CY.trait(q.n),rev=Math.round(g*px),d8=(typeof cyD8=='function'?(cyD8(),(c.d8g||[])[qq]||0):0),real=Math.max(0,c.wd[qq]-d8),realSold=Math.min(g,real),d8Sold=g-realSold;
 c.wd[qq]=+(c.wd[qq]-g).toFixed(2);if(d8Sold>0&&c.d8g)c.d8g[qq]=+Math.max(0,c.d8g[qq]-d8Sold).toFixed(2);
 if(c.wst&&c.wst.sold)c.wst.sold[qq]=(c.wst.sold[qq]||0)+g;S.cash=(S.cash||0)+rev;
 if(c.led)Object.assign(c.led,{rev:(c.led.rev||0)+rev,cogs:(c.led.cogs||0)+g*((c.wcb||[])[qq]||0),g:(c.led.g||0)+g,n:(c.led.n||0)+1});
 const B=(S.cyWB=S.cyWB||{})[q.n]||(S.cyWB[q.n]={g:0,d:0,n:0});B.g=+(B.g+g).toFixed(1);B.d+=rev;B.n++;B.w=wkKey();if(t.snitch)B.sn=1;
 // a snitch (or a hater) calls 911 on the spot. Only real cannabis counts (Delta 8 is legal). Never on the phone: snitches don't get your number.
 let rep=0;if(t.snitch&&realSold>0&&!back&&LR&&LR.city){rep=1}
 c.ever=1;save();CY.lastSale={who:q.n,g,px,rev,rep,snitch:t.snitch};
 if(rep){CY.call911(q.n,'deal',q.n+' called 911 after you sold him cannabis downtown.');return talk('mate',q.n,pick(['Pleasure doing business…','Yeah. Thanks.']),'smug',[['👋 See you','ovHide();CY.untalk();CY.copSay()']],`Sold ${g}g of ${crName(qq)} for ${money(rev)}.`)}
 const ask=!back&&t.askNum&&!t.snitch&&!B.asked&&!B.ph&&(!t.askP||Math.random()<t.askP);if(ask){B.asked=1;save()}
 const nE=q.n.replace(/'/g,"\\'");
 talk('mate',q.n,ask?pick(['Bet. Yo, can I get your number? So I can hit you up for more.','Appreciate you. Let me get your number, I\'ll want more.']):pick(['Bet. Pleasure.','Appreciate you. I know where to find you.','Say less.','Good looking out.']),'happy',
  ask?[['📱 Give my number',`CY.giveNum('${nE}')`],['🙅 Nah, find me downtown',`ovHide();CY.untalk()`]]:nx,`Sold ${g}g of ${crName(qq)} for ${money(rev)}.`)};
// give a buyer your number: he goes in your phone and can text you for more
CY.giveNum=function(n){const B=(S.cyWB=S.cyWB||{})[n]||(S.cyWB[n]={g:0,d:0,n:0});B.ph=1;const P=phEns(),id='p:'+n;let c=P.c.find(x=>x.id==id);
 if(!c){const pers=MATEP[Math.abs(hsh(n))%MATEP.length];c={id,n,role:'Buys weed from you',pers,team:'',th:[]};P.c.push(c)}else c.role='Buys weed from you';
 c.cyB=1;save();talk('mate',n,"Bet. I'll text you.",'happy',[['👋 See you','ovHide();CY.untalk()']],'📱 '+n+' is in your phone. He can text you when he wants more.')};
// buyers with your number text you for more (weekly, a few at most). Their order sits in the thread until you sell or it's 2 weeks old.
CY.txtWeek=function(){const k=wkKey();if(S.cyTx===k)return;S.cyTx=k;const P=(S.ph&&S.ph.c)||[],Z=CY.SELLZ;let n=0;S.cyWkN=(S.cyWkN||0)+1;
 P.filter(c=>c.cyB&&S.cyWB&&S.cyWB[c.n]&&S.cyWB[c.n].ph).forEach(c=>{if(n>=Z.txtMax||c.cyOrd&&c.cyOrd.n<2)return;const t=CY.trait(c.n);if(!t.weed&&!t.snitch)return;if(t.ordGap){const B=S.cyWB[c.n];if(B.nx==null)B.nx=S.cyWkN+ri(t.ordGap[0],t.ordGap[1]);if(S.cyWkN<B.nx)return;B.nx=S.cyWkN+ri(t.ordGap[0],t.ordGap[1])}else if(Math.random()>=Z.txt)return;
  const g=Math.max(t.gMin||0,[1,3.5,3.5,7,14,28].filter(x=>x<=t.gMax).slice(-1)[0]||1);c.cyOrd={g,n:0};n++;
  c.th.push({f:'them',t:pick([`You around? Need ${g}g.`,`Yo, you got ${g}g of something good?`,`Can I grab ${g}g this week?`])});if(c.th.length>80)c.th.splice(0,c.th.length-80);c.un=1});
 P.forEach(c=>{if(c.cyOrd&&c.cyOrd.n!=null&&c.cyOrd.k!==k){c.cyOrd.n++;c.cyOrd.k=k;if(c.cyOrd.n>2)c.cyOrd=null}})};
CY.ordSell=function(i){const c=S.ph.c[i];if(!c||!c.cyOrd)return;const cw=crEns(),L=[];for(let q=1;q<=5;q++)if((cw.wd[q]||0)+1e-9>=c.cyOrd.g)L.push(q);
 if(!L.length)return talk('mate',c.n,`I need ${c.cyOrd.g}g. Hit me when you have it.`,'sad',[['OK','ovHide();phThread('+i+')']]);
 talk('mate',c.n,`I need ${c.cyOrd.g}g. What you got?`,'smug',L.map(q=>[`${crName(q)} ${crStars(q)} (${+cw.wd[q].toFixed(1)}g)`,`CY.ordStrain(${i},${q})`]).concat([['Not now','ovHide();phThread('+i+')']]))};
CY.ordStrain=function(i,q,px){const c=S.ph.c[i];if(!c||!c.cyOrd)return ovHide();const mk=Math.round(CRZ.psale[q]/CRZ.pG);if(px==null){CY.ordQ=[i,q];return askText('Your price per gram for '+crName(q)+' (going rate $'+mk+')',String(mk),'CY.ordPx')}
 const t=CY.trait(c.n),top=CY.weedTop(t,q),g=c.cyOrd.g,back='phThread('+i+')';
 if(!top)return talk('mate',c.n,CY.weedNo(t,q),'sad',[['OK','ovHide();'+back]]);
 if(px>top+1e-9){const cnt=Math.floor(top);return cnt>=1?talk('mate',c.n,`${money(px)} a gram? I'd do ${money(cnt)}.`,'smug',[[`Deal at ${money(cnt)}/g`,`ovHide();CY.ordStrain(${i},${q},${cnt})`],['No deal','ovHide();'+back]]):talk('mate',c.n,'Way too much.','angry',[['OK','ovHide();'+back]])}
 c.cyOrd=null;c.th.push({f:'me',t:'On my way.'});CY.sellWeed({n:c.n},q,g,px,back)};
(()=>{try{const _p=pNext;pNext=function(){const r=_p.apply(this,arguments);try{CY.txtWeek()}catch(e){}return r}}catch(e){}
 try{const _t=phThread;phThread=function(i){const r=_t.apply(this,arguments);try{const c=S.ph.c[i];if(c&&c.cyOrd){const el=document.getElementById('pht');if(el)el.insertAdjacentHTML('afterend',`<div class=card><b>🌿 ${esc(c.n.split(' ')[0])} wants ${c.cyOrd.g}g</b><br><button onclick="CY.ordSell(${i})">Sell to him</button></div>`)}}catch(e){}return r};window.phThread=phThread}catch(e){}})();
CY.sellItem=function(q,x,px){const c=crEns();let ok=1;
 if(x.cat=='gear'){if(!(c.gear.own||{})[x.id])ok=0;else{delete c.gear.own[x.id];if(c.gsel==x.id)c.gsel=Object.keys(c.gear.own).find(k=>c.gear.own[k])||null}}
 else if(x.cat=='wp'){const i=(c.wp||[]).indexOf(x.id);if(i<0)ok=0;else c.wp.splice(i,1)}
 else if(x.cat=='car'){const L=CY.carsEns(),i=L.findIndex(cr=>cr.id==x.id);if(i<0)ok=0;else{L.splice(i,1);if(S.car==x.id){S.car=L.length?L[0].id:null;if(!L.length)S.carAt=null}}}
 else{const i=(S.inv||[]).indexOf(x.id);if(i<0)ok=0;else{S.inv.splice(i,1);if(!S.inv.includes(x.id))['top','bot','shoe','suit'].forEach(k=>{if(S[k]===x.id)S[k]=null});try{CY.redress&&CY.redress()}catch(e){}}}
 if(!ok)return talk('mate',S.name,"You don't have that anymore.",'sad',[['OK','ovHide();CY.sellMenu()']]);
 S.cash=(S.cash||0)+px;(S.cySold=S.cySold||[]).push([wkKey(),x.n,px,q.n]);if(S.cySold.length>60)S.cySold.splice(0,S.cySold.length-60);save();try{lrStat()}catch(e){}
 talk('mate',q.n,pick(['Pleasure doing business.','Nice. Thank you!','Deal. Appreciate it.']),'happy',[['💰 Sell something else','ovHide();CY.sellMenu()'],['👋 See you','ovHide();CY.untalk()']],`Sold the ${x.n} for ${money(px)}.`)};
// ---- talking to anyone: fan / hater / doesn't know you, friendship 0-100, be friendly, be rude ----
const pop=(d)=>{const s=document.getElementById('ov');if(s)s.insertAdjacentHTML('beforeend','<div style="position:absolute;top:8px;left:50%;transform:translateX(-50%);background:'+(d>0?'#2e7d32':'#b71c1c')+';color:#fff;padding:4px 10px;border-radius:10px;font-weight:800;z-index:5">Friendship '+(d>0?'+':'−')+Math.abs(d)+'</div>')};
CY.ped=function(q){LR.cur=q;q.talking=1;const n=q.n,att=CY.att(n),me=S.name,t=CY.trait(n);S.cyFr=S.cyFr||{};const f=S.cyFr[n]||(S.cyFr[n]={n,lv:0,fr:0});if(f.fr==null)f.fr=Math.min(30,(f.lv||0)*5);
 if(!S.cyMet||S.cyMet.k!==wkKey())S.cyMet={k:wkKey(),l:[]};if(!S.cyMet.l.includes(n)&&S.cyMet.l.length<60){S.cyMet.l.push(n);f.lv=(f.lv||0)+1;f.fr=Math.min(100,f.fr+1)}
 const fr=f.fr,hi=q.said||(q.said=t.hi?pick(t.hi):att=='fan'?pick([`Whoa, it's ${me}! I'm a huge fan of yours!`,`No way… ${me}?! My whole family has your jersey!`,`${me}! I watch every game, man. Huge fan.`]):
  att=='hater'?pick([`Hey, that's you, ${me}. I'm actually a big hater of yours.`,`${me}? Ugh. Not a fan. At all.`,`Oh great, ${me}. You cost me my fantasy league.`]):
  t.cop?pick(['Sheriff Buford T. Justice. Keep your nose clean, boy.',`${me}, huh? I got my eye on you.`]):
  t.rich?pick(['Good evening. Crit Morton. I collect things.',"Crit Morton. If it's worth something, I might want it."]):
  fr>=40?pick([`${me}! Good to see you, friend.`,`Hey, it's you again!`]):pick(['Hey. Nice day out, huh?','Oh, hi there.',"What's up?",'Can I help you with something?']));
 const btn=[];if(!q.fd)btn.push(['😊 Be friendly','CY.friendly()']);if(t.rich&&!q.biz)btn.push(['🥃 Talk business','CY.biz()']);
 btn.push(['😤 Be rude','CY.rude()'],['🗺️ Ask for directions','CY.dirs()']);
 if(att=='fan'&&S.cySel!==wkKey()+n)btn.push(['📸 Take a picture together',`CY.selfie('${n.replace(/'/g,'')}')`]);
 btn.push(['📱 Get their number','CY.num()']);
 const ok18=(S.stage=='col'||S.stage=='pro')&&(S.age||19)>=18&&!S.gf;if(q.fem&&ok18&&!(S.ap&&S.ap.fem))btn.push(['❤️ Ask her out','CY.askOut()']);
 btn.push(['💰 Sell something','ovHide();CY.sellMenu()']);if(typeof crOn!='function'||crOn())btn.push(['🚨 Crime','CY.crime()']);btn.push(['👋 See you','ovHide();CY.untalk()']);
 talk(t.cop?'staff':'mate',n+(t.cop?' · 🚔 police':'')+(att=='fan'?' · fan':att=='hater'?' · hater':'')+' · Friendship '+fr,hi,att=='hater'?'smug':'happy',btn)};
CY.friendly=function(){const q=LR&&LR.cur;if(!q)return ovHide();S.cyFr=S.cyFr||{};const f=S.cyFr[q.n]||(S.cyFr[q.n]={n:q.n,lv:0,fr:0}),d=ri(1,5);q.fd=1;f.fr=Math.min(100,(f.fr||0)+d);save();
 q.said=CY.att(q.n)=='hater'?pick(["Hm. Okay, you're nicer than I thought.","Still not a fan. But alright."]):pick(['Ha, appreciate that!',"You're a lot cooler in person.",'Good talking to you.']);ovHide();CY.ped(q);pop(d)};
CY.biz=function(){const q=LR&&LR.cur;if(!q)return ovHide();S.cyFr=S.cyFr||{};const f=S.cyFr[q.n]||(S.cyFr[q.n]={n:q.n,lv:0,fr:0}),d=ri(2,6);q.biz=1;f.fr=Math.min(100,(f.fr||0)+d);save();q.said=pick(['Ha! You know your stuff. I like that.','Watches, cars, art. Bring me something good.','A man after my own heart.']);ovHide();CY.ped(q);pop(d)};
CY.rude=function(){const q=LR&&LR.cur;if(!q)return ovHide();S.cyFr=S.cyFr||{};const f=S.cyFr[q.n]||(S.cyFr[q.n]={n:q.n,lv:0,fr:0}),att=CY.att(q.n),d=ri(4,9);f.fr=Math.max(0,(f.fr||0)-d);let lost=0;
 if(att=='fan'&&Math.random()<.75){(S.cyLost=S.cyLost||{})[q.n]=1;if(S.fanN!=null)S.fanN=Math.max(0,S.fanN-1);lost=1}save();CY.lastRude={lost,att};
 talk('mate',q.n+' · Friendship '+f.fr,att=='fan'?(lost?pick(["Wow. I can't believe I liked you.",'Never wearing your jersey again.']):'Ouch… having a bad day, huh?'):att=='hater'?'See? Knew it.':pick(['Whoa. Rude.','Okay then. Bye.',"Somebody's cranky."]),'angry',[['👋 Leave','ovHide();CY.untalk()']],(lost?'You lost a fan. ':'')+'Friendship −'+d)};
(()=>{const _n=CY.num;CY.num=function(){const q=LR&&LR.cur;if(!q)return ovHide();const t=CY.trait(q.n),fr=CY.fr(q.n);
 if(CY.att(q.n)=='hater')return talk('mate',q.n,'My number? Yeah, no.','smug',[['😂','ovHide();CY.ped(LR.cur)']]);
 if(t.rich&&fr<60)return talk('mate',q.n,"I don't hand my number to just anyone. Let's get to know each other first.",'smug',[['OK','ovHide();CY.ped(LR.cur)']],'Crit gives his number at Friendship 60 (now '+fr+').');
 return _n.apply(this,arguments)}})();
// ---- 🚨 911: the snitch calls the police, an officer runs at you from the far edge of town ----
// Stay and he arrests you (court as usual). Leave town or run for it and you're WANTED: you can sim, but you can't play a game
// until you turn yourself in, and the charge goes up for fleeing a police officer.
CRZ.off.dealF={n:'Unlicensed cannabis dealing + fleeing a police officer',lo:(CRZ.off.deal.lo||12)+3,hi:(CRZ.off.deal.hi||36)+12};
CY.COPV=6.2;
CY.call911=function(who,o,why){o=o||'deal';const L=LR;if(!L||!L.city||CY.cop)return;const p=L.p,z=p.z>-90?-196:24,x=CY.cx(z);
 let m;try{m=mk3({c1:'#0d1b3e',c2:'#ffd54f',d:0,pc:'#0d1b3e'},(CY.PSC||1.2),0,{nm:'',num:''},{sk:2,hr:0,hcl:'#1b1b1b',fh:0,ht:1,bd:1},1);PL.add(m)}catch(e){m=null}
 if(m){m.position.set(x,0,z);try{const hat=new T3.Mesh(new T3.CylinderGeometry(.24,.26,.12,10),new T3.MeshLambertMaterial({color:0x0d1b3e}));hat.position.y=2.12;m.add(hat)}catch(e){}}
 CY.cop={x,z,m,who,o,why,t:0,done:0,hold:0};CY.copBanner(1);save()};
CY.copSay=function(){if(!CY.cop)return;try{crToastS('📞 '+CY.cop.who+' called 911. An officer is on the way. Stay, or get out of town.')}catch(e){}};
CY.copBanner=function(on){let e=document.getElementById('cycop');if(!on){if(e)e.remove();return}if(!e){e=document.createElement('div');e.id='cycop';(document.getElementById('lrw')||document.body).appendChild(e)}
 e.style.cssText='position:absolute;left:50%;top:calc(env(safe-area-inset-top,0px) + 54px);transform:translateX(-50%);background:#b71c1c;color:#fff;font-weight:900;padding:6px 12px;border-radius:12px;border:2px solid #000;z-index:30;pointer-events:none;font-size:14px;animation:cyb .6s infinite alternate';
 e.innerHTML='🚨 POLICE ON THE WAY';if(!document.getElementById('cycopst')){const st=document.createElement('style');st.id='cycopst';st.textContent='@keyframes cyb{from{background:#b71c1c}to{background:#0d47a1}}';document.head.appendChild(st)}};
CY.copTick=function(dt){const C=CY.cop,L=LR;if(!C||C.done||!L||!L.city)return;C.t+=dt;if(C.hold)return;const p=L.drive&&L.drive.c&&L.drive.p?{x:L.drive.p.x,z:L.drive.p.z}:L.p;
 const dz=p.z-C.z;let tx,tz;if(Math.abs(dz)>5){tz=C.z+Math.sign(dz)*Math.min(Math.abs(dz),8);tx=CY.cx(tz)+(p.x>CY.cx(p.z)?2:-2)}else{tx=p.x;tz=p.z}
 const ax=tx-C.x,az=tz-C.z,d=Math.hypot(ax,az)||1,st=Math.min(d,CY.COPV*dt);C.x+=ax/d*st;C.z+=az/d*st;
 if(C.m){C.m.position.set(C.x,0,C.z);C.m.rotation.y=Math.atan2(ax,az)+Math.PI;const s=Math.sin(C.t*12);try{C.m.L[0].rotation.x=s*.8;C.m.L[1].rotation.x=-s*.8;C.m.A[0].rotation.x=-s*.6;C.m.A[1].rotation.x=s*.6}catch(e){}}
 if(Math.hypot(p.x-C.x,p.z-C.z)<1.7&&!(L.drive&&L.drive.c)){C.hold=1;try{ovHide()}catch(e){}try{cyClose()}catch(e){}
  talk('staff','Police officer',"🚔 Stop right there! You're under arrest for "+((CRZ.off[C.o||'deal']||{}).n||'that').toLowerCase()+'.','angry',[['🙌 Let them arrest you','CY.copArrest()'],['🏃 Run for it','CY.copRun()']],C.who+' called it in.')}};
CY.copClear=function(){const C=CY.cop;if(!C)return;C.done=1;try{if(C.m&&C.m.parent)C.m.parent.remove(C.m)}catch(e){}CY.cop=null;CY.copBanner(0)};
CY.copArrest=function(){const C=CY.cop;if(!C)return ovHide();const who=C.who;CY.copClear();ovHide();try{cyLeave()}catch(e){}
 const o=C.o||'deal',why=C.sh?C.why+' Arrested on the street by Sheriff Buford T. Justice.':(C.why||who+' called 911 after you sold him cannabis downtown.')+' You waited and were arrested on the street.';setTimeout(()=>{try{CY.court(o,why)}catch(e){}},60)};
CY.offF=function(o){if(!CRZ.off[o+'F']){const O=CRZ.off[o]||CRZ.off.deal;CRZ.off[o+'F']={n:O.n+' + fleeing a police officer',lo:(O.lo||0)+3,hi:(O.hi||12)+12}}return o+'F'};
CY.wanted=function(who,how,o){const c=crEns();c.want={o:CY.offF(o||'deal'),who,how,w:wkKey()};save()};
CY.copRun=function(){const C=CY.cop;if(!C)return ovHide();const who=C.who,o=C.o;CY.copClear();CY.wanted(who,'ran',o);ovHide();try{cyLeave()}catch(e){}
 setTimeout(()=>{try{talk('staff','🚨 WANTED',"You got away. The police know who you are. You can sim games, but you can't play one until you turn yourself in. Fleeing adds to the charge.",'angry',[['OK','ovHide()']])}catch(e){}},60)};
CY.turnIn=function(){const c=crEns(),W=c.want;if(!W)return ovHide();c.want=null;save();ovHide();
 CY.court(W.o||'dealF','You turned yourself in. Charges: '+((CRZ.off[W.o]||{}).n||'')+' ('+(W.who=='Sheriff Buford T. Justice'?'caught by Sheriff Buford T. Justice':'reported by '+W.who)+').')};
// court: an assault case is beaten 35% of the time (Tyler). If you also ran, the fleeing charge still stands.
CRZ.off.flee=CRZ.off.flee||{n:'Fleeing a police officer',lo:1,hi:12,minor:1};CY.BEATZ={assault:.35};
CY.court=function(o,why){const base=String(o).replace(/F$/,''),fled=/F$/.test(o)&&o!=='flee';if(CY.BEATZ[base]!=null&&Math.random()<CY.BEATZ[base]){CY.lastCourt='beat';save();
 return talk('staff','⚖️ Court',fled?'The jury found you NOT GUILTY of assault. You still answer for running from the police.':'NOT GUILTY. The assault case is dismissed. You walk out free.','happy',[[fled?'OK':'🙌 Walk out',fled?"ovHide();crArrest('flee','You ran from a police officer.')":'ovHide();hub()']],why)}
 CY.lastCourt='trial';crArrest(o,why)};
(()=>{
 // leaving town while he's coming = fleeing
 const _x=CY.onExit;CY.onExit=function(){try{if(CY.cop&&!CY.cop.done){const who=CY.cop.who,o=CY.cop.o;CY.copClear();CY.wanted(who,'left',o);setTimeout(()=>{try{talk('staff','🚨 WANTED',"You left before the officer got to you. You're wanted now: sim games or turn yourself in. Fleeing adds to the charge.",'angry',[['OK','ovHide()']])}catch(e){}},80)}}catch(e){}return _x.apply(this,arguments)};
 const _e=CY.onEnter;CY.onEnter=function(){CY.cop=null;return _e.apply(this,arguments)};
 const _t=lrTick;lrTick=function(dt){const r=_t.apply(this,arguments);try{if(CY.cop)CY.copTick(dt)}catch(e){}return r};
 // can't play while wanted (sim is fine)
 const _p=startGame;startGame=function(){try{const c=S&&S.cr;if(c&&c.want){try{hub()}catch(e){}return talk('staff','🚨 WANTED',"You're wanted by the police. You can't play a game until you turn yourself in. You can still sim it.",'angry',[['🚔 Turn yourself in','CY.turnIn()'],['Back','ovHide()']])}}catch(e){}return _p.apply(this,arguments)};window.startGame=startGame;
 const _c=window.crEscCard;window.crEscCard=function(){const c=S&&S.cr;return (_c?_c():'')+(c&&c.want?`<div class=card style="border:3px solid #ff1744"><b>🚨 WANTED.</b><br><small>You ran from the police after ${esc(c.want.who||'a snitch')} called 911. Sim games or turn yourself in. You can't play a game until you do.</small><br><button class=g onclick="CY.turnIn()">🚔 Turn yourself in</button></div>`:'')};
})();
// ---- 🚨 crimes on the street: the same crimes as with anyone else (steal cash, steal an item, assault, murder) ----
// Murder only works unseen: anyone within CY.WITNESS_D (twice the sheriff's catch distance) sees it and calls 911; the sheriff
// that close arrests you on the spot. Assault always ends up in court (the victim calls it in) and you beat it 35% of the time.
CY.WITNESS_D=20.6;
CY.near=function(r,q){const L=LR;if(!L||!CY.peds)return [];const p=L.p,inClub=!!(q&&q.club);return CY.peds.filter(o=>o!==q&&!!o.club===inClub&&Math.hypot(o.x-p.x,o.z-p.z)<r)};
CY.isSheriff=o=>{const r=o&&o.n&&CY.resBy(o.n);return !!(r&&r.cu&&r.cu.cop)};
CY.loot=function(n){const t=CY.trait(n),g=rng(((S.seed||1)*7907+hsh(n+'|loot'))>>>0),w=Math.min(t.wealth,1e6),cash=Math.max(5,Math.round(Math.min(3000,w*.006*(.5+g()))));
 const IT=w>60000?[['Rolex watch',14000],['Cuban link chain',8500],['Diamond earrings',6200]]:w>8000?[['Designer bag',3200],['Gold chain',900],['Smart watch',350]]:[['AirPods',250],['Phone',600],['Sneakers',220]];const it=IT[g()*IT.length|0];return {cash,it:it[0],iv:it[1]}};
CY.crime=function(){const q=LR&&LR.cur;if(!q)return ovHide();const c=crEns(),own=[...new Set(c.wp||[])],L=CY.loot(q.n),b=[];
 if(!q.robbed){b.push([`🫳 Pickpocket (about $${L.cash.toLocaleString()})`,'CY.pick(0)'],[`🫳 Take their ${L.it.toLowerCase()}`,'CY.pick(1)'])}
 b.push(['👊 Assault','CY.assault()']);own.forEach(k=>b.push(['🔪 Kill with the '+CRZ.wp[k].n.toLowerCase(),`CY.kill('${k}')`]));b.push(['⬅ Back','ovHide();CY.ped(LR.cur)']);
 const w=CY.near(CY.WITNESS_D,q).length;
 talk('mate','🚨 Crime · '+q.n,'What are you doing?','smug',b,(own.length?'':'Killing needs a weapon (Weapon Store). ')+(w?`${w} ${w==1?'person is':'people are'} close enough to see you.`:'Nobody else is close enough to see.'))};
CY.pick=function(it){const q=LR&&LR.cur;if(!q)return ovHide();const L=CY.loot(q.n),v=it?L.iv:L.cash,o=v>=5000?'gtheft':'theft';q.robbed=1;
 const sh=CY.near(CY.SHERIFF_D,q).find(CY.isSheriff);if(sh)return CY.sheriffBust('You tried to rob '+q.n+' right in front of the sheriff.',o);
 if(Math.random()<CRZ.steal.ok){const got=it?Math.round(L.iv*.35):L.cash;S.cash=(S.cash||0)+got;save();try{lrStat()}catch(e){}
  return talk('mate',S.name,it?`You lift the ${L.it.toLowerCase()} without ${q.n.split(' ')[0]} noticing. A pawn shop gives you $${got.toLocaleString()} for it.`:`You lift $${got.toLocaleString()} from ${q.n.split(' ')[0]}'s pocket. Nobody noticed.`,'smug',[['👋 Walk away','ovHide();CY.untalk()']])}
 const f=(S.cyFr||{})[q.n];if(f)f.fr=0;const rep=Math.random()<CRZ.steal.rep;if(rep)CY.call911(q.n,o,q.n+' caught you trying to rob him and called 911.');save();
 talk('mate',q.n,rep?"Hey! Get your hands off me! I'm calling the cops!":'Whoa! Get away from me, man.','angry',[['👋 Leave','ovHide();CY.untalk();CY.copSay()']],rep?'He called 911.':'He let it go. This time.')};
CY.assault=function(){const q=LR&&LR.cur;if(!q)return ovHide();const f=(S.cyFr||{})[q.n];if(f)f.fr=0;if(CY.att(q.n)=='fan'){(S.cyLost=S.cyLost||{})[q.n]=1;if(S.fanN!=null)S.fanN=Math.max(0,S.fanN-1)}
 const sh=CY.isSheriff(q)?q:CY.near(CY.WITNESS_D,q).find(CY.isSheriff);save();if(sh)return CY.sheriffBust('You assaulted '+(sh===q?'the sheriff':q.n)+' right in front of him.','assault');
 CY.call911(q.n,'assault',q.n+' called 911 after you attacked him downtown.');talk('mate',q.n,"Ow! You're crazy! I'm calling the police!",'angry',[['👋 Leave','ovHide();CY.untalk();CY.copSay()']],'The fight is over in seconds. He called 911.')};
CY.kill=function(k){const q=LR&&LR.cur,c=crEns(),w=CRZ.wp[k];if(!q||!w||!(c.wp||[]).includes(k))return ovHide();const name=q.n;
 const wit=CY.near(CY.WITNESS_D,q),sh=wit.find(CY.isSheriff),ok=Math.random()<(window.crWOk?crWOk(k):w.ok),o=ok?'murder':'attempt';CY.lastKill={ok,wit:wit.length};
 if(sh)return CY.sheriffBust('The sheriff saw everything.',o);
 if(ok){(S.cyDead=S.cyDead||{})[name]=wkKey();const f=(S.cyFr||{})[name];if(f)f.fr=0;ovHide();CY.untalk();try{CY.swapPed(q)}catch(e){}
  if(wit.length){const wn=wit[0].n;CY.call911(wn,'murder',wn+' saw you kill '+name+' downtown and called 911.');save();return talk('mate',wn,'😱 Oh my God… somebody call 911!','angry',[['…','ovHide();CY.copSay()']],wit.length+(wit.length==1?' person':' people')+' saw it.')}
  if(Math.random()<Math.max(.03,.15+(w.det||0)))c.inv2={w:(c.wn||0)+ri(1,3),o:'murder',t:'Detectives tied you to the death of '+name+' downtown.'};save();
  return talk('mate',S.name,`It's done. ${name.split(' ')[0]} is gone, and nobody saw a thing.`,'sad',[['Walk away','ovHide()']])}
 CY.call911(name,'attempt',name+' survived your attack and called 911.');save();talk('mate',name,"You tried to kill me?! Somebody help! I'm calling 911!",'angry',[['👋 Run','ovHide();CY.untalk();CY.copSay()']],'The '+w.n.toLowerCase()+' failed. He got away.')};
})();
// ---- 🏙️ Enter the street on the main screen (Tyler 2026-12-13: "put it at the bottom of all that" = under Play / Sim /
// locker room / walk around home, same blue as those). Built with setAttribute (TRAP 1), added once per render.
(()=>{const _m=window.lrMoveUp;if(typeof _m!='function')return;window.lrMoveUp=function(){const r=_m.apply(this,arguments);try{
 const root=ui&&ui.firstElementChild;if(!root||root.querySelector('[data-cyhub]')||!S||S.stage=='draft')return r;
 const B=[...root.querySelectorAll('button')];const blue=B.filter(b=>b.getAttribute('data-blue'));
 const at=blue.length?blue[blue.length-1]:(B.find(b=>/simUser\(\)/.test(b.getAttribute('onclick')||''))||B.find(b=>/^play\(\)/.test(b.getAttribute('onclick')||'')));if(!at)return r;
 const b=document.createElement('button');b.setAttribute('data-cyhub','1');b.setAttribute('data-blue','1');b.setAttribute('onclick',"CY.goTown('menu')");b.style.background='#2f6fd6';b.style.color='#fff';b.textContent='🏙️ Enter the street';at.insertAdjacentElement('afterend',b)}catch(e){}return r}})();

// the price you typed for a texted order (the game's own text box: Claude pages block prompt())
CY.ordPx=function(v){const o=CY.ordQ;CY.ordQ=null;if(!o)return;const n=Math.round(+String(v).replace(/[^0-9.]/g,'')||0);if(!(n>0))return CY.ordStrain(o[0],o[1]);CY.ordStrain(o[0],o[1],n)};
