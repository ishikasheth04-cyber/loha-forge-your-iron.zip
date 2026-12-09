/* LOHA: Forge Your Iron · 01-art-and-data.js · see docs/ and CLAUDE.md */

/* ---------- art ---------- */
const iggy=(s)=>`<svg width="${s}" height="${s}" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 8c8 10 20 14 20 30a6 6 0 0 1 0 2c10 6 16 16 16 26 0 18-16 30-36 30S14 84 14 66c0-10 6-20 16-26a6 6 0 0 1 0-2C30 22 42 18 50 8z" fill="#E0570B"/><path d="M50 30c5 7 12 10 12 20" stroke="#FFB27A" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="38" cy="62" r="5.5" fill="#2A2233"/><circle cx="62" cy="62" r="5.5" fill="#2A2233"/><circle cx="40" cy="60" r="1.8" fill="#fff"/><circle cx="64" cy="60" r="1.8" fill="#fff"/><path d="M41 74q9 8 18 0" stroke="#2A2233" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="27" cy="72" rx="6" ry="3.5" fill="#FF9E6B"/><ellipse cx="73" cy="72" rx="6" ry="3.5" fill="#FF9E6B"/></svg>`;
const fogArt=(s)=>`<svg width="${s}" height="${s}" viewBox="0 0 100 100" aria-hidden="true"><path d="M20 72Q6 70 10 55Q8 39 26 39Q30 21 50 23Q68 19 74 37Q94 37 92 55Q96 71 80 73Z" fill="#8B7FA3"/><path d="M34 54q5 4 10 0M56 54q5 4 10 0" stroke="#2A2233" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M44 64q6-3 12 0" stroke="#2A2233" stroke-width="2.5" fill="none" stroke-linecap="round"/><text x="77" y="30" font-size="12" font-weight="800" fill="#8B7FA3">z</text><text x="85" y="20" font-size="9" font-weight="800" fill="#8B7FA3">z</text></svg>`;
const happy=(s)=>`<svg width="${s}" height="${s}" viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="56" rx="38" ry="40" fill="#1F8F85"/><path d="M33 52q5-6 10 0M57 52q5-6 10 0" stroke="#2A2233" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M38 64q12 14 24 0z" fill="#2A2233"/></svg>`;
const piece=(k,on,s)=>{const c={helmet:'#D93A45',chest:'#E0570B',gaunt:'#1F8F85',shield:'#F2B632'}[k];const f=on?c:'#E3DCEB';const p={helmet:'M20 58C20 32 34 18 50 18s30 14 30 40v14H62V56H38v16H20z',chest:'M28 24l14 6h16l14-6 8 18-8 6v32H28V48l-8-6z',gaunt:'M32 30h28v34l10 6v16H38L32 74z',shield:'M50 16l30 10v22c0 20-14 32-30 38-16-6-30-18-30-38V26z'}[k];return `<svg width="${s}" height="${s}" viewBox="0 0 100 100" aria-hidden="true"><path d="${p}" fill="${f}" stroke="${on?'#2A2233':'#CFC6D8'}" stroke-width="3" stroke-linejoin="round"/></svg>`};
const coin=`<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="#F2B632"/><circle cx="12" cy="12" r="5" fill="none" stroke="#8A5F00" stroke-width="2"/></svg>`;
const fl=(c,anim)=>`<svg ${anim?'class="flame"':''} width="15" height="15" viewBox="0 0 24 24" fill="${c}" aria-hidden="true"><path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 2-5s0 3 2 3c0-4-1-7 2-10z"/></svg>`;
const esc=(t)=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- game data (from the design guide) ---------- */
const RANKS=[['Raw Ore','just starting',0],['Heated Iron','warming up',1000],['Cast Iron','taking shape',3000],['Steel','strong and steady',6000],['Thunderbolt','unbreakable',9000]];
const TIERS=[
 {n:'Spark',c:'#8A5F00',bg:'#FFF2CC',ch:'One Iron Plate, one Tea Timer, Novice Boss',rw:'Standard XP and coins',pk:'Starter avatar set; Iggy guides every step'},
 {n:'Glow',c:'#E0570B',bg:'#FFE6D5',ch:'Triple Strikes, Expert Boss, a Weekly Forge Goal of 5',rw:'+10 XP and 2 coins per Triple Strike; 60 XP weekly goal',pk:'Store tier 2 opens; Glow avatar aura; one extra Streak Freeze a month'},
 {n:'Blaze',c:'#D93A45',bg:'#FBE3E4',ch:'Five Daily Forges in a week, three Tea Timers in a day',rw:'Campaign chest of 20 to 60 coins',pk:'Store tier 3 opens; 10% off one store item a month; early Season access'},
 {n:'Furnace',c:'#5A4E72',bg:'#ECE8F3',ch:'A week of plates in Plate Lab, Master Boss',rw:'Master Boss: 6 coins and a Master badge frame; 80 XP weekly goal',pk:'Tempered Steel armour skin; a slot to create your own quest'},
 {n:'Thunderbolt',c:'#1F8F85',bg:'#D9F2EE',ch:'Thunderbolt Mastery Quiz; every habit kept for four weeks',rw:'300 XP for the Mastery Quiz; Thunderbolt badge',pk:'Hall of Fame (opt-in); Health Champion certificate'}];
