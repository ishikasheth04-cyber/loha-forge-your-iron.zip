/* LOHA: Forge Your Iron · 08-gamify.js · see docs/ and CLAUDE.md
   Reward ledger, the progress strip shown on most screens, the Rewards screen (the bridge from real steps to rewards),
   the mid-game demo and the "Next step" control. Loaded last: it also starts the app. */

/* ---------- reward ledger ---------- */
// Label and kind for rewards earned by a tap, keyed by the action name the click handler records in curAct.
const WHY={
 codeDone:()=>[{4:'Blood test (Test Code)',5:'Doctor\'s advice recorded',7:'Clinic follow-up visit',18:'Retest done',19:'Retest reviewed with your doctor'}[+S.codeFor]||'Care step','care'],
 planCheck:['Plan Check (honest answer)','care'],bTaken:['Plan Check (honest answer)','care'],energy:['Energy check-in','care'],symSave:['Symptom check-in','care'],
 plate:['Iron Plate','habit'],nimbu:['Vitamin C Hit','habit'],chaiFF:['Tea Timer','habit'],nashta:['Breakfast Check','habit'],thServe:['Plate Lab plate','habit'],family:['Family Plate','habit'],camp:['Monthly campaign','habit'],
 gyaan:['Fact Card','learn'],rulePick:['Rule Breaker challenge','learn'],bossAns:['Friday Boss win','learn'],flashAns:['Flash Raid','learn'],quizEnd:['Thunderbolt Mastery Quiz','learn'],
 pWeek:['A week of play','habit'],pAdv:['Habits','habit'],pDay:['Habits','habit'],jumpFri:['Habits','habit'],nextStep:['Habits','habit']};
const KIND={care:['Care steps','var(--red)','var(--redt)','Verified by your lab, doctor or clinic'],habit:['Habits','var(--emb)','var(--embt)','Plates, vitamin C, tea, breakfast, streaks'],learn:['Learning','var(--fogk)','var(--fogt)','Quizzes, Fact Cards, Boss, Flash Raids']};
function logReward(xp,c,o){
 if(!xp&&!c)return;
 const w=o.why||(typeof WHY[curAct]==='function'?WHY[curAct]():WHY[curAct])||['Reward','habit'];
 const[label,kind]=w;S.earn[kind][0]+=xp;S.earn[kind][1]+=c;
 const L=S.ledger,top=L[0];
 if(top&&top.d===S.day&&top.w===label){top.x+=xp;top.c+=c;top.n++}else{L.unshift({d:S.day,w:label,k:kind,x:xp,c,n:1});if(L.length>60)L.length=60}
 if(!o.quiet&&xp>=100)queue({k:'reward',x:xp,c,w:label,kind});
}
const todayXP=()=>S.ledger.filter(l=>l.d===S.day).reduce((a,l)=>a+l.x,0);
const DAILY_GOAL=50;
const nextRankXP=()=>{const r=rankI();return r>=4?null:RANKS[r+1][2]};

/* ---------- progress strip (on every screen with the top bar) ---------- */
function hud(){
 const r=rankI(),nx=nextRankXP(),lo=RANKS[r][2];const pct=nx?Math.round((S.xp-lo)/(nx-lo)*100):100;const tx=todayXP();
 return `<button class="hud" ${A('go','rewards')} aria-label="Your progress and rewards">
 <span class="lv"><small>LV</small>${r+1}</span>
 <span class="sp"><span class="row" style="gap:6px"><b class="sp" style="font-size:12.5px">${RANKS[r][0]}</b><span class="hx">${S.xp.toLocaleString('en-IN')}${nx?' / '+nx.toLocaleString('en-IN'):''} XP</span></span><span class="bar" style="height:7px;margin-top:4px"><i style="width:${pct}%"></i></span></span>
 <span class="hc"><b>${tasksDone()}/20</b><small>Armour</small></span>
 <span class="hc" style="color:${tx>=DAILY_GOAL?'var(--teal)':'var(--goldk)'}"><b>+${tx}</b><small>Today</small></span></button>`;
}

