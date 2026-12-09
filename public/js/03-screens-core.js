/* LOHA: Forge Your Iron · 03-screens-core.js · see docs/ and CLAUDE.md */

/* ---------- screens ---------- */
const A=(act,arg)=>`data-a="${act}"${arg!==undefined?` data-v="${esc(arg)}"`:''}`;
const FULL=['intro','pledge','quiz','welcome','armour'];
const isFull=()=>FULL.includes(S.scr)||(!S.pledge&&['profile','parent','diet','symptoms'].includes(S.scr));
function topbar(){
 const r=rankI();
 return `<div class="top"><button class="av" ${A('go','me')} aria-label="Profile" style="background:${S.equip==='neon'?'#FFD0F0':S.equip==='bronze'?'#F3D2B0':'var(--embt)'};box-shadow:0 0 0 3px ${S.col}">${iggy(32)}</button>
 <div class="who"><b>${esc(S.name||'Ironsmith')}</b><span>${RANKS[r][0]} · ${S.xp.toLocaleString('en-IN')} XP</span></div>
 <span class="pill" style="background:var(--embt);color:var(--emb)" title="Hot Streak">${fl('#E0570B',S.claims.flame)}${S.streak}</span>
 <span class="pill" style="background:var(--goldt);color:var(--goldk)" title="Iron Coins">${coin}${S.coins}</span>
 <button class="bell" ${A('go','inbox')} aria-label="Notifications"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2A2233" stroke-width="2.2" stroke-linecap="round"><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0"/></svg>${S.unread?`<i>${Math.min(9,S.unread)}</i>`:''}</button></div>`;
}
function navbar(){
 const t=S.tab;const b=(id,l)=>`<button class="${t===id?'on':''}" ${A('tab',id)} ${t===id?'aria-current="page"':''}>${l}</button>`;
 return `<div class="nav"><nav aria-label="Main">${b('forge','Forge')}${b('quests','Quests')}<button class="plus" ${A('sheet','quick')} aria-label="Quick log">+</button>${b('bazaar','Shop')}${b('me','Me')}</nav></div>`;
}
const sc={};

sc.intro=()=>{const s=[['THE STORY','A grey Fatigue Fog has settled on you','It makes you tired, breathless and slow. Many people carry it for years without knowing.',fogArt(180),'var(--fogt)'],['YOUR GUIDE','Meet Iggy, the forge spark','Iggy guides you to the real fix: a blood test, your doctor\'s advice and iron-smart meals.',iggy(180),'var(--embt)'],['YOUR MISSION','Forge your Iron Armour, piece by piece','Four Acts, twenty real tasks. Every real step heats the forge and clears the fog.',`<div class="g2">${PIECES.map(p=>piece(p[0],1,84)).join('')}</div>`,'var(--goldt)']][S.introI];
 return `<div class="full" style="background:${s[4]}"><div class="row"><b style="letter-spacing:.18em;font-size:13px" class="sp">LOHA</b><button class="back" ${A('introSkip')}>Skip</button></div>
 <div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;text-align:center"><div style="width:240px;height:240px;border-radius:50%;background:#fff;display:grid;place-items:center">${s[3]}</div>
 <span class="tag" style="color:var(--mut)">${s[0]}</span><h1 class="t">${s[1]}</h1><p class="mut" style="font-size:15px;margin:0">${s[2]}</p></div>
 <button class="btn" ${A('introNext')}>${S.introI<2?'Next':'Begin my forge'}</button><button class="btn o" ${A('demo')}>See a game in progress (day 38)</button></div>`};

