/* LOHA: Forge Your Iron · 07-render-actions.js · see docs/ and CLAUDE.md */

/* ---------- overlays ---------- */
function overlays(){
 let h='';
 if(S.sheet){const k=S.sheet;let b='';
  if(k==='quick')b=`<div class="row">${iggy(42)}<div><h2 class="s">Quick log</h2><span class="mut">${dLabel()} · ${SLOTS[S.slot][1]}</span></div></div>`+
   [['meal','Power Hour: log this meal','var(--goldt)','var(--gold)','60',S.slot>=3],['daily','Daily Forge','var(--tealt)','var(--teal)','P'],S.plan.on&&['plan','Plan Check','var(--redt)','var(--red)','✓'],['help','Help Now','#fff','var(--ink)','!']].filter(Boolean).map(x=>`<button class="qcard" style="background:${x[2]};border:1px solid var(--line)" ${A('sgo',x[0])} ${x[5]?'disabled':''}><span class="ic" style="background:${x[3]};color:#fff">${x[4]}</span><b class="sp">${x[1]}${x[5]?' (closed now)':''}</b></button>`).join('');
  if(k==='rule')b=`<h2 class="s">Rule Breaker card</h2><p class="mut" style="margin:0">Swap today's Fact Card for one safe challenge. Care steps and your doctor's plan never change.</p>`+SAFE.map(x=>`<button class="chip" style="text-align:left;padding:12px" ${A('rulePick',x)}>${x}</button>`).join('');
  if(k==='myquest')b=`<h2 class="s">Create your own quest</h2><p class="mut" style="margin:0">Built from safe actions only.</p>`+['Three Vitamin C Hits before Friday','Two Tea Timers in one day','A green with every dinner this week'].map(x=>`<button class="chip" style="text-align:left;padding:12px" ${A('myq',x)}>${x}</button>`).join('');
  if(k==='idea')b=`<h2 class="s">Suggest a quest idea</h2><p class="mut" style="margin:0">The team reviews ideas every week. Adopted ideas earn the Rule Breaker badge.</p><input class="f" id="idea" maxlength="60" placeholder="e.g. A sprouts challenge in the monsoon" autocomplete="off"><button class="btn e" ${A('ideaSend')}>Send idea</button>`;
  h+=`<div class="ov" ${A('closeSheet')}><div class="sheet" role="dialog" aria-label="Sheet" data-stop="1"><div style="width:40px;height:5px;border-radius:3px;background:var(--line);align-self:center"></div>${b}<button class="btn o" ${A('closeSheet')}>Close</button></div></div>`}
 if(S.flash&&!S.queue.length){const f=S.flash,q=f.q;
  h+=`<div class="ov c"><div class="modal" role="dialog" aria-label="Flash Raid"><span class="tag" style="color:var(--emb)">FLASH RAID · 30 SECONDS</span>${iggy(70)}<h2 class="s">${q[0]}</h2>${f.ans===null?q[1].map((o,i)=>`<button class="chip" style="width:100%;text-align:left;padding:12px" ${A('flashAns',i)}>${o}</button>`).join(''):`<p style="margin:0;font-weight:800;color:${f.ans===q[2]?'var(--teal)':'var(--red)'}">${f.ans===q[2]?'Correct! +5 XP and '+f.coins+' Iron Coins':'Not this time. The answer: '+q[1][q[2]]}</p><button class="btn" ${A('flashClose')}>Back to the forge</button>`}</div></div>`}
 if(S.queue.length){const m=S.queue[0];let b='';
  if(m.k==='rank'){const t=TIERS[m.r];if(m.r===2)S.disc=1;b=`<span class="tag" style="color:${t.c}">RANK UP</span><div style="width:110px;height:110px;border-radius:50%;background:${t.bg};display:grid;place-items:center">${iggy(84)}</div><h1 class="t">You're ${RANKS[m.r][0]}!</h1><p class="mut" style="margin:0">${RANKS[m.r][1]} · the ${t.n} tier is open</p><div class="card" style="width:100%;text-align:left"><span class="tag" style="color:var(--mut)">NEW CHALLENGES</span><div style="font-size:13px;margin-bottom:6px">${t.ch}</div><span class="tag" style="color:var(--mut)">REWARDS</span><div style="font-size:13px;margin-bottom:6px">${t.rw}</div><span class="tag" style="color:var(--mut)">PERKS</span><div style="font-size:13px">${t.pk}</div></div>`}
  if(m.k==='reward'){const K=KIND[m.kind];b=`<span class="tag" style="color:${K[1]}">${m.kind==='care'?'CARE STEP COMPLETE':'BIG REWARD'}</span><div class="burst"><b>+${m.x}</b><span>XP</span></div>${m.c?`<div class="cnp" style="font-size:16px;padding:6px 14px">${coin} +${m.c} Iron Coins</div>`:''}<h1 class="t">${esc(m.w)}</h1><div class="card" style="width:100%;text-align:left;display:grid;gap:6px;font-size:13px"><div class="row"><span class="bn sm" style="--c:var(--red)">1</span><span class="sp">A real step, confirmed</span></div><div class="row"><span class="bn sm" style="--c:var(--goldk)">2</span><span class="sp">XP and coins added: ${S.xp.toLocaleString('en-IN')} XP total</span></div><div class="row"><span class="bn sm" style="--c:var(--emb)">3</span><span class="sp">${tasksDone()} of 20 armour tasks forged</span></div><div class="row"><span class="bn sm" style="--c:var(--teal)">4</span><span class="sp">${S.coins} coins to spend in the Loot Shop</span></div></div>`}
  if(m.k==='badge')b=`<span class="tag" style="color:var(--goldk)">BADGE EARNED</span><div style="width:100px;height:100px;border-radius:30px;background:var(--goldt);border:3px solid var(--gold);display:grid;place-items:center;font-size:30px;font-weight:800;color:var(--goldk)">${m.n.split(' ').map(w=>w[0]).join('').slice(0,2)}</div><h1 class="t">${m.n}</h1><p class="mut" style="margin:0">${m.d}</p>`;
  if(m.k==='piece'){const p=PIECES[m.a];b=`<span class="tag" style="color:var(--emb)">ACT ${m.a+1} COMPLETE · ${p[2].toUpperCase()}</span>${piece(p[0],1,130)}<h1 class="t">${p[1]} forged!</h1><p class="mut" style="margin:0">${['Real-world rewards are now open in the Loot Shop. Your care journey has begun.','Your care plan is on track. The fog is losing ground.','Iron-smart eating is a habit now. That is real strength.','Your Iron Armour is complete. Armour Day awaits.'][m.a]}</p>`}
  if(m.k==='chest'){b=m.r?`<span class="tag" style="color:var(--fogk)">MYSTERY CHEST</span><div style="font-size:60px">✦</div><h1 class="t">${m.r}</h1><p class="mut" style="margin:0">Chests open after a random 3 to 6 Daily Forges.</p>`:`<span class="tag" style="color:var(--fogk)">MYSTERY CHEST</span><svg width="120" height="100" viewBox="0 0 120 100" aria-hidden="true"><rect x="10" y="40" width="100" height="54" rx="10" fill="#8B5A2B"/><path d="M10 50Q10 14 60 14T110 50z" fill="#A86E37"/><rect x="52" y="44" width="16" height="20" rx="4" fill="#F2B632"/></svg><h1 class="t">A chest appeared!</h1><p class="mut" style="margin:0">Your Daily Forges earned a surprise.</p><button class="btn g" ${A('chestOpen')}>Open it</button>`}
  h+=`<div class="ov c"><div class="modal" role="dialog" aria-label="Reward">${b}${m.k==='chest'&&!m.r?'':`<button class="btn" ${A('mClose')}>${m.k==='piece'&&m.a===3?'Go to Armour Day':'Awesome'}</button>`}</div></div>`}
 if(S.banner&&!S.queue.length&&!S.flash){const n=S.banner;
  h+=`<div class="banner" role="status"><div class="row"><span class="ic" style="width:28px;height:28px;border-radius:9px;background:var(--emb)">${iggy(22)}</span><b class="sp" style="font-size:12px">LOHA · now</b><span class="rw" style="background:${n.kind==='play'?'var(--goldt)':'var(--redt)'};color:${n.kind==='play'?'var(--goldk)':'var(--red)'}">${n.kind==='play'?'Game':'Care'}</span><button class="back" style="min-height:28px" ${A('bClose')} aria-label="Dismiss">✕</button></div><b>${esc(n.title)}</b><span class="mut">${esc(n.text)}</span>
  ${n.act&&n.act.plan?`<div class="g2"><button class="btn r sm" ${A('bTaken')}>Taken</button><button class="btn o sm" ${A('bSnooze')}>Snooze</button></div>`:n.act&&n.act.go?`<button class="btn sm" ${A('bOpen',n.act.go)}>Open</button>`:''}</div>`}
 return h;
}

