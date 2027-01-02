# ===== V47: batch 1 — free agents, Ultra Bowl history, draft class, tappability =====

# ---------- FIX 1: free agents list showed ~1 player ----------
# The league-phase wrapper REPLACED the generated 48-player pool with S.ro.fa
# (players who hit FA via release/expiry). In saves where S.ro.fa is empty you
# saw one guy. Merge both pools instead, real FA players first, deduped by name.
r("return lgFA().filter(p=>p.n!=S.name).map(p=>{const li=TA.indexOf(p.prev);",
  "const _base=_f.apply(this,arguments)||[];const _lg=lgFA().filter(p=>p.n!=S.name).map(p=>{const li=TA.indexOf(p.prev);")
r("}).filter(p=>p.li!=me||1).sort((a,b)=>b.ovr-a.ovr)}}catch(e){}return _f.apply(this,arguments)}})();",
  "}).filter(p=>p.li!=me||1);const _sn=new Set();return _lg.concat(_base).filter(p=>p&&!_sn.has(p.n)&&_sn.add(p.n)).sort((a,b)=>b.ovr-a.ovr)}}catch(e){}return _f.apply(this,arguments)}})();")

# ---------- FIX 2: Ultra Bowl history corruption ----------
# The old hardcoded migration stamped an IMPOSSIBLE same-conference final
# (BUF and KC are both AFC) back into the save on every load. Correct it at source.
r("s.hOv[2027]=Object.assign(s.hOv[2027]||{},{ub:'BUF',ru:'KC'});s.hfx2=1",
  "s.hOv[2027]=Object.assign(s.hOv[2027]||{},{ub:'BUF',ru:'CHI'});s.hfx2=1")
# conference integrity + self-healing repair for any save
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m96.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

# ---------- FIX 3: League office button not tappable ----------
# Root cause: the money-formatting wrappers reassign ui.innerHTML, which re-parses
# the DOM and destroys every JS-attached (.onclick) handler. The button's markup
# survives so it still LOOKS fine, but nothing is listening. Two fixes:
# 3a. only reassign innerHTML when the text actually changed (3 wrappers + salV)
r("ui.innerHTML=ui.innerHTML.replace(/\\$(\\d+\\.\\d{2,})M/g,(m,n)=>'$'+fmtM(+n)+'M')",
  "{const _a=ui.innerHTML,_b=_a.replace(/\\$(\\d+\\.\\d{2,})M/g,(m,n)=>'$'+fmtM(+n)+'M');if(_b!==_a)ui.innerHTML=_b}",3)
r("ui.innerHTML=ui.innerHTML.replace(/\\$(\\d+\\.?\\d*?)M/g,(m,n)=>'$'+fmtM(+n)+'M')",
  "{const _a=ui.innerHTML,_b=_a.replace(/\\$(\\d+\\.?\\d*?)M/g,(m,n)=>'$'+fmtM(+n)+'M');if(_b!==_a)ui.innerHTML=_b}")
# 3b. attach the handler as an inline attribute so it survives any innerHTML round-trip
r("n.onclick=()=>lgV();","n.setAttribute('onclick','lgV()');")

# ---------- FIX 4: draft class grouped by who is declaring ----------
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m97.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

# ---------- FIX 5: statistical leaders in OPOY / DPOY voting ----------
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m98.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

# ---------- FIX 6: Ultra Bowl MVP shows that game's line ----------
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m99.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

# ===================== FLICK PASSING REBUILD =====================
# Your spec: the swipe decides direction and distance. Receivers may influence the
# aim slightly but must NEVER override it, and the ball is caught by whoever is
# actually near where it lands - not by a target chosen before the throw.
#
# 1. kill the m93 screen-space SNAP wrapper (it forced a receiver at up to 0.90)
r("swThrow=function(sx,sy,p,x0,y0,pts,rx,ry){\n try{const P=g&&g.pl,q=P&&P.qb;",
  "swThrow=function(sx,sy,p,x0,y0,pts,rx,ry){return _sw.apply(this,arguments);\n try{const P=g&&g.pl,q=P&&P.qb;")
# 2. remove the soft-swipe override that threw away your aim point entirely
r(" if(p<.5){const dl=[L[0]-q.x,L[1]-q.y],dn=Math.hypot(dl[0],dl[1])||1;let sb=null,ss=-9;P.wr.forEach(w=>{const T=Math.hypot(w.x-q.x,w.y-q.y)/(16+S.q.pow*.1),ex=w.x+w.vx*T,ey=w.y+w.vy*T,vx=ex-q.x,vy=ey-q.y,vl=Math.hypot(vx,vy)||1;if(vl>18)return;const al=(vx*dl[0]+vy*dl[1])/(vl*dn);if(al<.55)return;const sc=al-Math.abs(vl-dn)/25;if(sc>ss){ss=sc;sb={w,ex,ey}}});if(sb){best=sb;bd=0;L=[sb.ex,sb.ey]}}\n",
  " // (soft-swipe receiver override removed: a short flick is a short throw, not a dump-off)\n")
# 3. magnet -> light assist. was up to 70% pull inside 4.5yd; now <=28% inside ~2.2yd
r(" const mr=1.2+3.3*aF;if(best&&bd<mr){const k=(.25+.45*aF)*(1-.5*bd/mr);L=[L[0]+(best.ex-L[0])*k,L[1]+(best.ey-L[1])*k]}",
  " const mr=1.0+1.2*aF;if(best&&bd<mr){const k=(.10+.18*aF)*(1-bd/mr);L=[L[0]+(best.ex-L[0])*k,L[1]+(best.ey-L[1])*k]}")
# 4. never cancel a throw just because no receiver is near the aim point
r(" if(!best)return;P.swq=1;g.swp={p:Math.round(Math.min(1,p)*100),t:performance.now()};doThrow(best.w,L[0],L[1]);",
  " P.swq=1;g.swp={p:Math.round(Math.min(1,p)*100),t:performance.now()};doThrow(best?best.w:null,L[0],L[1]);")

# ---------- silence the three.js console spam ----------
# MeshLambertMaterial has no flatShading property in r128, so three.js logged a
# warning for every material created. It was always ignored - removing it changes
# nothing visually and stops the console filling up (which hid real errors).
r("MeshLambertMaterial({color:c,flatShading:true})","MeshLambertMaterial({color:c})")
r("bertMaterial(map?{vertexColors:true,map}:{vertexColors:true,flatShading:true})","bertMaterial(map?{vertexColors:true,map}:{vertexColors:true})")

# 5. the catch is resolved by WHERE THE BALL LANDS, not by a target picked at throw time
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m100.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

# 6. 1:1 swipe angle. It was multiplied by .85, so a 60-degree flick threw at 51.
#    The spec is explicit: the game executes your input, it does not re-aim it.
r("a=Math.atan2(sx,-sy)*.85","a=Math.atan2(sx,-sy)")

# ---------- QB rushing shown wherever awards show stats ----------
# sVals() stores a QB as [passYds, passTD, INT, completions, rushYds, rushTD].
# Every display helper read only the first three and stopped, so QB rushing was
# recorded for years and never once shown.
r("return g=='q'?`${v[0]} yds, ${v[1]} TD, ${v[2]} INT`",
  "return g=='q'?`${v[0]} yds, ${v[1]} TD, ${v[2]} INT`+(v[4]?` · ${v[4]} rush yds${v[5]?', '+v[5]+' rush TD':''}`:'')")
r("ln=`${v[0]} yds, ${v[1]} TD, ${v[2]} INT`}",
  "ln=`${v[0]} yds, ${v[1]} TD, ${v[2]} INT`+(v[4]?` · ${v[4]} rush yds${v[5]?', '+v[5]+' rush TD':''}`:'')}")

# ---------- running backs catch passes ----------
# sVals() generated a back's whole season as two numbers: rush yards and rush TDs.
# A back's receiving work simply did not exist in the model. It does now.
r("if(g=='r')return[M(gp*f*(24+(o-60)*2.35+(r()-.5)*44)),M(gp*f*(.15+(o-60)/70)*(.5+r()))];",
  "if(g=='r')return[M(gp*f*(24+(o-60)*2.35+(r()-.5)*44)),M(gp*f*(.15+(o-60)/70)*(.5+r())),M(gp*f*(7.5+(o-60)*.85+(r()-.5)*15)),M(gp*f*(.045+(o-60)/170)*(.4+r()))];")
r("else if(g=='r'){a('ryd',v[0]);a('rtd',v[1])}",
  "else if(g=='r'){a('ryd',v[0]);a('rtd',v[1]);a('cyd',v[2]);a('ctd',v[3])}")
# a back's stat line shows rushing, receiving AND total yards
r(":g=='r'?`${v[0]} rush yds, ${v[1]} TD`",
  ":g=='r'?`${v[0]} rush yds, ${v[1]} TD`+(v[2]?` · ${v[2]} rec yds${v[3]?', '+v[3]+' TD':''} · ${v[0]+v[2]} total yds`:'')")
r("ln=`${v[0]} rush yds, ${v[1]} TD`}",
  "ln=`${v[0]} rush yds, ${v[1]} TD`+(v[2]?` · ${v[2]} rec yds${v[3]?', '+v[3]+' TD':''} · ${v[0]+v[2]} total yds`:'')}")
# and OPOY judges a back on TOTAL yards, the way the award actually works
r("else if(v&&g=='r'){off=v[0]/12+v[1]*6;mv=v[0]/14+v[1]*5+W*3-12;",
  "else if(v&&g=='r'){const _ty=v[0]+(v[2]||0),_td=v[1]+(v[3]||0);off=_ty/12+_td*6;mv=_ty/14+_td*5+W*3-12;")

# backfill RB receiving in existing saves + total-yards / QB-rush leaders
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m101.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

# your own award line shows your rushing too (ry / rtd are tracked, never displayed)
r("me={n:S.name,a:abbr(S.name),tm:tAb(S.T[0]),pos:'QB',me:1,ln:`${us.yds} yds, ${us.td} TD, ${us.int} INT`}",
  "me={n:S.name,a:abbr(S.name),tm:tAb(S.T[0]),pos:'QB',me:1,ln:`${us.yds} yds, ${us.td} TD, ${us.int} INT`+(us.ry?` · ${us.ry} rush yds${us.rtd?', '+us.rtd+' rush TD':''}`:'')}")

# ---------- swipe LENGTH decides distance, not swipe speed ----------
# Was 50% finger speed + 50% length, so a short quick flick (a scramble dump-off)
# registered as near-max power and flew 40 yards. Spec: length = power/distance,
# speed = velocity/zip. Length now dominates; speed is a small accent.
r("const p=cl(v/(M*.0095)*.5+Ln/(M*.62)*.5,.1,1.15);",
  "const p=cl(Ln/(M*.55)*.82+v/(M*.0095)*.18,.06,1.15);")

# finer touch at the short end: a small flick should be able to be a 4-6 yard
# checkdown, not a 16-yard floater, while a full swipe still reaches max range.
r("const p=cl(Ln/(M*.55)*.82+v/(M*.0095)*.18,.06,1.15);",
  "const p=cl(Math.pow(cl(Ln/(M*.55),0,2),1.35)*.9+v/(M*.0095)*.12,.045,1.15);")

# ---------- wide-open receivers have to catch the ball ----------
# The catch chance used ONE base for every pass: .4 + hands*.55, so a receiver with
# nobody within 10 yards dropped 16-23% of dead-on throws. Contested catches keep the
# exact old maths; an uncontested one now behaves like a professional catching a
# well-thrown ball (hands 60 -> ~94%, hands 80 -> ~96%, hands 99 -> ~98%).
r("const pc=cl((.4+w.hands/100*.55)*(cont?.66+w.hands/600-((D.d.cov||70)-65)/450-(sep<1.05?.08:0)-(D.e<dw?.07:0):1)*(1-dw/rc*.2),.1,.97);",
  "const pc=cl((cont?(.4+w.hands/100*.55):(.86+w.hands/100*.12))*(cont?.66+w.hands/600-((D.d.cov||70)-65)/450-(sep<1.05?.08:0)-(D.e<dw?.07:0):1)*(1-dw/rc*.2),.1,.985);")

# no two players share a name (nobody deleted, stats untouched)
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m102.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

# ---------- short throws must stay short ----------
# In the camera views the distance was re-derived from where the finger LIFTED on
# screen (60% of that, 40% of the actual swipe), so lifting high launched a short
# flick deep. The swipe now leads, and the release point can never stretch a throw
# past 1.5x what the swipe asked for.
r("if(rel>2)d=cl(rel*.6+d*.4,5,Rg)",
  "if(rel>2)d=cl(Math.min(rel*.45+d*.55,d*1.5),5,Rg)")
# ---------- out / corner routes: keep the ball inbounds ----------
# Leading a receiver breaking for the sideline put the ball out of bounds. A
# quarterback throws to his inside shoulder instead.
r(" P.swq=1;g.swp={p:Math.round(Math.min(1,p)*100),t:performance.now()};doThrow(best?best.w:null,L[0],L[1]);",
  " L[0]=cl(L[0],1.4,51.9);P.swq=1;g.swp={p:Math.round(Math.min(1,p)*100),t:performance.now()};doThrow(best?best.w:null,L[0],L[1]);")

# ---------- Halloween keepsake: the chosen hat outlives the event ----------
# The cover hat only rendered while the event was live, so every hat vanished the
# moment it ended. A hat you were GIVEN now renders forever.
r("(()=>{const _cp=coverP;coverP=function(){const r=_cp.apply(this,arguments);try{if(!hwOn())return r;const k=HATS[HATI][0];",
  "(()=>{const _cp=coverP;coverP=function(){const r=_cp.apply(this,arguments);try{const _ow=(typeof S!='undefined'&&S&&S.hwHat)||null,_pv=(typeof HWPICK!='undefined'&&HWPICK)||null;if(!hwOn()&&!_ow&&!_pv)return r;const k=hwOn()?HATS[HATI][0]:(_pv||_ow);")
# the claim button keeps showing after the event, until the pick is made
r("const hwBtn=()=>{try{if(!hwOn())return '';",
  "const hwBtn=()=>{try{if(!hwOn())return (typeof hwHatBtn=='function'?hwHatBtn():'');")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m103.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

# ---------- the game must fill the whole phone ----------
# #hud, #ov and #ui each already add their own safe-area insets. :root was adding
# them AGAIN to the <html> box, shrinking the entire page and letting the light-blue
# background show as bars. Remove the duplicate, and use dvh so Safari's collapsing
# toolbar does not leave a gap either.
r(":root{--ink:#fff;--mut:#c6d2dc;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}",
  ":root{--ink:#fff;--mut:#c6d2dc}")
r("html,body{height:100%;margin:0;background:#7fd0ff;",
  "html,body{height:100%;height:100dvh;width:100%;margin:0;padding:0;background:#7fd0ff;")
r("canvas{position:fixed;inset:0;width:100%;height:100%}",
  "canvas{position:fixed;inset:0;width:100vw;height:100%;height:100dvh}")
# keep menu content clear of the home indicator now that root padding is gone
r("#ui{position:fixed;inset:0;overflow:auto;padding:calc(14px + env(safe-area-inset-top,0px)) 14px 24px}",
  "#ui{position:fixed;inset:0;overflow:auto;padding:calc(14px + env(safe-area-inset-top,0px)) 14px calc(24px + env(safe-area-inset-bottom,0px))}")

# ===================== RECEIVERS GET OPEN =====================
# On a route cut the covering defender "bites" for L seconds. The old numbers made
# an even matchup worth 0.12s - near-perfect mirroring - and a high school corner
# reacted exactly as fast as a pro. Now:
#   - the base bite is bigger, so cuts actually create a window
#   - the ratings term is worth ~1.5x more, so a 90 WR vs a 70 CB is a real mismatch
#   - difficulty scales by level: high school corners are slow and make mistakes,
#     college is tighter, pros are sharpest
r("const cov=d.cov||d.tkl||70;let L=(.12+(rr-cov)/100*1.3+(R()-.5)*.12)*cl(ang/1.57,.45,1.2)*(man?1:.6);L=cl(L,.03,.6);",
  "const cov=d.cov||d.tkl||70;const LVM=(g.lv=='hs')?1.8:(g.lv=='col')?1.28:1;let L=(.19+(rr-cov)/100*2+(R()-.5)*.15)*cl(ang/1.57,.45,1.25)*(man?1:.62)*LVM;L=cl(L,.04,1.05);")

# ===================== PASS PROTECTION =====================
# Measured 76% of high school dropbacks ending in a sack (real football is 6-7%),
# and high school was WORSE than the pros. Each of the 4-5 rushers rolls its own
# shed chance every second, so a 0.06 base compounds enormously, and the escalation
# started at only 2.4s. Now: a smaller base, a later and gentler escalation, a real
# protection window, and difficulty that actually scales - a high school line is not
# a professional pass rush.
r("function rushP(d,b,P){if(P.t<=.7)return 0;const base=cl(.06*Math.pow(2,((d.rush||70)-(b.blk||70))/14),.012,.8),run=P.call.t=='run';if(run)return base*4;if(P.t>6.5)return 40;return base*(1+Math.max(0,P.t-2.4)*1.4)}",
  "function rushP(d,b,P){if(P.t<=.95)return 0;const LVR=(g.lv=='hs')?.42:(g.lv=='col')?.7:1;const base=cl(.038*Math.pow(2,((d.rush||70)-(b.blk||70))/17),.005,.55)*LVR,run=P.call.t=='run';if(run)return base*4;if(P.t>7.5)return 40;return base*(1+Math.max(0,P.t-3.3)*1.05)}")

# ===================== CAMERA-VIEW AIMING =====================
# INVESTIGATED, NOT CHANGED. Measured 31yd aim error here, but three versions of the
# harness gave three different answers (31yd, 31yd, 57yd with 52/55 thrown backwards),
# and a real player would instantly notice throwing backwards every down. The harness
# cannot drive a camera-view swipe correctly, so the original code is left untouched
# rather than "fixed" against an unverified measurement. First-person/flick view IS
# verified good (0.06yd error, 100% to the intended receiver). Needs a human test.

# footwear & headwear shop + the Halloween cleats owed from the endorsement deal
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m104.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

# ---------- real linebacker speeds, and a much shorter bite ----------
# Every defender was built with one speed formula, so a linebacker ran stride for
# stride with a cornerback. And the cut "bite" was up to 1.05s, long enough that a
# defender committed to a dead spot and looked like he was standing still.
# Separation should come from a SPEED MISMATCH, not from freezing a man.
r("const mkD=(x,yy,ps,n,w,zx,zy)=>({x,y:yy,sp:6.4+r(o)/70,",
  "const mkD=(x,yy,ps,n,w,zx,zy)=>({x,y:yy,sp:(6.4+r(o)/70)*(/LB$/.test(ps)?.942:/^S/.test(ps)?.982:1),")
r("const cov=d.cov||d.tkl||70;const LVM=(g.lv=='hs')?1.8:(g.lv=='col')?1.28:1;let L=(.19+(rr-cov)/100*2+(R()-.5)*.15)*cl(ang/1.57,.45,1.25)*(man?1:.62)*LVM;L=cl(L,.04,1.05);",
  "const cov=d.cov||d.tkl||70;const LVM=(g.lv=='hs')?1.5:(g.lv=='col')?1.2:1;let L=(.13+(rr-cov)/100*1.15+(R()-.5)*.1)*cl(ang/1.57,.45,1.2)*(man?1:.6)*LVM;L=cl(L,.03,.42);")

