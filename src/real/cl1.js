// Cloud saves always fit and never fail silently (Tyler 2026-11-14: "I simulated, and then now I'm back at
// the very beginning"). A fake cloud that enforces the real 256 KB document limit. Fails on V251.
const H=require('/home/claude/real/h.js'),fs=require('fs');
(async()=>{const {b,pg,errs}=await H.open({});const j=fs.readFileSync('/home/claude/specs/tyler-save-snapshot-2026-11-07.json','utf8');
const r=await pg.evaluate(async(j)=>{const out={};try{
 const store={};let failAll=false;const DB={doc:k=>({get:async()=>({exists:k in store,data:()=>store[k]}),set:async o=>{if(failAll)throw new Error('network down');const n=JSON.stringify(o).length;if(n>256*1024)throw new Error('document too large ('+Math.round(n/1024)+' KB)');store[k]=JSON.parse(JSON.stringify(o))}})};
 window.claude={use:async k=>k==='user'?{id:async()=>'tyler'}:k==='db'?DB:null};
 for(const k of Object.keys(localStorage))localStorage.removeItem(k);
 const s=await readCode(j);S=s;SLOT=1;LASTJ='';await cloudInit();
 // grow the save well past one document, like a season of simulating does
 S.wk=15;S.bigPad=Array.from({length:4000},(_,i)=>({n:'pad'+i,h:[[2035,i%32,i*3,i%17,i*2,1]]}));save();try{zFlush()}catch(e){}
 const ts=S.ts;cloudQ();for(let i=0;i<50&&!store['data/users/tyler/slot1'];i++)await new Promise(r=>setTimeout(r,400));await new Promise(r=>setTimeout(r,600));   // wait for the upload itself (2026-12-29: a busy machine needs more than a fixed 2.6 s)
 const head=store['data/users/tyler/slot1'];out.A_uploaded=!!head;out.A_pieces=head&&head.n;out.A_noWarning=!S.cloudErr;
 out.A_biggestDocKB=Math.round(Math.max(...Object.values(store).map(o=>JSON.stringify(o).length))/1024);
 // the device copy disappears; the cloud must give back THIS save, not an old one
 // (2026-12-29: on a busy machine the game can autosave again before the upload, so compare with what is on the device once the upload has settled)
 const _sv=save;save=()=>{};try{zFlush()}catch(e){}cloudQ();for(let k=0,l='';k<40;k++){await new Promise(r=>setTimeout(r,1000));const h=JSON.stringify(store['data/users/tyler/slot1']||0);if(h===l&&k>4)break;l=h}const _raw=()=>{try{return JSON.parse(dz(localStorage.getItem(K+'_1')))}catch(e){return null}};const dev=_raw();out.ts=[ts,dev&&dev.ts];
 for(const k of Object.keys(localStorage))localStorage.removeItem(k);await cloudInit();
 const bk0=_raw();const back=load(1);out.B_restored=!!back;out.B_sameWeek=back&&back.wk===15;out.ts.push(back&&back.ts);out.B_sameTs=bk0&&dev&&bk0.ts===dev.ts&&bk0.ts>=ts;const _c=o=>JSON.stringify(o,(k,v)=>v&&typeof v=='object'&&!Array.isArray(v)?Object.fromEntries(Object.keys(v).sort().map(q=>[q,v[q]])):v);out.B_players=dev?JSON.stringify(dev.ro||{}).length:0;out.B_sameSave=!!bk0&&!!dev&&_c({...bk0,ts:0,cloudErr:0,cloudOk:0})===_c({...dev,ts:0,cloudErr:0,cloudOk:0});   /* the stored bytes: load() fills the scores this test skipped at random */out.B_diff=bk0&&dev?[...new Set([...Object.keys(bk0),...Object.keys(dev)])].filter(k=>!['ts','cloudErr','cloudOk'].includes(k)&&JSON.stringify(bk0[k])!==JSON.stringify(dev[k])).map(k=>k+': dev '+String(JSON.stringify(dev[k])).slice(0,90)+' / cloud '+String(JSON.stringify(bk0[k])).slice(0,90)):null;out.B_padKept=back&&Array.isArray(back.bigPad)&&back.bigPad.length===4000;out.B_rostersBack=back&&!!back.ro&&Object.keys(back.ro).length>0;
 save=_sv;
 // short code for a big save
 S=back;SLOT=1;window._lastShortCode='';const full=await mkCode();const sc=window._lastShortCode;out.C_shortCode=sc;
 const s2=sc?await readCode(sc):null;out.C_shortCodeLoads=!!s2&&s2.wk===15&&Array.isArray(s2.bigPad)&&s2.bigPad.length===4000;
 // a failure is shown, not swallowed
 failAll=true;HM='';S.cloudErr=0;S.wk=16;save();cloudQ();await new Promise(r=>setTimeout(r,2600));out.D_failureShown=!!S.cloudErr&&/catching up/.test(String(S.fmsg||'')+String(HM||''))&&!/Cloud backup failed/.test(HM); /* Tyler 2026-11-15: never a scary failure; a calm note, game safe on the phone */
 // an old one-piece backup still loads
 failAll=false;const small={...JSON.parse(j)};small.ts=Date.now()+99999;store['data/users/tyler/slot2']={z:await gzS(JSON.stringify(small))};
 await cloudInit();const s3=load(2);out.E_oldFormatLoads=!!s3&&s3.name===small.name;
}catch(e){out.err=e.message+' | '+(e.stack||'').split('\n')[1]}return out},j);
r.pageErrors=errs.filter(e=>!/ERR_FAILED/.test(e)).slice(0,3);console.log(JSON.stringify(r,null,1));await b.close()})();
