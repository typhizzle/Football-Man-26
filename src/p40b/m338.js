// REAL PLAYERS LOOK LIKE THEMSELVES (Tyler 2026-12-28: "The counter parts need to match their color, why the hell is Jah sawyer white" +
// his photo + "Add a new hairstyle if u have to" + "how come is he not wearing 0 in my screen").
// Cause: taking over an RB never gave you his look (QBs got it in tkPost), and `me.num||S.num` threw away number 0.
// New hair styles: 6 = long braids, 7 = long braids + headband. Braided players used to be drawn with "Swept".
(()=>{
const B='#17110e',BR='#3b2416',P=(n,s,h,st,bd,x)=>{PLK[n]={s,h,st,bd:bd?1:0,...(x||{})};
 try{FKNOWN.unshift([new RegExp('^'+n.replace(/[.*+?^${}()|[\]\\&]/g,'\\$&')+'$'),{s,h,st,bd:x&&x.gt?2:bd?1:0,...(x&&x.hb?{band:x.hb}:{})}])}catch(e){}};
P('Jah Sawyer',4,B,'braids',0,{hb:'#a3a7ad',chn:1,gt:1});
P('Miguel Pittboy',3,B,'short',1);P('DK Midcalf',4,B,'short',1);P('Jaden Wardell',4,B,'braids',0);P('Jalon Rammer',4,B,'short',1);P('Cam Haywire',4,B,'short',1);
P('Patterson King',5,B,'braids',0);P('Jaxon Saw',0,BR,'short',1);P('David Pov',1,B,'short',1);P('Antonio Ricard',4,B,'braids',0);P('John Flack',0,BR,'short',1);
P('Chase Leenum',0,BR,'short',1);P('David Miller',0,BR,'short',0);P('Tooth Nah',2,B,'short',1);P('Andrew Dawson',0,'#a8501f','short',1);P('Mason Reindeer',0,BR,'short',0);P('Andrew Keys',0,BR,'short',1);
// braided players get real braids; the headband, chains and chin hair come along
{const _p=plAp;plAp=function(n,d){const r=_p.apply(this,arguments);try{const p=PLK[n];if(p){const ed=S&&S.pled&&S.pled[n];if(p.st==='braids'&&!(ed&&ed.hr!=null))r.hr=p.hb?7:6;if(p.gt&&!(ed&&ed.fh!=null))r.fh=4;['hb','chn'].forEach(k=>{if(p[k])r[k]=p[k];else delete r[k]})}}catch(e){}return r}}
// hanging braids. hel = helmet on: only what comes out under it at the back
window.brdHair=function(G,A,hel){const c=A.hcl||'#17110e';
 if(hel){[-.24,-.08,.08,.24].forEach((x,i)=>bx(.09,.17,.08,c,x,2.065+(i%2)*.02,.38,G));return}
 bx(.68,.15,.68,c,0,2.735,0,G);bx(.67,.42,.1,c,0,2.46,.35,G);[-.2,0,.2].forEach(x=>bx(.03,.03,.6,'#3a2c25',x,2.815,0,G));
 [-1,1].forEach(s=>[-.27,-.13,.01,.15,.28].forEach((z,i)=>bx(.07,.62-(i%2)*.07,.08,c,s*.355,2.37+(i%2)*.035,z,G)));
 [-.27,-.135,0,.135,.27].forEach((x,i)=>bx(.09,.32-(i%2)*.06,.08,c,x,2.17+(i%2)*.03,.37,G));
 if(A.hr===7)bx(.735,.17,.735,A.hb||'#b9bdc4',0,2.615,0,G)};
window.lookX=function(G,A,nh){try{
 if(A.fh==4||A.fh==5){const c=A.hcl||'#17110e';bx(.24,.1,.05,c,0,2.09,-.325,G);if(A.fh==5)bx(.32,.06,.04,c,0,2.27,-.335,G)}   /* 4 = goatee only, 5 = mustache + goatee (Tyler 2026-12-28: two different things) */
 if(A.chn&&nh)[[.21,1.73],[.17,1.8]].forEach(([w,y])=>[-1,1].forEach(s=>{const h=1.95-y,m=bx(.035,+Math.hypot(w,h).toFixed(3),.03,'#e6eaf0',s*w/2,(1.95+y)/2,-.325,G);m.rotation.z=-s*Math.atan2(w,h)}))}catch(e){}};
// you take over an RB: you look like him and wear his number (0 included)
window.rbTkLook=function(me){try{S.ap={...(S.ap||{}),...(typeof slLook==='function'?slLook(me):plAp(me.n,S.ap||{})),fem:0};if(me.num!=null)S.num=+me.num;const x=rost('h.0')[0];if(x&&x.n===S.name)x.num=S.num}catch(e){console.warn(e)}};
// RB careers already taken over: the look he should have had, once; number 0 only if nobody on the team has it. Nothing else is touched.
window.rbTkFix=function(){try{if(!S||!S.tkRB||S.tkLk||S.stage!=='pro')return;S.tkLk=1;const p=PLK[S.tk];if(!p||S.name!==S.tk||(S.pled&&S.pled[S.tk]))return;
 S.ap={...(S.ap||{}),...plAp(S.tk,S.ap||{}),fem:0};const q=PKS.find(q=>q[2]===S.tk);
 if(q&&q[5]===0&&+S.num!==0){const L=rost('h.0');if(!L.some((x,k)=>k&&x&&x.num!=null&&+x.num===0)){S.num=0;if(L[0]&&L[0].n===S.name)L[0].num=0}}save()}catch(e){console.warn(e)}};
{const _h=hub;hub=function(){rbTkFix();return _h.apply(this,arguments)};window.hub=hub}
})();
