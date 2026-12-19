// Your box scores add up to your real season (Tyler 2026-11-16: "make sure all box scores match all stat seasonal ... update by the week
// by the game ... no future stats shown"). Simmons 2037 (11 games): box scores said 2,417 yds / 16 TD; real season 2,843 / 27.
const H=require('/home/claude/real/h.js'),fs=require('fs');
(async()=>{const {b,pg,errs}=await H.open({});const j=fs.readFileSync(process.env.UBX_SAVE||'/home/claude/specs/simothy-2037.json','utf8');
const out=await pg.evaluate(async(j)=>{const o={};try{window.confirm=()=>true;window.alert=()=>{};S=mig(JSON.parse(j));SLOT=4;LASTJ='';save=()=>{};
 const me=()=>{szCache=null;const z=(szGet()[0]||{})[S.name]||{};return {g:z.g,att:z.pa,cmp:z.pc,yds:z.py,td:z.ptd,int:z.pint,ry:z.ry,rtd:z.rtd}};
 const real=()=>{const s=uglSeason();return {g:s.g,att:s.att,cmp:s.cmp,yds:s.yds,td:s.td,int:s.int,ry:s.ry,rtd:s.rtd}};
 const eq=(a,b)=>['att','cmp','yds','td','int'].every(k=>a[k]===b[k]);
 {let k=0,played=0;while(k++<120&&played<6){const e=pevt();if(!e)break;if(e.t=='pro'){if(!pStarter())S.instS=1;psim(e);played++}else if(e.t=='sum'){try{if(!S.psum)mkPsum();offStart();let q=0;while(S.ofs&&q++<20)offNext()}catch(x){}if(pevt().t=='sum')pNext()}else if(e.t=='fa'){if(Array.isArray(S.fa)&&S.fa.length)faSign(0);else S.fa=null}else if(e.t=='bye')pWeek(null);else if(e.t=='ppbye')ppAdv(0);else if(e.t=='pp'||e.t=='pbw')psim(e);else break}o.played=played}   /* practice saves can stop between seasons: play 6 games of the next season first */
 o.A_before=me();hub();o.A_after=me();o.A_real=real();o.A_match=eq(o.A_after,o.A_real)&&o.A_after.ry===o.A_real.ry&&o.A_after.rtd===o.A_real.rtd;
 // B: every game's line is sane (cmp<=att) and stays the same each time it's read
 const G=uglGames();o.B_games=G.length;o.B_sane=G.every(x=>{const L=S.ugl[x.k];return L&&L.cmp<=L.att&&L.yds>=0});
 const k0=G[0];const r1=JSON.stringify(bxGet(k0.w,0,k0.o).A);delete S.bx;szCache=null;const r2=JSON.stringify(bxGet(k0.w,0,k0.o).A);o.B_stable=r1===r2;
 // C: play 2 more weeks: still matches after each one
 const step=()=>{let g_=0;while(g_++<4){const e=pevt();if(e.t=='pro'){psim(e);hub();return}if(e.t=='bye'){pWeek(null);hub();return}hub()}};
 step();o.C_w1=eq(me(),real());step();o.C_w2=eq(me(),real());o.C_games=me().g+'/'+real().g;
 // D: nothing from weeks not played yet
 const wk=S.wk||0;o.D_dbg={wk,ugl:Object.keys(S.ugl).map(k=>+k.split('|')[1]).sort((a,b)=>b-a).slice(0,3),gr:Object.keys(S.gr||{}).map(Number).sort((a,b)=>b-a).slice(0,3)};const pre=grK()+'|';o.D_noFuture=Object.keys(S.ugl).filter(k=>k.startsWith(pre)).every(k=>{const w=+k.split('|')[1];return w<=wk})&&Object.keys(szGet()[0]||{}).length>0&&Object.keys(S.gr||{}).every(w=>+w<=wk);
}catch(e){o.err=e.message+' | '+(e.stack||'').split('\n').slice(1,3).join(' ')}return o},j);
out.pageErrors=errs.filter(e=>!/ERR_FAILED/.test(e)).slice(0,3);console.log(JSON.stringify(out,null,1));await b.close()})();