/* ---------- Rewards screen: the bridge ---------- */
sc.rewards=()=>{const r=rankI(),nx=nextRankXP(),lo=RANKS[r][2];const pct=nx?Math.round((S.xp-lo)/(nx-lo)*100):100;const E=S.earn;const tot=Math.max(1,E.care[0]+E.habit[0]+E.learn[0]);const tx=todayXP();
 const st=seasonTier();const ns=SEASON.find(s=>s[0]>st);
 const real=STORE.filter(x=>x.real).sort((a,b)=>a.p-b.p);const nextReal=real.find(x=>!S.owned[x.id]);
 const close=BADGES.filter(b=>b[3]&&b[3]!==1&&!S.badges[b[0]]).map(b=>[b,S.cnt[b[3]]/b[4]]).sort((a,b)=>b[1]-a[1])[0];
 const np=[0,1,2,3].find(a=>!actDone(a));
 const rows=[
  ['care','Blood test (Test Code or verified report)','300 XP','30'],['care','Doctor\'s advice (Doctor Code)','100 XP','10'],['care','Clinic follow-up (Clinic Code)','300 XP','30'],['care','Retest, then review with your doctor','300 + 100 XP','40'],['care','Plan Check: any honest answer','5 XP','0'],
  ['habit','Iron Plate (first of the day)','10 XP','0'],['habit','Vitamin C Hit','5 XP','1'],['habit','Tea Timer (60 minutes)','5 XP','1'],['habit','Daily Forge complete (+1 streak day)','5 XP','2'],['habit','Triple Strike (from Glow)','10 XP','2'],['habit','Plate Lab plate','40 XP','4'],['habit','Weekly Forge Goal','40 to 80 XP','5'],['habit','Monthly campaign','150 XP','50'],
  ['learn','Fact Card','5 XP','0'],['learn','Friday Boss win','30 XP','3 to 6'],['learn','Flash Raid (right answer)','5 XP','5 to 20']];
 return `<button class="back" ${A('tab','forge')}>‹ Forge</button>
 <div class="card" style="background:var(--ink);color:#fff;border:none;display:grid;gap:10px">
  <div class="row"><span class="lv big"><small>LEVEL</small>${r+1}</span><div class="sp"><span class="tag" style="color:var(--gold)">YOUR REWARDS</span><div style="font-size:30px;font-weight:800;line-height:1.05">${S.xp.toLocaleString('en-IN')} XP</div><div style="font-size:13px;color:#D8D0E2">${RANKS[r][0]} (${RANKS[r][1]}) · ${TIERS[r].n} tier</div></div></div>
  <div class="bar" style="background:rgba(255,255,255,.15)"><i style="width:${pct}%"></i></div>
  <div style="font-size:12.5px;color:#D8D0E2">${nx?(nx-S.xp).toLocaleString('en-IN')+' XP to '+RANKS[r+1][0]+': '+TIERS[r+1].pk.split(';')[0]:'Top rank reached'}</div>
  <div class="g4">${[[S.coins,'Coins','var(--gold)'],[S.streak,'Streak','#FF9E6B'],[st+'/30','Season','#BFE8E2'],[Object.keys(S.badges).length+'/17','Badges','#D9CFF0']].map(x=>`<div style="background:rgba(255,255,255,.08);border-radius:14px;padding:8px 4px;text-align:center"><b style="display:block;font-size:17px;color:${x[2]}">${x[0]}</b><span style="font-size:11px;color:#D8D0E2">${x[1]}</span></div>`).join('')}</div>
 </div>
 <div class="card"><div class="row"><b class="sp">Today's forge heat</b><span class="mut">${tx} of ${DAILY_GOAL} XP</span></div><div class="bar" style="margin-top:8px"><i style="width:${Math.min(100,tx/DAILY_GOAL*100)}%"></i></div><p class="mut" style="margin:6px 0 0">${tx>=DAILY_GOAL?'Daily target met. The forge is roaring.':'A Daily Forge plus one meal quest gets you there.'}</p></div>

 <h2 class="s">The bridge: real steps become rewards</h2>
 <div class="bridge">
  <div class="bstep" style="--c:var(--red);--t:var(--redt)"><span class="bn">1</span><div class="sp"><b>You take a real step</b><div class="mut">Get tested, see your doctor, eat an iron plate, keep tea an hour away.</div></div></div>
  <div class="bstep" style="--c:var(--goldk);--t:var(--goldt)"><span class="bn">2</span><div class="sp"><b>It turns into XP and Iron Coins</b><div class="mut">Care steps are confirmed by your care team with one-time codes. Self-logged habits earn at most 20 coins a week.</div>
   <div class="split" aria-label="Where your XP came from">${['care','habit','learn'].map(k=>`<i style="width:${E[k][0]/tot*100}%;background:${KIND[k][1]}"></i>`).join('')}</div>
   <div class="g3" style="margin-top:6px">${['care','habit','learn'].map(k=>`<div style="font-size:11.5px"><b style="color:${KIND[k][1]}">${E[k][0].toLocaleString('en-IN')} XP</b><br><span class="mut" style="font-size:11px">${KIND[k][0]}</span></div>`).join('')}</div></div></div>
  <div class="bstep" style="--c:var(--emb);--t:var(--embt)"><span class="bn">3</span><div class="sp"><b>XP forges armour, rank and Season tiers</b><div class="row" style="margin-top:6px;gap:4px">${PIECES.map((p,i)=>`<span style="opacity:${actDone(i)?1:.45}">${piece(p[0],actDone(i),34)}</span>`).join('')}<span class="mut" style="font-size:11.5px">${tasksDone()}/20 tasks · Lv ${r+1} · tier ${st}</span></div></div></div>
  <div class="bstep" style="--c:var(--teal);--t:var(--tealt)"><span class="bn">4</span><div class="sp"><b>Coins buy real-world rewards</b><div class="mut">${realOpen()?'Open now in the Loot Shop.':'These open after your first verified test.'} ${nextReal?`Next: <b style="color:var(--ink)">${nextReal.n}</b> for ${nextReal.p} coins${S.coins>=nextReal.p?' (you can afford it)':' ('+(nextReal.p-S.coins)+' more)'}.`:''}</div>
   <div class="bar" style="margin-top:6px"><i style="width:${nextReal?Math.min(100,S.coins/nextReal.p*100):100}%;background:var(--teal)"></i></div></div></div>
 </div>
 <p class="mut" style="margin:0">No reward ever depends on a blood value, and spending coins never lowers your rank.</p>

 <div class="card"><b>Next unlocks</b>${[
  nx&&['Rank '+(r+2)+': '+RANKS[r+1][0],(nx-S.xp).toLocaleString('en-IN')+' XP to go',Math.round((S.xp-lo)/(nx-lo)*100)],
  np!==undefined&&[PIECES[np][1]+' (Act '+(np+1)+')',actCount(np)+' of '+(ACTS[np][1]-ACTS[np][0]+1)+' tasks',actCount(np)/(ACTS[np][1]-ACTS[np][0]+1)*100],
  ns&&['Season tier '+ns[0]+': '+ns[1],(ns[0]*150-S.sxp)+' XP to go',S.sxp/(ns[0]*150)*100],
  close&&['Badge: '+close[0][1],Math.min(S.cnt[close[0][3]],close[0][4])+' of '+close[0][4]+' · '+close[0][2],close[1]*100]].filter(Boolean).map(x=>`<div class="task" style="display:block"><div class="row"><b class="sp" style="font-size:13.5px">${x[0]}</b><span class="mut" style="font-size:12px">${x[1]}</span></div><div class="bar" style="height:7px;margin-top:6px"><i style="width:${Math.max(3,Math.min(100,x[2]))}%"></i></div></div>`).join('')}</div>

 <div class="card"><b>What each real step earns</b>${['care','habit','learn'].map(k=>`<div class="tag" style="color:${KIND[k][1]};margin:10px 0 2px">${KIND[k][0].toUpperCase()} · ${KIND[k][3]}</div>${rows.filter(x=>x[0]===k).map(x=>`<div class="row er"><span class="sp">${x[1]}</span><span class="xpp">+${x[2]}</span>${x[3]!=='0'?`<span class="cnp">${coin}${x[3]}</span>`:'<span class="cnp" style="opacity:0">0</span>'}</div>`).join('')}`).join('')}</div>

 <div class="card"><div class="row"><b class="sp">Recent rewards</b><span class="mut">${S.ledger.length?'Newest first':''}</span></div>
 ${S.ledger.length?S.ledger.slice(0,15).map(l=>`<div class="row er"><span class="kd" style="background:${KIND[l.k][1]}"></span><span class="sp"><b style="font-size:13px">${esc(l.w)}${l.n>1?' ×'+l.n:''}</b><br><span class="mut" style="font-size:11.5px">Day ${l.d} · ${KIND[l.k][0]}</span></span><span class="xpp">+${l.x}</span>${l.c?`<span class="cnp">${coin}${l.c}</span>`:''}</div>`).join(''):`<p class="mut" style="margin:6px 0 0">Your rewards appear here as you play.</p>`}</div>`};