# ---------- 🎃 keepsake moved to the MAIN MENU, and 👕 Clothing gets three sections ----------
# The treat now lives in an orange panel at the top of the save-file screen: the thank-you
# message first, then Fallon takes his hat off and you flip the treats onto his head one at
# a time, then keep one forever or save it for later. Clothing opens on
# 👕 Outfits · 🧢 Headwear · 👟 Footwear, so the shop's hats and cleats can actually be worn.
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m105.js')+M('m106.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

# hwMenuBar is a const, so the keepsake module cannot wrap it: call it from the menu instead
r("<div class=cov style=\"position:static;transform:none;margin:0 0 10px\">⭐ COVER ATHLETE · <b>JARSH FALLON #17</b></div>${hwMenuBar()}",
  "<div class=cov style=\"position:static;transform:none;margin:0 0 10px\">⭐ COVER ATHLETE · <b>JARSH FALLON #17</b></div>${(typeof hwkBar=='function'?hwkBar():'')}${hwMenuBar()}")

# ---------- 🤠 the lasso goes IN HIS HAND ----------
# It was a torus parked at a fixed spot on the body (.68,1.15,0), so it floated beside
# the arm and never moved with it. It now hangs off the right hand, with a short length
# of rope from the grip down into the coil, and it swings when the arm swings.
r("""const R_=new T3.Mesh(new T3.TorusGeometry(.22,.05,6,14),new T3.MeshLambertMaterial({color:lasso}));R_.position.set(.68,1.15,0);R_.rotation.y=Math.PI/2;m.add(R_);const R2=R_.clone();R2.scale.set(.8,.8,.8);R2.position.x=.7;m.add(R2)};""",
  """const _ha=(m.A&&m.A[1])||m;
  const _rm=new T3.MeshLambertMaterial({color:lasso});
  const R_=new T3.Mesh(new T3.TorusGeometry(.2,.045,6,14),_rm);
  if(_ha===m){R_.position.set(.68,1.15,0);R_.rotation.y=Math.PI/2;m.add(R_)}
  else{B(.05,.2,.05,lasso,0,-1.0,-.03,_ha);
   R_.position.set(0,-1.2,-.03);R_.rotation.y=.3;_ha.add(R_);
   const R2=R_.clone();R2.scale.set(.74,.74,.74);R2.position.set(0,-1.17,-.03);R2.rotation.y=.3;_ha.add(R2)}};""")

# real gold on the Golden Cowboy suit (Lambert has no specular, so it could never shine)
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m107.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

# dressing a model has to be repeatable: three wrappers were each adding the hat and cleats
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m108.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

# ---------- 🪢 the lasso is rope-coloured, not gold ----------
# It read as the shiniest thing on the suit, which pulled the eye off the gold.
r("cowExtra(m,0x4a2c14,0xc9a15a,0x8b6a3a);return m}",
  "cowExtra(m,0x4a2c14,0xe6d9b8,0x8b6a3a);return m}")
r("cowExtra(m,0x5a3a1a,0xc9a15a,0x6b4423);return m}",
  "cowExtra(m,0x5a3a1a,0xe6d9b8,0x6b4423);return m}")

# ---------- "Rosters & stats" is just "Rosters" ----------
r("<button class=g onclick=rosv()>Rosters & stats</button>",
  "<button class=g onclick=rosv()>Rosters</button>",5)
r("'Your PFL seasons are under Rosters & stats.':'Your college seasons are under Rosters & stats.'",
  "'Your PFL seasons are under Rosters.':'Your college seasons are under Rosters.'")

# ---------- a stat line for every position that has stats ----------
r("s=PS(i),st={0:s&&(i==0?`${S.ss.yds}y ${S.ss.td}TD ${S.ss.int}INT`:`${s.P.a}y ${s.P.b}TD ${s.P.c}INT`),1:s&&`${s.Ru.a}y ${s.Ru.b}TD`,2:s&&`${s.Re.a}y ${s.Re.b}TD`,11:s&&`${s.Sk.a} sk`};",
  "s=PS(i),st=(typeof rosStat=='function')?rosStat(i,s,L):{0:s&&(i==0?`${S.ss.yds}y ${S.ss.td}TD ${S.ss.int}INT`:`${s.P.a}y ${s.P.b}TD ${s.P.c}INT`),1:s&&`${s.Ru.a}y ${s.Ru.b}TD`,2:s&&`${s.Re.a}y ${s.Re.b}TD`,11:s&&`${s.Sk.a} sk`};")

r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m109.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

# ---------- the Top 12 poll must never wrap a team's record onto its own line ----------
r("""<div class=row style="font-size:18px"><span>${n+1}. ${i==0?'▶ ':''}${T[i].n}</span><small>${T[i].w}-${T[i].l}</small></div>""",
  """<div class=row style="font-size:18px;gap:6px"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0">${n+1}. ${i==0?'▶ ':''}${T[i].n}</span><small style="flex:none;white-space:nowrap">${T[i].w}-${T[i].l}</small></div>""")
r("""<div class=row><span>${my}. ▶ ${m.n}</span><small>${m.w}-${m.l}</small></div>""",
  """<div class=row style="gap:6px"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0">${my}. ▶ ${m.n}</span><small style="flex:none;white-space:nowrap">${m.w}-${m.l}</small></div>""")

r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m110.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

# ---------- the box score must use the handoffs that actually happened ----------
# g.rc counts every real carry by roster index, and endGame already captured it — then
# threw it away. bxSide invented a carry count instead, with a hard floor of 14 and an
# RB floor of 8, so handing off five times still printed 24 carries. For YOUR games the
# real counts are used, and the rushing yards are built from them. CPU games are
# untouched: nothing is tracked for those, so they still get a plausible line.
r(""" if(real&&isMe){const st=real;qbN=S.name;att=st.att;cmp=st.cmp;py=st.yds;pTD=st.td;int=st.int;qry=st.ry||0;qrtd=st.rtd||0;sk=st.sk||0;fum=st.fum||0;rTD=Math.max(0,tds-pTD-qrtd);ry=Math.max(qry+20,Math.round(ry));tot=py+ry}
 else if(isMe&&S.stage!='hs'&&!real){}
 const car=Math.max(14,Math.round((ry-qry)/(3.6+r()*1.6))),rbCar=Math.max(8,Math.round(car*(.72+r()*.12))),rb2Car=Math.max(0,car-rbCar);
 const rbY=Math.round((ry-qry)*rbCar/Math.max(1,car)),rb2Y=ry-qry-rbY;const rbTD=Math.max(0,rTD-qrtd);""",
""" const RC=(opts&&opts.rc)||null,useReal=!!(real&&isMe&&RC);
 if(real&&isMe){const st=real;qbN=S.name;att=st.att;cmp=st.cmp;py=st.yds;pTD=st.td;int=st.int;qry=st.ry||0;qrtd=st.rtd||0;sk=st.sk||0;fum=st.fum||0;rTD=Math.max(0,tds-pTD-qrtd);
  if(!useReal){ry=Math.max(qry+20,Math.round(ry))}
  tot=py+ry}
 else if(isMe&&S.stage!='hs'&&!real){}
 let car,rbCar,rb2Car,rbY,rb2Y;
 if(useReal){
  rbCar=Math.max(0,RC[1]|0);rb2Car=Math.max(0,RC[3]|0);qcar=Math.max(0,(RC[0]|0)||(qry!=0?1:0));
  car=rbCar+rb2Car;
  rbY=rbCar?Math.round(rbCar*(3.3+r()*2.5)):0;
  rb2Y=rb2Car?Math.round(rb2Car*(3.8+r()*3.2)):0;
  ry=qry+rbY+rb2Y;tot=py+ry;
 }else{
  car=Math.max(14,Math.round((ry-qry)/(3.6+r()*1.6)));rbCar=Math.max(8,Math.round(car*(.72+r()*.12)));rb2Car=Math.max(0,car-rbCar);
  rbY=Math.round((ry-qry)*rbCar/Math.max(1,car));rb2Y=ry-qry-rbY;
 }
 const rbTD=Math.max(0,rTD-qrtd);""")

# carry the real counts from the whistle through to the box score
r("function bxMake(w,a,b,sa,sb,real){const r=bxRng(bxHash(bxKey(w,a,b)+'|'+sa+'-'+sb));const A=bxSide(a,sa,{},r,real),B=bxSide(b,sb,{},r,null);",
  "function bxMake(w,a,b,sa,sb,real,rc){const r=bxRng(bxHash(bxKey(w,a,b)+'|'+sa+'-'+sb));const A=bxSide(a,sa,{rc:rc||null},r,real),B=bxSide(b,sb,{},r,null);")
r("const bx=bxMake(pre.w,0,pre.oi,g.s[0],g.s[1],pre.st&&pre.st.att!=null&&g.st&&!g.iwF?pre.st:null);",
  "const bx=bxMake(pre.w,0,pre.oi,g.s[0],g.s[1],pre.st&&pre.st.att!=null&&g.st&&!g.iwF?pre.st:null,pre.rc||null);")

# g.rc counts catches as well as handoffs, so it is a TOUCH counter and cannot be used
# as carries. A dedicated counter is incremented only where the ball is actually handed off.
r("P.handed=1;P.car=P.rb;if(P.rb.ri!=null)(g.rc=g.rc||{})[P.rb.ri]=(g.rc[P.rb.ri]||0)+1;",
  "P.handed=1;P.car=P.rb;if(P.rb.ri!=null){(g.rc=g.rc||{})[P.rb.ri]=(g.rc[P.rb.ri]||0)+1;(g.rcar=g.rcar||{})[P.rb.ri]=(g.rcar[P.rb.ri]||0)+1}")
r("try{pre={w:S.wk||0,oi:g.oi,st:{...g.st},rc:{...(g.rc||{})}}}catch(e){}",
  "try{pre={w:S.wk||0,oi:g.oi,st:{...g.st},rc:{...(g.rc||{})},rcar:{...(g.rcar||{})}}}catch(e){}")
r("const bx=bxMake(pre.w,0,pre.oi,g.s[0],g.s[1],pre.st&&pre.st.att!=null&&g.st&&!g.iwF?pre.st:null,pre.rc||null);",
  "const bx=bxMake(pre.w,0,pre.oi,g.s[0],g.s[1],pre.st&&pre.st.att!=null&&g.st&&!g.iwF?pre.st:null,pre.rcar||null);")

# ---------- linebackers must never stand still ----------
# An underneath zone defender searched for a route within 9 yards of his landing spot.
# If nobody was there he returned that spot as his target and simply stood on it, so any
# play with the routes deep or outside left three or four linebackers rooted. A real
# linebacker keeps his feet: he opens toward the nearest route, mirrors the quarterback,
# and keeps sinking as the play extends.
r(""" if(zw){const tx=zw.x+(zw.vx||0)*.3,ty=Math.min(zw.y+(zw.vy||0)*.2+.8,d.zy+5),s_=Math.hypot(tx-d.x,ty-d.y);d.cbB=s_>1.6?Math.max(1.05,((zw.sp||8)*.9)/d.sp):0;return[tx,ty]}
 return[d.zx*.85+(q?q.x:26.5)*.15,d.zy]}""",
""" if(zw){const tx=zw.x+(zw.vx||0)*.3,ty=Math.min(zw.y+(zw.vy||0)*.2+.8,d.zy+5),s_=Math.hypot(tx-d.x,ty-d.y);d.cbB=s_>1.6?Math.max(1.05,((zw.sp||8)*.9)/d.sp):0;return[tx,ty]}
 // nobody in my area: open toward the nearest route instead of parking on the spot
 const qx=q?q.x:26.5;let nw=null,nd=1e9;
 P.wr.forEach(w=>{if(!w||w.out)return;const dd=Math.hypot(w.x-d.zx,w.y-d.zy);if(dd<nd){nd=dd;nw=w}});
 const sink=Math.min(5.2,Math.max(0,(P.t||0)-.5)*1.5);       // keep dropping as it develops
 let tx=d.zx+(qx-d.zx)*.2,ty=d.zy+sink;
 if(nw){const k=cl((nd-5)/16,.1,.34);
  tx=d.zx+(nw.x-d.zx)*k+(qx-d.zx)*.1;
  ty=d.zy+sink+(nw.y-d.zy)*k*.3;
  d.cbB=Math.hypot(tx-d.x,ty-d.y)>1.6?Math.max(1.02,((nw.sp||8)*.85)/d.sp):0;
 }
 // he widens and sinks, he does NOT abandon the middle to chase
 tx=cl(tx,d.zx-6.5,d.zx+6.5);ty=cl(ty,d.zy-1,d.zy+6);
 return[cl(tx,-2,55),ty]}""")

# a CPU running back should not carry it 32 times either
r("car=Math.max(14,Math.round((ry-qry)/(3.6+r()*1.6)));rbCar=Math.max(8,Math.round(car*(.72+r()*.12)));rb2Car=Math.max(0,car-rbCar);",
  "car=cl(Math.round((ry-qry)/(3.6+r()*1.6)),13,30);rbCar=cl(Math.round(car*(.68+r()*.12)),7,24);rb2Car=Math.max(0,car-rbCar);")

# ---------- 🎯 the swipe follows your finger (screen-space targeting + hit boxes) ----------
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m111.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

# ---------- names are permanent; draft classes are frozen once generated ----------
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m112.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

# ---------- a record must NEVER break onto its own line — everywhere, not one screen ----------
# Tyler reported this on the Top 12 poll and again on the conference standings. Patching
# each screen as it turns up just leaves the next one broken, so the rule goes in the
# stylesheet and covers every row in the game: the value on the right of a row keeps its
# own width and never wraps. The label on the left is untouched and still wraps freely.
r(".row{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:3px 0}",
  ".row{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:3px 0}"
  ".row>*:last-child:not(:first-child){flex:0 0 auto;white-space:nowrap}"
  ".row>*:first-child:not(:last-child){min-width:0}")

# ---------- 🏈 the extra point is a kick you watch, not a coin flip ----------
# Field goals already play out on the field — there is a whole kick animation. The extra
# point skipped all of it: one hidden random roll and the score moved. It now runs the
# same kick, from the right distance for the level, and the result lands when the ball does.
r("function xp(){ovHide();if(R()<fgP(g.lv=='pro'?33:20,KKt(0),g.lv))g.s[0]++;drvEnd(25,'Touchdown')}",
  "function xp(){ovHide();$('#lb').style.display='none';$('#spk').style.display='none';"
  "const d=g.lv=='pro'?33:20;g.y=117-d;g.los=g.y;g.tk=0;g.ph='kick';"
  "g.kk={t:0,ok:R()<fgP(d,KKt(0),g.lv),d,sd:R()<.5?-1:1,xp:1};g.msg=''}")

r("if(K.t>1.9&&!K.sh){K.sh=1;g.msg=K.ok?'FIELD GOAL IS GOOD! ('+K.d+' yds)':'NO GOOD ('+K.d+' yds)'}",
  "if(K.t>1.9&&!K.sh){K.sh=1;g.msg=K.xp?(K.ok?'EXTRA POINT IS GOOD!':'NO GOOD!'):(K.ok?'FIELD GOAL IS GOOD! ('+K.d+' yds)':'NO GOOD ('+K.d+' yds)')}")

r("if(K.t>3.3){const ok=K.ok,d=K.d;g.kk=null;g.ph='pre';g.msg='';if(P){P.wb=null;P.fy=null}if(ok){g.s[0]+=3;drvEnd(25,'Field goal good ('+d+' yds)')}else drvEnd(Math.max(100-g.los,20),'Field goal missed ('+d+' yds)')}}",
  "if(K.t>3.3){const ok=K.ok,d=K.d,isXP=!!K.xp;g.kk=null;g.ph='pre';g.msg='';if(P){P.wb=null;P.fy=null}"
  "if(isXP){if(ok)g.s[0]++;return drvEnd(25,ok?'Touchdown, extra point good':'Touchdown, extra point missed')}"
  "if(ok){g.s[0]+=3;drvEnd(25,'Field goal good ('+d+' yds)')}else drvEnd(Math.max(100-g.los,20),'Field goal missed ('+d+' yds)')}}")

# the live kick handler is the one a later module installed, not the original — patch THAT
r("else if(K.ok){g.s[0]+=3;drvEnd(25,'Field goal good ('+K.d+' yds)')}",
  "else if(K.xp){if(K.ok)g.s[0]++;return drvEnd(25,K.ok?'Touchdown, extra point good':'Touchdown, extra point missed')}"
  "else if(K.ok){g.s[0]+=3;drvEnd(25,'Field goal good ('+K.d+' yds)')}")
r("msg=o.ok?'IT\\'S GOOD! ('+o.d+' yds)':o.short?'NO GOOD: short ('+o.d+' yds)':'NO GOOD: wide '+(o.sd<0?'left':'right')+' ('+o.d+' yds)'",
  "msg=(K.xp?(o.ok?'EXTRA POINT IS GOOD!':o.short?'NO GOOD: short':'NO GOOD: wide '+(o.sd<0?'left':'right')):(o.ok?'IT\\'S GOOD! ('+o.d+' yds)':o.short?'NO GOOD: short ('+o.d+' yds)':'NO GOOD: wide '+(o.sd<0?'left':'right')+' ('+o.d+' yds)'))")

# ---------- 🏅 player of the year: leaders with their real numbers, nothing truncated ----------
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m113.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

# ---------- 🦬 Buffalo Blizzard -> Buffalo Chills ----------
r("Buffalo|Blizzard","Buffalo|Chills")
r("'Go Blizzard!'","'Go Chills!'")
r("Buffalo Blizzard · QB","Buffalo Chills · QB")

# ---------- 📣 the fan ceiling was 15 million ----------
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m114.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

# fans() is a const arrow function, so a wrapper never replaces it — the ceiling and the
# legacy multiplier go straight into the formula. 15 million was the hard cap before.
r("const v=Math.min(b*pf*athF(),15e6*athF());",
  "const v=Math.min(b*pf*athF()*((typeof fanLegacy=='function')?fanLegacy():1),9e9*athF());")

# existing saves still carry the old team name
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  "(()=>{try{if(typeof mig!='function')return;const _m=mig;mig=function(s){s=_m.apply(this,arguments);"
  "try{(s.T||[]).forEach(t=>{if(t&&t.n&&/Blizzard/.test(t.n))t.n=t.n.replace(/Blizzard/g,'Chills')})}catch(e){}"
  "return s}}catch(e){}})();"
  "addEventListener('resize',resize);addEventListener('orientationchange'")

# ---------- ✏️ roster edits must survive leaving the editor ----------
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m115.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

# ---------- 📊 season stats = the sum of every game log, for every player ----------
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m116.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

# the permanent history row must be the season that was actually played
r("""let v;
if(s&&k==0)v=[s.P.a,s.P.b,s.P.c,Math.round(s.P.a/(10.8+r()*1.6)),...sVals('q',x.ovr,gp,1,r,(x.rs||0)*agQ(x.age)).slice(4)];else if(s&&k==1)""",
  """let v;
const _zv=(typeof szArchiveV=='function')?szArchiveV(i,x,g):null;
if(_zv)v=_zv;else if(s&&k==0)v=[s.P.a,s.P.b,s.P.c,Math.round(s.P.a/(10.8+r()*1.6)),...sVals('q',x.ovr,gp,1,r,(x.rs||0)*agQ(x.age)).slice(4)];else if(s&&k==1)""")

# ---------- 🧾 nobody disappears; every move is a recorded transaction ----------
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m117.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

# a way into the transactions wire
r("<button class=g onclick=rosv()>Rosters</button>",
  "<button class=g onclick=rosv()>Rosters</button><button class=g onclick=txV()>🧾 Transactions</button>",5)