const PIECES=[['helmet','Helmet','Spot It'],['chest','Chestplate','Treat It'],['gaunt','Gauntlets','Fuel It'],['shield','Shield','Beat It']];
const ACTS=[[1,5],[6,10],[11,16],[17,20]];
const BADGES=[
 ['iron101','Iron 101','Pass the first quiz'],['spotit','Spot It','Get tested and record the advice'],['slayer','Fog Slayer','Beat the Boss with no wrong answer'],
 ['chai','Tea Champion','21 Tea Timers','chai',21],['nimbu','Vitamin C Ninja','30 Vitamin C Hits','nimbu',30],['nashta','Breakfast Boss','21 breakfasts','nashta',21],
 ['triple','Triple Threat','5 Triple Strikes','triple',5],['thali','Plate Artist','3 Plate Remixes','thali',3],['myth','Myth Buster','Finish Myth Busters'],
 ['steady','Steady Hand','28 Plan Checks answered','plan',28],['rule','Rule Breaker','Have a quest idea adopted'],['comeback','Comeback Kid','Return after 7 quiet days'],
 ['family','Family Chef','Cook a Family Plate (Junior)'],['friend','Friend Link','Share the invite link'],['armour','Armour Complete','Finish all 20 tasks'],
 ['h1','Early Bird','Hidden until earned',1],['h2','Fog Buster','Hidden until earned',1]];
/* approximate per-serving values for the prototype; verify against IFCT 2017 before launch. tags: v veg, vg vegan, e egg, n non-veg, gf gluten-free, j Jain-friendly */
const FOOD=[
 ['Kidney beans',  '1 bowl (150 g cooked)',13,34,4.4,'v vg gf'],['Chickpeas','1 bowl (150 g cooked)',13,41,4.3,'v vg gf'],['Lentils (red or green)','1 bowl (150 g cooked)',13,30,4.9,'v vg gf j'],
 ['Spinach (cooked)','1 bowl (100 g)',3,4,3.6,'v vg gf j'],['Fenugreek leaves','1 bowl (100 g)',4,6,1.9,'v vg gf j'],['Sprouts','1 bowl (100 g)',9,15,2.5,'v vg gf'],
 ['Finger millet flatbread','1 flatbread (40 g flour)',3,29,1.6,'v vg gf j'],['Pearl millet flatbread','1 flatbread (40 g flour)',4,25,2.6,'v vg gf j'],['Wheat flatbread','1 flatbread (40 g flour)',5,29,1.6,'v vg j'],
 ['Amaranth','1 bowl (40 g dry)',5,26,3.0,'v vg gf j'],['Tofu','100 g',17,3,5.4,'v vg gf'],['Cottage cheese','100 g',18,3,0.2,'v gf j'],
 ['Peanuts','1 handful (30 g)',8,5,1.4,'v vg gf j'],['Sesame brittle','1 piece (30 g)',4,15,1.7,'v vg gf j'],['Rice','1 bowl (150 g cooked)',4,42,0.3,'v vg gf j'],
 ['Eggs','2 eggs (100 g)',13,1,1.8,'e gf'],['Chicken','100 g cooked',27,0,1.0,'n gf'],['Chicken liver','75 g cooked',19,1,8.7,'n gf'],['Fish','100 g cooked',20,0,1.0,'n gf'],['Mutton','100 g cooked',25,0,2.7,'n gf']];
