// ===== 🏙️ THE CITY — what every door does (Tyler 2026-12-12, docs/city-street-spec.md) =====
// Every business uses the game's own systems: money (S.cash), the shop list + wardrobe (SHOP / S.inv / S.shoe), home upgrades (FY_HZI / S.hzi,
// same prices + happiness as 🏠 Home), the family dogs (S.fam.dogs), the crime system's weapons (CRZ.wp / S.cr.wp) and Green Leaf strains
// (CR_STR / S.cr.inv.p), the locker room's weight room + film (S.lwr / S.lfr), the hub's Play button, the phone's contacts and the dating code.
// New (nothing like it existed): shirts + pants (S.top / S.bot, worn with the Everyday fit), tattoos (S.tat), cars (S.cars / S.car).
// Goaty's Plus: Goaty's 5 cleats / 5 game-day shoes / 5 shirts / 5 pants + Nyke Lab 2/2/2/2 + Air Jortan 2/2/2/2 = 36 (Tyler, same day).
(()=>{
const CY=window.CY=window.CY||{};
const $$=id=>document.getElementById(id);
const money=n=>'$'+Math.round(n).toLocaleString();
const hx=c=>'#'+(c>>>0).toString(16).padStart(6,'0');
// ---------- catalogue ----------
// [id, brand, cat, name, price, main, accent, extra]  cat: cleat | gday | top | bot.  extra: shoes 1 = high top; tops a design
const GP=[
 ['gp_g_c1','g','cleat',"Goaty's G.O.A.T. Cleat · Galaxy",2800,0x2a1b5e,0x00e5ff],['gp_g_c2','g','cleat',"Goaty's G.O.A.T. Cleat · Lava",2800,0x1b1b1b,0xff3d00],
 ['gp_g_c3','g','cleat',"Goaty's Turbo Cleat · Ice Mint",3200,0xb9f6ca,0x00695c],['gp_g_c4','g','cleat',"Goaty's Turbo Cleat · Gold Chrome",4500,0xd4af37,0x111111],
 ['gp_g_c5','g','cleat',"Goaty's Horns Cleat · Toxic",3600,0x76ff03,0x6a1b9a],
 ['gp_g_d1','g','gday',"Goaty's Tunnel Runner · Cotton Candy",1900,0xf8bbd0,0x81d4fa],['gp_g_d2','g','gday',"Goaty's Tunnel Runner · Midnight Aurora",1900,0x0d1b3e,0x69f0ae],
 ['gp_g_d3','g','gday',"Goaty's Hightop · Sunset",2400,0xff8f00,0xd81b60,1],['gp_g_d4','g','gday',"Goaty's Hightop · Arctic Camo",2400,0xeceff1,0x78909c,1],
 ['gp_g_d5','g','gday',"Goaty's Slip-On · Royal Velvet",1200,0x4a148c,0xffd600],
 ['gp_g_t1','g','top',"Goaty's Logo Tee · Electric Purple",450,0x7c4dff,0xffffff,'logo'],['gp_g_t2','g','top',"Goaty's Split Tee · Lava/Black",520,0x111111,0xff3d00,'split'],
 ['gp_g_t3','g','top',"Goaty's Stripe Tee · Ice Mint",480,0xb9f6ca,0x00695c,'stripe'],['gp_g_t4','g','top',"Goaty's Chrome Hoodie · Gold",900,0xd4af37,0x111111,'band'],
 ['gp_g_t5','g','top',"Goaty's Galaxy Tee · Nebula",650,0x1a237e,0xff4081,'logo'],
 ['gp_g_b1','g','bot',"Goaty's Joggers · Charcoal/Neon",380,0x37474f,0x76ff03],['gp_g_b2','g','bot',"Goaty's Joggers · Cream",380,0xefe6d2,0x8d6e63],
 ['gp_g_b3','g','bot',"Goaty's Cargo · Desert Camo",520,0xb59f75,0x6d5d3f],['gp_g_b4','g','bot',"Goaty's Track Pants · Royal/Gold",460,0x1a237e,0xffd600],
 ['gp_g_b5','g','bot',"Goaty's Velvet Pants · Crimson",700,0x8e0000,0x111111],
 ['gp_n_c1','n','cleat','Nyke Lab Vapor Cleat · Volt',3000,0xdfff00,0x111111],['gp_n_c2','n','cleat','Nyke Lab Vapor Cleat · White/Red',3000,0xffffff,0xe53935],
 ['gp_n_d1','n','gday','Nyke Lab Max Runner · Black/White',1700,0x111111,0xffffff],['gp_n_d2','n','gday','Nyke Lab Max Runner · Triple White',1700,0xf5f5f5,0xcfcfcf],
 ['gp_n_t1','n','top','Nyke Lab Dri Tee · Black',380,0x111111,0xffffff,'stripe'],['gp_n_t2','n','top','Nyke Lab Tech Hoodie · Grey',750,0x9e9e9e,0x212121,'band'],
 ['gp_n_b1','n','bot','Nyke Lab Tech Joggers · Black',420,0x1b1b1b,0xffffff],['gp_n_b2','n','bot','Nyke Lab Track Pants · Navy',400,0x1a237e,0xffffff],
 ['gp_a_c1','a','cleat','Air Jortan Cleat · Bred',3400,0x111111,0xd50000],['gp_a_c2','a','cleat','Air Jortan Cleat · Royal',3400,0x1565c0,0x111111],
 ['gp_a_d1','a','gday','Air Jortan Retro High · Chicago',2100,0xffffff,0xd50000,1],['gp_a_d2','a','gday','Air Jortan Retro High · Shadow',2100,0x616161,0x111111,1],
 ['gp_a_t1','a','top','Air Jortan Flight Tee · Red',420,0xd50000,0x111111,'logo'],['gp_a_t2','a','top','Air Jortan Warm-Up Jacket · Black',820,0x111111,0xd50000,'band'],
 ['gp_a_b1','a','bot','Air Jortan Fleece Pants · Grey',430,0x9e9e9e,0x111111],['gp_a_b2','a','bot','Air Jortan Nylon Pants · Black/Red',450,0x111111,0xd50000]];
const BRN={g:"Goaty's",n:'Nyke Lab',a:'Air Jortan'},CATN={cleat:'🏈 Cleats',gday:'👟 Game-day shoes',top:'👕 Shirts',bot:'👖 Pants'};
// Nyk and Jorton: their own stores, first generation only (the existing cleats + the "1" line)
const NYK=[['ft_nyk',null],['ny_l1a','Nyk Lowcut 1 · OG Black/Volt',900,0x1b1b1b,0x8cff3a],['ny_l1b','Nyk Lowcut 1 · Triple White',900,0xf5f5f5,0xbdbdbd],['ny_l1c','Nyk Lowcut 1 · University Blue',950,0x64b5f6,0xffffff],['ny_l1d','Nyk Lowcut 1 · Infrared',950,0x424242,0xff1744],['ny_l1e','Nyk Lowcut 1 · Sail/Gum',1000,0xf3ead3,0x8d6e63]];
const JOR=[['ft_jorton',null],['jt_1a','Jorton 1 · Bred',1100,0x111111,0xd0001e,1],['jt_1b','Jorton 1 · Royal',1100,0x1565c0,0x111111,1],['jt_1c','Jorton 1 · Chicago',1150,0xffffff,0xd0001e,1],['jt_1d','Jorton 1 · Shadow Grey',1100,0x757575,0x111111,1],['jt_1e','Jorton 1 · Pine Green',1150,0x1b5e20,0xffffff,1]];
CY.GP=GP;CY.NYK=NYK;CY.JOR=JOR;
// into the game's own SHOP list (so owns(), the wardrobe and save/load treat them like everything else); kept out of the phone shop's tabs
try{GP.forEach(x=>{const cat=x[2]=='top'?'ctop':x[2]=='bot'?'cbot':'cfoot';SHOP.push([x[0],cat,x[3],x[4],x[4],0,{city:'goaty',brand:x[1],kind:x[2]}]);if(cat=='cfoot')FTC[x[0]]=[x[5],x[6],x[7]?1:0]});
 NYK.concat(JOR).forEach(x=>{if(!x[1])return;SHOP.push([x[0],'cfoot',x[1],x[2],x[2],0,{city:x[0].startsWith('ny')?'nyk':'jorton',kind:'gday'}]);FTC[x[0]]=[x[3],x[4],x[5]?0:0]})}catch(e){console.warn('city shop items',e)}
// the city's shoes show up in 👟 Footwear like every other pair
(()=>{try{const _f=window.ftOpts;window.ftOpts=function(){const o=_f.apply(this,arguments);try{SHOP.filter(x=>x[1]=='cfoot'&&owns(x[0])).forEach(x=>{if(!o.some(q=>q[0]==x[0]))o.push([x[0],'👟 '+x[2]])})}catch(e){}return o}}catch(e){}})();
// ---------- shirts + pants on the Everyday fit ----------
const TOP=id=>{const x=GP.find(q=>q[0]==id&&q[2]=='top');return x?{c:x[5],t:x[6],d:x[7]||'logo',b:x[1]}:null};
const BOT=id=>{const x=GP.find(q=>q[0]==id&&q[2]=='bot');return x?{c:x[5],t:x[6]}:null};
CY.TOP=TOP;CY.BOT=BOT;
(()=>{try{const _o=outfitM;outfitM=function(id){const t=S&&TOP(S.top),b=S&&BOT(S.bot);if(id!='cas'||(!t&&!b))return _o.apply(this,arguments);
 const A={...(AP()||{})};const m=mk3({nc:'#ffffff',hc:'#eeeeee',...DJ(),c1:t?hx(t.c):'#2b2b2b',c2:b?hx(b.t):'#ffffff',d:0,pc:b?hx(b.c):'#3a3a44'},1.2,0,{nm:'',num:''},{...A,fem:0},1);
 try{if(t){const T=t.t;if(t.d=='stripe'){bx(.82,.12,.52,T,0,1.62,0,m);bx(.82,.12,.52,T,0,1.38,0,m)}else if(t.d=='split')bx(.41,.8,.52,T,.2,1.5,0,m);else if(t.d=='band'){bx(.84,.18,.54,T,0,1.14,0,m);bx(.3,.28,.03,T,0,1.62,-.27,m)}else{bx(.3,.3,.03,T,0,1.6,-.27,m);bx(.12,.1,.035,T,-.09,1.79,-.27,m);bx(.12,.1,.035,T,.09,1.79,-.27,m)}
  m.A.forEach(a=>bx(.28,.13,.32,T,0,-.6,0,a))}}catch(e){}
 try{fitExtras(m,id)}catch(e){}return m};window.outfitM=outfitM}catch(e){console.warn('city outfit',e)}})();
// wardrobe: 👕 Shirts and 👖 Pants sections next to Outfits / Headwear / Footwear
window.cyWrSet=function(slot,id){S[slot]=id||'';save();try{if(LR&&LR.pm){LR.pm.__fx=null;lrOutfit(LR.home||LR.city?'cas':(LR.ev||LR.studio||LR.pot)?'ev':'lock')}}catch(e){}WRSEC=slot;wardV()};
(()=>{try{const _w=wardV;wardV=function(tab,from){if(from!=null)WRFROM=from;let r;
  if(WRSEC=='top'||WRSEC=='bot'){const sl=WRSEC,L=GP.filter(x=>x[2]==sl&&owns(x[0])),cur=S[sl]||'';
   const secs=[['fit','👕 Outfits'],['head','🧢 Headwear'],['foot','👟 Footwear'],['top','👕 Shirts'],['bot','👖 Pants']].map(([k,n])=>`<button class="${k==WRSEC?'':'g'}" style="flex:1;padding:10px 4px;font-size:13px" onclick="wrSec('${k}')">${n}</button>`).join('');
   const body=[['','🚫 Plain ('+(sl=='top'?'black tee':'grey joggers')+')']].concat(L.map(x=>[x[0],x[3]])).map(([id,n])=>`<div class=row style="font-size:16px;gap:6px"><span style="flex:1">${n}${cur==id?' <b style="color:#7bed9f">✔ Equipped</b>':''}</span>${cur==id?'':`<button class=g style="width:auto;flex:none" onclick="cyWrSet('${sl}','${id}')">Wear</button>`}</div>`).join('');
   const html=`<h2>${sl=='top'?'👕 Shirts':'👖 Pants'}</h2><div class=row style="gap:4px;flex-wrap:wrap">${secs}</div><div class=card><small>Worn with your 👕 Everyday fit (home and around town). Buy more at Goaty's Plus downtown.</small></div><div class=card>${body}</div>`;
   if(WRFROM=='walk'){ovShow(html+`<button class=g onclick="ovHide()">Done</button>`)}else{ui.style.display='block';ui.innerHTML=`<div>${html}<button class=g onclick="hub()">Back</button></div>`;ui.scrollTop=0}return}
  r=_w.apply(this,arguments);
  try{document.querySelectorAll('[onclick="wrSec(\'foot\')"]').forEach(f=>{const row=f.parentNode;if(row&&!row.querySelector('[onclick="wrSec(\'top\')"]')){row.style.flexWrap='wrap';const sb=[...row.children].filter(x=>x.tagName=='BUTTON'),mo=fn=>{const c={};sb.forEach(x=>{const k=fn(x);c[k]=(c[k]||0)+1});return Object.keys(c).sort((a,b)=>c[b]-c[a])[0]||''};const cl=mo(x=>x.className||'').replace(/"/g,''),st=mo(x=>x.getAttribute('style')||'').replace(/"/g,"'");row.insertAdjacentHTML('beforeend',`<button class="${cl}" style="${st}" onclick="wrSec('top')">👕 Shirts</button><button class="${cl}" style="${st}" onclick="wrSec('bot')">👖 Pants</button>`)}})}catch(e){}
  return r};window.wardV=wardV}catch(e){console.warn('city wardrobe',e)}})();
// ---------- tattoos (new): designs, body spots, they stay on you ----------
const TAT=[['tribal','Tribal band',600,[0x111111,0x111111]],['rose','Rose',800,[0xc62828,0x2e7d32]],['stars','Stars',500,[0x1a237e,0x283593]],['flames','Flames',900,[0xff6d00,0xd50000]],['skull','Skull',850,[0xf5f5f5,0x111111]],['cross','Cross',450,[0x111111,0x424242]],['num','Your number',700,[0x111111,0xffd600]]];
const SPOT=[['lfa','Left forearm',1],['rfa','Right forearm',1],['lh','Left hand',.6],['rh','Right hand',.6],['nk','Neck',.8],['fc','Face',1.4]];
CY.TAT=TAT;CY.SPOT=SPOT;
function tatDraw(m,list,cas){if(!m||!m.A||m.camo)return;if(Array.isArray(m.__tat))m.__tat.forEach(o=>{try{o.parent&&o.parent.remove(o)}catch(e){}});m.__tat=[];if(!list||!list.length)return;
 const add=(w,h,d,c,x,y,z,p)=>{const o=bx(w,h,d,c,x,y,z,p);if(o)m.__tat.push(o);return o};
 const sk=(()=>{try{return SK[(AP()||{}).sk]||0xd9a066}catch(e){return 0xd9a066}})();
 const arms=list.some(t=>t.s=='lfa'||t.s=='rfa');if(arms&&cas)m.A.forEach(a=>add(.275,.46,.315,sk,0,-.53,0,a));   // short sleeves so the ink shows
 list.forEach(t=>{const D=TAT.find(q=>q[0]==t.d);if(!D)return;const[c1,c2]=D[3];
  const fa=i=>{const a=m.A[i],sx=i?1:-1;if(!a)return;if(!cas)return;
   if(t.d=='tribal'){add(.29,.07,.33,c1,0,-.42,0,a);add(.29,.05,.33,c1,0,-.55,0,a)}else if(t.d=='stars'){[-.38,-.5,-.62].forEach((y,k)=>add(.02,.07,.07,c1,sx*.145,y,(k-1)*.07,a))}
   else{add(.022,.2,.16,c1,sx*.145,-.5,0,a);add(.024,.08,.08,c2,sx*.147,-.5,0,a)}};
  const hand=i=>{const a=m.A[i],sx=i?1:-1;if(!a)return;add(.022,.08,.1,c1,sx*.137,-.86,0,a);add(.024,.04,.04,c2,sx*.139,-.86,0,a)};
  if(t.s=='lfa')fa(0);if(t.s=='rfa')fa(1);if(t.s=='lh')hand(0);if(t.s=='rh')hand(1);
  if(t.s=='nk'){add(.03,.12,.1,c1,.105,1.98,0,m);add(.032,.05,.05,c2,.107,1.98,0,m)}
  if(t.s=='fc'){add(.06,.06,.02,c1,-.17,2.3,-.315,m);if(t.d!='stars'&&t.d!='cross')add(.03,.03,.022,c2,-.17,2.3,-.316,m)}})}
CY.tatDraw=tatDraw;
(()=>{try{const _f=fitExtras;window.fitExtras=function(m,id){const r=_f.apply(this,arguments);try{const L=(CY.tatPrev||S.tat||[]);const tag=JSON.stringify(L)+'|'+(id||'');if(m&&m.__tt!==tag){m.__tt=tag;tatDraw(m,L,id=='cas'||!id)}}catch(e){}return r};fitExtras=window.fitExtras}catch(e){console.warn('city tattoo hook',e)}})();
// ---------- dogs: two more breeds, owned dogs live at your place ----------
try{if(!FY_DOG.includes('Labrador Retriever'))FY_DOG.push('Labrador Retriever');if(!FY_DOG.includes('Dalmatian'))FY_DOG.push('Dalmatian');DOGC['Labrador Retriever']=['#d9b25a',1];DOGC['Dalmatian']=['#f4f4f4',1]}catch(e){}
(()=>{try{const _d=dogM;dogM=function(b,x,z){const G=_d.apply(this,arguments);try{if(b=='Dalmatian'){const s=1;[[.12,.7,.2],[-.15,.68,-.1],[.18,.66,-.35],[-.1,.72,.3],[.05,.9,.7],[-.2,.5,.0]].forEach(([a,y,c])=>bx(.12*s,.1*s,.12*s,0x111111,a*s*1.05,y*s,c*s,G))}}catch(e){}return G};window.dogM=dogM}catch(e){}})();
const DOGP={'Cairn Terrier':1400,'Dachshund':1500,'Labrador Retriever':1800,'Dalmatian':1900,'Corgi':2200,'Pit Bull':1100,'Bulldog':3200,'German Shepherd':2000,'Great Dane':2400,'Standard Poodle':2100,'Golden Retriever':1900,'Siberian Husky':1700,'French Bulldog':3500};
CY.DOGP=DOGP;
// ---------- cars (new): own them, drive them, fuel + condition ----------
const CARS=[['rust','Rustbucket Sedan',4500,0x8d6e63,'sedan',14,45],['hatch','Commuter Hatch',18000,0x1e88e5,'hatch',16,50],['pick','Ranchhand Pickup',42000,0xc62828,'truck',16,80],
 ['suv','Summit SUV',68000,0x37474f,'suv',17,85],['coupe','Thunderhorse Coupe',95000,0xffd600,'coupe',21,70],['exec','Baron Executive',160000,0x111111,'sedan',20,90],
 ['gt','Hyperion GT',420000,0xff3d00,'super',26,110],['royale','Phantasm Royale',650000,0xf5f5f5,'limo',19,120]];   // [id,name,price,colour,body,top speed,tank fill $]
CY.CARS=CARS;CY.car=id=>CARS.find(c=>c[0]==id);
const PAINT=[['Factory',null],['Midnight Black',0x111111],['Pearl White',0xf5f5f5],['Candy Red',0xc62828],['Electric Blue',0x1565c0],['Lime',0x76ff03],['Purple Haze',0x6a1b9a],['Gold Flake',0xd4af37],['Goaty Teal',0x00bfa5]];
const RIMS=[['std','Standard',0],['blk','Black',900],['chr','Chrome',1800],['gld','Gold',3500]];
CY.PAINT=PAINT;CY.RIMS=RIMS;
const carsEns=()=>{S.cars=S.cars||[];return S.cars};CY.carsEns=carsEns;
CY.myCar=()=>{const L=carsEns();return L.find(c=>c.id==S.car)||L[0]||null};
CY.carModel=function(c,o){o=o||{};const M=CY.car(c.m)||CARS[0],col=c.c!=null?c.c:M[3],kind=M[4],G=new T3.Group();const k=1.35;
 const B=(w,h,d,cc,x,y,z)=>bx(w*k,h*k,d*k,cc,x*k,y*k,z*k,G);const rim=c.rim=='chr'?0xe0e0e0:c.rim=='gld'?0xd4af37:c.rim=='blk'?0x111111:0x9e9e9e,gl=c.tint?0x1b1b1b:0x8fb8d8;
 const L=kind=='limo'?5.6:kind=='truck'?4.8:kind=='hatch'?3.8:4.4,lowr=kind=='super'?-.12:0,tall=kind=='suv'||kind=='truck'?.25:0;
 B(2,.7+tall,L,col,0,.72+lowr+tall/2,0);
 if(kind=='truck'){B(1.9,.8,1.9,col,0,1.45+tall,.6);B(1.7,.55,.05,gl,0,1.5+tall,1.56);B(1.9,.15,2.2,0x263238,0,1.12+tall,-1.2)}
 else{const cl=kind=='super'?1.9:kind=='coupe'?2:kind=='hatch'?2.2:kind=='limo'?3.4:2.4;B(1.82,.62+tall*.6,cl,col,0,1.38+lowr+tall,kind=='hatch'?-.3:-.15);B(1.7,.5,.05,gl,0,1.4+lowr+tall,cl/2-.15+(kind=='hatch'?-.3:0)+.03);B(1.7,.48,.05,gl,0,1.4+lowr+tall,-cl/2-.15+(kind=='hatch'?-.3:0)-.03);B(.05,.42,cl-.5,gl,.92,1.4+lowr+tall,-.15);B(.05,.42,cl-.5,gl,-.92,1.4+lowr+tall,-.15)}
 if(kind=='super'){B(2,.1,.5,0x111111,0,1.25,-L/2+.25);B(.1,.3,.1,0x111111,.7,1.1,-L/2+.3);B(.1,.3,.1,0x111111,-.7,1.1,-L/2+.3)}
 [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>{B(.32,.72,.72,0x111111,a*.96,.36,b*(L/2-.8));B(.34,.36,.36,rim,a*.97,.36,b*(L/2-.8))});
 B(.45,.16,.05,0xfff59d,-.62,.82+lowr,L/2+.01);B(.45,.16,.05,0xfff59d,.62,.82+lowr,L/2+.01);B(.45,.14,.05,0xe53935,-.62,.85+lowr,-L/2-.01);B(.45,.14,.05,0xe53935,.62,.85+lowr,-L/2-.01);
 try{mrgM(G)}catch(e){}G.len=L*k;G.wid=2*k;return G};
// ---------- the store sheet: a panel at the bottom, the street still behind it ----------
const CSS=`<style>#cysh{position:fixed;left:0;right:0;bottom:0;max-height:62vh;overflow:auto;background:rgba(14,16,24,.96);color:#fff;border-top:3px solid #000;border-radius:18px 18px 0 0;z-index:40;padding:10px 12px calc(12px + env(safe-area-inset-bottom,0px));font:15px system-ui,sans-serif;box-shadow:0 -8px 30px #0009}@media (orientation:portrait){#cysh{max-height:50vh}}@media (orientation:landscape){#cysh{left:auto;top:0;width:min(54vw,480px);max-height:none;border-radius:18px 0 0 18px;border-top:0;border-left:3px solid #000;padding-top:calc(8px + env(safe-area-inset-top,0px))}}
#cysh h3{margin:2px 0 6px;font:900 21px Impact,'Arial Black',system-ui;letter-spacing:.5px;display:flex;align-items:center;gap:8px}#cysh .x{margin-left:auto;flex:none;width:auto;padding:6px 12px;background:#c62828;color:#fff;border:2px solid #000;border-radius:10px;font-weight:800}
#cysh .tb{display:flex;gap:6px;flex-wrap:wrap;margin:4px 0 8px}#cysh .tb button{flex:1 1 auto;width:auto;padding:7px 9px;font-size:13px;border-radius:10px;border:2px solid #000;background:#37474f;color:#fff}#cysh .tb button.on{background:#ffd600;color:#000}
#cysh .it{display:flex;align-items:center;gap:8px;padding:7px 4px;border-bottom:1px solid #ffffff1a}#cysh .it .sw{flex:none;width:30px;height:30px;border-radius:8px;border:2px solid #000}#cysh .it span{flex:1}#cysh .it small{color:#b0bec5}
#cysh .it button{flex:none;width:auto;padding:6px 10px;font-size:13px;border-radius:10px;border:2px solid #000;background:#2e7d32;color:#fff;font-weight:700}#cysh .it button.g2{background:#455a64}#cysh .it button.dim{opacity:.45}
#cysh .note{color:#b0bec5;font-size:13px;margin:4px 0}</style>`;
CY.sheet=function(title,body,o){o=o||{};try{const L=LR;if(L&&L.city&&!L.drive&&!CY.shOpen&&!L.hcamIn){const p=L.p;p.ry=p.x<CY.cx(p.z)?-Math.PI/2:Math.PI/2;L.pm.rotation.y=p.ry;L.tg=null;CY.cp=null}}catch(e){}let el=$$('cysh');if(!el){el=document.createElement('div');el.id='cysh';($$('lrw')||document.body).appendChild(el)}
 el.innerHTML=CSS+`<h3>${title}<button class=x onclick="cyClose()">✕ Leave</button></h3><div class=note>💵 ${money(S.cash||0)}${o.sub?' · '+o.sub:''}</div>`+body;el.style.display='block';CY.shOpen=o.id||1;try{lrStat()}catch(e){}};
window.cyClose=function(){const el=$$('cysh');if(el){el.style.display='none';el.innerHTML=''}CY.shOpen=null;CY.prevEnd();try{lrStat()}catch(e){}};
const sw=c=>`<div class=sw style="background:${hx(c)}"></div>`;
// preview: wear it on the street for a moment, the camera comes round to your front
CY.prev=function(slot,id){CY.prv=CY.prv||{shoe:S.shoe,top:S.top,bot:S.bot,tat:null};if(slot=='tat'){CY.tatPrev=(S.tat||[]).concat([id])}else S[slot]=id;CY.front=1;CY.redress()};
CY.prevEnd=function(){if(CY.prv){S.shoe=CY.prv.shoe;S.top=CY.prv.top;S.bot=CY.prv.bot;CY.prv=null}CY.tatPrev=null;CY.front=0;CY.redress()};
CY.redress=function(){try{if(LR&&LR.pm){LR.pm.__fx=null;LR.pm.__tt=null;lrOutfit('cas')}}catch(e){}};
const pay=(p,what)=>{if((S.cash||0)<p){crToastS('Not enough cash for '+what+'.');return false}S.cash-=p;return true};
const crToastS=t=>{try{crToast(t)}catch(e){HM=t}};
CY.toast=crToastS;
// ---- Goaty's Plus ----
let GPB='g',GPC='cleat';
CY.goaty=function(b,c){if(b)GPB=b;if(c)GPC=c;const L=GP.filter(x=>x[1]==GPB&&x[2]==GPC);
 const tb1=Object.keys(BRN).map(k=>`<button class="${k==GPB?'on':''}" onclick="CY.goaty('${k}')">${BRN[k]}${k=='g'?' ★':''}</button>`).join(''),tb2=Object.keys(CATN).map(k=>`<button class="${k==GPC?'on':''}" onclick="CY.goaty(null,'${k}')">${CATN[k]}</button>`).join('');
 const slot=GPC=='top'?'top':GPC=='bot'?'bot':'shoe';
 const rows=L.map(x=>{const own=owns(x[0]),on=S[slot]==x[0]&&!CY.prv;return `<div class=it>${sw(x[5])}<span>${x[3]}<br><small>${money(x[4])}${own?' · ✔ yours':''}</small></span><button class=g2 onclick="CY.prev('${slot}','${x[0]}');CY.goaty()">👀 Try on</button>${own?(on?'<button class=dim>Wearing</button>':`<button onclick="CY.wear('${slot}','${x[0]}');CY.goaty()">Wear</button>`):`<button onclick="CY.buyItem('${x[0]}','${slot}');CY.goaty()">Buy</button>`}</div>`}).join('');
 CY.sheet("🐐 GOATY'S PLUS",`<div class=tb>${tb1}</div><div class=tb>${tb2}</div>${CY.bossBtn('goat_ap')}${rows}<div class=note>Goaty's is the house brand (20 pieces). Nyke Lab and Air Jortan: a small selection. Bought items go to 👕 Clothing and stay yours.</div>`,{id:'goaty',sub:BRN[GPB]})};
CY.wear=function(slot,id){CY.prv=null;CY.tatPrev=null;S[slot]=id;save();CY.redress()};
CY.buyItem=function(id,slot){const it=SHOP.find(x=>x[0]==id);if(!it||owns(id))return;if(!pay(it[3],it[2]))return;(S.inv=S.inv||[]).push(id);CY.prv=null;CY.tatPrev=null;S[slot]=id;save();CY.redress();crToastS('🛍️ '+it[2]+' — yours. Wearing it now.')};
// the owner's office is upstairs (m335)
CY.bossBtn=function(id){try{const w=boWhy(id),n=celBy(BOWN[id].cel).n;return `<div class=it><span>🏢 ${n}'s office<br><small>${w?'🔒 '+w:'Upstairs. Talk about a deal.'}</small></span>${w?'':`<button onclick="brOffice('${id}','city')">Go up</button>`}</div>`}catch(e){return ''}};
// ---- Nyk / Jorton ----
CY.kicks=function(which){const L=(which=='nyk'?NYK:JOR).map(x=>x[1]?{id:x[0],n:x[1],p:x[2],c:x[3]}:(()=>{const s=SHOP.find(q=>q[0]==x[0]);const C=FTC[x[0]]||[0x999999];return s?{id:s[0],n:s[2],p:s[3],c:C[0]}:null})()).filter(Boolean);
 const rows=L.map(x=>{const own=owns(x.id),on=S.shoe==x.id&&!CY.prv;return `<div class=it>${sw(x.c)}<span>${x.n}<br><small>${money(x.p)}${own?' · ✔ yours':''}</small></span><button class=g2 onclick="CY.prev('shoe','${x.id}');CY.kicks('${which}')">👀 Try on</button>${own?(on?'<button class=dim>Wearing</button>':`<button onclick="CY.wear('shoe','${x.id}');CY.kicks('${which}')">Wear</button>`):`<button onclick="CY.buyItem('${x.id}','shoe');CY.kicks('${which}')">Buy</button>`}</div>`}).join('');
 CY.sheet(which=='nyk'?'⚡ NYK':'⭐ JORTON',(which=='nyk'?'':CY.bossBtn('jorton'))+rows+`<div class=note>First generation only. ${which=='nyk'?'The Lowcut 1 line + Nyk speed cleats.':'The Jorton 1 line + Jorton game cleats.'} Wear them from 👟 Footwear any time.</div>`,{id:which})};
// ---- Home Store (the same home upgrades, prices and happiness as 🏠 Home) ----
CY.homeStore=function(){const H=hzEns(),sz=H[5],own=S.hzi||[];
 const rows=FY_HZI.map(it=>{const have=own.includes(it[0]),fits=sz>=it[4];return `<div class=it><span>${it[1]}<br><small>${money(it[2])} · happiness +${it[3]}${it[5]?' · +'+it[5]+' training pts a season':''}${!fits?' · needs a bigger place':''}${have?' · ✔ at your place':''}</small></span>${have?'<button class=dim>Owned</button>':`<button onclick="CY.hzBuy('${it[0]}')">Buy</button>`}</div>`}).join('');
 CY.sheet('🏠 HOME STORE',rows+`<div class=note>Delivered to ${H[1]}. Same items as 🏠 Home on your phone (they are the same list).</div>`,{id:'home'})};
CY.hzBuy=function(id){const it=FY_HZI.find(x=>x[0]==id);if(!it||(S.hzi||[]).includes(id))return CY.homeStore();if(!pay(it[2],it[1]))return CY.homeStore();(S.hzi=S.hzi||[]).push(id);hapAdd(it[3]);save();crToastS('🏠 '+it[1]+' — delivered to your place.');CY.homeStore()};
// ---- Weapon Store (the crime system's weapons) ----
CY.weapons=function(){if(typeof crOn=='function'&&!crOn())return CY.sheet('🎯 WEAPON STORE','<div class=note>Closed. Crime is turned off in ⚙️ Settings.</div>',{id:'weapon'});const c=crEns();
 const rows=Object.keys(CRZ.wp).map(k=>{const w=CRZ.wp[k];return `<div class=it><span>${w.n}<br><small>${money(w.p)} · you own ${c.wp.filter(x=>x==k).length}</small></span><button onclick="CY.wpBuy('${k}')">Buy</button></div>`}).join('');
 CY.sheet('🎯 WEAPON STORE',rows+'<div class=note>Fictional game items. They go in your stash, same as the phone dealer.</div>',{id:'weapon'})};
CY.wpBuy=function(k){const c=crEns(),w=CRZ.wp[k];if(!w||!pay(w.p,w.n))return CY.weapons();c.wp.push(k);save();crToastS('🎯 '+w.n+' bought.');CY.weapons()};
// ---- Smoke Shop (Green Leaf strains; Delta 8 in states where weed isn't legal — Tyler: "Same brand, just a Delta eight strand") ----
CY.smoke=function(){if(typeof crOn=='function'&&!crOn())return CY.sheet('🌿 SMOKE SHOP','<div class=note>Closed. Crime is turned off in ⚙️ Settings.</div>',{id:'smoke'});
 const c=crEns(),st=crSt(),lg=crLegal(st);cyD8();
 const rows=[1,2,3,4,5].map(q=>{const S_=CR_STR[q];return `<div class=it>${sw(parseInt(S_.c.slice(1),16))}<span>${S_.n}${lg?'':' · Delta 8'}<br><small>${money(CRZ.psale[q])} · 5g · ${'★'.repeat(q)} · on hand ${+(c.wd[q]||0).toFixed(1)}g</small></span><button onclick="CY.smBuy(${q})">Buy</button></div>`}).join('');
 CY.sheet('🌿 SMOKE SHOP',`<div class=note>${lg?'Weed is legal in '+st+'. Same Green Leaf strains you order on your phone, 5g at the same price.':'Weed is not legal in '+st+', so this shop sells the same Green Leaf strains as Delta 8 (legal here, about the same strength).'}</div>${rows}<div class=note>It goes in your stash with everything else. Smoke it from 📱 Phone like always. It shows up on drug tests the same way.</div>`,{id:'smoke'})};
// Delta 8 bought here is legal to carry: c.d8g[q] = grams of c.wd[q] that are Delta 8 (never more than what you still have)
window.cyD8=function(){const c=crEns();c.d8g=c.d8g||[0,0,0,0,0,0];let t=0;for(let q=1;q<=5;q++){c.d8g[q]=Math.max(0,Math.min(c.d8g[q]||0,c.wd[q]||0));t+=c.d8g[q]}return t};
CY.smBuy=function(q){const c=crEns(),lg=crLegal(crSt()),p=CRZ.psale[q];if(!pay(p,CR_STR[q].n))return CY.smoke();
 crAddG(q,5,p);c.led.cost+=p;c.ever=1;if(!lg){cyD8();c.d8g[q]+=5}save();crToastS('🌿 '+CR_STR[q].n+(lg?'':' (Delta 8)')+' · 5g in your stash');CY.smoke()};
// ---- Tattoo Shop ----
let TSP='lfa';
CY.tattoo=function(sp){if(sp)TSP=sp;const mine=S.tat||[];
 const tb=SPOT.map(s=>`<button class="${s[0]==TSP?'on':''}" onclick="CY.tattoo('${s[0]}')">${s[1]}${mine.some(t=>t.s==s[0])?' ✔':''}</button>`).join('');
 const sp_=SPOT.find(s=>s[0]==TSP),cur=mine.find(t=>t.s==TSP);
 const rows=TAT.map(d=>{const p=Math.round(d[2]*sp_[2]/50)*50;return `<div class=it>${sw(d[3][0])}<span>${d[1]}<br><small>${money(p)}${cur&&cur.d==d[0]?' · ✔ on you':''}</small></span><button class=g2 onclick="CY.prev('tat',{d:'${d[0]}',s:'${TSP}'});CY.tattoo()">👀 Preview</button>${cur&&cur.d==d[0]?'<button class=dim>Inked</button>':`<button onclick="CY.tatBuy('${d[0]}',${p})">Ink it</button>`}</div>`}).join('');
 CY.sheet('🖋️ TATTOO SHOP',`<div class=tb>${tb}</div>${cur?`<div class=it><span>On your ${sp_[1].toLowerCase()}: ${TAT.find(q=>q[0]==cur.d)[1]}</span><button class=g2 onclick="CY.tatOff()">Laser off · $500</button></div>`:''}${rows}<div class=note>Forearm ink shows with short sleeves (your Everyday fit). It stays on you everywhere.</div>`,{id:'tattoo'})};
CY.tatBuy=function(d,p){const n=TAT.find(q=>q[0]==d)[1];if(!pay(p,n+' tattoo'))return CY.tattoo();S.tat=(S.tat||[]).filter(t=>t.s!=TSP);S.tat.push({d,s:TSP});CY.tatPrev=null;CY.front=1;save();CY.redress();crToastS('🖋️ '+n+' — inked.');CY.tattoo()};
CY.tatOff=function(){if(!pay(500,'laser removal'))return CY.tattoo();S.tat=(S.tat||[]).filter(t=>t.s!=TSP);save();CY.redress();CY.tattoo()};
// ---- Pet Store ----
CY.pets=function(){const F=famEns(),mine=(F.dogs||[]).filter(d=>d.own);
 const rows=FY_DOG.map(b=>{const p=Math.round((DOGP[b]||1800)*1.1/50)*50;return `<div class=it>${sw(parseInt((DOGC[b]||['#8a6a4a'])[0].slice(1),16))}<span>${b}<br><small>${money(p)} · comes with a bed, a bowl and shots</small></span><button class=g2 onclick="CY.petPrev('${b}')">👀 Meet</button><button onclick="CY.petBuy('${b}',${p})">Adopt</button></div>`}).join('');
 CY.sheet('🐾 PET STORE',(mine.length?`<div class=note>Your dogs: ${mine.map(d=>d.n+' ('+d.b+')').join(', ')}. They live at your place.</div>`:'')+rows+'<div class=note>A dog you adopt here lives with you, wherever you live.</div>',{id:'pet'})};
CY.petPrev=function(b){try{if(CY.pdog){PL.remove(CY.pdog);CY.pdog=null}const p=LR.p;CY.pdog=dogM(b,p.x+1.6,p.z-1.4);CY.pdog.scale.multiplyScalar(1.6);CY.front=1}catch(e){}CY.toast('🐶 Say hi to the '+b+'!')};
CY.petBuy=function(b,p){if((S.cash||0)<p){pay(p,'the '+b);return CY.pets()}CY.petQ=[b,p];askText('Name your '+b,'','CY.petName')};   // the game's own text box: Claude pages block prompt() (2026-12-30)
CY.petName=function(n){const q=CY.petQ;CY.petQ=null;if(!q)return;const [b,p]=q,nm=String(n).trim().slice(0,18)||'Buddy';if(!pay(p,'the '+b))return CY.pets();const F=famEns();F.dogs=F.dogs||[];F.dogs.push({n:nm,b,like:95,own:1});hapAdd(3);save();crToastS('🐾 '+nm+' the '+b+' is yours. Waiting at your place.');CY.pets()};
// ---- Car Dealership ----
CY.dealer=function(){const mine=carsEns();
 const rows=CARS.map(c=>{const n=mine.filter(x=>x.m==c[0]).length;return `<div class=it>${sw(c[3])}<span>${c[1]}<br><small>${money(c[2])} · top speed ${Math.round(c[5]*4.2)} mph · fill-up ~${money(c[6])}${n?' · you own '+n:''}</small></span><button class=g2 onclick="CY.carLook('${c[0]}')">👀 Inspect</button><button onclick="CY.carBuy('${c[0]}')">Buy</button></div>`}).join('');
 CY.sheet('🚗 CAR DEALERSHIP',rows+`<div class=note>${mine.length?'Your cars: '+mine.map(c=>(CY.car(c.m)||[])[1]).join(', ')+'.':'Buy one and it\'s parked on the lot, keys in it.'} Inspect walks you out to it.</div>`,{id:'cars'})};
CY.carLook=function(id){const M=CY.car(id);cyClose();const lc=(CY.lotCars||[]).find(x=>x.id==id);if(lc&&LR){LR.p.x=lc.x-4.2;LR.p.z=lc.z;LR.p.ry=-Math.PI/2;LR.yaw=Math.PI/2+.6;CY.cp=null}
 talk('mate','Sales · '+M[1],`${M[1]}. ${money(M[2])}. Top speed ${Math.round(M[5]*4.2)} mph, a full tank runs about ${money(M[6])}. ${M[2]>=300000?'Only a few people in this city can afford her.':M[2]<10000?'She runs. Mostly.':'Clean title, one owner.'}`,'happy',[['Buy it · '+money(M[2]),`ovHide();CY.carBuy('${id}')`],['Just looking','ovHide()']])};
CY.carBuy=function(id){const M=CY.car(id);if(!M)return;if(!pay(M[2],'the '+M[1]))return;const c={id:'c'+Date.now().toString(36),m:id,c:null,rim:'std',tint:0,fuel:100,cond:100,odo:0};carsEns().push(c);S.car=c.id;S.carAt={x:15.3,z:-108.5,h:Math.PI};save();
 try{CY.parkMine&&CY.parkMine()}catch(e){}crToastS('🚗 The '+M[1]+' is yours — parked on the lot.');if(CY.shOpen)CY.dealer()};
// ---- Auto Repair (fix + customise, never sells cars) ----
CY.repair=function(){const L=carsEns();if(!L.length)return CY.sheet('🔧 AUTO REPAIR','<div class=note>No car to work on. The dealership is next door.</div>',{id:'repair'});
 const rows=L.map(c=>{const M=CY.car(c.m),fix=Math.max(0,Math.round((100-c.cond)/100*Math.max(250,M[2]*.06)/10)*10),tier=Math.max(1,Math.round(M[2]/60000));
  return `<div class=it>${sw(c.c!=null?c.c:M[3])}<span><b>${M[1]}</b><br><small>Condition ${Math.round(c.cond)}% · fuel ${Math.round(c.fuel)}%</small></span>${c.cond<99.5?`<button onclick="CY.fix('${c.id}',${fix})">Repair · ${money(fix)}</button>`:'<button class=dim>Like new</button>'}</div>
  <div class=tb>${PAINT.map((p,i)=>`<button onclick="CY.paint('${c.id}',${i},${i?1200*tier:0})">🎨 ${p[0]}${i?' '+money(1200*tier):''}</button>`).join('')}</div>
  <div class=tb>${RIMS.map(r=>`<button class="${c.rim==r[0]?'on':''}" onclick="CY.rims('${c.id}','${r[0]}',${r[2]})">⭕ ${r[1]}${r[2]?' '+money(r[2]):''}</button>`).join('')}<button class="${c.tint?'on':''}" onclick="CY.tint('${c.id}')">🕶️ Window tint ${c.tint?'(on)':'$400'}</button></div>`}).join('');
 CY.sheet('🔧 AUTO REPAIR',rows+'<div class=note>Work is done while you wait. Changes stay on the car.</div>',{id:'repair'})};
const cbi=id=>carsEns().find(c=>c.id==id);
CY.fix=function(id,p){const c=cbi(id);if(!c||!pay(p,'the repair'))return CY.repair();c.cond=100;save();CY.carRefresh&&CY.carRefresh(c);crToastS('🔧 Fixed. Runs like new.');CY.repair()};
CY.paint=function(id,i,p){const c=cbi(id);if(!c||!pay(p,'the paint job'))return CY.repair();c.c=PAINT[i][1];save();CY.carRefresh&&CY.carRefresh(c);CY.repair()};
CY.rims=function(id,r,p){const c=cbi(id);if(!c||c.rim==r)return CY.repair();if(!pay(p,'the rims'))return CY.repair();c.rim=r;save();CY.carRefresh&&CY.carRefresh(c);CY.repair()};
CY.tint=function(id){const c=cbi(id);if(!c)return;if(!c.tint&&!pay(400,'window tint'))return CY.repair();c.tint=c.tint?0:1;save();CY.carRefresh&&CY.carRefresh(c);CY.repair()};
// ---- Gas station: pumps fill YOUR car, the counter sells snacks ----
CY.fillCost=c=>{const M=CY.car(c.m);return Math.round((100-c.fuel)/100*M[6])};
CY.pump=function(o){const c=CY.myCar();const at=c&&CY.carObj&&Math.hypot(CY.carObj.x-o.x,CY.carObj.z-o.z)<6;
 if(!c)return talk('mate','Pump '+(o.i+1),'You need a car first. The dealership is up the street.','smug',[['OK','ovHide()']]);
 if(!at)return talk('mate','Pump '+(o.i+1),'Pull your '+CY.car(c.m)[1]+' up to the pump first.','smug',[['OK','ovHide()']]);
 const cost=CY.fillCost(c);if(c.fuel>=99.5)return talk('mate','Pump '+(o.i+1),'Tank is already full.','happy',[['OK','ovHide()']]);
 talk('mate','Pump '+(o.i+1),`Fuel ${Math.round(c.fuel)}%. Fill it up for ${money(cost)}?`,'happy',[['⛽ Fill up',`ovHide();CY.fill(${cost})`],['$20 worth',`ovHide();CY.fill(20)`],['Not now','ovHide()']])};
CY.fill=function(amt){const c=CY.myCar();if(!c)return;const M=CY.car(c.m),full=CY.fillCost(c);amt=Math.min(amt,full);if(amt<=0)return;if(!pay(amt,'gas'))return;c.fuel=Math.min(100,c.fuel+amt/M[6]*100);if(amt>=full)c.fuel=100;save();crToastS('⛽ Fuel '+Math.round(c.fuel)+'%. Paid '+money(amt)+'.');try{CY.hud()}catch(e){}};
CY.mart=function(){const c=CY.myCar();const S2=[['🥤 Big Gulp',3,1],['🌭 Roller dog',4,1],['🍫 Candy bar',2,0],['⚡ Energy drink',5,1],['🧊 Bag of ice',3,0]];
 CY.sheet('🏪 GAS STATION',`${c?`<div class=it><span>Your ${CY.car(c.m)[1]}: fuel ${Math.round(c.fuel)}%</span><button class=g2 onclick="cyClose()">Use a pump outside</button></div>`:''}${S2.map((x,i)=>`<div class=it><span>${x[0]}<br><small>${money(x[1])}</small></span><button onclick="CY.snack(${i})">Buy</button></div>`).join('')}`,{id:'gas'});CY._sn=S2};
CY.snack=function(i){const x=CY._sn[i];if(!pay(x[1],x[0]))return;const k=wkKey();if(x[2]&&S.cySn!=k){S.cySn=k;hapAdd(1)}save();crToastS(x[0]+' — '+['Hits the spot.','Exactly what you needed.','No regrets.'][i%3]);CY.mart()};
// ---- the stadium: TEAM FACILITIES (exactly two options) ----
CY.facilities=function(){talk('coach','TEAM FACILITIES','Stadium, locker room, everything team. Where to?','happy',[['🏈 Play Next Game','ovHide();CY.playNext()'],['🏋️ Training Facility','ovHide();CY.toTraining()'],['✕ Close','ovHide()']])};
CY.playNext=function(){try{CY.onExit&&CY.onExit()}catch(e){}const w=$$('lrw');w.style.display='none';w.innerHTML='';LR=null;FLD.visible=EZ.visible=true;scn.fog=null;ui.style.display='block';save();hub();play()};
CY.toTraining=function(){const L=LR;if(!L)return;const t=CY.tr.lobby;L.p.x=t.x;L.p.z=t.z;L.p.ry=Math.PI/2;L.yaw=Math.PI/2;L.tg=null;L.cpos=null;CY.cp=null;crToastS('🏋️ Training Facility')};
// practice field + indoor drills: once a week, +1 training point (shared between the two)
CY.drill=function(where){const k=wkKey();if(S.cyDr==k)return talk('coach','Strength Coach Lane','You already got your drill work in this week.','smug',[['Okay','ovHide()']]);S.cyDr=k;S.pts=(S.pts||0)+1;save();try{lrStat()}catch(e){}
 talk('coach','Strength Coach Lane',where=='field'?'Routes, footwork, conditioning on the practice field. Good work. (+1 training point)':'Ladders, cones, the sled. Good session. (+1 training point)','happy',[['Thanks, coach','ovHide()']])};
// ---- the dispatcher ----
CY.act=function(o){const k=o.k;
 if(k=='cyhome')return CY.goHome();
 if(k=='cytf')return CY.facilities();
 if(k=='cyprac')return CY.drill('field');
 if(k=='cydrill')return CY.drill('turf');
 if(k=='cypump')return CY.pump(o);
 if(k=='cycar')return CY.carLook(o.id);
 if(k=='cymycar')return CY.drive&&CY.drive();
 if(k=='cyclub')return CY.club&&CY.club(o);
 if(k=='cyped')return CY.ped&&CY.ped(o);
 if(k=='cyshop'){const id=o.id;
  if(id=='goaty')return CY.goaty();if(id=='nyk'||id=='jorton')return CY.kicks(id);if(id=='home')return CY.homeStore();if(id=='weapon')return CY.weapons();
  if(id=='smoke')return CY.smoke();if(id=='tattoo')return CY.tattoo();if(id=='pet')return CY.pets();if(id=='cars')return CY.dealer();if(id=='repair')return CY.repair();if(id=='gas')return CY.mart();
  if(id=='club')return CY.clubDoor&&CY.clubDoor(o)}};
CY.goHome=function(){if(LR&&LR.drive){const c=CY.myCar();if(c)S.carAt='home'}cyHome()};
})();
