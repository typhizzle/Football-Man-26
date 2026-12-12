// Camo Phillips easter egg (Tyler 2026-12-12): a career named "Camo Phillips" is a standing gray dapple dachshund with Camo's
// face. Looks only: same limbs as a person (legs L, arms A), so the field, walking and hats all work, other people stay people,
// and nothing is written to the save.
const H=require('/home/claude/real/h.js');
(async()=>{const {b,pg,errs}=await H.open({file:process.env.F,w:390,h:844});const w=ms=>new Promise(r=>setTimeout(r,ms));
await pg.evaluate(async()=>{window.confirm=()=>true;window.alert=()=>{};S=null;SLOT=9;newC();const set=(i,v)=>{const e=document.getElementById(i);if(e)e.value=v};set('nm','camo  phillips');set('cslv','pro');csGo();await new Promise(r=>setTimeout(r,1500));save=()=>{};HM='';hub()});
const o=await pg.evaluate(async()=>{const o={};try{
 const before=JSON.stringify(S);
 const me=mk3(S.jy,1.2,0,null,S.ap,1);o.A_userIsDog=!!me.camo&&me.L.length===2&&me.A.length===2;
 const art=mk3(S.jy,1.1,0,{nm:'X',num:7},S.ap,0,1);o.A_articulated=!!art.camo&&!!art.L[0].S&&!!art.A[0].F;
 const npc=mk3(S.jy,1.2,0,null,{sk:1,hr:1,hcl:'#000000',fh:0,ht:1,bd:1},1);o.B_othersArePeople=!npc.camo;
 const sap=S.ap;S.ap={...sap,fem:1};o.C_femaleLookStillDog=!!mk3(S.jy,1.2,0,null,S.ap,1).camo;S.ap=sap;
 try{hatOn(me,'pumpkin');hatOn(me,'witch');o.D_hats=true}catch(e){o.D_hats='ERR '+e.message}
 const nm=S.name;S.name='Test Guy';o.E_otherNameIsPerson=!mk3(S.jy,1.2,0,null,S.ap,1).camo;S.name=nm;
 o.F_saveUntouched=JSON.stringify(S)===before;
 // the field: start a game, snap a play and run it
 startGame0(1,'reg');let pp=null;for(const c in PB)PB[c].forEach((p,i)=>{if(!pp&&p[1]=='pass')pp=[c,i]});g.ph='pre';g.y=25;setup(0);
 let dogs=0;scn.traverse(x=>{if(x.camo)dogs++});o.G_fieldDog=dogs;
 snap(pp[0],pp[1]);for(let k=0;k<90;k++){try{upd(.03)}catch(e){o.G_err=String(e.message);break}}o.G_playRan=!o.G_err;
 }catch(e){o.err=String(e.stack).slice(0,300)}return o});
// walking at home (the real walk loop for 2 s)
const o2=await pg.evaluate(async()=>{const o={};try{M='hub';hub();homeWalk();await new Promise(r=>setTimeout(r,300));o.H_homeDog=!!(LR&&LR.pm&&LR.pm.camo);LR.tg={x:LR.p.x+3,z:LR.p.z-3};await new Promise(r=>setTimeout(r,2000));o.H_walked=Math.hypot(LR.p.x,LR.p.z)>0}catch(e){o.err2=String(e.stack).slice(0,300)}return o});
Object.assign(o,o2);
const e=errs.filter(x=>!/ERR_FAILED|favicon|Failed to load/.test(x));o.errors=e.slice(0,3);
const ok=o.A_userIsDog&&o.A_articulated&&o.B_othersArePeople&&o.C_femaleLookStillDog&&o.D_hats===true&&o.E_otherNameIsPerson&&o.F_saveUntouched&&o.G_fieldDog>=1&&o.G_playRan&&o.H_homeDog&&!o.err&&!o.err2&&!e.length;
console.log(JSON.stringify(o));console.log(ok?'PASS camo1':'FAIL camo1');await b.close();process.exit(ok?0:1)})();
