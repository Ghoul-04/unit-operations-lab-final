const rows=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const lines=a=>a.map(t=>`<div class="eq" dir="ltr">${t}</div>`).join('')
const table=(h,v)=>`<div class="scroll"><table dir="ltr"><thead><tr>${h.map(k=>`<th>${k}</th>`).join('')}</tr></thead><tbody>${v.map(row=>`<tr>${row.map(k=>`<td>${k}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
const points=id=> (id===0?[60,67,84,89,98,110]:[100,80,72,65,60,54]).map((y,i)=>[i*(id===0?30:60),y])
function raw(id){return table(['t (s)',id?'W (g)':'C (mg/L)'],points(id))}
function graph(data,x,y,fit,qual=false){
let X=data.map(i=>i[0]),Y=data.map(i=>i[1]),xmin=Math.min(...X),dx=Math.max(...X)-xmin||1,ymin=Math.min(...Y),dy=Math.max(...Y)-ymin||1
let px=a=>50+266*(a-xmin)/dx,py=b=>167-122*(b-ymin)/dy
let path=(p,color)=>`<polyline fill="none" stroke-linejoin="round" stroke-linecap="round" stroke="${color}" stroke-width="3.3" points="${p.map(([a,b])=>px(a)+','+py(b)).join(' ')}"/>`
return `<svg dir="ltr" class="plot" viewBox="0 0 340 220" role="img" aria-label="${y} vs ${x}" fill="#334767" font-family="Inter,Arial" font-size="14">
${rows(5,i=>`<path d="M46 ${41+i*32}H322" stroke="#d7e1ed"/>`)}
<path d="M46 29V171H324" stroke="#506281" stroke-width="1.6" fill="none"/>
<text x="12" y="19" font-weight="600">${y}</text><text x="186" text-anchor="middle" y="214">${x}</text>
${fit?path(Array.from({length:61},(_,i)=>{let a=xmin+dx*i/60;return [a,fit(a)]}),'#465be3'):path(data,'#465be3')}
${qual?'':data.map(([a,b])=>`<circle cx="${px(a)}" cy="${py(b)}" r="4.7" stroke="white" fill="#0a968c"><title>${a}, ${b}</title></circle><text x="${px(a)}" y="190" text-anchor="middle">${a}</text>`).join('')+rows(3,i=>`<text x="40" y="${py(ymin+i*dy/2)+5}" text-anchor="end">${Number((ymin+i*dy/2).toFixed(1))}</text>`)}
</svg>`
}
function regression(id){
let d=points(id),log=id===2,sum=a=>a.reduce((x,y)=>x+y,0),n=d.length
let data=d.map(([t,w])=>{let y=log?Math.log(w):w;return [t,w,y,t*y,t*t]})
let [X,W,Y,XY,XX]=data[0].map((_,i)=>sum(data.map(r=>r[i])))
let m=(n*XY-X*Y)/(n*XX-X*X),c=(Y-m*X)/n,a=Math.exp(c)
let f=x=>log?x.toFixed(8):x
return `<div class="split"><div><h3>${log?'W = a exp(bt)':'C = mt + c'}</h3>${graph(d,'t (s)',log?'W (g)':'C (mg/L)',t=>log?a*Math.exp(m*t):m*t+c)}
<small>● البيانات المطبوعة بالفيروزي والخط المحسوب بالأزرق</small></div>
<div><h3>${tr('المربعات الصغرى','Least squares')}</h3>
<p dir="ltr">${log?'Use x = t and y = ln(W in grams). The slope s is b and the intercept q is ln a.':'Use x = t and y = C. The slope s is m and the intercept q is c.'}</p><p dir="rtl">${log?'خلّي x هو الزمن وy هو اللوغاريتم الطبيعي للقيمة العددية للوزن بالغرام. الميل b والتقاطع ln a.':'خلّي x هو الزمن وy هو التركيز. نلائم القراءات الستة كلها حتى نقلّل مجموع مربعات أخطاء التركيز.'}</p>
${lines(['s = [nΣxy − Σx Σy] / [nΣx² − (Σx)²]','q = (Σy − s Σx) / n',log?'ln W = 4.54261474 − 0.00192678846 t':'C = 0.331429 t + 59.8095',...log?['a = exp(q) = 93.9361 g','W = 93.9361 exp(−0.00192679 t)']:['m = 0.331429 mg/(L·s)','c = 59.8095 mg/L']])}</div></div>
<details><summary>${tr('جدول الحل والتعويض خطوة بخطوة','Calculation table and substitution')}</summary>
${table(log?['t','W','ln W','t ln W','t²']:['t','C','tC','t²'],data.map(([t,w,y,xy,xx])=>log?[t,w,f(y),f(xy),xx]:[t,w,xy,xx]).concat([log?[X,W,f(Y),f(XY),XX]:[X,Y,XY,XX]]))}
<p dir="ltr">The last row contains column totals. Use unrounded values in the fit.</p><p dir="rtl">السطر الأخير للمجاميع. الأرقام المعروضة مقرّبة فقط، الحساب يستعمل الدقة الكاملة.</p>
${lines([`s = (6 × ${f(XY)} − ${X} × ${f(Y)}) / (6 × ${XX} − ${X}²)`,`s = ${m.toFixed(11)}`,`q = (${f(Y)} − ${X} × s) / 6 = ${c.toFixed(9)}`])}
${log?graph(data.map(r=>[r[0],r[2]]),'t (s)','ln [W / g]',x=>m*x+c):''}
<p dir="rtl">${log?'الورقة اليدوية صحيحة بطريقة التحويل، بس ما كمّلت حساب الثابتين. قيمة a تقدير من كل القراءات، لهذا تختلف عن 100. النموذج للمدى المقاس فقط، وما يصح نمدّه حتى يصير وزن المادة الصلبة صفراً.':'تدقيق الحل اليدوي يعطي نفس المجاميع. التقاطع المكتوب 59.91 ما يطابق التعويض الدقيق. لو قرّبت الميل إلى 0.33 قبل الأوان يطلع 59.9167 تقريباً.'}</p></details>
<label>${tr('جرّب الزمن وشوف التقدير','Explore fitted values')}<input type="range" min="0" max="${X/3}" value="0" data-slope="${m}" data-base="${c}" data-log="${+log}" dir="ltr"></label>
<output dir="ltr">t = 0 s   ·   ${log?'W ≈ 93.94 g':'C ≈ 59.81 mg/L'}</output>`
}
const trends=[['Air humidity Y (kg/kg)','كلما زادت رطوبة الهواء يقل فرق الرطوبة عن السطح، فينخفض المعدل عند ثبات حرارة السطح ومعامل الانتقال.'],['Dry bulb (°C)','رفع درجة البصيلة الجافة مع ثبات الرطوبة المطلقة والجريان يوفّر حرارة أكثر للتبخّر.'],['Wet surface ≈ Tw (°C)','هذا تفسير الرسم اليدوي الصاعد. إذا ارتفعت حرارة السطح المبلل مع ثبات رطوبة الهواء تزيد رطوبة الإشباع على السطح.'],['Air flow (m³/s)','زيادة الجريان تحسّن انتقال الحرارة والكتلة عند ثبات ظروف الدخول، ويضعف الأثر إذا سيطر الانتشار الداخلي.']]
function trend(other=false){
return `<p dir="rtl">رسوم نوعية لفترة المعدل الثابت مع تغيير العامل المذكور. شكل الانحناء تقريبي. المحور العمودي هو الفيض R.</p>
<div class="chartgrid">${trends.map(([x,y],i)=>`<div>${graph([[0,0],[1,.36],[2,.66],[3,.86],[4,1]].map(([a,b])=>[a,i===0||(i===2&&other)?1-b:i===2?Math.pow(a/4,1.5):b]),i===2&&other?'Inlet wet bulb (°C)':x,'R (kg/m²·s)',null,true)}<p dir="rtl">${i===2&&other?'إذا ثبّتنا البصيلة الجافة والضغط وزادت قراءة البصيلة الرطبة للهواء، فالهوا أرطب ومعدل التجفيف ينخفض.':y}</p>${i===2?`<button onclick="this.closest('.trends').innerHTML=trend(${!other})">${other?'ارجع لفرضية الورقة':'ثبّت البصيلة الجافة'}</button>`:''}</div>`).join('')}</div>`
}
function sieve(){
return `<p dir="rtl">مثال تدريبي على عينة 1000 g. وزن أول منخل فارغ 380 g ومحمل 500 g. المحتجز 120 g، يعني 12%. عدّل الكتل الصافية وشوف شلون يتغيّر المار.</p>
<div class="split"><div>${table(['mm','Net (g)','R %','ΣR %','P %'],['2','1','0.5','Pan'].map((a,i)=>[a,`<input type="number" min="0" max="1000" aria-label="${a} net g" value="${[120,320,410,150][i]}" oninput="weigh(this)">`,...['12','44','85','100'].slice(i,i+1).flatMap((t)=>[[12,32,41,15][i],t,100-t])]))}<p dir="rtl" class="check">المجموع 1000 g والاسترجاع 100%.</p></div><div class="curve">${graph([[.5,15],[1,56],[2,88]],'Aperture (mm)','Passing (%)')}</div></div>`
}
function weigh(input){
let el=input.closest('.split'),total=0,res=[],valid=true
el.querySelectorAll('input').forEach((inp,i)=>{
let m=inp.valueAsNumber
if(!(m>=0&&m<=1000))valid=false
total+=m
let p=(1000-total)/10
let cells=inp.closest('tr').cells
;[m/10,total/10,p].forEach((a,j)=>cells[j+2].textContent=valid&&p>=0?+a.toFixed(2):'—')
if(i<3)res.unshift([[2,1,.5][i],p])
})
let ok=valid&&Math.abs(total-1000)<.0001
el.querySelector('.check').textContent=valid?'المجموع '+(+total.toFixed(3))+' g والاسترجاع '+(+(total/10).toFixed(3))+'%.'+(ok?'':' راجع الأوزان. المنحني يحتاج استرجاع كامل.'):'أدخل كتلة من 0 إلى 1000.'
el.querySelector('.curve').innerHTML=ok?graph(res,'Aperture (mm)','Passing (%)'):''
}
function dist(){
return `<p dir="rtl">تدريب توضيحي. عندنا 100 kmol/h، والكسر المولي للإيثانول بالتغذية 0.40 وبالقمة 0.85 وبالقاع 0.10. الناتج 40 بالقمة و60 بالقاع. إذا حسبنا 8 صوانٍ نظرية مقابل 10 فعلية تكون الكفاءة 80%.</p>
${lines(['D = 100(0.40 − 0.10)/(0.85 − 0.10) = 40 kmol/h','B = 100 − 40 = 60 kmol/h','40 = 40(0.85) + 60(0.10)','Eₒ = (8/10) × 100 = 80%'])}
<label>التغذية الافتراضية مع ثبات التراكيب<input dir="ltr" type="range" min="50" max="200" value="100" oninput="this.parentElement.nextElementSibling.value='F = '+this.value+'   ·   D = '+(this.value*.4).toFixed(1)+'   ·   B = '+(this.value*.6).toFixed(1)+' kmol/h'"></label><output dir="ltr">F = 100 · D = 40 · B = 60 kmol/h</output>
<div class="chartgrid">${graph([[1,79],[2,81],[3,84],[4,91],[5,98]],'Tray from top','T (°C)')+graph([[1,.78],[2,.65],[3,.44],[4,.28],[5,.12]],'Tray from top','Liquid ethanol x')}</div><small>بيانات افتراضية لخمس صوانٍ لتوضيح الاتجاه فقط.</small>`
}
const exhibit=(i,k)=>k==='fit'?regression(i):k==='trend'?`<div class="trends">${trend()}</div>`:k==='sieve'?sieve():k==='dist'?dist():''
document.addEventListener('input',e=>{
let {slope,base,log}=e.target.dataset
if(!slope)return
let t=+e.target.value,y=+base+slope*t
e.target.parentNode.nextElementSibling.value=`t = ${t} s   ·   ${+log?'W ≈ '+Math.exp(y).toFixed(2)+' g':'C ≈ '+y.toFixed(2)+' mg/L'}`
})
function diagram(i,s=-1){
let a=topics[i],c=a.color
let parts=[
[`<rect x="133" y="56" width="94" height="153" fill="#82cdff"/><path d="M133 56h94"/>`,
'<path d="M130 25v187h100V25m-112 0h124M110 220h140"/>'+rows(18,j=>`<path d="M130 ${34+10*j}h${j%3?9:17}"/>`),
`<path fill="#eac587" d="M134 208V${[57,57,123,177][s]||117}h92V208z"/>${rows(54,j=>`<circle stroke="none" fill="#ad7225" cx="${145+(j*31%76)}" cy="${203-(j*13%([142,142,76,23][s]||80))}" r="2"/>`)}`,
'<rect x="134" y="191" width="92" height="17" fill="#a77338"/>'],
['<path d="M24 36h96L101 109H56Z" fill="#ad9ad8"/><path d="M42 38l29 57m30-57L86 95M76 109v69h25"/>',
'<circle cx="143" cy="173" r="43" fill="#ced6ed"/>'+rows(7,j=>`<circle cx="${118+j*8}" cy="${184+7*Math.sin(j)}" r="7" fill="#8270b3"/>`)+'<path d="M184 150l24-89h45"/>',
rows(4,j=>`<rect x="217" y="${72+j*27}" width="112" height="24" rx="4" fill="#e6defb"/>${rows(8,k=>`<circle cx="${227+k*13}" cy="${85+j*27}" r="${5-j}" fill="#736398"/>`)}`),
'<path d="M215 184h116v26H215z" fill="#9385cf"/>'],
['<rect x="186" y="31" width="68" height="32" rx="6" fill="#e2eafa"/><path d="M221 63v83"/>',
'<rect x="15" y="94" width="330" height="92" rx="9" fill="#edb674" fill-opacity=".2"/><circle cx="58" cy="139" r="31"/><path d="M51 114l14 50m18-32-50 14m73-27 9 40 9-40 9 40 9-40" stroke="#ef822d" stroke-width="6"/>',
'<path d="M160 70v62m12-62v62" stroke-width="5"/><path d="M268 122h54l-12-8m12 8-12 8"/>',
'<rect x="190" y="143" width="64" height="16" fill="#e3a950"/><path d="M188 138h69M226 131q-9-7 0-19m14 19q-9-7 0-19"/>'],
['<path d="M29 107h98l-14-8m14 8-14 8"/><path d="M27 75h47v62H27z" fill="#a3dcd8"/>','<path d="M176 180v34h133M141 214h35m-32-47v18h-38v29h35" /><rect x="97" y="189" width="55" height="34" rx="14" fill="#ffd1a2"/>','<path d="M174 44V20h103v66h55M277 86v20H209"/><rect x="245" y="33" width="63" height="33" rx="12" fill="#94d4ff"/><path d="M250 48l10 9 12-16 11 16 12-16"/>','<rect x="141" y="36" width="68" height="151" rx="22" fill="#b3ede6"/>'+rows(6,k=>`<path d="M142 ${58+k*21}h66m-${k%2?10:56} 0v12"/>`)]
][i]
return `<svg role="img" aria-label="${a.en}" viewBox="0 0 360 246" stroke="#334869" stroke-width="3" fill="none" stroke-linejoin="round">${parts.map((p,j)=>`<g opacity="${j===s||s<0?1:.54}" style="${j===s?'filter:drop-shadow(0 0 4px '+c+')':''}">${p}</g>`).join('')}</svg>`
}
let mode3=true,spin=0,pitch=0,magnify=1,failed=false
function paint(){
document.querySelectorAll('canvas[data-id]').forEach(el=>{
let id=+el.dataset.id,active=el.hasAttribute('data-step')
if(!window.labRender||failed||active&&!mode3)return
try{labRender(el,id,active?+el.dataset.step:-1,active?spin:0,active?pitch:0,active?magnify:1);el.hidden=false;el.previousElementSibling.hidden=true}
catch(err){failed=true;console.warn('2D fallback',err.message);if(active)apparatus();document.querySelectorAll(".tag").forEach(b=>b.textContent="2D")}
})
}
window.addEventListener('load',paint)
function art(i,s=-1){
return `<div class="drawing">${diagram(i,s)}</div><canvas aria-label="${topics[i].en}" hidden data-id="${i}" ${s>=0?'data-step="'+s+'"':''} width="820" height="560"></canvas>`
}
function apparatus(){
let el=document.getElementById('apparatus')
if(!el)return
let i=topic,s=state.steps[i],t=topics[i],d=mode3&&!failed
let coords=[[[78,69],[28,26],[68,44],[34,78]],[[24,36],[44,26],[69,50],[64,77]],[[64,21],[23,49],[44,30],[62,57]],[[29,58],[46,79],[69,24],[46,40]]][i]
let flat=[[[62,28],[35,20],[37,55],[63,82]],[[20,25],[40,70],[75,45],[76,80]],[[62,19],[15,55],[44,35],[61,62]],[[17,44],[34,83],[77,19],[48,51]]][i]
el.innerHTML=`<div class="scene"><div class="models"><button class="${d?'on':''}" onclick="mode3=true;apparatus()" ${failed?'disabled':''}>3D</button><button class="${!d?'on':''}" onclick="mode3=false;apparatus()">2D</button></div><div dir="ltr" class="viewport" tabindex="0" aria-label="Rotate with arrow keys">${art(i,s)}
${(d?coords:flat).map(([x,y],k)=>`<button class="spot ${s===k?'on':''}" style="left:${x}%;top:${y}%" onclick="setStep(${k})" title="${t.steps[k][1]}" aria-label="${t.steps[k][0]} · ${t.steps[k][1]}">${k+1}</button>`).join('')}</div>
<div class="tools">${d?`<button aria-label="Rotate left" onclick="turn(-.4)">↶</button><button aria-label="Rotate right" onclick="turn(.4)">↷</button><button aria-label="Zoom in" onclick="turn(0,.12)">+</button><button aria-label="Zoom out" onclick="turn(0,-.12)">−</button><button onclick="resetView()">${tr('ضبط','Reset')}</button>`:''}</div></div>
<div class="caption"><strong>${s+1} / 4 · ${t.steps[s][1]}</strong><p dir="rtl">${t.steps[s][2]}</p><p dir="ltr">${t.steps[s][3]}</p><div class="row"><button onclick="setStep(${s-1})" ${s?'':'disabled'}>${tr('السابق','Back')}</button><button class="primary" onclick="setStep(${(s+1)%4})">${s===3?tr('من البداية','Replay'):tr('الخطوة التالية','Next step')}</button></div></div>`
let v=el.querySelector('.viewport'),pt=null
v.onpointerdown=e=>{if(!d||e.target.closest('button'))return;pt=[e.clientX,e.clientY];v.setPointerCapture(e.pointerId)}
v.onpointermove=e=>{if(!pt)return;pitch=Math.min(.68,Math.max(-.49,pitch+(e.clientY-pt[1])*.008));turn((pt[0]-e.clientX)*.012);pt=[e.clientX,e.clientY]}
v.onlostpointercapture=v.onpointercancel=v.onpointerup=()=>pt=null
v.onkeydown=e=>{if(d&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();turn(e.key==='ArrowLeft'?-.25:.25)}}
paint()
}
function turn(a,z=0){spin+=a;magnify=Math.min(1.6,Math.max(.7,magnify+z));document.querySelectorAll('.spot').forEach(el=>el.hidden=!!(spin||pitch||magnify!==1));paint()}
function resetView(){pitch=spin=0;magnify=1;apparatus()}
function setStep(s){state.steps[topic]=s;save();document.querySelectorAll('.step').forEach((b,j)=>b.classList.toggle('on',j===s));resetView()}
