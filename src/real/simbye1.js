// A "Sim this game" tap when there is no game (a second quick tap on the old button: bye week, season over) must not crash or
// change the career (found by carry1 on 2026-12-11; it was in the live version too). High school, college and the pros.
const H=require('./h.js');(async()=>{const {b,pg,errs}=await H.open({file:process.env.F});const F=[];
const r=await pg.evaluate(async()=>{window.alert=()=>{};window.confirm=()=>true;const W_=ms=>new Promise(r=>setTimeout(r,ms));const out={};
 const mk=async(kind)=>{localStorage.clear();S=null;SLOT=1;newC();posPick('QB');if(kind==='col'){$('#cslv').value='col'}if(kind==='pro'){tkStart();await W_(400);[...document.querySelectorAll('#ui button')].find(x=>/tkGo/.test(x.getAttribute('onclick')||'')).click()}else csGo();await W_(300);try{if(LR)lrExit()}catch(e){}try{ovHide()}catch(e){}};
 const ev=()=>S.stage==='pro'?pevt():S.stage==='col'?cevt():evt();
 const tap=()=>{const bt=document.createElement('button');bt.setAttribute('onclick','simUser()');document.body.appendChild(bt);bt.click();bt.remove()};
 for(const kind of ['hs','col','pro']){await mk(kind);const res={stage:S.stage};
  // a bye week
  let wk=-1;for(let k=0;k<20;k++){S.wk=k;try{if(ev().t==='bye'){wk=k;break}}catch(e){}}res.bye=wk;
  if(wk>=0){S.wk=wk;const k0=JSON.stringify([S.wk,S.cs,S.T.map(t=>t.w+'-'+t.l)]);let err=null;try{tap();await W_(200)}catch(e){err=String(e)}res.byeErr=err;res.byeSame=JSON.stringify([S.wk,S.cs,S.T.map(t=>t.w+'-'+t.l)])===k0}
  out[kind]=res}
 return out});
const pe=errs.filter(e=>!/ERR_FAILED|favicon|ERR_INTERNET|net::/.test(e));if(pe.length)F.push('page errors '+pe.slice(0,3).join(' | '));
for(const k in r){const x=r[k];if(x.bye<0)F.push(k+': no bye week found to test');else{if(x.byeErr)F.push(k+': crash '+x.byeErr);if(!x.byeSame)F.push(k+': a Sim tap on a bye week changed the career')}}
console.log(JSON.stringify({r,F},null,1));console.log(F.length?'FAIL simbye1':'PASS simbye1');await b.close()})();
