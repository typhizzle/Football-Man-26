// Everyone's box scores add up to their season (Tyler 2026-11-16: "My box score adds up to my stats, but does everyone's?").
// A brand-new takeover league plays a full regular season; then every player's recorded season line is compared with the sum of his box scores.
const H=require('/home/claude/real/h.js');
(async()=>{const {b,pg,errs}=await H.open({file:process.env.BX_FILE});
await pg.evaluate(()=>{window.confirm=()=>true;window.alert=()=>{};localStorage.clear();SLOT=5;newC();tkStart()});await new Promise(r=>setTimeout(r,1500));
const out=await pg.evaluate(()=>{const o={};try{save=()=>{};const e0=tkList().find(x=>/Nugent/.test(x.n))||tkList()[0];tkGo(e0.i);ovHide();
 let g_=0;while(g_++<40){const e=pevt();if(e.t=='pro')psim(e);else if(e.t=='bye')pWeek(null);else break;hub()}o.stopAt=pevt().t;o.wk=S.wk;
 szCache=null;const Z=szGet();const box={};for(const ti in Z)for(const n in Z[ti]){const z=Z[ti][n];(box[n]=box[n]||{py:0,ry:0,recy:0,ptd:0,rtd:0,rectd:0});box[n].py+=z.py;box[n].ry+=z.ry;box[n].recy+=z.recy;box[n].ptd+=z.ptd;box[n].rtd+=z.rtd;box[n].rectd+=z.rectd}
 // finish the season (playoffs) and write the season lines
 g_=0;while(g_++<30){const e=pevt();if(e.t=='pp'||e.t=='pbw')psim(e);else if(e.t=='ppbye')ppAdv(0);else break;hub()}try{if(!S.psum)mkPsum()}catch(e){}
 const Y=2026;let n=0,ok=0;const bad=[];
 for(const k in S.ro){if(!/^h\.\d+$/.test(k))continue;(S.ro[k]||[]).forEach(x=>{if(!x||!x.h||x.n===S.name)return;const r=x.h.find(q=>q[0]===Y);const B=box[x.n];if(!r||!B)return;const g=SG(x.pos);let want=null,have=null;
  if(g=='q'){want=B.py;have=r[2]}else if(g=='r'){want=B.ry;have=r[2]}else if(g=='w'){want=B.recy;have=r[2]}else return;n++;if(Math.abs(want-have)<=Math.max(2,want*.0))ok++;else if(bad.length<25){const ti=+k.slice(2);const wk=[];const G=S.gr||{};for(const w in G)(G[w]||[]).forEach(gm=>{if(gm&&gm.length>=4&&(gm[0]===ti||gm[1]===ti)){const bx=bxGet(+w,gm[0],gm[1]);const sd=bx&&(bx.A.ti===ti?bx.A:bx.B);const inb=sd&&[...(sd.pass||[]),...(sd.rush||[]),...(sd.rec||[])].some(p=>p&&p.n===x.n);wk.push(w+(inb?'+':'-')+((S.bx||{})[bxKey(+w,gm[0],gm[1])]?'s':''))}});bad.push(k+' '+x.n+' '+x.pos+' box '+want+' vs line '+have+' gm '+(x.gm||0)+' gmW '+JSON.stringify((x.gmW||[]).map(q=>q.split('|')[1]))+' wk '+wk.join(' '))}})}
 o.userTeam='h.0';o.checked=n;o.match=ok;o.bad=bad;o.allMatch=n>100&&ok===n;
}catch(e){o.err=e.message+' | '+(e.stack||'').split('\n').slice(1,3).join(' ')}return o});
out.pageErrors=errs.filter(e=>!/ERR_FAILED/.test(e)).slice(0,3);console.log(JSON.stringify(out,null,1));await b.close()})();
