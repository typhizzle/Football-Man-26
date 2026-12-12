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
if(!CY.CUSTOM.some(c=>c.n=='Crit Morton'))CY.CUSTOM.unshift({n:'Crit Morton',fem:0,weed:false,snitch:false,rich:1,often:.7,c1:'#15151a',pc:'#15151a'});
CY._res=null;
// ---- fans and haters: how famous you are decides how many people on the street know you ----
// Big time (100M+ fans): 65% fans, 8% haters, the rest don't know you. Fewer fans -> fewer of both (a 0..1 fame scale on log fans).
const fansN0=()=>{try{return fans(S.pop||40)}catch(e){return 0}};
CY.fame=function(){let F=0;try{F=S.fanN!=null?S.fanN:fansN0()}catch(e){}return Math.max(0,Math.min(1,(Math.log10(Math.max(1,F))-2.5)/5.5))};
CY.FANZ={fan:.65,hater:.08};
CY.att=function(n){if((S.cyLost||{})[n])return 'none';const s=CY.fame(),u=rng(((S.seed||1)*69069+hsh('att|'+n))>>>0)();
 if(u<CY.FANZ.fan*s)return 'fan';if(u>1-CY.FANZ.hater*s)return 'hater';return 'none'};
CY.knows=q=>CY.att(q.n)!='none';
CY.fr=n=>{const f=(S.cyFr||{})[n];return f?(f.fr||0):0};
const TYPEN={strong:'only wants strong stuff',cheap:'only wants it cheap',reg:'pays a regular price',desp:'desperate, pays more',bulk:'buys in bulk'};CY.TYPEN=TYPEN;
const px5Tier=g=>{const u=g();return u<.075?10+g()*9.99:u<.333?20+g()*19.99:u<.45?40+g()*9.99:50+g()*20};   // same spread as phone buyers
CY.trait=function(n){const g=rng(((S.seed||1)*48271+hsh('res|'+n))>>>0),Z=CY.SELLZ,r=CY.resBy?CY.resBy(n):null,cu=(r&&r.cu)||{};
 const t={weed:g()<Z.weed,snitch:g()<Z.snitch,askNum:g()<Z.askNum};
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
 if(cu.weed!=null)t.weed=!!cu.weed;if(cu.snitch!=null)t.snitch=!!cu.snitch;if(cu.rich){t.rich=1;t.wealth=1e12}if(cu.type&&TYPEN[cu.type])t.type=cu.type;
 t.int={cl:.45,jw:.35,gear:t.weed?.6:.12,wp:.2,car:.08};
 const B=CY.buyerOf(n);if(B&&!B.sn)t.snitch=false;        // a past buyer never turns
 return t};
