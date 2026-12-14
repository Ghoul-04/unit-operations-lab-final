let state={en:false,steps:[0,0,0,0],done:[],seen:[],scores:{},mock:{ids:[],text:{},sent:false}}
try{Object.assign(state,JSON.parse(localStorage.getItem('ulstudy-1')))}catch{}
const save=()=>{try{localStorage.setItem('ulstudy-1',JSON.stringify(state))}catch{document.querySelector('footer').textContent='الحفظ المحلي غير متاح بهذا المتصفح'}}
let topic=0,page='study',filter=-1,year='all',quiz=null,quizFilter=-1
const tr=(ar,en)=>state.en?en:ar
const icons={
play:'M6 3 21 12 6 21Z',pause:'M8 5V19M16 5V19',again:'M3 11a9 9 0 1 1 2 7M3 4v7h7',expand:'M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5',
search:'M17 17l5 5M19 11a8 8 0 1 1-16 0 8 8 0 1 1 16 0',solve:'M5 3h14v18H5zM8 7h8m-7 5h1m4 0h1m-6 5h1m4 0h1',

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
const sectionNames=()=>[tr('الدراسة','Study'),tr('أسئلة السنوات','Past Papers'),tr('الاختبار','Quiz'),tr('طريقة الحل','Solutions')]
function header(){
let a=['study','papers','quiz','solve']
document.getElementById('header').innerHTML=`<div class="bar"><a href="#study" class="brand" dir="ltr"><img src="logo.svg" alt="" width="40" height="40"><span>Unit<b>Lab</b></span></a>
<nav>${a.map((p,i)=>`<a href="#${p}" class="${(a.includes(page)?page:['expected','mock'].includes(page)?'quiz':'study')===p?'active':''}">${icon(p)}${sectionNames()[i]}</a>`).join('')}</nav>
<button class="lang" onclick="state.en=!state.en;save();render(false)">${icon('globe',19)}${tr('English','العربية')}</button></div>`
}
function home(){
return `${studio()}${shortcuts()}
<div class="row heading"><h2>${tr('تجارب الامتحان','Experiments')}</h2><div class="progress"><span>${tr('تقدّمك','Progress')} <b dir="ltr">${state.done.length} / 4</b></span><progress max="4" value="${state.done.length}"></progress></div></div>
<div class="cards">${topics.map((t,i)=>`<a style="${theme(i)}" class="card" href="#lesson/${i}"><div class="cover"><div class="shadow"></div>${art(i)}<span class="tag" aria-hidden="true">${icon('cube',16)} 3D</span></div>
<div class="cardtext"><div><h3>${title(i)}</h3><span dir="${tr('ltr','rtl')}">${tr(t.en,t.ar)}</span></div><span class="round ${state.done.includes(i)?'done':''}">${icon(state.done.includes(i)?'check':'study')}</span></div></a>`).join('')}</div>
`
}
function crumbs(a,to='study',label=sectionNames()[0]){
return `<div class="crumb"><a href="#${to}">${label}</a> / ${a}</div>`
}
function equations(i){
let t=topics[i]
return `<div class="equations">${t.eq.map(([a,b],k)=>`<div><h3 dir="rtl">${eqNames[i][k]}</h3>${lines([a])}<p dir="rtl">${b}</p></div>`).join('')}</div>
<details><summary>${tr('شلون نشتق القوانين؟','Derivation and calculation notes')}</summary><p dir="rtl">${t.more}</p>${lines(t.derive)}</details>`
}
function lesson(){
let i=topic,t=topics[i],q=[0,4,2,18][i]
return `${crumbs(title(i))}<div class="near">${topics.map((z,j)=>btn('lesson/'+j,title(j),j===i?'selected':'')).join('')}</div><div style="${theme(i)}">
<div class="row"><h1>${title(i)} <small>${tr(t.en,t.ar)}</small></h1>
<button class="mark ${state.done.includes(i)?'primary':''}" onclick="mark()">${icon('check')}${state.done.includes(i)?tr('تمّت المراجعة','Reviewed'):tr('أكملت التجربة','Mark reviewed')}</button></div>
<div class="actions quicklink">${solveLink(i)}${btn("quiz/"+i,icon("quiz")+tr("اختبر نفسك","Quiz"))}${btn("papers/"+i,icon("papers")+tr("الأسئلة","Questions"))}</div><div class="panel intro"><h2>${tr('فكرة التجربة','Aim & principle')}</h2>${pair(t.english,t.aim)}</div>
<div class="panel lab"><div><h2>${tr('الجهاز وخطوات العمل','Apparatus & procedure')}</h2><p>${tr('شغّل المحاكاة أو اختار خطوة. اسحب لتدوير الجهاز.','Play the simulation or select a stage. Drag to rotate.')}</p>
<div class="steps">${t.steps.map(([a,e],j)=>`<button class="step ${state.steps[i]===j?'on':''}" onclick="setStep(${j});if(innerWidth<800)$id('apparatus').scrollIntoView({block:'start'})"><span>${j+1}</span><div>${tr(a,e)}<small>${tr(e,a)}</small></div></button>`).join('')}</div>
<small>${tr('محاكاة توضيحية','Illustrative model. Dimensions and layout are approximate.')}</small></div><div id="apparatus"></div></div>
${how(i)}<div class="panel"><h2>${tr('القوانين والوحدات','Equations & units')}</h2>${equations(i)}</div>
<div class="panel"><h2>${[tr('تركيز الصلب والزمن','Concentration vs time'),tr('حاسبة المناخل','Sieve calculator'),tr('الوزن والزمن','Wet mass vs time'),tr('الموازنة والكفاءة','Balance & efficiency')][i]}</h2>
<div class="worklinks">${workbooks.map(([id,,ar,en],k)=>i===id?btn('solve/'+k,icon('math')+tr(ar,en)):'').join('')}</div>
${i===0||i===2?`<h3>${i===0?'2024 · Q1.2':'2024 · Q3.2'}</h3>${raw(i)}`:''}
<details><summary>${tr('اعرض المثال المحلول والرسم التفاعلي','Show worked example and interactive plot')}</summary>${exhibit(i,['fit','sieve','fit','dist'][i])}</details></div>
${i===2?`<div class="panel"><h2>${tr('رسوم معدل التجفيف','Drying rate plots')} · Q3.1</h2><details><summary>${tr('اعرض العلاقات والفرضيات','Show trends & assumptions')}</summary>${exhibit(i,'trend')}</details></div>`:''}
${applications(i)}<h2>${tr('جرّب تجاوب','Try it first')}</h2>${question(q)}
<div class="actions">${btn('quiz/'+i,icon('quiz')+tr('اختبر نفسك','Topic quiz'),'primary')+btn('papers/'+i,icon('papers')+tr('كل الأسئلة','All questions'))}<button onclick="mark()">${state.done.includes(i)?tr('إلغاء علامة الإكمال','Mark incomplete'):tr('أكملت التجربة','Mark reviewed')}</button></div>
<details><summary>${tr("مصادر التجربة","Sources")}</summary><p class="ref" dir="rtl">${t.source} · ملخّص الامتحان ص ${[3,1,5,7][i]}–${[4,2,6,8][i]} · الدليل الثنائي ص ${["1–4","4–6","6–8","8–10"][i]}</p></details></div>`
}
function mark(){state.done=state.done.includes(topic)?state.done.filter(i=>i!==topic):[...state.done,topic];save();render(false)}
function question(k,mock=false){
let [i,ref,e,a,b,c,r,key,o,ar]=papers[k],m=mockState()
let ans=`<div class="answer"><h3>${tr('الجواب النموذجي','Model answer')}</h3>${pair(b,c)}
${exhibit(i,key)}${[1,3,4,25,28,31,32].includes(k)?solveLink(i):''}<p class="rubric">${tr('معيار المراجعة','Self-check')} · <bdi dir="ltr">${r}</bdi></p></div>`
return `<article class="panel question" style="${theme(i)}">
<div class="meta"><b dir="ltr">${ref}</b><span>${title(i)}</span>${!mock&&state.seen.includes(k)?icon('check',18):''}${expected.includes(k)?tr('متوقّع','Expected'):k>=29?tr('مراجعة','Review'):ref.startsWith('Practice')?tr('تدريب','Practice'):ref.startsWith('Manual')?tr('مناقشة الدليل','Manual'):''}</div>
${!mock&&refs[k]?`<small class="xref" dir="ltr">+ ${refs[k]}</small>`:''}${pair(e,a)}${o?`<div class="options">${o.split(' | ').map((x,j)=>`<div><b>${'ABCD'[j]}</b> <bdi>${ar.split(' | ')[j]}</bdi> · <bdi>${x}</bdi></div>`).join('')}</div>`:''}
${key==='fit'?raw(i):''}${[2,26].includes(k)&&mock&&!m.sent?'<p dir="rtl">ارسم على ورقة، واكتب اتجاه كل منحني والفرضية هنا.</p>':''}
${mock?`<textarea dir="auto" aria-label="${ref}" placeholder="${tr('اكتب جوابك هنا…','Write your answer…')}" oninput="mockState().text[${k}]=this.value;save()" ${m.sent?'readonly':''}>${esc(m.text[k]||'')}</textarea>${m.sent?ans:''}`:
`<details ontoggle="reveal(this,${k})"><summary>${tr('عرض الجواب','Reveal answer')}</summary>${ans}</details>`}</article>`
}
function reveal(el,k){if(el.open&&!state.seen.includes(k)){state.seen.push(k);save();let n=document.getElementById('seen');if(n)n.textContent=state.seen.length}}
const bank=drills.flatMap((a,i)=>a.map(q=>[i,...q]))
function render(up=true){
stopLab();clockT=onLab()?state.steps[topic]:0
if(!onLab())mode3=true
document.documentElement.dir=tr('rtl','ltr');document.documentElement.lang=tr('ar','en')
header()
document.getElementById('main').innerHTML=page==='lesson'?lesson():page==='papers'?paperIndex():page==='quiz'?quizPage():page==='solve'?solvePage():['mock','expected'].includes(page)?examPage():page==='laws'?crumbs(tr('القوانين','Equations'))+`<h1>${tr('ورقة القوانين','Formula sheet')}</h1>`+topics.map((t,i)=>`<div class="panel"><h2><a href="#lesson/${i}">${title(i)}</a></h2>${equations(i)}</div>`).join(''):home()
document.querySelector('footer').innerHTML=`<span dir="ltr">UnitLab · Unit Operations Lab</span><span>${tr('تقدّمك محفوظ على هذا الجهاز','Progress saved on this device')}</span>`
if(onLab())apparatus();else {paint();if($id('scrub')){playLabel();syncStage()}}
if(up)window.scrollTo(0,0)
}
function route(){
let [path,param]=location.hash.slice(1).split('/')
page=path||'study';topic=['0','1','2','3'].includes(param)?+param:0
filter=param===undefined?-1:topic;year='all';quiz=null;spin=pitch=0;magnify=1
if(page==='quiz'&&param){quizFilter=param==='all'?-1:topic;beginMixed(quizFilter)}
else render()
}
window.onhashchange=route