sc.create=()=>`<div class="full"><span class="tag" style="color:var(--emb)">TASK T1 · CREATE YOUR IRONSMITH</span><div class="row" style="align-items:flex-end">${iggy(60)}<div class="card" style="border-radius:18px 18px 18px 4px;padding:10px 14px;font-weight:600;font-size:13.5px">Every Ironsmith needs a name. What shall I call you?</div></div>
 <label class="mut" for="nm" style="font-weight:700;color:var(--ink)">Your name</label><input class="f" id="nm" maxlength="20" value="${esc(S.name)}" placeholder="Your first name" autocomplete="off">
 <div style="font-weight:700">Your age group</div><div class="g2">${[['adult','18 to 45','Full game'],['junior','14 to 16','A parent approves']].map(a=>`<button class="chip ${S.age===a[0]?'on':''}" ${A('age',a[0])} aria-pressed="${S.age===a[0]}"><b>${a[1]}</b><br><span class="mut">${a[2]}</span></button>`).join('')}</div>
 <div style="font-weight:700">Your forge colour</div><div class="row">${['#E0570B','#D93A45','#1F8F85','#5A4E72','#F2B632'].map(c=>`<button ${A('col',c)} aria-label="Colour ${c}" aria-pressed="${S.col===c}" style="width:44px;height:44px;border-radius:50%;border:3px solid ${S.col===c?'#2A2233':'#fff'};background:${c}"></button>`).join('')}</div>
 <p class="mut" style="margin:0">Under 14 or over 45? This version is built for 14 to 45. Please ask your doctor about care for your age.</p>
 <div style="flex:1"></div><button class="btn e" ${A('createDone')}>Continue</button></div>`;

sc.parent=()=>`<div class="full"><span class="tag" style="color:var(--fogk)">JUNIOR MODE · AGES 14 TO 16</span><h1 class="t">A parent joins your forge</h1><p class="mut" style="margin:0">A parent or guardian approves your account before you play. They help with care steps, not your game.</p>
 <label for="ph" style="font-weight:700">Parent's mobile number</label><input class="f" id="ph" inputmode="numeric" maxlength="10" value="${esc(S.parent)}" placeholder="10-digit number" autocomplete="off">
 <div class="card">${[['A copy of your care reminders','Clinic visits, tests and your plan'],['Your care steps','Tests, visits and the advice you record'],['Approval for real-world rewards','Every voucher waits for their yes'],['20 minutes of play a day','Game nudges stop at 9 pm; care reminders still come']].map(r=>`<div class="task"><span class="dot" style="background:var(--tealt);color:var(--teal)">✓</span><div class="sp"><b style="font-size:13.5px">${r[0]}</b><div class="mut">${r[1]}</div></div></div>`).join('')}</div>
 <div style="background:var(--tealt);border-radius:16px;padding:12px;font-size:12.5px">Your food logs and quiz scores stay private unless you choose to share them. LOHA has no leaderboards and no chats.</div>
 <div style="flex:1"></div>${S.parentSent?`<div class="card" style="text-align:center"><b>Approval request sent by SMS</b><p class="mut" style="margin:4px 0 10px">In real use your parent taps the link.</p><button class="btn o" ${A('parentOk')}>Parent approved (demo)</button></div>`:`<button class="btn e" ${A('parentSend')}>Send approval request</button>`}</div>`;

sc.pledge=()=>`<div class="full" style="background:var(--ink);color:#fff"><div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:18px"><span class="tag" style="color:var(--gold)">THE IRONSMITH'S PLEDGE</span><p class="vow" style="font-size:30px;line-height:1.2;margin:0">"I will forge my iron, one honest day at a time."</p><p style="color:#D8D0E2;margin:0">Honest logs keep the game fair: LOHA never rewards blood values, and any honest answer earns the same points.</p></div>
 <button class="btn g" ${A('pledge')}>Seal my pledge</button></div>`;

