/* LOHA: Forge Your Iron · 02-engine.js · see docs/ and CLAUDE.md */

/* ---------- reward engine ---------- */
let curAct=''; // the action being handled; labels rewards in the ledger (08-gamify.js)
function gain(xp,coins=0,o={}){
 if(S.paused)return;
 const mult=1;
 let c=coins;
 if(o.self&&c>0){const room=Math.max(0,20-S.w.selfCoins);if(c>room){c=room;if(!o.quiet)toast('Weekly coin cap for self-logged quests reached')}S.w.selfCoins+=c}
 const r0=rankI();
 S.xp+=xp*mult;S.sxp+=xp*mult;S.coins+=c;logReward(xp*mult,c,o);
 if(o.fog)fog(o.fog);
 if(!o.quiet&&(xp||c))toast({xp,c,why:(S.ledger[0]||{}).w||''});
 const r1=rankI();
 if(r1>r0){for(let r=r0+1;r<=r1;r++)queue({k:'rank',r})}
 checkAll();
}
function badge(id){if(S.badges[id])return;S.badges[id]=dLabel();const b=BADGES.find(x=>x[0]===id);queue({k:'badge',id,n:b[1],d:b[3]===1?'A hidden badge!':b[2]})}
function task(t){
 if(S.T[t])return;S.T[t]=true;fog(10);
 for(let a=0;a<4;a++){const[f,l]=ACTS[a];if(t>=f&&t<=l&&actDone(a))queue({k:'piece',a})}
 if(tasksDone()>=20){badge('armour')}
}
function checkAll(){
 const c=S.cnt;
 // Act 1 badges
 if(done(5))badge('spotit');
 // counters to badges
 BADGES.forEach(b=>{if(b[3]&&b[3]!==1&&c[b[3]]>=b[4])badge(b[0])});
 if(c.early>=7)badge('h1');
 // Act 2
 if(done(5)){
  if(S.path==='prev'){
   if(c.forgeSinceT5>=14)task(7);
   if(c.thali>=3)task(8);
   if(c.energy>=2)task(9);
  }else{
   if(S.prescribed===false&&done(7))task(8);
   if(S.plan.on&&done(7))task(8);
   if(done(8)&&((S.plan.on&&c.plan>=7)||(!S.plan.on&&c.forgeSinceT5>=7)))task(9);
  }
 }
 // Act 3 (counts from day one)
 if(c.plate>=1)task(11);
 if(c.chai>=21)task(12);
 if(c.nimbu>=30)task(13);
 if(c.thali>=3)task(14);
 if(c.triple>=5)task(15);
 if(c.goals>=4)task(16);
 // Act 4 (prevention path)
 if(S.path==='prev'&&act4Open()){
  if(S.camp.finished>=1)task(17);
  if(S.masterWin)task(18);
  if(S.mastery)task(19);
 }
}
const act4Open=()=>actDone(1)&&actDone(2);

/* ---------- daily forge ---------- */
function forgeCheck(){
 const d=S.d;
 if(d.plate&&d.nashta&&(d.gyaan||d.rule)&&!d.bonus){
  d.bonus=true;S.streak++;S.best=Math.max(S.best,S.streak);S.cnt.forge++;S.w.forges++;if(done(5))S.cnt.forgeSinceT5++;
  gain(5,2,{self:true,fog:8,why:['Daily Forge complete','habit']});
  toast('Daily Forge done · Hot Streak '+S.streak+' days');
  iggyLine('Daily Forge done. The fire holds, Lohar.');
  S.chestIn--;
  if(S.chestIn<=0){S.chestIn=3+Math.floor(Math.random()*4);queue({k:'chest'})}
  if(S.comeback){S.comeback=false;badge('comeback')}
  checkAll();
 }
}

