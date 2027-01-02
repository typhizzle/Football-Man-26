// m361 (2027-01-01) EVERY CHARACTER'S OWN SKIN TONE. Tyler: "Make sure all the characters look like the irls; like you did the faces, make sure skin colors
// are exact". Before: everybody shared 6 shades (most of the league sat on one of two), and the talking portraits read a different color list than the 3D
// models, so the same man changed color between screens. Now every named player has one of 11 natural tones and every screen draws that one.
// The saved number ap.sk stays one of the old six (the closest), so old saves, old copies of the game and the menus keep working; the exact color
// travels next to it as ap.skx. An edit in the player editor or the look menu always wins.
(()=>{try{
 const TN=['#f4d3bd','#eac3a0','#dcae86','#cc9a6e','#bd875a','#a9744a','#94613c','#7f5031','#693f27','#55321f','#432718'],near=[0,1,1,2,2,3,3,4,4,5,5];
 const G=["Skylar Shook|No Pix|Eddie Pretty|Ham Luther|DJ Scones|David Miller|Andrew Dawson|Mason Reindeer|Mac Dadderson|Snitchell Biscuit|Nate Bosen|Number Nine|DJ Suspense|Andrew Messmaker|Slingshot Elm|Garrett Brickwall|Dolph Shula|Hooper Dalean",
"Jarsh Fallon|Drako September|Eric Rodney|Joseph Shiesty|Franklin Lawford|Kirko Chainz|Just Chillin|Jake Mobile|Jack Goff|Bacon Maple|Matty Gafford|Todd Simperson|Uncle Rico|John Flack|Chase Leenum|Andrew Keys|Christopher McCunningham|Cameron Skat|Hooper Bol|Tractor Swift|Eddie Bowser|Jordan Cattle|Gunter Henny|Houston Godfrey|Taylor Wardawg|Marcus Endzone|Troy McKnight|Mac-Daddy Kelly|Joseph Bosen|Teej Waddle|Jaxon Saw|Joey Tune|Brandick Drake|Camerick Big|Johnny Football|Rylan Tannen|Taylen Hills|Mike Coral|Jake Portals|Nick Parkerman|Archer Manny|Tim Brody|Ruger Nash|Jarvis Hooters|Charles Beckham|Ham Leaver|Juan MaDeer",
"Ferb Nandolorean|David Pov|James Garo|Watchu BiSayin",
"Clyde Gabriella|Markie Goata|Tooth Nah|Dill Rolley",
"Ricky MaClones|Nuka Biten|Toot McVillain|Kellen Kapper|Jordan Tua|James Smothers-Ninja|Coleridge Loud",
"Jack Mascott|Jort Valentine|Kyle Kerr|Tiktok Guy|Osmell Wrectomm Jr.|Blake Ups|Miguel Pittboy|Blake Paris|Krispo Wave|Darryn Plum|Everett Erving|Ned Brothers|Christopher Gonzalez|Kyler Hambleton|Tristan Whirley|Darnold Mansion|Jay Copyright|Fim Willie|Vito Ve|Apollo St. Gold|Dijon Mustardson",
"Gene Smothers|Miguel Penits II|Jake Efficiency|Jah Sawyer|Daniel Hate|Phony Caller|Kyle Chriss|Peter Lincoln|Carmel Grape|Michael Apple|Gavin Whistle|KJ Ham|Barbell Geese|Daddy Wildes|Jalon Rammer|Pitre Dish|Darius Guard|Antonio Windfield Jr.|Rob Griffith III|Devin Turner-Robertson|Delonte Less|Wun-in-da Chamba|JaQuon Barker|Jay-Jay Pain|Bruce Old|Dustin Plane|Michael Parkins|Eric Darnold|Drake Ups",
"Lamarcus Action|DaSettlement Won|Charvarious McWharton|Hadouken Sandler|Jacque Hilton III|Jacque Hilton|Antonio Ricard|Tay Johnson|Axel Jean|Jameson Potts|Quinton Truckems|Bravebeyond Denderson|Byron Dillems|Bubba Wifey|Jamonte Williard|EJ Dobber|Jaden Wardell|Joshua Jackrabbit|Shamar Catch|Jacob Jackson|Lavante Snaggems|Jordan Give-Itt|NFL Youngboy|BB Deer|JD Less|Sacramento Blue|Gamble Bentley|Esteban Shovel|Berry Flooring|Mordecai Neighbors|Tankin O'dell|Jaden Penguins|Cort Cutler|Clay Roses|Kenny Fallon|Jalen Ross|Desmond Mills|Daejon Love|Meters Ferret|Kareem Jabarter|Walker Old|Jadeveon Carton|Cam Haywire|Taco Charles|Vin Maller|Nicholas Banner|Tradonte Shovel|Matthew Curtain|Darryl Bee|Camaro Lasso|Manny Escort|Jesse Baits III|Russell Westbrook|Cameron Nugent|Tyron Hills|Kerry Hunter|Mason Latimer|Jeremy Smothers|Kiwi Langfield|Kashon Tripdub|Bruce Undertree|Jade Ball|Marshawn Redd|Femmifer Coleman|Racer Noodle|Ty Huggle",
"Famous Dubstin|JJ Crablegs|Kevin Sprinter|Daryl Henny|Jake Flossing-Liar|DaBron Eight-Chains|Nigel Ballins|Tractor Huntley|Lavante Smothers|Lav Shen|Will Sackerson Jr.|Ben Epstein|Chris Bones|Derek Black|Patterson King|Rohan Steele|Darwin Games|Trentin Wilford|Raymond Monster|Brett Waggoner|Marco Harris|Saucer Garden|JA Blue|DK Midcalf|Zavier Pennies|Doobie Emmanuel",
"Danny Hunter-Gatherer|Mallet Williams"];
 const OLD={};Object.keys(PLK).forEach(n=>{OLD[n]=[0,1,2,3,4,5,5][PLK[n].s]});
 const X={};G.forEach((l,i)=>l.split('|').forEach(n=>{X[n]=i}));window.SKTONE=X;window.SKTN=TN;window.SKNEAR=near;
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