/* ---------- render ---------- */
const phone=document.getElementById('phone');
phone.innerHTML='<div id="app" style="position:absolute;inset:0;display:flex;flex-direction:column"></div><div class="toasts" id="tl"></div><div class="conf" id="cf"></div>';
const app=document.getElementById('app'),tl=document.getElementById('tl'),cf=document.getElementById('cf');
let lastQ='',prevXP=-1;
function render(){
 const full=isFull();
 const sb=`<div class="sb"><span>${SLOTS[S.slot][1].replace(' ','')}</span><span>Day ${S.day} of 90 · ${dLabel()}</span></div>`;
 const pz=S.paused?`<div class="paused"><span class="sp">Game paused. Please see a doctor now.</span><button class="btn sm" style="background:#fff;color:var(--red)" ${A('resume')}>I'm safe · resume</button></div>`:'';
 const body=(sc[S.scr]||sc.forge)();
 app.innerHTML=sb+pz+(full?(['profile','parent','diet','symptoms'].includes(S.scr)?'<div class="full">'+body+'</div>':body):topbar()+hud()+`<div class="body" id="bd">${body}</div>`+navbar())+overlays();
 if(S.scr==='armour'||S.scr==='welcome'||!full){}
 while(tl.children.length>2)tl.firstChild.remove();while(toasts.length>3)toasts.shift();while(toasts.length){const t=toasts.shift();const d=document.createElement('div');if(typeof t==='object'){d.className='toast rt';d.innerHTML=(t.xp?`<span class="xpp">+${t.xp} XP</span>`:'')+(t.c?`<span class="cnp">${coin}+${t.c}</span>`:'')+(t.why?`<span>${esc(t.why)}</span>`:'')}else{d.className='toast';d.textContent=t}tl.appendChild(d);setTimeout(()=>d.remove(),2700)}
 const xb=document.querySelector('.hud');if(xb&&S.xp>prevXP&&prevXP>=0){xb.classList.add('bump')}prevXP=S.xp;
 const q=S.queue[0];const id=q?JSON.stringify(q):'';
 if(q&&id!==lastQ&&(q.k==='rank'||q.k==='piece'||q.k==='badge'||q.k==='reward')){confetti()}
 lastQ=id;
 renderPanel();save();
}
function confetti(){const cols=['#E0570B','#F2B632','#1F8F85','#D93A45','#8B7FA3'];let h='';for(let i=0;i<40;i++)h+=`<i style="left:${Math.random()*100}%;background:${cols[i%5]};animation-delay:${Math.random()*.5}s"></i>`;cf.innerHTML=h;setTimeout(()=>cf.innerHTML='',2400)}