sc.quiz=()=>{const q=S.quiz,B=Q[q.id];
 if(q.i>=B.qs.length){const pass=q.ok>=B.pass;return `<div class="full" style="align-items:center;text-align:center;justify-content:center">${pass?happy(120):fogArt(120)}<h1 class="t">${pass?'Quiz passed!':'Almost there'}</h1><p class="mut">${q.ok} of ${B.qs.length} right${pass?'':'. You need '+B.pass+'. Try again any time; nothing is lost.'}</p><button class="btn ${pass?'e':''}" ${A('quizEnd',pass?1:0)}>${pass?'Collect':'Back'}</button></div>`}
 const[qt,op,ans]=B.qs[q.i];
 return `<div class="full"><div class="row"><span class="tag sp" style="color:var(--emb)">${B.t.toUpperCase()}</span><span class="mut">${q.i+1} of ${B.qs.length}</span></div><div class="bar"><i style="width:${q.i/B.qs.length*100}%"></i></div>
 <h1 class="t" style="font-size:23px;margin-top:10px">${qt}</h1>${op.map((o,i)=>{let st='';if(q.pick!==undefined){if(i===ans)st='border-color:var(--teal);background:var(--tealt)';else if(i===q.pick)st='border-color:var(--red);background:var(--redt)'}return `<button class="chip" style="text-align:left;padding:12px 14px;${st}" ${q.pick===undefined?A('quizPick',i):''}>${op[i]}</button>`}).join('')}
 <div style="flex:1"></div>${q.pick!==undefined?`<button class="btn" ${A('quizNext')}>Next</button>`:''}</div>`};

