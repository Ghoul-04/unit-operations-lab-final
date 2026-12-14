// Source-specific additions. Existing 2023/2024 indices stay stable for saved progress.
const extra=[
[0,'Guide · Q1.1 · p.12','What affects sedimentation efficiency? How is an economical alum dose selected for settling?','شنو العوامل المؤثرة بكفاءة الترسيب؟ وشلون نختار جرعة الشب المناسبة؟','Particle size, density difference, viscosity, temperature, solids loading, pH, floc formation and available settling time matter. Compare equal samples with increasing alum doses. Mix rapidly to disperse, gently to grow flocs, then settle undisturbed. Compare residual turbidity at the same time. Choose the lowest dose meeting the clarity target.','نذكر حجم الجسيمات وفرق الكثافة واللزوجة والحرارة والتركيز ودرجة الحموضة والتلبيد وزمن الترسيب. نقارن عينات متساوية بجرعات متزايدة، نخلط بسرعة للتوزيع وببطء للتلبيد ونتركها تترسب. نقيس العكورة بنفس الوقت ونختار أقل جرعة تحقق الصفاء المطلوب.','Factors, sequence, decision • العوامل والترتيب ومعيار الاختيار'],
[1,'Guide · Q2.1 · p.13','Why does uniform size matter in industry? Name the three energy laws and the forces and breakage mechanisms in a ball mill.','ليش تجانس الحجم مهم صناعياً؟ اذكر قوانين الطاقة الثلاثة والقوى وآليات الكسر بمطحنة الكرات.','A narrow distribution limits segregation and improves consistency of dissolution and heat transfer. The laws are Kick, Rittinger and Bond. Gravity and centrifugal effects govern ball motion. Impact and attrition break particles.','تقارب الأحجام يقلّل الانفصال ويحسّن تجانس الذوبان وانتقال الحرارة. القوانين كِك وريتنغر وبوند. حركة الكرات ترتبط بالجاذبية والطرد المركزي، والكسر يصير بالصدم والسحج.','Example, laws, forces versus breakage • مثال والقوانين وفرّق بين القوة وآلية الكسر'],
[1,'Guide · Q2.2 · p.13','How do you calculate retained percentage? Explain the effect of ball size and number. Feed is reduced from 12 to 2 mm. A sieve retains 240 g of 960 g recovered. Find the reduction ratio and percentage retained.','شلون نحسب نسبة المحتجز؟ وضّح تأثير حجم وعدد الكرات. صغّرنا التغذية من 12 إلى 2 ملم واحتجز المنخل 240 غرام من أصل 960 مسترجعة. جد نسبة التكسير والمحتجز.','Large balls strike harder. More small balls give more contacts for fine grinding. Reduction ratio = feed size / product size = 12/2 = 6. Retained = 100 × 240/960 = 25%.','الكرات الكبيرة أقوى بالصدم، والصغيرة الأكثر عدداً تزيد نقاط التلامس. نقسم القطر الكبير على الصغير فنحصل على 6. نقسم المحتجز على مجموع المسترجع ونضرب بمية فيطلع 25%.','Ball effect and both ratios • تأثير الكرات والنسبتان'],
[2,'Guide · Q3.1 · p.13','Distinguish drying from evaporation and sketch R against humidity, dry bulb, wet bulb and air flow.','ميّز بين التجفيف والتبخير وارسم تأثير الرطوبة والحرارة الجافة والرطبة والجريان.','Drying removes moisture from a solid by heat and mass transfer. Evaporation vaporizes a bulk liquid, often to concentrate a solution. '+papers[2][4],'التجفيف يزيل الرطوبة من مادة صلبة بانتقال الحرارة والكتلة. التبخير يحوّل سائلاً لبخار، غالباً لتركيز محلول. '+papers[2][5],'Distinction, axes and controlled variables • الفرق والمحاور والفرضيات','trend'],
[3,'Guide · Q4.1 · p.14','Why is the column top cooler? Compare McCabe–Thiele and Lewis–Sorel. Why are more actual trays needed?','ليش قمة البرج أبرد؟ قارن بين الطريقتين وفسّر زيادة عدد الصواني الفعلية.','At similar pressures the top is richer in the more volatile component and boils at a lower temperature. McCabe–Thiele steps graphically using VLE and constant molar overflow in each section. Lewis–Sorel uses stagewise material and energy balances and equilibrium. Real trays have finite contact time, entrainment and weeping, so equilibrium is incomplete.','القمة أغنى بالمكوّن الأسهل تبخّراً فتكون أبرد عند ضغط متقارب. الأولى بيانية تعتمد الاتزان وثبات التدفق المولي بكل مقطع. الثانية تحسب موازنتي المادة والطاقة والاتزان لكل مرحلة. زمن التلامس محدود، وحمل القطرات وتسرّب السائل يقلّلان الكفاءة.','Profile, assumptions and real losses • التوزيع والفرضيات وأسباب نقص الكفاءة'],
[3,'Guide · Q4.2 · p.15','Why use vacuum after atmospheric distillation? Why use packing under vacuum? For D = 8,000 kg/h and R = 2.5, calculate reflux and overhead vapour.','ليش نستخدم التقطير الفراغي بعد الجوي؟ وليش نفضّل الحشوات بالفراغ؟ احسب الراجع وبخار القمة إذا الناتج 8000 كغم/ساعة والنسبة 2.5.','Vacuum lowers the boiling temperatures of heavy residues and limits cracking. Packing offers low pressure drop. R = L₀/D, so L₀ = 2.5 × 8,000 = 20,000 kg/h. With a steady total condenser and no other outlets, V₁ = L₀ + D = 28,000 kg/h.','نخفض الضغط حتى تغلي البقايا الثقيلة بحرارة أقل ونقلّل التكسّر الحراري. الحشوات هبوط ضغطها قليل. نضرب نسبة الراجع بالقمة فيطلع 20000 كغم/ساعة، وبالمكثف الكلي المستقر نجمع الناتج والراجع حتى نطلع البخار 28000 كغم/ساعة.','Vacuum, packing, condenser balance and units • سبب الفراغ والحشوات وموازنة المكثف والوحدات'],
[3,'Summary · p.8','Define reflux and total reflux. What is the effect of increasing reflux at a fixed distillate rate?','عرّف الراجع والراجع الكلي. شنو يصير إذا نزيد الراجع عند ثبات سحب الناتج؟','Reflux is overhead condensate returned to the column. At total reflux all condensate returns and no distillate is taken. Increasing reflux generally improves separation but raises heating and cooling duties.','الراجع جزء من متكثف القمة نرجّعه للبرج. بالراجع الكلي يرجع كله ويتوقف سحب ناتج القمة. زيادته عادة تحسّن الفصل وتزيد حمل التسخين والتبريد.','Definition, D = 0, energy • التعريف وتوقف السحب والطاقة'],
[1,'Guide · p.15 · 5','Why dry the feed before sieving? How does ASTM mesh relate to aperture?','ليش نخلي التغذية جافة قبل الغربلة؟ شنو علاقة رقم المش بالفتحة؟','Moisture can agglomerate particles and blind the sieve. In the standard series, larger mesh numbers correspond to smaller apertures.','الرطوبة تكتّل الحبيبات وتسد الفتحات. بالسلسلة القياسية كلما زاد رقم المش صغرت الفتحة.','Blinding and aperture trend • الانسداد واتجاه الفتحة']
]
const expected=[23,31,24,25,26,32,27,28]
papers.push(...extra,[0,'Guide · Q1.2 · p.12',...papers[1].slice(2)],[2,'Guide · Q3.2 · p.14',...papers[3].slice(2)])
const refs={0:'Summary 3–4',1:'Summary 4 · Guide Q1.2',2:'Summary 6 · Guide Q3.1',3:'Summary 6 · Guide Q3.2',4:'Summary 2 · Guide Q2.2',5:'Summary 2 · Guide Q2.1',6:'Guide 15.1',7:'Guide 15.2',8:'Summary 2',9:'Summary 2 · Guide 15.3',10:'Summary 2 · 2024 Q5.2',11:'Summary 2 · Guide 15.3',13:'Guide 15.4',15:'Summary 2 · Guide 15.4',16:'Summary 2',18:'Summary 8',20:'Summary 8',21:'Summary 8'}
Object.assign(papers[6],{2:'Sedimentation depends on ____ while mechanical filtration depends on ____.',3:'يعتمد الترسيب على ____ بينما يعتمد الترشيح الميكانيكي على ____.',4:'Gravity acting on a density difference. Filtration retains particles in a porous medium as fluid passes through it.',5:'الترسيب بالجاذبية مع وجود فرق كثافة. بالترشيح يمر المائع خلال وسط مسامي يحجز الجسيمات.'})
papers[13][4]='A in the guide. Rotating hammers break large pieces into smaller ones by impact. Finer grinding (D) is also possible with a suitable screen. No official key is provided.'
papers[13][5]='الدليل ص 15 يرجّح A، المطارق الدوّارة تكسّر القطع الكبيرة بالصدم. ويمكن تنتج مسحوق أنعم مثل D حسب الغربال. ما عدنا مفتاح رسمي.'
papers[4][4]='Weigh each net fraction. Divide by the stated total sample mass and multiply by 100. For a normalized distribution use total recovered mass including the pan. Report any loss against the original charge.'
papers[4][5]='نطرح وزن المنخل الفارغ ونقسم الصافي على الكتلة الكلية المحددة بالسؤال ونضرب بمية. لتوزيع المسترجع نجمع الفئات والصحن. نفحص الفقد بمقارنة المسترجع بالأصلي.'
topics[0].eq.push(['Cᵢ = C₀ Z₀ / Zᵢ','بعمود ثابت المقطع، إذا اعتبرنا كل الصلب ضمن الارتفاع Zᵢ، حاصل ضرب التركيز بالارتفاع ثابت.'],['u = |ΔZ / Δt| × 0.6','للمسافة بالسنتيمتر والزمن بالدقيقة فقط، الناتج m/h.'],['G = C u     •     A = Qꜰ C₀ / G꜀','فيض الصلب kg/(m²·h). مساحة التصميم بالمتر المربع إذا معطى الفيض الحرج والتدفق بالمتر المكعب بالساعة.'])
topics[1].eq.push(['R = Dꜰ / Dₚ','نسبة التكسير بلا وحدات. وحّد الأقطار أولاً.'],['dᵢ = √(Dᵤ Dₗ)     •     dₗ = Σ xᵢ dᵢ','متوسط هندسي لحدَّي الفئة المعلومين، ثم قطر حسابي موزون بالكتلة. استعمل المتوسط الحسابي للحدَّين إذا طلبه السؤال.'],['dₛ = 1 / Σ(xᵢ / dᵢ)','قطر ساوتر حسب الملخّص ص 2. بسطه واحد إذا مجموع الكسور واحد، حتى تبقى وحدة الناتج طول.'])
topics[2].eq.push(['Loss % = 100 (W₀ − Wₜ) / W₀','نسبة الفقد من الوزن الرطب الابتدائي. تختلف عن المحتوى الرطوبي على أساس جاف.'],['R = ρ h (H𝓌 − H)','تقريب للفترة ثابتة المعدل. نضرب الكثافة بمعامل انتقال الكتلة وفرق الرطوبة بين السطح المشبع والهواء.'])
topics[3].eq.unshift(['αᴀʙ = (yᴀ / xᴀ) / (yʙ / xʙ)','التطايرية النسبية. y كسر مولي بالبخار وx بالسائل عند الاتزان. كلما اقتربت النسبة من واحد، الفصل أصعب.'],['L₀ = R D     •     V₁ = (R + 1) D','بمكثّف كلي مستقر بدون مخارج ثانية. كل التدفقات بنفس الوحدات.'])
const industries=[
['Gravity','الجاذبية','تصفية الماي من العوالق • فصل الحمأة عن مياه الصرف • تركيز الخامات المعدنية • فصل الرواسب الكيميائية','Water clarification, sludge separation, mineral thickening and recovery of precipitates.','إذا نزّلنا العوالق بالجاذبية، توصل كمية صلب أقل للمرشّح اللي بعد الحوض فيقل الحمل عليه.','Gravity settling removes suspended matter and reduces downstream filter loading.'],
['Mechanical forces','القوى الميكانيكية','طحن الحجر الجيري للإسمنت • مساحيق الأدوية • طحن الحبوب والتوابل • تكسير خامات المناجم','Limestone for cement, pharmaceutical powders, grains and spices, and mineral ores.','من نصغّر الحبيبات تزيد مساحة السطح لكل كتلة. بالأدوية مثلاً يصير الذوبان أسرع غالباً، وتقارب الأحجام يساعد على ثبات الجرعة.','Grinding increases specific surface area, which can accelerate dissolution and reaction.'],
['Heat & mass transfer','انتقال الحرارة والكتلة','تجفيف الفواكه والخضرة • المنتجات الدوائية • الأخشاب • الأسمدة والمساحيق الكيميائية','Fruit and vegetables, pharmaceutical products, wood, fertilizers and chemical powders.','بالسماد، الرطوبة تسبّب تكتل أثناء الخزن. التجفيف يقلّل التكتل ووزن النقل. هاي أمثلة للتجفيف عموماً والجهاز يختلف حسب المنتج.','Removing moisture limits caking in stored fertilizer and reduces shipping mass.'],
['Relative volatility','التطايرية النسبية','تجزئة النفط الخام • فصل الإيثانول عن الماي • تنقية المواد الكيميائية • استرجاع المذيبات • تحلية المياه بالتبخير والتكثيف','Crude fractionation, ethanol enrichment, chemical purification, solvent recovery and thermal desalination.','بالمصفى نستفاد من اختلاف التطايرية لفصل مقاطع النفط. نخفّض الضغط على المتبقّي الثقيل حتى يغلي بحرارة أقل ونقلّل التكسّر.','Refineries separate crude into fractions by relative volatility. Vacuum lowers boiling temperatures for heavy residues.']]
function applications(i){
let [en,ar,uses,euses,why,exam]=industries[i]
return `<section class="panel industry"><span class="meta" dir="ltr">Industrial Applications · p.${i<2?1:2}</span><h2>${tr('وين نستخدمها بالصناعة؟','Industrial applications')}</h2><h3>${tr(ar,en)}</h3>${pair(euses,uses)}<div class="notice">${pair(exam,why)}</div></section>`
}
const workbooks=[
[0,'2024 · Q1.2','معادلة التركيز والزمن','Linear fit','المطلوب نربط التركيز بالوقت بخط مستقيم. كل صف بالجدول نقطة، وعدنا 6 نقاط.',
[['رتّب الأعمدة','الزمن هو المتغيّر المستقل. اضرب كل زمن بالتركيز المقابل وربّع الزمن. مثلاً الصف الثالث.','x = t,  y = C|60 × 84 = 5040     •     60² = 3600'],
['اجمع الأعمدة','نكمّل نفس الشغل لباقي الصفوف. انتبه لمجموع المربّعات، يختلف عن مربّع المجموع.','Σx = 450     •     Σy = 508|Σxy = 43320     •     Σx² = 49500'],
['اطلع الميل','قبل القسمة احسب البسط والمقام منفصلين. الموجب منطقي لأن التركيز المعطى دا يزيد.','m = (nΣxy − Σx Σy)/(nΣx² − (Σx)²)|m = (6 × 43320 − 450 × 508)/(6 × 49500 − 450²)|m = 31320 / 94500 = 0.331428571…'],
['اطلع التقاطع','خزّن الميل بالحاسبة واستعمله مثل ما هو. الدليل ص 12 كتب 59.84 بعد التقريب المبكر.','c = (Σy − m Σx) / n|c = (508 − 450 m)/6 = 59.80952381…'],
['اكتب النتيجة وتحقّق','نعوّض 90 ثانية. القيمة قريبة من 89 المطبوعة. الخط أفضل ملاءمة وما لازم يمر بكل نقطة.','C = 0.331429 t + 59.8095|C(90) ≈ 89.64 mg/L']],['احسب C عند 120 ثانية','C(120) · mg/L',99.580952,.02,'59.80952381 + 120 × 0.331428571']],
[0,'Guide · pp.3–4','سرعة الترسيب والفيض','Settling flux','تدريب بأرقام افتراضية. التركيز الابتدائي 2 كغم/م³ وارتفاع الحد نزل من 50 إلى 40 سم خلال 5 دقائق.',
[['حدد شنو يتغيّر','ارتفاع الحد ينقص بس السرعة اللي نريدها مقدار موجب.','|ΔZ| = |40 − 50| = 10 cm'],
['وحّد الوحدات','نحوّل السنتيمتر لمتر بالقسمة على 100 ونحوّل من بالدقيقة إلى بالساعة بالضرب في 60.','u = (10 / 5) × (60 / 100) = 1.2 m/h'],
['احفظ كتلة الصلب','نفترض المقطع ثابت وكل الصلب تحت الحد. من يصغر الارتفاع يزيد متوسط التركيز.','C₀ Z₀ = Cᵢ Zᵢ|Cᵢ = 2 × 50 / 40 = 2.5 kg/m³'],
['احسب الفيض','إذا السرعة ثابتة بهالفترة، نضربها بتركيز نهاية الفترة حتى نقدّر الفيض عندها.','Gᵢ = Cᵢ u = 2.5 × 1.2 = 3 kg/(m²·h)']],['إذا كان الفيض الحرج 4 والتغذية 10 م³/ساعة بتركيز 2، احسب المساحة','Area · m²',5,.01,'A = Qꜰ C₀ / G꜀ = 10 × 2 / 4']],
[1,'Guide · Q2.2 + Summary · p.2','نسبة التكسير والمناخل','Reduction ratio & sieves','القطر من 12 إلى 2 ملم، والمحتجز 240 غرام من 960 غرام مسترجعة. السؤال بيه نسبتين، وحدة للأقطار ووحدة للكتل.',
[['نسبة التكسير','وحّد الوحدات ثم اقسم قطر التغذية على قطر الناتج. النسبة أكبر من واحد، ما نضرب بمية.','R = Dꜰ / Dₚ = 12 / 2 = 6'],
['نسبة المحتجز','المقام هنا الكتلة المسترجعة حسب نص السؤال. إذا انطاك منخل وياه مادة، اطرح كتلة المنخل الفارغ أولاً.','xᵢ = 240 / 960 = 0.25|Retained = 100 xᵢ = 25%'],
['مثال التقرير','بالملخص ص 2 كتلة منخل 2.36 ملم الصافية 602.500 غرام من مجموع 950.423.','100 × 602.500 / 950.423 ≈ 63.39%'],
['المار التراكمي','إذا هذا أول منخل محمّل، نطرح نسبته من مية. إذا أكو مناخـل محمّلة فوگه نجمعها وياه ونطرح المجموع.','Passing = 100 − 63.39 = 36.61%']],['إذا احتجز منخل آخر 15% بعد الأول المحتجز 25%، شكد المار؟','Passing · %',60,.01,'100 − (25 + 15)']],
[1,'Summary · p.2','القطر الحسابي وقطر ساوتر','Mean diameters','تدريب لفئتين بأقطار ممثّلة 2 و0.5 ملم وكتل 300 و700 غرام. لا تستخدم فتحة المنخل كقطر ممثّل بدون ما يحدده السؤال.',
[['احسب الكسور','نقسم كتلة كل فئة على المجموع ونتأكد الكسور مجموعها واحد.','x₁ = 300/1000 = 0.3|x₂ = 700/1000 = 0.7'],
['المتوسط الحسابي','اضرب كسر كل فئة بقطرها واجمع.','dₗ = Σ(xᵢ dᵢ) = 0.3 × 2 + 0.7 × 0.5 = 0.95 mm'],
['متوسط ساوتر','اقسم كل كسر على قطره واجمع، بعدين اقلب المجموع. نعتمد الصيغة المصححة بالملخص ص 2.','Σ(xᵢ/dᵢ) = 0.3/2 + 0.7/0.5 = 1.55 mm⁻¹|dₛ = 1/1.55 ≈ 0.645 mm']],['احسب القطر الهندسي لفئة بين 1 و4 ملم','Geometric mean · mm',2,.01,'√(1 × 4)']],
[2,'2024 · Q3.2','تحويل المعادلة الأُسّية','Exponential fit','نريد ثابتين يربطون كتلة العينة الرطبة بالوقت. نحولها لخط مستقيم حتى نستعمل نفس قانون الميل.',
[['خذ اللوغاريتم الطبيعي','بالحاسبة اختار ln للوزن فقط، لا تاخذ لوغاريتم الزمن. للقراءة الثانية مثلاً.','W = a eᵇᵗ|ln W = ln a + bt|x = 60,  y = ln(80) = 4.382026635…'],
['كوّن جدول المجاميع','اضرب الوقت بلوغاريتم الوزن ثم ربّع الوقت. جمّع الستة صفوف واحتفظ بالأرقام الكاملة بالحاسبة.','Σx = 900     •     Σx² = 198000|Σy ≈ 25.5215788184|Σxy ≈ 3706.8491498462'],
['احسب b','الميل هنا هو b. الإشارة السالبة متوقعة لأن الوزن ينخفض.','b = (6Σxy − 900Σy)/(6 × 198000 − 900²)|b ≈ −0.001926788459 s⁻¹'],
['استرجع a','التقاطع يساوي لوغاريتم الثابت. استعمل زر الأس الطبيعي حتى ترجعه.','ln a = (Σy − b × 900)/6 ≈ 4.542614739|a = exp(4.542614739) ≈ 93.9361 g'],
['اكتب المعادلة','الملاءمة تشمل كل النقاط، لذلك الثابت ما يساوي بالضرورة أول وزن 100. لا تمد المعادلة خارج فترة الرصد.','W = 93.9361 exp(−0.00192679 t)|W(60) ≈ 83.68 g']],['قدّر الوزن عند 180 ثانية من المعادلة','W(180) · g',93.93609762*Math.exp(-.001926788459*180),.05,'93.93609762 × exp(−0.001926788459 × 180)']],
[2,'Summary · p.5','فقد الماء ومعدل التجفيف','Water loss & flux','نستخدم أول دقيقتين من بيانات 2024. الكتلة نزلت من 100 إلى 72 غرام. نفرض مساحة 0.02 م² للتدريب فقط.',
[['احسب الفقد','نطرح الوزن الحالي من الابتدائي لأننا نريد مقدار الماي المفقود.','Δm = 100 − 72 = 28 g'],
['ميّز النسبة','هنا المقام هو الوزن الرطب عند البداية. الوزن الجاف مجهول، فما نكدر نحسب الرطوبة على أساس جاف.','Loss = 100 × 28 / 100 = 28%'],
['احسب المعدل والفيض','نقسم الفقد على الزمن للمتوسط. للفيض نحوّل إلى كيلوغرام ونقسم أيضاً على المساحة.','28 / 120 ≈ 0.2333 g/s|R = 0.028 / (120 × 0.02) ≈ 0.01167 kg/(m²·s)']],['شكد فقدنا بالغرام بين الثانية 120 والثانية 300؟','Water loss · g',18,.01,'72 − 54']],
[3,'Guide · Q4.2 · p.15','موازنة مكثّف القمة','Condenser balance','ناتج القمة 8000 كغم/ساعة ونسبة الراجع 2.5. المطلوب الراجع وبخار القمة. نفرض تكثيف كلي وحالة مستقرة.',
[['ارسم حدود الموازنة','للمكثّف يدخل بخار واحد، ويطلع سائل ينقسم إلى راجع للبرج وناتج. التغذية والقاع خارج هالموازنة.','V₁ → [Condenser] → L₀ + D'],
['استخرج الراجع','نسبة الراجع هي الراجع مقسوماً على الناتج. نضرب الطرفين بالناتج.','R = L₀ / D|L₀ = R D = 2.5 × 8000 = 20000 kg/h'],
['احسب البخار','اجمع السائلين، لأن البخار كله تكثّف وماكو تراكم أو مخرج آخر.','V₁ = L₀ + D = 20000 + 8000|V₁ = (R + 1) D = 28000 kg/h'],
['افحص الجواب','قسّم الراجع على الناتج وتأكد النسبة رجعت نفسها. لا تخلط بين نسبة الراجع وكسر السائل الراجع من المجموع.','20000 / 8000 = 2.5|L₀ / V₁ = 20000 / 28000 ≈ 0.7143']],['إذا بقي D نفسه وصار R = 3، شكد بخار القمة؟','V₁ · kg/h',32000,0,'(3 + 1) × 8000']],
[3,'Manual · p.13','موازنة البرج والكفاءة','Column balance & efficiency','تدريب. تغذية 100 كيلومول/ساعة، الكسر المولي للإيثانول 0.40 بالتغذية و0.85 بالقمة و0.10 بالقاع. نتعامل مع البرج كله.',
[['اكتب الموازنتين','ماكو فقد أو تراكم. الراجع داخلي، لهذا ما يظهر بالموازنة الكلية.','100 = D + B|100 × 0.40 = 0.85 D + 0.10 B'],
['احذف مجهول','استبدل B بالفرق بين التغذية وناتج القمة ورتّب الحدود.','40 = 0.85 D + 0.10 (100 − D)|30 = 0.75 D|D = 40 kmol/h     •     B = 60 kmol/h'],
['افحص المكوّن','جمع الإيثانول بالتيارين لازم يساوي الداخل.','40 × 0.85 + 60 × 0.10 = 40 kmol/h'],
['كفاءة الصواني','عدد الصواني سؤال مستقل. إذا نحتاج 8 نظرية ومركّبين 10 فعلية، نقسم النظري على الفعلي بنفس أساس العد.','Eₒ = 100 × 8 / 10 = 80%']],['عمود بيه 15 صينية فعلية والمطلوب 9 نظرية، شكد الكفاءة؟','Efficiency · %',60,0,'100 × 9 / 15']]
]

