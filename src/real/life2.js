// WHOLE FAMILY PATH (Tyler 2026-12-21: "Make sure the marriages work, the kids works, the timing is right. You can have a kid."):
// date -> ring -> propose -> book -> wedding (its real buttons) -> try for a baby at home -> told ~2 weeks later -> born 39 weeks after ->
// ages one year per year -> 8 seasons on: same wife, same kids, nobody doubled, every save/reload identical. Pro path, then the college path.
const H=require('/home/claude/real/h.js'),fs=require('fs');
(async()=>{let all=true;
for(const [kind,file] of [['pro','/home/claude/specs/fresh-long.json'],['col','/home/claude/specs/fresh-col.json']]){
 const {b,pg,errs}=await H.open({file:process.env.F});const j=fs.readFileSync(file,'utf8');
 const o=await pg.evaluate(async(j,kind)=>{const o={kind,log:[],bad:[]},ok=(c,m)=>{if(!c)o.bad.push(m)};
  window.confirm=()=>true;window.alert=()=>{};window.prompt=()=>null;
  try{S=mig(JSON.parse(j));SLOT=4;LASTJ='';S.cash=5e7;S.gf=null;S.kids=[];S.preg=null;S.pg=null;hub();
   ok(S.stage===kind,'save stage is '+S.stage);
   const T=()=>S.stage==='pro'?calT():null;
   const step=()=>{const c=S.stage==='col',e=c?cevt():pevt();const k0=JSON.stringify([yrN(),S.wk,S.ofs&&S.ofs.w,S.pb&&[S.pb.r,S.pb.done,S.pb.pbw],S.csum?1:0,S.psum?1:0,S.cb&&S.cb.r]);
     if(c){if(e.t==='sum')colNext();else if(e.t==='cfpbye'){cfpAdv(0)}else if(e.t==='bye')cWeek(null);else simUser()}
     else{if(!e)pNext();else if(e.t==='pbw')pbwDo();else if(e.o!=null)simUser();else pNext()}
     save();try{ovHide()}catch(x){}hub();
     const k1=JSON.stringify([yrN(),S.wk,S.ofs&&S.ofs.w,S.pb&&[S.pb.r,S.pb.done,S.pb.pbw],S.csum?1:0,S.psum?1:0,S.cb&&S.cb.r]);
     if(k1===k0){step.st=(step.st||0)+1;if(step.st>1){const bs=[...ui.querySelectorAll('button')].filter(x=>!x.disabled&&x.offsetParent);const p=bs.find(x=>/test|continue|ok|next|sim|accept|got it/i.test(x.textContent));if(p)p.click();hub()}}else step.st=0};
   const click=re=>{const x=[...document.querySelectorAll('button')].filter(q=>q.offsetParent).find(q=>re.test(q.textContent));if(!x)return false;x.click();return true};
   const fam=s=>JSON.stringify([s.gf&&[s.gf.n,s.gf.status,s.gf.wy],(s.kids||[]).map(k=>[k.n,k.g,k.born,k.bt,k.mom,k.sport,k.tal]),s.preg||null,s.pg&&s.pg.cur||null]);
   const reload=l=>{save();const a=fam(S),s2=mig(JSON.parse(dz(ez(JSON.stringify(S)))));ok(a===fam(s2),l+': family changed on reload '+a+' -> '+fam(s2))};
   // the same object the game makes when she says yes
   S.gf={cls:S.stage=='col'?2:0,n:'Maya Rivers',age:22,why:'fame',team:'Test',hc:'#5a3825',skc:'#d9a066',aff:90,af2:1,wks:12,status:'dating',f0:fans()};hub();
   propose();ok(!/engaged/.test(S.gf.status),'engaged with no ring');ok(/ring yet/i.test(document.body.innerText),'no "you need a ring" message');ovHide();
   shopBuy('r5','ring');shopBuy('b2','band');shopBuy('s3','suit');ok(owns('b2'),'bands not bought');
   let tr=0;while(S.gf&&S.gf.status!=='engaged'&&tr++<30){if(!owns('r5')&&!SHOP.some(x=>x[1]=='ring'&&owns(x[0])))shopBuy('r5','ring');S.gf.aff=95;propose();ovHide()}
   ok(S.gf&&S.gf.status==='engaged','never got engaged');o.log.push('engaged after '+tr);reload('engaged');
   S.gf.aff=95;wedPlan();wedDate(2);const D=wedDates(),jx=D.findIndex(d=>d.ok&&d.k!=='wkd');const jj=jx>=0?jx:D.findIndex(d=>d.ok);o.log.push('dates '+D.map(d=>d.k+(d.ok?'+':'-')).join(','));ok(jj>=0,'no date works at all: '+D.map(d=>d.lab+':'+d.why).join(' | '));
   if(jj>=0){const c0=S.cash;wedBook(2,jj);ok(S.cash<c0,'wedding was free');ok(!!S.gf.wsch,'booking not saved');reload('booked');
    let g=0;while(!wedDue()&&g++<60)step();o.log.push('wedding day after '+g+' advances ('+D[jj].k+')');ok(wedDue(),'wedding day never came');hub();ok(/wedding day/i.test(ui.innerText),'no wedding day card on the hub');
    ok(click(/Sim the wedding/),'no Sim the wedding button');for(const r of [/Here she comes/,/Say your vows/,/Heartfelt/,/Reception/,/^Finish/])ok(click(r),'wedding button missing '+r);ovHide();hub()}
   ok(S.gf&&S.gf.status==='married'&&S.gf.home,'not married: '+(S.gf&&S.gf.status));ok((S.aw||[]).filter(a=>/Married Maya/.test(a)).length===1,'wedding not recorded exactly once');reload('married');
   // kids
   const births=[];let told=null,conc=null,seen=0;const y0=yrN(),st0=S.stage;let n=0;const age0={};
   while(yrN()-y0<(kind==='pro'?8:3)&&n++<700&&(S.stage===st0)){
     if(kind==='pro'){const P=pgS();if((S.kids||[]).length<3&&!P.cur){S.gf.aff=95;hmWoo2(1);ovHide();if(P.cur){conc=calT();told=null}}}
     else if((S.kids||[]).length<2&&!S.preg){S.gf&&(S.gf.aff=95);hmWoo2(1);if(S.preg)conc=yrN()}
     if(kind==='col'&&S.cy>=4&&cevt().t==='sum')break;
     const kb=(S.kids||[]).length,yb=yrN();step();
     if(kind==='pro'){const c=pgS().cur;if(c&&c.disc&&told==null){told=calT();ok(told-conc>=2&&told-conc<7,'told '+(told-conc)+' weeks in')}}
     if((S.kids||[]).length>kb){const k=S.kids[S.kids.length-1];ok(S.kids.length===kb+1,'more than one baby at once');births.push([k.n,k.born,kind==='pro'?+(k.bt-conc).toFixed(1):yrN()-conc]);if(kind==='pro')ok(k.bt-conc>=39&&k.bt-conc<44,'born '+(k.bt-conc)+' weeks after');else ok(yrN()===conc+1,'college baby born '+(yrN()-conc)+' years later')}
     if(yrN()!==yb){(S.kids||[]).forEach((k,i)=>{const a=typeof kidAge==='function'?kidAge(k):k.age,want=yrN()-k.born;ok(Math.abs(a-want)<=1,k.n+' born '+k.born+' is '+a+' in '+yrN());ok(age0[i]==null||a-age0[i]===1,k.n+' aged '+(a-age0[i])+' in one year');age0[i]=a});ok(S.gf&&S.gf.n==='Maya Rivers'&&S.gf.status==='married','wife lost in '+yrN()+': '+JSON.stringify(S.gf).slice(0,90));reload(''+yrN())}
   }
   const names=(S.kids||[]).map(k=>k.n);ok(new Set(names).size===names.length,'two kids share a name '+names);o.births=births;o.kids=(S.kids||[]).map(k=>k.n+' '+k.g+' born '+k.born+' age '+kidAge(k));o.end=S.stage+' '+yrN()+' after '+n;ok(births.length>0,'no kid was ever born');
   famV();ok(names.every(x=>ui.innerText.includes(x.split(' ')[0])),'a kid is missing from the Family page');ok(!/undefined|NaN/.test(ui.innerText),'undefined/NaN on the Family page');
  }catch(e){o.err=e.message+' '+(e.stack||'').split('\n').slice(1,4).join(' ')}
  o.bad=[...new Set(o.bad)].slice(0,15);return o},j,kind);
 o.pageErrors=errs.filter(e=>!/ERR_FAILED/.test(e)).slice(0,3);if(o.err||o.bad.length||o.pageErrors.length)all=false;console.log(JSON.stringify(o,null,1));await b.close()}
console.log(all?'LIFE2 OK':'LIFE2 FAIL')})();