/* ---------- meals / power hours ---------- */
const meal=()=>{const k=S.slot;S.d.meals[k]=S.d.meals[k]||{};return S.d.meals[k]};
function tripleCheck(){
 const m=meal();
 if(m.plate&&m.nimbu&&m.chai&&!m.triple){
  if(rankI()>=1){m.triple=true;S.cnt.triple++;gain(10,2,{self:true,fog:8,why:['Triple Strike','habit']});toast('Triple Strike! The fog shrinks');iggyLine('Iron, vitamin C and patience at one meal. That is a Triple Strike.')}
  else{m.triple=true;iggyLine('All three at one meal! Triple Strikes start paying at the Glow tier.')}
 }
}
function chaiDone(){
 if(!S.chai)return;const at=S.chai.slot;S.chai=null;S.cnt.chai++;
 const m=S.d.meals[at]||(S.d.meals[at]={});m.chai=true;
 gain(5,1,{self:true,fog:3,why:['Chai Countdown','habit']});iggyLine('Chai time! Your iron got its full hour.');
 notify('Chai time!','+5 XP. Enjoy it.','play');S.banner=null;
 if(S.slot===at)tripleCheck();
}

/* ---------- time ---------- */
function endDay(){
 if(S.chai)chaiDone();
 if(!S.d.bonus){
  if(S.examLeft>0){}
  else if(S.streak>0&&S.freezes>0){S.freezes--;notify('Streak Freeze used','Your Hot Streak of '+S.streak+' days is safe. '+S.freezes+' left this week.','play')}
  else if(S.streak>0){S.streak=0}
 }
 S.hist[S.day]=S.d.bonus?2:(S.d.plate||S.d.nashta||S.d.gyaan)?1:0;
 if(S.plan.on){S.plan.supply=Math.max(0,S.plan.supply-1)}
 if(S.examLeft>0)S.examLeft--;
 S.day++;S.slot=0;
 S.d={plate:false,nashta:false,gyaan:false,bonus:false,meals:{},plan:false,rule:'',gyaanI:S.day%GYAAN.length,nashtaAm:false};
 // approvals land overnight
 S.pending.forEach(p=>{notify('Parent approved','Your '+p+' code is ready in the Bazaar.','play')});S.pending=[];
 if(wd()===0)endWeek();
 const t=dateOf(S.day);
 if(t.getUTCDate()===1||t.getUTCMonth()!==S.camp.m){S.camp={m:t.getUTCMonth(),done:[],finished:S.camp.finished};notify(CAMPAIGNS[t.getUTCMonth()],'This month\'s campaign has started. Four tasks, 150 XP and 50 coins.','play')}
 if(S.freezeMonth!==Math.floor((S.day-1)/28)){S.freezeMonth=Math.floor((S.day-1)/28);if(rankI()>=1)S.freezes++;if(rankI()>=2)S.disc=1}
 // morning notifications
 if(S.resultDay&&S.day>=S.resultDay&&!done(5)){S.resultDay=0;notify('Result ready','Your report should be ready. Collect it from your doctor.','care',{go:'care'})}
 if(S.booked&&S.day===S.booked-1)notify('Appointment','Lab visit tomorrow at 10 am. Carry your slip.','care');
 if(S.bookedRe&&S.day===S.bookedRe-1)notify('Appointment','Retest tomorrow at 10 am. Carry your slip.','care');
 if(S.plan.on&&S.plan.supply===3)notify('Refill reminder','Your plan supply is running low. Visit your pharmacist.','care',{go:'plan'});
 if((S.day-1)%91===0){S.season=(S.season||1)+1;S.sxp=0;S.claims={flame:S.claims.flame};notify('New Season Pass','Season '+S.season+' has begun: 30 fresh tiers of rewards.','play',{go:'quests'})}
 if(wd()===4)notify('Friday Boss','The Thakaan Rakshas is back. Ready?','play',{go:'boss'});
}
function endWeek(){
 const w=S.w;let msg='';
 if(w.set&&w.forges>=w.target){const x={3:40,5:60,7:80}[w.target];S.cnt.goals++;gain(x,5,{self:true,quiet:true,why:['Weekly Forge Goal','habit']});msg='Weekly Forge Goal met: +'+x+' XP, 5 coins.'}
 else if(w.set)msg='Weekly goal not met this time. No points lost. New week, new goal.';
 if(w.idea&&!S.badges.rule){badge('rule');msg+=' Your Rule Breaker idea was adopted!'}
 S.w={target:w.target,set:false,forges:0,boss:null,energy:false,family:false,selfCoins:0,fog:0,rule:false,idea:'',thali:0};
 S.freezes=2;
 notify('New week','Set your Weekly Forge Goal. '+msg,'play',{go:'quests'});
}
function advance(){
 if(S.chai)chaiDone();
 if(S.slot<3){S.slot++}else{endDay()}
 slotNotes();
}
function slotNotes(){
 const s=S.slot;if(!S.pledge)return;S.d.nudges=S.d.nudges||0;
 if(s<3){
  if(S.examLeft<=0&&S.d.nudges<3&&!meal().plate&&!meal().nimbu&&++S.d.nudges)notify('Power Hour',SLOTS[s][0]+' done? Log your plate and start your Chai Countdown.','play',{go:'meal'});
  if(Math.random()<0.3&&S.examLeft<=0&&!S.paused){const q=BOSSQ[Math.floor(Math.random()*BOSSQ.length)];S.flash={q,ans:null,coins:5+Math.floor(Math.random()*16)}}
 }else{
  if(!S.d.bonus&&S.streak>0&&S.examLeft<=0&&!junior()&&S.d.nudges<3)notify('Streak reminder','Your Hot Streak is at '+S.streak+' days. One quick Forge keeps it lit.','play',{go:'daily'});
  if(S.plan.on&&!S.d.plan)notify('Time for your plan.','Tap Taken or Snooze.','plan',{plan:1});
 }
}
function skipDays(n,simulate){
 for(let i=0;i<n;i++){
  if(simulate)simDay();
  S.slot=3;endDay();
 }
 S.banner=null;
}
function simDay(){
 // a typical engaged day, used by "fast-forward a week"
 const k=wd();const play=k!==2&&k!==6;
 if(S.plan.on&&!S.d.plan){S.d.plan=true;S.cnt.plan++;gain(5,0,{quiet:true})}
 if(!play)return;
 [0,1,2].forEach(sl=>{const m=S.d.meals[sl]||(S.d.meals[sl]={});
  if(sl===1||sl===2){if(!m.chai){m.chai=true;S.cnt.chai++;gain(5,1,{self:true,quiet:true,fog:3})}}
  if(sl===1&&!m.nimbu){m.nimbu=true;S.cnt.nimbu++;gain(5,1,{self:true,quiet:true})}
  if(sl===1){m.plate=true;if(!S.d.plate){S.d.plate=true;S.cnt.plate++;gain(10,0,{quiet:true})}}
  if(sl===1&&m.plate&&m.nimbu&&m.chai&&!m.triple&&rankI()>=1){m.triple=true;S.cnt.triple++;gain(10,2,{self:true,quiet:true})}
 });
 if(!S.d.nashta){S.d.nashta=true;S.cnt.nashta++;gain(5,0,{quiet:true})}
 if(!S.d.gyaan){S.d.gyaan=true;S.cnt.gyaan++;gain(5,0,{quiet:true})}
 if(!S.d.bonus){S.d.bonus=true;S.streak++;S.best=Math.max(S.best,S.streak);S.cnt.forge++;S.w.forges++;if(done(5))S.cnt.forgeSinceT5++;gain(5,2,{self:true,quiet:true,fog:8})}
 if(k===0&&!S.w.set){S.w.set=true;S.w.target=rankI()>=3?7:rankI()>=1?5:3}
 if(k===4&&!S.w.boss){S.w.boss='won';S.cnt.boss++;gain(30,rankI()>=3?6:3,{quiet:true,fog:15});if(rankI()>=3)S.masterWin=true}
 if(k===5&&S.w.thali<1){S.w.thali++;S.cnt.thali++;gain(40,4,{self:true,quiet:true,fog:5})}
 if(k===5&&!S.w.energy){S.w.energy=true;S.cnt.energy++;gain(10,0,{quiet:true})}
 if(k===3&&S.camp.done.length<4){S.camp.done.push(S.camp.done.length);if(S.camp.done.length===4)campDone(true)}
 checkAll();
}
function campDone(q){S.camp.finished++;gain(150,50,{quiet:q,fog:10,why:['Monthly campaign','habit']});S.sxp+=150;if(S.camp.m===7)badge('myth');if(rankI()>=2){const x=20+Math.floor(Math.random()*41);S.coins+=x;if(!q)toast('Campaign chest: +'+x+' coins')}}