function solveLink(i){return btn('solve/'+(2*i),icon('math')+tr('طريقة الحل','Walkthrough'),'primary')}
function normalizedNumber(s){
 let v=s.trim().replace(/[٠-٩]/g,n=>n.charCodeAt(0)-1632).replace(/[۰-۹]/g,n=>n.charCodeAt(0)-1776).replaceAll('٬','').replace(/[٫]/g,'.').replace('−','-')
 if(/^[+-]?[1-9]\d{0,2}(,\d{3})+(\.\d+)?$/.test(v))return v.replaceAll(',','')
 return v.replace(/[،,]/,'.')
}
function readNum(s){let v=normalizedNumber(s);return /^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(v)?Number(v):NaN}
function checkSolve(f,k){
let [, ,v,t,h]=workbooks[k][6],x=readNum(f.elements[0].value.trim())
f.querySelector('output').innerHTML=!f.elements[0].value.trim()||!Number.isFinite(x)?'اكتب رقم · Enter a number':Math.abs(x-v)<=t+1e-8?`✓ صحيح · Correct<br>${h} ≈ ${+v.toFixed(3)}`:`جرّب مرة ثانية · Try again<br>${h}`
}
function solvePage(){
let k=Number(location.hash.split('/')[1])||0
if(!Number.isInteger(k)||!workbooks[k])k=0
let [i,ref,a,e,intro,steps,test]=workbooks[k],fit=k===0||k===4
let list=workbooks.map(([id,,ar,en],n)=>`<a href="#solve/${n}" class="${k===n?'sel':''}" style="${theme(id)}"><span>${title(id)}</span>${tr(ar,en)}</a>`).join('')
return `<div class="row"><h1>${tr('طريقة الحل','Walkthroughs')}</h1>${btn('laws',icon('math')+tr('ورقة القوانين','Formula sheet'))}</div>
<div class="course" style="${theme(i)}"><aside>${list}</aside><div class="solution panel">
<details class="mobileList"><summary>${tr('اختار من 8 أمثلة','Choose from 8 examples')}</summary>${list}</details>
<div class="meta"><b>${title(i)}</b><bdi dir="ltr">${ref}</bdi></div><h2>${tr(a,e)}</h2><small>${tr(e,a)}</small><p dir="rtl">${intro}</p>
${fit||k===5?raw(i):''}
<div class="walk">${steps.map(([name,desc,math],j)=>`<details ${j?'':'open'}><summary><span>${j+1}</span>${name}</summary><p dir="rtl">${desc}</p>${lines(math.split('|'))}${j===steps.length-1?'':`<button onclick="walkNext(this)">${tr('كمّل الحل','Next step')}</button>`}</details>`).join('')}</div>
${fit?`<details><summary>${tr('شوف الجدول الكامل والرسم','Full table and plot')}</summary>${regression(i)}</details>`:''}
<form class="self" onsubmit="event.preventDefault();checkSolve(this,${k})"><h3>${tr('هسه دورك','Your turn')}</h3><p dir="rtl">${test[0]}</p><label dir="ltr">${test[1]}<input dir="ltr" inputmode="decimal" required></label><button class="primary">${tr('تأكد من جوابي','Check')}</button><output dir="ltr" aria-live="polite"></output><details><summary>${tr('كشف الجواب','Show answer')}</summary>${lines([test[4]+' ≈ '+(+test[2].toFixed(3))])}</details></form>
<div class="actions">${btn('solve/'+((k+1)%8),tr('المثال التالي','Next example'))}${btn('lesson/'+i,title(i))}</div></div></div>`
}
function walkNext(b){let n=b.closest('details').nextElementSibling;n.open=true;n.scrollIntoView({block:'nearest'});n.querySelector('summary').focus({preventScroll:true})}
let stageTopic=0,clockT=0,playing=false,speed=1,frame,lastRun=0
const $id=n=>document.getElementById(n)
const onLab=()=>page==='lesson'&&chapter()===1
function playLabel(){
let el=$id('playLab')
if(!el)return
el.innerHTML=playing?icon('pause')+tr('إيقاف مؤقت','Pause'):icon('play')+(clockT>=4?tr('إعادة التشغيل','Replay'):clockT>0?tr('كمّل التجربة','Resume'):tr('شغّل التجربة','Run lab'))
el.setAttribute('aria-pressed',String(playing))
}
function transport(){
return `<div class="timeline"><button class="primary" id="playLab" onclick="toggleLab()"></button><button id="resetLab" onclick="seekLab(0)" aria-label="Restart">${icon('again')}</button><input dir="ltr" type="range" id="scrub" min="0" max="4" step=".01" value="${clockT}" aria-label="Simulation progress" oninput="seekLab(+this.value)"><button id="rate" aria-label="${tr('سرعة التشغيل','Playback speed')}" dir="ltr" onclick="speed=speed===1?2:speed===2?.5:1;this.textContent=speed+'×'">${speed}×</button></div>`
}
function stopLab(){
playing=false;cancelAnimationFrame(frame);lastRun=0;playLabel()
document.querySelector('.viewport')?.classList.remove('running')
}
function toggleLab(){
if(playing){stopLab();return}
if(clockT>=4)clockT=0
playing=true;playLabel();syncStage();frame=requestAnimationFrame(tick)
}
function seekLab(n){stopLab();clockT=n;syncStage();playLabel()}
function tick(t){
if(!playing)return
if(!lastRun)lastRun=t
if(t-lastRun>=39){
clockT=Math.min(4,clockT+Math.min(t-lastRun,180)*speed/5000)
lastRun=t;syncStage()
}
if(clockT>=4){stopLab();return}
frame=requestAnimationFrame(tick)
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopLab()})
function syncStage(){
let i=onLab()?topic:stageTopic,j=Math.min(3,Math.floor(clockT)),el=$id('scrub')
if(el)el.value=clockT
if(onLab()){
if($id('lineNow')&&$id('lineNow').dataset.n!==String(j)){ $id('lineNow').textContent=tr(narration[i][j],topics[i].steps[j][1]);$id('lineNow').dataset.n=j }
if(state.steps[i]!==j){
state.steps[i]=j;save()
document.querySelectorAll('.step').forEach((b,k)=>b.classList.toggle('on',k===j))
updateCaption(i,j)
}
document.querySelector('.viewport')?.classList.toggle('running',playing)
}else{
let note=$id('stageNote')
if(note&&note.dataset.n!==i+'-'+j){note.dataset.n=i+'-'+j;note.innerHTML=`<bdi dir="ltr">0${j+1} / 04</bdi> ${tr(narration[i][j],topics[i].steps[j][1])}`}
}
let canvas=document.querySelector('canvas[data-step]')
if(!canvas)return
let changed=+canvas.dataset.step!==j
if(changed)document.querySelectorAll('.spot').forEach((b,k)=>b.classList.toggle('on',k===j))
canvas.dataset.step=j
if((failed||!mode3)&&changed)canvas.previousElementSibling.innerHTML=diagram(i,j)
if(!mode3||failed)canvas.previousElementSibling.style.setProperty('--phase',clockT-j)
paint(true)
}
function updateCaption(i,s){
let t=topics[i],el=document.querySelector('.caption')
if(!el)return
el.innerHTML=`<strong><bdi>${s+1} / 4</bdi> · ${tr(t.steps[s][0],t.steps[s][1])}</strong>${readPair(t.steps[s][2],t.steps[s][3])}<div class="row"><button onclick="setStep(${s-1})" ${s?'':'disabled'}>${tr('السابق','Back')}</button><button class="primary" onclick="setStep(${(s+1)%4})">${s===3?tr('من البداية','Replay'):tr('الخطوة التالية','Next step')}</button></div>`
}
function switchStage(i){
stopLab();stageTopic=i;clockT=0
$id('liveModel').innerHTML=art(i,0)
document.querySelectorAll('.switcher button').forEach((el,j)=>el.setAttribute('aria-pressed',String(j===i)))
$id('stageName').textContent=topics[i].en
$id('liveLink').href='#lesson/'+i+'/lab'
$id('readLive').href='#lesson/'+i
document.querySelector('.studio').style.setProperty('--glow',pal[i][2])
syncStage();playLabel()
}
function traces(){
return `<svg class="traces" viewBox="0 0 660 420" fill="none" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
<defs><linearGradient id="ribbon" x1="0" y1="1" x2=".95" y2="0"><stop stop-color="#ac77ff"/><stop offset=".5" stop-color="var(--glow)"/><stop offset="1" stop-color="#d6caff" stop-opacity="0"/></linearGradient></defs>
${Array.from({length:13},(_,k)=>`<path d="M-60 ${92+15*k} Q 110 ${526-4*k}, 328 ${228+6*k} T 745 ${88-7*k}" stroke="url(#ribbon)" stroke-width=".85" opacity="${.38-k*.018}"/>`).join('')}
<g stroke="url(#ribbon)" opacity=".54"><path d="M47 50v30m-15-15h30m467 239h23m-11-11v22M79 307v18m-9-9h18M475 55v18m-9-9h18"/><path d="m79 142 31 18v36l-31 18-31-18v-36zM110 160l28-16M48 196l-23 14M511 235l28 16 28-16v-32l-28-16-28 16zM567 235l24 14"/></g>
<g fill="var(--glow)">${[[79,142],[110,160],[48,196],[138,144],[511,235],[539,187],[591,249],[510,109],[159,318],[340,42]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i%3+1.5}"/>`).join('')}</g></svg>`
}
function studio(){
return `<section class="studio" style="--glow:${pal[stageTopic][2]}"><div class="studioText">
<span class="overline">${icon('cube',18)} ${tr('المختبر التفاعلي','Interactive lab')}</span>
<h1>${tr('مختبر <em>الوحدات الصناعية</em>','<em>Unit Operations</em> Lab')}</h1>
<p>${tr('اختار تجربة وشغّل الجهاز، أو ابدأ بالشرح خطوة بخطوة.','Pick an experiment to run the model or explore the lesson.')}</p>
<div class="switcher">${topics.map((t,i)=>`<button style="--chip:${pal[i][2]}" aria-pressed="${i===stageTopic}" onclick="switchStage(${i})">${icon(symbols[i],18)}${title(i)}</button>`).join('')}</div></div>
<div class="theatre" dir="ltr">${traces()}<div class="orbits"></div><div id="liveModel">${art(stageTopic,0)}</div><span id="stageName">${topics[stageTopic].en}</span><a href="#lesson/${stageTopic}/lab" aria-label="${tr('افتح الجهاز','Open apparatus')}" id="liveLink">${icon('expand')}</a><span id="stageNote" dir="${tr('rtl','ltr')}"></span></div>
<div class="run">${transport()}<a id="readLive" href="#lesson/${stageTopic}">${icon('study',18)}${tr('افتح الشرح','Open lesson')}${forward()}</a></div></section>`
}

function shortcut(p,ico,a,e,sub,esub){
return `<a class="jump" href="#${p}"><span class="tile">${icon(ico,24)}</span><div><h3>${tr(a,e)}</h3><small>${tr(sub,esub)}</small></div></a>`
}
function shortcuts(){
return `<div class="jumps">${shortcut('solve','math','طريقة الحل','Solutions','8 أمثلة محلولة','8 guided examples')+shortcut('expected','exam','الامتحان المتوقّع','Expected final','اختار سؤالين من أربعة','Choose two of four')+shortcut('quiz','quiz','اختبر نفسك','Quiz','40 سؤال بأربع طرق','40 questions in 4 modes')+shortcut('laws','papers','ورقة القوانين','Formula sheet','القوانين والوحدات','Equations and units')}</div>`
}
function searchPapers(v){
let shown=0
document.querySelectorAll('article.question').forEach(el=>{el.hidden=!el.textContent.toLowerCase().includes(v.trim().toLowerCase());if(!el.hidden)shown++})
$id('matches').textContent=shown
}
function paperIndex(){
let list=papers.map((p,k)=>[p,k]).filter(([[i,r],k])=>(filter<0||i===filter)&&(year==='all'?![31,32].includes(k):year==='Guide'?expected.includes(k):year==='Manual'?!expected.includes(k)&&k>=18:r.startsWith(year)))
return `<div class="row"><h1>${sectionNames()[1]}</h1><div class="actions">${btn('expected',tr('الامتحان المتوقّع','Expected final'),'primary')}</div></div>
<section class="panel find"><div class="row"><b>${tr('اختار التجربة','Topic')}</b><span>${tr('راجعت','Seen')} <b id="seen">${state.seen.length}</b></span></div>
<div class="actions filters">${[-1,0,1,2,3].map(i=>`<button onclick="filter=${i};render(false)" class="${i===filter?'primary':''}">${i<0?tr('الكل','All'):title(i)}</button>`).join('')}</div>
<div class="actions">${['all','2024','2023','Guide','Manual'].map((y,j)=>`<button class="${year===y?'picked':''}" onclick="year='${y}';render(false)">${[tr('كل المصادر','All sources'),'2024','2023',tr('المتوقّع','Expected'),tr('مناقشة وتدريب','Discussion & practice')][j]}</button>`).join('')}</div>
<label class="search">${icon('search')}<input type="search" oninput="searchPapers(this.value)" placeholder="${tr('ابحث بنص السؤال أو رقم الفرع','Search text or question ID')}"><span id="matches">${list.length}</span></label></section>
<small>${tr('أسئلة 2023 و2024 من الورقتين. دمجنا المتكرر وأشرنا لمصدره. المتوقّع من الدليل ص 12–15، والأجوبة مقترحة.','2023 and 2024 are past papers. Repeats are cross-referenced. Expected questions come from guide pp.12–15. Answers are suggested.')}</small>
${list.map(([,k])=>question(k)).join('')||`<p class="panel">${tr('ماكو سؤال مطابق. جرّب كل المصادر.','No questions match. Select all sources.')}</p>`}`
}
state.expected??={ids:[],text:{},sent:false}
const mockState=()=>state.expected
function examPage(){
let m=mockState(),order=[0,1,2,3],q=expected
return `${crumbs(tr('امتحان كتابي','Written exam'),'quiz',sectionNames()[2])}<h1>${tr('الامتحان المتوقّع','Expected final')}</h1>
<p>${tr('اختار سؤالين من أربعة. لكل سؤال فرعين و50 درجة مقترحة. النموذج من الدليل ص 12–15.','Choose two of four. Each has two parts and 50 suggested marks. From the guide pp. 12–15.')}</p>
<div class="actions filters">${order.map((i,k)=>`<button onclick="selectMock(${i})" class="${m.ids.includes(i)?'primary':''}" ${m.sent||m.ids.length===2&&!m.ids.includes(i)?'disabled':''}>Q${k+1} · ${title(i)}</button>`).join('')}</div>
${m.sent?`<p class="notice">${tr('تم التسليم. قارن جوابك بالنموذج ومعيار المراجعة. التصحيح ذاتي.','Submitted. Self-mark using the model answers and criteria.')}</p>`:''}
${q.filter(k=>m.ids.includes(papers[k][0])).map(k=>question(k,true)).join('')}
${m.sent?`<button class="primary" onclick="Object.assign(mockState(),{ids:[],text:{},sent:false});save();render()">${tr('محاولة جديدة','New attempt')}</button>`:`<button class="primary" onclick="mockState().sent=true;save();render()" ${m.ids.length<2?'disabled':''}>${tr('سلّم وشوف الأجوبة','Submit & reveal')} (${m.ids.length}/2)</button>`}`
}
function selectMock(i){let m=mockState();m.ids=m.ids.includes(i)?m.ids.filter(j=>j!==i):[...m.ids,i];save();render(false)}

const explain=[
[
['نراقب شنو؟','من تترك الماي المخلوط بطين، فوگ تشوف طبقة صافية، بالنص معلّق تنزل حبيباته سويّة، وجوّه راسب ينضغط. سجّل ارتفاع الحد بين الصافي والمعلّق من القاع.','Track the boundary between clear liquid and suspension, measured from the base.'],
['ليش الارتفاع يقل والتركيز يزيد؟','تخيّل عدنا غرام واحد من الطين بلتر. إذا صار كل الطين بنص لتر، تركيز المنطقة صار غرامين لكل لتر. لهذا ميّز بين ارتفاع الحد وتركيز الطين داخل المعلّق وتركيز الماي الصافي.','At constant solids mass, halving the occupied volume doubles average concentration.'],
['شلون نسرّع الترسيب؟','الشب يقلّل تنافر الجسيمات، والخلط الهادئ يساعدها تتجمّع. البوليمر يربطها بكتل أكبر تنزل أسرع. الصفائح المائلة تقلّل المسافة اللي تحتاج تقطعها الحبيبات.','Coagulation destabilizes particles, gentle flocculation grows aggregates, and inclined plates shorten the travel distance.'],
['أي علاقة أستخدم؟','إذا الجدول ارتفاع وزمن، احسب سرعة النزول من ميل الجزء المستقيم. إذا الجدول تركيز وزمن والمطلوب معادلة، استخدم المربعات الصغرى. إذا المعطيات قطر وكثافات ولزوجة ومطلوب سرعة جسيم منفرد بجريان زاحف، استخدم ستوكس.','Height → slope. Concentration fit → regression. Single small sphere in creeping flow → Stokes’ law.']],
[
['شنو الفرق بين الأجهزة؟','الفكّين يضغطون الحجر حتى يتكسّر. المطارق تضربه. الكرات تطحنه بالصدم والسحج. المنخل بس يفصل الفئات حسب الحجم.','Jaw crusher → compression. Hammer mill → impact. Ball mill → impact and attrition. Sieve → classification.'],
['شنو يعني محتجز؟','حبيبة قطرها 1.5 ملم تمر من فتحة 2 ملم وتتوقف على 1 ملم. وزنها يدخل بحصة منخل 1 ملم. حجمها يقع بين الفتحتين، مو بالضرورة يساوي فتحة المنخل.','A 1.5 mm particle passes 2 mm but is retained on 1 mm. Its size lies in that interval.'],
['شلون أقرأ المنحني؟','على المحور الأفقي فتحة المنخل، والعمودي نسبة المار التراكمية. عند نفس الفتحة، العينة اللي يمر منها 80% أنعم من عينة يمر منها 40% عند هذا القياس.','Compare percent passing at a fixed aperture. A higher value means more material below that size.'],
['شنو المقام؟','بالنسبة المحتجزة نقسم كتلة الفئة على الكتلة الكلية المحددة. بالتوزيع المطبّع نستخدم مجموع المسترجع مع الصحن. بالاسترجاع نقسم كتلة كل اللي جمعناه على كتلة التغذية الأصلية.','For a normalized distribution divide by recovered mass. Recovery itself uses the original charge.']],
[
['شلون تطلع الرطوبة؟','الهواء يعطي حرارة للعينة فيتبخّر الماي، وبعدين يشيل البخار بعيد عنها. نقيس الوزن لأن نقصه يمثل الماي اللي طلع، بشرط ما نفقد مادة صلبة.','Air supplies heat and carries vapour away. If dry solid is conserved, mass loss equals evaporated water.'],
['ليش يتغيّر المعدل؟','بالبداية العينة تسخن. إذا بقى السطح مبلّل، التبخّر ممكن يستمر بمعدل ثابت. من ينشف السطح، الماي يحتاج يتحرك من الداخل فيبطؤ التجفيف. عند الاتزان يثبت الوزن.','After heating, a wet surface can give a constant rate. Internal transport then slows drying until the mass stabilizes.'],
['الوزن لو المعدل؟','من 100 إلى 80 غرام بدقيقة فقدنا 20 غرام. بالدقيقة الثانية من 80 إلى 72 فقدنا 8 غرام. الوزن بعده ينزل، بس سرعة النزول قلّت.','The first two one-minute losses are 20 and 8 g. Mass keeps falling while the rate decreases.'],
['أي سؤال عندي؟','طلب فقد؟ اطرح الوزنين. طلب معدل؟ اقسم الفقد على الزمن. طلب معدل لكل مساحة؟ اقسم أيضاً على المساحة. طلب معادلة أُسّية؟ خذ ln للوزن ثم احسب الميل والتقاطع.','Mass loss → difference. Rate → difference per time. Flux → rate per area. Exponential fit → regress ln W against time.']],
[
['شنو اللي يفصل الخليط؟','الإيثانول بهالخليط يتبخر أسهل من الماي. لذلك البخار الصاعد يصير أغنى بالإيثانول والسائل الباقي أغنى بالماي. كل صينية تعطي فرصة ثانية للتبادل بين البخار والسائل.','Vapour becomes richer in the more volatile ethanol. Each tray provides another contact between vapour and liquid.'],
['وين يروح كل تيار؟','التغذية F تدخل بالنص، الغلاية ترجع بخار من القاع، والمكثف يحوّل بخار القمة V₁ لسائل. نقسّمه إلى ناتج D يطلع من المنظومة وراجع L₀ يرجع للبرج. القاع B يطلع من جوّه.','Feed enters between sections. The reboiler generates vapour. Condensate splits into distillate and reflux. Bottoms leave below.'],
['ليش القمة أبرد؟','فوق التغذية يزداد تركيز المكوّن الأخف بالبخار، وتحتها ينفصل المكوّن الخفيف عن السائل الهابط. عند ضغط متقارب يغلي خليط القمة الأغنى بالإيثانول بحرارة أقل.','The rectifying section enriches rising vapour. The stripping section removes light material from the descending liquid.'],
['شلون أختار الموازنة؟','ارسم دائرة حول اللي يسأل عنه. إذا حول البرج والمكثّف والغلاية سويّة، الراجع يبقى داخل الدائرة. إذا حول المكثّف وحده، الراجع والناتج يطلعون منها، فنجمعهم لإيجاد البخار.','Whole system → F = D + B. Total condenser only → V₁ = L₀ + D.']]
]

const eqNames=[
['تركيز المادة الصلبة','سرعة نزول الحد الفاصل','سرعة جسيم منفرد حسب ستوكس','كفاءة الإزالة','تركيز المعلّق بعد الهبوط','السرعة بالمتر لكل ساعة','فيض الصلب ومساحة الحوض'],
['الكسر والنسبة المحتجزة','النسبة المارّة','استرجاع الكتلة','نسبة التكسير','قطر الفئة والمتوسط الحسابي','قطر ساوتر'],
['كمية الماء المفقود','الرطوبة على أساس جاف','معدل التجفيف لكل مساحة','معامل انتقال الكتلة','نسبة الفقد','فرق الرطوبة المحرّك للتجفيف'],
['التطايرية النسبية','موازنة المكثّف','موازنة البرج الكلية','موازنة الإيثانول','نسبة الراجع','كفاءة الصواني']
]
topics[0].aim='نريد نعرف شكد بسرعة تنزل حبيبات الطين وشكد يصفى الماي. نقيس ارتفاع الحد الفاصل مع الوقت للسرعة، ونقارن تركيز العوالق قبل الترسيب وبعده للكفاءة.'
topics[1].aim='نريد نعرف شكد صارت الحبيبات ناعمة بعد التكسير والطحن. نفرزها بالمناخل ونزن كل فئة، حتى نحسب النسبة الأصغر من حجم معيّن.'
topics[2].aim='نريد نعرف شكد ماي يطلع من العينة بكل دقيقة. نمرّر عليها هواء حار ونوزنها بنفس الفترات، ونقارن سرعة التجفيف بين شكلين من نفس المادة.'
topics[3].aim='نريد نفصل خليط إيثانول وماي بالتبخير والتكثيف المتكرّر. نتابع حرارة الصواني وتركيز الإيثانول حتى نفهم وين يتجمّع كل مكوّن وشلون الراجع يحسّن الفصل.'
topics[1].eq[0][0]='xᵢ = mᵢ / M     •     Rᵢ = 100 xᵢ'
topics[1].eq[0][1]='نقسم كتلة الفئة على المجموع المطلوب بنفس الوحدة. نضرب الكسر بمية للنسبة. عند استرجاع كامل تتساوى الكتلة الأصلية والمسترجعة.'
topics[2].eq[5][0]='R = ρ h (Hₛ − H)'
topics[2].eq[5][1]='كثافة الهواء ρ مضروبة بمعامل انتقال الكتلة h وبالفرق بين رطوبة الإشباع عند السطح Hₛ ورطوبة الهواء H. كلما يصغر الفرق يقل المعدل.'
topics[1].steps[1][2]='نقارن فئات من نفس العينة. الكرات الكبيرة تعطي ضربة أقوى وتفيد للقطع الخشنة. الكرات الصغيرة الأكثر عدداً تزيد نقاط التلامس وتفيد بالطحن الناعم.'
topics[1].steps[2][2]='رتّب الفتحات 2 ثم 1 ثم 0.5 ملم والصحن بالأسفل. الهزّ لمدة ثابتة يخلي الحبيبات الصغيرة تمر وتبقى الكبيرة على المنخل.'
topics[2].steps[1][2]='نضبط المروحة والتسخين وننتظر حوالي 10 دقائق حتى يستقر الهواء. هيچ نعرف تغيّر الوزن سببه تجفيف العينة وظروف الهواء ثابتة.'
topics[3].steps[0][2]='نحدّد كمية الخليط الداخل وتركيز الإيثانول حتى نعرف شكد إيثانول يدخل كل ساعة ونقارنه بمجموع اللي يطلع من القمة والقاع.'
topics[3].steps[1][2]='الغلاية تسخّن سائل القاع وترجع جزء منه كبخار. البخار يصعد ويلامس السائل الهابط. ننتظر ثبات الحرارة قبل قراءة كل صينية.'
topics[3].steps[2][2]='نبرّد بخار القمة حتى يصير سائل. نسحب جزء كناتج ونرجّع الباقي لأعلى البرج حتى يلامس البخار مرّة ثانية ويحسّن الفصل.'
topics[3].steps[3][2]='نقارن تركيز الإيثانول بالقمة والقاع ونسجّل درجات الحرارة. نتحقق أن مجموع تدفّق الناتجين يساوي التغذية بالحالة المستقرة من دون فقد.'


const narration=[
['حرّك الطين حتى يتوزّع بالماي.','وقف الخلط. من هنا نبدي نحسب الوقت.','الحد ينزل، والطبقة الصافية تكبر.','الراسب يتجمّع وينضغط بالقاع.'],
['الفك المتحرك يضغط القطع ويكسّرها.','الكرات تصعد وتسقط على الحبيبات.','الصغير يمر من الفتحات والكبير يبقى.','نوزن كل فئة وحدها ونضم الصحن للمجموع.'],
['الماء يدخل مسامات العينة ويزيد وزنها.','المروحة تدفع الهواء فوق السخّان.','نقيس حرارة الهواء وسرعته قبل المقارنة.','الماي يتبخّر ووزن العينة يقل.'],
['المضخة توصل الخليط إلى البرج.','الغلاية تولّد بخار يصعد من القاع.','البخار يبرد ويرجع جزء منه كسائل.','البخار يصعد والسائل ينزل بين الصواني.']]
function labFocus(i){
if(i===3)return `<details><summary>${tr('الحشوات لو الصواني؟ وأنواع التقطير','Column internals and distillation types')}</summary>
${pair('Trays contact vapour and liquid in stages. Packing provides continuous contact with low pressure drop.','الصواني تعطي تلامس بمرحلة بعد مرحلة. الحشوات توفر سطح مستمر ينزل عليه السائل ويصعد خلاله البخار. هبوط ضغطها قليل، فتنفع بالتقطير الفراغي.')}
${pair('Simple distillation uses one vaporization step. Fractional distillation repeats it. Vacuum lowers boiling points. Steam can carry volatile immiscible compounds.','البسيط يعتمد تبخير وتكثيف بمرحلة وحدة. التجزيئي يكرر الفصل حتى يفصل مواد تطايرها متقارب. الفراغي يقلّل حرارة الغليان للمواد الحساسة. البخاري يفيد لبعض الزيوت الطيّارة غير الممتزجة بالماي.')}</details>`
if(i===1)return `<details><summary>${tr('شلون أختار قانون الطاقة؟','Which energy law?')}</summary>${pair('Kick for coarse crushing, Rittinger for new surface in fine grinding and Bond for intermediate grinding.','كِك إذا السؤال يركّز على نسبة التصغير بالتكسير الخشن. ريتنغر إذا يركّز على السطح الجديد بالطحن الناعم. بوند إذا ينطيك دليل الشغل وحجم مرور 80% من التغذية والناتج.')+lines(['E = 10 Wᵢ (1/√P₈₀ − 1/√F₈₀)'])}<p dir="rtl">بصيغة بوند هاي استخدم القطرين بالمايكرومتر، وتطلع الطاقة النوعية بنفس وحدة دليل الشغل.</p></details>`
return ''
}
topics[1].steps[1][3]='Compare coarse and fine feed. Larger balls strike harder and a greater number of small balls provides more contacts.'
topics[3].steps[0][3]='Measure feed flow and ethanol concentration to determine the amount of ethanol entering per hour.'
topics[3].steps[1][3]='The reboiler returns vapour to meet descending liquid. Record the tray temperatures once steady.'

