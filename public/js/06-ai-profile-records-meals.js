/* LOHA: Forge Your Iron · 06-ai-profile-records-meals.js · see docs/ and CLAUDE.md */

/* ---------- AI (Claude) adapter: artifact sample capability, or the local server in the Claude Code project ---------- */
const AI={mode:'',s:null};
(async()=>{try{if(window.claude){const s=await claude.use('sample');if(s){AI.s=s;AI.mode='claude';render();return}}}catch(e){}
 try{const r=await fetch('api/health');if(r.ok){const j=await r.json();if(j.ai){AI.mode='server';render()}}}catch(e){}})();
async function askAI(prompt,blobs){
 if(AI.mode==='claude'){const r=await AI.s(prompt,{images:blobs,modelTier:'default'});return parseJSON(r.text)}
 if(AI.mode==='server'){const imgs=await Promise.all(blobs.map(b=>new Promise(ok=>{const fr=new FileReader();fr.onload=()=>ok(fr.result);fr.readAsDataURL(b)})));
  const r=await fetch('api/ai',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({prompt,images:imgs})});if(!r.ok)throw new Error('AI server error');const j=await r.json();return parseJSON(j.text)}
 throw new Error('AI is not available here');
}
const parseJSON=(t)=>{const m=String(t).match(/\{[\s\S]*\}/);if(!m)throw new Error('No JSON in answer');return JSON.parse(m[0])};
async function sha256(buf){try{const h=await crypto.subtle.digest('SHA-256',buf);return [...new Uint8Array(h)].map(b=>b.toString(16).padStart(2,'0')).join('')}catch(e){let x=0;const u=new Uint8Array(buf);for(let i=0;i<u.length;i+=7)x=(x*31+u[i])>>>0;return 'w'+x+'-'+u.length}}
async function toImage(file,max=1280){
 let src;
 if(file.type==='application/pdf'){src=await pdfFirstPage(file)}else{src=await new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=URL.createObjectURL(file)})}
 const sc=Math.min(1,max/Math.max(src.width,src.height));const c=document.createElement('canvas');c.width=Math.round(src.width*sc);c.height=Math.round(src.height*sc);c.getContext('2d').drawImage(src,0,0,c.width,c.height);
 const blob=await new Promise(ok=>c.toBlob(ok,'image/jpeg',.85));
 const t=document.createElement('canvas');const ts=96/Math.max(c.width,c.height);t.width=Math.round(c.width*ts);t.height=Math.round(c.height*ts);t.getContext('2d').drawImage(c,0,0,t.width,t.height);
 return {blob,thumb:t.toDataURL('image/jpeg',.6)};
}
async function pdfFirstPage(file){
 if(!window.pdfjsLib){await new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';s.onload=ok;s.onerror=no;document.head.appendChild(s)});
  pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'}
 const pdf=await pdfjsLib.getDocument({data:await file.arrayBuffer()}).promise;const pg=await pdf.getPage(1);const v=pg.getViewport({scale:1.6});
 const c=document.createElement('canvas');c.width=v.width;c.height=v.height;await pg.render({canvasContext:c.getContext('2d'),viewport:v}).promise;return c;
}
const fmtD=(ms)=>{const d=new Date(ms);return d.getDate()+' '+MONTHS[d.getMonth()]+' '+d.getFullYear()+', '+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
const aiNote=()=>AI.mode?`<span class="rw" style="background:var(--tealt);color:var(--teal)">AI check on</span>`:`<span class="rw" style="background:#F3EEE6;color:var(--mut)">AI check offline</span>`;

/* ---------- personal information ---------- */
/* Height and weight are stored in cm and kg; shown in the unit the player picked, with the other unit alongside. Never scored. */
const cmToFtIn=(cm)=>{const t=(+cm)/2.54;let f=Math.floor(t/12),i=Math.round((t-f*12)*10)/10;if(i>=12){f++;i=0}return [f,i]};
const fmtHeight=(cm)=>{const[f,i]=cmToFtIn(cm);return `${Math.round(+cm)} cm · ${f} ft ${i} in`};
const fmtWeight=(kg)=>`${Math.round(+kg*10)/10} kg · ${Math.round(+kg*2.20462)} lbs`;
sc.profile=()=>{const p=S.P;const a=ageNow();const onb=!S.pledge;
 const ageMsg=a===null?'':a<14?'<b style="color:var(--red)">LOHA is for ages 14 and up.</b> Please ask a doctor about care for younger children.':a<18?'<b style="color:var(--fogk)">Under 18: Junior mode turns on.</b> A parent or guardian gives consent and gets care reminders.':'Adult mode.';
 const mism=p.dob&&p.age&&Math.abs(ageNow()-(+p.age))>0;
 return `${onb?'':`<button class="back" ${A('tab','me')}>‹ Me</button>`}<span class="tag" style="color:var(--emb)">${onb?'TASK T1 · CREATE YOUR LOHAR':'PERSONAL INFORMATION'}</span><h1 class="t">About you</h1>
 <p class="mut" style="margin:0">Private to you${junior()?' and the parent who gives consent':''}. LOHA never shows this to anyone else, and never uses weight or height for scores, rankings or BMI.</p>
 <div class="card" style="display:grid;gap:10px">
 <label><b>Your name</b><input class="f" id="nm" maxlength="30" value="${esc(S.name)}" placeholder="As it appears on your lab report" autocomplete="off" style="margin-top:6px"></label>
 <div><b>Gender</b><div class="g2" style="margin-top:6px">${[['female','Female'],['male','Male'],['na','Prefer not to say'],['other','Other']].map(g=>`<button class="chip ${p.gender===g[0]?'on':''}" ${A('gender',g[0])} aria-pressed="${p.gender===g[0]}">${g[1]}</button>`).join('')}</div>
 ${p.gender==='other'?`<input class="f" id="gOther" maxlength="30" value="${esc(p.genderOther)}" placeholder="How you describe yourself (optional)" style="margin-top:8px">`:''}</div>
 <div class="g2"><label><b>Birthday</b><input class="f" type="date" id="dob" value="${esc(p.dob)}" max="${new Date().toISOString().slice(0,10)}" style="margin-top:6px"></label>
 <label><b>Age</b><input class="f" id="ageIn" inputmode="numeric" maxlength="3" value="${esc(p.dob?String(ageNow()):p.age)}" placeholder="Years" ${p.dob?'readonly':''} style="margin-top:6px"></label></div>
 <div class="mut" id="ageMsg">${ageMsg}${mism?' Your typed age and birthday do not match; we used your birthday.':''}${p.dob?' Age is worked out from your birthday.':''}</div>
 <div><div class="row"><b class="sp">Height</b><span class="mut">optional</span></div><div class="tabs" style="grid-template-columns:1fr 1fr;margin-top:6px">${[['cm','cm'],['ftin','ft + in']].map(u=>`<button class="${(p.hu||'cm')===u[0]?'on':''}" ${A('hu',u[0])} aria-pressed="${(p.hu||'cm')===u[0]}">${u[1]}</button>`).join('')}</div>
 ${(p.hu||'cm')==='cm'?`<input class="f" id="ht" inputmode="decimal" maxlength="5" value="${esc(p.height)}" placeholder="cm, e.g. 160" aria-label="Height in centimetres" style="margin-top:6px">`:`<div class="g2" style="margin-top:6px"><input class="f" id="htFt" inputmode="numeric" maxlength="1" value="${p.height?cmToFtIn(p.height)[0]:''}" placeholder="ft" aria-label="Height, feet"><input class="f" id="htIn" inputmode="decimal" maxlength="4" value="${p.height?cmToFtIn(p.height)[1]:''}" placeholder="in" aria-label="Height, inches"></div>`}
 ${p.height?`<div class="mut" style="margin-top:4px">${fmtHeight(p.height)}</div>`:''}</div>
 <div><div class="row"><b class="sp">Weight</b><span class="mut">optional</span></div><div class="tabs" style="grid-template-columns:1fr 1fr;margin-top:6px">${[['kg','kg'],['lb','lbs']].map(u=>`<button class="${(p.wu||'kg')===u[0]?'on':''}" ${A('wu',u[0])} aria-pressed="${(p.wu||'kg')===u[0]}">${u[1]}</button>`).join('')}</div>
 <input class="f" id="wt" inputmode="decimal" maxlength="5" value="${p.weight?((p.wu||'kg')==='kg'?p.weight:String(Math.round(p.weight*2.20462*10)/10)):''}" placeholder="${(p.wu||'kg')==='kg'?'kg, e.g. 52':'lbs, e.g. 115'}" aria-label="Weight in ${(p.wu||'kg')==='kg'?'kilograms':'pounds'}" style="margin-top:6px">
 ${p.weight?`<div class="mut" style="margin-top:4px">${fmtWeight(p.weight)}</div>`:''}</div>
 <p class="mut" style="margin:0">Height and weight are only kept to share with your doctor if you choose.</p></div>
 ${onb?`<div><b>Your forge colour</b><div class="row" style="margin-top:6px">${['#E0570B','#D93A45','#1F8F85','#5A4E72','#F2B632'].map(c=>`<button ${A('col',c)} aria-label="Colour ${c}" aria-pressed="${S.col===c}" style="width:44px;height:44px;border-radius:50%;border:3px solid ${S.col===c?'#2A2233':'#fff'};background:${c}"></button>`).join('')}</div></div>`:''}
 <button class="btn e" ${A('profileSave')}>${onb?'Continue':'Save'}</button>`};

sc.parent=()=>{const p=S.P;
 return `${S.pledge?`<button class="back" ${A('tab','me')}>‹ Me</button>`:''}<span class="tag" style="color:var(--fogk)">JUNIOR MODE · UNDER 18 · AGE ${ageNow()}</span><h1 class="t">Parent or guardian consent</h1><p class="mut" style="margin:0">Because you are under 18, a parent or guardian approves your account before you play. They help with care steps, not your game.</p>
 <div class="card" style="display:grid;gap:10px"><label><b>Their name</b><input class="f" id="pn" maxlength="30" value="${esc(p.pName)}" autocomplete="off" style="margin-top:6px"></label>
 <div><b>Relationship</b><div class="g3" style="margin-top:6px">${['Mother','Father','Guardian'].map(r=>`<button class="chip ${p.pRel===r?'on':''}" ${A('pRel',r)}>${r}</button>`).join('')}</div></div>
 <label><b>Their mobile number</b><input class="f" id="pp" inputmode="numeric" maxlength="10" value="${esc(p.pPhone)}" placeholder="10 digits" autocomplete="off" style="margin-top:6px"></label></div>
 <div class="card"><b>Parental controls (on in Junior mode)</b>${[['Copy of care reminders','Clinic visits, tests and plan reminders'],['Sees care steps only','Tests, visits and advice; never food logs or quiz scores unless you share'],['Approves every real-world reward','Vouchers and coupons wait for their yes'],['Play limit 20 minutes a day','Game nudges stop at 9 pm; care reminders still come'],['Health records','Your parent can view uploaded reports with you']].map(r=>`<div class="task"><span class="dot" style="background:var(--tealt);color:var(--teal)">✓</span><div class="sp"><b style="font-size:13.5px">${r[0]}</b><div class="mut">${r[1]}</div></div></div>`).join('')}</div>
 ${p.approved?`<div style="background:var(--teal);color:#fff;border-radius:16px;padding:14px;font-weight:800;text-align:center">Consent given by ${esc(p.pName)} (${esc(p.pRel)})</div>${S.pledge?'':`<button class="btn" ${A('go','diet')}>Continue</button>`}`:p.sent?`<div class="card" style="text-align:center"><b>Consent request sent by SMS to ${esc(p.pPhone)}</b><p class="mut" style="margin:4px 0 10px">In real use your parent opens the link, confirms who they are and signs.</p><button class="btn o" ${A('parentOk')}>Parent signed (demo)</button></div>`:`<button class="btn e" ${A('parentSend')}>Send consent request</button>`}`};

sc.diet=()=>{const d=S.P.diet;const onb=!S.pledge;
 return `${onb?'':`<button class="back" ${A('tab','me')}>‹ Me</button>`}<span class="tag" style="color:var(--teal)">YOUR FOOD</span><h1 class="t">How do you eat?</h1><p class="mut" style="margin:0">Pick all that apply. Meal ideas and your Iron Plate menu follow your choices.</p>
 <div class="g2">${DIETS.map(x=>`<button class="chip ${d.includes(x[0])?'on':''}" ${A('diet',x[0])} aria-pressed="${d.includes(x[0])}" style="min-height:52px">${x[1]}</button>`).join('')}</div>
 <div class="card"><b>Iron-smart foods for you</b><p class="mut" style="margin:4px 0 0">${FOOD.filter(f=>dietOk(f,d)).sort((a,b)=>b[4]-a[4]).slice(0,8).map(f=>f[0]).join(' · ')}</p></div>
 <button class="btn e" ${A('dietSave')}>${onb?'Continue':'Save'}</button>`};

sc.symptoms=()=>{const pk=S.symPick;const list=SYMPTOMS.filter(s=>s!=='Heavy periods'||S.P.gender!=='male');const onb=!S.pledge;const last=S.sym[S.sym.length-1];
 return `${onb?'':`<button class="back" ${A('tab','me')}>‹ Me</button>`}<span class="tag" style="color:var(--fogk)">SYMPTOM CHECK${onb?'':' · CHECK-IN'}</span><h1 class="t">How have you been feeling?</h1><p class="mut" style="margin:0">Pick as many as apply in the last two weeks. This does not diagnose anything; it helps you and your doctor talk.</p>
 <div style="display:flex;flex-wrap:wrap;gap:8px">${list.map(s=>`<button class="chip ${pk.includes(s)?'on':''}" ${A('sym',s)} aria-pressed="${pk.includes(s)}">${pk.includes(s)?'✓ ':''}${s}</button>`).join('')}</div>
 <label><b>Anything else?</b><input class="f" id="symO" maxlength="80" value="${esc(S.symOther)}" placeholder="Describe it in your words" style="margin-top:6px"></label>
 <div class="card" style="background:var(--fogt);border:none;font-size:13px">${pk.length?`You picked ${pk.length}. Some of these can come from low iron, and many have other causes. <b>Only a blood test and a doctor can tell.</b>`:'Feeling fine is useful to know too. Anaemia often has no clear signs, so a test is still worth it.'} Chest pain, fainting or breathlessness at rest? Use Help Now.</div>
 ${last&&!onb?`<p class="mut" style="margin:0">Last check-in: day ${last.day}, ${last.list.length} signs.</p>`:''}
 <button class="btn e" ${A('symSave')}>${onb?'Continue':'Save check-in'}</button>${onb?'':`<button class="btn o" ${A('go','help')}>Help Now</button>`}`};

/* ---------- health records ---------- */
sc.records=()=>{const purpose=S.recFor;
 return `<button class="back" ${A(purpose?'go':'tab',purpose?'care':'me')}>‹ ${purpose?'Care Quest':'Me'}</button><div class="row"><h1 class="t sp">Health records</h1>${aiNote()}</div>
 <p class="mut" style="margin:0">Upload a photo, screenshot or PDF of a lab report or your medical history. The check looks only at whose report it is, when it was made and whether it is a lab report. <b>LOHA never reads or interprets your results.</b></p>
 ${purpose?`<div class="card" style="background:var(--redt);border:none;font-size:13px"><b>For task T${purpose}:</b> upload your ${purpose==='4'?'new lab report':'retest report'}. It must carry your name and be dated within the last 30 days${purpose==='18'?', after your first test':''}.</div>`:''}
 <div class="card"><b>Add a file</b><div class="g2" style="margin-top:8px"><label class="btn e sm" style="display:grid;place-items:center;width:100%">Lab report<input type="file" id="upReport" accept="image/*,application/pdf" style="position:absolute;width:1px;height:1px;opacity:0"></label><label class="btn o sm" style="display:grid;place-items:center;width:100%">Medical history<input type="file" id="upHistory" accept="image/*,application/pdf" style="position:absolute;width:1px;height:1px;opacity:0"></label></div>
 <p class="mut" style="margin:8px 0 0">Prototype: files stay in this browser; only a small preview is kept. The AI check sends the image to Claude for this one check.</p></div>
 ${S.busy?`<div class="card row"><span class="flame">${fl('#E0570B',1)}</span><b class="sp">${esc(S.busy)}</b></div>`:''}
 ${S.records.slice().reverse().map(r=>{const v=r.status;const col=v==='verified'?'var(--teal)':v==='history'?'var(--fogk)':v==='rejected'?'var(--red)':'var(--goldk)';const lab={verified:'Verified new report',history:'Medical history (older)',review:'Needs review',rejected:'Not accepted',offline:'Saved · AI check offline'}[v]||v;
  return `<div class="card" style="display:grid;gap:8px"><div class="row">${r.thumb?`<img src="${r.thumb}" alt="" style="width:56px;height:56px;object-fit:cover;border-radius:12px;border:1px solid var(--line)">`:''}<div class="sp"><b style="font-size:13.5px">${esc(r.name)}</b><div class="mut" style="font-size:11.5px">${r.kind==='history'?'History':'Lab report'} · uploaded ${fmtD(r.up)} · file dated ${fmtD(r.mod)}</div></div><span class="rw" style="color:${col};background:#fff;border:1px solid ${col}">${lab}</span></div>
  ${r.ai?`<div style="font-size:12.5px;background:var(--cream);border-radius:12px;padding:10px;display:grid;gap:3px">${[['Document',r.ai.document_type],['Name on report',r.ai.patient_name],['Collected',r.ai.collection_date],['Reported',r.ai.report_date],['Lab or clinic',r.ai.lab_name]].filter(x=>x[1]).map(x=>`<div><span class="mut">${x[0]}:</span> ${esc(x[1])}</div>`).join('')}${(r.why||[]).map(w=>`<div style="color:${col}">• ${esc(w)}</div>`).join('')}</div>`:(r.why||[]).map(w=>`<div class="mut">• ${esc(w)}</div>`).join('')}</div>`}).join('')||'<p class="mut">No files yet.</p>'}`};

async function handleUpload(file,kind){
 if(!file)return;if(file.size>15e6){toast('That file is over 15 MB');render();return}
 S.busy='Checking '+file.name+'…';render();
 const rec={id:Date.now(),kind,name:file.name.slice(0,60),up:Date.now(),mod:file.lastModified||Date.now(),why:[],status:'review'};
 try{
  const buf=await file.arrayBuffer();const h=await sha256(buf);
  if(S.hashes.includes(h)){rec.status='rejected';rec.why.push('This exact file was already uploaded. Each file counts once.');finishUpload(rec);return}
  S.hashes.push(h);
  const img=await toImage(file);rec.thumb=img.thumb;
  if(!AI.mode){rec.status='offline';rec.why.push('Saved. The AI check runs when Claude is available; your care team can verify it with a code.');finishUpload(rec);return}
  const p=S.P;const prompt=`You check uploaded health documents for an anaemia-care app. Look at the image and answer with JSON only.
Never report, read out or interpret any test values, results, ranges or diagnoses. Extract identity and dates only.
Today's date: ${new Date().toISOString().slice(0,10)}. The app user: name "${S.name}", age ${ageNow()}, gender ${p.gender||'not given'}${p.dob?', birthday '+p.dob:''}.
Return: {"is_medical_document":bool,"document_type":"lab report|prescription|discharge summary|other|not medical","patient_name":string|null,"patient_age":string|null,"patient_gender":string|null,"collection_date":"YYYY-MM-DD"|null,"report_date":"YYYY-MM-DD HH:MM"|null,"lab_name":string|null,"name_matches_user":bool|null,"age_or_gender_conflict":bool,"signs_of_editing":bool,"editing_notes":string|null}`;
  const j=await askAI(prompt,[img.blob]);rec.ai=j;
  const d=j.collection_date||((j.report_date||'').slice(0,10))||null;const dt=d?Date.parse(d+'T00:00:00'):NaN;const ageDays=isNaN(dt)?null:Math.floor((Date.now()-dt)/864e5);
  if(!j.is_medical_document||j.document_type==='not medical'){rec.status='rejected';rec.why.push('This does not look like a medical document.')}
  else if(j.name_matches_user===false){rec.status='rejected';rec.why.push('The name on the report does not match your profile. Only your own reports can be used.')}
  else if(j.signs_of_editing){rec.status='review';rec.why.push('Possible editing found'+(j.editing_notes?': '+j.editing_notes:'')+'. Your care team will check it with a code.')}
  else if(j.age_or_gender_conflict){rec.status='review';rec.why.push('Age or gender on the report differs from your profile.')}
  else if(ageDays===null){rec.status='review';rec.why.push('No date found on the document.')}
  else if(ageDays<0){rec.status='rejected';rec.why.push('The date is in the future.')}
  else if(kind==='history'||ageDays>30){rec.status='history';rec.why.push(`Dated ${d}: ${ageDays} days ago. Saved as medical history, not as a new test.`)}
  else if(kind==='report'&&done(4)&&!(done(17)&&!done(18))){rec.status='history';rec.why.push(`Your own report, dated ${d}. Saved to your records.`)}
  else if(kind==='report'&&done(17)&&!done(18)&&!(dt>(S.firstTest||0))){rec.status='review';rec.why.push('This is not newer than your first test, so it cannot count as the retest.')}
  else{rec.status='verified';rec.why.push(`Your own report, dated ${d} (${ageDays} days ago).`)}
  if(rec.status==='verified'&&kind==='report'){
   if(!done(4)&&done(3)){S.firstTest=dt;task(4);S.testDay=S.day;S.resultDay=S.day+1;gain(300,30,{why:['Blood test (verified report)','care']});rec.why.push('Task T4 done: test verified by report.');iggyLine('Report verified! Your doctor will explain it; record their advice next.')}
   else if(done(17)&&!done(18)&&dt>(S.firstTest||0)){task(18);gain(300,30,{why:['Retest (verified report)','care']});rec.why.push('Task T18 done: retest verified by report.')}
  }
 }catch(e){rec.status='offline';rec.why.push('Could not run the check ('+(e.message||'error')+'). Saved; try again later.')}
 finishUpload(rec);
}
function finishUpload(r){S.records.push(r);S.records=S.records.slice(-20);S.busy='';checkAll();toast(r.status==='verified'?'Report verified':r.status==='history'?'Saved to medical history':r.status==='rejected'?'Upload not accepted':'Saved for review');render()}

/* ---------- Iron Plate builder, recipes and food photo ---------- */
const plateTot=(q)=>{let p=0,c=0,fe=0;Object.entries(q).forEach(([n,k])=>{const f=FOOD.find(x=>x[0]===n);if(f){p+=f[2]*k;c+=f[3]*k;fe+=f[4]*k}});return{p:Math.round(p),c:Math.round(c),fe:Math.round(fe*10)/10}};
function plateHTML(){const q=S.plateQ;const t=plateTot(q);const list=FOOD.filter(f=>dietOk(f,S.P.diet));
 return `<p class="mut" style="margin:4px 0 8px">Showing foods for: ${S.P.diet.length?S.P.diet.map(d=>DIETS.find(x=>x[0]===d)[1]).join(', '):'all diets'} · <button class="back" style="display:inline;min-height:0;color:var(--emb)" ${A('go','diet')}>change</button></p>
 <div class="g2"><label class="btn sm" style="display:grid;place-items:center;width:100%;background:var(--teal)">Snap my plate<input type="file" id="upMeal" accept="image/*" capture="environment" style="position:absolute;width:1px;height:1px;opacity:0"></label><button class="btn o sm" style="width:100%" ${A('go','recipes')}>Meals I can make</button></div>
 ${S.busy?`<div class="row" style="margin-top:8px"><span class="flame">${fl('#E0570B',1)}</span><b class="sp">${esc(S.busy)}</b></div>`:''}
 ${S.photo?photoHTML():''}
 <div style="display:grid;gap:6px;margin-top:10px;max-height:260px;overflow:auto">${list.map(f=>{const k=q[f[0]]||0;return `<div class="row" style="border:1.5px solid ${k?'var(--emb)':'var(--line)'};border-radius:14px;padding:6px 8px;background:${k?'var(--embt)':'#fff'}"><div class="sp"><b style="font-size:13px">${f[0]}</b><div class="mut" style="font-size:11px">${f[1]} · iron ${f[4]} mg</div></div><button class="chip" style="width:38px;min-height:38px;padding:0" ${A('pq',f[0]+'|-1')} aria-label="Less ${f[0]}">−</button><b style="width:18px;text-align:center">${k}</b><button class="chip" style="width:38px;min-height:38px;padding:0" ${A('pq',f[0]+'|1')} aria-label="More ${f[0]}">+</button></div>`}).join('')}</div>
 <div class="g3" style="margin-top:10px">${[['Iron',t.fe+' mg','var(--red)'],['Protein',t.p+' g','var(--emb)'],['Carbs',t.c+' g','var(--goldk)']].map(x=>`<div style="background:var(--cream);border-radius:12px;padding:8px;text-align:center"><b style="color:${x[2]};font-size:17px">${x[1]}</b><div class="mut" style="font-size:11px">${x[0]}</div></div>`).join('')}</div>
 <p class="mut" style="margin:6px 0 0;font-size:11.5px">Approximate values. LOHA only adds foods; it never counts calories or sets limits.</p>
 <button class="btn sm" style="margin-top:8px;width:100%" ${A('plate')} ${Object.values(q).some(x=>x>0)?'':'disabled'}>Log my plate</button>`}
function photoHTML(){const p=S.photo;if(p.err)return `<div class="card" style="margin-top:8px;font-size:13px">${esc(p.err)}</div>`;
 return `<div class="card" style="margin-top:8px;display:grid;gap:6px;background:var(--tealt);border:none"><div class="row">${p.thumb?`<img src="${p.thumb}" alt="" style="width:56px;height:56px;border-radius:12px;object-fit:cover">`:''}<div class="sp"><b>AI sees: ${esc((p.items||[]).map(i=>i.name+(i.grams?' ('+i.grams+' g)':'')).join(', ')||'no food')}</b><div class="mut" style="font-size:12px">Estimate: iron ${esc(p.iron_mg??'?')} mg · protein ${esc(p.protein_g??'?')} g · carbs ${esc(p.carbs_g??'?')} g</div></div></div>
 ${p.tea_or_coffee?`<div style="font-size:12.5px;color:var(--red)">Tea or coffee spotted with the meal: start a Chai Countdown and enjoy it an hour later.</div>`:''}${p.diet_conflicts&&p.diet_conflicts.length?`<div style="font-size:12.5px;color:var(--red)">Not in your diet: ${esc(p.diet_conflicts.join(', '))}</div>`:''}${p.tip?`<div style="font-size:12.5px">${esc(p.tip)}</div>`:''}
 ${p.is_food?`<button class="btn sm" style="width:100%" ${A('photoLog')}>Looks right · log this plate</button>`:''}</div>`}
async function handleMealPhoto(file){
 if(!file)return;S.busy='Looking at your plate…';S.photo=null;render();
 try{const buf=await file.arrayBuffer();const h=await sha256(buf);if(S.hashes.includes(h)){S.photo={err:'This photo was already used. Snap a fresh one of this meal.'};S.busy='';render();return}
  const img=await toImage(file,1024);
  if(!AI.mode){S.photo={err:'The AI photo check is offline here. Pick your foods below instead.'};S.busy='';render();return}
  const diet=S.P.diet.map(d=>DIETS.find(x=>x[0]===d)[1]).join(', ')||'no restrictions';
  const j=await askAI(`You estimate nutrients from a meal photo for an iron-smart eating game in India. Answer with JSON only. Never mention calories, weight loss or limits.
The user's diet: ${diet}. Identify each food, estimate its portion in grams, and estimate totals for the plate.
Return: {"is_food":bool,"items":[{"name":string,"grams":number}],"iron_mg":number,"protein_g":number,"carbs_g":number,"has_vitamin_c_food":bool,"tea_or_coffee":bool,"diet_conflicts":[string],"tip":"one friendly sentence on adding iron or vitamin C"}`,[img.blob]);
  S.hashes.push(h);S.photo={...j,thumb:img.thumb,hash:h};
 }catch(e){S.photo={err:'Could not check the photo ('+(e.message||'error')+'). Pick your foods below.'}}
 S.busy='';render();
}
sc.recipes=()=>{const d=S.P.diet;const list=RECIPES.filter(r=>{const t=r[3].split(' ');return dietOk([0,0,0,0,0,r[3]],d)});
 return `<button class="back" ${A('go','meal')}>‹ Power Hour</button><h1 class="t">Meals you can make</h1><p class="mut" style="margin:0">Filtered for ${d.length?d.map(x=>DIETS.find(y=>y[0]===x)[1]).join(', '):'all diets'}. Tap one to put it on your plate.</p>
 ${list.map((r,i)=>{const q={};r[1].forEach(n=>q[n]=1);const t=plateTot(q);return `<button class="qcard" style="background:#fff;border:1px solid var(--line)" ${A('recipe',RECIPES.indexOf(r))}><span class="ic" style="background:var(--redt);color:var(--red);font-size:12px">${t.fe}<br>mg</span><span class="sp"><b>${r[0]}</b><br><span class="mut">${r[1].join(' · ')} · ${r[4]} min</span><br><span style="font-size:12px;color:var(--teal)">${r[2]}</span></span></button>`}).join('')||'<p class="mut">No matches. Try changing your diet choices.</p>'}`};

/* ---------- 90-day programme ---------- */
function programHTML(){const d=S.day;const ph=[['Days 1 to 14','Spot It','Get tested and record the advice','Helmet',[1,5]],['Days 15 to 45','Treat It','Follow-up visit and plan, if advised','Chestplate',[6,10]],['Days 1 to 90','Fuel It','Iron-smart meals, every day','Gauntlets',[11,16]],['Days 60 to 90','Beat It','Retest on the doctor\'s date, then Armour Day','Shield',[17,20]]];
 const exp=d<=14?0:d<=45?1:2;const doneN=tasksDone();const sugg=Math.min(20,Math.round(d/90*20));
 return `<div class="card" style="background:var(--ink);color:#fff;border:none"><span class="tag" style="color:var(--gold)">YOUR 90-DAY PROGRAMME · SELF-PACED</span><div style="font-size:26px;font-weight:800">Day ${Math.min(d,90)} of 90${d>90?' · day '+d:''}</div><div class="bar" style="background:rgba(255,255,255,.15);margin-top:8px"><i style="width:${Math.min(100,d/90*100)}%"></i></div>
 <div style="font-size:12.5px;color:#D8D0E2;margin-top:6px">${doneN>=sugg?'You are on pace or ahead.':'Suggested pace: '+sugg+' tasks by now; you have '+doneN+'.'} No deadlines: care steps follow your doctor's dates, and you can go faster or slower.</div></div>
 ${ph.map((p,i)=>{const n=p[4][1]-p[4][0]+1,c=actCount(i);return `<div class="card row" style="border:2px solid ${i===exp&&!actDone(i)?'var(--emb)':'var(--line)'}"><span style="opacity:${actDone(i)?1:.5}">${piece(PIECES[i][0],actDone(i),46)}</span><div class="sp"><span class="tag" style="color:var(--mut)">${p[0]}</span><b style="display:block">Act ${i+1}: ${p[1]} · ${p[3]}</b><span class="mut">${p[2]}</span><div class="bar" style="margin-top:6px;height:7px"><i style="width:${c/n*100}%"></i></div></div><b>${c}/${n}</b></div>`}).join('')}
 <p class="mut" style="margin:0">The Season Pass runs alongside the 90 days. After Armour Day, keep going at your own pace; Armour Renewal brings a check-in at your doctor's next date.</p>`}

/* ---------- actions ---------- */
const readProfile=()=>{const v=(id)=>{const e=document.getElementById(id);return e?e.value.trim():null};const n=v('nm');if(n!==null)S.name=n;const P=S.P;
 const d=v('dob');if(d!==null)P.dob=d;const a=v('ageIn');if(a!==null&&!P.dob)P.age=a.replace(/\D/g,'');const num=(x)=>{const n=parseFloat(String(x).replace(/[^\d.]/g,''));return isNaN(n)?null:n};
 const h=v('ht');if(h!==null){const n=num(h);P.height=n===null?'':String(Math.round(n*10)/10)}
 const hf=v('htFt'),hi=v('htIn');if(hf!==null||hi!==null){const f=num(hf),i=num(hi);P.height=(f===null&&i===null)?'':String(Math.round(((f||0)*12+(i||0))*2.54*10)/10)}
 const w=v('wt');if(w!==null){const n=num(w);P.weight=n===null?'':String(Math.round((P.wu==='lb'?n/2.20462:n)*10)/10)}const g=v('gOther');if(g!==null)P.genderOther=g;
 const pn=v('pn');if(pn!==null)P.pName=pn;const pp=v('pp');if(pp!==null)P.pPhone=pp.replace(/\D/g,'');const so=v('symO');if(so!==null)S.symOther=so};
const H2={
 gender:v=>{readProfile();S.P.gender=v},hu:v=>{readProfile();S.P.hu=v},wu:v=>{readProfile();S.P.wu=v},col:v=>{readProfile();S.col=v},
 profileSave:()=>{readProfile();const a=ageNow();if(!S.name){toast('Add your name');return}if(!S.P.gender){toast('Choose an option for gender');return}if(a===null||isNaN(a)){toast('Add your birthday or age');return}if(a<14){toast('LOHA is for ages 14 and up');return}if(a>110){toast('Check your age');return}
  if(!S.pledge){go(junior()?'parent':'diet')}else{toast('Saved');if(junior()&&!S.P.approved)go('parent');else S.tab='me',go('me')}},
 pRel:v=>{readProfile();S.P.pRel=v},
 parentSend:()=>{readProfile();const p=S.P;if(!p.pName||!p.pRel||p.pPhone.length<10){toast('Add their name, relationship and 10-digit number');return}p.sent=true},
 parentOk:()=>{S.P.approved=true;S.P.consent=true;toast('Consent recorded')},
 diet:v=>{const d=S.P.diet;if(d.includes(v))S.P.diet=d.filter(x=>x!==v);else{let n=d.concat(v);const base=['v','n','e','vg'];if(base.includes(v))n=n.filter(x=>!base.includes(x)||x===v);S.P.diet=n}},
 dietSave:()=>{if(!S.pledge)go('symptoms');else{toast('Saved');S.tab='me';go('me')}},
 sym:v=>{readProfile();S.symPick=S.symPick.includes(v)?S.symPick.filter(x=>x!==v):S.symPick.concat(v)},
 symSave:()=>{readProfile();S.sym.push({day:S.day,list:S.symPick.slice(),other:S.symOther});if(!S.pledge){go('pledge')}else{if(!S.w.energy){S.w.energy=true;S.cnt.energy++;gain(10,0)}toast('Check-in saved privately');S.tab='me';go('me')}},
 recs:v=>{S.recFor=v||'';go('records')},
 pq:v=>{const[n,k]=v.split('|');const q=S.plateQ;q[n]=Math.max(0,Math.min(5,(q[n]||0)+ +k));if(!q[n])delete q[n]},
 recipe:v=>{const r=RECIPES[+v];S.plateQ={};r[1].forEach(n=>S.plateQ[n]=1);S.recipeTip=r[2];go('meal')},
 photoLog:()=>{const p=S.photo;if(!p)return;S.plateQ={};S.photoPlate={items:(p.items||[]).map(i=>i.name),fe:p.iron_mg,pr:p.protein_g,cb:p.carbs_g};H.plate();S.photo=null},
};
document.addEventListener('change',e=>{const id=e.target.id;const f=e.target.files&&e.target.files[0];
 if(id==='upReport')handleUpload(f,'report');if(id==='upHistory')handleUpload(f,'history');if(id==='upMeal')handleMealPhoto(f);
 if(id==='dob'){S.P.dob=e.target.value;readProfile();render()}});
document.addEventListener('input',e=>{if(e.target.id==='ageIn'&&!S.P.dob){S.P.age=e.target.value.replace(/\D/g,'');const a=+S.P.age;const m=document.getElementById('ageMsg');if(m)m.innerHTML=!S.P.age?'':a<14?'<b style="color:var(--red)">LOHA is for ages 14 and up.</b>':a<18?'<b style="color:var(--fogk)">Under 18: Junior mode turns on.</b> A parent or guardian gives consent.':'Adult mode.'}});
