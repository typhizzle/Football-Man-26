// OVERTIME v3 end-to-end: (1) hundreds of whole overtimes per level with the game's own drive simulator for them and random
// outcomes for you, checked by an independent referee after every possession (who has the ball, where it starts, when it must
// end and must not end, every one of their possessions watchable); (2) the real coin toss buttons → kickoff; (3) a real watched
// drive played out frame by frame; (4) your real extra-point kick animation ending the possession.
const H=require('/home/claude/real/h.js'),fs=require('fs');
(async()=>{const {b,pg,errs}=await H.open({file:process.env.F,w:390,h:844});
const SV={pro:fs.readFileSync('/home/claude/specs/simothy-2037.json','utf8'),col:fs.readFileSync('/home/claude/specs/col-save-2026.json','utf8'),hs:fs.readFileSync('/home/claude/specs/hs-save-2022.json','utf8')};
// one page call per part, 50 overtimes each: a single 10-minute call hits the browser link's own time limit. PART=0..4 runs one part alone.
const part=(p,from)=>pg.evaluate(async(SV,PART,FROM)=>{const o={f:[],stat:{}};const F=(c,m)=>{if(!c&&o.f.length<40)o.f.push(m)};
 const ovT=()=>{const v=document.getElementById('ov');return v&&v.style.display!=='none'?v.innerText:''};const over=()=>g.ph==='ovr';const wait=ms=>new Promise(r=>setTimeout(r,ms));
 const base={};for(const lv of ['pro','col','hs'])base[lv]=JSON.parse(SV[lv]);
 const begin=(lv,kind,first)=>{S=mig(JSON.parse(JSON.stringify(base[lv])));save=()=>{};HM='';startGame0(1,kind);ovHide();g.tossD=1;g.paused=0;g.s=[17,17];g.ph='pre';g.clk=3600;g.half=1;chk(0);if(lv==='pro'){g.otf=first;otPoss();if(first===0){ovHide();otGo(0,1)}}else otPick(first)};
 // ---------------- (1) whole overtimes ----------------
 for(const [lv,kind,N] of [['pro','reg',150],['pro','pp',150],['col','reg',150],['hs','reg',150]].slice(PART,PART+1)){const st={games:0,ends:0,ties:0,maxPoss:0,periods:0};o.stat[lv+'/'+kind]=st;
  for(let gi=FROM;gi<FROM+50;gi++){if(N!==150)break;const first=gi%2;begin(lv,kind,first);st.games++;const hist=[];let guard=0,expectT=first;
   while(!over()&&guard++<80){const n=g.otH.length,t=g.otPos,s0=[...g.s];
    // referee: who should have the ball
    if(lv==='pro'){if(n>0)F(t===1-g.otH[n-1].t,lv+' possession did not alternate')}else{const rd=Math.floor(n/2),f=rd%2===0?g.otf:1-g.otf;F(t===(n%2===0?f:1-f),lv+' wrong team has the ball in round '+(rd+1))}
    const rd=Math.floor(n/2);
    if(t===1){F(/Watch drive/.test(ovT()),lv+' their possession '+(n+1)+' not watchable');if(lv!=='pro')F(g.nx===(lv==='col'?75:90),lv+' their start '+g.nx);
     const R_=g.r;if(lv==='col'&&rd>=2)F(R_&&R_.pl&&R_.pl.length===1&&R_.pl[0].y0===97,'col OT3+ should be one 2-pt try');if(lv!=='pro')F(R_.res!=='Punt','no punts in '+lv+' OT');applyO()}
    else{if(lv!=='pro')F(lv==='col'&&rd>=2?(g.two&&g.y===97):g.y===(lv==='col'?75:90),lv+' your start y '+g.y+' rd '+rd);
     const u=Math.random();
     if(lv==='col'&&rd>=2){g.out=u<.45?{k:'td'}:{k:'play',y:g.y};after()}
     else if(u<.03){g.out={k:'p6'};after()}
     else if(u<.40){g.out={k:'td'};after();if(!over()){const tx=ovT();if(lv==='col'&&rd===1){F(/must go for 2/.test(tx)&&!/Extra point/.test(tx),'col OT2 TD must go for 2');ovHide();two();g.out=Math.random()<.45?{k:'td'}:{k:'play',y:g.y};after()}else{F(/Extra point/.test(tx),lv+' TD with no extra point choice');ovHide();if(Math.random()<.93)g.s[0]++;drvEnd(25,'xp')}}}
     else if(u<.65){g.s[0]+=3;drvEnd(25,'Field goal')}
     else if(lv==='pro'&&u<.75){g.clk=Math.min(3600,g.clk+400);drvEnd(70,'Punt')}
     else drvEnd(lv==='pro'?60:25,'Turnover on downs')}
    // after the possession: was ending (or not) right?
    const n2=g.otH.length,d=g.s[0]-g.s[1],gained=[g.s[0]-s0[0],g.s[1]-s0[1]],defSc=gained[1-t]>0;hist.push([t,gained[t],defSc]);
    if(over()){st.ends++;if(d===0)st.ties++;
     const ok=defSc||(lv==='pro'?((n2>=2&&d!==0)||g.clk>=3600&&kind==='reg'):(n2%2===0&&d!==0));F(ok,lv+'/'+kind+' ended when it should not: '+JSON.stringify(hist)+' '+g.s.join('-')+' clk '+g.clk);
     if(d===0)F(lv==='pro'&&kind==='reg','a tie outside a pro regular-season game');}
    else{const must=defSc&&d!==0||(lv==='pro'?(n2>=2&&d!==0):(n2%2===0&&d!==0));F(!must,lv+'/'+kind+' kept going when it should have ended: '+JSON.stringify(hist)+' '+g.s.join('-'));
     // pro: the next possession starts with a kickoff after a score / new period
     if(lv==='pro'&&/kick off/i.test(ovT())){ovHide();otGo(0,1)}else if(lv==='pro'&&/End of overtime period/.test(ovT())){st.periods++;F(kind==='pp','a new OT period in the regular season');const t2=otWhoNext();ovHide();otKick(t2,'x');if(t2===0){ovHide();otGo(0,1)}}}
    st.maxPoss=Math.max(st.maxPoss,n2)}
   F(over(),lv+' overtime never ended ('+guard+' steps) '+JSON.stringify(hist))}}
 if(PART<4)return o;
 // ---------------- (2) real coin toss buttons (pro) ----------------
 S=mig(JSON.parse(JSON.stringify(base.pro)));save=()=>{};startGame0(1,'pp');ovHide();g.tossD=1;g.s=[20,20];g.half=1;g.clk=3600;g.ph='pre';chk(0);
 const click=re=>{const bt=[...document.querySelectorAll('#ov button')].find(x=>re.test(x.textContent));if(bt)bt.click();return !!bt};
 F(click(/Heads|Watch the toss/),'no toss button');await wait(2500);o.toss=ovT().slice(0,120);F(click(/Kickoff/),'no Kickoff button after the toss');await wait(300);o.afterToss=ovT().slice(0,120);F(/kick off|Watch drive/i.test(ovT()),'toss did not lead to a kickoff / their drive');
 // ---------------- (3) a real watched drive in OT ----------------
 if(!/Watch drive/.test(ovT())){click(/Take the field/);g.s[0]+=3;drvEnd(25,'Field goal');await wait(100)}
 F(/Watch drive/.test(ovT()),'no Watch drive');const nB=g.otH.length,sB=[...g.s];click(/Watch drive/);let k=0,still=0,was='';while(g.watch&&still<240){const z=g.ph;still=z===was?still+1:0;was=z;await wait(250)}/* a long drive on a slow machine is fine; a minute with no change is stuck */F(!g.watch,'watched drive never finished');o.watched={before:sB,after:[...g.s],res:g.r&&g.r.res,poss:g.otH.length,over:over()};F(g.otH.length===nB+1,'watched drive not counted as their possession');
 // ---------------- (4) your real extra point kick ----------------
 S=mig(JSON.parse(JSON.stringify(base.hs)));save=()=>{};startGame0(1,'reg');ovHide();g.tossD=1;g.s=[14,14];g.half=1;g.clk=3600;g.ph='pre';chk(0);otPick(0);g.out={k:'td'};after();F(/Extra point/.test(ovT()),'hs no XP choice');click(/Extra point/);k=0;while(g.otH.length===0&&k++<600)await wait(100);F(g.otH.length===1&&(g.s[0]===21||g.s[0]===20),'real XP kick did not end your possession ('+g.s.join('-')+' poss '+g.otH.length+')');F(/Watch drive/.test(ovT()),'after your XP their possession is not offered');
 return o},SV,p,from);
const r={f:[],stat:{}};for(const p of process.env.PART?[+process.env.PART]:[0,1,2,3,4])for(const from of p<4?[0,50,100]:[0]){const q=await part(p,from);r.f.push(...q.f);for(const k in q.stat){const a=r.stat[k]=r.stat[k]||{},z=q.stat[k];for(const m in z)a[m]=m==='maxPoss'?Math.max(a[m]||0,z[m]):(a[m]||0)+z[m]}for(const k in q)if(k!=='f'&&k!=='stat')r[k]=q[k]}
for(const k in r.stat)if(r.stat[k].games!==150)r.f.push(k+' played '+r.stat[k].games+' of 150');
r.pageErrors=errs.filter(e=>!/ERR_FAILED/.test(e)).slice(0,5);r.ok=!r.f.length&&!r.pageErrors.length;console.log(JSON.stringify(r,null,1));await b.close();process.exit(r.ok?0:1)})();
