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
CY.SELLZ={weed:.55,snitch:.02,need:.12,conn:.25,q1ok:.5,tries:3};
// a resident's fixed habits
CY.trait=function(n){const g=rng(((S.seed||1)*48271+hsh('res|'+n))>>>0),Z=CY.SELLZ;
 const t={weed:g()<Z.weed,snitch:g()<Z.snitch,need:g()<Z.need,conn:g()<Z.conn,q1:g()<Z.q1ok};
 const u=g();t.px5=u<.075?10+g()*9.99:u<.333?20+g()*19.99:u<.45?40+g()*9.99:50+g()*20;   // what he'd pay a gram for 5-star
 if(t.need)t.px5*=1.35+g()*.35;
 t.gMax=[1,3.5,3.5,7,7,7,14,28][g()*8|0];                 // how much he'd take at once
 t.wealth=Math.round(Math.exp(4.6+g()*7.6));              // ~$100 .. ~$200,000 he could spend on one thing
 t.int={cl:.45,jw:.35,gear:t.weed?.6:.12,wp:.2,car:.08};
 const B=CY.buyerOf(n);if(B&&!B.sn)t.snitch=false;        // a past buyer never turns
 return t};
CY.buyerOf=n=>(S.cyWB||{})[n]||null;
// what he'd pay a gram for this strain (0 = won't buy it)
CY.weedTop=function(t,q){if(!t.weed&&!t.snitch)return 0;if(q==1&&!t.q1)return 0;let m=CRZ.qPx[q]||1;if(t.conn)m*=q>=5?1.2:q==4?1.05:.85;return Math.round(t.px5*m*100)/100};
// what he'd pay for an item worth `mk` (deterministic per person + item)
CY.itemVal=function(n,key,mk,cat){const t=CY.trait(n),g=rng(((S.seed||1)*16807+hsh(n+'|'+key))>>>0);if(g()>=(t.int[cat]||.2))return 0;
 const u=g();let f=u<.6?.35+g()*.5:u<.9?.85+g()*.2:1.05+g()*.35;if(cat=='cl'&&CY.knows&&CY.knows({n}))f*=1.2;return Math.min(Math.round(mk*f),t.wealth)};
// ---- what you own that can be sold ----
const SHOPCAT={ring:'jw',band:'jw',jewelry:'jw',her:'jw',suit:'cl',groom:'cl'};
CY.sellable=function(){const c=crEns(),L=[];
 for(let q=1;q<=5;q++)if((c.wd[q]||0)>=.5)L.push({k:'w'+q,cat:'weed',q,n:crName(q),have:c.wd[q],mk:Math.round(CRZ.psale[q]/CRZ.pG*100)/100});
 const G=window.CRG||{};Object.keys((c.gear&&c.gear.own)||{}).forEach(k=>{const x=G[k];if(c.gear.own[k]&&x&&x.t!='cons')L.push({k:'g_'+k,cat:'gear',id:k,n:x.n,mk:x.p})});
 const W={};(c.wp||[]).forEach(k=>{const w=CRZ.wp[k];if(!w||W[k])return;W[k]=1;L.push({k:'p_'+k,cat:'wp',id:k,n:w.n,mk:w.p,cnt:(c.wp||[]).filter(x=>x==k).length})});
 const seen={};(S.inv||[]).forEach(id=>{if(seen[id])return;seen[id]=1;if(/^h[wx]/.test(id))return;const it=(typeof SHOP!='undefined'?SHOP:[]).find(x=>x[0]==id);if(!it||!(it[3]>0))return;
  const cat=SHOPCAT[it[1]]||(/^(gp_|nyk|jor|ck_)/.test(id)||['top','bot','shoe','cleat','gday'].includes(it[1])?'cl':null);if(!cat)return;L.push({k:'i_'+id,cat,id,n:it[2],mk:it[3]})});
 try{(carsEns()||[]).forEach(cr=>{const M=CY.car(cr.m);if(!M)return;const here=LR&&LR.city&&((LR.drive&&LR.drive.c===cr)||(S.car===cr.id&&S.carAt&&S.carAt!=='home'));if(here)return;
  L.push({k:'c_'+cr.id,cat:'car',id:cr.id,n:M[1],mk:Math.round(M[2]*.8*Math.max(.3,(cr.cond==null?100:cr.cond)/100))})})}catch(e){}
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
  if(!top)return talk('mate',q.n,t.weed||t.snitch?"That's mid. I'm not smoking that.":pick(["Nah, I don't smoke.","Not my thing.","Weed? Nah, I'm good."]),'sad',bk);
  if(g>t.gMax+1e-9)return talk('mate',q.n,`That's a lot. I'd only take ${t.gMax}g.`,'smug',[[`Sell ${t.gMax}g`,`ovHide();CY.sg=${t.gMax};CY.sellOffer(${px})`]].concat(bk));
  if(px>top+1e-9){const cnt=Math.floor(top);if(bad())return talk('mate',q.n,"You're wasting my time.",'angry',[['OK','ovHide();CY.untalk()']]);
   return cnt>=1&&px<=top*1.6?talk('mate',q.n,`${money(px)} a gram? Nah. I'd do ${money(cnt)} a gram.`,'smug',[[`Deal at ${money(cnt)}/g`,`ovHide();CY.sellOffer(${cnt})`]].concat(bk)):talk('mate',q.n,`${money(px)} a gram? You're crazy.`,'angry',bk)}
  return CY.sellWeed(q,x.q,g,px)}
 const val=CY.itemVal(q.n,x.k,x.mk,x.cat);
 if(!val)return talk('mate',q.n,pick(["Nah, I don't need that.","Not interested, sorry.","I'm good, thanks."]),'sad',bk);
 if(px>val){if(bad())return talk('mate',q.n,"You're wasting my time.",'angry',[['OK','ovHide();CY.untalk()']]);
  return val>=px*.3?talk('mate',q.n,`${money(px)}? I'd give you ${money(val)} for it.`,'smug',[[`Deal at ${money(val)}`,`ovHide();CY.sellOffer(${val})`]].concat(bk)):talk('mate',q.n,`${money(px)}? Way out of my budget.`,'sad',bk)}
 return CY.sellItem(q,x,px)};
