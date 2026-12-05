// FANS v2 (Tyler 2026-12-05: "+3 fans ... Should be ... at least hundreds, if not thousands ... You could possibly lose fans, win fans ... recording songs with TyPhizzle & Wesscoastt"):
// every fan message shows a real number (never a popularity point like "+3"), a small boost is hundreds, songs can win or lose fans and say how many.
const H=require('./h.js');(async()=>{const {b,pg,errs}=await H.open({file:process.env.F,w:390,h:844});const F=[];const ok=(c,m)=>{if(!c)F.push(m)};
const o=await pg.evaluate(()=>{localStorage.clear();window.alert=()=>{};SLOT=3;S=null;newC();posPick('QB');csGo();try{jsave(1)}catch(e){}try{if(LR)lrExit()}catch(e){}
 const R_={};const said=[];const _t=talk;talk=function(){said.push([...arguments].filter(x=>typeof x==='string').join(' | '));try{return _t.apply(this,arguments)}catch(e){}};
 // songs at three fan levels
 const res=[];for(const fn of [5000,80000,3000000]){S.fanN=fn;S.fanF=fn;S.popSeen=S.pop;for(let i=0;i<40;i++){S.songY='';said.length=0;const f0=S.fanN;songMake(['rbs','hot','pg','new'][i%4],['hard','melodic','funny'][i%3],1);const l=said.slice(-1)[0]||'';res.push({fn,d:S.fanN-f0,l:l.slice(-90)});S.fanN=fn;S.fanF=fn;S.popSeen=S.pop}}
 R_.songs=res;
 // a GSPN-style lower-case line and a capital one, through the hub message
 S.pop=40;S.fanN=50000;S.popSeen=S.pop;S.fanMsgN=S.fanN;S.pop=43;S.fmsg='🧾 You proved him wrong: +2 training points, fans +3.';hub();R_.fmsg=ui.innerText.match(/[^\n]*proved him wrong[^\n]*/)?.[0]||'';
 S.fanMsgN=S.fanN;S.pop=Math.max(0,S.pop-1);talk('mate','Test','x','happy',[['ok','ovHide()']],'Fans -1 · buy a suit in the Shop');R_.minus=document.getElementById('ov').innerText.replace(/\n/g,' ');ovHide();
 return R_});
const s=o.songs;const up=s.filter(x=>x.d>0),dn=s.filter(x=>x.d<0);
ok(up.length>=10&&dn.length>=3,'songs should mostly win but sometimes lose fans: up '+up.length+' down '+dn.length);
ok(s.every(x=>x.d!==0),'a song changed no fans');
ok(s.every(x=>Math.abs(x.d)>=300),'a song moved fewer than 300 fans: '+JSON.stringify(s.find(x=>Math.abs(x.d)<300)));
ok(s.filter(x=>x.fn===3000000&&x.d>0).every(x=>x.d>=12000),'a star\'s hit should be tens of thousands');
ok(s.every(x=>/Fans [+-][\d,.]+( billion)?/.test(x.l)&&!/fans \+\d\b/.test(x.l)),'song message without the real fan number: '+JSON.stringify(s.find(x=>!/Fans [+-][\d,.]+/.test(x.l))));
ok(s.every(x=>(x.d<0)===/Fans -/.test(x.l)),'song message sign does not match the change');
ok(/[Ff]ans \+[\d,]{3,}/.test(o.fmsg)&&!/fans \+3\b/.test(o.fmsg),'lower-case "fans +3" not turned into a real number: '+o.fmsg);
ok(/Fans -[\d,]{3,}/.test(o.minus),'"Fans -1" not turned into a real number: '+o.minus);
console.log(JSON.stringify({up:up.length,down:dn.length,ex:[up[0],dn[0],s.find(x=>x.fn===3000000&&x.d>0)],fmsg:o.fmsg,minus:o.minus,F}));console.log(F.length?'FAIL fan2':'PASS fan2');await b.close();process.exit(F.length?1:0)})();