/* ---------- next step: plays the next real step for the demo ---------- */
const skipTo=(d)=>{while(S.day<d){simDay();S.slot=3;endDay()}S.banner=null};
const simWeek=()=>{curAct='pWeek';skipDays(7,true);checkAll();return 'Played a week of habits'};
function autoStep(){
 S.banner=null;S.flash=null;S.quiz=null;S.boss=null;curAct='nextStep';
 if(!S.pledge){
  if(!S.name)S.name='Asha';const P=S.P;if(!P.gender)P.gender='female';if(ageNow()===null)P.age='19';if(!P.diet.length)P.diet=['v'];
  if(junior()&&!P.approved)Object.assign(P,{pName:'Meena',pRel:'Mother',pPhone:'9876543210',sent:true,approved:true,consent:true});
  if(!S.sym.length)S.sym.push({day:S.day,list:['Tired most days','Hard to concentrate'],other:''});
  task(1);S.pledge=true;iggyLine('Welcome, '+S.name+'. Your forge is lit.');return 'Ironsmith created: profile, food, symptoms and pledge (T1)'}
 const nc=nextCare();
 if(!nc){if(!done(20)){go('armour');return 'Armour Day is ready'}return ''}
 const t=nc.t,P=S.path==='prev';
 if(t===2){task(2);badge('iron101');return 'Passed Iron 101 (T2)'}
 if(t===3){S.booked=S.day+1;task(3);return 'Booked a lab test for tomorrow (T3)'}
 if(t===4){if(S.day<S.booked){skipTo(S.booked);return 'Moved to the lab visit day'}S.codeFor=4;curAct='codeDone';applyCode(4);return 'Lab visit done: Test Code entered (T4)'}
 if(t===5){if(S.day<S.testDay+1){skipTo(S.testDay+1);return 'Result day: the report is ready'}S.codeFor=5;S.advIn='plan';curAct='codeDone';applyCode(5);return 'Doctor\'s advice recorded (T5): a plan, follow-up path'}
 if(t===6){if(P){task(6);badge('myth');return 'Myth Busters passed (T6)'}S.askQs=[0,1,2];task(6);return 'Ask-the-doctor card ready (T6)'}
 if(t===7){if(P)return simWeek();S.codeFor=7;S.rxIn='yes';curAct='codeDone';applyCode(7);return 'Clinic visit done: Clinic Code entered (T7)'}
 if(t===8){if(P)return simWeek();S.plan.on=true;task(8);checkAll();return 'Plan reminders set for 9 pm (T8)'}
 if(t===9){if(P)return simWeek();let n=0;while(!done(9)&&n<8){curAct='pDay';simDay();S.slot=3;endDay();n++}S.banner=null;checkAll();return 'Played '+n+' days of Plan Checks (T9)'}
 if(t===10){task(10);checkAll();return 'Help Now quiz passed (T10)'}
 if(t===0)return simWeek();
 if(t===17){if(P)return simWeek();S.bookedRe=S.day+2;task(17);return 'Retest booked on the doctor\'s date (T17)'}
 if(t===18){if(P)return simWeek();if(nc.wait){skipTo(S.bookedRe);return 'Moved to the retest day'}S.codeFor=18;curAct='codeDone';applyCode(18);return 'Retest done (T18)'}
 if(t===19){if(P){if(rankI()>=4&&!S.mastery){S.mastery=true;curAct='quizEnd';gain(300,0);checkAll();return 'Thunderbolt Mastery Quiz passed (T19)'}return simWeek()}S.codeFor=19;curAct='codeDone';applyCode(19);return 'Retest reviewed with the doctor (T19)'}
 if(t===20){go('armour');return 'Armour Day is ready (T20)'}
 return simWeek();
}

