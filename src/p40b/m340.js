// EVERY COUNTERPART LOOKS LIKE HIMSELF (Tyler 2026-12-28: "You're supposed to make sure every character looks like them self, not just Gibbs" /
// "You can just use hairstyles in the game. If there's one you're thinking about adding, tell me before you do").
// [skin 0-6, hair 0 bald 1 short 2 curly 3 mohawk 4 long 5 swept 6 long braids, facial hair 0 none 1 stubble 2 mustache 3 beard 4 goatee
//  5 mustache + goatee, hair color (K black, B brown, D dark brown, L light brown, Y blond, R red), extras]
(()=>{
const C={K:'#17110e',B:'#3b2416',D:'#2b1b12',L:'#8b5a2b',Y:'#d0a65a',R:'#a8501f'},T={
'Gene Smothers':[4,1,3,'K'],'Jarsh Fallon':[1,1,3,'#5a3620'],'Mallet Williams':[4,1,5,'K'],'Drako September':[0,1,0,'#5a3825'],'Lamarcus Action':[5,6,5,'K'],'Eric Rodney':[1,1,3,'#5a4a3c'],'DaSettlement Won':[4,6,5,'K'],'Joseph Shiesty':[0,1,0,'L'],
'Coleridge Loud':[4,1,5,'K'],'DJ Scones':[0,1,0,'#5a3825'],'Charvarious McWharton':[4,6,5,'K'],'Franklin Lawford':[0,4,0,'Y'],'Ricky MaClones':[3,2,1,'B'],'No Pix':[0,3,0,'#dcae4c',{eb:1,e:'#3d7fd9'}],'Kirko Chainz':[0,1,0,'B'],'Just Chillin':[0,5,0,'L'],
'Jay-Jay Pain':[4,1,3,'K'],'Jack Mascott':[3,1,3,'K'],'Jay Copyright':[4,6,0,'K'],'Jake Mobile':[0,5,0,'#6b4423'],'Femmifer Allen':[4,1,5,'K'],'Jack Goff':[0,1,1,'L'],'Jort Valentine':[3,1,3,'K'],'Kyle Kerr':[3,1,5,'K'],
'Miguel Penits II':[4,6,5,'K'],'Skylar Shook':[0,1,0,'B'],'Bacon Maple':[0,1,3,'B'],'Bruce Old':[4,1,2,'K'],'Eddie Pretty':[0,1,0,'L'],'Ham Luther':[0,1,1,'#a0643a'],'Jake Efficiency':[4,1,3,'K'],'Matty Gafford':[0,1,1,'B'],
'Ferb Nandolorean':[1,1,0,'D'],'Famous Dubstin':[5,1,5,'K'],'David Pov':[1,1,5,'K'],'Hadouken Sandler':[4,1,4,'K'],'Clyde Gabriella':[2,1,0,'K'],'Markie Goata':[2,1,0,'K'],'Mac Dadderson':[0,1,0,'L'],'Todd Simperson':[0,1,0,'B'],
'Uncle Rico':[0,4,2,'#5a3825',{hb:'#b01e28'}],'Dustin Plane':[4,1,5,'K'],'JJ Crablegs':[5,1,5,'K'],'Number Nine':[0,1,0,'L'],'Snitchell Biscuit':[0,1,0,'B'],'Jacque Hilton III':[4,1,5,'K'],'Jacque Hilton':[4,1,5,'K'],'Antonio Ricard':[4,6,5,'K'],
'John Flack':[0,1,0,'B'],'Chase Leenum':[0,1,1,'B'],'David Miller':[0,1,0,'B'],'Tooth Nah':[2,1,1,'K'],'Andrew Dawson':[0,1,3,'R'],'Mason Reindeer':[0,1,0,'B'],'Andrew Keys':[0,1,3,'B'],
'Christopher McCunngingham':[0,1,0,'#5a3825'],'Kevin Sprinter':[4,6,5,'K'],'Tay Johnson':[4,1,5,'K'],'Daryl Henny':[5,6,5,'K'],'Axel Jean':[4,1,5,'K'],'Dijon Mustardson':[3,1,5,'K'],'Jameson Potts':[4,6,5,'K'],'Quinton Truckems':[4,6,5,'K'],
'Bravebeyond Denderson':[4,6,0,'K'],'Daniel Hate':[4,1,2,'K'],'Byron Dillems':[4,6,5,'K'],'Phony Caller':[4,1,5,'K'],'Jake Flossing-Liar':[4,6,2,'K'],'Bubba Wifey':[4,6,5,'K'],'Cameron Skat':[0,4,3,'#6b3a1f'],'DaBron Eight-Chains':[5,6,2,'K'],
'Jaquan Barker':[4,1,3,'K'],'Jamonte Williard':[4,6,5,'K'],'EJ Dobber':[4,1,5,'K'],'Jaden Wardell':[4,6,5,'K'],'Joshua Jackrabbit':[4,6,3,'K'],
'James Smothers-Ninja':[4,2,2,'#2a1a12',{hb:'#0e2148',eb:1}],'Shamar Catch':[4,1,5,'K'],'Nuka Biten':[2,4,5,'K'],'Jacob Jackson':[4,1,5,'K'],'Hooper Bol':[0,1,3,'#8a5430',{eb:1}],'Lavante Snaggems':[4,6,3,'K'],'Jordan Give-Itt':[4,6,5,'K'],'NFL Youngboy':[4,6,5,'K'],
'BB Deer':[4,6,5,'K'],'Kyle Chriss':[4,1,3,'K'],'Peter Lincoln':[4,1,2,'K'],'Doobie Emmanuel':[4,6,3,'K'],'Marco Harris':[4,1,2,'K'],'Nigel Ballins':[5,6,3,'K'],'Tractor Huntley':[4,6,2,'K'],'JD Less':[4,1,3,'K'],'Sacramento Blue':[4,6,2,'K'],'JA Blue':[4,1,3,'K'],
'Racer Noodle':[4,6,5,'K'],'Zavier Pennies':[4,1,0,'K'],'Tiktok Guy':[4,2,5,'K'],'Osmell Wrectomm Jr.':[3,1,3,'Y'],'Carmel Grape':[4,1,0,'K'],'Gamble Bentley':[4,6,5,'K'],'Drake Ups':[4,1,5,'K'],'Esteban Shovel':[4,1,5,'K'],'Berry Flooring':[4,1,3,'K'],
'Toot McVillain':[2,4,2,'K'],'Mordecai Neighbors':[4,6,5,'K'],'Lavante Smothers':[5,6,2,'K'],'Michael Apple':[4,1,0,'K'],"Tankin O'dell":[4,6,5,'K'],'Ty Huggle':[4,6,5,'K'],'Jaden Penguins':[4,1,5,'K'],'Cort Cutler':[4,1,3,'K'],
'Miguel Pittboy':[3,1,3,'K'],'DK Midcalf':[4,1,3,'K'],'Gavin Whistle':[4,1,2,'K'],'Clay Roses':[4,6,5,'K'],'Apollo St. Gold':[3,1,5,'K'],'Blake Paris':[3,1,5,'K'],'Krispo Wave':[3,1,2,'K'],'Kenny Fallon':[4,1,3,'K'],
'Jalen Ross':[4,1,5,'K'],'KJ Ham':[4,6,2,'K'],'Lav Shen':[4,6,3,'K'],'Desmond Mills':[4,1,2,'K'],'Daejon Love':[4,6,5,'K'],
'Tractor Swift':[0,1,3,'B'],'Eddie Bowser':[0,5,0,'L'],'Jordan Cattle':[0,4,3,'B'],'Gunter Henny':[0,1,3,'B'],'Slingshot Elm':[0,1,0,'L'],'Darryn Plum':[3,1,3,'K'],'Houston Godfrey':[0,1,3,'B'],'Taylor Wardawg':[0,1,2,'B'],'Dolph Shula':[0,1,3,'L'],'Everett Erving':[3,1,3,'K'],'Marcus Endzone':[0,1,3,'B'],'Troy McKnight':[0,1,0,'L'],
'Mac-Daddy Kelly':[0,5,3,'#4a2a1a'],'Meters Ferret':[5,1,3,'K'],'Eric Darnold':[5,1,3,'K',{hb:'#0b42a8'}],'Will Sackerson Jr.':[5,1,5,'K'],'Kareem Jabarter':[4,1,5,'K'],'Ben Epstein':[5,1,3,'K'],'Walker Old':[4,6,5,'K'],'Nate Bosen':[0,5,3,'#a87c40'],'Joseph Bosen':[0,1,3,'L'],
'Jadeveon Carton':[4,6,5,'K'],'Danny Hunter-Gatherer':[5,1,3,'K'],'Cam Haywire':[4,0,3,'K'],'Chris Bones':[5,1,3,'K'],'Vito Ve':[2,4,3,'K'],'Derek Black':[5,1,3,'K'],'Taco Charles':[4,1,3,'K'],
'Ned Brothers':[3,1,3,'K'],'Teej Waddle':[0,1,3,'#5a3825'],'Michael Parkins':[4,6,3,'K'],'Barbell Geese':[4,1,2,'K'],'Daddy Wildes':[4,1,2,'K'],'Vin Maller':[4,1,3,'K'],'Nicholas Banner':[4,1,5,'K'],'Patterson King':[5,6,5,'K'],'Jaxon Saw':[0,1,3,'B'],'Rohan Steele':[5,1,3,'K'],
'Hooper Dalean':[0,1,0,'#5a3825'],'Saucer Garden':[4,6,5,'K'],'Tradonte Shovel':[4,1,5,'K'],'Matthew Curtain':[4,1,2,'K'],'Darryl Bee':[4,6,2,'K'],'Jalon Rammer':[4,1,3,'K'],'Camaro Lasso':[4,1,2,'K'],'Manny Escort':[4,1,5,'K'],'Blake Ups':[3,1,2,'K'],'Pitre Dish':[4,1,5,'K'],
'Christopher Gonzalez':[3,1,2,'K'],'Kyler Hambleton':[3,1,5,'K'],'Darius Guard':[4,1,5,'K'],'Darwin Games':[4,6,5,'K'],'Jesse Baits III':[4,1,3,'K'],'Antonio Windfield Jr.':[4,1,5,'K'],
'Trentin Wilford':[5,1,3,'K'],'Tristan Whirley':[3,1,3,'K'],'Garrett Brickwall':[0,1,3,'L'],'Joey Tune':[0,1,3,'B'],'Russell Westbrook':[4,1,5,'K'],'Brandick Drake':[0,1,0,'B'],'Camerick Big':[0,1,0,'B'],
'Cameron Nugent':[4,1,5,'K'],'Johnny Football':[0,1,0,'B'],'Rylan Tannen':[0,1,3,'B'],'Kellen Kapper':[3,2,5,'K'],'Rob Griffith III':[4,6,5,'K'],'James Garo':[0,1,1,'D'],'Taylen Hills':[0,1,3,'B'],'Devin Turner-Robertson':[4,1,5,'K'],'Mike Coral':[0,5,0,'B'],'Jake Portals':[0,1,0,'L'],
'Nick Parkerman':[0,1,0,'B'],'Tyron Hills':[4,6,5,'K'],'Raymond Monster':[4,6,3,'K'],'Kerry Hunter':[4,6,5,'K'],'Mason Latimer':[4,6,5,'K'],'Brett Waggoner':[5,0,3,'K'],'Darnold Mansion':[3,1,0,'K'],'Archer Manny':[0,5,0,'#6b4423']};
const ST=['bald','short','curly','spiky','long','short','braids'],BD=[0,4,5,1,2,3];
Object.keys(T).forEach(n=>{const [s,hr,fh,c,x]=T[n],h=C[c]||c,X=x||{};PLK[n]={s,h,st:ST[hr],bd:fh===3?1:0,hr,fh,...X};
 FKNOWN.unshift([new RegExp('^'+n.replace(/[.*+?^${}()|[\]\\&]/g,'\\$&')+'$'),{s,h,st:ST[hr],bd:BD[fh],...(X.hb?{band:X.hb}:{}),...(X.eb?{eb:1}:{}),...(X.e?{e:X.e}:{})}])});
window.LOOKT=T;
{const _p=plAp;plAp=function(n,d){const r=_p.apply(this,arguments);try{const p=PLK[n];if(p&&T[n]){const ed=(S&&S.pled&&S.pled[n])||{};if(ed.hr==null)r.hr=p.hr;if(ed.fh==null)r.fh=p.fh;if(ed.fem==null)r.fem=0}}catch(e){}return r}}
{const _x=window.lookX;window.lookX=function(G,A,nh){_x.apply(this,arguments);try{if(nh&&A.hb&&A.hr!==7)bx(.69,A.hr===2?.07:.11,.69,A.hb,0,A.hr===2?2.56:2.6,0,G);if(!nh&&A.hr===4)bx(.58,.2,.1,A.hcl||'#2b1b12',0,2.06,.38,G)}catch(e){}}}
})();