sc.forge=()=>{const r=rankI(),cl=S.w.fog;
 const nxt=[0,1,2,3].find(a=>!actDone(a));const nl=nxt===undefined?'Your Iron Armour is complete':`${ACTS[nxt][1]-ACTS[nxt][0]+1-actCount(nxt)} task${ACTS[nxt][1]-ACTS[nxt][0]+1-actCount(nxt)>1?'s':''} to your ${PIECES[nxt][1]}`;
 const care=nextCare();const m=meal();
 const items=[
  care&&{tag:'CARE QUEST',t:care.ti,s:care.s,rw:care.rw,a:care.a,v:care.v,ic:'✚',bg:'var(--redt)',c:'var(--red)',k:'var(--red)'},
  S.slot<3&&{tag:'POWER HOUR · '+SLOTS[S.slot][0].toUpperCase(),t:'Log your '+SLOTS[S.slot][0].toLowerCase(),s:[m.plate&&'plate',m.nimbu&&'Vitamin C Hit',(m.chai||S.chai)&&'Tea Timer'].filter(Boolean).join(' · ')||'Iron Plate, Vitamin C Hit, Tea Timer',rw:'5 XP each',a:'go',v:'meal',ic:'60',bg:'var(--goldt)',c:'var(--gold)',k:'var(--goldk)'},
  {tag:'DAILY FORGE',t:S.d.bonus?'Daily Forge done':'Daily Forge',s:'Iron Plate · Breakfast Check · Fact Card',rw:S.d.bonus?'Done':'25 XP',a:'go',v:'daily',ic:'P',bg:S.d.bonus?'var(--tealt)':'#fff',c:'var(--teal)',k:'var(--teal)'},
  S.plan.on&&{tag:'PLAN CHECK',t:S.d.plan?'Plan Check answered':'Plan Check',s:'Any honest answer counts',rw:S.d.plan?'Done':'5 XP',a:'go',v:'plan',ic:'✓',bg:S.d.plan?'var(--tealt)':'var(--redt)',c:'var(--red)',k:'var(--red)'},
  {tag:'WEEKLY · FRIDAY',t:'Friday Boss',s:S.w.boss==='won'?'Defeated this week':wd()===4?'The Fog Beast is here!':'Arrives in '+((4-wd()+7)%7)+' day'+(((4-wd()+7)%7)===1?'':'s'),rw:'30 XP',a:'go',v:'boss',ic:'B',bg:'var(--fogt)',c:'var(--fog)',k:'var(--fogk)'}].filter(Boolean);
 return `<div class="card" style="background:var(--ink);color:#fff;border:none;position:relative;overflow:hidden"><div style="position:absolute;right:-8px;top:-4px;opacity:${(1-cl/120).toFixed(2)}">${fogArt(110)}</div>
 <span class="tag" style="color:var(--gold)">FOG CLEARED THIS WEEK</span><div style="font-size:40px;font-weight:800;line-height:1.1">${cl}%</div><div style="font-size:13px;color:#D8D0E2;max-width:200px">${cl>=100?'The Fatigue Fog is gone for this week!':'Every real step thins the Fatigue Fog.'}</div>
 <div class="bar" style="background:rgba(255,255,255,.15);margin-top:12px"><i style="width:${cl}%"></i></div><div class="row mut" style="color:#BDB2C8;font-size:11.5px;margin-top:6px"><span class="sp">Week ${week()} · ${TIERS[r].n} tier</span><span>${S.examLeft>0?'Exam Mode on':'Hot Streak '+S.streak}</span></div></div>
 ${S.iggy?`<div class="row card" style="padding:10px 12px">${iggy(40)}<div class="sp" style="font-size:13px"><b>Iggy:</b> ${esc(S.iggy)}</div></div>`:''}
 <button class="card" style="text-align:left;display:grid;gap:8px" ${A('go','rewards')}><div class="row"><span class="tag sp" style="color:var(--goldk)">TODAY'S REWARDS</span><span class="xpp">+${todayXP()} XP</span><span class="cnp">${coin}${S.coins}</span></div>
 <div class="bar"><i style="width:${Math.min(100,todayXP()/DAILY_GOAL*100)}%"></i></div><div class="mut" style="font-size:12px">${todayXP()>=DAILY_GOAL?'Daily target of '+DAILY_GOAL+' XP met.':(DAILY_GOAL-todayXP())+' XP to today\'s target of '+DAILY_GOAL+'.'}</div>
 <div class="chain"><span style="--c:var(--red)">Real step</span><i>›</i><span style="--c:var(--goldk)">XP + coins</span><i>›</i><span style="--c:var(--emb)">Armour + rank</span><i>›</i><span style="--c:var(--teal)">Real rewards</span></div></button>
 <div class="card"><div class="row"><h2 class="s sp">Your Iron Armour</h2><span class="mut">${tasksDone()} of 20 tasks</span></div>
 <div class="g4" style="margin-top:10px">${PIECES.map((p,i)=>{const n=ACTS[i][1]-ACTS[i][0]+1;const on=actDone(i);return `<button ${A('go','care')} style="border:2px ${on||actCount(i)?'solid':'dashed'} ${on?'#2A2233':'var(--line)'};background:${on?'#fff':'var(--cream)'};border-radius:18px;padding:6px 2px;display:flex;flex-direction:column;align-items:center"><span style="opacity:${on?1:.55}">${piece(p[0],on,44)}</span><b style="font-size:11px">${p[1]}</b><span class="mut" style="font-size:10.5px">${actCount(i)}/${n}</span></button>`}).join('')}</div>
 <div class="mut" style="margin-top:8px">${nl}</div></div>
 <div class="row"><h2 class="s sp">Today's forge</h2><span class="mut">${dLabel()}</span></div>
 ${items.map(x=>`<button class="qcard" style="background:${x.bg}" ${A(x.a,x.v)}><span class="ic" style="background:${x.c};color:#fff">${x.ic}</span><span class="sp"><span class="tag" style="color:${x.k}">${x.tag}</span><b style="display:block;font-size:15px">${x.t}</b><span class="mut">${x.s}</span></span><span class="rw">${x.rw}</span></button>`).join('')}`};