const FOODS=FOOD.map(f=>f[0]);
const DIETS=[['v','Vegetarian'],['n','Non-vegetarian'],['e','Eggetarian'],['vg','Vegan'],['j','Jain'],['gf','Gluten-free']];
const RECIPES=[
 ['Kidney beans and rice with lemon',['Kidney beans','Rice'],'Squeeze lemon on top; keep tea for an hour later.','v vg gf',35],
 ['Spinach lentils with millet flatbread',['Lentils (red or green)','Spinach (cooked)','Pearl millet flatbread'],'Add tomato while cooking for vitamin C.','v vg gf',30],
 ['Finger millet pancake with tomato relish',['Finger millet flatbread'],'Tomato relish adds vitamin C.','v vg gf j',25],
 ['Chickpeas with gooseberry relish',['Chickpeas','Wheat flatbread'],'Indian gooseberry is one of the richest vitamin C foods.','v vg',40],
 ['Sprout salad',['Sprouts','Peanuts'],'Lemon, onion and tomato make it iron-smart.','v vg gf',10],
 ['Tofu with spinach',['Tofu','Spinach (cooked)'],'Serve with lemon wedges.','v vg gf',25],
 ['Amaranth porridge with orange',['Amaranth'],'Have the orange alongside.','v vg gf j',15],
 ['Scrambled eggs with fenugreek',['Eggs','Fenugreek leaves','Wheat flatbread'],'Add tomatoes while cooking.','e',15],
 ['Spiced chicken liver',['Chicken liver','Rice'],'Add a fresh salad with lemon.','n gf',30],
 ['Fish curry with rice',['Fish','Rice'],'A side salad with lemon helps.','n gf',35]];
const SYMPTOMS=['Tired most days','Breathless on stairs or walking','Dizzy or light-headed','Pale skin, lips or inner eyelids','Fast or pounding heartbeat','Headaches','Cold hands and feet','Brittle or spoon-shaped nails','More hair fall than usual','Cracks at the corners of the mouth','Sore or smooth tongue','Craving ice, clay or chalk','Restless legs at night','Hard to concentrate','Dry or rough skin','Dry eyes','Getting sick often','Heavy periods'];
const dietOk=(f,diet)=>{const t=f[5].split(' ');if(!diet.length)return true;if(diet.includes('gf')&&!t.includes('gf'))return false;if(diet.includes('j')&&!t.includes('j'))return false;
 const base=diet.filter(d=>d!=='gf'&&d!=='j');if(!base.length)return true;if(base.includes('n'))return true;if(base.includes('vg'))return t.includes('vg');if(base.includes('e'))return t.includes('v')||t.includes('e');if(base.includes('v'))return t.includes('v');return true};
const VITC=['Lemon','Gooseberry','Guava','Orange','Tomato'];
const SLOTS=[['Breakfast','8:30 am','morning'],['Lunch','1:15 pm','lunch'],['Dinner','8:00 pm','dinner'],['Night','9:00 pm','night']];
const DAYS=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
const MONTHS=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const CAMPAIGNS={0:'Sesame and Greens',1:'Period Power',2:'Spring Plates',3:'Know Your Number',4:'Summer Smart',5:'Monsoon Plates',6:'Breakfast Nation',7:'Myth Busters',8:'Nutrition Power',9:'Festive Fuel',10:'Exam and Deadline Shield',11:'Home Cooking'};
const CAMP_TASKS=['Read the campaign card','Cook or pick one iron-smart dish','Share the tip with someone at home','Log three plates with the campaign food'];
const SEASON=[[5,'50 Iron Coins','coins50'],[10,'Antique Bronze armour skin','bronze'],[15,'Fruit and Pulse Basket coupon','basket'],[20,'100 Iron Coins','coins100'],[25,'Animated forge flame','flame'],[30,'Season armour skin','seasonskin']];
const STORE=[
 {id:'neon',n:'Mumbai Neon skin',d:'Armour design',p:150,r:0,real:0,ic:'MN',bg:'#FFE6D5',c:'#E0570B'},
 {id:'apron',n:'Ironsmith apron',d:'Avatar outfit',p:80,r:0,real:0,ic:'LK',bg:'#ECE8F3',c:'#5A4E72'},
 {id:'thali',n:'Iron-Rich Meal',d:'One free iron-rich plate at a partner canteen',p:200,r:1,real:1,ic:'LT',bg:'#D9F2EE',c:'#1F8F85'},
 {id:'basket',n:'Fruit and Pulse Basket',d:'Rs 50 coupon for fruit, vegetables, pulses and eggs',p:250,r:1,real:1,ic:'FP',bg:'#FFF2CC',c:'#8A5F00'},
 {id:'data',n:'Data Booster',d:'1.5 GB mobile data top-up',p:300,r:1,real:1,ic:'DB',bg:'#FBE3E4',c:'#D93A45',nojr:1},
 {id:'book',n:'Book and Stationery',d:'Rs 150 voucher',p:400,r:1,real:1,ic:'BS',bg:'#FFF2CC',c:'#8A5F00'},
 {id:'movie',n:'Movie Night',d:'Rs 100 off a movie ticket',p:500,r:2,real:1,ic:'MV',bg:'#ECE8F3',c:'#5A4E72'},
 {id:'sports',n:'Sports Kit',d:'Rs 200 voucher',p:700,r:2,real:1,ic:'SK',bg:'#D9F2EE',c:'#1F8F85'}];
