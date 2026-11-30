// Games started (Tyler 2026-11-16): every box score has its 23 starters; a QB starts every game he isn't hurt; league stats show GS;
// player cards and your career page show GS by season + career.
const H=require('/home/claude/real/h.js');
(async()=>{const {b,pg,errs}=await H.open({file:process.env.GS_FILE});
await pg.evaluate(()=>{window.confirm=()=>true;window.alert=()=>{};localStorage.clear();SLOT=5;newC();tkStart()});await new Promise(r=>setTimeout(r,1500));
const out=await pg.evaluate(()=>{const o={};try{save=()=>{};const e0=tkList().find(x=>/Nugent/.test(x.n))||tkList()[0];tkGo(e0.i);ovHide();
 let g_=0;while(g_++<40){const e=pevt();if(e.t=='pro')psim(e);else if(e.t=='bye')pWeek(null);else break;hub()}
 szCache=null;const Z=szGet();let bad23=0,teams=0;const qbBad=[];
 S.T.forEach((t,ti)=>{const G=(t.w||0)+(t.l||0)+(t.t||0);if(!G)return;teams++;const tot=Object.values(Z[ti]||{}).reduce((a,z)=>a+(z.gs||0),0);if(tot!==G*23)bad23++;
  const L=rost('h.'+ti),q=L[0];if(ti===0||!q)return;/* the 2026 Rodney story changes these teams' QBs mid-season on purpose */if(S.rd26&&['PIT','ATL','IND'].includes((S.lg&&S.lg.T&&S.lg.T[pIdx(t)]&&S.lg.T[pIdx(t)].code)||(typeof TA!=='undefined'&&TA[pIdx(t)])||''))return;const z=(Z[ti]||{})[q.n]||{};const out=(q.gmW||[]).filter(k=>+k.split('|')[1]<18).length;if((z.gs||0)!==G-Math.min(G,out)&&qbBad.length<5)qbBad.push(q.n+' gs '+(z.gs||0)+' G '+G+' out '+out)});
 o.A_dbg=[];if(0)S.T.forEach((t,ti)=>{const G=(t.w||0)+(t.l||0)+(t.t||0);const tot=Object.values(Z[ti]||{}).reduce((a,z)=>a+(z.gs||0),0);if(tot!==G*23&&o.A_dbg.length<4){const wk=[];const GR=S.gr||{};for(const w in GR)(GR[w]||[]).forEach(gm=>{if(gm&&gm.length>=4&&(gm[0]===ti||gm[1]===ti)){const bx=bxGet(+w,gm[0],gm[1]);const sd=bx&&(bx.A.ti===ti?bx.A:bx.B);const n=sd&&sd.gs?sd.gs.length:-1;const u=sd&&sd.gs?new Set(sd.gs).size:-1;if(n!==23||u!==23)wk.push(w+':'+n+'/'+u+((S.bx||{})[bxKey(+w,gm[0],gm[1])]?'s':''))}});o.A_dbg.push(ti+' tot '+tot+' vs '+G*23+' '+wk.join(' '))}});o.A_teams=teams;o.A_23each=bad23===0;o.B_qb=qbBad;o.B_ok=qbBad.length===0;
 lgsV();o.C_league=/ GS/.test(ui.innerText);
 const me=(Z[0]||{})[S.name]||{};o.D_me=me.gs;
 g_=0;while(g_++<30){const e=pevt();if(e.t=='pp'||e.t=='pbw')psim(e);else if(e.t=='ppbye')ppAdv(0);else break;hub()}try{if(!S.psum)mkPsum()}catch(e){}
 const L1=rost('h.1');pCard(1,0);o.E_card=/Games started/.test(ui.innerText)&&/Career/.test(ui.innerText)&&!!(L1[0].gsH&&L1[0].gsH[2026]!=null);
 career();o.E_mine=/Games started/.test(ui.innerText)&&!!(S.gsH&&S.gsH[2026]!=null);
}catch(e){o.err=e.message+' | '+(e.stack||'').split('\n').slice(1,3).join(' ')}return o});
out.pageErrors=errs.filter(e=>!/ERR_FAILED/.test(e)).slice(0,3);console.log(JSON.stringify(out,null,1));await b.close()})();