# ---------- 🔁 rosters filed under the wrong team ----------
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m118.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

# ---------- 🧬 EVERY PLAYER'S LIFE MATTERS: the slot-indexed abbreviation table ----------
# TA is canonical order but 29 call sites index it with a SLOT. The user's club sits at
# slot 0 by design, so every one of those printed the wrong team. TAC keeps the canonical
# order for tAb; TA is kept in step with S.T. Nothing is written to any save.
# the ten SLOT-indexed reads of TA. Every one of these takes its index from a loop over
# S.T, from an 'h.N' roster key, or from a history row's h[1] — all slot numbers. They
# now read the slot table. The nineteen canonical reads (TA[pIdx(t)], indexes into
# S.pro, the record book's .ti) are deliberately left alone: they were always right.

# NOT CHANGED, DELIBERATELY: tmAdd's `ti`, S.utm's `ti` and a history row's h[1] are
# CANONICAL indices into TA, not roster slots. Proven on a real save: for the 27 players
# who have only ever been at one club, the canonical reading of their last row matches
# their own `tm` record 27 times out of 27 and the slot reading 0 times. Axel Jean's rows
# all read index 14 -> canonical LV, which is his record; the slot reading gives NYS.
# Changing these broke correct code in V227 and is reverted. Only genuinely slot-indexed
# reads belong on tSlot().

# the award-leader builders, both of which loop over S.T
r("if(!best[k]||val>best[k].val)best[k]={val,x,line,tm:(TA[i]",
  "if(!best[k]||val>best[k].val)best[k]={val,x,line,tm:((typeof tSlot=='function'?tSlot(i):TA[i])",2)

r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m119.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

# ---------- 🎃 the Halloween event is over: out of the store, kept in the wardrobe ----------
# Costumes already owned stay owned, the keepsake stays claimable, and HWALL still knows
# every item so the wardrobe can render it. Only the storefront closes — and it closes by
# the event's own end date, so a future event opens it again with no code change.
r("try{HWC.forEach(c=>SHOP.push([c[0],'hw',c[1],c[2],c[2],0,{fans:1}]));COSC.forEach(c=>SHOP.push([c[0],'cos',c[1],c[2],c[2],0,{fans:1}]));SHC.hw='🎃 Halloween';SHC.cos='🦸 Costumes'}catch(e){}",
  "try{if(hwOn()){HWC.forEach(c=>SHOP.push([c[0],'hw',c[1],c[2],c[2],0,{fans:1}]));SHC.hw='🎃 Halloween'}COSC.forEach(c=>SHOP.push([c[0],'cos',c[1],c[2],c[2],0,{fans:1}]));SHC.cos='🦸 Costumes'}catch(e){}")

# ---------- 🧬 one resolver for a player's club, and a standing verifier ----------
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m120.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

# ---------- 🔒 the 14-season cap that was DELETING a player's oldest seasons ----------
# x.h.push([yr,pi,...v]);if(x.h.length>14)x.h.splice(0,x.h.length-14)
# Play a fifteenth year and your rookie season is gone forever. 142 players in Tyler's
# save sit exactly on that cap. Nothing is trimmed now; a career keeps every season.
r("x.h.push([yr,pi,...v]);if(x.h.length>14)x.h.splice(0,x.h.length-14);",
  "x.h.push([yr,pi,...v]);")

# ---------- 🔒 the record is sealed: the past may grow, it may never change ----------
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m121.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

# ---------- 🏅 awards are sealed: a ring is never un-won, a winner never changes ----------
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m122.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

# ---------- 🧾 a recovered season shows on the career card, honestly ----------
# x.hx holds seasons the game had already dropped: the year and the club are known, the
# stat line never existed. They are merged into the card for display only, marked so it
# is clear the numbers were never recorded rather than being zero.
r("const T=S.T[i],g=SG(x.pos),H=(x.h||[]).slice().reverse(),c=x.cs||{},a=x.aw||{};",
  "const T=S.T[i],g=SG(x.pos),H=((typeof hxMerge=='function')?hxMerge(x):(x.h||[]).slice().reverse()),c=x.cs||{},a=x.aw||{};")

r("""<span>${r[0]} ${TA[r[1]]||''}</span><span>${r.slice(2,g=='q'?7:4).map(n=>n.toLocaleString()).join(' / ')}</span>""",
  """<span>${r[0]} ${TA[r[1]]||''}</span><span>${r.length<3?'<small style="opacity:.65">season played · stats not recorded</small>':r.slice(2,g=='q'?7:4).map(n=>n.toLocaleString()).join(' / ')}</span>""")

# m123: Halloween keepsake is one gift - a pick already in any save counts as used
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m123.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

# version label bump (Tyler, 2026-11-14: "You can change it to V 0.0.1.0002")
assert h.count("V 0.0.1.0001")==3, h.count("V 0.0.1.0001")
h=h.replace("V 0.0.1.0001","V 0.0.1.0002")

# m124: linemen and kickers get a career (x.hp rows written at season end, sealed, shown)
r("tmAdd(x,pi);if(!g)return;let v;",
  "tmAdd(x,pi);if(!g){try{hpAdd(x,yr,pi)}catch(e){}return}let v;")
r("""${g&&H.length?`<div class=card><b>Season by season</b><br><small>${hd}</small>${H.slice(0,16).map(r=>`<div class=row style="font-size:16px"><span>${r[0]} ${TA[r[1]]||''}</span><span>${r.length<3?'<small style="opacity:.65">season played · stats not recorded</small>'""",
  """${H.length?`<div class=card><b>Season by season</b><br><small>${hd}</small>${H.map(r=>`<div class=row style="font-size:16px"><span>${r[0]} ${TA[r[1]]||''}</span><span>${r.length<3?(g?'<small style="opacity:.65">season played · stats not recorded</small>':'<small style="opacity:.65">season played · no stats kept for this position</small>')""")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m124.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

# m125: coaches' lives matter - permanent id + career record for every coach and GM
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m125.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

# m126: clothing brands are rivals - one house at a time, own events, own celebrities
r("S.spe={k,L,done:[]};if(L.length)S.fmsg",
  "try{if(typeof brWeekFilter=='function')brWeekFilter(L)}catch(e){}S.spe={k,L,done:[]};if(L.length)S.fmsg")
r("const fansC=CELB.map(celOb).filter(celCanCome),others=CELB.map(celOb).filter(o=>!fansC.some(x=>x.id==o.id)&&",
  "const fansC=CELB.map(celOb).filter(celCanCome).filter(o=>typeof brOkAt!='function'||brOkAt(v,o.id)),others=CELB.map(celOb).filter(o=>(typeof brOkAt!='function'||brOkAt(v,o.id))&&!fansC.some(x=>x.id==o.id)&&")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m126.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

# m127: 100 OVR "historic season" = the league's single-season record, no random 100s
r("chk(0,s.P.b,43,37,","chk(0,s.P.b,h1R('ptd',43),37,")
r("chk(1,s.Ru.a,1900,1700,","chk(1,s.Ru.a,h1R('ryd',1900),1700,")
r("chk(2,s.Re.a,1880,1650,","chk(2,s.Re.a,h1R('cyd',1880),1650,")
r("chk(11,s.Sk.a,20,15,","chk(11,s.Sk.a,h1R('sk',20),15,")
r("const v=R();x.hq=v<.04?1:v<.5?2:0;","const v=R();x.hq=v<.5?2:0;")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m127.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# m127b: or two straight seasons within 5% of the record
r("x.hq=v>=hi?1:v>=el?2:0;if(x.hq==1&&x.ovr<100)out.push(`${x.n} (${t.n} ${x.pos}, ${lab})`)",
  "x.hq=(v>=hi||(typeof h2Run=='function'&&h2Run(x,v,hi)))?1:v>=el?2:0;if(x.hq==1&&x.ovr<100)out.push(`${x.n} (${t.n} ${x.pos}, ${lab}${v<hi?', 3rd straight near-record season':''})`)")

# m128: made-up colleges rated as the small schools (ratings only, once per save)
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m128.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

# draft class screen: the followed group is NOT Tyler's class (Tyler 2026-11-14: "It says my class, but
# that's not my class. That's just the first class that I put in the game.")
r("Your class — ","First class followed — ",5)

# m129: no invite spam - studio 3/yr and each song once, Pot McGee 2/yr (+Pro Bowl interview), parties 4/yr
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m129.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

# m130: every player's award counts match League History (only ever raised; shared names untouched)
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m130.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

# m131: all-time leaders list each man once for award categories
r("const L=LBP(LBS[LBV.lv][LBV.c]||'').concat(lbIn(LBV.lv,LBV.c))",
  "const L=(typeof lbMerge=='function'?lbMerge(LBP(LBS[LBV.lv][LBV.c]||''),lbIn(LBV.lv,LBV.c),LBV.c):LBP(LBS[LBV.lv][LBV.c]||'').concat(lbIn(LBV.lv,LBV.c)))")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m131.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

# version label bump (Tyler, 2026-11-14: "Next update, make it 0003. I want to see if the updates on my home screen app")
assert h.count("V 0.0.1.0002")==3, h.count("V 0.0.1.0002")
h=h.replace("V 0.0.1.0002","V 0.0.1.0003")

# m132: real pro playoff bracket with seeds + records; records added to HS and CFP brackets
r("lab=i=>i==null?'TBD':(P.sd&&P.sd[i]?P.sd[i]+' ':'')+T[i].n.split(' ')[0].slice(0,7),",
  "lab=i=>i==null?'TBD':(P.sd&&P.sd[i]?P.sd[i]+' ':'')+T[i].n.split(' ')[0].slice(0,6)+' '+(T[i].w||0)+'-'+(T[i].l||0),")
r("lab=i=>i==null?'TBD':sn(i)+' '+T[i].n.split(' ')[0].slice(0,7);",
  "lab=i=>i==null?'TBD':sn(i)+' '+T[i].n.split(' ')[0].slice(0,6)+' '+(T[i].w||0)+'-'+(T[i].l||0);")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m132.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

# m133: throwing power table + level scaling + archetype upgrade costs + power/speed never drop pre-regression
r("""onclick="up('${k}')">+1</button>""","""onclick="up('${k}')">+1${typeof upCostTxt=='function'?upCostTxt(k):''}</button>""",3)
r("thrR=()=>14+((S&&S.q&&S.q.pow)||60)*.55","thrR=()=>(typeof pwYds=='function'?pwYds((S&&S.q&&S.q.pow)||60)*pwLv():14+((S&&S.q&&S.q.pow)||60)*.55)")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m133.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# m133b: short/medium swipes keep their old distance; only full swipes reach the new max (swipe + slingshot)
r("let d=Math.max(5,Math.min(1,p)*Rg);","let d=Math.max(5,typeof thrD=='function'?thrD(p):Math.min(1,p)*Rg);")
r("k=slPow(m)*thrR();","k=(typeof thrD=='function'?thrD(slPow(m)):slPow(m)*thrR());")

# m135: no stat inflation in CPU box scores (new games only; games already played keep their lines)
r("const tds=Math.max(0,Math.floor(pts/7)-(pts%7==6?0:0)),fg=Math.floor((pts-tds*7)/3);",
  "const _N=typeof bxNew=='function'&&bxNew(),tds=_N?bxTds(pts,r):Math.max(0,Math.floor(pts/7)-(pts%7==6?0:0)),fg=Math.floor((pts-tds*7)/3);")
r("let tot=Math.round(cl(185+pts*7.2+(r()-.5)*90,110,640))","let tot=Math.round(cl((_N?160+pts*6.4:185+pts*7.2)+(r()-.5)*90,110,640))")
r("rbCar=cl(Math.round(car*(.68+r()*.12)),7,24)","rbCar=cl(Math.round(car*(_N?.6+r()*.12:.68+r()*.12)),7,24)")
r("const rbTD=Math.max(0,rTD-qrtd);","const _rbT=Math.max(0,rTD-qrtd),rbTD=_N&&!(real&&isMe)?bxRbTd(_rbT,r):_rbT;if(_N&&!(real&&isMe)&&_rbT>rbTD)qrtd+=_rbT-rbTD;")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m135.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
r("let pTD=Math.round(tds*(.5+r()*.25)),rTD=tds-pTD;","let pTD=Math.round(tds*(_N?.46+r()*.18:.5+r()*.25)),rTD=tds-pTD;")
r("recT=bxSplit(pTD,[.34,.24,.12,.22,.08],r)","recT=(_N&&typeof bxPick=='function'?bxPick(pTD,[.34,.24,.12,.22,.08],r):bxSplit(pTD,[.34,.24,.12,.22,.08],r))")

# skeleton outfits: the built-in skull is a MASK. Tyler 2026-11-14: "I picked no headwear, but my skull
# mask is still on." Drawn only if he has never chosen headwear (old look kept); "No headwear" shows his
# face; the Skull mask headwear (hatOn) still puts the skull on.
r("B(.68,.66,.68,C,0,2.37,0,m);[-.15,.15].forEach(x=>{B(.18,.17,.03,K,x,2.44,-.345,m)});B(.07,.09,.03,K,0,2.3,-.345,m);B(.42,.03,.03,K,0,2.19,-.345,m);[-.13,-.045,.045,.13].forEach(x=>B(.02,.1,.03,K,x,2.19,-.346,m));",
  "if(typeof S=='undefined'||!S||S.hat==null){B(.68,.66,.68,C,0,2.37,0,m);[-.15,.15].forEach(x=>{B(.18,.17,.03,K,x,2.44,-.345,m)});B(.07,.09,.03,K,0,2.3,-.345,m);B(.42,.03,.03,K,0,2.19,-.345,m);[-.13,-.045,.045,.13].forEach(x=>B(.02,.1,.03,K,x,2.19,-.346,m))}")

# m136: controller support phase 1 (menus everywhere, walking, QB movement, run moves, basic receiver-button throws)
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m136.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

# m137: home and away jerseys (Dallas wears white at home)
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m137.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

# m138: cloud saves split into pieces (any size fits), failures shown, short codes for big saves
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m138.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

# m139: restore an earlier save (the device's two backups per slot), from the main menu
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m139.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

# m140: a save never goes backwards (Tyler 2026-11-14: "every season saves exactly the week that it's at ... even in future updates" / "Fix it")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m140.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
assert h.count("V 0.0.1.0003")==3, h.count("V 0.0.1.0003")
h=h.replace("V 0.0.1.0003","V 0.0.1.0004")

# m141: a card only lists clubs a player really played for (Tyler 2026-11-14: "Miles Garrett's not playing for the Chiefs when he never played for the Chiefs")
r("(x.tm&&x.tm.length?x.tm:[tAb(T)]).join(', ')","(typeof plClubs=='function'?plClubs(x,T):(x.tm&&x.tm.length?x.tm:[tAb(T)])).join(', ')")
assert h.count("t:(x.tm||[]).join(', ')")==2, h.count("t:(x.tm||[]).join(', ')")
h=h.replace("t:(x.tm||[]).join(', ')","t:(typeof plClubs=='function'?plClubs(x):(x.tm||[])).join(', ')")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m141.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

# m142: high school and college careers kept like the pros (Tyler 2026-11-14: "make sure it goes the same from high school to college throughout")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m142.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
assert h.count("V 0.0.1.0004")==3, h.count("V 0.0.1.0004")
h=h.replace("V 0.0.1.0004","V 0.0.1.0005")

# m143: award ballots show every finalist's season (Tyler 2026-11-14 screenshot: "Doesn't show all stats")
assert h.count("${c.ln||''}")==2, h.count("${c.ln||''}")
h=h.replace("${c.ln||''}","${(typeof awLn=='function'?awLn(c,A.yr||yrN()):(c.ln||''))}")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m143.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
assert h.count("V 0.0.1.0005")==3, h.count("V 0.0.1.0005")
h=h.replace("V 0.0.1.0005","V 0.0.1.0006")

# m144: season form for every team's passing game, CPU and your simmed games (Tyler 2026-11-14: "make sure that that's not OP")
r("let pTD=Math.round(tds*(_N?.46+r()*.18:.5+r()*.25)),rTD=tds-pTD;",
  "let pTD=Math.min(tds,Math.round(tds*(_N?.46+r()*.18:.5+r()*.25)*(typeof bxForm=='function'?bxForm(ti):1))),rTD=tds-pTD;")
r("td:Math.min(5,Math.round(sg[0]/12+gs()*.5)),int:R()<.5?ri(0,2):0,sk:ri(0,4),ry:ri(0,30),fum:R()<.12?1:0};addStats(st,w,k=='pp')",
  "td:(typeof simTd=='function'?simTd(sg[0],gs(),Math.min(5,Math.round(sg[0]/12+gs()*.5))):Math.min(5,Math.round(sg[0]/12+gs()*.5))),int:R()<.5?ri(0,2):0,sk:ri(0,4),ry:ri(0,30),fum:R()<.12?1:0};addStats(st,w,k=='pp')")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m144.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
assert h.count("V 0.0.1.0006")==3, h.count("V 0.0.1.0006")
h=h.replace("V 0.0.1.0006","V 0.0.1.0007")

# m144+: simmed passing yards also follow the pass catchers (Tyler 2026-11-14: "receivers and tight ends really do play a big part")
r("sh=.5+r()*.18,py=Math.round(tot*sh)","sh=cl((.5+r()*.18)*(typeof bxRecv=='function'?(1+(bxRecv(ti)-1)*.6):1),.4,.75),py=Math.round(tot*sh)")

# m145: college to the pros — draft classes are the real college players (Tyler 2026-11-14: "make sure it goes the same from high school to college throughout")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m145.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

# m146: the Ultra Bowl MVP ballot is one real box score of the final (Tyler 2026-11-14: "Did two quarterbacks play in the Super Bowl actually?")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m146.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
r("  if(r.at==='lost')return;\n  // a college player who is no longer on a roster",
  "  if(r.at==='lost'||r.at==='away'||(typeof pcAway=='function'&&pcAway(s,n)))return;\n  // a college player who is no longer on a roster")

# m147: QB rushing TDs follow the QB's style (Tyler 2026-11-14: Ham Luther "19 rushing touchdowns ... he's not really a running quarterback")
r("const _rbT=Math.max(0,rTD-qrtd),rbTD=_N&&!(real&&isMe)?bxRbTd(_rbT,r):_rbT;if(_N&&!(real&&isMe)&&_rbT>rbTD)qrtd+=_rbT-rbTD;",
  "const _rbT=Math.max(0,rTD-qrtd),_sp=_N&&!(real&&isMe)?(typeof bxRbSplit=='function'?bxRbSplit(_rbT,r,qbN):{rb:bxRbTd(_rbT,r),qb:0}):{rb:_rbT,qb:0},rbTD=_sp.rb;if(_N&&!(real&&isMe)&&typeof bxRbSplit!='function'&&_rbT>rbTD)qrtd+=_rbT-rbTD;else qrtd+=_sp.qb;")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m147.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
r("let qbN=nm(0),qry=Math.round((r()-.2)*30),qrtd=0","let qbN=nm(0),qry=(_N&&typeof qbRunY=='function')?qbRunY(nm(0),r()):Math.round((r()-.2)*30),qrtd=0")

