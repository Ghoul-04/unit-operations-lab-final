let state={en:false,steps:[0,0,0,0],done:[],seen:[],scores:{},mock:{ids:[],text:{},sent:false}}
try{Object.assign(state,JSON.parse(localStorage.getItem('ulstudy-1')))}catch{}
const save=()=>{try{localStorage.setItem('ulstudy-1',JSON.stringify(state))}catch{document.querySelector('footer').textContent='الحفظ المحلي غير متاح بهذا المتصفح'}}
let topic=0,page='study',filter=-1,year='all',quiz=null,quizFilter=-1
const tr=(ar,en)=>state.en?en:ar
const icons={
study:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
papers:'M8 3h8l5 5v11q0 2-2 2H8q-2 0-2-2V5q0-2 2-2m7 0v6h6M10 13h7m-7 4h5M3 7v11',
quiz:'M13 2 4 14h7l-1 8 10-13h-8z',
globe:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20',
exam:'M9 5H6a2 2 0 0 0-2 2v13q0 2 2 2h12q2 0 2-2V7q0-2-2-2h-3M9 3h6v4H9zM8 14l3 3 5-6',
math:'M19 5V3H5l8 9-8 9h14v-2',
check:'M5 12l5 5L20 6',
cube:'M12 2 2 7.5v10L12 23l10-5.5v-10zM2 7.5 12 13l10-5.5M12 13v10M7 5l10 5.5',
time:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 6v6l4 2',
bulb:'M8 17q0-2-2-4a7.5 7.5 0 1 1 12 0q-2 2-2 4ZM9 20h6m-5 3h4M12 17v-6l3-2m-3 2-3-2',
book:'M5 3h14v18l-7-5-7 5z',
star:'M12 2Q12 12 2 12q10 0 10 10 0-10 10-10Q12 12 12 2Z'
}
const icon=(k,size=21)=>`<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[k]}"/></svg>`
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const pair=(e,a)=>`<div class="pair"><p dir="rtl" lang="ar">${a}</p><p dir="ltr" lang="en">${e}</p></div>`
const theme=i=>`--tone:${topics[i].color};--wash:${topics[i].bg}`
const title=i=>tr(topics[i].ar,topics[i].en)
const btn=(path,txt,cl='')=>`<a class="btn ${cl}" href="#${path}">${txt}</a>`
const sectionNames=()=>[tr('الدراسة','Study'),tr('أسئلة السنوات','Past Papers'),tr('الاختبار','Quiz')]
function header(){
let a=['study','papers','quiz']
document.getElementById('header').innerHTML=`<div class="bar"><a href="#study" class="brand" dir="ltr"><img src="logo.svg" alt="" width="40" height="40"><span>Unit<b>Lab</b></span></a>
<nav>${a.map((p,i)=>`<a href="#${p}" class="${(a.includes(page)?page:page==='mock'?'quiz':'study')===p?'active':''}">${icon(p)}${sectionNames()[i]}</a>`).join('')}</nav>
<button class="lang" onclick="state.en=!state.en;save();render(false)">${icon('globe',19)}${tr('English','العربية')}</button></div>`
}
function home(){
return `<section class="hero">
<div class="blueprint"></div><div class="copy"><div class="kicker">${tr('الهندسة الكيميائية','Chemical Engineering')} <i></i> ${tr('الامتحان النهائي','Final review')}</div>
<h1>${tr('مختبر الوحدات الصناعية','Unit Operations Lab')}</h1>
<p>${tr('راجع التجارب الأربع، حلّ أسئلة السنوات، واختبر نفسك قبل الامتحان.','Study four experiments, work through past papers and test yourself.')}</p>
<div class="actions">${btn('mock',icon('exam')+tr('محاكاة امتحان 2024','2024 mock final'),'light')+btn('laws',icon('math')+tr('ورقة القوانين','Formula sheet'),'ghost')}</div></div></section>
<div class="row heading"><h2>${tr('تجارب الامتحان','Experiments')}</h2><div class="progress"><span>${tr('تقدّمك','Progress')} <b dir="ltr">${state.done.length} / 4</b></span><progress max="4" value="${state.done.length}"></progress></div></div>
<div class="cards">${topics.map((t,i)=>`<a style="${theme(i)}" class="card" href="#lesson/${i}"><div class="cover"><div class="shadow"></div>${art(i)}<span class="tag" aria-hidden="true">${icon('cube',16)} 3D</span></div>
<div class="cardtext"><div><h3>${title(i)}</h3><span dir="${tr('ltr','rtl')}">${tr(t.en,t.ar)}</span></div><span class="round ${state.done.includes(i)?'done':''}">${icon(state.done.includes(i)?'check':'study')}</span></div></a>`).join('')}</div>
<section class="short"><div class="tile">${icon('quiz',25)}</div><div><h3>${tr('اختبار سريع','Quick quiz')}</h3><span>${tr('12 سؤال من التجارب الأربع مع تصحيح فوري','12 questions across all four experiments with instant feedback')}</span></div>${btn('quiz/all',tr('ابدأ الاختبار','Start quiz'),'primary')}</section>`
}
function crumbs(a,to='study',label=sectionNames()[0]){
return `<div class="crumb"><a href="#${to}">${label}</a> / ${a}</div>`
}
function equations(i){
let t=topics[i]
return `<div class="equations">${t.eq.map(([a,b])=>`<div>${lines([a])}<p dir="rtl">${b}</p></div>`).join('')}</div>
<details><summary>${tr('اشتقاق وملاحظات الحساب','Derivation and calculation notes')}</summary><p dir="rtl">${t.more}</p>${lines(t.derive)}</details>`
}
function lesson(){
let i=topic,t=topics[i],q=[0,4,2,18][i]
return `${crumbs(title(i))}<div class="near">${topics.map((z,j)=>btn('lesson/'+j,title(j),j===i?'selected':'')).join('')}</div><div style="${theme(i)}">
<div class="row"><h1>${title(i)} <small>${tr(t.en,t.ar)}</small></h1>
<button class="mark ${state.done.includes(i)?'primary':''}" onclick="mark()">${icon('check')}${state.done.includes(i)?tr('تمّت المراجعة','Reviewed'):tr('أكملت التجربة','Mark reviewed')}</button></div>
<div class="panel intro"><h2>${tr('فكرة التجربة','Aim & principle')}</h2>${pair(t.english,t.aim)}</div>
<div class="panel lab"><div><h2>${tr('الجهاز وخطوات العمل','Apparatus & procedure')}</h2><p>${tr('اختار خطوة أو اضغط رقم على الجهاز. اسحب حتى تدوّر النموذج.','Select a step or a marker. Drag to rotate the model.')}</p>
<div class="steps">${t.steps.map(([a,e],j)=>`<button class="step ${state.steps[i]===j?'on':''}" onclick="setStep(${j})"><span>${j+1}</span><div>${tr(a,e)}<small>${tr(e,a)}</small></div></button>`).join('')}</div>
<small>${tr('رسم توضيحي، الأبعاد ومواقع الأجزاء تقريبية.','Illustrative model. Dimensions and layout are approximate.')}</small></div><div id="apparatus"></div></div>
<div class="panel"><h2>${tr('القوانين والوحدات','Equations & units')}</h2>${equations(i)}<p class="notice" dir="rtl">${t.note}</p></div>
<div class="panel"><h2>${[tr('تركيز الصلب والزمن','Concentration vs time'),tr('حاسبة المناخل','Sieve calculator'),tr('الوزن والزمن','Wet mass vs time'),tr('الموازنة والكفاءة','Balance & efficiency')][i]}</h2>
${i===0||i===2?`<h3>${i===0?'2024 · Q1.2':'2024 · Q3.2'}</h3>${raw(i)}`:''}
<details><summary>${tr('اعرض المثال المحلول والرسم التفاعلي','Show worked example and interactive plot')}</summary>${exhibit(i,['fit','sieve','fit','dist'][i])}</details></div>
${i===2?`<div class="panel"><h2>${tr('رسوم معدل التجفيف','Drying rate plots')} · Q3.1</h2><details><summary>${tr('اعرض العلاقات والفرضيات','Show trends & assumptions')}</summary>${exhibit(i,'trend')}</details></div>`:''}
<h2>${tr('جرّب تجاوب','Try it first')}</h2>${question(q)}
<div class="actions">${btn('quiz/'+i,icon('quiz')+tr('اختبر نفسك','Topic quiz'),'primary')+btn('papers/'+i,icon('papers')+tr('كل الأسئلة','All questions'))}<button onclick="mark()">${state.done.includes(i)?tr('إلغاء علامة الإكمال','Mark incomplete'):tr('أكملت التجربة','Mark reviewed')}</button></div>
<p class="ref" dir="rtl">${t.source}</p></div>`
}
function mark(){state.done=state.done.includes(topic)?state.done.filter(i=>i!==topic):[...state.done,topic];save();render(false)}
function question(k,mock=false){
let [i,ref,e,a,b,c,r,key,o,ar]=papers[k],m=state.mock
let ans=`<div class="answer"><h3>${tr('الجواب النموذجي','Model answer')}</h3>${pair(b,c)}
${exhibit(i,key)}<p class="rubric">${tr('معيار المراجعة','Self-check')} · <bdi dir="ltr">${r}</bdi></p></div>`
return `<article class="panel question" style="${theme(i)}">
<div class="meta"><b dir="ltr">${ref}</b><span>${title(i)}</span>${!mock&&state.seen.includes(k)?icon('check',18):''}${ref.startsWith('Practice')?tr('تدريب','Practice'):ref.startsWith('Manual')?tr('مناقشة الدليل','Manual'):''}</div>
${pair(e,a)}${o?`<div class="options">${o.split(' | ').map((x,j)=>`<div><b>${'ABCD'[j]}</b> <bdi>${ar.split(' | ')[j]}</bdi> · <bdi>${x}</bdi></div>`).join('')}</div>`:''}
${key==='fit'?raw(i):''}${k===2&&mock&&!m.sent?'<p dir="rtl">ارسم على ورقة، واكتب اتجاه كل منحني والفرضية هنا.</p>':''}
${mock?`<textarea dir="auto" aria-label="${ref}" placeholder="${tr('اكتب جوابك هنا…','Write your answer…')}" oninput="state.mock.text[${k}]=this.value;save()" ${m.sent?'readonly':''}>${esc(m.text[k]||'')}</textarea>${m.sent?ans:''}`:
`<details ontoggle="reveal(this,${k})"><summary>${tr('عرض الجواب','Reveal answer')}</summary>${ans}</details>`}</article>`
}
function reveal(el,k){if(el.open&&!state.seen.includes(k)){state.seen.push(k);save();let n=document.getElementById('seen');if(n)n.textContent=state.seen.length}}
function papersPage(){
let list=papers.map((p,k)=>[p,k]).filter(([[i,r]])=>(filter<0||i===filter)&&(year==='all'||r.startsWith(year)||(year==='Manual'&&r.startsWith('Practice'))))
return `<div class="row"><h1>${sectionNames()[1]}</h1>${btn('mock',icon('exam')+tr('محاكاة 2024','2024 mock'),'primary')}</div>
<p>${tr('راجعت','Reviewed')} <b id="seen">${state.seen.length}</b> ${tr('من','of')} ${papers.length} · ${tr('الأجوبة مقترحة، والتدريب ومناقشة الدليل مميّزة عن أسئلة الامتحان.','Suggested answers. Practice and manual discussions are marked separately.')}</p>
<div class="actions filters">${[-1,0,1,2,3].map(i=>`<button onclick="filter=${i};year='all';render(false)" class="${i===filter?'primary':''}">${i<0?tr('الكل','All'):title(i)}</button>`).join('')}</div>
<div class="actions">${['all','2024','2023','Manual'].map((y,j)=>`<button class="${year===y?'picked':''}" onclick="year='${y}';render(false)">${[tr('كل المصادر','All sources'),'2024','2023',tr('الدليل والتدريب','Manual & practice')][j]}</button>`).join('')}</div>
${list.map(([,k])=>question(k)).join('')||`<p class="panel">${tr('ماكو سؤال لهذا الموضوع بهذا المصدر. جرّب كل المصادر.','No matching questions. Select all sources.')}</p>`}`
}
function mockPage(){
let m=state.mock
return `${crumbs(tr('المحاكاة','Mock final'),'quiz',sectionNames()[2])}<h1>${tr('محاكاة نهائي 2024','2024 mock final')}</h1>
<p>${tr('11 كانون الأول 2024 · الورقة الأصلية تطلب سؤالين من خمسة. اختار سؤالين من الثلاثة الداخلة بامتحانك. كل سؤال بيه فرعين.','11 December 2024 · The paper asks for two of five. Pick two of the three in scope. Answer both parts of each.')}</p>
<div class="actions filters">${[0,2,1].map((i,k)=>`<button onclick="selectMock(${i})" class="${m.ids.includes(i)?'primary':''}" ${m.sent||m.ids.length===2&&!m.ids.includes(i)?'disabled':''}>Q${[1,3,5][k]} · ${title(i)}</button>`).join('')}</div>
${m.sent?`<p class="notice">${tr('تم التسليم. قارن إجابتك بالنموذج ومعيار المراجعة تحت كل فرع. التصحيح ذاتي.','Submitted. Self-mark each part against its model and criteria.')}</p>`:''}
${papers.slice(0,6).map(([i],k)=>m.ids.includes(i)?question(k,true):'').join('')}
${m.sent?`<button class="primary" onclick="state.mock={ids:[],text:{},sent:false};save();render()">${tr('محاولة جديدة','New attempt')}</button>`:`<button class="primary" onclick="state.mock.sent=true;save();render()" ${m.ids.length<2?'disabled':''}>${tr('سلّم وشوف الأجوبة','Submit & reveal')} (${m.ids.length}/2)</button>`}`
}
function selectMock(i){let m=state.mock;m.ids=m.ids.includes(i)?m.ids.filter(j=>j!==i):[...m.ids,i];save();render(false)}
const bank=drills.flatMap((a,i)=>a.map(q=>[i,...q]))
function start(ids,retry=false){quiz={ids,retry,pos:0,wrong:[],answer:null};render()}
function pick(k){
if(quiz.answer!==null)return
quiz.answer=k
let id=quiz.ids[quiz.pos]
if(k!==bank[id][4])quiz.wrong.push(id)
render(false)
}
function quizPage(){
if(!quiz)return `<h1>${tr('اختبر نفسك','Quiz')}</h1><p>${tr('أسئلة تدريبية مع تصحيح مباشر وإعادة الأخطاء.','Practice with instant feedback and retry missed questions.')}</p>
<div class="panel row"><h2>${tr('محاكاة نهائي 2024','2024 mock final')}</h2>${btn('mock',icon('exam')+tr('افتح الامتحان','Open final'),'primary')}</div><div class="quizlist">${[-1,0,1,2,3].map(i=>btn('quiz/'+(i<0?'all':i),`<div>${i<0?tr('كل التجارب','All topics'):title(i)} <small>${i<0?12:3} ${tr('أسئلة','questions')}</small></div> <span>${state.scores[i]||icon('quiz')}</span>`)).join('')}</div>`
let q=quiz,k=q.ids[q.pos],n=q.ids.length
let top=crumbs(tr('تدريب','Practice'),'quiz',sectionNames()[2])
if(k===undefined){
let result=(n-q.wrong.length)+' / '+n
if(!q.retry&&n===(quizFilter===-1?12:3)){state.scores[quizFilter]=result;save()}
return top+`<div class="panel"><h2>${tr('نتيجتك','Score')} <bdi>${result}</bdi></h2><div class="actions">${q.wrong.length?`<button class="primary" onclick="start(quiz.wrong,true)">${tr('أعد الأخطاء','Retry missed')}</button>`:tr('كل الأجوبة صحيحة!','All correct!')}${btn('quiz',tr('اختبار آخر','Another quiz'))}</div></div>`
}
let [i,e,a,options,correct,b,c]=bank[k],answered=q.answer!==null
return top+`<div class="panel quiz"><div class="row"><h2>${title(i)}</h2><bdi>${q.pos+1} / ${n}</bdi></div>${pair(e,a)}
${options.map((x,j)=>`<button class="choice ${answered?j===correct?'right':q.answer===j?'wrong':'':''}" onclick="pick(${j})" ${answered?'disabled':''} dir="ltr">${'ABC'[j]}　${x}${answered&&correct===j?' ✓':''}</button>`).join('')}
${answered?`<div aria-live="polite"><h3>${q.answer===correct?'صحيح · Correct':'راجع الجواب · Incorrect'}</h3>${pair(b,c)}<button class="primary" onclick="quiz.answer=null;quiz.pos++;render()">${q.pos===n-1?tr('النتيجة','Result'):tr('التالي','Next')}</button></div>`:''}</div>`
}
function render(up=true){
document.documentElement.dir=tr('rtl','ltr');document.documentElement.lang=tr('ar','en')
header()
document.getElementById('main').innerHTML=page==='lesson'?lesson():page==='papers'?papersPage():page==='quiz'?quizPage():page==='mock'?mockPage():page==='laws'?crumbs(tr('القوانين','Equations'))+`<h1>${tr('ورقة القوانين','Formula sheet')}</h1>`+topics.map((t,i)=>`<div class="panel"><h2><a href="#lesson/${i}">${title(i)}</a></h2>${equations(i)}</div>`).join(''):home()
document.querySelector('footer').innerHTML=`<span dir="ltr">UnitLab · Unit Operations Lab</span><span>${tr('تقدّمك محفوظ على هذا الجهاز','Progress saved on this device')}</span>`
if(page==='lesson')apparatus();else paint()
if(up)window.scrollTo(0,0)
}
function route(){
let [path,param]=location.hash.slice(1).split('/')
page=path||'study';topic=['0','1','2','3'].includes(param)?+param:0
filter=param===undefined?-1:topic;year='all';quiz=null;spin=pitch=0;magnify=1
if(page==='quiz'&&param){quizFilter=param==='all'?-1:topic;start(bank.map((q,k)=>k).filter(k=>quizFilter<0||bank[k][0]===quizFilter))}
else render()
}
window.onhashchange=route
route()