function renderPanel(){
 const nc=!S.pledge?{t:'Set up your Ironsmith',s:'About you, food, symptoms, pledge, then Iron 101'}:nextCare();
 const r=rankI();
 const names=['Create your Ironsmith (profile, diet, symptoms)','Pass Iron 101','Book a test','Test Code','Doctor Code + advice',S.path==='prev'?'Myth Busters quiz':'Ask-the-doctor card',S.path==='prev'?'14 Daily Forges':'Clinic Code',S.path==='prev'?'3 Plate plates':'Plan reminders',S.path==='prev'?'2 Energy Check-ins':'7 Plan Checks','Help Now quiz','First Iron Plate','21 Tea Timers','30 Vitamin C Hits','3 Plate Remixes','5 Triple Strikes','4 Weekly Goals',S.path==='prev'?'Monthly campaign':'Book retest',S.path==='prev'?'Master Boss':'Retest Code',S.path==='prev'?'Mastery Quiz':'Review Doctor Code','Armour Day'];
 const nxTxt=!S.pledge?'Create a demo Ironsmith and seal the pledge':nc?(nc.t===0?'Play a week of daily habits for Act 3':nc.wait?'Move time to: '+(nc.ti||nc.t):(nc.ti||nc.t)):done(20)?'All done':'Armour Day';
 document.getElementById('panel').innerHTML=`<div class="pcard"><h2>Play the whole 90 days</h2><p>A working prototype. Use the phone like a real player, or let these controls move you forward.</p>
 <div class="clock" style="margin-top:10px">Day ${S.day} of 90 · ${dLabel()}</div><p>${SLOTS[S.slot][1]} · ${S.slot<3?SLOTS[S.slot][0]+' Power Hour open':'Night: Plan Check and streak reminder'} · Week ${week()}</p>
 <button class="dbtn main big" style="width:100%;margin-top:10px" ${A('nextStep')}>Next step ▶<span>${esc(nxTxt)}</span></button>
 <div class="dgrid"><button class="dbtn" ${A('pAdv')}>Next meal: ${S.slot<3?SLOTS[S.slot+1][0]:'breakfast'} →</button><button class="dbtn" ${A('pDay')}>Next day →</button><button class="dbtn" ${A('pWeek')}>Fast-forward a week</button><button class="dbtn" ${A('jumpFri')}>Jump to Friday</button><button class="dbtn" ${A('pQuiet')}>7 quiet days</button><button class="dbtn" ${A('demo')}>Load mid-game demo</button><button class="dbtn" style="grid-column:1/-1" ${A('pReset')}>${S.confirmReset?'Tap again to reset':'Start over'}</button></div>
 <p class="sample">"Next step" plays the next real step for you (booking, codes, quizzes, or a week of habits when that is what is left). "Mid-game demo" jumps to day 38 with 11 tasks done and a 12-day Hot Streak.</p></div>
 <div class="pcard"><h2>Next step</h2><p><b style="color:var(--ink)">${nc?(nc.ti||nc.t):'All care steps done'}</b>${nc?' · '+nc.s:''}</p>
 <div class="stats"><div><strong>${S.xp.toLocaleString('en-IN')}</strong><span>XP · ${RANKS[r][0]}</span></div><div><strong>${S.coins}</strong><span>Iron Coins</span></div><div><strong>${S.streak}</strong><span>Hot Streak</span></div><div><strong>${seasonTier()}/30</strong><span>Season tier</span></div><div><strong>${Object.keys(S.badges).length}/17</strong><span>Badges</span></div><div><strong>${tasksDone()}/20</strong><span>Armour tasks</span></div></div></div>
 <div class="pcard"><h2>Journey: 20 armour tasks</h2><ul class="jl">${names.map((n,i)=>`<li><b>T${i+1}</b><span class="${done(i+1)?'ok':''}">${done(i+1)?'✓ ':''}${n}</span></li>`).join('')}</ul><p class="sample">Demo codes: type any 6 letters or numbers. Data stays in this browser only. All people and results are fictional.</p></div>`;
}