# m148: Ham Luther 2036 fix, simmed training points 1/3, instant starter, ratings card (Tyler 2026-11-14 afternoon)
assert h.count("S.pts+=athP(2+(w?1:0));")==3, h.count("S.pts+=athP(2+(w?1:0));")
h=h.replace("S.pts+=athP(2+(w?1:0));","S.pts+=athP(typeof simPts=='function'?simPts(st,w):2+(w?1:0));")
assert h.count("if(!S.bench&&S.gs.length>=3")==2, h.count("if(!S.bench&&S.gs.length>=3")
h=h.replace("if(!S.bench&&S.gs.length>=3","if(!S.bench&&!S.instS&&S.gs.length>=3")
r("isStarter=()=>qo(S.q)>=S.sq-2,","isStarter=()=>!!S.instS||qo(S.q)>=S.sq-2,")
r("pStarter=()=>qo(S.q)>=S.sq-2,","pStarter=()=>!!S.instS||qo(S.q)>=S.sq-2,")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m148.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

# m149: Goatie's roster + Yeezers (Tyler 2026-11-14)
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m149.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

# m150: every draft listed and watchable, live when it happens (Tyler 2026-11-14)
r("const ys=Object.keys(S.npb||{}).filter(y=>+y>=yrN());x+=ys.map(y=>`<button class=g onclick=\"dnWatch(${y})\">📺 Watch round 1 of the ${y} draft</button><button class=g onclick=\"npbV(${y},1)\">📋 ${y} draft: all 7 rounds</button>`).join('');",
  "x+=(typeof drBtns=='function'?drBtns():'');")
r("   yrs.map(y=>`<button onclick=\"dnWatch(${y})\">📺 Watch round 1 of the ${y} draft</button><button class=g onclick=\"npbV(${y},1)\">📋 ${y} draft: all 7 rounds (224 picks)</button>`).join('')+",
  "   (typeof drBtns=='function'?drBtns():yrs.map(y=>`<button onclick=\"dnWatch(${y})\">📺 Watch round 1 of the ${y} draft</button>`).join(''))+")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m150.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

# m147+: the rushing TDs the QB and lead back don't get go to the other ball carrier (st1 caught a 34-TD back)
r("...(rb2Car>2?[{n:nm(3),p:'WR',c:Math.min(3,rb2Car),y:rb2Y,td:0}]:[])]",
  "...((rb2Car>2||(typeof _sp!='undefined'&&_sp.o))?[{n:nm(3),p:'WR',c:Math.max(1,Math.min(3,rb2Car)),y:rb2Y,td:(typeof _sp!='undefined'&&_sp.o)||0}]:[])]")


# Tyler 2026-11-14: "Goaty's is the correct spelling" (after every module is in). Single-quoted spots get an escaped quote.
h=h.replace("Goatie\\'s","Goaty\\'s").replace("Goaties","Goaty\\'s").replace("Goatie's","Goaty's")
assert "Goatie" not in h

# m151: former teammates from the real records (EPLM)
r("const A=Lo.filter(x=>x&&x.al).slice(0,2);","const A=Lo.filter(x=>x&&(x.al||(typeof ftOf=='function'&&ftOf(x)))).slice(0,2);")
r("O.push({k:'fexm',n:p.n,pos:p.pos,al:p.al,x,z,m})","O.push({k:'fexm',n:p.n,pos:p.pos,al:p.al||(typeof ftAl=='function'?ftAl(p):1)||1,x,z,m})")
r("where=o.al==2?'at '+((S.calum||[]).find(x=>x.n==o.n)||{}).col:'back in high school'","where=(typeof ftWhere=='function'&&ftWhere(o.n))||(o.al==2?'at '+((S.calum||[]).find(x=>x.n==o.n)||{}).col:'back in high school')")
r("role:'Former teammate ('+(al==2?'college':'high school')+', '+pos+')'","role:'Former teammate ('+(al==3?'pro':al==2?'college':'high school')+', '+pos+')'")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m151.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

# m152: locker room + home buttons right under Play / Sim, in blue (Tyler 2026-11-14)
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m152.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

# m153: every draft prospect has a high school + college career (Tyler 2026-11-14: "they all need stats if they're getting drafted")
r("<small>${x.s}</small>","<small>${x.s}</small>${x.cs?'<br><small style=\"opacity:.8\">'+x.cs+'</small>':''}")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m153.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

# m154: one card, a whole career (EPLM)
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m154.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

# m155: coaches move between levels, new saves only (Tyler: "progress from high school to college to pro")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m155.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

# m156: play as an existing college QB (Tyler 2026-11-14)
r("<button class=g onclick=tkStart()>🎭 Play as an existing pro QB</button>","<button class=g onclick=tkStart()>🎭 Play as an existing pro QB</button><button class=g onclick=tcStart()>🎓 Play as an existing college QB</button>")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m156.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

# m157: pro calendar clock, Pro Bowl week, pregnancy + birth on the clock, Sims-style scene (Tyler 2026-11-14 spec)
r("const nx=e.t=='bye'?'Bye week':e.t=='ppbye'?'Playoff bye (No. 1 seed)':",
  "const nx=e.t=='pbw'?'🌴 Pro Bowl week · the Ultra Bowl is next week':e.t=='bye'?'Bye week':e.t=='ppbye'?'Playoff bye (No. 1 seed)':")
r("<button onclick=play()>${e.t=='bye'||e.t=='ppbye'?'Continue':",
  "<button onclick=play()>${e.t=='bye'||e.t=='ppbye'||e.t=='pbw'?'Continue':")
r("${e.t!='bye'&&e.t!='ppbye'?injWB():''}${(e.t=='pro'||e.t=='pp')&&st?",
  "${e.t!='bye'&&e.t!='ppbye'&&e.t!='pbw'?injWB():''}${(e.t=='pro'||e.t=='pp')&&st?")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m157.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

# m158: raising your kids + the athlete path (Tyler 2026-11-14)
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m158.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

# m159: Pro Bowl voting + All-Star rosters + Pro Bowl week for everyone (Tyler 2026-11-14)
r("if(sc>=135||(S.gs.length&&avg(S.gs)>=78))aw.push('Pro Bowl')",
  "if((typeof pbMe=='function'&&pbMe()!==null)?pbMe():(sc>=135||(S.gs.length&&avg(S.gs)>=78)))aw.push('Pro Bowl')")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m159.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# Tyler 2026-11-14: "Once you add kids, you can move the version number again"
assert h.count("V 0.0.1.0007")==3, h.count("V 0.0.1.0007")
h=h.replace("V 0.0.1.0007","V 0.0.1.0008")

# m160: your games record who really had the ball (Tyler 2026-11-14)
r("rcar:{...(g.rcar||{})}}}catch(e){}const r=_e.apply(this,arguments);",
  "rcar:{...(g.rcar||{})},pst:JSON.parse(JSON.stringify(g.pst||{}))}}catch(e){}const r=_e.apply(this,arguments);")
r("S.bx=S.bx||{};S.bx[bxKey(pre.w,0,pre.oi)]=bx;","S.bx=S.bx||{};S.bx[bxKey(pre.w,0,pre.oi)]=(typeof bxReal=='function'?bxReal(bx,pre):bx);")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m160.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

# Tyler 2026-11-14: "I have it selected as buzz cut, and I'm still bald ... That should never happen unless I pick bald".
# The skeleton suit built the body with no hair (the skull used to cover the head); with no skull (no headwear / a hat),
# his own hair is drawn.
r("if(SKEL[id]){const C=SKEL[id][1],K=0x111111,F=-.29,Bk=.29;m=base({c1:'#111111',c2:'#111111',d:0,pc:'#111111'},0);",
  "if(SKEL[id]){const C=SKEL[id][1],K=0x111111,F=-.29,Bk=.29;m=base({c1:'#111111',c2:'#111111',d:0,pc:'#111111'},(typeof S!='undefined'&&S&&S.hat!=null)?1:0);")
# m161: Frank Castle -> Deep passer (Tyler asked)
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m161.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# m162: Equip everywhere up top + Halloween costumes off the fancy-event list (Tyler 2026-11-14)
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m162.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# m163: fans = one running total that only goes up, max 9 billion, real numbers in messages (Tyler 2026-11-14)
r("const v=Math.min(b*pf*athF()*((typeof fanLegacy=='function')?fanLegacy():1),9e9*athF());return v<1000",
  "let v=Math.min(b*pf*athF()*((typeof fanLegacy=='function')?fanLegacy():1),9e9*athF());if(typeof fanHold=='function')v=fanHold(v,p);return v<1000")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m163.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# m164: sponsorships on/off + 5-step meter (middle = the old 7 offers); Pot McGee week 2 + playoffs (Tyler 2026-11-14)
r("pool.forEach(b=>{if(pick.length<7&&!pick.includes(b))pick.push(b)});","pool.forEach(b=>{if(pick.length<(typeof spN=='function'?spN():7)&&!pick.includes(b))pick.push(b)});")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m164.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# m165: fumbles follow the carrying rating, played and simmed (Tyler 2026-11-14)
r("const f=cl(.011*Math.pow(d.str/70,1.5)*(70/(isq?S.q.sec:c.hands))*(sk?1.7:1)*(isq?1+Math.max(0,S.q.pow-65)*.008:1),.002,.08)",
  "const f=cl((typeof fumHit=='function'?fumHit(isq?S.q.sec:c.hands)*Math.pow(d.str/70,1.2)*(sk?1.4:1):.011*Math.pow(d.str/70,1.5)*(70/(isq?S.q.sec:c.hands))*(sk?1.7:1)*(isq?1+Math.max(0,S.q.pow-65)*.008:1)),.0002,.08)")
assert h.count("fum:R()<.12?1:0")>=1 and h.count("fum:R()<.15?1:0")>=1
h=h.replace("fum:R()<.12?1:0","fum:(typeof simFum=='function'?simFum():(R()<.12?1:0))").replace("fum:R()<.15?1:0","fum:(typeof simFum=='function'?simFum():(R()<.15?1:0))")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m165.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# m166: throwing power + speed only fall to age regression (Tyler 2026-11-14)
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m166.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# m167: flirt with Mia whenever she talks to you (Tyler 2026-11-14)
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m167.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# m168: a deep swipe never dumps it to the running back (Tyler 2026-11-14)
r("P.wr.forEach(w=>{const T=Math.hypot(w.x-q.x,w.y-q.y)/(16+S.q.pow*.1),ex=w.x+w.vx*T,ey=w.y+w.vy*T,z=Math.hypot(ex-L[0],ey-L[1]);if(z<bd){",
  "P.wr.forEach(w=>{const T=Math.hypot(w.x-q.x,w.y-q.y)/(16+S.q.pow*.1),ex=w.x+w.vx*T,ey=w.y+w.vy*T,z=Math.hypot(ex-L[0],ey-L[1]);if(z<bd&&(typeof swOkT!='function'||swOkT(w,L,q,P.wr))){")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m168.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# m169: accuracy moves season to season, resets at each new level (Tyler 2026-11-14)
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m169.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# m170: your own carries are real (Tyler 2026-11-14)
r("pst:JSON.parse(JSON.stringify(g.pst||{}))}}catch(e){}const r=_e.apply(this,arguments);",
  "pst:JSON.parse(JSON.stringify(g.pst||{})),qcar:(g.qcar||0)}}catch(e){}const r=_e.apply(this,arguments);")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m170.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# m171: watched drives run the simulated clock play by play (Tyler 2026-11-14)
r("PL.push({k:'fg',ok,y0:y,dn,tg})","PL.push({k:'fg',ok,y0:y,dn,tg,s:sec})")
r("PL.push({k:'punt',y0:y,net,dn,tg})","PL.push({k:'punt',y0:y,net,dn,tg,s:sec})")
r("PL.push({k:ky,gn,y0:y,dn,tg,fum:res=='Fumble',td:!res&&y+gn>=100})","PL.push({k:ky,gn,y0:y,dn,tg,fum:res=='Fumble',td:!res&&y+gn>=100,s:sec})")
r("g.clk=W_.c0+W_.dc*(W_.i/Math.max(1,W_.pl.length))","g.clk=(typeof wClk=='function'?wClk(W_.i):W_.c0+W_.dc*(W_.i/Math.max(1,W_.pl.length)))")
r("W_.cb=W_.c0+W_.dc*((W_.i+1)/Math.max(1,W_.pl.length))","W_.cb=(typeof wClk=='function'?wClk(W_.i+1):W_.c0+W_.dc*((W_.i+1)/Math.max(1,W_.pl.length)))")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m171.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# Tyler 2026-11-14: "Extra point is broken. When you watch it, you don't see any of the players on the field. They're just
# kind of standing in random spots. Should simulate an actual field goal attempt every time you kick ... Extra point or field
# goal." The extra point reused the touchdown play's players wherever they ended up; now both teams line up for the kick.
r("const d=g.lv=='pro'?33:20;g.y=117-d;g.los=g.y;g.tk=0;g.ph='kick';",
  "const d=g.lv=='pro'?33:20;g.y=117-d;g.los=g.y;try{g.dn=1;g.tg=Math.min(10,100-g.y);setup(0);g.pl.xp=1;g.flash='';g.ft=0}catch(e){}g.tk=0;g.ph='kick';")
# m172: skin by heritage, mixed race by percent, own colour, parents who match (Tyler 2026-11-14)
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m172.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# m173: keeping 100 OVR: yards/TD checklist, C+ and losing streaks (Tyler 2026-11-14)
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m173.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# Tyler 2026-11-14: "The number can continue to move in the next artifact."
assert h.count("V 0.0.1.0008")==3, h.count("V 0.0.1.0008")
h=h.replace("V 0.0.1.0008","V 0.0.1.0009")
# m173: a 100 is never touched by age regression (Tyler 2026-11-14: "regression rules don't necessarily apply to 100 overalls")
r("const f=gf(),rgu=RGT[S.age],cpU=ageCap(S.age),o0=qo(S.q);","const k100_=qo(S.q)>=100,f=gf(),rgu=k100_?null:RGT[S.age],cpU=k100_?100:ageCap(S.age),o0=qo(S.q);")
# m173: winning it back is Ultra Bowl + MVP with 99s maxed (h100Tick), not MVP alone
r("if(aw.includes('MVP')&&S.e100&&qo(S.q)==99&&ageCap(S.age||0)>=100){","if(typeof h100BackOk!='function'&&aw.includes('MVP')&&S.e100&&qo(S.q)==99&&ageCap(S.age||0)>=100){")
# m174: potential hidden until studied; CPU teams draft on their own guesses (Tyler 2026-11-14)
r("${x.ovr}${x.pot!=null?'/'+x.pot:''} OVR","${x.ovr}${x.pot!=null?'/'+(typeof potVis=='function'?potVis(x):x.pot):''} OVR")
r('${p.pot!=null&&!(i==0&&j==0)?"/"+p.pot:""}','${p.pot!=null&&!(i==0&&j==0)?"/"+(typeof potVis=="function"?potVis(p):p.pot):""}')
r("${q.ovr} / ${q.me?'?':q.pot}","${q.ovr} / ${q.me?'?':(typeof potVis=='function'?potVis(q,1):q.pot)}")
r('<b>${p.ovr}<small style="opacity:.6">/${p.pot}</small></b>','<b>${p.ovr}<small style="opacity:.6">/${typeof potVis=="function"?potVis(p):p.pot}</small></b>')
r("const sc=p.gr+need(G)*2.2","const sc=p.gr+(typeof potKnowAdj=='function'?potKnowAdj(T.code||T.i,p,.45):0)+need(G)*2.2")
r("av.forEach(x=>{const s=dsc(x.p)+","av.forEach(x=>{const s=dsc(x.p)+(typeof potKnowAdj=='function'&&!x.p.me?potKnowAdj(ti,x.p,.35):0)+")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m174.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# m175: one clock speed in your games; away whites (Tyler 2026-11-14)
r("SDT=g.ptN>=3?cl(g.ptS/g.ptN/23,.7,1.8):1;","SDT=(typeof sdtNow=='function'?sdtNow():(g.ptN>=3?cl(g.ptS/g.ptN/23,.7,1.8):1));")
r("mk(tex(String(lb.num),80,nc),1.45,1,1,.27,0);","mk(tex(String(lb.num),80,nc),1.45,j.aw?.56:1,j.aw?.56:1,.27,0);")
r("mk(tex(String(lb.num),80,nc),1.55,.5,.5,-.27,Math.PI)","mk(tex(String(lb.num),80,nc),1.55,j.aw?.4:.5,j.aw?.4:.5,-.27,Math.PI)")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m175.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# m176: throw power + speed have their own regression from 36 (Tyler 2026-11-14)
r("for(const k in S.q){const d=rgu?-rgu[0]:Math.round(ri(0,2)*f);S.q[k]=cl(S.q[k]+d,25,Math.min(cpU,S.q[k]>=100?100:99))}",
  "for(const k in S.q){if(rgu&&typeof rgPM=='function'&&rgPM(k,S.age))continue;const d=rgu?-rgu[0]:Math.round(ri(0,2)*f);S.q[k]=cl(S.q[k]+d,25,Math.min(cpU,S.q[k]>=100?100:99))}")
r("${S.age==50?' This is your final season.':''}`:'';","${S.age==50?' This is your final season.':''}${S._rgpm||''}`:'';S._rgpm='';")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m176.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# m176: the regression message talks about Tyler's overall list (each rating has its own ceiling now)
r("' Ratings now max out at '+cpU+'.'","' Your overall now maxes out at '+cpU+'.'")
r("Age ${S.age}: ratings max out at ${c}.","Age ${S.age}: your overall maxes out at ${c}.")
# m177: saves shown as loading until the cloud check is done; recently deleted kept in 3 places (Tyler 2026-11-15)
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m177.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# m178: swipe back to how it felt + throwaways + flick to a nearby back (Tyler 2026-11-15)
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m178.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# m179: fumbles rare, per carrier type (Tyler 2026-11-15)
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m179.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# Tyler 2026-11-15 (screenshot: coin toss, both teams in colour): "we're still getting color versus color matchups. It should
# default to home and away jerseys." The coin toss built its captains from each team's own colours and your custom jersey,
# not from the game's home/away jerseys (g.mj / g.oj, m137). Now the toss uses the same jerseys as the game.
r("const tj={c1:T.c1,c2:T.c2,d:T.d||0,pc:S.jy&&S.jy.pc||'#e8e8e8',nc:lum(T.c1)>.5?'#000':'#fff'},oj={c1:O_.c1,c2:O_.c2,d:O_.d||0,pc:O_.pc||'#dcdcdc',nc:lum(O_.c1)>.5?'#000':'#fff'};",
  "const tj=g.mj?{...g.mj}:{c1:T.c1,c2:T.c2,d:T.d||0,pc:S.jy&&S.jy.pc||'#e8e8e8',nc:lum(T.c1)>.5?'#000':'#fff'},oj=g.oj?{...g.oj}:{c1:O_.c1,c2:O_.c2,d:O_.d||0,pc:O_.pc||'#dcdcdc',nc:lum(O_.c1)>.5?'#000':'#fff'};")
r("const me=mk(DJ(),{nm:(S.jy&&S.jy.nm)||'',num:S.num},AP(),-2,-50.6,-Math.PI/2);",
  "const me=mk(g.mj?{...g.mj,nm:(S.jy&&S.jy.nm)||g.mj.nm||''}:DJ(),{nm:(S.jy&&S.jy.nm)||'',num:S.num},AP(),-2,-50.6,-Math.PI/2);")
