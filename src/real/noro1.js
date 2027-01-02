// A CAREER WITH ITS ROSTERS ALWAYS OPENS, ONE WITHOUT THEM NEVER GETS MADE-UP ONES (2027-01-02). A leftover "rosters didn't load" mark kept a good career shut forever.
const H=require('./h.js');(async()=>{const {b,pg,errs}=await H.open({file:process.env.F});const r=await pg.evaluate(async()=>{window.confirm=()=>true;window.alert=()=>{};S=null;SLOT=9;newC();const e=document.getElementById('cslv');e.value='pro';e.onchange&&e.onchange();csGo();try{if(LR)lrExit()}catch(x){}ovHide();await new Promise(r=>setTimeout(r,800));proStart(5,40);await new Promise(r=>setTimeout(r,600));try{if(LR)lrExit()}catch(x){}ovHide();hub();save();
 const good=JSON.stringify(S),ids=s=>{const o=[];for(const k in s.ro)if(Array.isArray(s.ro[k]))s.ro[k].forEach(x=>x&&o.push(k+x.pid+x.n));return o.sort().join()},o={stage:S.stage};
 const go=f=>{const d=JSON.parse(good);f(d);const q=ids(d);S=mig(d);SLOT=9;hub();const r={open:!!S,same:!!S&&ids(S)===q};try{ovHide()}catch(e){}return r};
 o.plain=go(d=>{});o.stale=go(d=>{d._noro=1});o.stale2=go(d=>{});o.empty=go(d=>{d.ro={}});
 o.fake=go(d=>{d._noro=1;for(const k in d.ro)if(Array.isArray(d.ro[k]))d.ro[k].forEach((x,i)=>{if(!x)return;x.pid='zz'+k+i;x.n='New Guy '+i})});
 o.half=go(d=>{d._noro=1;for(const k of Object.keys(d.ro).slice(0,25))delete d.ro[k]});return o});
r.errs=errs.filter(e=>!/ERR_|Failed to load/.test(e)).slice(0,2);r.pass=r.stage==='pro'&&r.plain.open&&r.plain.same&&r.stale.open&&r.stale.same&&r.stale2.open&&!r.empty.open&&!r.fake.open&&!r.half.open&&!r.errs.length;console.log(JSON.stringify(r));await b.close()})()
