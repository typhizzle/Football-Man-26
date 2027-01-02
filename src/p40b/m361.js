// m361 (2027-01-01) EVERY CHARACTER'S OWN SKIN TONE. Tyler: "Make sure all the characters look like the irls; like you did the faces, make sure skin colors
// are exact". Before: everybody shared 6 shades (most of the league sat on one of two), and the talking portraits read a different color list than the 3D
// models, so the same man changed color between screens. Now every named player has one of 11 natural tones and every screen draws that one.
// The saved number ap.sk stays one of the old six (the closest), so old saves, old copies of the game and the menus keep working; the exact color
// travels next to it as ap.skx. An edit in the player editor or the look menu always wins.
(()=>{try{
 const TN=['#f4d3bd','#eac3a0','#dcae86','#cc9a6e','#bd875a','#a9744a','#94613c','#7f5031','#693f27','#55321f','#432718'],near=[0,1,1,2,2,3,3,4,4,5,5];
 // half shades (11 = between 0 and 1, 12 = between 1 and 2 ...)
 for(let i=0;i<10;i++){const a=parseInt(TN[i].slice(1),16),b=parseInt(TN[i+1].slice(1),16);TN.push('#'+[16,8,0].map(q=>Math.round(((a>>q&255)+(b>>q&255))/2).toString(16).padStart(2,'0')).join(''));near.push(near[i])}
 const G=["Skylar Shook|No Pix|Eddie Pretty|Ham Luther|DJ Scones|David Miller|Andrew Dawson|Mason Reindeer|Mac Dadderson|Snitchell Biscuit|Nate Bosen|Number Nine|DJ Suspense|Andrew Messmaker|Slingshot Elm|Garrett Brickwall|Dolph Shula",
"Jarsh Fallon|Drako September|Eric Rodney|Joseph Shiesty|Franklin Lawford|Kirko Chainz|Just Chillin|Jake Mobile|Jack Goff|Bacon Maple|Matty Gafford|Todd Simperson|Uncle Rico|John Flack|Chase Leenum|Andrew Keys|Christopher McCunningham|Cameron Skat|Hooper Bol|Tractor Swift|Eddie Bowser|Jordan Cattle|Gunter Henny|Houston Godfrey|Taylor Wardawg|Marcus Endzone|Troy McKnight|Mac-Daddy Kelly|Joseph Bosen|Teej Waddle|Jaxon Saw|Joey Tune|Brandick Drake|Camerick Big|Johnny Football|Rylan Tannen|Taylen Hills|Mike Coral|Jake Portals|Nick Parkerman|Archer Manny|Tim Brody|Ruger Nash|Jarvis Hooters|Charles Beckham|Ham Leaver|Juan MaDeer",
"Ferb Nandolorean|David Pov|James Garo|Watchu BiSayin|Dill Rolley",
"Clyde Gabriella|Markie Goata|Toot McVillain",
"Ricky MaClones|Nuka Biten|Kellen Kapper|James Smothers-Ninja|Coleridge Loud|Byron Dillems|Christopher Gonzalez|Jordan Tua|Tooth Nah",
"Jack Mascott|Jort Valentine|Kyle Kerr|Miguel Pittboy|Krispo Wave|Tristan Whirley|Darnold Mansion|Fim Willie|Vito Ve|Dijon Mustardson|Blake Paris|Darryn Plum|Delonte Less|Femmifer Coleman|Jaden Wardell|Jesse Baits III|Mason Latimer|Walker Old",
"Gene Smothers|Jake Efficiency|Jah Sawyer|Kyle Chriss|Peter Lincoln|KJ Ham|Barbell Geese|Pitre Dish|Antonio Windfield Jr.|Rob Griffith III|Wun-in-da Chamba|Jay-Jay Pain|Bruce Old|Dustin Plane|Eric Darnold|Drake Ups|Brett Waggoner|Bruce Undertree|Darius Guard|Darryl Bee|Devin Turner-Robertson|Everett Erving|JD Less|Nicholas Banner|Tankin O'dell|Tay Johnson",
"Lamarcus Action|DaSettlement Won|Charvarious McWharton|Antonio Ricard|Axel Jean|Jameson Potts|Quinton Truckems|Jamonte Williard|Joshua Jackrabbit|Jacob Jackson|Lavante Snaggems|Jordan Give-Itt|NFL Youngboy|BB Deer|Mordecai Neighbors|Jaden Penguins|Daejon Love|Meters Ferret|Jadeveon Carton|Camaro Lasso|Russell Westbrook|Cameron Nugent|Kiwi Langfield|Kashon Tripdub|Marshawn Redd|Racer Noodle|Ty Huggle|Clay Roses|Daddy Wildes|Daniel Hate|EJ Dobber|Esteban Shovel|Hadouken Sandler|Jacque Hilton III|Jacque Hilton|Jeremy Smothers|Kareem Jabarter|Shamar Catch|Taco Charles|Vin Maller",
"Famous Dubstin|JJ Crablegs|Kevin Sprinter|Daryl Henny|Nigel Ballins|Tractor Huntley|Lavante Smothers|Will Sackerson Jr.|Chris Bones|Trentin Wilford|Raymond Monster|Marco Harris|Saucer Garden|JA Blue|DK Midcalf|Zavier Pennies|Doobie Emmanuel|Berry Flooring|Carmel Grape|Danny Hunter-Gatherer|Darwin Games|Derek Black|Jade Ball|Jake Flossing-Liar|Jalen Ross|Kerry Hunter|Matthew Curtain|Patterson King|Rohan Steele|Sacramento Blue|Tradonte Shovel|Lav Shen|Desmond Mills",
"Mallet Williams|Tyron Hills",
 "",   // 10 = the darkest shade, nobody uses it; keep this line or every half shade below shifts by one
 // half shades
"Hooper Dalean",
"",
"",
"Kyler Hambleton|Ned Brothers|Manny Escort",
"Michael Apple|Phony Caller|Apollo St. Gold|Cam Haywire",
"Jay Copyright|JaQuon Barker|Tiktok Guy|Osmell Wrectomm Jr.|Bravebeyond Denderson|Jalon Rammer|Michael Parkins|Kenny Fallon|Ben Epstein",
"DaBron Eight-Chains|Gavin Whistle|Bubba Wifey|Cort Cutler|Miguel Penits II|Blake Ups|Gamble Bentley",
"",
"",
""];
 const OLD={};Object.keys(PLK).forEach(n=>{OLD[n]=[0,1,2,3,4,5,5][PLK[n].s]});
 const X={};G.forEach((l,i)=>l&&l.split('|').forEach(n=>{X[n]=i}));window.SKTONE=X;window.SKTN=TN;window.SKNEAR=near;
 // what every model draws with. skx only counts while sk is still its matching old shade, so any later change of skin wins by itself.
 window.skOfX=function(a){if(!a)return null;let h=a.skx;if(!h&&typeof S!=='undefined'&&S&&a===S.ap&&S.tk&&X[S.tk]!=null&&a.sk===OLD[S.tk])return parseInt(TN[X[S.tk]].slice(1),16);   // playing as a star in an older career: drawn right, nothing saved
  if(!h)return null;const i=TN.indexOf(h);return i>=0&&a.sk===near[i]?parseInt(h.slice(1),16):null};
 // four college players who never had a look of their own
 const L4={'Ham Leaver':['#8b5a2b',5,0],'Marshawn Redd':['#17110e',6,2],'Juan MaDeer':['#3b2416',1,3],'Femmifer Coleman':['#17110e',1,0]};
 const STN=['bald','short','curly','spiky','long','short','braids'],BD=[0,4,5,1,2,3],esc=n=>n.replace(/[.*+?^${}()|[\]\\&]/g,'\\$&');
 Object.keys(L4).forEach(n=>{if(window.LOOKT&&LOOKT[n])return;const [h,hr,fh]=L4[n],s=near[X[n]];PLK[n]={s,h,st:STN[hr],bd:fh===3?1:0,hr,fh};if(window.LOOKT)LOOKT[n]=[s,hr,fh,h];FKNOWN.unshift([new RegExp('^'+esc(n)+'$'),{s,h,st:STN[hr],bd:BD[fh]}])});
 Object.keys(X).forEach(n=>{if(PLK[n])PLK[n].s=near[X[n]]});
 window.skTone=n=>{try{const t=X[n];if(t==null)return null;const e=S&&S.pled&&S.pled[n];return e&&e.sk!=null?null:TN[t]}catch(e){return X[n]==null?null:TN[X[n]]}};
 const put=(r,n)=>{if(!r)return r;const h=skTone(n);if(h)r.skx=h;else if(r.skx)delete r.skx;return r};
 {const _p=plAp;plAp=function(n){const r=_p.apply(this,arguments);return X[n]!=null&&r?put({...r},n):r};window.plAp=plAp}
 {const _s=slLook;slLook=function(x){const r=_s.apply(this,arguments);try{if(!r||!x)return r;if(S&&S.mp&&S.mp.pt&&x.n===S.mp.pt.name)return r;if(S&&x.n===S.name)return r;const o={...r};if(X[x.n]!=null&&!(S&&S.pled&&S.pled[x.n]&&S.pled[x.n].sk!=null))o.sk=near[X[x.n]];return put(o,x.n)}catch(e){return r}};window.slLook=slLook}
 {const _f=faceLook;faceLook=function(w,nm){const L=_f.apply(this,arguments);try{const h=skTone(String(nm||w||''));if(h)L.s=h}catch(e){}return L};window.faceLook=faceLook}
 // taking over a star puts his exact tone on you; taking over anyone else clears it
 {const _t=window.rbTkLook;if(_t)window.rbTkLook=function(me){const r=_t.apply(this,arguments);try{if(S.ap&&me){const h=skTone(me.n);if(h)S.ap.skx=h;else delete S.ap.skx}}catch(e){}return r}}
 // the look menu: changing hair or height keeps the exact tone, picking another skin tone drops it
 {const _j=jr;jr=function(){const o=S.ap||{};const r=_j.apply(this,arguments);try{if(o.skx&&S.ap.sk===o.sk)S.ap.skx=o.skx}catch(e){}return r};window.jr=jr}
}catch(e){console.log('m361',e)}})();