/* Quiz banks: four options, answers in varied positions, applied questions rather than recall. Never about test values. */
const Q={
 iron101:{t:'Iron 101',pass:6,qs:[
  ['Which of these is NOT a common sign of low iron?',['Craving ice or chalk','Spoon-shaped nails','Itchy, watery eyes','Breathless on stairs'],2],
  ['Who in India is at risk of anaemia?',['Only pregnant women','Only girls after their periods start','Anyone: men, women, teens and children','Only people who look pale'],2],
  ['Asha eats kidney beans for lunch. What helps her body take in the most iron from it?',['A glass of milk with it','Tea straight after','Lemon or tomato with it','A biscuit for dessert'],2],
  ['Iron from which food is taken in most easily by the body?',['Spinach','Chicken liver','Rice','Wheat flatbread'],1],
  ['Why should tea or coffee wait about an hour after an iron-rich meal?',['They add sugar','They block some iron from being taken in','They make food spicy','They have no effect'],1],
  ['Sprouting or fermenting lentils and grains...',['Removes all their iron','Helps the body take in more iron','Only changes the taste','Adds calories only'],1],
  ['You feel tired every day. What is the only way to know if it is anaemia?',['Count your symptoms','Check the colour of your nails','A blood test read by a doctor','Ask the game'],2],
  ['Which cooking habit can add a little iron to food?',['Cooking in a cast-iron pan','Cooking in a non-stick pan','Boiling food twice','Adding extra salt'],0]]},
 helpnow:{t:'Help Now quiz',pass:5,qs:[
  ['Which of these needs a doctor NOW (call 108)?',['Tired after a long day','Chest pain while resting','A mild headache after exams','Sleepy after lunch'],1],
  ['Your friend nearly faints while standing in class. Best first step?',['Give them tea and carry on','Help them lie down and get urgent medical help','Tell them to skip dinner','Wait until next week'],1],
  ['Which kind of breathlessness is a danger sign?',['After running up four floors','After a game of cricket','Breathless even when sitting still','After climbing a hill'],2],
  ['Bleeding during a period soaks a pad every hour for several hours. This means...',['It is normal, wait it out','See a doctor now','Eat more kidney beans tonight','Take a double dose of anything at home'],1],
  ['When you answer yes to a danger sign in LOHA, what happens?',['You lose XP','The game pauses and shows how to get urgent care','Nothing changes','Your streak resets'],1],
  ['India\'s free emergency ambulance number is...',['100','101','108','112 only for fire'],2]]},
 myth:{t:'Myth Busters',pass:5,qs:[
  ['"Men and boys do not get anaemia."',['True','Myth: anyone can get it'],1],
  ['"Eating lots of jaggery alone will fix anaemia."',['True','Myth: get tested and follow your doctor'],1],
  ['"Spinach is so iron-rich that nothing else is needed."',['True','Myth: spinach iron is not taken in easily; mix foods and add vitamin C'],1],
  ['"If you feel better, you can stop your doctor\'s plan early."',['True','Myth: follow the doctor\'s plan and retest date'],1],
  ['"Gooseberry, guava and lemon help your body use iron from plant foods."',['True','Myth'],0],
  ['"Tiredness is always just stress."',['True','Myth: it can be anaemia; a test tells'],1]]},
 mastery:{t:'Thunderbolt Mastery Quiz',pass:7,qs:[
  ['Which plate is the most iron-smart?',['Flattened rice with tea','Kidney beans, pearl millet flatbread and salad with lemon','Plain rice and papad','Bread with jam'],1],
  ['Milk with an iron-rich meal...',['Helps iron a lot','Can reduce how much iron you take in','Has no effect at all','Replaces vitamin C'],1],
  ['Which of these is a vitamin C food?',['Cottage cheese','Guava','Rice','Peanuts'],1],
  ['Besides low iron, which can also cause anaemia?',['Too much water','Low folate or vitamin B12','Eating fruit','Sleeping early'],1],
  ['Worm infections can cause anaemia because they...',['Add iron','Make you lose blood and iron','Improve appetite','Have no link'],1],
  ['You forgot your plan yesterday. What do you do?',['Take double today','Stop the plan','Carry on as advised and ask your doctor or pharmacist if unsure','Wait for symptoms'],2],
  ['Who decides when you retest?',['Your doctor','A friend','The game','No one'],0],
  ['Which of these seeds is especially rich in iron?',['Garden cress seeds','Tapioca pearls','Fennel seeds','Carom seeds'],0]]}};