# m180: Full statistics section (Tyler 2026-11-15)
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m180.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# Tyler 2026-11-15: "clock should move for every single play in the game, every single one. There shouldn't be any kind of
# slowdowns ... The only time it's going slow is when you're at the line" -> a watched play runs the game clock at the same
# speed as your own plays (g.rate), kicks included (they used to freeze the clock, then jump).
r("if(k=='fg'||k=='punt')return wKick(P,e,t,dt);const wq=wConvPre(P);upd(dt);if(W_.cb!=null)g.clk=W_.ca+(W_.cb-W_.ca)*Math.min(1,t/4.5);",
  "if(W_.cb!=null)g.clk=Math.min(W_.cb,W_.ca+t*(g.rate||12));if(k=='fg'||k=='punt')return wKick(P,e,t,dt);const wq=wConvPre(P);upd(dt);if(W_.cb!=null)g.clk=Math.min(W_.cb,W_.ca+t*(g.rate||12));")
# "after you get a first down in college ... once you're at the line the game clock will start moving" (last 2 minutes rule)
r("g.cr=false;g.note='First down: clock stops (college rule, last 2 minutes)'","g.cr=false;g.fdStop=1;g.note='First down: clock stops until the ball is set (college rule, last 2 minutes)'")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m181.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# m182: free agents to start with + play as an existing free-agent QB (Tyler 2026-11-15)
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m182.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# EPLM: a new draft prospect never gets the name of anyone the save has ever known (current rosters were checked; players who
# retired or left during the season were not, so a rare prospect could share a retired player's name). gen1 caught it.
r("function lgClass(Y){const r=lgSeed('dc'+Y),taken=new Set();",
  "function lgClass(Y){const r=lgSeed('dc'+Y),taken=new Set();try{Object.values(S.seal||{}).forEach(o=>o&&o.n&&taken.add(o.n));Object.values((S.pc&&S.pc.p)||{}).forEach(e=>e&&e.n&&taken.add(e.n));if(S.vetP)taken.add(S.vetP.n)}catch(e){}")
# m183: existing roster additions (Tyler 2026-11-15)
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m183.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# m184: QB needs drive the drafts (Tyler 2026-11-15)
r("const sc=p.gr+(typeof potKnowAdj=='function'?potKnowAdj(T.code||T.i,p,.45):0)+need(G)*2.2","const sc=p.gr+(typeof potKnowAdj=='function'?potKnowAdj(T.code||T.i,p,.45):0)+(typeof qbAdj=='function'?qbAdj(pIdx(T.t),p)*.6:0)+need(G)*2.2")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m184.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m185.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m186.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m187.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
r("code:rjCode(t)};const r=_c.apply(this,arguments);","code:(typeof rjBest=='function'?rjBest(x,t):rjCode(t))};const r=_c.apply(this,arguments);")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m188.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# Tyler 2026-11-15: "whenever you give me this artifact, it's V 0.0.1.0010"
assert h.count("V 0.0.1.0009")==3, h.count("V 0.0.1.0009")
h=h.replace("V 0.0.1.0009","V 0.0.1.0010")
# Tyler 2026-11-15: the Manling family is now Manny (named family only; generated "Manling" last names stay)
for a,b in [('Pete Manling','Pete Manny'),('P. Manling','P. Manny'),('Archer Manling','Archer Manny'),('Eli Manning','Elijah Manny'),('E. Manning','E. Manny')]:
    h=h.replace(a,b)
assert 'Pete Manling' not in h and 'Archer Manling' not in h and 'P. Manling' not in h and 'Eli Manning' not in h and 'E. Manning' not in h
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m189.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# m190: draft-day trades in the yearly league draft
r("for(let rd=1;rd<=7;rd++)ord.forEach((T,j)=>{","for(let rd=1;rd<=7;rd++){const ordR=ord.slice();ordR.forEach((T0,j)=>{const T=(typeof dtLg=='function'?dtLg(ordR,j,rd,P,Y):T0)||T0;")
r("big:rd<=2})});","big:rd<=2})})};")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m190.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# m191: the sideline (both benches, you walking it, sideline / third-person / TV views while a drive is watched)
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m191.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# m192: controller polish (menus keep their place, watching a drive with a pad, camera button)
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m192.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# m193: saves that can't go missing (atomic cloud backups, per-slot loading/failed status, device backup rosters, compressed cloud restores)
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m193.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# m194: returning QBs start; restart a season from the device's copy; never open a pro career without its rosters
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m194.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# m195: every player keeps his roster spot and position (no cutting starting spots; broken rosters put back in order)
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m195.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# takeover of a backup QB: his own roster record becomes you (history kept), instead of being renamed into a made-up player
r("L.forEach((x,k)=>{if(k>0&&x&&x.n==S.name)x.n=uNm(Math.random)});",
  "L.forEach((x,k)=>{if(k>0&&x&&x.n==S.name)x._me2=1});{const d_=L.find(x=>x&&x._me2);if(d_&&L[0]){['h','cs','tm','aw','pid','dr'].forEach(f=>{if(d_[f]!=null&&(L[0][f]==null||(f=='h'&&!(L[0].h||[]).length)||(f=='tm'&&!(L[0].tm||[]).length)))L[0][f]=d_[f]})}for(let k_=L.length-1;k_>0;k_--)if(L[k_]&&L[k_]._me2)L.splice(k_,1)}")
# m196: linemen stance and blocking look right (legs under them, facing their man)
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m196.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# m197: made-up players never get the name of one of Tyler's players
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m197.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# the calendar of an existing-QB career: 2026 + seasons played since the takeover (it was counting every pro year of his age)
r("n+=Math.max(0,S.py-1-p)}return (S.y0||2022)+n}","n+=Math.max(0,S.py-1-p-(S.tk&&S.tkY>1?S.tkY-1:0))}return (S.y0||2022)+n}")
r("try{const n=QNUM[ti];if(n!=null)S.num=n;S.jy=S.jy||{};S.jy.nm=nmLast(S.name);const L=rost('h.0');if(L&&L[0]&&L[0].n==S.name)L[0].num=S.num;S.tkY=S.py;","try{const n=QNUM[ti];if(n!=null)S.num=n;S.jy=S.jy||{};S.jy.nm=nmLast(S.name);const L=rost('h.0');if(L&&L[0]&&L[0].n==S.name)L[0].num=S.num;S.tkY=S.py;S.tkyf=1;")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m198.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
r("S.py=yrs;S.age=e.age;const L=rost('h.0'),bu=","S.py=yrs;S.tkY=yrs;S.tk=e.n;S.tkyf=1;S.age=e.age;const L=rost('h.0'),bu=")
# m199: rushing split by how good the back is; leftover carries to the backup RB, not a wide receiver
r("  rbY=Math.round((ry-qry)*rbCar/Math.max(1,car));rb2Y=ry-qry-rbY;\n }",
  "  rbY=Math.round((ry-qry)*rbCar/Math.max(1,car));rb2Y=ry-qry-rbY;\n }\n var _rb2=null;if(!useReal&&!(real&&isMe)&&typeof bxRush2=='function'){const R2=bxRush2(ti,L,ry,qry,car,r);if(R2){rbCar=R2.c1;rbY=R2.y1;rb2Car=R2.c2;rb2Y=R2.y2;_rb2=R2.n2||0;ry=qry+rbY+rb2Y;tot=py+ry}}")
r("...((rb2Car>2||(typeof _sp!='undefined'&&_sp.o))?[{n:nm(3),p:'WR',c:Math.max(1,Math.min(3,rb2Car)),y:rb2Y,td:(typeof _sp!='undefined'&&_sp.o)||0}]:[])]",
  "...(_rb2?(rb2Car>0?[{n:_rb2.n,p:'RB',c:rb2Car,y:rb2Y,td:(typeof _sp!='undefined'&&_sp.o)||0}]:[]):((rb2Car>(_rb2===0?0:2)||(typeof _sp!='undefined'&&_sp.o))?[{n:nm(3),p:'WR',c:Math.max(1,Math.min(3,rb2Car)),y:rb2Y,td:(typeof _sp!='undefined'&&_sp.o)||0}]:[]))]")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m199.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# m200: receiving split by receiver quality (+ a bench target); league stats page shows the season being played, through this week
r("const recK=[2,3,4,5,1],recW=[.3,.22,.14,.18,.16],recC=bxSplit(cmp,recW,r),recY=(()=>{const av=[13.2,12.4,11.2,10.6,7.6]",
  "const _R2=(typeof bxRecv2=='function'&&!(real&&isMe))?bxRecv2(ti,L,r):null,recK=_R2?_R2.k:[2,3,4,5,1],recW=_R2?_R2.w:[.3,.22,.14,.18,.16],recC=bxSplit(cmp,recW,r),recY=(()=>{const av=_R2?_R2.av:[13.2,12.4,11.2,10.6,7.6]")
r("out[i]=cl(v,recC[i]*2,recC[i]*(i==4?16:26))","out[i]=cl(v,recC[i]*2,recC[i]*(recK[i]==1?16:26))")
r("recT=(_N&&typeof bxPick=='function'?bxPick(pTD,[.34,.24,.12,.22,.08],r):bxSplit(pTD,[.34,.24,.12,.22,.08],r));",
  "recT=(_N&&typeof bxPick=='function'?bxPick(pTD,_R2?_R2.tw:[.34,.24,.12,.22,.08],r):bxSplit(pTD,_R2?_R2.tw:[.34,.24,.12,.22,.08],r));")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m200.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# leftover passing yards spread across the catchers instead of all onto the top receiver (when the new split is on)
r("const df=P_-out.reduce((x,y)=>x+y,0);let j=out.indexOf(Math.max(...out));if(j>=0&&recC.some(c=>c>0))out[j]=Math.max(0,out[j]+df);return out",
  "const df=P_-out.reduce((x,y)=>x+y,0);if(_R2&&df){const tt=out.reduce((x,y)=>x+y,0)||1;let left=df;out.forEach((v,i)=>{if(recC[i]>0){const a=Math.round(df*v/tt);out[i]=Math.max(recC[i]*2,v+a);left-=a}});if(left){let j=out.indexOf(Math.max(...out));out[j]=Math.max(0,out[j]+left)}}else{let j=out.indexOf(Math.max(...out));if(j>=0&&recC.some(c=>c>0))out[j]=Math.max(0,out[j]+df)}return out")
# m201: your simmed games get a real box score (your line, or the veteran's when you sat)
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m201.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# a touchdown never goes to a receiver with no catch in that game (the bench target can have 0): it moves to the top catcher
r("const rec=recK.map((k,i)=>({n:nm(k),p:(L[k]&&L[k].pos)||POSL[k],c:recC[i],y:recY[i],td:recT[i]}))",
  "if(_R2){recT.forEach((v,i)=>{if(v&&!(recC[i]>0)){recT[i]=0;const j=recC.indexOf(Math.max(...recC));if(j>=0)recT[j]+=v}})}const rec=recK.map((k,i)=>({n:nm(k),p:(L[k]&&L[k].pos)||POSL[k],c:recC[i],y:recY[i],td:recT[i]}))")
# m202: the swipe is the throw (help scaled by the QB), m203: endorsement offers one at a time
r("' offers at a time, up to '","' offers a season, one at a time; up to '")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m202.js')+M('m203.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# Goaty's is always among the season's offers even when the meter allows only a few
r("!pool.slice(0,6).some(b=>b[0]=='goat_ap')","!pool.slice(0,(typeof spN=='function'?spN():7)).some(b=>b[0]=='goat_ap')")
# m204: Tyler's 2026 college list (classes, ratings, four new prospects) for new worlds only
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m204.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# m205 quick fixes: Start opens the player menu in the locker room; the mouse no longer switches the controller off; slingshot keeps the pull-back
r("if(edge(9)&&inGame&&typeof pause==='function'&&!g.paused){pause();CTL.prev=down;return}",
  "if(edge(9)&&inGame&&typeof pause==='function'&&!g.paused){pause();CTL.prev=down;return}\n if(edge(9)&&inLR&&!root){const m_=[...lrw.querySelectorAll('button')].find(x=>/☰/.test(x.textContent));if(m_){m_.click();CTL.prev=down;return}}")
r("['pointerdown','mousemove','keydown','touchstart'].forEach(ev=>addEventListener(ev,e=>{if(ev==='mousemove'&&!(e.movementX||e.movementY))return;","['pointerdown','keydown','touchstart'].forEach(ev=>addEventListener(ev,e=>{if(ev==='mousemove'&&!(e.movementX||e.movementY))return;")
r("aim.px=px;aim.py=py;aim.t=slt(aim)}","aim.px=px;aim.py=py;aim.t=slt(aim);{const mm_=Math.hypot(px,py);if(!(aim.mm>=mm_-1)){aim.mm=Math.max(aim.mm||0,mm_);aim.mx=px;aim.my=py}if(mm_<aim.mm*.93){if(!aim.dropT)aim.dropT=performance.now()}else aim.dropT=0}}")
r("const a=aim;aim=null;if(!g||g.ph!='live')return;const P=g.pl,q=P.qb,c=P.car,run=","const a=aim;aim=null;if(!g||g.ph!='live')return;if(a.mm>14&&Math.hypot(a.px,a.py)<a.mm*.6){a.px=a.mx;a.py=a.my;try{a.t=slt(a)}catch(e){}}const P=g.pl,q=P.qb,c=P.car,run=")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m205.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# m206: one man, one record (retirement replacements get their own id/history; the calendar fix runs before the stat guard)
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m206.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# a retiring player's roster slot becomes a NEW man: no registry id or prospect link carried over (the seal was restoring the retiree's seasons onto him)
r("Object.assign(x,{n:NF[ri(0,NF.length-1)]+' '+NL[ri(0,NL.length-1)],ovr:o,age:ag,","delete x.pid;delete x.npx;delete x.fa26;delete x.add26;delete x.kf26;delete x.back;delete x.prev;Object.assign(x,{n:NF[ri(0,NF.length-1)]+' '+NL[ri(0,NL.length-1)],ovr:o,age:ag,")
# m207: Tyler's exact ratings (Cam spd 83, Manziel spd 90, Hilton III = Joe Milton), Shiesty +1
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m207.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# m208 patches: Charlotte Black Cats in the base league; shop in high school; jersey swap face to face; sub out with a big lead late; kneel phase; suffix names
r("Charlotte|Queens","Charlotte|Black Cats")
r("(S.stage=='col'||S.stage=='pro')?'<button class=g onclick=\"shopV()\">🛍️ Shop</button>':''","'<button class=g onclick=\"shopV()\">🛍️ Shop</button>'")
r("pm.rotation.y=Math.atan2(-ux,-uz)+Math.PI;","pm.rotation.y=Math.atan2(-ux,-uz);")
r("o.m.rotation.y=Math.atan2(ux,uz)+Math.PI;","o.m.rotation.y=Math.atan2(ux,uz);")
r("ok=(q4&&d>=25&&rem<=300)||(q4&&d>=17&&rem<=180)||(d>=34&&g.clk>=2580)||(d>=50&&g.clk>=1800)||(d<=-35&&g.clk>=1800);","ok=(d>=35&&g.clk>=2400)||(d>=31&&rem<=600)||(d>=28&&rem<=325)||(d>=20&&rem<=240)||(d>=17&&rem<=150)||(d<=-35&&g.clk>=1800);")   # Tyler 2026-12-05: up 35 from 5:00 left in the 3rd, up 31 with 10:00 left, 28 with 5:25, 20 with 4:00, 17 with 2:30 (any time after counts too)
r("nmLast=n=>{const p=String(n||'').split(' ').filter(Boolean);let l=p.pop()||'';if(/^(II|III|IV|Jr\\.?|Sr\\.?)$/i.test(l)&&p.length)l=p.pop();return l.toUpperCase().slice(0,12)};",
  "nmLast=n=>{const p=String(n||'').split(' ').filter(Boolean);let l=p.pop()||'';if(/^(II|III|IV|V|Jr\\.?|Sr\\.?)$/i.test(l)&&p.length)l=p.pop()+' '+l;return l.toUpperCase().slice(0,14)};")
r("let S,g,W,H,sc,cam=0","try{Object.defineProperty(Array.prototype,'lnPop',{value:function(){const l=this.pop();if(l!=null&&/^(II|III|IV|V|Jr\\.?|Sr\\.?)$/i.test(String(l))&&this.length)return this.pop()+' '+l;return l},enumerable:false,configurable:true})}catch(e){}\nlet S,g,W,H,sc,cam=0")
h=h.replace(".split(' ').pop()",".split(' ').lnPop()")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m208.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m209.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# Tyler 2026-12-04: "we need to go up to like 15 save slots" (was 8, Tyler 2026-11-15)
# Tyler 2026-11-15: "I'm thinking we should expand to 8 saves" — one setting for the number of save slots
r("let S,g,W,H,sc,cam=0","window.NSLOT=15;window.SLOTS=()=>Array.from({length:NSLOT},(_,i)=>i+1);let S,g,W,H,sc,cam=0")
r("function menuMain(){PL.cvm='menu';let s='';for(let i=1;i<=6;i++)","function menuMain(){PL.cvm='menu';let s='';for(let i=1;i<=NSLOT;i++)")
r("for(let i=1;i<=6;i++){const sn=await d.doc(CL.p+'slot'+i).get()","for(let i=1;i<=NSLOT;i++){const sn=await d.doc(CL.p+'slot'+i).get()")
r("function menuEdit(){for(let i=1;i<=5;i++)","function menuEdit(){for(let i=1;i<=NSLOT;i++)")
r("let ok=lsSet(k,js);if(!ok)for(const s of [1,2,3,4,5])","let ok=lsSet(k,js);if(!ok)for(const s of SLOTS())")
r("${[1,2,3,4,5].map(i=>`<button class=g onclick=\"impS(${i})\">","${SLOTS().map(i=>`<button class=g onclick=\"impS(${i})\">")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m210.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# Tyler 2026-11-16: a bigger sideline — the stands, wall and lights move back 11 yards; a wide team area; benches behind the team
r("[-1,1].forEach(s=>{bx(4.4,.08,120,0xb5793f,s*28.85,-.02,-50,P);","[-1,1].forEach(s=>{bx(15.4,.08,120,0xb5793f,s*34.6,-.02,-50,P);")
r("[-1,1].forEach(s=>{bx(1.2,1,24,0x2d3748,s*33.2,.5,-50,P);bx(1.4,.25,24,0x4a5568,s*33.4,1.1,-50,P)});","[-1,1].forEach(s=>{bx(1.2,1,30,0x2d3748,s*36.4,.5,-50,P);bx(1.4,.25,30,0x4a5568,s*36.6,1.1,-50,P)});")
r("bx(3,t,125,0x4a5568,s*(32+k*3),t/2-.6,-50,P);for(let z=-12;z<112;z+=2.2)if(Math.random()<.8)bx(1.2,1.4,1.2,cc[Math.random()*6|0],s*(32+k*3),t-.6+.7,-z,P)","bx(3,t,125,0x4a5568,s*(43+k*3),t/2-.6,-50,P);for(let z=-12;z<112;z+=2.2)if(Math.random()<.8)bx(1.2,1.4,1.2,cc[Math.random()*6|0],s*(43+k*3),t-.6+.7,-z,P)")
r("bx(.6,10,150,0x3a4a63,s*45,5,-50,P);for(let z=-10;z<110;z+=14)bx(.3,4,6,cc[Math.random()*6|0],s*44.6,7,-z,P);[12,-112].forEach(z=>{bx(1,24,1,0x556677,s*40,12,z,P);bx(7,3,1.2,0xfff6b0,s*40,25,z,P)})","bx(.6,10,150,0x3a4a63,s*56,5,-50,P);for(let z=-10;z<110;z+=14)bx(.3,4,6,cc[Math.random()*6|0],s*55.6,7,-z,P);[12,-112].forEach(z=>{bx(1,24,1,0x556677,s*51,12,z,P);bx(7,3,1.2,0xfff6b0,s*51,25,z,P)})")
r("if(m.geometry&&((x>=31.9&&y>=1.25)||x>=34.5||y>=8))m.castShadow=false","if(m.geometry&&((x>=42.9&&y>=1.25)||x>=45.5||y>=8))m.castShadow=false")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m211.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# m212: the slingshot release shows what happened, at your finger
r("if(a.mm>14&&Math.hypot(a.px,a.py)<a.mm*.6){a.px=a.mx;a.py=a.my;try{a.t=slt(a)}catch(e){}}const P=g.pl,q=P.qb,c=P.car,run=",
  "let full_=0;/* Tyler 2026-11-29: the slingshot throws exactly where you let go (the 'full pull-back' override from 11-16 is gone) */const ex_=e.clientX,ey_=e.clientY;const P=g.pl,q=P.qb,c=P.car,run=")