/* ---------- mid-game demo: day 38, follow-up path, 12-day streak ---------- */
function loadDemo(){
 const s=fresh();const day=38;
 Object.assign(s,{scr:'forge',tab:'forge',name:'Asha',col:'#E0570B',pledge:true,start:todayUTC()-(day-1)*864e5,day,slot:0,
  xp:2550,sxp:2550,coins:190,streak:12,best:15,freezes:2,freezeMonth:Math.floor((day-1)/28),
  advice:'plan',path:'follow',booked:3,testDay:4,resultDay:0,firstTest:Date.now()-34*864e5,prescribed:true,askQs:[0,1,2],usedCodes:['LAB4Q7','DOC5M2','CLN9T3'],
  plan:{on:true,time:'9 pm',supply:18},
  cnt:{chai:16,nimbu:22,plate:30,nashta:25,gyaan:24,forge:26,triple:3,thali:2,plan:20,goals:3,energy:4,boss:4,forgeSinceT5:18,early:6},
  w:{target:5,set:true,forges:3,boss:null,energy:false,family:false,selfCoins:8,fog:55,rule:false,idea:'',ideaWeek:0,thali:0},
  owned:{apron:1,bronze:1},equip:'apron',claims:{coins50:1,bronze:1},chestIn:2,
  iggy:'Twelve days of Hot Streak, Asha! Nine more Tea Timers to Tea Champion.',
  earn:{care:[800,70],habit:[1300,110],learn:[450,40]}});
 Object.assign(s.P,{gender:'female',age:'19',height:'158',weight:'49',diet:['v']});
 for(let t=1;t<=11;t++)s.T[t]=true;
 ['iron101','spotit','slayer','nashta','friend'].forEach((b,i)=>s.badges[b]=dLabelFor(s,[2,6,12,30,20][i]));
 for(let d=1;d<day;d++)s.hist[d]=d>=26?2:(d>=8&&d<=22)?2:d===23?0:[1,2,2,1,0,2,2][d%7];
 s.sym=[{day:1,list:['Tired most days','Breathless on stairs or walking','Hard to concentrate'],other:''},{day:29,list:['Tired most days'],other:''}];
 s.records=[{id:'r1',kind:'report',name:'CBC report.jpg',up:Date.now()-34*864e5,mod:Date.now()-34*864e5,thumb:'',status:'verified',why:['Name matches your profile','Dated within 30 days'],ai:{document_type:'lab report',patient_name:'Asha',collection_date:'',report_date:'',lab_name:'City Diagnostics'}}];
 s.mealLog=[{day:37,slot:1,items:['Kidney beans','Rice'],fe:4.7,pr:17,cb:76,photo:false},{day:37,slot:2,items:['Lentils (red or green)','Spinach (cooked)','Pearl millet flatbread'],fe:11.1,pr:20,cb:59,photo:false}];
 s.ledger=[
  {d:37,w:'Daily Forge complete',k:'habit',x:5,c:2,n:1},{d:37,w:'Iron Plate',k:'habit',x:10,c:0,n:1},{d:37,w:'Plan Check (honest answer)',k:'care',x:5,c:0,n:1},{d:37,w:'Fact Card',k:'learn',x:5,c:0,n:1},
  {d:36,w:'Plate Lab plate',k:'habit',x:40,c:4,n:1},{d:35,w:'Friday Boss win',k:'learn',x:30,c:3,n:1},{d:33,w:'Weekly Forge Goal',k:'habit',x:60,c:5,n:1},
  {d:12,w:'Clinic follow-up visit',k:'care',x:300,c:30,n:1},{d:6,w:'Doctor\'s advice recorded',k:'care',x:100,c:10,n:1},{d:4,w:'Blood test (Test Code)',k:'care',x:300,c:30,n:1}];
 s.inbox=[{title:'Time for your plan.',text:'Tap Taken or Snooze.',kind:'plan',when:'Day 37 · 9:00 pm'},{title:'Friday Boss',text:'The Fog Beast is back. Ready?',kind:'play',when:'Day 35 · 8:30 am'}];
 S=s;S.queue=[];checkAll();S.queue=[];lastQ='';
}
const dLabelFor=(s,d)=>{const t=new Date(s.start+(d-1)*864e5);return `${DAYS[(t.getUTCDay()+6)%7]} ${t.getUTCDate()} ${MONTHS[t.getUTCMonth()]}`};

/* ---------- actions ---------- */
const H3={
 nextStep:()=>{const m=autoStep();S.sheet='';if(S.scr!=='armour'){S.tab='forge';go('forge')}toast(m?'Next step: '+m:'Everything is done. Enjoy Armour Day!')},
 demo:()=>{loadDemo();toast('Demo loaded: day 38, 12-day Hot Streak')},
};
Object.assign(H,H3);

/* ---------- start ---------- */
// Older saves: add fields introduced with the reward ledger and unit choices (shape is compatible, so the key stays loha-play-v2).
if(!S.ledger)S.ledger=[];if(!S.earn)S.earn={care:[0,0],habit:[0,0],learn:[0,0]};
addEventListener('resize',fit);fit();render();