/* Fact Cards: a fact, then a question that applies it (the answer is not in the fact word for word). */
const FACT=[
 ['Men and teenagers get anaemia too, not only women.','Ravi, 17, is tired and breathless on stairs. What should he do?',['Ignore it: boys do not get anaemia','Get a blood test','Drink more tea'],1],
 ['Vitamin C from lemon, gooseberry, guava or tomato helps your body take in iron from plant foods.','Which dinner is most iron-smart?',['Lentils and rice with tea','Lentils, rice and tomato salad','Rice and papad'],1],
 ['Tea and coffee with meals reduce how much iron you take in.','You love tea. When is the best time for it after lunch at 1 pm?',['1:05 pm','1:30 pm','2:15 pm'],2],
 ['Finger millet, pearl millet, kidney beans, chickpeas and sprouts are iron-rich everyday foods.','Which swap adds the most iron?',['White bread to finger millet flatbread','Rice to more rice','Tea to coffee'],0],
 ['Only a doctor can say what a blood test result means.','A friend says your report looks "fine". You...',['Skip the doctor','Show it to your doctor','Post it online'],1],
 ['Skipping breakfast makes it harder to eat enough iron in a day.','Which breakfast is most iron-smart?',['Just tea','Finger millet pancake with tomato relish','Biscuits'],1],
 ['Iron from meat, fish and eggs is taken in more easily than iron from plants.','For a vegetarian, what makes plant iron work harder?',['Vitamin C foods at the same meal','Tea with the meal','Skipping meals'],0]];
/* Boss and Flash Raid pool: twelve harder questions, four options each. */
const BOSSQ=[
 ['Which drink is best WITH an iron-rich meal?',['Tea','Coffee','Vitamin C pani','Milk'],2],
 ['Which plate packs the most iron?',['Plain rice and curd','Kidney beans with spinach and lemon','Biscuits and tea','Bread and butter'],1],
 ['Which of these means: see a doctor now?',['Sleepy after lunch','A yawn in class','Fainting','Mild hunger'],2],
 ['Tea is best...',['With the meal','Right before the meal','About an hour after the meal','Instead of the meal'],2],
 ['Which food has the most vitamin C?',['Cottage cheese','Gooseberry','Rice','Peanuts'],1],
 ['Which helps your body take in more iron from lentils?',['Soaking or sprouting','Adding tea','Overcooking it twice','Adding sugar'],0],
 ['Which breakfast is iron-smart?',['Just tea','Bread and jam','Finger millet pancake with tomato relish','Nothing'],2],
 ['Your doctor says retest in 8 weeks. You...',['Retest tomorrow','Skip it if you feel fine','Book it for that date','Wait a year'],2],
 ['Craving ice, clay or chalk can be a sign of...',['Low iron','Too much iron','A cold','Nothing'],0],
 ['Heavy periods can lead to anaemia because...',['They add iron','Blood and iron are lost each month','They cause sleep','They have no link'],1],
 ['Which pair works best together for iron?',['Chickpeas and gooseberry relish','Lentils and coffee','Spinach and tea','Kidney beans and milk tea'],0],
 ['Which can cause anaemia besides low iron in food?',['Worm infections','Drinking water','Eating fruit','Exercise'],0]];
const SAFE=['10-minute walk after lunch','Add a green to dinner','Water before tea','Swap biscuits for sesame brittle','Try a new lentils this week'];
const ADVICE=[['none','No follow-up needed'],['visit','Come back for a visit'],['tests','More tests needed'],['plan','A prescribed plan']];
const todayUTC=()=>{const n=new Date();return Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())};
const KEY='loha-play-v2';

