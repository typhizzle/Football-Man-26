// Builds a practice takeover career (an existing NFL QB, 2 seasons + 3 weeks played) for the cloud-folder tests. Not anyone's real save.
const H=require('/home/claude/real/h.js'),fs=require('fs');
(async()=>{const {b,pg}=await H.open({file:process.env.F});
const out=await pg.evaluate(async()=>{const warn=[];window.confirm=()=>true;window.alert=()=>{};localStorage.clear();SLOT=4;newC();tkStart();await new Promise(r=>setTimeout(r,1200));const e=tkList()[0];tkGo(e.i);try{ovHide()}catch(_){}
 const T_=(s,f)=>{try{return f()}catch(e){warn.push(s+': '+e.message);return null}};
 const key=()=>JSON.stringify([S.stage,S.py,S.wk,S.psum?1:0,S.pb&&S.pb.r,S.pb&&S.pb.done,S.pb&&S.pb.pbw,yrN()]);
 const adv=acts=>{const k0=key();for(const [n,f] of acts){if(typeof window[n]!=='function'&&!f)continue;T_(n,f||(()=>window[n]()));if(key()!==k0)return true}warn.push('stuck at '+k0);return false};
 const y0=yrN();let g=0;while(S.stage=='pro'&&g++<4000&&!((yrN()-y0)>=2&&S.wk>=3)){const e=T_('pevt',()=>pevt());if(!e){T_('pNext',()=>pNext());continue}
  const ok=e.o!=null?adv([['simUser'],['play'],['pplay']]):e.t=='pbw'?adv([['pbgSim'],['pbwDo'],['play']]):e.t=='sum'?adv([['offRun',()=>{offStart();let k=0;while(S.ofs&&k++<20)offNext()}],['pNext'],['play'],['pplay']]):adv([['play'],['pplay'],['pNext']]);if(!ok)break}
 T_('save',()=>save());return {j:JSON.stringify(S),Y:yrN(),wk:S.wk,name:S.name,warn:warn.slice(0,5)}});
fs.writeFileSync('/home/claude/specs/fresh-tk.json',out.j);console.log(JSON.stringify({Y:out.Y,wk:out.wk,name:out.name,warn:out.warn,bytes:out.j.length}));await b.close()})();
