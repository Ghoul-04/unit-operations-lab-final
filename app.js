let state={en:false,steps:[0,0,0,0],done:[],seen:[],scores:{}}
try{Object.assign(state,JSON.parse(localStorage.getItem('ulstudy-1')))}catch{}
const save=()=>{try{localStorage.setItem('ulstudy-1',JSON.stringify(state))}catch{document.querySelector('.saved')?.replaceChildren(tr('الحفظ غير متاح','Storage unavailable'))}}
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
<nav>${a.map((p,i)=>`<a href="#${p}" class="${(a.includes(page)?page:page==='expected'?'quiz':page==='laws'?'solve':'study')===p?'active':''}">${icon(p)}${sectionNames()[i]}</a>`).join('')}</nav>
<button class="lang" onclick="state.en=!state.en;save();render(false)">${icon('globe',19)}${tr('English','العربية')}</button></div>`
}
function home(){
return `${studio()}${shortcuts()}
<div class="row heading"><h2>${tr('شرح التجارب','Experiment guides')}</h2><div class="progress"><span>${tr('تقدّمك','Progress')} <b dir="ltr">${state.done.length} / 4</b></span><progress max="4" value="${state.done.length}"></progress></div></div>
<div class="cards">${topics.map((t,i)=>`<a style="${theme(i)}" class="card" href="#lesson/${i}"><div class="cover"><span class="idx" dir="ltr">0${i+1}</span><div class="shadow"></div>${art(i)}<span class="tag" aria-hidden="true">${icon(symbols[i],18)}</span></div>
<div class="cardtext"><div><h3>${title(i)}</h3><span dir="${tr('ltr','rtl')}">${tr(t.en,t.ar)}</span></div><span class="round ${state.done.includes(i)?'done':''}">${state.done.includes(i)?icon('check'):forward()}</span></div></a>`).join('')}</div>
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
const symbols=['drop','grind','wind','column']
Object.assign(icons,{
drop:'M12 2C10 6 4.5 11 4.5 15A7.5 7.5 0 1 0 19.5 15C19.5 11 14 6 12 2ZM8 15q0 3 3 3',
grind:'M2 4h6l3 14H6zM22 4h-6l-3 14h5zM10 21h.5M14 21h.5M12 3v1',
wind:'M3 8h10a3 3 0 1 0-3-3M2 12h17a2.5 2.5 0 1 0-2.5-2.5M4 16h9a3 3 0 1 1-3 3',
column:'M6 22V6a3 3 0 0 1 6 0v16M6 8h6M6 13h6M6 18h6M12 6h7v6m-7 6h7v4M3 22h12',
go:'M19 12H5m7-7-7 7 7 7', next:'M5 12h14m-7-7 7 7-7 7',
down:'M5 9l7 7 7-7', orbit:'M18 12a6 6 0 1 1-12 0 6 6 0 1 1 12 0M8 5c-4 1-7 3-7 5s5 5 11 5 11-2 11-5c0-1-2-3-6-4',
pen:'M4 16 17 3l4 4L8 20l-5 1zM14 6l4 4M12 21h9'
})
const pal=[['#1856c8','#e2f2ff','#76e7ff'],['#7939c0','#f1e6ff','#d7afff'],['#ab4514','#ffeedc','#ffc26f'],['#007462','#d7f8ef','#68f4c7']]
topics.forEach((t,i)=>{[t.color,t.bg]=pal[i]})
const forward=()=>icon(tr('go','next'),19)
const readPair=(a,e)=>`<p lang="${tr('ar','en')}">${tr(a,e)}</p><details class="translate"><summary>${icon('globe',15)}${tr('English','العربية')}</summary><p lang="${tr('en','ar')}" dir="${tr('ltr','rtl')}">${tr(e,a)}</p></details>`
const concept=[
['ليش تنزل الحبيبات؟','Why do particles settle?','الجاذبية تنزّل الحبيبات الأثقل من الماي. كلما تنزل، تكبر الطبقة الصافية فوقها.','كميّة الطين تبقى 1 g. حرّك المؤشّر وقلّل حجم المعلّق حتى تشوف شلون يزيد التركيز.','Keep 1 g of clay. Reduce the suspension volume to see how concentration rises.','حجم المعلّق','Suspension volume',.25,1,.05,.5,'L','التركيز','Concentration','g/L',x=>1/x,'C = 1 g ÷ V'],
['شنو يصير بعد الطحن؟','What happens after grinding?','الحبيبات تصغر، فتصير نسبة أكبر منها قادرة تمر من نفس فتحة المنخل.','من عيّنة وزنها 500 g، غيّر الكتلة اللي بقت على المنخل وشوف نسبتها من العيّنة.','Change the mass held on one sieve out of a 500 g sample.','كتلة المحتجز','Retained mass',0,500,5,125,'g','النسبة المحتجزة','Retained fraction','%',x=>x/5,'Rᵢ = (mᵢ ÷ 500 g) × 100'],
['ليش وزن العيّنة يقل؟','Why does mass fall?','الهواء الحار يزوّد السطح بالحرارة، ويشيل بخار الماي. إذا بقيت كتلة الصلب ثابتة، فرق الوزن هو الماي اللي تبخّر.','بداية التجفيف كان الوزن 100 g وكتلة الصلب الجاف 40 g. غيّر الوزن الحالي حتى تعرف شكد ماي تبخّر.','Start with 100 g including 40 g of dry solid. Change the wet mass to find the water lost.','الوزن الحالي','Current mass',40,100,1,72,'g','الماي المتبخّر','Water lost','g',x=>100-x,'ΔW = 100 g − W'],
['ليش الإيثانول يتركّز بالقمّة؟','Why is the top richer in ethanol?','بخليط التجربة، الإيثانول يتبخّر أسهل من الماي. مع تكرار التبخير والتكثيف يصير البخار الصاعد أغنى بالإيثانول.','إذا تكثّف 60 mol بالدقيقة، غيّر كمية الراجع وشوف شكد يبقى للناتج بالقمّة.','The total condenser gives 60 mol per minute. Vary the reflux to find the distillate flow.','تدفّق الراجع','Reflux flow',0,60,1,20,'mol/min','ناتج القمّة','Distillate','mol/min',x=>60-x,'D = 60 mol/min − L']
]
function showValue(x){
let d=concept[topic]
$id('inValue').textContent=(+x)+' '+d[11]
$id('outValue').textContent=(+d[15](x).toFixed(3))+' '+d[14]
}
function overview(i){
let t=topics[i],d=concept[i],qs=explain[i]
let headings=[['What do we track?','Why does concentration rise?','How can settling be faster?','Which equation applies?'],['How do the machines differ?','What does retained mean?','How do I read the curve?','Which mass is the denominator?'],['How is moisture removed?','Why does the rate change?','Mass or rate?','Which calculation applies?'],['What separates the mixture?','Where does each stream go?','Why is the top cooler?','Which balance applies?']]
return `<div class="conceptGrid">
<section class="brief panel"><h2>${tr(d[0],d[1])}</h2><p>${tr(d[2],t.english)}</p><h3>${icon('bulb',19)}${tr('شنو نقيس بالتجربة؟','Why is the top cooler?')}</h3>${readPair(t.aim,measurement[i])}</section>
<section class="experiment"><h3>${icon('orbit',22)}${tr('جرّب بالأرقام','Try the numbers')}</h3><p>${tr(d[3],d[4])}</p>
<label for="changeX">${tr(d[5],d[6])}<b dir="ltr" id="inValue">${d[10]} ${d[11]}</b></label>
<input dir="ltr" id="changeX" type="range" min="${d[7]}" max="${d[8]}" step="${d[9]}" value="${d[10]}" oninput="showValue(+this.value)">
<div class="numResult"><span>${tr(d[12],d[13])}</span><b id="outValue" dir="ltr">${d[15](d[10])} ${d[14]}</b></div><div class="numFormula" dir="ltr">${d[16]}</div></section></div>
<section class="meaning"><h2>${tr('شلون نفهم النتيجة؟','Reading the result')}</h2><div>${qs.map(([q,a,e],j)=>`<article><span dir="ltr">0${j+1}</span><div><h3>${tr(q,headings[i][j])}</h3>${readPair(a,e)}</div></article>`).join('')}</div>${labFocus(i)}</section>${applications(i)}`
}
const measurement=['Measure interface height over time for the settling velocity, then compare the solids concentrations before and after clarification.','Weigh the solids on each sieve and in the pan to determine how much passes a specified aperture.','Weigh both sample shapes at regular intervals to compare how much water each loses per minute.','Measure tray temperatures and ethanol concentrations. Compare the top and bottom products and the effect of reflux.']
const sections=['idea','lab','math','practice']
const chapter=()=>Math.max(0,sections.indexOf(location.hash.split('/')[2]))
function lesson(){
let i=topic,t=topics[i],part=chapter(),names=state.en?['Concept','Apparatus','Calculations','Practice']:['الفكرة','الجهاز','الحسابات','التدريب']
let path=n=>'lesson/'+i+'/'+sections[n]
let toggle=`<button class="mark ${state.done.includes(i)?'primary':''}" onclick="mark()">${icon('check',18)}${state.done.includes(i)?tr('تمّت المراجعة','Reviewed'):tr('أكملت التجربة','Mark reviewed')}</button>`
return `<div class="lesson" style="${theme(i)};--glow:${pal[i][2]}"><div class="lessonBar"><a href="#study">${icon(tr('next','go'),18)}${tr('التجارب','Experiments')}</a><div class="topicChoice">${icon(symbols[i],19)}<select aria-label="${tr('تغيير التجربة','Select experiment')}" onchange="location.hash='lesson/'+this.value+'/${sections[part]}'">${topics.map((v,k)=>`<option value="${k}" ${i===k?'selected':''}>${title(k)}</option>`).join('')}</select>${icon('down',16)}</div></div>
<div class="banner"><div><span dir="ltr">${tr(t.en,t.ar)}</span><h1>${title(i)} ${state.done.includes(i)?icon('check'):''}</h1></div>
<a class="mini" href="#${path(part===1?0:1)}" aria-label="${names[part===1?0:1]}">${part===1?icon(symbols[i],72):art(i)}</a></div>
<div class="chapters">${names.map((s,j)=>`<a href="#${path(j)}" ${part===j?'aria-current="page"':''}>${icon(['study','cube','solve','quiz'][j],19)}${s}</a>`).join('')}</div>
<div class="chapter">${part===0?overview(i):part===1?labPart(i,t):part===2?mathPart(i):practicePart(i)}</div>
<div class="row nextPart">${part>0?btn(path(part-1),icon(tr('next','go'),18)+names[part-1]):''}${part<3?btn(path(part+1),tr('التالي','Next')+' · '+names[part+1]+forward(),'primary'):toggle}</div>
</div>`
}
function labPart(i,t){
return `<div class="panel lab"><div><h2>${tr('خطوات التجربة','Procedure')}</h2><p>${tr('شغّل التجربة أو اختار خطوة. اسحب حتى تدوّر الجهاز.','Play or select a step. Drag the model to rotate it.')}</p>
<div class="steps">${t.steps.map(([a,e],j)=>`<button class="step ${state.steps[i]===j?'on':''}" onclick="setStep(${j})"><span>${j+1}</span><div>${tr(a,e)}<small>${tr(e,a)}</small></div></button>`).join('')}</div></div><div id="apparatus"></div></div>`
}
function practicePart(i){
return `<div class="row heading"><h2>${tr('جرّب تجاوب','Try it first')}</h2><div class="actions">${btn('quiz/'+i,icon('quiz')+tr('اختبر نفسك','Topic quiz'),'primary')+btn('papers/'+i,icon('papers')+tr('كل الأسئلة','All questions'))}</div></div>${question([0,4,2,18][i])}`
}
function mathPart(i){
return `<section class="panel mathPart"><h2>${tr('طريقة الحل','Worked examples')}</h2>
<div class="worklinks">${workbooks.map(([id,,ar,en],k)=>i===id?btn('solve/'+k,icon('solve')+tr(ar,en)+forward()):'').join('')}</div>
${i===0||i===2?`<h3>${i===0?'2024 · Q1.2':'2024 · Q3.2'}</h3>${raw(i)}`:''}
<details><summary>${tr('اعرض المثال المحلول والرسم التفاعلي','View worked example and interactive plot')}</summary>${exhibit(i,['fit','sieve','fit','dist'][i])}</details>
${i===2?`<details><summary>${tr('رسوم معدل التجفيف','Drying rate plots')} · Q3.1</summary>${exhibit(i,'trend')}</details>`:''}</section>
<div class="panel"><h2>${tr('القوانين والوحدات','Equations & units')}</h2>${equations(i)}</div>`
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
document.getElementById('main').innerHTML=page==='lesson'?lesson():page==='papers'?paperIndex():page==='quiz'?quizPage():page==='solve'?solvePage():page==='expected'?examPage():page==='laws'?crumbs(tr('القوانين','Equations'))+`<h1>${tr('ورقة القوانين','Formula sheet')}</h1>`+topics.map((t,i)=>`<div class="panel" style="${theme(i)}"><h2><a href="#lesson/${i}/math">${title(i)}</a></h2>${equations(i)}</div>`).join(''):home()
document.querySelector('footer').innerHTML=`<span class="saved">${icon('check',15)}${tr('تقدّمك محفوظ على هذا الجهاز','Progress saved on this device')}</span><style>footer{display:flex;flex-direction:row;justify-content:space-between;gap:10px;flex-wrap:wrap;padding-block:18px}footer .footbrand{display:none}.signature{margin-left:0;margin-right:auto;flex-direction:row;gap:6px;padding:6px 11px;background:linear-gradient(115deg,#ede7ff,#e3f5ff);border-radius:12px;border:1px solid #d9dffa}.signature span{font-size:11px;gap:4px}.signature strong{font-size:14px;color:#4330aa}.signature strong:before,.signature strong:after{display:none}.signature svg{width:14px}@media(max-width:420px){footer .saved{display:none}}</style><div class="signature" dir="rtl" lang="ar"><span>${icon('pen',17)}تطوير وتصميم</span><strong>محمد علاء</strong></div><a class="footbrand" href="#study" dir="ltr">Unit<b>Lab</b></a>`
if(onLab())apparatus();else {paint();if($id('scrub')){playLabel();syncStage()}}
document.querySelectorAll('.find button,main>p.panel').forEach(el=>{if(el.textContent.includes('كل المصادر'))el.textContent=el.textContent.replace('كل المصادر','الكل')})
if(up)window.scrollTo(0,0)
}
function route(){
let [path,param]=location.hash.slice(1).split('/')
if(path==='mock'){history.replaceState(null,'','#papers');path='papers'}
page=path||'study';topic=['0','1','2','3'].includes(param)?+param:0
filter=param===undefined?-1:topic;year='all';quiz=null;spin=pitch=0;magnify=1
if(page==='quiz'&&param){quizFilter=param==='all'?-1:topic;beginMixed(quizFilter)}
else render()
}
window.onhashchange=route