/* ---------- state ---------- */
const fresh=()=>({v:2,scr:'intro',introI:0,tab:'forge',name:'',col:'#E0570B',pledge:false,start:todayUTC(),
 P:{gender:'',genderOther:'',dob:'',age:'',height:'',weight:'',diet:[],pName:'',pRel:'',pPhone:'',consent:false,sent:false,approved:false},
 sym:[],symPick:[],symOther:'',records:[],hashes:[],plateQ:{},mealLog:[],aiMode:'',
 day:1,slot:0,xp:0,sxp:0,coins:0,streak:0,best:0,freezes:2,examLeft:0,examUses:2,paused:false,
 T:{},advice:'',path:'',booked:0,bookedRe:0,testDay:0,resultDay:0,askQs:[],prescribed:null,
 plan:{on:false,time:'9 pm',supply:30},cnt:{chai:0,nimbu:0,plate:0,nashta:0,gyaan:0,forge:0,triple:0,thali:0,plan:0,goals:0,energy:0,boss:0,forgeSinceT5:0,early:0},
 d:{plate:false,nashta:false,gyaan:false,bonus:false,meals:{},plan:false,rule:'',gyaanI:0,nashtaAm:false},
 w:{target:3,set:false,forges:0,boss:null,energy:false,family:false,selfCoins:0,fog:0,rule:false,idea:'',ideaWeek:0,thali:0},
 camp:{m:new Date().getMonth(),done:[],finished:0},chai:null,chestIn:4,disc:0,owned:{},equip:'',claims:{},badges:{},inbox:[],unread:0,banner:null,queue:[],
 quiz:null,boss:null,flash:null,sheet:'',codeFor:'',myQuest:'',fame:false,hist:{},pending:[],away:false,comeback:false,campChest:0,mastery:false,masterWin:false,lastRank:0,qtab:'days',ledger:[],earn:{care:[0,0],habit:[0,0],learn:[0,0]}});
let S;try{S=JSON.parse(localStorage.getItem(KEY))||fresh()}catch(e){S=fresh()}
if(!S||S.v!==2)S=fresh();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};

/* ---------- helpers ---------- */
const rankI=(xp=S.xp)=>{let r=0;RANKS.forEach((k,i)=>{if(xp>=k[2])r=i});return r};
const dateOf=(d)=>new Date(S.start+(d-1)*864e5);
const wd=(d=S.day)=>(dateOf(d).getUTCDay()+6)%7;
const week=(d=S.day)=>Math.floor((d-1)/7)+1;
const dLabel=(d=S.day)=>{const t=dateOf(d);return `${DAYS[wd(d)]} ${t.getUTCDate()} ${MONTHS[t.getUTCMonth()]}`};
const done=(t)=>!!S.T[t];
const actDone=(a)=>{const[f,l]=ACTS[a];for(let t=f;t<=l;t++)if(!S.T[t])return false;return true};
const actCount=(a)=>{const[f,l]=ACTS[a];let n=0;for(let t=f;t<=l;t++)if(S.T[t])n++;return n};
const tasksDone=()=>Object.keys(S.T).filter(k=>S.T[k]).length;
const ageNow=()=>{const p=S.P;if(p.dob){const b=new Date(p.dob+'T00:00:00'),n=new Date();let a=n.getFullYear()-b.getFullYear();if(n.getMonth()<b.getMonth()||(n.getMonth()===b.getMonth()&&n.getDate()<b.getDate()))a--;return a}return p.age?+p.age:null};
const junior=()=>{const a=ageNow();return a!==null&&a<18};
const realOpen=()=>done(5);
const seasonTier=()=>Math.min(30,Math.floor(S.sxp/150));
const toasts=[];
const toast=(t)=>{toasts.push(t)};
const iggyLine=(t)=>{S.iggy=t};
const notify=(title,text,kind='care',act)=>{S.inbox.unshift({title,text,kind,when:dLabel()+' · '+SLOTS[S.slot][1]});S.inbox=S.inbox.slice(0,30);S.unread++;S.banner={title,text,kind,act}};
const queue=(m)=>{S.queue.push(m)};
const fog=(n)=>{const before=S.w.fog;S.w.fog=Math.min(100,S.w.fog+n);if(before<100&&S.w.fog>=100)badge('h2')};
