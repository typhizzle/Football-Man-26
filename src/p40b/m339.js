// REAL PLAYERS PLAY LIKE THEMSELVES (Tyler 2026-12-28: "Could u also do a attribute check, make sure every character matched their attributes
// irl" / "use madden 26 as a guide" / "If u think Madden is off tho use ur own rating"). Overalls are Tyler's and never change here.
// Before: only QBs had a shape; everyone else's speed/hands/tackling came from his overall, and any RB you took over got the creator's build.
(()=>{
// RB: speed, acceleration, agility, strength, carrying, vision, catching, elusiveness, trucking, stiff arm
const RB={'Christopher McCunngingham':[90,93,95,74,92,97,95,93,78,82],'Jah Sawyer':[97,96,95,70,93,93,90,95,74,78],'Kevin Sprinter':[94,94,94,76,90,88,78,95,82,82],'Tay Johnson':[95,94,88,82,90,93,78,86,86,88],'Daryl Henny':[92,88,80,94,91,94,64,78,98,99],
 'Axel Jean':[91,93,92,83,90,91,82,94,92,86],'Dijon Mustardson':[93,95,96,78,91,95,90,97,83,84],'Jameson Potts':[94,94,92,70,90,92,80,91,72,76],'Quinton Truckems':[91,90,84,86,90,86,72,80,90,88],'Bravebeyond Denderson':[95,94,90,70,94,84,86,88,68,72],
 'Daniel Hate':[96,95,92,74,90,88,84,92,76,78],'Byron Dillems':[86,88,90,78,92,95,80,87,82,80],'Phony Caller':[93,91,87,74,90,86,78,84,74,78],'Jake Flossing-Liar':[90,89,86,76,82,80,60,83,76,78],'Bubba Wifey':[91,89,84,76,88,86,78,81,78,80],
 'Cameron Skat':[84,86,85,84,88,87,82,85,92,88],'DaBron Eight-Chains':[98,96,93,62,88,90,89,92,60,66],'Jaquan Barker':[94,93,92,84,93,93,84,90,84,86],'Jamonte Williard':[88,88,86,84,88,86,76,84,89,87],'EJ Dobber':[91,90,88,78,89,88,74,86,80,82],'Jaden Wardell':[88,90,88,84,88,88,82,88,88,84],
 'Joshua Jackrabbit':[88,90,88,87,91,92,80,88,93,90],'Raymond Monster':[95,94,87,74,84,86,76,84,78,80],'Kerry Hunter':[84,86,84,82,94,90,78,82,90,86],'Kiwi Langfield':[91,91,90,78,88,88,78,89,84,82],'Jade Ball':[89,89,84,86,87,85,76,82,89,87]};
// WR / TE: speed, hands, after the catch, route running
const RC={'James Smothers-Ninja':[90,98,90,98],'Shamar Catch':[95,95,94,96],'Nuka Biten':[89,98,91,95],'Jacob Jackson':[93,97,90,99],'Hooper Bol':[86,92,82,94],'Lavante Snaggems':[88,95,84,98],'Jordan Give-Itt':[90,96,82,88],'NFL Youngboy':[90,96,82,88],'BB Deer':[91,94,92,96],
 'Kyle Chriss':[88,96,82,93],'Peter Lincoln':[90,90,88,86],'Doobie Emmanuel':[90,84,94,82],'Marco Harris':[92,88,80,88],'Nigel Ballins':[90,95,84,92],'Tractor Huntley':[95,90,92,84],'JD Less':[93,88,90,88],'Sacramento Blue':[95,80,84,84],'JA Blue':[91,94,88,92],'Racer Noodle':[91,90,93,88],'Zavier Pennies':[99,80,88,82],
 'Tiktok Guy':[84,84,76,82],'Osmell Wrectomm Jr.':[86,88,82,90],'Carmel Grape':[92,92,84,88],'Gamble Bentley':[92,82,84,90],'Drake Ups':[90,90,88,89],'Esteban Shovel':[88,95,82,97],'Berry Flooring':[94,94,82,93],'Toot McVillain':[90,92,80,88],'Mordecai Neighbors':[94,93,93,91],
 'Lavante Smothers':[90,96,82,97],'Michael Apple':[90,88,86,87],"Tankin O'dell":[93,84,88,88],'Ty Huggle':[88,95,76,88],'Jaden Penguins':[97,88,88,90],'Cort Cutler':[88,92,76,86],'Miguel Pittboy':[87,91,76,88],'DK Midcalf':[95,82,84,82],
 'Tractor Swift':[78,92,72,92],'Eddie Bowser':[89,96,90,92],'Jordan Cattle':[87,92,80,88],'Gunter Henny':[81,88,62,82],'Slingshot Elm':[82,82,68,76],'Darryn Plum':[86,84,72,84],'Houston Godfrey':[82,90,74,85],'Taylor Wardawg':[84,90,86,82],'Dolph Shula':[78,88,64,82],'Everett Erving':[87,84,80,84],
 'Gavin Whistle':[92,93,90,93],'Clay Roses':[95,90,96,90],'Apollo St. Gold':[88,97,92,97],'Blake Paris':[87,95,84,93],'Krispo Wave':[93,93,84,96],'Kenny Fallon':[84,92,74,93],'Tyron Hills':[98,88,92,90],'Jalen Ross':[98,70,78,74],'KJ Ham':[95,72,80,76],'Lav Shen':[91,78,92,70],'Desmond Mills':[94,72,72,72],'Daejon Love':[94,94,80,88]/* 94 speed is Tyler's number */,
 'Marcus Endzone':[84,88,74,86],'Troy McKnight':[84,96,86,93],'Jeremy Smothers':[93,95,90,90],'Charles Beckham':[89,90,76,86],'Femmifer Coleman':[94,88,92,88]};
// DL: pass rush, strength, tackling
const DL={'Mac-Daddy Kelly':[96,92,96],'Meters Ferret':[99,97,92],'Eric Darnold':[99,99,94],'Will Sackerson Jr.':[97,88,90],'Kareem Jabarter':[88,80,78],'Ben Epstein':[92,96,88],'Walker Old':[90,86,80],'Nate Bosen':[96,92,92],'Joseph Bosen':[92,88,80],'Jadeveon Carton':[94,97,86],'Danny Hunter-Gatherer':[95,90,88],'Cam Haywire':[86,95,90],'Chris Bones':[96,95,84],'Vito Ve':[84,99,90],'Derek Black':[83,96,94],'Taco Charles':[68,76,70]};
// LB: speed, tackling, pass rush   ·   DB: speed, coverage, tackling
const LB={'Ned Brothers':[88,97,72],'Teej Waddle':[85,90,98],'Michael Parkins':[94,88,97],'Barbell Geese':[92,84,84],'Daddy Wildes':[94,82,72],'Vin Maller':[82,76,84],'Nicholas Banner':[90,78,95],'Patterson King':[91,86,76],'Jaxon Saw':[83,84,84],'Rohan Steele':[88,97,76],'Brett Waggoner':[78,93,76]};
const DB={'Hooper Dalean':[92,93,90],'Saucer Garden':[94,92,66],'Tradonte Shovel':[90,76,55],'Matthew Curtain':[93,98,80],'Darryl Bee':[94,96,68],'Jalon Rammer':[90,88,88],'Camaro Lasso':[90,88,88],'Manny Escort':[88,86,84],'Blake Ups':[90,86,88],'Pitre Dish':[91,86,92],'Christopher Gonzalez':[93,95,78],'Kyler Hambleton':[87,92,96],'Darius Guard':[95,95,70],'Darwin Games':[91,88,96],'Jesse Baits III':[92,95,90],'Antonio Windfield Jr.':[91,93,86],'Mason Latimer':[91,86,80]};
// OL: pass blocking, run blocking
const OL={'Trentin Wilford':[97,99],'Tristan Whirley':[99,92],'Garrett Brickwall':[97,88],'Joey Tune':[99,91],'Russell Westbrook':[88,85]};
window.REALAT={RB,RC,DL,LB,DB,OL};
// QBs that had none: accuracy, throw power, awareness, speed, carrying, truck
Object.assign(QBSH,{'Ferb Nandolorean':[86,84,84,76,74,72],'Famous Dubstin':[76,93,76,60,66,74],'David Pov':[78,80,78,86,80,82],'Hadouken Sandler':[82,80,76,74,70,62],'Clyde Gabriella':[82,78,80,76,74,58],'Markie Goata':[78,84,80,86,78,68],'Mac Dadderson':[86,82,84,62,68,60],'Todd Simperson':[82,84,80,78,74,66],
 'Antonio Ricard':[66,98,66,93,76,90],'John Flack':[84,90,88,45,58,58],'Chase Leenum':[78,80,86,60,66,58],'David Miller':[82,86,80,66,68,60],'Tooth Nah':[88,80,78,68,66,50],'Andrew Dawson':[80,78,86,55,64,58],'Mason Reindeer':[78,86,78,60,64,64],'Andrew Keys':[76,92,74,74,66,64],
 'Tim Brody':[95,88,99,52,68,62],'James Garo':[86,80,84,60,60,62],'Kellen Kapper':[72,94,70,92,76,76],'Rob Griffith III':[80,88,74,90,68,64],'Rylan Tannen':[84,84,84,74,70,76],'Jake Portals':[74,88,74,78,66,76],'Nick Parkerman':[78,82,74,66,62,62],'Devin Turner-Robertson':[76,84,72,88,74,64],'Mike Coral':[80,84,72,82,68,60],'Taylen Hills':[72,82,78,86,82,94],
 'Darnold Mansion':[92,84,86,72,72,66],'Archer Manny':[84,90,82,86,78,80],'Ruger Nash':[84,82,84,82,76,84],'Delonte Less':[88,86,82,80,74,62],'Watchu BiSayin':[92,84,84,72,70,60],'Wun-in-da Chamba':[84,86,80,90,80,74],'DJ Suspense':[86,88,82,72,72,64],'Kashon Tripdub':[84,90,76,84,74,62],'Jordan Tua':[84,90,78,78,72,74],'Jarvis Hooters':[86,86,78,66,66,64],'Bruce Undertree':[76,95,72,90,78,80],'Dill Rolley':[84,92,76,64,68,70],'Andrew Messmaker':[86,88,78,74,70,68],'Ham Leaver':[80,86,80,86,78,74],'Marshawn Redd':[76,86,74,94,78,68],'Juan MaDeer':[80,86,76,88,78,84]});
const base={};PKS.forEach(q=>{base[q[2]]=q[3]});ADD26.forEach(q=>{if(base[q[2]]==null)base[q[2]]=q[3]});[KF26,DL26].forEach(q=>{if(base[q.n]==null)base[q.n]=q.ovr});window.REALB=base;FA26.forEach(q=>{if(base[q[0]]==null)base[q[0]]=q[2]});NPX0.forEach(q=>{if(base[q[0]]==null)base[q[0]]=q[3]});
const SP={rb:s=>6.3+(s-80)*.099,wr:s=>7.25+(s-80)*.099,te:s=>6.9+(s-76)*.105,lb:s=>6.75+(s-78)*.096,db:s=>7.05+(s-80)*.0924};
// on the field: his own numbers; they rise and fall with his overall as he develops and ages
{const _r=rateApply;rateApply=function(o,x,i){const r=_r.apply(this,arguments);try{const n=x&&x.n,b=base[n];if(b==null||!i||!(x.ovr>0))return r;const dl=x.ovr-b,v=a=>cl(a+dl+(R()-.5)*3,35,99),s=a=>cl(a+dl*.5,60,99);let A;
 if(i===1&&(A=RB[n])){o.sp=SP.rb(s(A[0]));o.elu=v(A[7]*.7+A[8]*.3);o.hands=v(A[6])}
 else if(i>=2&&i<=5&&(A=RC[n])){o.sp=(i===5?SP.te:SP.wr)(s(A[0]));o.hands=v(A[1]);o.elu=v(A[2]);o.rr=v(A[3])}
 else if(i>=6&&i<=10&&(A=OL[n])){o.pbk=v(A[0]);o.rbk=v(A[1]);o.bk0=o.blk}
 else if(i>=11&&i<=14&&(A=DL[n])){o.rush=v(A[0]);o.str=v(A[1]);o.tkl=v(A[2])}
 else if(i>=15&&i<=17&&(A=LB[n])){o.sp=SP.lb(s(A[0]));o.tkl=v(A[1]);o.rush=v(A[2])}
 else if(i>=18&&i<=21&&(A=DB[n])){o.sp=SP.db(s(A[0]));o.cov=v(A[1]);o.tkl=v(A[2])}}catch(e){}return r}}
{const _q=rushP;rushP=function(d,b,P){const k=b&&b.bk0!=null&&b.blk===b.bk0?(P.call.t==='run'?b.rbk:b.pbk):null;if(k==null)return _q(d,b,P);const o=b.blk;b.blk=k;try{return _q(d,b,P)}finally{b.blk=o}}}
// you take over an RB: his build at exactly his overall (strongest traits hit the 99 cap first, weak ones stay weak)
window.rbShape=function(n,ovr){let A=RB[n];if(!A){const t=RBT[[1,3,4][Math.abs(hsh(n))%3]].a;A=RBK.map(k=>ovr+(t[k]||0))}
 let pin=!!RB[n];const mk=t=>{const q={rb:1};RBK.forEach((k,i)=>q[k]=pin&&i<2?A[i]:cl(Math.round(A[i]+t),30,99));return q};let best=null;const go=()=>{for(let t=-60;t<=60;t+=.25){const q=mk(t),d=Math.abs(rbcOvr(q)-ovr);if(!best||d<best.d||(d===best.d&&Math.abs(t)<Math.abs(best.t)))best={d,t,q}}};go();if(best.d){pin=false;go()}/* 99s need more than his real speed */
 const q=best.q;q.mob=q.spd;q.sec=q.car;q.awr=q.vis;q.pow=q.str;q.acc=40;return q};
window.rbTkRate=function(me){try{S.q=rbShape(me.n,me.ovr||70);const q=S.q,A=RB[me.n]||RBK.map(k=>q[k]),T=A[8]>=86&&A[8]>=A[7]-3?1:A[0]>=94?3:A[6]>=88?4:A[7]>A[8]+6?2:0;S.arch=RBT[T].n;if(me.n==='Jah Sawyer')S.jahQ=1;const x=rost('h.0')[0];if(x&&x.n===S.name)x.ovr=qo(S.q)}catch(e){console.warn(e)}};
// Tyler 2026-12-28: "If you're able to change Jahmyr Gibbs go ahead" = a Jah Sawyer career already going gets his real build ONCE. The overall
// is exactly what it was (or nothing changes); the old ratings are kept in S.qOld.
window.jahFix=function(){try{if(!S||S.tk!=='Jah Sawyer'||!S.tkRB||S.jahQ||S.stage!=='pro'||!S.q||!S.q.rb)return 0;if(S.cr&&S.cr.jb)return 0;/* a boost is on: wait until it is over */S.jahQ=1;const old={...S.q},ov=qo(S.q);
 const q=rbShape('Jah Sawyer',rbcOvr(old)),nq={...old};RBK.forEach(k=>nq[k]=q[k]);nq.mob=nq.spd;nq.sec=nq.car;nq.awr=nq.vis;nq.pow=nq.str;Object.assign(S.q,nq);
 if(qo(S.q)!==ov){Object.assign(S.q,old);save();return 0}S.qOld=old;S.arch='Speed back';save();return 1}catch(e){console.warn(e);return 0}};
{const _h=hub;hub=function(){jahFix();return _h.apply(this,arguments)};window.hub=hub}
})();