function nextCare(){
 if(!done(2))return{t:2,s:'Task T2 · five quick questions',ti:'Pass Iron 101',rw:'Badge',a:'quiz',v:'iron101'};
 if(!done(3))return{t:3,ti:'Book your blood test',s:'Task T3 · camp, lab or clinic',rw:'T3',a:'go',v:'book'};
 if(!done(4))return S.day>=S.booked?{t:4,ti:'Enter your Test Code',s:'Task T4 · from the lab slip',rw:'+300 XP',a:'code',v:'4'}:{t:4,ti:'Lab visit on '+dLabel(S.booked),s:'Task T4 · move time forward to get there',rw:'Soon',a:'go',v:'care',wait:1};
 if(!done(5))return S.day>=S.testDay+1?{t:5,ti:'Record the doctor\'s advice',s:'Task T5 · Doctor Code',rw:'+100 XP',a:'code',v:'5'}:{t:5,ti:'Waiting for your result',s:'Ready tomorrow',rw:'Soon',a:'go',v:'care',wait:1};
 const cnt=S.path==='prev'?[7,9]:[9];
 const pick=(f,l)=>{let c=null;for(let t=f;t<=l;t++)if(!done(t)){if(!cnt.includes(t)||t>=17)return careTask(t);if(!c)c=careTask(t)}return c};
 let x=pick(6,10);if(x)return x;
 if(act4Open()){x=pick(17,20);if(x)return x}
 else if(!actDone(2))return{t:0,ti:'Keep up your daily habits',s:'Act 4 opens when your Gauntlets are forged',rw:'Act 3',a:'go',v:'care',wait:1};
 return null;
}
function careTask(t){
 const P=S.path==='prev';
 const m={6:P?['Myth Busters quiz','Task T6','quiz','myth']:['Prepare your Ask-the-doctor card','Task T6','go','ask'],
  7:P?['14 Daily Forges','Task T7 · '+S.cnt.forgeSinceT5+' of 14','go','daily']:['Clinic visit','Task T7 · Clinic Code, +300 XP','code','7'],
  8:P?['Build 3 plates in Plate Lab','Task T8 · '+S.cnt.thali+' of 3','go','thali']:['Set plan reminders','Task T8 · if prescribed','go','plan'],
  9:P?['2 Energy Check-ins','Task T9 · '+S.cnt.energy+' of 2','go','quests']:[S.plan.on?'First 7-day Plan Check':'7 Daily Forges','Task T9 · '+(S.plan.on?S.cnt.plan:S.cnt.forgeSinceT5)+' of 7',S.plan.on?'go':'go',S.plan.on?'plan':'daily'],
  10:['Help Now quiz','Task T10','quiz','helpnow'],
  17:P?['Finish one monthly campaign','Task T17','go','quests']:['Book your retest','Task T17 · on the doctor\'s date','go','book'],
  18:P?['Beat a Master-tier Boss','Task T18 · opens at Steel','go','boss']:(S.bookedRe&&S.day>=S.bookedRe?['Enter your retest Test Code','Task T18 · +300 XP','code','18']:['Retest on '+(S.bookedRe?dLabel(S.bookedRe):'your booked date'),'Task T18','go','care']),
  19:P?['Thunderbolt Mastery Quiz','Task T19 · opens at Thunderbolt','go','care']:['Review with your doctor','Task T19 · Doctor Code','code','19'],
  20:['Armour Day reflection','Task T20 · the finale','go','armour']}[t];
 const wait=(!P&&t===18&&!(S.bookedRe&&S.day>=S.bookedRe))||(P&&t===18&&rankI()<3)||(P&&t===19&&rankI()<4);return{t,ti:m[0],s:m[1],rw:'T'+t,a:m[2],v:P&&t===19?'me':m[3],wait};
}