r("if(mg<12){g.flash='PULL BACK TO THROW';g.ft=.9;return}","if(mg<12){g.flash='PULL BACK TO THROW';g.ft=.9;if(!run)try{slRel(ex_,ey_,'Not thrown: pull back further',0)}catch(_){}return}")
r("if(a.t){let t0=a.t[0],t1=a.t[1];P.wr.forEach(w=>{const d=Math.hypot(w.x-t0,w.y-t1);if(d<bd){bd=d;b=w}});if(b){const T=Math.hypot(b.x-q.x,b.y-q.y)/(16+S.q.pow*.1),ex=b.x+b.vx*T,ey=b.y+b.vy*T;{const aF=accF(),rr_=4+aF*5,bl=.5+aF*.38;if(Math.hypot(ex-t0,ey-t1)<rr_){t0=t0*(1-bl)+ex*bl;t1=t1*(1-bl)+ey*bl}}doThrow(b,t0,t1)}}}});",
  "if(a.t){let t0=a.t[0],t1=a.t[1];P.wr.forEach(w=>{const d=Math.hypot(w.x-t0,w.y-t1);if(d<bd){bd=d;b=w}});if(b){const T=Math.hypot(b.x-q.x,b.y-q.y)/(16+S.q.pow*.1),ex=b.x+b.vx*T,ey=b.y+b.vy*T;{const aF=accF(),rr_=4+aF*5,bl=.5+aF*.38;if(Math.hypot(ex-t0,ey-t1)<rr_){t0=t0*(1-bl)+ex*bl;t1=t1*(1-bl)+ey*bl}}const air0_=!!P.air;doThrow(b,t0,t1);try{if(P.air&&!air0_)slRel(ex_,ey_,'🏈 '+slWho(b)+' · '+Math.max(0,Math.round(t1-g.los))+' yd'+(full_?' · full pull-back':''),1);else if(g.ft>0&&g.flash)slRel(ex_,ey_,g.flash,0)}catch(_){}}}}});")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m212.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# m213: Chicago Icemen, Dallas Cattle Boys (new worlds via the base list; old saves via tmRn2 on load)
r("Chicago|Gales","Chicago|Icemen")
r("Dallas|Wildcatters","Dallas|Cattle Boys")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m213.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# m214: your box scores add up to your real season (per-game record of your line, never dropped; old games filled from your totals)
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m214.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# m215: placement & accuracy passing on the controller (hold meter lob/touch/bullet, blue window, stick placement, LB high, LT low)
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m215.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# the touch throw hint is hidden while you use a controller
r("pl.passed&&!aim&&g.pl.call.t!='run'&&g.pl.t<3&&!swp&&CAMI!=1&&CAMI!=2){cx.globalAlpha=.9;","pl.passed&&!aim&&g.pl.call.t!='run'&&g.pl.t<3&&!swp&&CAMI!=1&&CAMI!=2&&!(typeof CTL!='undefined'&&CTL.mode==='pad')){cx.globalAlpha=.9;")
# Tyler 2026-11-16: routes with no end run all the way to the sideline / back of the end zone, then work back open; curls and
# comebacks sit in it ~2.4 s first; no more 0.6 s then wander (the stutter)
r("if(P.passed||(P.t-w.sct<.6&&!ob_)){if(ob_){const s=openSpot(w,P);tx=s[0];ty=s[1];sp=w.sp*.7}else{tx=nx;ty=ny}}else{",
  "if(window.ROLD?(P.passed||(P.t-w.sct<.6&&!ob_)):P.passed){if(ob_){const s=openSpot(w,P);tx=s[0];ty=s[1];sp=w.sp*.7}else{tx=nx;ty=ny}}else if(!window.ROLD&&!ob_){tx=nx;ty=ny}else if(!window.ROLD&&d[1]<-.3&&!(nx<2||nx>51.3||ny>106)&&P.t-w.sct<(window.RSIT||1.2)){tx=w.x;ty=w.y;sp=0}else{")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m216.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# m217: a real truck (knocked down with a fall and get-up, or shrugged off with a stagger)
r("d.x+=(c.vx||0)/vl*1.8;d.y+=(c.vy||0)/vl*1.8;d.stun=1.7;d.kd=1;d.kdr=Math.atan2(-(c.vx||0),c.vy||1);d.cd=2.2;g.sh=.35;g.flash='TRUCKED!';",
  "d.kbFrom=[d.x,d.y];d.kdS=performance.now();d.kdF=R()<.62;d.x+=(c.vx||0)/vl*(d.kdF?2.2:1.3);d.y+=(c.vy||0)/vl*(d.kdF?2.2:1.3);d.stun=d.kdF?1.9:.95;d.kdU=d.stun;d.kd=1;d.kdr=Math.atan2(-(c.vx||0),c.vy||1);d.cd=2.2;g.sh=d.kdF?.4:.22;g.flash=d.kdF?'TRUCKED!':'SHRUGGED OFF!';")
r("if(o.kd&&o.stun>0){m.rotation.y=o.kdr||0;m.rotation.x=1.45;m.position.y=.3;return}",
  "if(o.kd&&o.stun>0){if(o.kdS&&typeof trkPose=='function'){trkPose(o,m);return}m.rotation.y=o.kdr||0;m.rotation.x=1.45;m.position.y=.3;return}if(o.kdS&&!(o.stun>0))o.kdS=0;")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m217.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m218.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# m219: the lookalike made-up players get their own random names (Tyler's call)
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m219.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# m220: Player Lives Matter — takeover calendar for college prospects (stay in college until drafted), Nov-10 trades, Simmons 2037 restart
r("const npxAt=p=>{if(p.pro)return{lv:'pro'};","const npxAt=p=>{if(p.pro)return{lv:'pro'};if(typeof npxTk=='function'){const t_=npxTk(p);if(t_)return t_}")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m220.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m221.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# m222: name tags toggle (names+numbers / numbers / off), free look on the sideline, a living bench
r("[...P.ol,...P.wr,P.qb,...P.def].forEach(o=>{const p=pj(o.x,o.y,3.3),t=(CAMI==1||CAMI==2)?","(S.ntag==='off'?[]:[...P.ol,...P.wr,P.qb,...P.def]).forEach(o=>{const p=pj(o.x,o.y,3.3),t=S.ntag==='num'?String(o.num):(CAMI==1||CAMI==2)?")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m222.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m223.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m224.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# m225: punters — the team's punter kicks the punts (the kicker kicks field goals)
r("try{const L_=rost(g.sw?'h.'+g.oi:'h.0'),K=L_&&L_[22];","try{const L_=rost(g.sw?'h.'+g.oi:'h.0'),K=L_&&((!fg&&L_.find(x=>x&&x.pos==='P'))||L_[22]);")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m225.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# Tyler 2026-11-16: a teammate walking up to talk walked in place / stuttered (start/stop at the same distance every frame).
# Now: he walks until 2.4 away, then stays until you're clearly farther (3.4) — and only animates when he actually moves.
r("else if(rq&&d<10&&d>2.2&&!L.tg&&L.near!==o){const s=2.6*dt;o.x+=dx/d*s;o.z+=dz/d*s;wk=true;face=[dx,dz]}",
  "else if(rq&&d<10&&!L.tg&&(o.app?d>2.4:d>3.4)){o.app=1;const s=Math.min(d-2.35,2.6*dt);if(s>.001){o.x+=dx/d*s;o.z+=dz/d*s;wk=true}face=[dx,dz]}else if(rq&&d<10&&!L.tg){o.app=0;if(d<4)face=[dx,dz]}")