CY.sellWeed=function(q,qq,g,px){const c=crEns();if((c.wd[qq]||0)+1e-9<g)return talk('mate',S.name,`You only have ${+(c.wd[qq]||0).toFixed(1)}g of that.`,'sad',[['OK','ovHide();CY.sellMenu()']]);
 const t=CY.trait(q.n),rev=Math.round(g*px),d8=(typeof cyD8=='function'?(cyD8(),(c.d8g||[])[qq]||0):0),real=Math.max(0,c.wd[qq]-d8),realSold=Math.min(g,real),d8Sold=g-realSold;
 c.wd[qq]=+(c.wd[qq]-g).toFixed(2);if(d8Sold>0&&c.d8g)c.d8g[qq]=+Math.max(0,c.d8g[qq]-d8Sold).toFixed(2);
 if(c.wst&&c.wst.sold)c.wst.sold[qq]=(c.wst.sold[qq]||0)+g;S.cash=(S.cash||0)+rev;
 if(c.led)Object.assign(c.led,{rev:(c.led.rev||0)+rev,cogs:(c.led.cogs||0)+g*((c.wcb||[])[qq]||0),g:(c.led.g||0)+g,n:(c.led.n||0)+1});
 const B=(S.cyWB=S.cyWB||{})[q.n]||(S.cyWB[q.n]={g:0,d:0,n:0});B.g=+(B.g+g).toFixed(1);B.d+=rev;B.n++;B.w=wkKey();if(t.snitch)B.sn=1;
 let rep=0;if(t.snitch&&realSold>0&&Math.random()<(CRZ.snitchRep==null?.6:CRZ.snitchRep)){c.inv2={w:(c.wn||0)+ri(1,2),o:'deal',t:q.n+', someone you sold to downtown, told the police you sold him cannabis. Detectives built a case for selling without a license.'};rep=1}
 c.ever=1;save();CY.lastSale={who:q.n,g,px,rev,rep,snitch:t.snitch};
 talk('mate',q.n,pick(['Bet. Pleasure.','Appreciate you. I know where to find you.','Say less.','Good looking out.']),'happy',[['💰 Sell something else','ovHide();CY.sellMenu()'],['👋 See you','ovHide();CY.untalk()']],`Sold ${g}g of ${crName(qq)} for ${money(rev)}.`)};
CY.sellItem=function(q,x,px){const c=crEns();let ok=1;
 if(x.cat=='gear'){if(!(c.gear.own||{})[x.id])ok=0;else{delete c.gear.own[x.id];if(c.gsel==x.id)c.gsel=Object.keys(c.gear.own).find(k=>c.gear.own[k])||null}}
 else if(x.cat=='wp'){const i=(c.wp||[]).indexOf(x.id);if(i<0)ok=0;else c.wp.splice(i,1)}
 else if(x.cat=='car'){const L=carsEns(),i=L.findIndex(cr=>cr.id==x.id);if(i<0)ok=0;else{L.splice(i,1);if(S.car==x.id){S.car=L.length?L[0].id:null;if(!L.length)S.carAt=null}}}
 else{const i=(S.inv||[]).indexOf(x.id);if(i<0)ok=0;else{S.inv.splice(i,1);if(!S.inv.includes(x.id))['top','bot','shoe','suit'].forEach(k=>{if(S[k]===x.id)S[k]=null});try{CY.redress&&CY.redress()}catch(e){}}}
 if(!ok)return talk('mate',S.name,"You don't have that anymore.",'sad',[['OK','ovHide();CY.sellMenu()']]);
 S.cash=(S.cash||0)+px;(S.cySold=S.cySold||[]).push([wkKey(),x.n,px,q.n]);if(S.cySold.length>60)S.cySold.splice(0,S.cySold.length-60);save();try{lrStat()}catch(e){}
 talk('mate',q.n,pick(['Pleasure doing business.','Nice. Thank you!','Deal. Appreciate it.']),'happy',[['💰 Sell something else','ovHide();CY.sellMenu()'],['👋 See you','ovHide();CY.untalk()']],`Sold the ${x.n} for ${money(px)}.`)};
})();