sc.care=()=>{const nc0=nextCare();const a=S.actView??(nc0&&nc0.t?[0,1,2,3].find(i=>nc0.t>=ACTS[i][0]&&nc0.t<=ACTS[i][1]):0);const P=S.path==='prev';
 const names={1:'Create your Ironsmith',2:'Pass Iron 101',3:'Book a test',4:'Give your sample (Test Code)',5:'Record the doctor\'s advice (Doctor Code)',
  6:P?'Myth Busters quiz':'Prepare your "Ask the doctor" card',7:P?'14 Daily Forges':'Clinic visit (Clinic Code)',8:P?'Build 3 plates in Plate Lab':'Set plan reminders, if prescribed',9:P?'2 Energy Check-ins':(S.plan.on?'First 7-day Plan Check':'7 Daily Forges'),10:'Help Now quiz',
  11:'First Iron Plate',12:'21 Tea Timers · '+Math.min(21,S.cnt.chai)+'/21',13:'30 Vitamin C Hits · '+Math.min(30,S.cnt.nimbu)+'/30',14:'3 Plate Remixes · '+Math.min(3,S.cnt.thali)+'/3',15:'5 Triple Strikes · '+Math.min(5,S.cnt.triple)+'/5',16:'4 Weekly Forge Goals · '+Math.min(4,S.cnt.goals)+'/4',
  17:P?'Finish one monthly campaign':'Book your retest',18:P?'Beat a Master-tier Boss':'Retest (Test Code)',19:P?'Pass the Thunderbolt Mastery Quiz':'Review with your doctor (Doctor Code)',20:'Armour Day reflection'};
 const who={3:'Camp, lab or clinic',4:'Lab team',5:'Doctor',7:P?'You':'Clinic desk',18:P?'Quiz':'Lab team',19:P?'Quiz':'Doctor'};
 const open=a<3||act4Open();const nc=nextCare();
 return `<button class="back" ${A('tab','forge')}>‹ Forge</button><h1 class="t">Care Quest</h1><p class="mut" style="margin:-4px 0 0">Four Acts, twenty real tasks. Each Act forges one piece of your Iron Armour.${S.path?(P?' You are on the prevention path: good news to build on.':' You are on the follow-up path.'):''}</p>
 <div class="g4">${PIECES.map((p,i)=>`<button class="chip ${a===i?'on':''}" ${A('act',i)} aria-pressed="${a===i}" style="padding:6px 2px"><span class="mut" style="font-size:10.5px">Act ${i+1}</span><br><b style="font-size:12.5px">${p[2]}</b><br><span style="font-size:10.5px;color:${actDone(i)?'var(--teal)':'var(--mut)'}">${actDone(i)?'Forged':actCount(i)+'/'+(ACTS[i][1]-ACTS[i][0]+1)}</span></button>`).join('')}</div>
 <div class="card"><div class="row" style="margin-bottom:4px"><h2 class="s sp">Act ${a+1} · ${PIECES[a][2]}</h2><span style="opacity:${actDone(a)?1:.5}">${piece(PIECES[a][0],actDone(a),34)}</span></div>
 ${!open?`<p class="mut">Opens when your Chestplate and Gauntlets are forged.</p>`:''}
 ${[...Array(ACTS[a][1]-ACTS[a][0]+1)].map((_,k)=>{const t=ACTS[a][0]+k;const d=done(t);const isNext=nc&&nc.t===t&&!d;return `<div class="task"><span class="dot" style="background:${d?'var(--teal)':isNext?'var(--emb)':'#F3EEE6'};color:${d||isNext?'#fff':'var(--mut)'}">${d?'✓':'T'+t}</span><div class="sp"><b style="font-size:13.5px">${names[t]}</b>${who[t]?`<div class="mut" style="font-size:11.5px">${who[t]}</div>`:''}</div>${isNext&&open&&!nc.wait?`<button class="btn e sm" ${A(nc.a,nc.v)}>Go</button>`:''}</div>`}).join('')}</div>
 ${S.path&&!P&&!S.owned.ride?`<button class="qcard" style="background:var(--ink);color:#fff" ${A('tab','bazaar')}><span class="ic" style="background:var(--teal);color:#fff">R</span><span class="sp"><b>Free Care Ride</b><br><span style="font-size:12px;color:#D8D0E2">Rs 50 ride credit for your follow-up visit</span></span><span class="rw" style="color:var(--ink)">Claim</span></button>`:''}
 <p class="mut" style="margin:0">Only your care team confirms these steps with one-time codes: the lab team, your doctor and the clinic desk. A delayed visit pauses the task; nothing is lost.</p>`};