# Tyler 2026-11-16: "You can move the version to .0011 next artifact"
h=h.replace("V 0.0.1.0010","V 0.0.1.0011")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m226.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# m227: resume exactly where you left (your ball, your down, the same opponent drive)
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m227.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# Tyler 2026-11-16 (later): swipe "about 70 to 75% where I like it". Measured on his save: 137 of 168 incompletions were pass
# breakups (a defender within 1.7 yds). Tunable here (CTC); the values are set in m227 after measuring.
r("cont=sep<1.7;","cont=sep<(window.CTC?CTC.r:1.7);")
r("(cont?.66+w.hands/600","(cont?(window.CTC?CTC.b:.66)+w.hands/600")
# m228: rest the starters once the bye is locked up (Tyler 2026-11-16)
r("st0=pStarter()&&!injOut(),","st0=pStarter()&&!injOut()&&!window._restF,")
r("m=injOut()?'🚑 You sat out hurt. '+injLeft():'You sat behind '","m=window._restF?'🛌 Starters rested (the bye is locked up). The backups played.':injOut()?'🚑 You sat out hurt. '+injLeft():'You sat behind '")
r("${(e.t=='pro'||e.t=='pp')&&st?'<button class=g onclick=simUser()>Sim this game</button>':''}`}","${(e.t=='pro'||e.t=='pp')&&st?'<button class=g onclick=simUser()>Sim this game</button>':''}${st&&typeof restBtn=='function'?restBtn(e):''}`}")
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m228.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# m229: exact overalls (Tyler 2026-11-16)
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m229.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# m230: the beaten defender gets a tackle try right after a downfield catch
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m230.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# m231: lob / touch / bullet ratings (Tyler 2026-11-16)
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m231.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# m232: controller button prompts (field walk Y leave / X stats / A talk)
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m232.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# Tyler 2026-11-16: DBs leave receivers wide open deep -> an underneath man only hands his receiver off deep if a free deep defender
# is actually there (within 8 yds); otherwise he stays on him, over the top
r("(!d.dz&&d.mw.y>d.zy+9)","(!d.dz&&d.mw.y>d.zy+9&&P.db.concat(P.lb).some(o=>o!==d&&o.dz&&!o.mw&&Math.hypot(o.x-d.mw.x,o.y-d.mw.y)<8))")
# Tyler's pinned overall (Ricky 98 / Jarsh 97 with his exact ratings): qo follows the pin for your own player
r("qo=q=>{const v=[q.acc,q.pow,q.awr,q.mob,q.sec,q.trk==null?q.sec:q.trk];return Math.min(","qo=q=>{const v=[q.acc,q.pow,q.awr,q.mob,q.sec,q.trk==null?q.sec:q.trk];try{if(typeof qoW=='function'){const r_=qoW(q,v);if(r_!=null)return r_}}catch(e){}return Math.min(")
# m233: weighted QB overall
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m233.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# m234: Dawson Kingsley (TE, BUF, 83) in every save
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m234.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# m235: permanent retirement ledger + unique names for new players (PLM audit)
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m235.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# m236: real players carry only real seasons (no invented pre-2022 seasons)
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m236.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# m237: the playable Pro Bowl (Honolulu)
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m237.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# m238: a finished game is never lost (saved at the final whistle; recovered on the next open)
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m238.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# m239: upgrades never jump to the top (every +1, every panel)
r("addEventListener('resize',resize);addEventListener('orientationchange'",
  M('m239.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# Tyler 2026-11-17: "they'll run really fast once the passes happen, so they have a chance to break it up. That is not what I want ...
# If there is separation, the catch should be easier". Was: every defender within 16 yds of the landing spot sprinted to it ~0.05 s
# after the throw. Now: only the man covering that receiver (or one already within 5 yds) plays the ball, after a real reaction beat.
r("else if(a&&Math.hypot(a.lx-d.x,a.ly-d.y)<16&&P.t>a.t0+(100-d.cov)/650){tx=a.lx;ty=a.ly}","else if(a&&(d.w===a.tgt||d.pk===a.tgt||d.mw===a.tgt||Math.hypot(a.lx-d.x,a.ly-d.y)<5)&&Math.hypot(a.lx-d.x,a.ly-d.y)<16&&P.t>a.t0+.3+(100-d.cov)/250){tx=a.lx;ty=a.ly}")

# Tyler 2026-11-17: routes that match their names
r("flat:[[x-s*3,y+1],[x-s*9,y+4],[x-s*13,y+12]]","flat:[[x-s*3,y+1.5],[x-s*10,y+3.5],[x-s*17,y+4.5]]")
r("out:[[x,y+9],[x-s*9,y+9],[x-s*9,y+28]]","out:[[x,y+10],[x-s*3,y+10.5],[x-s*14,y+10.5]]")
r("whip:[[x,y+4],[x+s*7,y+4],[x+s*9,y+14]]","whip:[[x,y+4],[x+s*3.5,y+5],[x-s*6,y+5]]")
r("['Curl-Flat','pass','curl,curl,out,drag,flat']","['Curl-Flat','pass','curl,curl,flat,drag,flat']")
r("'Read Option':[[26.5,-5],[39,0],[46,10]]","'Read Option':[[26.5,-5],[14,0],[8,10]]")
r("'Triple Option':[[26.5,-5],[36,-2],[45,6],[48,16]]","'Triple Option':[[26.5,-5],[17,-2],[9,6],[6,16]]")
r("['Read Option','option','go,go,stay,stay,swing'],['Speed Option','option','go,go,stay,stay,swing'],['Triple Option','option','go,go,stay,stay,swing']","['Read Option','option','go,go,stay,stay,stay'],['Speed Option','option','go,go,stay,stay,stay'],['Triple Option','option','go,go,stay,stay,stay']")
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m240.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m241.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# Tyler 2026-11-17: the clock and play clock run in pro overtime (timed OT, m242)
r("P.t+=dt;if(!g.ot)g.clk=Math.min(g.clk+dt*g.rate,P.qe)","P.t+=dt;if(!g.ot||g.otT)g.clk=Math.min(g.clk+dt*g.rate,P.qe)")
r("function preTick(dt){if(g.ph!='pre'||!g.tk||g.ot)return;","function preTick(dt){if(g.ph!='pre'||!g.tk||(g.ot&&!g.otT))return;")
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m242.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m243.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# Tyler 2026-11-17: songs move fans by a real amount, up or down; records show ties
r("pay=Math.round(st*.004),f=Math.round(1+q*4);","pay=Math.round(st*.004),f=Math.round((q-.55)*9);")
r("streams · +$'+pay.toLocaleString()+' · fans +'+f);","streams · +$'+pay.toLocaleString()+' · fans '+sfD(f));")
for a in ['t','m']:
    h=h.replace('${'+a+'.w}-${'+a+'.l}','${'+a+'.w}-${'+a+'.l}${'+a+'.t?"-"+'+a+'.t:""}')
for a in ['S.cs','S.ss']:
    h=h.replace('${'+a+'.w}-${'+a+'.l}','${'+a+'.w}-${'+a+'.l}${'+a+'.t?"-"+'+a+'.t:""}')
h=h.replace("RECORD '+T.w+'-'+T.l","RECORD '+T.w+'-'+T.l+(T.t?'-'+T.t:'')")
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m244.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m245.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m246.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m247.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# Tyler 2026-11-17: out of bounds / incompletions / timeouts stop the clock in the two-minute drill (m248)
r("sec-=lead>20||(lt&&lead>0)?ri(28,42):(lt&&lead<0)?ri(5,14):Math.round(ri(6,40)*SDT);let gn=0,tx='';","let du_=lead>20||(lt&&lead>0)?ri(28,42):(lt&&lead<0)?ri(5,14):Math.round(ri(6,40)*SDT);const pre_=sec;sec-=du_;let gn=0,tx='';")
r("{const ky=tx=='Sack'?'sack'","let st_=null;try{st_=sdStop(du_,tx,gn,lead,pre_);if(st_&&st_.s&&st_.t<du_)sec+=du_-st_.t}catch(e){}\n{const ky=tx=='Sack'?'sack'")
r("fum:res=='Fumble',td:!res&&y+gn>=100,s:sec})}","fum:res=='Fumble',td:!res&&y+gn>=100,s:sec,oob:st_&&st_.oob?1:0,to:st_&&st_.to?st_.to:0})}")
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m248.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# Tyler 2026-11-17: in the Pro Bowl the QB on your side is drawn with YOUR look and number whoever he is (Lamarcus Action showed white in #25). Each QB is his own player.
r("const mine=q&&!g.sw&&!g.injW;o.m=mk3(j,1.1,o.sk,{nm:mine?j.nm:(o.nm||''),num:mine?S.num:(o.num==null?'':o.num)},mine&&S.ap,0,q?1:0)","const pbo_=q&&g.kind==='pbg'&&o.fn&&o.fn!==S.name,mine=q&&!g.sw&&!g.injW&&!pbo_;o.m=mk3(j,1.1,o.sk,{nm:mine?j.nm:(o.nm||''),num:mine?S.num:(o.num==null?'':o.num)},mine?S.ap:(o.fn&&typeof slLook=='function'?slLook({n:o.fn,pos:o.pos}):false),0,q?1:0)")

r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m249.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m250.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m251.js').replace('__BLOB__',open('/home/claude/p40b/camfix.json').read())+"addEventListener('resize',resize);addEventListener('orientationchange'")
h=h.replace("V 0.0.1.0011","V 0.0.2.0001")  # Tyler 2026-12-04: bug fixes = 0.0.2.0001

r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m253.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m254.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")

r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m255.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
h=h.replace('<meta charset="utf-8"><title>Football Man</title>','<meta charset="utf-8"><meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate"><meta http-equiv="Pragma" content="no-cache"><meta http-equiv="Expires" content="0"><title>Football Man</title>',1)
# Tyler 2026-11-30: m256 (pick by swipe direction) REMOVED — it threw to the farther man and overthrew the RB. Picking is the 91% build's again.
# r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m256.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# ---- difficulty (m257): the same formulas, scaled from one table; Pro = 1.0 everywhere ----
r("mv(d,tx,ty,d.sp*(d.cbB&&!P.run?d.cbB:1)*","mv(d,tx,ty,d.sp*(P.run?1:dfCov(d))*(d.cbB&&!P.run?d.cbB:1)*")
r("P.t>a.t0+.3+(100-d.cov)/250){tx=a.lx;ty=a.ly}","P.t>a.t0+(.3+(100-d.cov)/250)*DF().rx){tx=a.lx;ty=a.ly}")
r("if(D.e<rc*.95){const ip=cl((.02+(D.d.cov-60)/500+(1-D.e/rc)*.08+(cont?.06:0)+(D.e<dw?.05:0)-(Q.acc-60)/600+(wr?0:.03))*.35,.004,.3);if(R()<ip)return intStart(D.d,a)}",
  "if(D.e<rc*.95||(!wr&&DF().thr>=.6&&D.e<rc*1.7)){const F_=DF(),nD_=ds.filter(x=>x.e<rc).length;let ip=cl((.02+(D.d.cov-60)/500*F_.rw+(1-D.e/rc)*.08+(cont?.06:0)+(D.e<dw?.05:0)-(Q.acc-60)/600*F_.rw+(wr?0:.03))*.35*F_.int+(nD_>=2?F_.dbl*(1-D.e/rc):0),.004,F_.int>1?.6:.3);if(!wr&&F_.thr>0)ip=Math.max(ip,F_.thr*(1-.25*Math.min(1,D.e/(rc*1.7))));if(R()<ip)return intStart(D.d,a)}")
r("if(wr){const pc=cl((cont?(.4+w.hands/100*.55):(.86+w.hands/100*.12))*(cont?(window.CTC?CTC.b:.66)+w.hands/600-((D.d.cov||70)-65)/450-(sep<1.05?.08:0)-(D.e<dw?.07:0):1)*(1-dw/rc*.2),.1,.985);",
  "if(wr){const F_=DF();const pc=cl((cont?(.4+w.hands/100*.55):(.86+w.hands/100*.12+F_.drop+(F_.rw-1)*(w.hands-75)/400))*(cont?((window.CTC?CTC.b:.66)*F_.ctc)+w.hands/600*F_.rw-((D.d.cov||70)-65)/450*F_.rw-(sep<1.05?.08:0)-(D.e<dw?.07:0):1)*(1-dw/rc*.2),.1,.985);")
r("const f=cl((typeof fumHit=='function'?fumHit(isq?S.q.sec:c.hands)*Math.pow(d.str/70,1.2)*(sk?1.4:1):",
  "const f=isq&&!sk&&P.run&&!c.sl?dfQbFum(fumHit(S.q.sec)*Math.pow(d.str/70,1.2)):(isq&&sk?(DF().qbf.mult||1):1)*cl((typeof fumHit=='function'?fumHit(isq?S.q.sec:c.hands)*Math.pow(d.str/70,1.2)*(sk?1.4:1):")
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m257.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# ---- V 0.0.2.0000: crime, drugs, gambling, weapons, drug testing & prison (m258). Prison football league NOT in this update. ----
r("['🤝','Sponsors','spV()']];","['🤝','Sponsors','spV()'],...(typeof crApps=='function'?crApps():[])];")
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m258.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# ---- cannabis v2 (one inventory, grams/bulk, your own prices), gear shop, real delivery, house table, smoking + high, Crime menu, controller rows (m259) ----
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m259.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# ---- college QB takeover keeps the listed rating (m260; gate tc1) ----
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m260.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# ---- gun dealership, new weapons, GSPN death + arrest news (m261) ----
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m261.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# ---- start in college or the pros (m262) ----
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m262.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# ---- weapons v3 + suppressor (m263) ----
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m263.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# ---- swipe near the sideline / back of the end zone goes to the man, lands in the field (m264, gate swz1) ----
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m264.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# ---- swipe trail overlay (m265) ----
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m265.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# ---- ratings Nov 30 2026 + Eric Rodney storyline (m266) ----
h=h.replace('P[23].ovr=73;P[23].pw=99','P[23].ovr=74;P[23].pw=99')
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m266.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# ---- GSPN headlines = your news, World = league (m267); prison cell block walk (m268) ----
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m267.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m268.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# ---- prison v2 (m269) ----
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m269.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# ---- prison v2.1: prisoner brawls, enemy plots, roll call line-up (m270) ----
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m270.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# ---- save slot open guard (m271) ----
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m271.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# ---- prison v3: sentences, arrivals, clock, daily fight, talking, friends & foes (m272) ----
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m272.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# ---- overtime v3: one set of rules for pro / college / high school (m273) ----
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m273.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# ---- PLM: nobody is ever on two rosters (m274) ----
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m274.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# ---- contracts: QB max 65->90, RB 35->65 by calendar, length by age (m275) ----
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m275.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# ---- running back mode stage 1 (m276) + the few source edits it needs ----
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m276.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
r("const cu=P.car===q?((P.call.t=='run'&&!P.handed)?null:q):null;\nif(cu){const l=Math.hypot(inp.x,inp.y);","const cu=(window.rbOn&&rbOn())?rbCU(P):(P.car===q?((P.call.t=='run'&&!P.handed)?null:q):null);\nif(cu&&cu.me){if(rbMove(cu,dt))return}else if(cu){const l=Math.hypot(inp.x,inp.y);")
r("P.wr.forEach(w=>{if(w===P.car)return;let tx,ty,sp=w.sp;","P.wr.forEach(w=>{if(w===P.car||(w.me&&w.uc))return;let tx,ty,sp=w.sp;")
r("const c=P.car;if(c&&c!==q){let ax=0,ay=1.3;","const c=P.car;if(c&&c!==q&&!c.me){let ax=0,ay=1.3;")
r("const qq=P&&P.qb,qx=qq?qq.x-26.5:0;","const qq=P&&((window.rbOn&&rbOn())?P.rb:P.qb),qx=qq?qq.x-26.5:0;")
r("sline=s=>`${s.cmp}/${s.att}","sline=s=>(window.rbSline&&window.rbCareer&&rbCareer())?rbSline(s):`${s.cmp}/${s.att}")
# RB awards (inert unless running back career): pro ballots read your RB line; college Heisman race lists you as a back
r("const us=S.ssr&&S.ssrk==='pro'+S.py?S.ssr:Z(),uo=us.g?us.yds/25+us.td*4-us.int*2:0,me={n:S.name,a:abbr(S.name),tm:tAb(S.T[0]),pos:'QB',me:1,ln:`${us.yds} yds, ${us.td} TD, ${us.int} INT`+(us.ry?` · ${us.ry} rush yds${us.rtd?', '+us.rtd+' rush TD':''}`:'')};", "const us=S.ssr&&S.ssrk==='pro'+S.py?S.ssr:Z(),rbU=!!(window.rbCareer&&rbCareer()),uo=us.g?(rbU?((us.ry||0)+(us.recy||0))/12+((us.rtd||0)+(us.rectd||0))*6:us.yds/25+us.td*4-us.int*2):0,me={n:S.name,a:abbr(S.name),tm:tAb(S.T[0]),pos:rbU?'RB':'QB',me:1,ln:rbU?`${us.ry||0} rush yds, ${us.rtd||0} TD · ${us.recy||0} rec yds${us.rectd?', '+us.rectd+' TD':''} · ${(us.ry||0)+(us.recy||0)} total yds`:`${us.yds} yds, ${us.td} TD, ${us.int} INT`+(us.ry?` · ${us.ry} rush yds${us.rtd?', '+us.rtd+' rush TD':''}`:'')};")
r("if(us.g){C.MVP.push({...me,s:uo+S.T[0].w*5});C.OPOY.push({...me,s:uo});if(S.py==1)C.OROY.push({...me,s:uo})}if(ch===0&&us.g)SB.push({...me,s:uo+40});", "if(us.g){C.MVP.push({...me,s:rbU?((us.ry||0)+(us.recy||0))/14+((us.rtd||0)+(us.rectd||0))*5+S.T[0].w*3-12:uo+S.T[0].w*5});C.OPOY.push({...me,s:uo});if(S.py==1)C.OROY.push({...me,s:uo})}if(ch===0&&us.g)SB.push({...me,s:uo+(rbU?0:40)});")
r("if(ti==0){if(isStarter()&&S.ss&&S.ss.g){const s={...S.ss}", "if(ti==0&&window.rbCareer&&rbCareer()){if(isStarter()&&S.ss&&S.ss.g){const s={...S.ss,car:S.ss.rc||0};out.push({n:S.name,me:1,pos:'RB',ti,s,line:hwLine(s,'RB')+((s.recy||0)?` · ${s.recy} rec yds`:''),cls:hwClass(0,{me:1},0),v:(HWP(s,'RB')+(s.rectd||0)*5.5)*(P4?1:.86)+tm*.85})}}else if(ti==0){if(isStarter()&&S.ss&&S.ss.g){const s={...S.ss}")
r("[[rb,1,'RB'],[wr,2,'WR']].forEach(([p,sl,pos])=>{if(!p||!p.n)return;", "[[rb,1,'RB'],[wr,2,'WR']].forEach(([p,sl,pos])=>{if(!p||!p.n)return;if(ti==0&&sl==1&&window.rbCareer&&rbCareer()&&isStarter())return;")
r("function mkPsum(){const s=S.ss,T=S.T,sc=s.td*2.2+s.yds/60-s.int*3+T[0].w*4+s.rtd*2,aw=[];","function mkPsum(){const s=S.ss,T=S.T,sc=(window.rbCareer&&rbCareer())?((s.ry||0)+(s.recy||0))/22+((s.rtd||0)+(s.rectd||0))*3+T[0].w*4:s.td*2.2+s.yds/60-s.int*3+T[0].w*4+s.rtd*2,aw=[];")
r("gsc=(st,w)=>{const at=","gsc=(st,w)=>{if(window.rbGsc&&window.rbCareer&&rbCareer())return rbGsc(st,w);const at=")
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m277.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
r("if(a=='h.0')L[0]={n:S.name,pos:'QB',num:+S.num,ovr:qo(S.q),qp:1};","if(a=='h.0')L[0]={n:S.name,pos:(S.q&&S.q.rb)?'RB':'QB',num:+S.num,ovr:qo(S.q),qp:1};")
r("mine=q&&!g.sw&&!g.injW&&!pbo_;","mine=(window.rbOn&&rbOn())?!!o.me:(q&&!g.sw&&!g.injW&&!pbo_);")
# ---- 0.0.2.0001 fixes: watched drive stops at 0:00, prison talk button steady (m278) ----
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m278.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
r("(g.sw?[]:P.wr).forEach(w=>{if(w===P.car)return;const sp=Math.min","(g.sw||(window.rbOn&&rbOn())?[]:P.wr).forEach(w=>{if(w===P.car)return;const sp=Math.min")
r("if(!g.sw)ring(pj(P.qb.x,P.qb.y),'#ff6a1f');","if(!g.sw){const me_=(window.rbOn&&rbOn())?P.rb:P.qb;ring(pj(me_.x,me_.y),'#ff6a1f')}")
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m279.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m280.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m281.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m282.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
if not __import__('os').environ.get('CITYSKIP'): r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m283.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
if not __import__('os').environ.get('CITYSKIP'): r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m284.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
if not __import__('os').environ.get('HVSKIP'): r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m285.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
if not __import__('os').environ.get('HVSKIP'): r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m286.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
if not __import__('os').environ.get('HVSKIP'): r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m287.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
if not __import__('os').environ.get('HVSKIP'): r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m288.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
if not __import__('os').environ.get('HVSKIP'): r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m289.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
if not __import__('os').environ.get('HVSKIP'): r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m308.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
if not __import__('os').environ.get('HVSKIP'): r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m309.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
if not __import__('os').environ.get('HVSKIP'): r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m310.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
if not __import__('os').environ.get('HVSKIP'): r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m311.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
if not __import__('os').environ.get('HVSKIP'): r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m312.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
if not __import__('os').environ.get('HVSKIP'): r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m315.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
if not __import__('os').environ.get('HVSKIP'): r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m320.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
if not __import__('os').environ.get('HVSKIP'): r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m321.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
if not __import__('os').environ.get('HVSKIP'): r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m322.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
if not __import__('os').environ.get('HVSKIP'): r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m323.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m313.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")   # Camo Phillips easter egg
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m314.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")   # RB careers: no teammate carry promises
if not __import__('os').environ.get('CITYSKIP'): r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m316.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")   # the city street (scene)
if not __import__('os').environ.get('CITYSKIP'): r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m317.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")   # city stores + systems
if not __import__('os').environ.get('CITYSKIP'): r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m318.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")   # city traffic, people, driving, club, HUD, home exits
if not __import__('os').environ.get('CITYSKIP'): r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m319.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")   # city traffic, people, driving, club, HUD, home exits
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m290.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m291.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m292.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m293.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m294.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m295.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m296.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m297.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m298.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m299.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m300.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m303.js')+M('m304.js')+M('m301lib.js')+M('m301.js')+M('m302.js')+M('m305.js')+M('m306.js')+M('m307.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
# RB mode (Tyler 2026-12-05 "a little target circle"): while a pass is in the air, the camera slides toward where it comes down, so the circle stays on screen
r("fxs+=((P?(P.car||P.qb).x-26.5:0)-fxs)*.08;","fxs+=((P?((window.rbOn&&rbOn()&&P.air&&P.air.lx!=null)?P.air.lx:(P.car||P.qb).x)-26.5:0)-fxs)*.08;")
r("if((CAMI==1||CAMI==2)&&!slBoxHit(x,y)){if(!lk)lk=","if((CAMI==1||CAMI==2)&&!(window.rbOn&&rbOn()&&CAMI==1)&&!slBoxHit(x,y)){if(!lk)lk=")
# RB sweep: a backup running back can't be "benched" (m292 rbBenchOk)
assert h.count("if(!S.bench&&!S.instS&&S.gs.length>=3")==2
h=h.replace("if(!S.bench&&!S.instS&&S.gs.length>=3","if(!S.bench&&!S.instS&&(!window.rbBenchOk||rbBenchOk())&&S.gs.length>=3")
# RB sweep: the QB's throw hints never show to a running back (you can't throw)
r("if(g.ph=='live'&&g.pl&&g.pl.car===g.pl.qb&&!g.pl.passed&&!aim&&g.pl.call.t!='run'&&g.pl.t<3&&!swp","if(!(window.rbOn&&rbOn())&&g.ph=='live'&&g.pl&&g.pl.car===g.pl.qb&&!g.pl.passed&&!aim&&g.pl.call.t!='run'&&g.pl.t<3&&!swp")
r("if((CAMI==1||CAMI==2)&&g.ph=='live'&&!aim&&!swp){","if(!(window.rbOn&&rbOn())&&(CAMI==1||CAMI==2)&&g.ph=='live'&&!aim&&!swp){")
# RB mode labels: your header / save list / HS summary say RB for a running back (Q.rb set only in running back careers)
r("#${S.num} · QB ${qo(Q)}","#${S.num} · ${(Q&&Q.rb)?'RB':'QB'} ${qo(Q)}",3)
r("· QB ${qo(d.q)}</button>","· ${(d.q&&d.q.rb)?'RB':'QB'} ${qo(d.q)}</button>")
r("· QB ${qo(S.q)}<br>${sline(S.cs)}","· ${(S.q&&S.q.rb)?'RB':'QB'} ${qo(S.q)}<br>${sline(S.cs)}")
# Tyler 2026-12-04: "Whenever you get rb career mode done, lmk, that will be 0.0.3.000" -> V 0.0.3.0000 (running back career)
h=h.replace("0.0.2.0001","0.0.3.0000")
# Tyler 2026-12-04: 15 save slots + Create your player (position buttons, white menu arrows) -> V 0.0.3.0001
h=h.replace("0.0.3.0000","0.0.3.0001")
# Tyler 2026-12-05: existing-player buttons + running back bug sweep -> V 0.0.3.0002 (houses move to the next number)
h=h.replace("0.0.3.0001","0.0.3.0002")
# RB sweep 2026-12-05: pro "All players" page said "State stats"
r("<h2>${S.stage=='col'?'College':'State'} stats</h2>","<h2>${S.stage=='pro'?'League':S.stage=='col'?'College':(S.hst||'State')} stats</h2>")
# tap test 2026-12-05: in college/pro the "High school" tab of Leagues & teams could never open (lg sends h to the current league): hide it there
r("${[['h','High school'],['c','College'],['p','Pro']].map(([x,n])=>`<button class=\"${x==k?'':'g'}\" onclick=\"lg('${x}')\">${n}</button>`).join('')}","${[['h','High school'],['c','College'],['p','Pro']].filter(([x])=>!(x=='h'&&(S.stage=='col'||S.stage=='pro'||S.stage=='draft'))).map(([x,n])=>`<button class=\"${x==k?'':'g'}\" onclick=\"lg('${x}')\">${n}</button>`).join('')}")
# Tyler 2026-12-05: loading circle, tap test in the gate, real fan numbers + songs win/lose fans, backups at every position -> V 0.0.3.0003
h=h.replace("0.0.3.0002","0.0.3.0003")
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m324.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")   # college-start money by stars
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m325.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")   # walk-in stores, cashiers, kennels, showroom
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m326.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")   # taps that land + loading sign
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m327.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")   # takeover: seasons before the takeover keep their real champions
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m328.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")   # seal: a player back from retirement is one man (skip his retired-list copy)
r("if(sl==null)return;L[sl]=npxEntry(p,ov,cls)}","if(sl==null)return;npxBump(L,sl,t);L[sl]=npxEntry(p,ov,cls)}")   # PLM Dec 19: the player a named prospect replaces is kept (m330)
# 2026-12-19: S.cdone ("college finished") is never cleared on going pro, so every player who played all four college years lost the
# locker room + walk-around-home buttons for his whole pro career, and a wedding booked for "after the season" happened at once. Only count it in college.
r("((S.stage||'hs')=='hs'&&S.yr>4)||S.cdone?'':'<button onclick=lroom()>", "((S.stage||'hs')=='hs'&&S.yr>4)||(S.cdone&&S.stage=='col')?'':'<button onclick=lroom()>")
r("return S.stage!=ws.stage||yrN()!=ws.yr||!!(S.csum||S.psum||S.cdone)}", "return S.stage!=ws.stage||yrN()!=ws.yr||!!(S.csum||S.psum||(S.cdone&&S.stage=='col'))}")
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m333.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m334.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m332.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m331.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m330.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
r("ovr:cl(x.ovr-ri(6,12),40,90),npx:undefined,qn:1}","ovr:cl(x.ovr-ri(6,12),40,90),npx:undefined,qn:1,pid:undefined,cm:undefined,h:[],cs:{},tm:[],aw:{}}")   # PLM Dec 19: the made-up player who takes a named prospect's roster spot gets his own id, never the prospect's
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m329.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")   # PLM: a new career is marked past the one-time name pass when saved, so its first reload renames nobody
r("if(nr!==L.near){L.near=nr;const a=$('#lra');if(a)a.innerHTML=nr?`<button onclick=\"lrAct(LR.near)\">${lrLabel(nr)}</button>`:''}","if(nr!==L.near&&!(window.lraKeep&&lraKeep(L,p,nr))){L.near=nr;if(window.lraSet)lraSet(nr);else{const a=$('#lra');if(a)a.innerHTML=nr?`<button onclick=\"lrAct(LR.near)\">${lrLabel(nr)}</button>`:''}}")   # prompt button stays put (street taps)
# Tyler 2026-12-13: "Fix all the Z fighting". A full beard was exactly as wide as the head, so its sides flickered against the cheeks.
r("if(A.fh==3)bx(.62,.3,.12,hc,0,2.13,-.26,G)","if(A.fh==3)bx(.64,.3,.12,hc,0,2.13,-.26,G)")
# Tyler 2026-12-13: "this update can be 0.0.4.0000 since its a big update" (city street)
# Tyler 2026-12-28: "Next update is V 0.0.5.0000", 2027-01-02 "The next version is 0.0.6.0000", then "The next updates can be .0001 and so forth"
h=h.replace("0.0.3.0003","0.0.6.0000")
# City pet store (Tyler 2026-12-12): a dog you bought (d.own) lives at YOUR place, not only at your parents'
_n=h.count("if(!atParents&&!S.dogMine)return;")+h.count("if(!o.atParents&&!S.dogMine)return;");assert _n>=1,_n
h=h.replace("if(!atParents&&!S.dogMine)return;","if(!atParents&&!S.dogMine&&!d.own)return;").replace("if(!o.atParents&&!S.dogMine)return;","if(!o.atParents&&!S.dogMine&&!d.own)return;")
# City smoke shop (Tyler 2026-12-12): Delta 8 bought in a state where weed isn't legal is legal to carry, so it never counts toward a possession stop
r("const g_=typeof crGrams=='function'?crGrams():0;","const g_=(typeof crGrams=='function'?crGrams():0)-(window.cyD8?cyD8():0);")

# uNm name guard (2026-12-21) moved to patch3.py: nmOK now covers every name generator, not just uNm (2026-12-26)

# 📱 two-phone play check (2026-12-26): the running back never sees the QB's throwing line, and in multiplayer his phone doesn't say "tap to hut" (only the QB can snap)
r("if(aim&&Math.hypot(aim.px,aim.py)>=14){","if(aim&&!g.mpF&&!(window.rbOn&&rbOn())&&Math.hypot(aim.px,aim.py)>=14){")
r("cx.fillText('TAP TO HUT',W/2+3,H*.86+3);","cx.fillText(g.mpF?'GET SET':'TAP TO HUT',W/2+3,H*.86+3);")
r("cx.fillText('TAP TO HUT',W/2,H*.86);","cx.fillText(g.mpF?'GET SET':'TAP TO HUT',W/2,H*.86);")
# draft night: the GM's phone popup tapped after the draft screen closed (2026-12-26)
r("function dnPhoneOk(){ovHide();","function dnPhoneOk(){ovHide();if(!DN)return;")
# brand owners + My contracts (2026-12-27)
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m335.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
r("<button class=g onclick=spV()>🤝 Sponsors${S.spe&&", "<button class=g onclick=myCtV()>📄 My contracts</button><button class=g onclick=spV()>🤝 Sponsors${S.spe&&")
# the hint never sits on top of the action button (2026-12-27)
r("#lrh{position:absolute;left:0;right:0;","#lra:not(:empty)~#lrh{display:none}#lrh{position:absolute;left:0;right:0;")
# 2026-12-28: the ball you pull back (and the target ring) were drawn at the scale of the camera's distance to the QB: 10 px behind the QB, 130 px in first person
r("cx.ellipse(bp[0],bp[1],sc*.9,sc*.55,.5,0,7)","{const bs_=Math.min(sc*.9,Math.min(W,H)*.034);cx.ellipse(bp[0],bp[1],bs_,bs_*.61,.5,0,7)}")
r("cx.ellipse(tp[0],tp[1],sc*1.5,sc*.65,0,0,7);cx.stroke();cx.beginPath();cx.ellipse(tp[0],tp[1],sc*.6,sc*.26,0,0,7)","const ts_=Math.min(sc,Math.min(W,H)*.035);cx.ellipse(tp[0],tp[1],ts_*1.5,ts_*.65,0,0,7);cx.stroke();cx.beginPath();cx.ellipse(tp[0],tp[1],ts_*.6,ts_*.26,0,0,7)")
r("aim:{R:[.155,-.11,-.42,.9,.15,3],L:[-.12,-.24,-.86,.35,-.2,-1.1],B:[.15,-.05,-.5,-1,.15,0]}","aim:{R:[.2,-.23,-.8,.9,.15,3],L:[-.14,-.3,-.95,.35,-.2,-1.1],B:[.195,-.17,-.88,-1,.15,0]}")   # first person: the cocked ball sat 0.5 from your eye and filled a quarter of the screen
r("fpSet(FPA.ball,B,k,mir);FPA.ball.position.y+=bb}\nif(FPB&&FPB.visible)","fpSet(FPA.ball,B,k,mir);FPA.ball.position.y+=bb;FPA.ball.scale.setScalar(Math.min(1,Math.max(.4,-FPA.ball.position.z/.64)))}\nif(FPB&&FPB.visible)")
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m336.js')+M('m337.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
r("(P.car||P.qb).x)-26.5:0)-fxs","(P.kret||P.car||P.qb).x)-26.5:0)-fxs")   # punts: follow the returner sideways (2026-12-29)
r("  if(r.at==='lost'||r.at==='away'||(typeof pcAway=='function'&&pcAway(s,n)))return;\n","  if(r.at==='lost'||r.at==='away'||(typeof pcAway=='function'&&pcAway(s,n)))return;\n  try{if(DUPM[n]&&!r.h)return}catch(e){}\n")   # an old second name (DUPM) is not a man who retired (2026-12-31)
r("fx=fxs*(.45+(1-CZ));","fx=fxs*Math.min(1.1,(window._krF=(window._krF||.45)+(((g.kk&&g.pl&&g.pl.kret)?.9:.45)-(window._krF||.45))*.07)+(1-CZ));")   # punt return on a phone: stay with a man near the sideline (2026-12-31)
# ---- 2026-12-30 the team editor's City box shared an id with the jersey drawing ----
r("S.T=all;S.ro={};all.forEach","S.T=all;S.ro={};for(const k in oldRo)if(k==='fa'||k.startsWith('p.'))S.ro[k]=oldRo[k];all.forEach")  # 2026-12-30 PLM: the free agents and the pro teams come along to the college world (the real free agents were marked retired; made-up pros became other people)
r("<clipPath id=tc>","<clipPath id=tshc>")
r('clip-path="url(#tc)"','clip-path="url(#tshc)"')
# ---- 2026-12-29 two-point tries: an untimed down, never cut off by the clock, kept in a mid-game save (m349, test two1) ----
r("if((g.clk>=1800&&!g.half)||g.clk>=3600){g.tk=0;ovHide();if(chk(2))return}","if(!g.two&&((g.clk>=1800&&!g.half)||g.clk>=3600)){g.tk=0;ovHide();if(chk(2))return}")
r("function two(){g.two=true;","function two(){g.two=true;g.cr=false;")
r("S.gsave={oi:g.oi,kind:g.kind,","S.gsave={two:g.two&&!g.ot?1:0,oi:g.oi,kind:g.kind,")
r("function resumeG(){const s=S.gsave;if(!s)return;startGame(s.oi,s.kind);Object.assign(g,{","function resumeG(){const s=S.gsave;if(!s)return;startGame(s.oi,s.kind);Object.assign(g,{two:!!s.two,")
# ---- 2026-12-28 real players look like themselves (m338) ----
r("addEventListener('resize',resize);addEventListener('orientationchange'", M('m338.js')+M('m339.js')+M('m340.js')+M('m341.js')+M('m342.js')+M('m343.js')+M('m344.js')+M('m345.js')+M('m346.js')+M('m347.js')+M('m348.js')+M('m349.js')+M('m350.js')+M('m351.js')+M('m352.js')+M('m353.js')+M('m354.js')+M('m355.js')+M('m356.js')+M('m357.js')+M('m358.js')+M('m359.js')+M('m360.js')+M('m361.js')+M('m362.js')+M('m363.js')+M('m365.js')+M('m367.js')+M('m368.js')+M('m369.js')+M('m370.js')+M('m366.js')+"addEventListener('resize',resize);addEventListener('orientationchange'")
r("if(H==5){bx(.7,.2,.7,hc,0,2.72,0,G);bx(.7,.16,.16,hc,0,2.6,-.3,G)}}","if(H==5){bx(.7,.2,.7,hc,0,2.72,0,G);bx(.7,.16,.16,hc,0,2.6,-.3,G)}if(H>=6)brdHair(G,A,0)}")
r("bx(.06,.3,.06,0x888888,0,2.33,-.42,G)}\nif(lb&&lb.num!==''","bx(.06,.3,.06,0x888888,0,2.33,-.42,G);if(A.hr>=6)brdHair(G,A,1)}if(ap)lookX(G,A,nh);\nif(lb&&lb.num!==''")
r("{sk:(i*5)%6,hr:i%5,hcl:'#1b1b1b',fh:i%3,ht:1,bd:2},1);m.position.set(C.x-6.5","{...slLook({n:x.n,pos:x.pos}),ht:1,bd:2},1);m.position.set(C.x-6.5")
r("{sk:(i*7)%6,hr:(i+2)%6,hcl:'#1b1b1b',fh:i%4,ht:1,bd:i%3==0?2:1}","slLook({n:r.n,pos:r.pos})")
r("{sk:Math.abs(hsh(p.n))%6,hr:1+Math.abs(hsh(p.n))%3,hcl:'#1b1b1b',fh:Math.abs(hsh(p.n+'f'))%3,ht:1,bd:1}","slLook({n:p.n,pos:p.pos})")
r("S.age=me.age||25;S.num=me.num||S.num;","S.age=me.age||25;S.num=me.num??S.num;")
r("L[0].num=me.num||L[0].num;L[0].pos='RB'","L[0].num=me.num??L[0].num;L[0].pos='RB'")
r("fitOvr(me.ovr||70);const yrs=","rbTkLook(me);S.tkLk=1;rbTkRate(me);const yrs=")
r("S.name=me.n;jyName();S.num=me.num||S.num;S.age=17+cls;","S.name=me.n;jyName();S.num=me.num??S.num;rbTkLook(me);S.age=17+cls;")
r("pos:'RB',num:me.num||L[0].num,ovr:qo(S.q)}","pos:'RB',num:me.num??L[0].num,ovr:qo(S.q)}")
r("num:S.vetP.num||r0[0].num","num:S.vetP.num??r0[0].num")
r("let num=w.num||(w.pos=='QB'?10:40)","let num=w.num??(w.pos=='QB'?10:40)")
r("num:x.num||ri(1,19),ovr:qo(S.q)","num:x.num??ri(1,19),ovr:qo(S.q)")
r("tex(String(S.num||1),80","tex(String(S.num??1),80")
r("<div class=b>#${S.num||''} ","<div class=b>#${S.num??''} ")
r("replace(/[^a-z0-9]/g,'')+(S.num||'')","replace(/[^a-z0-9]/g,'')+(S.num??'')")
h=h.replace("fillText(String(S.num||'')","fillText(String(S.num??'')")
h=h.replace("'Long hair','Swept']","'Long hair','Swept','Long braids','Long braids + headband']")
r("const H=A.hr==null?4:A.hr;if(H==4){bx(.58","const H=A.hr==null||A.hr>5?4:A.hr;if(H==4){bx(.58")

r("S.age=17+cls;S.cy=cls;fitOvr(me.ovr||60);","S.age=17+cls;S.cy=cls;rbTkRate({...me,ovr:me.ovr||60});")
r("['None','Stubble','Mustache','Beard']","['None','Stubble','Mustache','Beard','Goatee','Mustache + goatee']")
r("PE_HRN=['Bald','Short','Curly','Spiky','Long / locs','Braids'],PE_FHN=['None','Mustache','Goatee','Full beard']","PE_HRN=['Bald','Short','Curly','Mohawk','Long / locs','Swept','Long braids','Long braids + headband'],PE_FHN=['None','Stubble','Mustache','Full beard','Goatee','Mustache + goatee']")
r("FY_FH=['None','Full beard','Mustache','Big beard']","FY_FH=['None','Full beard','Mustache','Big beard','Goatee','Mustache + goatee']")
r("beard=c.bd?`","beard=c.bd==4?`<path d=\"M22 60Q24 95 50 95Q76 95 78 60Q73 83 50 85Q27 83 22 60Z\" fill=\"${hc}\" opacity=.3 />`:c.bd==5?`<path d=\"M40 72Q50 67 60 72Q50 75 40 72Z\" fill=\"${hc}\"/>`:c.bd>=2?`${c.bd==3?`<path d=\"M41 72Q50 68 59 72Q50 74.5 41 72Z\" fill=\"${hc}\"/>`:''}<path d=\"M42 88Q50 85 58 88L55 93Q50 95 45 93Z\" fill=\"${hc}\"/>`:c.bd?`")

r("L.bd=(F.dad.fh||0)>=2?1:0","L.bd=F.dad.fh==4?2:F.dad.fh==5?3:(F.dad.fh||0)>=2?1:0")
r("if(A.fh)bx(.5,.2,.04,hc,0,2.18,-.32,G);","if(A.fh==4||A.fh==5){bx(.24,.1,.04,hc,0,2.09,-.32,G);if(A.fh==5)bx(.32,.06,.04,hc,0,2.27,-.32,G)}else if(A.fh)bx(.5,.2,.04,hc,0,2.18,-.32,G);")
r('${f.bd?`<path d="M16 35','${f.bd==4?`<path d="M16 35 Q17 47 32 47 Q47 47 48 35 L48 40 Q46 51 32 51 Q18 51 16 40Z" fill="${h}" opacity=".3"/>`:f.bd==5?`<path d="M25 36Q32 33 39 36Q32 38 25 36Z" fill="${h}"/>`:f.bd>1?`${f.bd==3?`<path d="M25 36Q32 33 39 36Q32 38 25 36Z" fill="${h}"/>`:""}<path d="M27 46Q32 44 37 46L35 50Q32 51 29 50Z" fill="${h}"/>`:f.bd?`<path d="M16 35')

r("ht=[.92,1,1.08][A.ht==null?1:A.ht],bd=[.9,1,1.15][A.bd==null?1:A.bd];G.scale","ht=A.hts||[.92,1,1.08][A.ht==null?1:A.ht],bd=A.bds||[.9,1,1.15][A.bd==null?1:A.bd];G.scale")
_a="...plAp(o.n,{sk:(o.ri*7)%6,hr:o.ri%6,hcl:'#1b1b1b',fh:o.ri%4}),ht:1,"
assert h.count(_a)==2;h=h.replace(_a,_a.replace("ht:1,","...bodySc(o.n),ht:1,"))
r("G.scale.set(s*[.9,1,1.15][A.bd],s*[.92,1,1.1][A.ht],s*[.9,1,1.15][A.bd]);G.ar=!!ar","G.scale.set(s*(A.bds||[.9,1,1.15][A.bd]),s*(A.hts||[.92,1,1.1][A.ht]),s*(A.bds||[.9,1,1.15][A.bd]));G.ar=!!ar")

# a badly timed controller throw wobbles, and the receiver only turns back for an underthrown ball once he sees it (m215)
r("P.bm.rotation.set(0,Math.atan2(-(a.lx-a.x0),a.ly-a.y0),performance.now()/50)}","P.bm.rotation.set(0,Math.atan2(-(a.lx-a.x0),a.ly-a.y0),performance.now()/50);if(window.ballFx)ballFx(P.bm,a)}")
r("let tx,ty,sp=w.sp;if(a&&a.tgt===w){","let tx,ty,sp=w.sp;if(a&&a.tgt===w&&!(a.pmiss>.3&&a.t<a.T*(.3+.3*a.pmiss))){")
# 2027-01-01 m361: exact skin tones (skOf = the tone a look really draws with)
r("if(ap)sk=SK[ap.sk];","if(ap)sk=skOf(ap);")
r("sk=typeof A.sk=='string'?A.sk:SK[A.sk==null?1:A.sk%SK.length]","sk=typeof A.sk=='string'?A.sk:skOf(A)")
r("else if(M=='lock'){cm.fov=por?62:46;cm.position.set(0,por?4.6:3.6,por?15:11.5);cm.lookAt(0,por?2.1:2.6,0);","else if(M=='lock'){if(window.lockCam)lockCam(t,por);")
# 2027-01-01: lineman names piled on top of each other; where two would touch, the lineman shows his number
r("(S.ntag==='off'?[]:[...P.ol,...P.wr,P.qb,...P.def]).forEach(o=>{","const tgB=[],tgW=s=>{const k=fs_+s;return TGW[k]||(TGW[k]=cx.measureText(s).width)};(S.ntag==='off'?[]:[P.qb,...P.wr,...P.def.filter(o=>!P.dl.includes(o)),...P.ol,...P.dl]).forEach(o=>{")
r("o.nm.slice(0,13)+' ':'')+o.num));cx.strokeText(t,p[0],p[1]);","o.nm.slice(0,13)+' ':'')+o.num));{const hit=w=>tgB.some(b=>Math.abs(b[1]-p[1])<fs_&&Math.abs(b[0]-p[0])<(b[2]+w)/2+2);let w=t?tgW(t):0;if(w&&t!==String(o.num)&&(P.ol.includes(o)||P.dl.includes(o))&&(hit(w)||(P.ol.includes(o)?P.ol:P.dl).some(q=>{if(q===o)return false;const z=pj(q.x,q.y,3.3);return Math.abs(z[1]-p[1])<fs_&&Math.abs(z[0]-p[0])<w+2}))){t=String(o.num);w=tgW(t)}if(w)tgB.push([p[0],p[1],w])}cx.strokeText(t,p[0],p[1]);")
r("const p=pj(o.x,o.y,3.3),t=S.ntag==='num'","let p=pj(o.x,o.y,3.3),t=S.ntag==='num'")
r("function mkLite(j,ap,s,P)","const TGW={};function mkLite(j,ap,s,P)")
r("if(ap)lookX(G,A,nh);","if(ap)lookX(G,A,nh);if(window.mk27)mk27(G,ap,j,sk,nh,ar,tc,pc,hel,!nh||!!(lb&&lb.num!==''&&lb.num!=null));")
r("function mkLite(","function skOf(a){const x=a&&window.skOfX?skOfX(a):null;return x!=null?x:SK[a&&a.sk!=null?a.sk%SK.length:1]}\nfunction mkLite(")

# ---- 2027-01-02 block players '27 (m365): the three person builders hand over to the new models ----
r("function mk3(j,s,sk,lb,ap,nh,ar){","function mk3(j,s,sk,lb,ap,nh,ar){if(window.mk3N){const r=mk3N(j,s,sk,lb,ap,nh,ar);if(r)return r}")
r("function mkLite(j,ap,s,P){","function mkLite(j,ap,s,P){if(window.mkLiteN){const r=mkLiteN(j,ap,s,P);if(r)return r}")
r("function femM(j,s,ap,opt){","function femM(j,s,ap,opt){if(window.femN){const r=femN(j,s,ap,opt);if(r)return r}")
r("AP=()=>S?S.ap","AP=()=>S?(window.apN&&apN(S),S.ap)")
# the 8 new hairstyles in the look menu and the player editor (Tyler: "You could add more hairstyles to this update too")
NH="'Long braids + headband','Waves','Curly fade','Short curls','Cornrows','High top fade','Man bun','Mullet','Twists','Buzz cut','Crew cut','Ivy League','Caesar cut','French crop','Taper fade','Low fade','High fade','Bald fade','Flat top','Side part','Middle part','Comb over','Slick back','Pompadour','Quiff','Undercut','Faux hawk','Frohawk','Mini afro','Big afro','Short dreads','High top dreads','Dreads tied up','Long twists','Box braids','Ponytail','Top knot','Hockey flow','Surfer hair','Bowl cut','Spiky hair','Curly mullet','Balding'"
r("${ops(['Slim','Average','Heavy'],a.bd)}</select></label>`}","${ops(['Slim','Average','Heavy'],a.bd)}</select></label>`+(window.cfH?cfH(a):'')}")
r("</select></label><div class=row><span>Hair color</span>","</select></label>${window.hairB?hairB('ah'):''}<div class=row><span>Hair color</span>")
r("<label>Hair ${sel(\"pe_hr\",PE_HRN,lk.hr??1)}</label>","<label>Hair ${sel(\"pe_hr\",PE_HRN,lk.hr??1)}</label>${window.hairB?hairB('pe_hr'):''}")
r("<select id=ah onchange=jr()>${ops(['Bald','Buzz cut',","<select id=ah onchange=jr()>${ops(['Bald','Short hair',")
r("'Long hair','Swept','Long braids','Long braids + headband']","'Long hair','Swept','Long braids',"+NH+"]")
r("'Long / locs','Swept','Long braids','Long braids + headband']","'Long / locs','Swept','Long braids',"+NH+"]")