function applyCode(t){
if(t===4){task(4);S.firstTest=Date.now();S.testDay=S.day;S.resultDay=S.day+1;gain(300,30);iggyLine('Sample given! Your result will be ready tomorrow.')}
  if(t===5){S.advice=S.advIn;S.path=S.advIn==='none'?'prev':'follow';if(S.advIn==='plan')S.prescribed=true;task(5);gain(100,10);iggyLine(S.path==='prev'?'Good news to build on. Your Chestplate comes through prevention quests.':'Your doctor wants to see you again. Let\'s prepare for that visit.')}
  if(t===7){task(7);if(S.prescribed!==true)S.prescribed=S.rxIn==='yes';gain(300,30);iggyLine(S.prescribed?'Visit done. Set reminders for your doctor\'s plan next.':'Visit done. No plan needed: one step closer.')}
  if(t===18){task(18);gain(300,30);iggyLine('Retest done. Now review it with your doctor.')}
  if(t===19){task(19);gain(100,10);iggyLine('Reviewed with your doctor. One last step: Armour Day.')}
 checkAll();
}
/* ---------- actions ---------- */
const go=(s)=>{if(s==='care')S.actView=null;S.scr=s;S.sheet='';const b=document.getElementById('bd');if(b)b.scrollTop=0};
const shuffle=(a)=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
const H={
 go:v=>go(v),tab:v=>{S.tab=v;go(v)},
 introNext:()=>{if(S.introI<2)S.introI++;else go('profile')},introSkip:()=>go('profile'),
 age:v=>{S.name=(document.getElementById('nm')||{}).value||S.name;S.age=v},col:v=>{S.name=(document.getElementById('nm')||{}).value||S.name;S.col=v},
 createDone:()=>{const n=(document.getElementById('nm').value||'').trim();if(!n){toast('Tell Iggy your name first');return}S.name=n;go(junior()?'parent':'pledge')},
 parentSend:()=>{const p=(document.getElementById('ph').value||'').replace(/\D/g,'');if(p.length<10){toast('Enter a 10-digit number');return}S.parent=p;S.parentSent=1},
 parentOk:()=>{toast('Parent approved!');go('pledge')},
 pledge:()=>{task(1);S.T[1]=true;S.pledge=true;iggyLine('Welcome, '+S.name+'. First, let\'s see what you know.');S.quiz={id:'iron101',i:0,ok:0};go('quiz')},
 quiz:v=>{S.quiz={id:v,i:0,ok:0};go('quiz')},
 quizPick:v=>{const q=S.quiz;q.pick=+v;if(+v===Q[q.id].qs[q.i][2])q.ok++},
 quizNext:()=>{const q=S.quiz;q.i++;delete q.pick},
 quizEnd:v=>{const id=S.quiz.id;if(+v){if(id==='iron101'){task(2);badge('iron101');iggyLine('Next quest: book your blood test. It forges your Helmet.')}
  if(id==='helpnow'){task(10);toast('Help Now quiz passed')}if(id==='myth'){task(6);badge('myth')}if(id==='mastery'){S.mastery=true;gain(300,0);checkAll()}}
  S.quiz=null;S.tab='forge';go(+v&&id!=='iron101'?'care':'forge')},
 act:v=>{S.actView=+v},
 bookKind:v=>{S.bookKind=v},bookIn:v=>{S.bookIn=+v},
 bookDone:()=>{const d=S.day+S.bookIn;if(act4Open()&&S.path!=='prev'){S.bookedRe=d;S.bookedReal=Date.now();task(17);toast('Retest booked for '+dLabel(d))}else{S.booked=d;task(3);toast('Test booked: '+S.bookKind+', '+dLabel(d));iggyLine('Booked! Bring your slip; the lab gives you a Test Code.')}S.bookKind='';S.bookIn=0;go('care')},
 code:v=>{S.codeFor=v;S.codeIn='';S.advIn='';S.rxIn='';go('code')},
 adv:v=>{S.advIn=v},rx:v=>{S.rxIn=v},
 codeDone:()=>{const t=+S.codeFor;const c=(document.getElementById('code').value||'').toUpperCase().replace(/[^A-Z0-9]/g,'');if(c.length<6){toast('Enter the 6-character code from your slip');return}
  if(S.usedCodes&&S.usedCodes.includes(c)){toast('That code was already used. Each code works once.');return}
  S.usedCodes=(S.usedCodes||[]).concat(c);applyCode(t);go('care')},

 askQ:v=>{v=+v;S.askQs=S.askQs.includes(v)?S.askQs.filter(x=>x!==v):S.askQs.concat(v).slice(-3)},
 askDone:()=>{task(6);toast('Card saved. Show it at your visit.');go('care')},
 planCheck:v=>{if(S.d.plan)return;S.d.plan=true;S.cnt.plan++;gain(5,0,{fog:4});iggyLine(v==='Took it'?'Noted. Steady, Ironsmith.':'Thanks for being honest. Same 5 XP, always.');checkAll()},
 planTime:v=>{S.plan.time=v},sup:v=>{S.plan.supply=Math.max(1,Math.min(90,S.plan.supply+ +v))},refill:()=>{S.plan.supply=30;toast('Supply reset to 30 days')},
 planSave:()=>{S.plan.on=true;if(S.path==='follow'&&done(7))task(8);toast('Reminder set for '+S.plan.time+'. The lock screen will say "Time for your plan."');checkAll();go('plan')},
 food:v=>{S.pick=S.pick||[];S.pick=S.pick.includes(v)?S.pick.filter(x=>x!==v):S.pick.concat(v)},
 plate:()=>{const m=meal();if(m.plate||S.slot>=3)return;let items,fe,pr,cb,ph=false;
  if(S.photoPlate){({items,fe,pr,cb}=S.photoPlate);ph=true}else{const t=plateTot(S.plateQ);items=Object.keys(S.plateQ);fe=t.fe;pr=t.p;cb=t.c}
  if(!items.length)return;m.plate=true;m.fe=fe;S.mealLog.push({day:S.day,slot:S.slot,items,fe,pr,cb,photo:ph});S.mealLog=S.mealLog.slice(-60);S.cnt.plate++;
  if(!S.d.plate){S.d.plate=true;gain(10,0,{fog:3})}else gain(5,1,{self:true,fog:3});
  iggyLine(fe>=4?'An iron-rich plate: about '+fe+' mg! Add lemon or gooseberry so your body takes more of it in.':'Plate logged. Add kidney beans, spinach or finger millet next time for more iron.');S.plateQ={};S.photoPlate=null;S.recipeTip='';tripleCheck();forgeCheck();checkAll()},
 nimbu:v=>{const m=meal();if(m.nimbu)return;m.nimbu=true;S.cnt.nimbu++;gain(5,1,{self:true,fog:3});iggyLine(v+' adds vitamin C. Your iron says thank you.');tripleCheck();checkAll()},
 chaiStart:()=>{if(S.slot>=3)return;S.chai={slot:S.slot,t0:Date.now()};go('chai')},
 chaiFF:()=>{chaiDone();go('meal')},chaiEarly:()=>{S.chai=null;toast('No stress. Try again at your next meal.');go('meal')},
 nashta:v=>{if(+v){S.d.nashta=true;S.cnt.nashta++;if(S.slot===0)S.cnt.early++;gain(5,0,{fog:2});forgeCheck();checkAll()}else toast('No problem. Tap again once you have eaten.')},
 gyaan:v=>{const g=FACT[S.d.gyaanI];if(+v===g[3]){S.d.gyaan=true;S.cnt.gyaan++;gain(5,0,{fog:2});forgeCheck()}else toast('Not quite. Read the card again.')},
 sheet:v=>{S.sheet=v},closeSheet:()=>{S.sheet=''},sgo:v=>{S.sheet='';S.tab='forge';go(v)},
 rulePick:v=>{S.d.rule=v;S.w.rule=true;S.sheet='';gain(5,0);iggyLine('Rule bent, safely. '+v+' counts today.');forgeCheck()},
 myq:v=>{S.myQuest=v;S.sheet='';toast('Your quest is live: '+v)},
 ideaSend:()=>{const t=(document.getElementById('idea').value||'').trim();if(!t){toast('Write your idea first');return}S.w.idea=t;S.sheet='';toast('Idea sent. The team reviews ideas each week.')},
 qtab:v=>{S.qtab=v},goal:v=>{S.w.set=true;S.w.target=+v;toast('Weekly goal set: '+v+' Daily Forges')},
 energy:()=>{S.w.energy=true;S.cnt.energy++;gain(10,0);checkAll()},
 family:()=>{S.w.family=true;gain(40,0,{self:true});badge('family')},
 camp:v=>{if(S.camp.done.includes(+v))return;S.camp.done.push(+v);if(S.camp.done.length===4){campDone(false);toast('Campaign complete: +150 XP, 50 coins');checkAll()}},
 claim:v=>{if(S.claims[v])return;S.claims[v]=1;if(v==='coins50')S.coins+=50;if(v==='coins100')S.coins+=100;if(v==='bronze')S.owned.bronze=1;if(v==='seasonskin')S.owned.seasonskin=1;if(v==='basket')S.owned.basket=1;toast('Claimed: '+SEASON.find(s=>s[2]===v)[1])},
 bossStart:()=>{const mx=[50,60,60,70,70][rankI()];S.boss={hp:mx,max:mx,hearts:3,i:0,wrong:0,qs:shuffle([...BOSSQ.keys()])}},
 bossAns:v=>{const b=S.boss;const q=BOSSQ[b.qs[b.i%b.qs.length]];if(+v===q[2]){b.hp-=10;toast('Hit! 10 damage')}else{b.wrong++;b.hearts=(b.hearts??3)-1;toast(b.hearts>0?'The Fog Beast dodged! '+b.hearts+' heart'+(b.hearts>1?'s':'')+' left':'Out of hearts');if(b.hearts<=0){b.lost=true;return}setTimeout(()=>{const e=document.getElementById('bossart');if(e)e.classList.add('shake')},10)}b.i++;
  if(b.hp<=0){const r=rankI();S.boss=null;S.w.boss='won';S.cnt.boss++;if(r>=3)S.masterWin=true;gain(30,r>=3?6:3,{fog:15});if(b.wrong===0)badge('slayer');iggyLine('The Fog Beast is down! The fog thins.');checkAll()}},
 jumpFri:()=>{if(wd()===4&&S.slot<3){toast('It is already Friday');return}do{S.slot=3;endDay()}while(wd()!==4);S.banner=null;toast('Jumped to Friday');go('boss')},
 thPre:v=>{S.thPre=v},thPick:v=>{const[a,b]=v.split('|');S.th=S.th||{};S.th[a]=b},
 thServe:()=>{S.cnt.thali++;S.w.thali++;gain(40,4,{self:true,fog:5});S.th={};S.thPre='';iggyLine('A budget plate built for iron. Plate Lab approves.');checkAll()},
 buy:v=>{const it=STORE.find(x=>x.id===v);const r=rankI();if(S.owned[v]){if(!it.real){S.equip=v;toast(it.n+' equipped')}return}
  if(S.pending.includes(it.n))return;if(r<it.r){toast('Opens at '+RANKS[it.r][0]);return}if(it.real&&!realOpen()){toast('Real-world rewards open after you get tested');return}if(it.nojr&&junior()){toast('Not available in Junior mode');return}
  const price=S.disc?Math.round(it.p*.9):it.p;if(S.coins<price){toast('You need '+(price-S.coins)+' more Iron Coins');return}
  S.coins-=price;if(S.disc)S.disc=0;
  if(it.real&&junior()){S.pending.push(it.n);toast('Sent to your parent for approval')}else{S.owned[v]=1;if(!it.real)S.equip=v;toast(it.real?it.n+': your code is ready':it.n+' equipped')}},
 ride:()=>{S.owned.ride=1;toast(junior()?'Care Ride claimed. Use it with a parent.':'Care Ride claimed for your visit')},
 invite:()=>{try{navigator.clipboard.writeText('Join me on LOHA: Forge Your Iron')}catch(e){}badge('friend');toast('Invite link copied')},
 exam:()=>{if(S.examLeft>0){S.examLeft=0;toast('Exam Mode off. Welcome back!')}else if(S.examUses>0){S.examLeft=14;S.examUses--;toast('Exam Mode on for up to 14 days. All the best!')}else toast('Exam Mode used twice this year')},
 fame:()=>{S.fame=!S.fame},cert:()=>{try{navigator.clipboard.writeText('LOHA Armour Complete certificate: '+S.name)}catch(e){}toast('Certificate link copied')},
 t20:()=>{task(20);checkAll()},
 comeback:()=>{S.tab='forge';go('daily')},
 sign:v=>{const[a,b]=v.split('|');S.signs=S.signs||{};S.signs[a]=b;if(b==='yes')S.paused=true},
 resume:()=>{S.paused=false;S.signs={};toast('Glad you are safe. Game resumed.')},
 mClose:()=>{const m=S.queue.shift();if(m&&m.k==='piece'&&m.a===3){S.tab='forge';go('armour')}},
 chestOpen:()=>{const m=S.queue[0];const x=Math.random();if(x<.6){const c=10+Math.floor(Math.random()*31);S.coins+=c;m.r='+'+c+' Iron Coins'}else if(x<.8){S.owned.ember=1;m.r='Ember avatar aura'}else{S.disc=1;m.r='10% off one store item'}},
 flashAns:v=>{const f=S.flash;f.ans=+v;if(+v===f.q[2]){gain(5,f.coins,{fog:3})}},
 flashClose:()=>{S.flash=null},
 bClose:()=>{S.banner=null},bOpen:v=>{S.banner=null;S.tab='forge';go(v)},
 bTaken:()=>{S.banner=null;H.planCheck('Took it')},bSnooze:()=>{S.banner=null;toast('Snoozed. One gentle follow-up in 2 hours if needed.')},
 pAdv:()=>{advance()},pDay:()=>{S.slot=3;endDay();slotNotes();toast('Good morning: '+dLabel())},
 pWeek:()=>{const x0=S.xp;skipDays(7,true);checkAll();toast('A week of play: +'+(S.xp-x0)+' XP')},
 pQuiet:()=>{skipDays(7,false);S.comeback=true;S.streak=0;go('welcome')},
 pReset:()=>{if(!S.confirmReset){S.confirmReset=1;setTimeout(()=>{S.confirmReset=0;renderPanel()},3000);return}S=fresh();lastQ=''},
};
Object.assign(H,H2);
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-a]');if(!el)return;
 if(el.dataset.a==='closeSheet'&&e.target.closest('[data-stop]')&&!e.target.closest('button'))return;
 if(el.disabled)return;
 const f=H[el.dataset.a];if(!f)return;e.preventDefault();
 curAct=el.dataset.a;f(el.dataset.v);render();curAct='';
});
document.addEventListener('input',e=>{if(e.target.id==='code'){S.codeIn=e.target.value;const b=document.querySelector('[data-a="codeDone"]');if(b){const t=+S.codeFor;b.disabled=!(e.target.value.replace(/[^A-Za-z0-9]/g,'').length>=6&&(t!==5||S.advIn)&&(t!==7||S.rxIn))}}if(e.target.id==='nm')S.name=e.target.value;if(e.target.id==='code')S.codeIn=e.target.value});
setInterval(()=>{if(S.scr==='chai'&&S.chai){const left=Math.max(0,3600-Math.floor((Date.now()-S.chai.t0)/1000));if(left<=0){chaiDone();go('meal');render();return}const c=document.getElementById('clk');if(c)c.textContent=String(Math.floor(left/60)).padStart(2,'0')+':'+String(left%60).padStart(2,'0');const r=document.getElementById('ringc');if(r)r.setAttribute('stroke-dashoffset',(590.6*(1-left/3600)).toFixed(1))}},1000);
function fit(){const w=document.getElementById('phwrap');if(innerWidth<=480){phone.style.transform='';phone.style.width='100vw';phone.style.height='100dvh';w.style.width='100vw';w.style.height='100dvh';return}
 phone.style.width='390px';phone.style.height='844px';const s=Math.min(1,(innerHeight-48)/864);phone.style.transform=`scale(${s})`;w.style.width=390*s+'px';w.style.height=844*s+'px'}