CY.buyerOf=n=>(S.cyWB||{})[n]||null;
// what he'd pay a gram for this strain (0 = won't buy it)
CY.weedTop=function(t,q){if(!t.weed&&!t.snitch)return 0;if(q<(t.minQ||1))return 0;const m=t.flat?.8+.04*q:(CRZ.qPx[q]||1);return Math.round(t.px5*m*100)/100};
CY.weedNo=function(t,q){if(t.rich)return "I don't touch that. But relax, I didn't see anything.";if(!t.weed&&!t.snitch)return pick(["Nah, I don't smoke.","Not my thing.","Weed? Nah, I'm good."]);if(t.type=='strong')return pick(["That's weak. I only smoke the strong stuff.","Come back with something stronger."]);return pick(["That's mid. I'm not smoking that.","Nah, that quality's not for me."])};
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
 try{(carsEns()||[]).forEach(cr=>{const M=CY.car(cr.m);if(!M)return;const here=LR&&LR.city&&((LR.drive&&LR.drive.c===cr)||(S.car===cr.id&&S.carAt&&S.carAt!=='home'));if(here)return;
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
CY.sellPick=function(k){const x=CY.sellable().find(y=>y.k==k);if(!x)return CY.sellMenu();CY.sx=x;let h=`<div class=it><span><b>${ESC(x.n)}</b><br><small>${x.cat=='weed'?'going rate '+money(x.mk)+' a gram':'store price '+money(x.mk)}</small></span></div>`;
 if(x.cat=='weed'){const gs=[1,3.5,7,14,28].filter(g=>g<=x.have+1e-9);CY.sg=CY.sg&&gs.includes(CY.sg)?CY.sg:gs[Math.min(1,gs.length-1)];
  h+=`<div class=note style="font-weight:900;font-size:15px;margin-top:8px;color:#fff">How much</div><div class=it style="flex-wrap:wrap;gap:6px">${gs.map(g=>`<button ${g==CY.sg?'class=dim':''} onclick="CY.sg=${g};CY.sellPick('${k}')">${g}g</button>`).join('')}</div>
   <div class=note style="font-weight:900;font-size:15px;margin-top:8px;color:#fff">Your price per gram</div><div class=it><input id=cysp type=number min=1 step=1 value="${Math.max(1,Math.round(x.mk))}" style="width:110px;font-size:18px" oninput="CY.sellTot()"> <span id=cyst></span></div>`}
 else h+=`<div class=note style="font-weight:900;font-size:15px;margin-top:8px;color:#fff">Your price</div><div class=it><input id=cysp type=number min=1 step=1 value="${Math.max(1,Math.round(x.mk))}" style="width:140px;font-size:18px" oninput="CY.sellTot()"> <span id=cyst></span></div>`;
 h+=`<div class=it><button onclick="CY.sellOffer()">🤝 Make the offer</button><button class=g onclick="CY.sellMenu()">⬅ Back</button></div>`;
 CY.sheet('💰 Sell to '+ESC(CY.sq.n.split(' ')[0]),h,{id:'sell'});CY.sellTot()};
CY.sellTot=function(){const e=document.getElementById('cysp'),o=document.getElementById('cyst'),x=CY.sx;if(!e||!o||!x)return;const v=Math.max(0,+e.value||0);o.textContent=x.cat=='weed'?'= '+money(v*CY.sg)+' for '+CY.sg+'g':''};
CY.sellClose=function(){try{cyClose()}catch(e){try{const el=document.getElementById('cysh');if(el)el.remove()}catch(e2){}}};
CY.sellOffer=function(px){const q=CY.sq,x=CY.sx;if(!q||!x)return;const e=document.getElementById('cysp');if(px==null)px=Math.max(1,Math.round(+(e&&e.value)||0));CY.sellClose();
 const t=CY.trait(q.n),first=q.n.split(' ')[0],bk=[['⬅ Sell something else','ovHide();CY.sellMenu()'],['👋 See you','ovHide();CY.untalk()']];
 const bad=()=>{q.tries=(q.tries||0)+1;if(q.tries>=CY.SELLZ.tries){q.walked=1;return 1}return 0};
 if(x.cat=='weed'){const top=CY.weedTop(t,x.q),g=CY.sg||1;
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
CY.sellWeed=function(q,qq,g,px,back){const c=crEns(),nx=back?[['OK','ovHide();'+back]]:[['💰 Sell something else','ovHide();CY.sellMenu()'],['👋 See you','ovHide();CY.untalk()']];if((c.wd[qq]||0)+1e-9<g)return talk('mate',S.name,`You only have ${+(c.wd[qq]||0).toFixed(1)}g of that.`,'sad',back?nx:[['OK','ovHide();CY.sellMenu()']]);
 const t=CY.trait(q.n),rev=Math.round(g*px),d8=(typeof cyD8=='function'?(cyD8(),(c.d8g||[])[qq]||0):0),real=Math.max(0,c.wd[qq]-d8),realSold=Math.min(g,real),d8Sold=g-realSold;
 c.wd[qq]=+(c.wd[qq]-g).toFixed(2);if(d8Sold>0&&c.d8g)c.d8g[qq]=+Math.max(0,c.d8g[qq]-d8Sold).toFixed(2);
 if(c.wst&&c.wst.sold)c.wst.sold[qq]=(c.wst.sold[qq]||0)+g;S.cash=(S.cash||0)+rev;
 if(c.led)Object.assign(c.led,{rev:(c.led.rev||0)+rev,cogs:(c.led.cogs||0)+g*((c.wcb||[])[qq]||0),g:(c.led.g||0)+g,n:(c.led.n||0)+1});
 const B=(S.cyWB=S.cyWB||{})[q.n]||(S.cyWB[q.n]={g:0,d:0,n:0});B.g=+(B.g+g).toFixed(1);B.d+=rev;B.n++;B.w=wkKey();if(t.snitch)B.sn=1;
 let rep=0;if(t.snitch&&realSold>0&&Math.random()<(CRZ.snitchRep==null?.6:CRZ.snitchRep)){c.inv2={w:(c.wn||0)+ri(1,2),o:'deal',t:q.n+', someone you sold to downtown, told the police you sold him cannabis. Detectives built a case for selling without a license.'};rep=1}
 c.ever=1;save();CY.lastSale={who:q.n,g,px,rev,rep,snitch:t.snitch};
 const ask=!back&&t.askNum&&!B.asked&&!B.ph;if(ask){B.asked=1;save()}
 const nE=q.n.replace(/'/g,"\\'");
 talk('mate',q.n,ask?pick(['Bet. Yo, can I get your number? So I can hit you up for more.','Appreciate you. Let me get your number, I\'ll want more.']):pick(['Bet. Pleasure.','Appreciate you. I know where to find you.','Say less.','Good looking out.']),'happy',
  ask?[['📱 Give my number',`CY.giveNum('${nE}')`],['🙅 Nah, find me downtown',`ovHide();CY.untalk()`]]:nx,`Sold ${g}g of ${crName(qq)} for ${money(rev)}.`)};
// give a buyer your number: he goes in your phone and can text you for more
CY.giveNum=function(n){const B=(S.cyWB=S.cyWB||{})[n]||(S.cyWB[n]={g:0,d:0,n:0});B.ph=1;const P=phEns(),id='p:'+n;let c=P.c.find(x=>x.id==id);
 if(!c){const pers=MATEP[Math.abs(hsh(n))%MATEP.length];c={id,n,role:'Buys weed from you',pers,team:'',th:[]};P.c.push(c)}else c.role='Buys weed from you';
 c.cyB=1;save();talk('mate',n,"Bet. I'll text you.",'happy',[['👋 See you','ovHide();CY.untalk()']],'📱 '+n+' is in your phone. He can text you when he wants more.')};
// buyers with your number text you for more (weekly, a few at most). Their order sits in the thread until you sell or it's 2 weeks old.
CY.txtWeek=function(){const k=wkKey();if(S.cyTx===k)return;S.cyTx=k;const P=(S.ph&&S.ph.c)||[],Z=CY.SELLZ;let n=0;
 P.filter(c=>c.cyB&&S.cyWB&&S.cyWB[c.n]&&S.cyWB[c.n].ph).forEach(c=>{if(n>=Z.txtMax||c.cyOrd&&c.cyOrd.n<2)return;const t=CY.trait(c.n);if(!t.weed&&!t.snitch)return;if(Math.random()>=Z.txt)return;
  const g=Math.max(t.gMin||0,[1,3.5,3.5,7,14,28].filter(x=>x<=t.gMax).slice(-1)[0]||1);c.cyOrd={g,n:0};n++;
  c.th.push({f:'them',t:pick([`You around? Need ${g}g.`,`Yo, you got ${g}g of something good?`,`Can I grab ${g}g this week?`])});if(c.th.length>80)c.th.splice(0,c.th.length-80);c.un=1});
 P.forEach(c=>{if(c.cyOrd&&c.cyOrd.n!=null&&c.cyOrd.k!==k){c.cyOrd.n++;c.cyOrd.k=k;if(c.cyOrd.n>2)c.cyOrd=null}})};
CY.ordSell=function(i){const c=S.ph.c[i];if(!c||!c.cyOrd)return;const cw=crEns(),L=[];for(let q=1;q<=5;q++)if((cw.wd[q]||0)+1e-9>=c.cyOrd.g)L.push(q);
 if(!L.length)return talk('mate',c.n,`I need ${c.cyOrd.g}g. Hit me when you have it.`,'sad',[['OK','ovHide();phThread('+i+')']]);
 talk('mate',c.n,`I need ${c.cyOrd.g}g. What you got?`,'smug',L.map(q=>[`${crName(q)} ${crStars(q)} (${+cw.wd[q].toFixed(1)}g)`,`CY.ordStrain(${i},${q})`]).concat([['Not now','ovHide();phThread('+i+')']]))};
CY.ordStrain=function(i,q,px){const c=S.ph.c[i];if(!c||!c.cyOrd)return ovHide();const mk=Math.round(CRZ.psale[q]/CRZ.pG);if(px==null){const a=prompt('Your price per gram for '+crName(q)+' (going rate $'+mk+'):',String(mk));if(a==null)return ovHide();px=Math.max(1,Math.round(+a||0))}
 const t=CY.trait(c.n),top=CY.weedTop(t,q),g=c.cyOrd.g,back='phThread('+i+')';
 if(!top)return talk('mate',c.n,CY.weedNo(t,q),'sad',[['OK','ovHide();'+back]]);
 if(px>top+1e-9){const cnt=Math.floor(top);return cnt>=1?talk('mate',c.n,`${money(px)} a gram? I'd do ${money(cnt)}.`,'smug',[[`Deal at ${money(cnt)}/g`,`ovHide();CY.ordStrain(${i},${q},${cnt})`],['No deal','ovHide();'+back]]):talk('mate',c.n,'Way too much.','angry',[['OK','ovHide();'+back]])}
 c.cyOrd=null;c.th.push({f:'me',t:'On my way.'});CY.sellWeed({n:c.n},q,g,px,back)};
(()=>{try{const _p=pNext;pNext=function(){const r=_p.apply(this,arguments);try{CY.txtWeek()}catch(e){}return r}}catch(e){}
 try{const _t=phThread;phThread=function(i){const r=_t.apply(this,arguments);try{const c=S.ph.c[i];if(c&&c.cyOrd){const el=document.getElementById('pht');if(el)el.insertAdjacentHTML('afterend',`<div class=card><b>🌿 ${esc(c.n.split(' ')[0])} wants ${c.cyOrd.g}g</b><br><button onclick="CY.ordSell(${i})">Sell to him</button></div>`)}}catch(e){}return r};window.phThread=phThread}catch(e){}})();
CY.sellItem=function(q,x,px){const c=crEns();let ok=1;
 if(x.cat=='gear'){if(!(c.gear.own||{})[x.id])ok=0;else{delete c.gear.own[x.id];if(c.gsel==x.id)c.gsel=Object.keys(c.gear.own).find(k=>c.gear.own[k])||null}}
 else if(x.cat=='wp'){const i=(c.wp||[]).indexOf(x.id);if(i<0)ok=0;else c.wp.splice(i,1)}
 else if(x.cat=='car'){const L=carsEns(),i=L.findIndex(cr=>cr.id==x.id);if(i<0)ok=0;else{L.splice(i,1);if(S.car==x.id){S.car=L.length?L[0].id:null;if(!L.length)S.carAt=null}}}
 else{const i=(S.inv||[]).indexOf(x.id);if(i<0)ok=0;else{S.inv.splice(i,1);if(!S.inv.includes(x.id))['top','bot','shoe','suit'].forEach(k=>{if(S[k]===x.id)S[k]=null});try{CY.redress&&CY.redress()}catch(e){}}}
 if(!ok)return talk('mate',S.name,"You don't have that anymore.",'sad',[['OK','ovHide();CY.sellMenu()']]);
 S.cash=(S.cash||0)+px;(S.cySold=S.cySold||[]).push([wkKey(),x.n,px,q.n]);if(S.cySold.length>60)S.cySold.splice(0,S.cySold.length-60);save();try{lrStat()}catch(e){}
 talk('mate',q.n,pick(['Pleasure doing business.','Nice. Thank you!','Deal. Appreciate it.']),'happy',[['💰 Sell something else','ovHide();CY.sellMenu()'],['👋 See you','ovHide();CY.untalk()']],`Sold the ${x.n} for ${money(px)}.`)};
// ---- talking to anyone: fan / hater / doesn't know you, friendship 0-100, be friendly, be rude ----
const pop=(d)=>{const s=document.getElementById('ov');if(s)s.insertAdjacentHTML('beforeend','<div style="position:absolute;top:8px;left:50%;transform:translateX(-50%);background:'+(d>0?'#2e7d32':'#b71c1c')+';color:#fff;padding:4px 10px;border-radius:10px;font-weight:800;z-index:5">Friendship '+(d>0?'+':'−')+Math.abs(d)+'</div>')};
CY.ped=function(q){LR.cur=q;q.talking=1;const n=q.n,att=CY.att(n),me=S.name,t=CY.trait(n);S.cyFr=S.cyFr||{};const f=S.cyFr[n]||(S.cyFr[n]={n,lv:0,fr:0});if(f.fr==null)f.fr=Math.min(30,(f.lv||0)*5);
 if(!S.cyMet||S.cyMet.k!==wkKey())S.cyMet={k:wkKey(),l:[]};if(!S.cyMet.l.includes(n)&&S.cyMet.l.length<60){S.cyMet.l.push(n);f.lv=(f.lv||0)+1;f.fr=Math.min(100,f.fr+1)}
 const fr=f.fr,hi=q.said||(q.said=att=='fan'?pick([`Whoa, it's ${me}! I'm a huge fan of yours!`,`No way… ${me}?! My whole family has your jersey!`,`${me}! I watch every game, man. Huge fan.`]):
  att=='hater'?pick([`Hey, that's you, ${me}. I'm actually a big hater of yours.`,`${me}? Ugh. Not a fan. At all.`,`Oh great, ${me}. You cost me my fantasy league.`]):
  t.rich?pick(['Good evening. Crit Morton. I collect things.',"Crit Morton. If it's worth something, I might want it."]):
  fr>=40?pick([`${me}! Good to see you, friend.`,`Hey, it's you again!`]):pick(['Hey. Nice day out, huh?','Oh, hi there.',"What's up?",'Can I help you with something?']));
 const btn=[];if(!q.fd)btn.push(['😊 Be friendly','CY.friendly()']);if(t.rich&&!q.biz)btn.push(['🥃 Talk business','CY.biz()']);
 btn.push(['😤 Be rude','CY.rude()'],['🗺️ Ask for directions','CY.dirs()']);
 if(att=='fan'&&S.cySel!==wkKey()+n)btn.push(['📸 Take a picture together',`CY.selfie('${n.replace(/'/g,'')}')`]);
 btn.push(['📱 Get their number','CY.num()']);
 const ok18=(S.stage=='col'||S.stage=='pro')&&(S.age||19)>=18&&!S.gf;if(q.fem&&ok18&&!(S.ap&&S.ap.fem))btn.push(['❤️ Ask her out','CY.askOut()']);
 btn.push(['💰 Sell something','ovHide();CY.sellMenu()'],['👋 See you','ovHide();CY.untalk()']);
 talk('mate',n+(att=='fan'?' · fan':att=='hater'?' · hater':'')+' · Friendship '+fr,hi,att=='hater'?'smug':'happy',btn)};
CY.friendly=function(){const q=LR&&LR.cur;if(!q)return ovHide();const f=S.cyFr[q.n],d=ri(1,5);q.fd=1;f.fr=Math.min(100,(f.fr||0)+d);save();
 q.said=CY.att(q.n)=='hater'?pick(["Hm. Okay, you're nicer than I thought.","Still not a fan. But alright."]):pick(['Ha, appreciate that!',"You're a lot cooler in person.",'Good talking to you.']);ovHide();CY.ped(q);pop(d)};
CY.biz=function(){const q=LR&&LR.cur;if(!q)return ovHide();const f=S.cyFr[q.n],d=ri(2,6);q.biz=1;f.fr=Math.min(100,(f.fr||0)+d);save();q.said=pick(['Ha! You know your stuff. I like that.','Watches, cars, art. Bring me something good.','A man after my own heart.']);ovHide();CY.ped(q);pop(d)};
CY.rude=function(){const q=LR&&LR.cur;if(!q)return ovHide();const f=S.cyFr[q.n],att=CY.att(q.n),d=ri(4,9);f.fr=Math.max(0,(f.fr||0)-d);let lost=0;
 if(att=='fan'&&Math.random()<.75){(S.cyLost=S.cyLost||{})[q.n]=1;if(S.fanN!=null)S.fanN=Math.max(0,S.fanN-1);lost=1}save();CY.lastRude={lost,att};
 talk('mate',q.n+' · Friendship '+f.fr,att=='fan'?(lost?pick(["Wow. I can't believe I liked you.",'Never wearing your jersey again.']):'Ouch… having a bad day, huh?'):att=='hater'?'See? Knew it.':pick(['Whoa. Rude.','Okay then. Bye.',"Somebody's cranky."]),'angry',[['👋 Leave','ovHide();CY.untalk()']],(lost?'You lost a fan. ':'')+'Friendship −'+d)};
(()=>{const _n=CY.num;CY.num=function(){const q=LR&&LR.cur;if(!q)return ovHide();const t=CY.trait(q.n),fr=CY.fr(q.n);
 if(CY.att(q.n)=='hater')return talk('mate',q.n,'My number? Yeah, no.','smug',[['😂','ovHide();CY.ped(LR.cur)']]);
 if(t.rich&&fr<60)return talk('mate',q.n,"I don't hand my number to just anyone. Let's get to know each other first.",'smug',[['OK','ovHide();CY.ped(LR.cur)']],'Crit gives his number at Friendship 60 (now '+fr+').');
 return _n.apply(this,arguments)}})();
})();
