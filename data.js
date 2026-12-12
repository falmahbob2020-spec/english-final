/* English Final — lesson data. Format of a grammar item: [question, [options...], explanation, answerIndex?]
   When answerIndex is given, options keep their order; otherwise option 0 is correct and options get shuffled. */
window.LESSON_ENG = (function () {
  const V = {};
  // word | meaning | example with [word] | Arabic translation | other forms
  V[1] = `circulation|الدورة الدموية|Exercise improves blood [circulation].|الرياضة تحسن الدورة الدموية.|
coordination|التناسق والتحكم بالحركة|Lack of sleep affects your [coordination].|قلة النوم تأثر على تناسق حركتك.|
cellular repair|إصلاح الخلايا|[Cellular repair] happens while we sleep.|إصلاح الخلايا يصير واحنا نايمين.|
fatigue|تعب شديد|She felt extreme [fatigue] after a long shift.|حست بتعب شديد بعد شفت طويل.|
alertness|اليقظة والانتباه|Coffee increases [alertness].|القهوة تزيد الانتباه.|
demand|حاجة أو طلب قوي|Exercise increases the body's [demand] for oxygen.|الرياضة تزيد حاجة الجسم للأكسجين.|
influence|تأثير / يأثر|Stress can [influence] your health.|التوتر ممكن يأثر على صحتك.|
conserve|يحافظ على / يوفر|The body [conserves] energy during sleep.|الجسم يوفر طاقته وقت النوم.|
infection|التهاب أو عدوى|The wound developed an [infection].|الجرح صار فيه التهاب.|
activate|يفعّل أو يشغّل|Exercise [activates] the muscles.|الرياضة تشغّل العضلات.|
release|يفرز أو يطلق|The brain [releases] hormones during sleep.|المخ يفرز هرمونات وقت النوم.|
constantly|باستمرار|The heart works [constantly].|القلب يشتغل باستمرار.|
convert|يحوّل|The body [converts] food into energy.|الجسم يحوّل الأكل لطاقة.|
adjust|يعدّل|The doctor [adjusted] the medication dose.|الدكتور عدّل جرعة الدوا.|
restore|يرجّع الشي لحالته الطبيعية|Rest helps [restore] your energy.|الراحة تساعد ترجّع طاقتك.|
rely on|يعتمد على|Patients [rely on] nurses for care.|المرضى يعتمدون على الممرضات بالرعاية.|
metabolism|الأيض (حرق الطاقة)|Exercise speeds up your [metabolism].|الرياضة تسرّع الأيض عندك.|
motivation|الحماس أو الدافع|He lost his [motivation] to exercise.|راح حماسه للرياضة.|
complicated|معقد|The surgery was [complicated].|العملية كانت معقدة.|
rapid|سريع|The patient had a [rapid] heartbeat.|المريض كانت نبضات قلبه سريعة.|rapidly (adv.)
temporary|مؤقت|The pain is only [temporary].|الألم مؤقت بس.|
tremble|يرجف|Her hands [trembled] from the cold.|إيدينها رجفت من البرد.|
weaken|يضعف|Lack of sleep [weakens] the immune system.|قلة النوم تضعف المناعة.|
intake|الكمية اللي ياكلها أو يشربها الشخص|Reduce your sugar [intake].|قلل كمية السكر اللي تاكلها.|
disrupt|يخرب أو يقطع شي طبيعي|Noise can [disrupt] your sleep.|الإزعاج ممكن يخرب نومك.|
sore throat|ألم بالحلق|He has a [sore throat] and can't swallow.|عنده ألم بالحلق وما يقدر يبلع.|
noticeable|ملحوظ أو واضح|There was a [noticeable] improvement.|كان في تحسن واضح.|`;
  V[2] = `immediately|فورًا|Call the doctor [immediately].|اتصل بالدكتور فورًا.|
involuntary|لا إرادي|Blinking is an [involuntary] action.|رمشة العين حركة لا إرادية.|
process|يعالج المعلومات أو يفهمها|The brain [processes] information quickly.|المخ يعالج المعلومات بسرعة.|
respond|يستجيب|The body [responds] to pain.|الجسم يستجيب للألم.|
neuron|خلية عصبية|[Neurons] carry messages to the brain.|الخلايا العصبية تنقل الرسايل للمخ.|
signal|إشارة|Nerves send [signals] to the brain.|الأعصاب ترسل إشارات للمخ.|
receptor|مستقبِل (يحس بالتغيير)|Skin [receptors] detect heat.|مستقبلات الجلد تحس بالحرارة.|
sensation|إحساس|He lost [sensation] in his leg.|فقد الإحساس في رجله.|
autonomic|تلقائي (بدون تحكم)|Breathing is controlled by the [autonomic] nervous system.|التنفس يتحكم فيه الجهاز العصبي التلقائي.|
gradually|تدريجيًا|Her condition [gradually] improved.|حالتها تحسنت تدريجيًا.|
stable|مستقر|The patient's condition is [stable].|حالة المريض مستقرة.|
regulation|تنظيم|Temperature [regulation] keeps the body healthy.|تنظيم الحرارة يخلي الجسم صحي.|
maintain|يحافظ على|The body [maintains] a normal temperature.|الجسم يحافظ على حرارة طبيعية.|
complex|معقد (فيه أجزاء كثيرة)|The nervous system is very [complex].|الجهاز العصبي معقد وايد.|
pathway|مسار|Signals travel along nerve [pathways].|الإشارات تمشي بمسارات الأعصاب.|
compression|ضغط|[Compression] of the nerve caused pain.|الضغط على العصب سبب ألم.|
paralysis|شلل|The injury caused [paralysis] in his legs.|الإصابة سببت شلل في رجوله.|
adaptation|تكيّف|[Adaptation] to the new condition takes time.|التكيف مع الحالة الجديدة ياخذ وقت.|
rehabilitation|إعادة تأهيل|He started [rehabilitation] after the accident.|بدأ إعادة التأهيل بعد الحادث.|
dementia|الخرف|[Dementia] causes memory loss.|الخرف يسبب فقدان الذاكرة.|
cognitive|إدراكي (تفكير وذاكرة)|Puzzles improve [cognitive] skills.|الألغاز تحسن المهارات الإدراكية.|
decline|تراجع تدريجي|There was a [decline] in her memory.|صار تراجع في ذاكرتها.|
geriatrics|طب كبار السن|He works in [geriatrics].|يشتغل في طب كبار السن.|
specialist|أخصائي|She saw a heart [specialist].|راحت لأخصائي قلب.|
misrecognition|عدم التعرف على أشخاص أو أماكن مألوفة|[Misrecognition] of family members is common in dementia.|عدم التعرف على الأهل منتشر عند مرضى الخرف.|
wander|يتمشى بدون هدف|The patient [wandered] out of the room.|المريض طلع من الغرفة يتمشى بدون هدف.|
disruptive|مزعج أو يخرب الروتين|His behavior was [disruptive].|كانت تصرفاته مزعجة.|
distressing|مقلق أو مؤلم نفسيًا|The news was [distressing] for the family.|الخبر كان مؤلم للعايلة.|
emotional toll|عبء نفسي|Caring for a sick parent has an [emotional toll].|الاهتمام بأب أو أم مريض له عبء نفسي.|
intense|شديد|She felt [intense] pain.|حست بألم شديد.|
confused|متلخبط|The old man was [confused].|الرجل الكبير كان متلخبط.|
disoriented|تايه، ما يدري وين هو|After surgery, he felt [disoriented].|بعد العملية حس إنه تايه.|
dramatic|مفاجئ وكبير|There was a [dramatic] change in his health.|صار تغير كبير ومفاجئ في صحته.|
mentally stimulating|ينشّط العقل|Reading is [mentally stimulating].|القراءة تنشّط العقل.|
progress|يتقدم أو يتطور|The disease [progresses] slowly.|المرض يتطور ببطء.|
dignity|الكرامة|Treat patients with [dignity].|عامل المرضى بكرامة.|
resilience|القدرة على التعافي من الصعاب|She showed great [resilience].|بيّنت قوة تحمل كبيرة.|resilient (adj.)`;
  V[3] = `take for granted|ما يقدّر الشي لأنه متعود عليه|We [take] our health [for granted].|احنا ما نقدّر صحتنا لأننا متعودين عليها.|
network|شبكة|The body has a [network] of blood vessels.|الجسم فيه شبكة من الأوعية الدموية.|
pressure|ضغط|High blood [pressure] is dangerous.|ضغط الدم العالي خطير.|
mechanism|آلية|Sweating is a cooling [mechanism].|العرق آلية تبريد.|
range|مدى أو نطاق|His blood pressure is within the normal [range].|ضغطه ضمن النطاق الطبيعي.|
define|يعرّف|Can you [define] this word?|تقدر تعرّف هالكلمة؟|
estimate|يقدّر تقريبًا|[Estimate] how much water you drink daily.|قدّر تقريبًا كم تشرب ماي باليوم.|
affect|يأثر على|Smoking [affects] the lungs.|التدخين يأثر على الرية.|
require|يحتاج أو يتطلب|This surgery [requires] a specialist.|هالعملية تحتاج أخصائي.|
aspect|جانب|Sleep is an important [aspect] of health.|النوم جانب مهم من الصحة.|
analyze|يحلل|The lab [analyzes] blood samples.|المختبر يحلل عينات الدم.|
fascinating|مثير للاهتمام جدًا|The human brain is [fascinating].|مخ الإنسان شي مذهل.|
community|مجتمع|The hospital serves the local [community].|المستشفى يخدم المجتمع المحلي.|
survivor|ناجي|She is a cancer [survivor].|هي نجت من السرطان.|
indicate|يدل على|Fever [indicates] an infection.|الحرارة تدل على وجود التهاب.|
consistent|ثابت أو منتظم|Her results were [consistent].|نتايجها كانت ثابتة.|
significant|كبير أو مهم|There was a [significant] improvement.|كان في تحسن كبير.|
evidence|دليل|The tests provided [evidence] of infection.|الفحوصات أعطت دليل على وجود التهاب.|
trace|يتتبع الأصل|Doctors [traced] the illness to bad food.|الدكاترة تتبعوا المرض ولقوا سببه أكل خربان.|
source|مصدر|Fruit is a good [source] of vitamins.|الفواكه مصدر زين للفيتامينات.|
consume|يستهلك (ياكل أو يشرب)|Don't [consume] too much sugar.|لا تاكل سكر وايد.|
conclude|يستنتج|The doctor [concluded] it was an allergy.|الدكتور استنتج إنها حساسية.|
confirm|يأكد|The X-ray [confirmed] the fracture.|الأشعة أكدت الكسر.|
modify|يعدّل لتحسين|He [modified] his diet.|عدّل أكله.|
identify|يتعرف على أو يحدد|The test [identified] the virus.|الفحص حدد الفيروس.|
alternative|بديل|Walking is an [alternative] to running.|المشي بديل عن الركض.|
commit (to)|يلتزم بـ|She [committed] to a healthy diet.|التزمت بأكل صحي.|
ultimately|في النهاية|[Ultimately], he recovered.|في النهاية تعافى.|`;
  V[4] = `framework|هيكل أو إطار أساسي|Hospitals follow a [framework] of rules.|المستشفيات تمشي على إطار من القوانين.|
comprise|يتكون من (بدون of)|The team [comprises] five doctors.|الفريق يتكون من خمس دكاترة.|
vulnerable|معرّض للأذى أو ضعيف|Older adults are [vulnerable] to fractures.|كبار السن معرضين للكسور.|
contract|(1) العضلة تنقبض (2) يلتقط مرض|Muscles [contract] when you lift weights.|العضلات تنقبض لما تشيل أوزان.|
flex|يثني المفصل|[Flex] your arm at the elbow.|اثن يدك عند الكوع.|
extend|يمد أو يفرد|[Extend] your leg straight.|مدّ رجلك عدل.|
rotate|يلف أو يدوّر|[Rotate] your shoulder slowly.|لفّ كتفك بشويش.|
fracture|كسر بالعظم|The X-ray showed a [fracture].|الأشعة بيّنت كسر.|
phase|مرحلة|He is in the first [phase] of recovery.|هو في أول مرحلة من التعافي.|
restrict|يحدد أو يضيّق|The cast [restricts] arm movement.|الجبس يقيّد حركة اليد.|
sustain|(1) يتعرض لإصابة (2) يحافظ على استمرار شي|He [sustained] a head injury.|تعرض لإصابة في راسه.|
resume|يرجع يكمل بعد توقف|She [resumed] work after surgery.|رجعت للشغل بعد العملية.|
instantly|فورًا|The pain stopped [instantly].|الألم وقف فورًا.|
reveal|يظهر أو يكشف|The scan [revealed] a tumor.|كشفت الأشعة ورم.|
undergo|يخضع لـ (علاج أو عملية)|He will [undergo] surgery tomorrow.|بيسوي عملية باجر.|
unique|فريد أو مميز|Every patient is [unique].|كل مريض له حالة خاصة.|
prospect|احتمال بالمستقبل|The [prospect] of recovery is good.|احتمال التعافي زين.|
experimental|تجريبي|This is an [experimental] treatment.|هذا علاج تجريبي.|
injection|إبرة|The nurse gave him an [injection].|الممرضة عطته إبرة.|
assessment|تقييم|The therapist did a full [assessment].|المعالج سوى تقييم كامل.|
abandon|يتخلى عن أو يترك|Don't [abandon] your treatment early.|لا تترك علاجك بدري.|
mobility|القدرة على الحركة|Exercise improves [mobility].|الرياضة تحسن القدرة على الحركة.|`;
  V[5] = `absorb|يمتص / يستوعب (يفهم)|The small intestine [absorbs] most nutrients from food.|الأمعاء الدقيقة تمتص أغلب العناصر الغذائية من الأكل.|absorption (n.)
accurate|دقيق / صحيح بالتفاصيل|[Accurate] test results are important for a correct diagnosis.|نتايج الفحص الدقيقة مهمة عشان يكون التشخيص صح.|accurately (adv.), accuracy (n.)
assumption|افتراض (شي نصدقه بدون دليل)|The doctor did not make an [assumption]; she ordered a blood test.|الدكتورة ما افترضت شي من عندها، طلبت فحص دم.|assume (v.)
breakthrough|اكتشاف مهم / إنجاز كبير|The new vaccine was a major [breakthrough] in medicine.|اللقاح الجديد كان إنجاز كبير بالطب.|
detect|يكتشف / يلاحظ (شي صعب ينشاف)|An endoscopy can [detect] small ulcers in the stomach.|المنظار يقدر يكتشف قرح صغيرة بالمعدة.|detection (n.)
distinguish|يميّز / يفرّق بين شيئين|Doctors must [distinguish] between a stomach ulcer and heartburn.|الدكاترة لازم يفرقون بين قرحة المعدة والحموضة.|distinction (n.)
frequent|متكرر / يصير واجد|The patient complained of [frequent] stomach pain.|المريض اشتكى من ألم معدة متكرر.|frequently (adv.), frequency (n.)
hypothesis|فرضية (فكرة يختبرونها)|The researchers tested the [hypothesis] that fibre reduces constipation.|الباحثين اختبروا فرضية إن الألياف تقلل الإمساك.|pl. hypotheses
inflamed|ملتهب / التهاب|The surgeon removed the [inflamed] appendix.|الجراح شال الزايدة الملتهبة.|inflammation (n.), inflame (v.)
primarily|بشكل أساسي / غالبًا|Nutrients are [primarily] absorbed in the small intestine.|العناصر الغذائية تنمتص بشكل أساسي بالأمعاء الدقيقة.|primary (adj.)
transform|يحوّل / يغيّر بالكامل|Digestion [transforms] food into energy.|الهضم يحوّل الأكل لطاقة.|transformation (n.)
persistent|مستمر / ما يروح|A [persistent] cough needs a medical check.|الكحة المستمرة تحتاج فحص طبي.|persist (v.), persistence (n.)
initially|بالبداية|[Initially], the wound looked small, but it became infected after a few days.|بالبداية الجرح كان شكله صغير، بس التهب بعد كم يوم.|initial (adj.)
unconventional|غير تقليدي|Some clinics use [unconventional] treatments, such as music therapy.|بعض العيادات تستخدم علاجات غير تقليدية، مثل العلاج بالموسيقى.|conventional = تقليدي
react (to)|يتحسس من / يتفاعل مع|Some children [react] to peanuts with a rash and swelling.|بعض الأطفال يتحسسون من الفول السوداني ويطلع لهم طفح وانتفاخ.|reaction (n.)
reluctant|متردد / مو حاب يسوي الشي|Some children are [reluctant] to take bitter medication.|بعض الأطفال مو حابين ياخذون الدوا المر.|reluctance (n.), reluctantly (adv.)
trigger|يسبب / يحفّز (فجأة)|Cold air sometimes [triggers] an asthma attack.|الهوا البارد أحيانًا يسبب نوبة ربو.|
eliminate|يشيل / يتخلص من|The dietitian asked him to [eliminate] sugary drinks.|أخصائية التغذية طلبت منه يشيل المشروبات اللي فيها سكر.|elimination (n.)
cope (with)|يتأقلم مع / يتعامل مع|The nurse taught him how to [cope] with pain after surgery.|الممرضة علمته شلون يتعامل مع الألم بعد العملية.|
crucial|حاسم / مهم جدًا|Early diagnosis is [crucial] for colon cancer patients.|التشخيص المبكر مهم جدًا لمرضى سرطان القولون.|
challenge|تحدي|The first night shift alone is a big [challenge].|أول نوبة ليلية بروحها تحدي كبير.|challenging (adj.)`;
  V[6] = `encounter|يواجه / يتعرض لـ (بدون تخطيط)|The immune system remembers germs that it has [encountered] before.|جهاز المناعة يتذكر الجراثيم اللي واجهها قبل.|
immunity|مناعة|Vaccines help the body build [immunity] against diseases.|اللقاحات تساعد الجسم يبني مناعة ضد الأمراض.|immune (adj.), immunize (v.)
function|وظيفة / يشتغل صح|The machine does not [function] properly.|الجهاز ما يشتغل صح.|functional (adj.)
component|مكوّن / جزء|Antibodies are an important [component] of the immune system.|الأجسام المضادة جزء مهم من جهاز المناعة.|
considerably|بشكل كبير / واجد|The condition improved [considerably] after treatment.|الحالة تحسنت واجد بعد العلاج.|considerable (adj.)
beneficial|مفيد|Regular exercise is [beneficial] for the immune system.|الرياضة المنتظمة مفيدة لجهاز المناعة.|benefit (n./v.)
diversity|تنوّع|A [diversity] of bacteria lives in the human gut.|فيه تنوع من البكتيريا تعيش بأمعاء الإنسان.|diverse (adj.)
sufficient|كافي|The patient did not get [sufficient] sleep.|المريض ما نام نوم كافي.|sufficiently (adv.)
contribute (to)|يساهم في / يكون من الأسباب|Stress can [contribute] to a weak immune system.|التوتر ممكن يساهم بضعف جهاز المناعة.|contribution (n.)
fluctuate|يتذبذب (يطلع وينزل)|The patient's temperature [fluctuated] during the night.|حرارة المريض كانت تطلع وتنزل طول الليل.|fluctuation (n.)
transmit|ينقل (مرض) / ينتقل|The flu virus is [transmitted] through coughing.|فيروس الإنفلونزا ينتقل عن طريق الكحة.|transmission (n.)
anticipate|يتوقع ويستعد|Doctors [anticipate] more flu cases in winter.|الدكاترة يتوقعون حالات إنفلونزا أكثر بالشتا ويستعدون لها.|anticipation (n.)
sterilize|يعقّم / معقّم|The nurse [sterilized] the instruments before surgery.|الممرضة عقمت الأدوات قبل العملية.|sterile (adj.), sterilization (n.)
transplant|زراعة عضو|The patient needed a kidney [transplant].|المريض كان يحتاج زراعة كلية.|
donor|متبرع|Her brother was the [donor] for her kidney transplant.|أخوها كان المتبرع لزراعة الكلية.|donate (v.), donation (n.)
compatible|متوافق|The donor's blood type must be [compatible] with the patient's.|فصيلة دم المتبرع لازم تكون متوافقة مع فصيلة المريض.|compatibility (n.)
confine|يحصر / يحبس بمكان|After the transplant, the patient was [confined] to a sterile room.|بعد الزراعة، المريض انحصر بغرفة معقمة.|confinement (n.) · be confined to bed = يلزم السرير
eventually|بالنهاية / في الآخر|The patient [eventually] recovered after months of treatment.|المريض بالنهاية تعافى بعد شهور من العلاج.|eventual (adj.)
outcome|النتيجة النهائية|Early treatment usually leads to a better [outcome].|العلاج المبكر عادةً يوصل لنتيجة أحسن.|
approach|طريقة / أسلوب (للتعامل مع مشكلة)|The doctors chose a new [approach] to treating the infection.|الدكاترة اختاروا طريقة جديدة لعلاج العدوى.|
ethical|أخلاقي|Selling organs raises serious [ethical] questions.|بيع الأعضاء يطرح أسئلة أخلاقية خطيرة.|ethics (n.), ethically (adv.)`;
  V[7] = `obtain|يحصل على|The nurse [obtained] a sputum sample from the patient.|الممرضة حصلت على عينة بلغم من المريض.|
volume|كمية / حجم|Spirometry measures the [volume] of air a person can breathe out.|فحص التنفس يقيس حجم الهوا اللي يقدر الشخص يطلعه.|
approximately|تقريبًا|The test takes [approximately] ten minutes.|الفحص ياخذ تقريبًا عشر دقايق.|approximate (adj.)
vary|يختلف / يتغير حسب الحالة|Normal lung volume [varies] with age and height.|حجم الرئة الطبيعي يختلف حسب العمر والطول.|variation (n.), various (adj.), variety (n.)
minimize|يقلل لأقل حد|Wearing a mask [minimizes] the spread of infection.|لبس الكمام يقلل انتشار العدوى لأقل حد.|minimum (n.), minimal (adj.)
chronic|مزمن|Asthma is a [chronic] disease of the airways.|الربو مرض مزمن بالمجاري التنفسية.|chronically (adv.)
duration|المدة|The [duration] of the treatment is two weeks.|مدة العلاج أسبوعين.|
monitor|يراقب|Nurses [monitor] the patient's oxygen levels every hour.|الممرضات يراقبون مستوى الأكسجين عند المريض كل ساعة.|monitoring (n.)
irreversible|ما ينعكس / ما يرجع مثل قبل|Smoking can cause [irreversible] lung damage.|التدخين ممكن يسبب ضرر بالرئة ما يرجع مثل ما كان.|reverse (v.), reversible (adj.)
impaired|متضرر / ما يشتغل طبيعي|The patient has [impaired] lung function.|المريض عنده وظيفة رئة متضررة.|impair (v.), impairment (n.)
overall|شامل / عام (كل شي مع بعض)|The [overall] condition of the patient improved.|الحالة العامة للمريض تحسنت.|
subsequently|لاحقًا / بعدين|The patient had a fever and [subsequently] developed pneumonia.|المريض كانت عنده حرارة وبعدين صار عنده التهاب رئوي.|subsequent (adj.)
diminish|يقل / يضعف|Lung capacity [diminishes] with age.|سعة الرئة تقل مع العمر.|
interval|فترة (بين حدثين)|The patient takes the inhaler at regular [intervals].|المريض ياخذ البخاخ على فترات منتظمة.|
intervention|تدخل (طبي)|Early [intervention] can prevent serious complications.|التدخل المبكر ممكن يمنع مضاعفات خطيرة.|intervene (v.)
incidence|معدل حدوث / نسبة انتشار|The [incidence] of asthma is higher in cities.|معدل الإصابة بالربو أعلى بالمدن.|incident (n.)
exceed|يتجاوز / يزيد عن|Patients must not [exceed] the prescribed dose.|المرضى لازم ما يتجاوزون الجرعة الموصوفة.|excess (n.), excessive (adj.)
factor|عامل / سبب|Smoking is the main risk [factor] for lung cancer.|التدخين هو عامل الخطر الأساسي لسرطان الرئة.|
expose|يعرّض (لشي ضار)|Workers who are [exposed] to dust may develop lung disease.|العمال اللي يتعرضون للغبار ممكن يصير عندهم مرض بالرئة.|exposure (n.)
induce|يحفّز / يسبب|Exercise can [induce] an asthma attack in some patients.|الرياضة ممكن تسبب نوبة ربو عند بعض المرضى.|induction (n.)
potential|محتمل|Doctors discussed the [potential] risks of the surgery.|الدكاترة ناقشوا المخاطر المحتملة للعملية.|potentially (adv.)
enhance|يعزز / يحسّن|Breathing exercises can [enhance] lung function.|تمارين التنفس ممكن تحسن وظيفة الرئة.|enhancement (n.)`;
  V[8] = `distributed|يوزَّع / ينتشر بأماكن مختلفة|Hormones are [distributed] throughout the body by the blood.|الهرمونات تتوزع بالجسم عن طريق الدم.|distribute (v.), distribution (n.)
concentration|تركيز (كمية المادة بسائل)|The doctor measured the glucose [concentration] in her blood.|الدكتور قاس تركيز السكر بدمها.|concentrate (v.)
region|منطقة بالجسم / منطقة جغرافية|The pain is in the lower back [region].|الألم في منطقة أسفل الظهر.|regional (adj.)
inhibit|يمنع / يبطّئ|Some hormones [inhibit] the release of other hormones.|بعض الهرمونات تمنع إفراز هرمونات ثانية.|inhibition (n.)
disorder|اضطراب (مرض يخلي عضو ما يشتغل صح)|Thyroid [disorders] can cause fatigue.|اضطرابات الغدة الدرقية ممكن تسبب تعب.|
adversely|بشكل سلبي وضار|Stress can [adversely] affect blood sugar.|التوتر ممكن يأثر بشكل سلبي على السكر.|adverse (adj.)
deficiency|نقص (بشي أساسي)|Vitamin D [deficiency] can weaken the bones.|نقص فيتامين د ممكن يضعف العظام.|deficient (adj.)
alter|يغيّر|Some medications [alter] hormone levels.|بعض الأدوية تغيّر مستوى الهرمونات.|alteration (n.)
accumulate|يتجمع / يتراكم تدريجيًا|Fluid can [accumulate] in the lungs.|السوائل ممكن تتجمع بالرئة.|accumulation (n.)
abnormal|غير طبيعي (ومقلق)|The test showed an [abnormal] result.|الفحص بيّن نتيجة غير طبيعية.|abnormally (adv.), abnormality (n.)
investigate|يبحث ويدرس السبب|Doctors [investigate] the cause of the fatigue.|الدكاترة يبحثون عن سبب التعب.|investigation (n.)
conduct|يجري / ينظّم (نشاط أو دراسة)|The team [conducted] a study on diabetes.|الفريق أجرى دراسة عن السكري.|
series|سلسلة (أشياء متشابهة ورا بعض)|The patient had a [series] of blood tests.|المريض سوى سلسلة فحوصات دم.|
impact|تأثير قوي|Exercise has a positive [impact] on health.|الرياضة لها تأثير إيجابي على الصحة.|
prior|سابق / قبل (prior to = قبل)|Stop eating [prior] to the test.|وقف الأكل قبل الفحص.|
evaluate|يقيّم بعد تفكير|The doctor [evaluated] the patient's condition.|الدكتور قيّم حالة المريض.|evaluation (n.)
appropriate|مناسب|Choose an [appropriate] treatment.|اختار علاج مناسب.|appropriately (adv.)
achieve|يحقق (بعد جهد)|She [achieved] good control of her blood sugar.|حققت تحكم زين بسكر الدم.|achievement (n.)`;

  const UNIT_NAMES = { 1: 'الجسم والمهن الصحية', 2: 'الجهاز العصبي', 3: 'القلب والدورة الدموية', 4: 'العظام والعضلات', 5: 'الجهاز الهضمي', 6: 'جهاز المناعة', 7: 'الجهاز التنفسي', 8: 'الغدد الصماء' };

  const vocab = {};
  for (const u in V) vocab[u] = V[u].trim().split('\n').map(l => { const [w, m, e, t, f] = l.split('|'); return { w, m, e, t, f: f || '' }; });

  // irregular verbs: base|past|V3|meaning
  const IRR = `begin|began|begun|يبدأ
become|became|become|يصير
bleed|bled|bled|ينزف
break|broke|broken|يكسر
bring|brought|brought|يجيب
choose|chose|chosen|يختار
do|did|done|يسوي
draw|drew|drawn|يسحب (دم) / يرسم
eat|ate|eaten|ياكل
drink|drank|drunk|يشرب
fall|fell|fallen|يطيح
feel|felt|felt|يحس
find|found|found|يلقى
give|gave|given|يعطي
grow|grew|grown|ينمو
hold|held|held|يمسك
keep|kept|kept|يحتفظ
lead|led|led|يقود
leave|left|left|يطلع
lose|lost|lost|يخسر
make|made|made|يصنع
rise|rose|risen|يرتفع
see|saw|seen|يشوف
send|sent|sent|يرسل
show|showed|shown|يبيّن
spread|spread|spread|ينتشر
take|took|taken|ياخذ
teach|taught|taught|يعلّم
undergo|underwent|undergone|يخضع لـ
write|wrote|written|يكتب
cut|cut|cut|يقص (ما تتغير)
put|put|put|يحط (ما تتغير)
set|set|set|يحدد (ما تتغير)`.split('\n').map(l => { const [b, p, v3, m] = l.split('|'); return { b, p, v3, m }; });

  const NOTPOSS = `consist (of)|يتكون من
seem|يبين
appear|يظهر
happen|يصير
occur|يصير
disappear|يختفي
arrive|يوصل
exist|يوجد
remain|يبقى
go|يروح
come|يجي
recover|يتعافى
sleep|ينام
sneeze|يعطس
develop|يتطور / يظهر
die|يموت
fall|يطيح
subside|يهدا
rise|يرتفع
last|يستمر`.split('\n').map(l => { const [v, m] = l.split('|'); return { v, m }; });

  const G = {};
  G.pas = [
    ["At the beginning of each shift, the nurse ___ the patients' records.", ["checks", "is checked", "are checked", "check"], "الممرضة تقدر تشيك بنفسها ← Active، وبعد الفراغ اسم (the records)، والفاعل مفرد ← checks."],
    ["The medication schedule ___ by the doctor.", ["is reviewed", "reviews", "are reviewed", "reviewed"], "الجدول ما يراجع نفسه، وبعد الفراغ by + شخص ← Passive، ومفرد ← is reviewed."],
    ["The instruments ___ carefully before surgery.", ["are sterilized", "sterilize", "is sterilized", "sterilized"], "الأدوات ما تعقم نفسها، وبعد الفراغ بس carefully ← Passive، وجمع ← are."],
    ["The patient ___ the medicine every morning.", ["receives", "is received", "are received", "receive"], "فخ! المريض يستلم (receive) بنفسه ← Active. لا تحسب المريض دايمًا Passive."],
    ["Blood ___ by the heart.", ["is pumped", "pumps", "are pumped", "is pump"], "الدم ما يضخ نفسه + by ← Passive. blood ما ينعد ← مفرد دايمًا ← is pumped."],
    ["The samples ___ to the laboratory yesterday.", ["were sent", "are sent", "was sent", "were send"], "yesterday ← ماضي، العينات ما ترسل نفسها ← Passive، جمع ← were + V3 (sent)."],
    ["The heart ___ of four chambers.", ["consists", "is consisted", "are consisted", "consist"], "consist (of) ما لها Passive أبدًا. القلب مفرد ← consists."],
    ["Patients with diabetes ___ their blood sugar at home.", ["check", "are checked", "checks", "is checked"], "المرضى يقدرون يشيكون، بعد الفراغ اسم ← Active. جمع ← بدون s."],
    ["The results ___ regularly.", ["are monitored", "monitor", "is monitored", "monitors"], "بعد الفراغ ما في اسم، بس regularly ← Passive. results جمع ← are."],
    ["Nurses ___ the samples carefully.", ["label", "are labelled", "labels", "is labelled"], "بعد الفراغ اسم (the samples) ← Active. Nurses جمع ← label."],
    ["The wound ___ every day by the nurse.", ["is cleaned", "cleans", "are cleaned", "clean"], "الجرح ما ينظف نفسه + by ← Passive مفرد."],
    ["A blood test ___ by the doctor yesterday.", ["was ordered", "is ordered", "ordered", "were ordered"], "yesterday ماضي + by ← Passive، مفرد ← was ordered."],
    ["Fever ___ when the body fights an infection.", ["develops", "is developed", "are developed", "develop"], "develop (بمعنى يظهر/يتطور) من الأفعال اللي ما لها Passive. Fever مفرد ← develops."],
    ["The pain ___ after an hour.", ["subsides", "is subsided", "are subsided", "subside"], "subside (يهدا) ما له مفعول ← ما يصير Passive."],
    ["Choose the correct passive: The doctor examines the patients every morning.", ["The patients are examined by the doctor every morning.", "The patients is examined by the doctor every morning.", "The patients examine the doctor every morning.", "The patients are examine by the doctor every morning."], "المفعول (patients) جمع صار بالبداية ← are + V3 (examined) + by the doctor."],
    ["Choose the correct passive: The physiotherapist teaches patients exercises.", ["Patients are taught exercises by the physiotherapist.", "Patients are teached exercises by the physiotherapist.", "Patients is taught exercises by the physiotherapist.", "Patients taught exercises by the physiotherapist."], "teach فعل شاذ ← taught. Patients جمع ← are."],
    ["Choose the correct passive: The heart pumps blood.", ["Blood is pumped by the heart.", "Blood are pumped by the heart.", "Blood pumped by the heart.", "The heart is pumped by blood."], "blood مفرد ← is pumped. والخيار الأخير المعنى انعكس."],
    ["Choose the correct passive: The patient arrives at the clinic at 8 a.m.", ["Not possible", "The clinic is arrived by the patient at 8 a.m.", "The patient is arrived at the clinic at 8 a.m.", "The patient was arrived at the clinic at 8 a.m."], "arrive ما له مفعول (يوصل شنو؟ ما في) ← Not possible.", 0],
    ["Choose the correct passive: They check the oxygen levels.", ["The oxygen levels are checked by them.", "The oxygen levels are checked by they.", "The oxygen levels is checked by them.", "The oxygen levels are check by them."], "بعد by: they ← them. levels جمع ← are + checked."],
    ["Choose the correct passive: She records the results.", ["The results are recorded by her.", "The results are recorded by she.", "The results is recorded by her.", "The results recorded by her."], "بعد by: she ← her. results جمع ← are recorded."],
    ["Choose the correct passive: The nurse must check the oxygen.", ["The oxygen must be checked by the nurse.", "The oxygen must checked by the nurse.", "The oxygen must is checked by the nurse.", "The oxygen must be check by the nurse."], "مع modal: modal + be + V3."],
    ["Choose the correct passive: The doctor examined the patient who had a fever.", ["The patient who had a fever was examined by the doctor.", "The patient who had a fever is examined by the doctor.", "The patient who had a fever examined the doctor.", "The patient who had a fever were examined by the doctor."], "الجملة ماضي ← was. والـ adjective clause (who had a fever) ينتقل مع اسمه وما يتغير."],
    ["Choose the correct passive: The patient follows the instructions.", ["The instructions are followed by the patient.", "The instructions is followed by the patient.", "The patient is followed by the instructions.", "The instructions followed by the patient."], "المفعول instructions جمع ← are followed by."],
    ["Choose the correct passive: The cough lasts for two weeks.", ["Not possible", "Two weeks are lasted by the cough.", "The cough is lasted for two weeks.", "The cough was lasted for two weeks."], "last (يستمر) ما له مفعول ← Not possible.", 0],
    ["Choose the correct passive: The nurses examine patients who have breathing problems every morning.", ["Patients who have breathing problems are examined by the nurses every morning.", "Patients who have breathing problems is examined by the nurses every morning.", "Patients who have breathing problems examine the nurses every morning.", "Patients who have breathing problems examine by the nurses every morning."], "شيك: المفعول صار بالبداية؟ are صح (جمع)؟ فيه V3؟ المعنى ما انعكس؟"],
    ["Which verb can NOT be passive?", ["happen", "examine", "record", "treat"], "happen ما له مفعول ← ما يصير Passive."],
    ["Which verb can NOT be passive?", ["seem", "sterilize", "monitor", "measure"], "seem / appear ما لهم مفعول."],
    ["Which verb can NOT be passive?", ["recover", "check", "test", "label"], "recover (يتعافى) ما له مفعول."],
    ["Which verb can NOT be passive?", ["exist", "send", "write", "teach"], "exist / remain ما لهم مفعول."],
    ["When the blank is followed by 'by + person', the answer is usually:", ["Passive", "Active", "Not possible", "Past simple only"], "by + شخص بعد الفراغ ← Passive."],
  ];
  G.sva = [
    ["The list of patients who need a blood test ___ on the desk.", ["is", "are", "were", "be"], "head noun = list (مفرد). اشطبي of patients و who need a blood test."],
    ["The blood test results ___ ready.", ["are", "is", "was", "has"], "اسم مركب: آخر اسم هو الـ head ← results جمع."],
    ["The patient's blood pressure ___ high.", ["is", "are", "were", "have"], "الاسم اللي معاه 's ما يكون head. الـ head = pressure مفرد."],
    ["A lot of information ___ online.", ["is", "are", "were", "have"], "بعد a lot of نشوف الاسم: information ما ينعد ← مفرد."],
    ["Many patients ___ waiting.", ["are", "is", "was", "has"], "many + جمع ← are."],
    ["A piece of equipment ___ broken.", ["is", "are", "were", "have"], "كلمة العد (piece) هي الـ head ← مفرد."],
    ["Two bottles of water ___ cold.", ["are", "is", "was", "has"], "الـ head = bottles جمع."],
    ["The box of gloves and masks ___ empty.", ["is", "are", "were", "have"], "and داخل العبارة (of gloves and masks) ما يجمّع الفاعل. head = box."],
    ["Drinks that contain a lot of sugar ___ the teeth.", ["damage", "damages", "is damage", "damaging"], "الفعل داخل الـ clause (contain) مو الفعل الرئيسي. head = drinks جمع."],
    ["Dr. Mona, who trains the new nurses, ___ on Mondays.", ["teaches", "teach", "are teaching", "have taught"], "غطي اللي بين الفاصلتين ← Dr. Mona مفرد."],
    ["The doctor and the nurse ___ the chart.", ["check", "checks", "is checking", "has checked"], "X and Y ← جمع."],
    ["Measles ___ quickly.", ["spreads", "spread", "are spreading", "have spread"], "measles مفرد حتى لو فيها s."],
    ["The samples from the clinic ___ tested daily.", ["are", "is", "was", "be"], "فاعل الـ Passive: be يمشي مع الـ head (samples جمع)."],
    ["When patients exercise outside, the cold air ___ breathing hard.", ["makes", "make", "are making", "have made"], "الـ adverb clause مو الفاعل. اقفزي بعد الفاصلة: the cold air مفرد."],
    ["There ___ many patients here.", ["are", "is", "was", "has"], "There مو الفاعل، شوف اللي بعد الفعل: many patients جمع."],
    ["There ___ a lot of blood.", ["was", "were", "are", "have"], "blood ما ينعد ← مفرد ← was."],
    ["There ___ a few cases of measles.", ["were", "was", "is", "has"], "cases جمع ← were."],
    ["Every patient ___ the plan.", ["follows", "follow", "are following", "have followed"], "every / each + مفرد ← فعل مفرد."],
    ["One of the nurses ___ absent.", ["is", "are", "were", "have"], "one of + جمع ← مفرد."],
    ["The radiology department ___ on the first floor.", ["is", "are", "were", "have"], "the department / team / staff كوحدة ← مفرد."],
    ["The number of patients ___ increasing.", ["is", "are", "were", "have"], "the number of ← مفرد."],
    ["A number of patients ___ waiting.", ["are", "is", "was", "has"], "a number of ← جمع."],
    ["The amount of fluid ___ limited.", ["is", "are", "were", "have"], "the amount / the proportion of ← مفرد."],
    ["A series of tests ___ done.", ["was", "were", "are", "have"], "a series / pair / set of ← غالبًا مفرد."],
    ["A majority of patients ___.", ["recover", "recovers", "is recovering", "has recovered"], "a majority / a total / a percentage of + جمع ← جمع."],
    ["Blood travels to the lungs, which ___ it with oxygen.", ["supply", "supplies", "is supplying", "has supplied"], "داخل which / who: الفعل يمشي مع الاسم اللي قبلها مباشرة (the lungs جمع)."],
    ["The proportion of patients who need oxygen ___ in winter.", ["increases", "increase", "are increasing", "have increased"], "proportion مفرد."],
    ["They ___ their hands before every procedure.", ["wash", "washes", "is washing", "has washed"], "They دايمًا فعل جمع."],
    ["Very small stones ___ on their own.", ["pass", "passes", "is passing", "has passed"], "تخطي very small، الاسم stones جمع."],
    ["Information about the vaccine ___ online.", ["is", "are", "were", "have"], "information ما ينعد ← مفرد."],
    ["The iodine in the two cups ___ the stomach clear.", ["makes", "make", "are making", "have made"], "اشطبي in the two cups ← iodine مفرد."],
    ["Clean gloves ___ the patient.", ["protect", "protects", "is protecting", "has protected"], "الصفة ما تغير الفعل. gloves جمع."],
    ["Diabetes ___ a serious disease.", ["is", "are", "were", "have"], "diabetes مفرد."],
    ["The heart, which ___ blood, has four chambers.", ["pumps", "pump", "are pumping", "have pumped"], "الفعل داخل which يمشي مع the heart (مفرد)."],
  ];
  G.cmp = [
    ["The patient followed the instructions, ___ she recovered quickly.", ["so", "but", "yet", "or"], "الثانية نتيجة الأولى ← so (عشان جذي)."],
    ["He felt tired, ___ he finished his shift.", ["but", "so", "or", "for"], "عكس ← but."],
    ["She felt pain, ___ she continued the exercises.", ["yet", "so", "or", "for"], "yet = ومع ذلك (عكس المتوقع)."],
    ["You can take the medicine now, ___ you can take it after lunch.", ["or", "so", "yet", "for"], "خيار ← or."],
    ["She stayed at home, ___ she had a fever.", ["for", "so", "yet", "or"], "for = لأن (سبب، نادرة)."],
    ["The patient did not eat, ___ did he drink anything.", ["nor", "or", "so", "yet"], "nor = ولا (نفي)."],
    ["The technician collects the sample, ___ he sends it to the lab.", ["and", "but", "yet", "or"], "مكملات بعض (ما في تضاد) ← and."],
    ["The wound was clean, ___ the doctor stitched it.", ["so", "yet", "or", "nor"], "نتيجة ← so."],
    ["Choose the correct sentence:", ["She washed her hands, and she wore gloves.", "She washed her hands, she wore gloves.", "She washed her hands and, she wore gloves.", "She washed her hands, and wore gloves."], "جملتين كاملتين ← فاصلة + أداة. بدون أداة = comma splice."],
    ["Choose the correct sentence:", ["The therapist monitors the patient and adjusts the plan.", "The therapist monitors the patient, and adjusts the plan.", "The therapist monitors the patient, adjusts the plan.", "The therapist monitors the patient and, adjusts the plan."], "نفس الفاعل + فعلين ← بدون فاصلة."],
    ["Choose the correct sentence:", ["The scan showed no fracture, so the patient was sent home.", "The scan showed no fracture so, the patient was sent home.", "The scan showed no fracture so the patient, was sent home.", "The scan showed no fracture, the patient was sent home."], "الفاصلة قبل الأداة مو بعدها."],
    ["Choose the correct sentence:", ["The nurse took a blood sample and sent it to the laboratory.", "The nurse took a blood sample, and sent it to the laboratory.", "The nurse took a blood sample, sent it to the laboratory.", "The nurse took a blood sample and, sent it to the laboratory."], "فاعل واحد ← لا فاصلة."],
    ["What is a 'comma splice'?", ["جملتين كاملتين بينهم فاصلة بدون أداة ربط", "فاصلة قبل and بين جملتين كاملتين", "فعلين لنفس الفاعل بدون فاصلة", "جملة فيها because بالآخر"], "comma splice = فاصلة بدون أداة ← غلط."],
    ["'yet' in a compound sentence means:", ["ومع ذلك (عكس المتوقع)", "عشان جذي (نتيجة)", "أو (خيار)", "لأن (سبب)"], "yet = عكس المتوقع."],
    ["'so' in a compound sentence means:", ["عشان جذي (نتيجة)", "لأن (سبب)", "ومع ذلك", "أو"], "so = نتيجة، مو سبب."],
    ["Which is NEVER correct?", ["Adverb clause, ABOYS S+V", "IC1, and IC2", "IC1 and V2 (same subject)", "When IC1, IC2"], "ما نكتب أبدًا adverb clause وبعدها أداة ربط (مثل Although…, but…)."],
  ];
  G.adj = [
    ["The nurse ___ works here is kind.", ["who", "which", "what", "where"], "who للناس."],
    ["The doctor ordered a blood test ___ measures glucose.", ["that", "who", "what", "where"], "that للأشياء والناس، بدون فاصلة (تحديدية)."],
    ["The heart, ___ pumps blood, has four chambers.", ["which", "that", "who", "what"], "بين فاصلتين (إضافية) + شي ← which. that مع فاصلة دايمًا غلط."],
    ["Dr. Ali, ___ is a surgeon, works here.", ["who", "that", "which", "what"], "اسم شخص معروف ← إضافية بفواصل ← who."],
    ["The brain, ___ controls the body, needs oxygen.", ["which", "that", "who", "where"], "عضو واحد معروف ← إضافية ← , which ,"],
    ["Patients ___ have breathing problems are examined every morning.", ["who", "which", "whose", "where"], "ناس + تحديدية (مو كل المرضى) ← who بدون فاصلة."],
    ["The patients are monitored closely, ___ allows doctors to respond quickly.", ["which", "that", "who", "what"], ", which ممكن ترجع لكامل الجملة. ما نستخدم that هنا."],
    ["Patients who have a fever ___ rest.", ["need", "needs", "is needing", "has needed"], "الاسم مع الـ clause صار فاعل ← الفعل مع Patients (جمع)."],
    ["Choose the correct sentence:", ["The spleen, which is located on the left side, filters blood.", "The spleen, that is located on the left side, filters blood.", "The spleen which is located on the left side, filters blood.", "The spleen, which it is located on the left side, filters blood."], ", that غلط / فاصلة وحدة ناقصة / فاعل زايد (it)."],
    ["Which is correct?", ["a nurse who works at night", "a nurse who she works at night", "a nurse which works at night", "a nurse, that works at night"], "who نفسها الفاعل، لا تحط she بعدها."],
    ["Choose the correct sentence:", ["Only the patients who have a referral can see the specialist.", "Only the patients, who have a referral, can see the specialist.", "Only the patients, that have a referral, can see the specialist.", "Only the patients which have a referral can see the specialist."], "Only the / Every / All the + اسم + who ← تحديدية بدون فاصلة."],
    ["When do we put commas around an adjective clause?", ["لما الاسم معروف والمعلومة زيادة (non-restrictive)", "لما المعلومة ضرورية عشان نعرف أي واحد نقصد", "دايمًا مع that", "لما قبل الاسم a / an"], "غطي الـ clause واسألي: أعرف عن منو نتكلم؟ إي ← إضافية ← فواصل."],
    ["A medicine ___ reduces fever is called an antipyretic.", ["that", "who", "what", "whom"], "a/an + اسم ← غالبًا تحديدية بدون فاصلة. شي ← that / which."],
    ["Which rule is true about 'this / particular + noun + clause'?", ["تحديدية (بدون فاصلة)", "إضافية (بفاصلة)", "لازم that مع فاصلة", "ما ياخذ adjective clause"], "this / particular + اسم ← تحديدية."],
  ];
  G.adv = [
    ["___ the patient arrives, the therapist assesses her.", ["When", "Because", "Although", "Unless"], "وقت ← When (لما)."],
    ["The nurse writes notes ___ the doctor examines the patient.", ["while", "unless", "although", "so that"], "بنفس الوقت ← while."],
    ["Wash your hands ___ you touch the wound.", ["before", "until", "although", "because"], "قبل ← before."],
    ["Rest ___ the pain stops.", ["until", "unless", "although", "whereas"], "لين (نقطة معينة) ← until."],
    ["The nurse calls the doctor ___ the alarm sounds.", ["as soon as", "although", "unless", "so that"], "فورًا بعد ← as soon as."],
    ["She was tired ___ she did not sleep.", ["because", "although", "unless", "so that"], "سبب مباشر ← because."],
    ["___ the pain stopped, he continued the medicine.", ["Although", "Because", "If", "So that"], "عكس المتوقع ← Although (مع إن)."],
    ["Veins carry blood to the heart, ___ arteries carry it away.", ["whereas", "because", "so that", "until"], "مقارنة ← whereas (بينما)، وقبلها فاصلة حتى بالآخر."],
    ["___ a patient has a fever, the nurse informs the doctor.", ["If", "Although", "Whereas", "Until"], "شرط ← If."],
    ["You won't heal ___ you rest.", ["unless", "if", "because", "so that"], "unless = إذا ما (if not)."],
    ["He exercises ___ his muscles get stronger.", ["so that", "so", "because", "although"], "هدف ← so that (عشان)، بدون فاصلة."],
    ["The patient rests in order ___.", ["to recover", "he recovers", "recovering", "that he recovers"], "in order to + فعل مباشرة."],
    ["___ she labels the samples, she sends them.", ["After", "Before", "Unless", "Although"], "الترتيب المنطقي: الليبل أول ← After."],
    ["She followed the instructions, ___ she recovered.", ["so", "because", "although", "until"], "so + النتيجة، قبلها فاصلة. because + السبب."],
    ["Choose the correct sentence:", ["Although she felt pain, she continued.", "Although she felt pain, but she continued.", "Although she felt pain she, continued.", "Although, she felt pain she continued."], "كل علاقة تاخذ أداة وحدة بس (لا Although + but)."],
    ["Choose the correct sentence:", ["Because he felt pain, he stopped.", "Because he felt pain, so he stopped.", "Because he felt pain so he stopped.", "Because, he felt pain he stopped."], "because مع so غلط."],
    ["Choose the correct sentence:", ["He takes it so that he stays stable.", "He takes it, so that he stays stable.", "He takes it so, that he stays stable.", "He takes it, so that, he stays stable."], "so that بدون فاصلة."],
    ["Choose the correct sentence:", ["The therapist assesses her when the patient arrives.", "The therapist assesses her, when the patient arrives.", "When the patient arrives the therapist, assesses her.", "When, the patient arrives the therapist assesses her."], "الجملة الظرفية بالآخر ← بدون فاصلة."],
    ["Choose the correct sentence:", ["CT scans use radiation, whereas MRI scans use magnetic fields.", "CT scans use radiation whereas, MRI scans use magnetic fields.", "CT scans use radiation, whereas, MRI scans use magnetic fields.", "Whereas CT scans use radiation MRI scans, use magnetic fields."], "استثناء: whereas / while / although تجي قبلها فاصلة حتى بالآخر."],
    ["Choose the correct sentence:", ["The patient rests in order to recover.", "The patient rests in order he recovers.", "The patient rests in order recover.", "The patient rests in order to recovers."], "in order to + فعل (نفس الفاعل)."],
    ["'unless' means:", ["إذا ما / إلا لو", "إذا", "مع إن", "لين"], "unless = if not."],
    ["'so that' expresses:", ["هدف (عشان)", "نتيجة (عشان جذي)", "عكس", "وقت"], "so that = هدف. so = نتيجة."],
  ];
  G.pst = [
    ["The doctor ___ the patient yesterday.", ["examined", "examines", "examine", "is examining"], "yesterday ← ماضي."],
    ["The stomach ___ acid.", ["produces", "produced", "produce", "is produced"], "حقيقة عامة ← Present Simple، مفرد ← s."],
    ["In 2020, researchers ___ 100 patients.", ["studied", "study", "studies", "studyed"], "In 2020 ← ماضي. ساكن + y ← ied."],
    ["Nurses ___ vital signs every day.", ["check", "checked", "checks", "are checked"], "روتين (every day) ← Present، جمع."],
    ["The patient did not ___ pain.", ["feel", "felt", "feels", "feeling"], "بعد did الفعل يرجع بدون أي إضافة."],
    ["The patient does not ___ on Fridays.", ["visit", "visits", "visited", "visiting"], "بعد does الفعل بدون s."],
    ["The treatment ___ yesterday.", ["began", "was begin", "begun", "begins"], "begin فعل عادي هنا مو Passive ← began."],
    ["The baby's temperature was 39°C yesterday. The doctor ___ her.", ["examined", "examines", "examine", "is examined"], "إذا فيه كلمة ماضي، كل الأفعال بالجملة ماضي."],
    ["Two days ago, the samples ___ to the lab.", ["were sent", "are sent", "was sent", "were send"], "ماضي + Passive + جمع ← were + V3."],
    ["___ the nurse check the patient's records last night?", ["Did", "Does", "Was", "Do"], "سؤال بالماضي ← Did + base."],
    ["Past of 'identify':", ["identified", "identifyed", "identifed", "identifies"], "ساكن + y ← ied."],
    ["Past of 'delay':", ["delayed", "delaied", "delaid", "delays"], "حرف علة + y ← ed عادي."],
    ["Past of 'stop':", ["stopped", "stoped", "stopt", "stopping"], "مقطع واحد (ساكن + علة + ساكن) ← نضاعف الأخير."],
    ["Past of 'admit':", ["admitted", "admited", "admitt", "admits"], "الضغط على آخر مقطع ← نضاعف."],
    ["Past of 'offer':", ["offered", "offerred", "offerd", "offering"], "الضغط مو على آخر مقطع ← ما نضاعف."],
    ["Past of 'visit':", ["visited", "visitted", "visitd", "visits"], "الضغط على أول مقطع ← ما نضاعف."],
    ["Past of 'label' (British):", ["labelled", "labeld", "labels", "labbeled"], "بالبريطاني l تتضاعف."],
    ["Past of 'plan':", ["planned", "planed", "plannd", "plans"], "مقطع واحد ← نضاعف."],
    ["Past of 'supply':", ["supplied", "supplyed", "suppled", "supplies"], "ساكن + y ← ied."],
    ["Past of 'remove':", ["removed", "removeed", "removd", "removes"], "تخلص بـ e ← d بس."],
  ];
  G.qnt = [
    ["Blood ___ pumped by the heart.", ["is", "are", "were", "have"], "blood ما ينعد ← فعل مفرد."],
    ["The equipment ___ new.", ["is", "are", "were", "have"], "equipment ما ينعد ← مفرد."],
    ["Which is correct?", ["some advice", "an advice", "advices", "many advice"], "advice ما ينعد: بدون a/an وبدون s، و much / some."],
    ["We need more ___ about the vaccine.", ["information", "informations", "an information", "many informations"], "information ما تاخذ s ولا a."],
    ["___ progress was made.", ["Little", "Few", "Many", "A few"], "progress ما ينعد ← little / a little / much."],
    ["We need a large ___ of fluid.", ["amount", "number", "many", "few"], "amount مع اللي ما ينعد، number مع اللي ينعد."],
    ["Two ___ of equipment are broken.", ["pieces", "piece", "pieces's", "piece's"], "الجمع على كلمة العد (pieces)، و equipment تظل بدون s."],
    ["Two tubes of blood ___ in the laboratory.", ["are", "is", "was", "has"], "الفعل مع الـ head (tubes) جمع."],
    ["A dose of insulin ___ ready.", ["is", "are", "were", "have"], "الـ head = dose مفرد."],
    ["Two bars of ___ are next to the sink.", ["soap", "soaps", "soapes", "a soap"], "الـ s على bars بس."],
    ["There aren't ___ patients today.", ["many", "much", "a little", "little"], "patients ينعد ← many."],
    ["He doesn't drink ___ water.", ["much", "many", "a few", "few"], "water ما ينعد ← much (غالبًا بالنفي والسؤال)."],
    ["She has ___ energy; she feels very weak.", ["little", "a little", "few", "a few"], "little = تقريبًا ما فيه (سلبي)."],
    ["She has ___ knowledge of anatomy, so she can help.", ["a little", "little", "a few", "few"], "a little = فيه شوي (إيجابي)."],
    ["There are ___ beds left, so we can admit two patients.", ["a few", "few", "a little", "little"], "beds ينعد + إيجابي ← a few."],
    ["___ of the patients is examined.", ["Each", "Every", "Many", "Most"], "every of غلط ← each of / every one of + فعل مفرد."],
    ["Most of the results ___ normal.", ["are", "is", "was", "has"], "quantifier + of: الفعل مع الاسم اللي بعد of (results جمع)."],
    ["Some of the information ___ missing.", ["is", "are", "were", "have"], "information مفرد."],
    ["Every patient ___ a check-up.", ["receives", "receive", "are receiving", "have received"], "every + مفرد + فعل مفرد."],
    ["Bacteria ___ everywhere.", ["are", "is", "was", "has"], "bacteria جمع (المفرد bacterium)."],
    ["How ___ water do you drink daily?", ["much", "many", "few", "a few"], "ما ينعد ← how much."],
    ["There is ___ pain today than yesterday.", ["less", "fewer", "few", "many"], "pain ما ينعد ← less."],
    ["There are ___ patients today than yesterday.", ["fewer", "less", "little", "much"], "ينعد ← fewer."],
    ["Three ___ are given to the patient.", ["exercises", "exercise", "exercisees", "piece of exercise"], "exercise ينعد إذا المعنى تمارين."],
    ["Which word is uncountable?", ["equipment", "patient", "tablet", "bottle"], "equipment ما ينعد."],
    ["Which word is countable?", ["nurse", "advice", "research", "information"], "nurse ينعد."],
    ["Which word is uncountable?", ["pneumonia", "fracture", "symptom", "vein"], "الأمراض مثل pneumonia, diabetes, measles ما تنعد."],
    ["He has ___ energy, but enough to walk.", ["a little", "many", "a few", "few"], "energy ما ينعد + إيجابي ← a little."],
    ["Choose the correct sentence:", ["Neither of the tests is positive.", "Neither of the tests are positive.", "Neither the tests is positive.", "Neither of test is positive."], "neither of / either of / each of ← دايمًا مفرد."],
  ];
  G.mod = [
    ["Staff ___ wear gloves. (إلزام)", ["must", "might", "can", "may"], "must / have to = لازم."],
    ["Patients ___ smoke near oxygen. (ممنوع)", ["must not", "do not have to", "might not", "need not"], "must not = ممنوع."],
    ["He ___ fast before this test. (مو لازم)", ["does not have to", "must not", "cannot", "should not"], "do not have to = مو لازم (إذا تبي سوّه)."],
    ["Pneumonia ___ cause a fever. (احتمال)", ["might", "must", "has to", "should"], "may / might / could = احتمال."],
    ["Patients ___ rest. (نصيحة)", ["should", "must not", "might", "could"], "should = المفروض (نصيحة)."],
    ["He coughed all night; he ___ be tired. (استنتاج)", ["must", "should", "can", "has to"], "must = استنتاج أكيد."],
    ["The patient ___ rest between tests. (مسموح)", ["may", "must not", "has to", "might not"], "can / may = مسموح."],
    ["The therapist ___ lung function.", ["can measure", "can measures", "can to measure", "cans measure"], "modal + فعل بدون s وبدون to."],
    ["Which question is correct?", ["Can the nurse measure it?", "Does the nurse can measure it?", "Can the nurse measures it?", "Can the nurse to measure it?"], "modal + subject + verb? (بدون do)."],
    ["The oxygen must ___.", ["be checked", "checked", "be check", "is checked"], "Passive مع modal: be + V3."],
    ["The samples should ___ in the fridge.", ["be stored", "stored", "be store", "are stored"], "modal + be + V3."],
    ["Choose the correct sentence:", ["The patient has to rest.", "The patient have to rest.", "The patient has rest.", "The patient has to rests."], "have to مثل الفعل العادي ← has to مع المفرد."],
    ["Choose the correct sentence:", ["He does not have to fast.", "He does not has to fast.", "He has not to fast.", "He not have to fast."], "have to تحتاج do / does بالنفي، وبعد does ← have."],
    ["'must not' means:", ["ممنوع", "مو لازم", "احتمال", "نصيحة"], "must not = ممنوع ≠ do not have to = مو لازم."],
    ["'should' means:", ["المفروض (نصيحة)", "لازم (إلزام)", "ممنوع", "قدرة"], "should = نصيحة ≠ must = لازم."],
    ["The patient ___ walk after the surgery. (قدرة)", ["can", "must not", "should", "has to"], "can / could = قدرة."],
    ["Choose the correct sentence:", ["The machine must be used carefully.", "The machine must used carefully.", "The machine must be use carefully.", "The machine musts be used carefully."], "modal + be + V3، و modal ما ياخذ s."],
  ];
  G.art = [
    ["___ patient arrived at the clinic. ___ patient had a fever.", ["A / The", "The / A", "A / A", "The / The"], "أول مرة a، ولما نرجع نذكره the."],
    ["___ pharmacist is a person who prepares medication.", ["A", "The", "An", "Ø"], "تعريف ← a / an."],
    ["___ heart pumps blood.", ["The", "A", "An", "Ø"], "عضو بالجسم ما له إلا واحد ← the."],
    ["The patient had an operation. ___ surgeon was very careful.", ["The", "A", "An", "Ø"], "الشخص اللي ضمن الإجراء ← the."],
    ["This is ___ first dose.", ["the", "a", "an", "Ø"], "ordinals ← the."],
    ["It is ___ best treatment.", ["the", "a", "an", "Ø"], "superlative ← the."],
    ["This is ___ most serious case.", ["the", "a", "an", "Ø"], "the + most."],
    ["She needs ___ X-ray.", ["an", "a", "Ø"], "نختار من النطق: X-ray تبدأ بصوت (إكس) ← an."],
    ["He studies at ___ university.", ["a", "an", "Ø"], "university تنطق (يو) ← a."],
    ["The test takes ___ hour.", ["an", "a", "Ø"], "hour الـ h ساكتة ← an."],
    ["She is ___ nurse.", ["a", "Ø", "an"], "مفرد معدود ما يجي بدون أداة."],
    ["___ liver is the largest organ.", ["The", "Ø", "A", "An"], "عضو واحد + تفضيل ← The."],
    ["We need ___ CT scan.", ["a", "an", "Ø"], "CT تنطق (سي) ← a."],
    ["He needs ___ MRI.", ["an", "a", "Ø"], "MRI تنطق (إم) ← an."],
    ["___ information is important. (general)", ["Ø", "An", "A"], "uncountable عام ← بدون أداة، وعمره ما ياخذ a/an."],
    ["Patients with diabetes need ___ urine test.", ["a", "an", "Ø"], "urine تنطق (يو) ← a."],
    ["Which is correct?", ["She is a nurse.", "She is nurse.", "She is an nurse.", "She is the nurses."], "مفرد معدود لازم أداة."],
  ];
  G.comb = [
    ["Combine: The scan showed no fracture. The patient still felt severe pain. The doctor ordered another test.", ["The scan showed no fracture, yet the patient still felt severe pain, so the doctor ordered another test.", "The scan showed no fracture, so the patient still felt severe pain, yet the doctor ordered another test.", "The scan showed no fracture yet the patient still felt severe pain so, the doctor ordered another test.", "Although the scan showed no fracture, but the patient still felt severe pain, so the doctor ordered another test."], "yet عكس المتوقع + so نتيجة، وكل وحدة بفاصلة لأن بعدها جملة كاملة."],
    ["Combine: The nurse took a blood sample. She sent it to the laboratory. The results were late.", ["The nurse took a blood sample and sent it to the laboratory, but the results were late.", "The nurse took a blood sample, and sent it to the laboratory, but the results were late.", "The nurse took a blood sample and sent it to the laboratory so the results were late.", "The nurse took a blood sample, she sent it to the laboratory, but the results were late."], "took + sent نفس الفاعل ← بدون فاصلة / results فاعل جديد ← فاصلة + but."],
    ["Combine: The spleen filters old blood cells. The spleen is located on the left side.", ["The spleen, which is located on the left side, filters old blood cells.", "The spleen, that is located on the left side, filters old blood cells.", "The spleen which is located on the left side, filters old blood cells.", "The spleen, which it is located on the left side, filters old blood cells."], "الطحال معروف ← , which , بين فاصلتين."],
    ["Combine: The patient had a high fever. The doctor postponed the surgery. The patient recovered.", ["Because the patient had a high fever, the doctor postponed the surgery, and the patient recovered.", "Because the patient had a high fever, so the doctor postponed the surgery, and the patient recovered.", "The patient had a high fever, the doctor postponed the surgery, and the patient recovered.", "Because the patient had a high fever the doctor postponed the surgery and, the patient recovered."], "adverb clause بالبداية ← فاصلة، و and بين جملتين كاملتين ← فاصلة."],
    ["Combine: The pharmacist works here. He found a mistake in the dose. He called the doctor.", ["The pharmacist who works here found a mistake in the dose, so he called the doctor.", "The pharmacist who works here found a mistake in the dose, he called the doctor.", "The pharmacist which works here found a mistake in the dose, so he called the doctor.", "The pharmacist who works here found a mistake in the dose so, he called the doctor."], "بدون أداة = comma splice. who للناس. الفاصلة قبل so."],
    ["Combine: The therapist assessed the knee. The patient reported pain. She stopped the assessment.", ["The therapist assessed the knee but stopped the assessment because the patient reported pain.", "The therapist assessed the knee but stopped the assessment, because the patient reported pain.", "The therapist assessed the knee, but stopped the assessment because the patient reported pain.", "The therapist assessed the knee, so stopped the assessment because the patient reported pain."], "because بالآخر ← بدون فاصلة. نفس الفاعل مع but ← بدون فاصلة."],
    ["Combine: Veins carry blood to the heart. Arteries carry blood away from the heart.", ["Veins carry blood to the heart, whereas arteries carry it away.", "Veins carry blood to the heart whereas, arteries carry it away.", "Veins carry blood to the heart, so arteries carry it away.", "Although veins carry blood to the heart, but arteries carry it away."], "مقارنة ← , whereas."],
    ["Combine: The patient rests. The wound heals. (goal)", ["The patient rests so that the wound heals.", "The patient rests, so that the wound heals.", "The patient rests in order to the wound heals.", "The patient rests so the wound, heals."], "هدف + جملة كاملة ← so that بدون فاصلة."],
    ["Combine: Dr. Ali is a surgeon. Dr. Ali works here.", ["Dr. Ali, who is a surgeon, works here.", "Dr. Ali who is a surgeon works here.", "Dr. Ali, that is a surgeon, works here.", "Dr. Ali, who he is a surgeon, works here."], "اسم شخص معروف ← , who ,"],
    ["Combine: The patient felt dizzy. She did not eat breakfast.", ["The patient felt dizzy because she did not eat breakfast.", "The patient felt dizzy, because she did not eat breakfast.", "Because the patient felt dizzy, she did not eat breakfast.", "The patient felt dizzy so she did not eat breakfast."], "السبب: ما فطرت ← because بالآخر بدون فاصلة. الخيار الثالث عكس المعنى."],
    ["Combine: The test was negative. The doctor was still worried.", ["Although the test was negative, the doctor was still worried.", "Although the test was negative, but the doctor was still worried.", "Although the test was negative the doctor, was still worried.", "The test was negative, so the doctor was still worried."], "عكس المتوقع ← Although + فاصلة بعد الجملة الظرفية، بدون but."],
  ];
  // error identification: [sentence, chunks (last is No error), explanation, wrongIndex]
  G.err = [
    ["The iodine in the two cups make the stomach clear.", ["in", "two cups", "make", "the stomach", "No error"], "makes ← iodine مفرد (اشطبي in the two cups).", 2],
    ["The patients are monitored closely, that allows doctors to respond quickly.", ["are monitored", "closely", ", that allows", "to respond", "No error"], ", which allows ← that مع فاصلة دايمًا غلط.", 2],
    ["The therapist checks the level, and records it.", ["checks", "the level", ", and records", "it", "No error"], "فعلين لنفس الفاعل ← بدون فاصلة.", 2],
    ["Many workers have neck injuries so clinicians need to be careful.", ["Many workers", "have", "injuries so clinicians", "to be careful", "No error"], "جملتين كاملتين ← فاصلة قبل so.", 2],
    ["The patient discharged the next day.", ["The patient", "discharged", "the next", "day", "No error"], "was discharged ← be ناقص بالـ Passive (المريض ما طلّع نفسه).", 1],
    ["The temperature was 39°C yesterday. The doctor examines her.", ["was", "39°C", "yesterday", "examines", "No error"], "examined ← فيه كلمة ماضي، كل الأفعال ماضي.", 3],
    ["The nurse gave the family many information about the surgery.", ["gave", "the family", "many information", "about the surgery", "No error"], "much information ← information ما ينعد.", 2],
    ["She asked the doctor for an advice before the test.", ["asked", "for an advice", "before", "the test", "No error"], "some advice / a piece of advice ← بدون a.", 1],
    ["The test results is ready on the desk.", ["The test", "results is", "ready", "on the desk", "No error"], "results are ← آخر اسم هو الـ head (جمع).", 1],
    ["The doctor and the nurse checks the chart every hour.", ["The doctor", "and the nurse", "checks", "every hour", "No error"], "check ← X and Y = جمع.", 2],
    ["The patient did not felt any pain after the injection.", ["did not felt", "any pain", "after", "the injection", "No error"], "did not feel ← بعد did الفعل بدون إضافة.", 0],
    ["Staff must wear gloves when they touch the wound.", ["must wear", "gloves", "when they", "the wound", "No error"], "كل شي صح ← No error.", 4],
    ["A dose of insulin are ready for the patient.", ["A dose", "of insulin", "are ready", "for the patient", "No error"], "is ← الـ head = dose مفرد.", 2],
    ["Every patients follows the treatment plan.", ["Every patients", "follows", "the treatment", "plan", "No error"], "Every patient ← every + مفرد.", 0],
    ["The samples should be stored in the fridge.", ["The samples", "should be stored", "in", "the fridge", "No error"], "modal + be + V3 صح ← No error.", 4],
    ["The heart, which pump blood, has four chambers.", ["The heart", "which pump", "blood", "has four", "No error"], "which pumps ← يمشي مع the heart مفرد.", 1],
    ["There is many patients in the waiting room.", ["There is", "many patients", "in the", "waiting room", "No error"], "There are ← patients جمع.", 0],
    ["The equipments in the lab are new.", ["The equipments", "in the lab", "are", "new", "No error"], "The equipment is ← ما ينعد، بدون s.", 0],
    ["Measles are a dangerous disease.", ["Measles are", "a", "dangerous", "disease", "No error"], "Measles is ← مفرد.", 0],
    ["The oxygen must be check every hour.", ["The oxygen", "must be check", "every", "hour", "No error"], "must be checked ← be + V3.", 1],
    ["Although she felt pain, but she continued the exercises.", ["Although", "felt pain", ", but she", "the exercises", "No error"], "علاقة وحدة ← أداة وحدة. احذفي but.", 2],
    ["The nurse who she works at night is very kind.", ["who she works", "at night", "is", "very kind", "No error"], "who works ← who هي الفاعل.", 0],
  ];
  G.read = [
    ["(Passive A) What happens to the airways during an asthma attack?", ["They become inflamed and narrow.", "They become wider.", "They stop working completely.", "They produce hormones."], "من الجملة الثانية: the airways become inflamed and narrow."],
    ["(Passive A) Why is early intervention important?", ["It can prevent serious complications.", "It cures asthma completely.", "It increases the incidence of asthma.", "It makes the air cleaner."], "آخر جملة: because it can prevent serious complications."],
    ["(Passive A) Where is the incidence of asthma higher?", ["In cities", "In villages", "In hospitals", "In schools"], "The incidence of asthma is higher in cities."],
    ["(Passive A) In 'which they use at regular intervals', 'they' refers to:", ["patients", "doctors", "inhalers", "airways"], "ارجع للجملة: Doctors give patients an inhaler, which they (patients) use."],
    ["(Passive A) 'This makes breathing difficult.' — 'This' refers to:", ["the narrowing and inflammation of the airways", "the inhaler", "cold air", "the doctor"], "This يرجع للي قبله: airways become inflamed and narrow."],
    ["(Passive A) The word 'trigger' is closest in meaning to:", ["cause", "stop", "cure", "measure"], "trigger = يسبب فجأة."],
    ["(Passive A) The word 'crucial' is closest in meaning to:", ["very important", "dangerous", "optional", "slow"], "crucial = حاسم / مهم جدًا."],
    ["(Passive A) True or False: Asthma can be cured completely.", ["False", "True"], "النص يقول: asthma cannot be cured.", 0],
    ["(Passive A) True or False: Exercise can trigger an asthma attack.", ["True", "False"], "النص: cold air, dust and exercise.", 0],
    ["(Passive A) True or False: Patients should always take more than the prescribed dose.", ["False", "True"], "النص: they must not exceed the prescribed dose. وانتبه من always.", 0],
    ["(Passive B) Why do nurses wash their hands before touching a wound?", ["To stop germs from entering the wound.", "To make the wound heal faster without medicine.", "Because the patient asks them.", "To keep their hands warm."], "النص: to stop germs from entering the wound."],
    ["(Passive B) 'They' in 'They must also wear gloves' refers to:", ["nurses", "germs", "patients", "wounds"], "ارجع للجملة اللي قبل: Nurses wash their hands…"],
    ["(Passive B) The word 'transmitted' is closest in meaning to:", ["passed from one person to another", "cured quickly", "measured", "prevented"], "transmit = ينقل (مرض)."],
    ["(Passive B) True or False: Only doctors need to wash their hands.", ["False", "True"], "النص يقول all health workers. احذري من only.", 0],
    ["In True/False questions, which words should make you careful?", ["always / never / all / only", "and / but", "the / a", "very / really"], "لو تفصيل وحدة يخالف النص ← False. احذري من always / never / all / only."],
    ["How do you answer a reference-word question (it / they / this / which)?", ["ارجع للجملة اللي قبلها، دوّر اسم يناسب (مفرد/جمع) وجربه مكان الكلمة", "جاوب من معلوماتك العامة", "اختار أول اسم بالنص", "اختار أقرب فعل للكلمة"], "حط جوابك مكان الكلمة وشوف إذا المعنى يمشي."],
    ["How do you answer a vocabulary-in-context question?", ["اقرا الجملة قبل وبعد، وجرب كل خيار مكان الكلمة بنفس نوع الكلمة", "اختار أطول كلمة", "اختار الكلمة اللي شكلها قريب", "جاوب بدون ما ترجع للنص"], "نفس نوع الكلمة (فعل / اسم / صفة)."],
    ["What's the best first step in the reading section?", ["اقرا الأسئلة أول وحط خط تحت المعلومات المهمة", "اقرا النص مرتين بسرعة بدون الأسئلة", "جاوب من معلوماتك", "ابدأ بآخر سؤال"], "الأسئلة أول + ملاحظات وانتي تقرا."],
  ];
  const PASSAGES = {
    'Passive A': "Asthma is a chronic disease of the airways. During an asthma attack, the muscles around the airways tighten, and the airways become inflamed and narrow. This makes breathing difficult. Many factors can trigger an attack, such as cold air, dust and exercise. Doctors usually give patients an inhaler, which they use at regular intervals. Although asthma cannot be cured, most patients can control it well. They should avoid the things that trigger their attacks, and they must not exceed the prescribed dose. The incidence of asthma is higher in cities, where the air is often polluted. Early intervention is crucial because it can prevent serious complications.",
    'Passive B': "Hand washing is one of the simplest ways to prevent infection in hospitals. Nurses wash their hands before they touch a wound to stop germs from entering the wound. They must also wear gloves during many procedures. Germs are easily transmitted from one patient to another through dirty hands, so all health workers, including doctors, nurses and technicians, should wash their hands regularly. Studies show that good hand hygiene reduces infections considerably."
  };
  G.conf = [
    ["A belief without evidence is an ___.", ["assumption", "hypothesis", "outcome", "incidence"], "assumption = شي نصدقه بدون دليل ≠ hypothesis = فكرة نختبرها."],
    ["An idea that researchers test in an experiment is a ___.", ["hypothesis", "assumption", "approach", "interval"], "hypothesis = فرضية يختبرونها."],
    ["A cough that doesn't go away is a ___ cough.", ["persistent", "frequent", "temporary", "accurate"], "persistent = مستمر ما يروح."],
    ["A disease that lasts for years is ___.", ["chronic", "frequent", "temporary", "rapid"], "chronic = مزمن لسنين."],
    ["Something that happens many times is ___.", ["frequent", "persistent", "chronic", "crucial"], "frequent = يتكرر."],
    ["After the surgery, the patient was ___ to bed for two weeks.", ["confined", "exposed", "transmitted", "distributed"], "confined = محصور بمكان."],
    ["Workers who are ___ to dust may develop lung disease.", ["exposed", "confined", "compatible", "reluctant"], "exposed = معرّض لشي ضار."],
    ["The ___ of asthma (number of new cases) is higher in cities.", ["incidence", "duration", "interval", "outcome"], "incidence = معدل حدوث."],
    ["The ___ of the treatment is two weeks.", ["duration", "interval", "incidence", "approach"], "duration = المدة."],
    ["Take the inhaler at regular ___.", ["intervals", "durations", "outcomes", "incidences"], "interval = فترة بين شيئين."],
    ["Early treatment leads to a better ___.", ["outcome", "approach", "intervention", "hypothesis"], "outcome = النتيجة النهائية."],
    ["The doctors chose a new ___ to treating the infection.", ["approach", "outcome", "incidence", "interval"], "approach = طريقة."],
    ["Early ___ can prevent serious complications.", ["intervention", "outcome", "assumption", "duration"], "intervention = تدخل طبي."],
    ["Wearing a mask ___ the spread of infection (reduces it to the lowest level).", ["minimizes", "eliminates", "diminishes", "exceeds"], "minimize = يقلل لأقل حد ≠ eliminate = يشيل بالكامل."],
    ["The dietitian asked him to ___ sugary drinks completely.", ["eliminate", "minimize", "diminish", "enhance"], "eliminate = يشيل بالكامل."],
    ["Lung capacity ___ with age.", ["diminishes", "eliminates", "minimizes", "exceeds"], "diminish = يقل / يضعف مع الوقت."],
    ["Cold air can ___ an asthma attack.", ["trigger", "enhance", "contribute", "distinguish"], "trigger / induce = يسبب نوبة فجأة."],
    ["Breathing exercises can ___ lung function.", ["enhance", "induce", "diminish", "eliminate"], "enhance = يحسّن."],
    ["Stress can ___ to a weak immune system.", ["contribute", "enhance", "detect", "induce"], "contribute to = يساهم."],
    ["An endoscopy can ___ small ulcers.", ["detect", "distinguish", "monitor", "eliminate"], "detect = يكتشف شي صعب ينشاف."],
    ["Doctors must ___ between an ulcer and heartburn.", ["distinguish", "detect", "monitor", "exceed"], "distinguish = يفرّق بين شيئين."],
    ["Nurses ___ oxygen levels every hour.", ["monitor", "distinguish", "detect", "induce"], "monitor = يراقب."],
    ["___, the wound looked small, but it became infected.", ["Initially", "Eventually", "Subsequently", "Primarily"], "initially = بالبداية."],
    ["The patient ___ recovered after months of treatment.", ["eventually", "initially", "primarily", "approximately"], "eventually = بالنهاية."],
    ["He had a fever and ___ developed pneumonia.", ["subsequently", "initially", "primarily", "accurately"], "subsequently = بعدين."],
    ["Nutrients are ___ absorbed in the small intestine.", ["primarily", "subsequently", "eventually", "approximately"], "primarily = غالبًا / بشكل أساسي."],
    ["The test takes ___ ten minutes.", ["approximately", "considerably", "accurately", "primarily"], "approximately = تقريبًا."],
    ["The condition improved ___ after treatment.", ["considerably", "approximately", "accurately", "initially"], "considerably = بشكل كبير."],
    ["Measure the dose ___.", ["accurately", "considerably", "approximately", "eventually"], "accurately = بدقة."],
    ["The patient's temperature ___ during the night (went up and down).", ["fluctuated", "exceeded", "eliminated", "distributed"], "fluctuate = يطلع وينزل."],
    ["Patients must not ___ the prescribed dose.", ["exceed", "vary", "fluctuate", "minimize"], "exceed = يتجاوز."],
    ["Normal lung volume ___ with age and height.", ["varies", "exceeds", "eliminates", "confines"], "vary = يختلف."],
  ];
  G.forms = [
    ["The patient's heart was beating ___.", ["rapidly", "rapid", "rapidness", "rapids"], "بعد فعل نحتاج ظرف ← rapidly."],
    ["She showed great ___ after the accident.", ["resilience", "resilient", "resiliently", "resile"], "بعد great نحتاج اسم ← resilience."],
    ["The small intestine is responsible for the ___ of nutrients.", ["absorption", "absorb", "absorbed", "absorbing"], "the ___ of ← اسم."],
    ["Nurses must measure the dose ___.", ["accurately", "accurate", "accuracy", "accurated"], "يوصف الفعل ← ظرف."],
    ["The surgeon removed the ___ appendix.", ["inflamed", "inflammation", "inflame", "inflaming"], "قبل الاسم ← صفة inflamed."],
    ["Vaccines help the body build ___.", ["immunity", "immune", "immunize", "immunely"], "build + اسم ← immunity."],
    ["Her brother decided to ___ a kidney.", ["donate", "donor", "donation", "donative"], "to + فعل ← donate."],
    ["Early ___ of cancer saves lives.", ["detection", "detect", "detective", "detected"], "اسم ← detection."],
    ["Smoking can ___ lung function.", ["impair", "impaired", "impairment", "impairing"], "can + فعل ← impair."],
    ["Some children take bitter medicine ___.", ["reluctantly", "reluctant", "reluctance", "reluct"], "ظرف ← reluctantly."],
    ["The patient complained of stomach pain ___.", ["frequently", "frequent", "frequency", "frequents"], "ظرف ← frequently."],
    ["Doctors noticed a ___ in hormone levels.", ["fluctuation", "fluctuate", "fluctuated", "fluctuating"], "a + اسم ← fluctuation."],
    ["The flu can be ___ through coughing.", ["transmitted", "transmission", "transmit", "transmits"], "be + V3 ← transmitted."],
    ["The researchers tested two ___.", ["hypotheses", "hypothesis", "hypothesises", "hypothesiss"], "جمع hypothesis ← hypotheses."],
    ["Vitamin D ___ can weaken the bones.", ["deficiency", "deficient", "deficiently", "deficit"], "اسم ← deficiency."],
    ["The ___ of fluid in the lungs is dangerous.", ["accumulation", "accumulate", "accumulated", "accumulative"], "the ___ of ← اسم."],
    ["Stress can ___ affect blood sugar.", ["adversely", "adverse", "adversity", "adversed"], "يوصف الفعل affect ← ظرف."],
    ["Long exposure to smoke causes ___ damage.", ["irreversible", "reverse", "reversal", "irreversibly"], "قبل الاسم ← صفة."],
  ];

  const LEARN = {
    pas: ["Active = الفاعل يسوي الفعل بنفسه: The nurse checks the patient.", "Passive = الفعل ينسوّى فيه: The patient is checked by the nurse.", "Passive = is / are + V3 · بالماضي was / were + V3 · مع modal: modal + be + V3.", "كيف أعرف؟ (1) شوف الفاعل قبل الفراغ (2) يقدر يسوي الفعل بنفسه؟ إي ← Active، لا ← Passive (3) مفرد وجمع.", "العلامات: by + شخص ← Passive · بعد الفراغ اسم ← Active · بعد الفراغ بس carefully / regularly ← Passive.", "فخ: المريض مو دايمًا Passive (receive / follow = Active).", "التحويل: المفعول بالبداية + is/are/was/were حسب الفاعل الجديد + V3 + by الفاعل القديم. بعد by: I→me, he→him, she→her, we→us, they→them.", "Not possible: أفعال ما لها مفعول: consist (of), seem, appear, happen, occur, disappear, arrive, exist, remain, go, come, recover, sleep, sneeze, develop, die, fall, subside, rise, last.", "اختيار جملة الـ Passive الصح: المفعول صار أول؟ be صح؟ فيه V3؟ المعنى ما انعكس؟"],
    sva: ["الفعل يمشي مع الكلمة الرئيسية (head noun) مو مع أقرب كلمة.", "اشطبي الزوايد: of… in… from… with… / who… that… which… / أي كلام بين فاصلتين.", "اسم مركب ← آخر اسم هو الـ head (The blood test results are).", "اسم + 's + اسم ← اللي معاه 's مو head.", "كلمة العد هي الـ head: A piece of equipment is / Two bottles of water are.", "X and Y ← جمع. لكن and داخل عبارة of ما يجمّع.", "Uncountable دايمًا مفرد (measles, diabetes, information, blood).", "There is / are ← شوف اللي بعد الفعل.", "every / each / one of / the number of / the amount of / the department ← مفرد.", "a number of / a majority of / a total of / a percentage of ← جمع. a series / pair / set of ← غالبًا مفرد.", "داخل which / who: الفعل مع الاسم اللي قبلها مباشرة."],
    cmp: ["جملتين كاملتين + فاصلة + أداة ربط (FANBOYS).", "and = إضافة · but = عكس · yet = ومع ذلك · so = نتيجة · or = خيار · for = لأن · nor = ولا.", "جملتين كاملتين (الفاعل مكرر) ← فاصلة. نفس الفاعل وفعلين ← بدون فاصلة.", "فاصلة بدون أداة = comma splice ✗. والفاصلة قبل الأداة مو بعدها.", "ما نكتب أبدًا: Adverb clause, + أداة ربط (Although…, but…)."],
    adj: ["who للناس · which للأشياء · that للثنين بدون فاصلة.", "Restrictive (تحديدية) ← بدون فاصلة: المعلومة ضرورية لتحديد الاسم.", "Non-restrictive (إضافية) ← بين فاصلتين: الاسم معروف (the heart, Dr. Ali).", ", that = غلط دايمًا.", "a / an + اسم ← غالبًا تحديدية. this / particular ← تحديدية. Only the / Every / All the + اسم + who ← تحديدية.", ", which ممكن ترجع لكامل الجملة.", "who / which / that هي الفاعل ← لا تحط فاعل ثاني بعدها (who she works ✗).", "الاسم + الـ clause صار فاعل: الفعل يمشي مع الـ head (Patients who have a fever need rest)."],
    adv: ["وقت: when, while, before, after, until, as soon as · سبب: because · عكس: although · مقارنة: whereas / while · شرط: if, unless · هدف: so that.", "الجملة الظرفية بالبداية ← فاصلة بعدها. بالآخر ← بدون فاصلة.", "استثناء: whereas / while / although قبلها فاصلة حتى بالآخر.", "because + السبب ≠ so + النتيجة (قبلها فاصلة).", "so = نتيجة ≠ so that = هدف بدون فاصلة.", "in order to + فعل (نفس الفاعل) · so that + جملة كاملة.", "كل علاقة أداة وحدة: Although… but ✗ · Because… so ✗."],
    pst: ["Present Simple: حقيقة عامة أو روتين (usually, every day).", "Past Simple: شي صار وخلص (yesterday, last week, ago, in 2020).", "إذا فيه كلمة ماضي، كل الأفعال بالجملة ماضي.", "النفي: does not / do not / did not + الفعل بدون أي إضافة.", "Passive: is/are (حاضر) · was/were (ماضي) + V3.", "ed: أغلب الأفعال + ed · تخلص بـ e ← d · ساكن + y ← ied · علة + y ← ed · مقطع واحد ← نضاعف (stopped) · الضغط على آخر مقطع ← نضاعف (admitted) · بالبريطاني l تتضاعف (cancelled)."],
    irr: ["احفظي الأفعال الشاذة: الماضي و V3 (للـ Passive)."],
    qnt: ["Uncountable: سوائل (blood, water, oxygen, insulin), مواد (cotton, gauze), مجموعات (equipment, furniture, money), معلومات (information, advice, evidence, news), أنشطة (research, training, exercise), أمراض (diabetes, measles, pain, fatigue), علوم (anatomy, nutrition, radiation).", "Uncountable: فعل مفرد، بدون a/an، بدون s.", "نعدها بكلمة: a piece of / a drop of / a tube of / a bottle of / a dose of / a bar of. الفعل مع كلمة العد.", "ينعد: many, a few, few, fewer, a number of, several, both, how many.", "ما ينعد: much, a little, little, less, an amount of, a great deal of, how much.", "a few / a little = فيه شوي (إيجابي) · few / little = تقريبًا ما فيه (سلبي).", "الثنين: some, any, all, most, enough, no, a lot of, lots of, plenty of.", "each / every / either / neither + مفرد. every of ✗ ← every one of.", "Most of / Some of: الفعل مع الاسم بعد of."],
    mod: ["can/could = قدرة · may/might/could = احتمال · should = نصيحة · must/have to = لازم · must not = ممنوع · do not have to = مو لازم · can/may = مسموح · must = استنتاج.", "modal + فعل بدون s وبدون to.", "النفي: modal + not + verb · السؤال: modal + subject + verb? (بدون do).", "Passive: modal + be + V3.", "have to مثل الفعل العادي: has to / does not have to / Does he have to…?"],
    art: ["مفرد معدود ← لازم أداة · جمع أو uncountable عام ← Ø.", "أول مرة a/an، ثاني مرة the.", "تعريف ← a/an (A pharmacist is a person who…).", "عضو ما له إلا واحد ← the (the heart).", "الشخص اللي ضمن الإجراء ← the (the surgeon).", "Ordinals ← the first · Superlatives ← the best / the most.", "a / an من النطق: an X-ray, an MRI, an hour / a CT scan, a university, a urine test."],
    comb: ["(1) شوف العلاقة: إضافة / عكس / سبب / نتيجة / هدف / وقت / وصف.", "(2) اختار الأداة المناسبة، أداة وحدة لكل علاقة.", "(3) شيك الفاصلة حسب نوع الأداة.", "(4) آخر شي: مفرد/جمع، الزمن، الفعل كامل."],
    err: ["رتبي الشيك: (1) الأفعال: مفرد/جمع، الزمن، did + base، be + V3.", "(2) الـ quantifier يناسب الاسم؟ (3) الفاصلة وأداة الربط.", "(4) uncountable: بدون s وبدون a.", "إذا كل شي صح ← No error. لا تغير شي بدون سبب."],
    read: ["النص عن موضوع صحي: فهم (3) + كلمات إشارة (2) + كلمة من السياق (2) + True/False (3).", "اقرا الأسئلة أول وحط خط تحت المعلومة المهمة.", "جاوب من النص مو من معلوماتك.", "Reference: ارجع للجملة اللي قبل، الاسم يناسب مفرد/جمع.", "True/False: تفصيل واحد يخالف ← False. احذري always / never / all / only."],
    conf: ["assumption (بدون دليل) ≠ hypothesis (نختبرها)", "persistent (ما يروح) ≠ frequent (يتكرر) ≠ chronic (مزمن لسنين)", "confined (محصور) ≠ exposed (معرّض لشي ضار)", "incidence (معدل حدوث) ≠ duration (المدة) ≠ interval (فترة بين شيئين)", "outcome (النتيجة) ≠ approach (طريقة) ≠ intervention (تدخل طبي)", "minimize (لأقل حد) ≠ eliminate (يشيل بالكامل) ≠ diminish (يضعف مع الوقت)", "induce / trigger (يسبب فجأة) ≠ enhance (يحسّن) ≠ contribute (يساهم)", "detect (يكتشف) ≠ distinguish (يفرّق) ≠ monitor (يراقب)", "initially (بالبداية) ≠ eventually (بالنهاية) ≠ subsequently (بعدين) ≠ primarily (غالبًا)", "considerably (بشكل كبير) ≠ approximately (تقريبًا) ≠ accurately (بدقة)", "vary (يختلف) ≠ fluctuate (يطلع وينزل) ≠ exceed (يتجاوز)"],
    forms: ["الكلمة ممكن تجي بأي شكل: اسم / فعل / صفة / ظرف.", "قبل الاسم ← صفة · بعد الفعل ← ظرف (ly) · بعد the / a / of ← اسم · بعد to / can ← فعل."],
  };

  // ---------- builders ----------
  function pick(arr, n, rnd, excl) { const pool = arr.filter(x => !excl.includes(x)); const out = []; while (out.length < n && pool.length) out.push(pool.splice(Math.floor(rnd() * pool.length), 1)[0]); return out; }
  function vocabQs(u, rnd, opt) {
    opt = opt || {};
    const all = Object.values(vocab).flat();
    const list = u === 'all' ? all : vocab[u];
    const qs = [];
    list.forEach((v, i) => {
      const others = (opt.pool === 'all' ? all : list).filter(o => o !== v && o.m !== v.m);
      const pool = others.length >= 3 ? others : all.filter(o => o !== v);
      const t = opt.type != null ? opt.type : Math.floor(rnd() * 3);
      const uu = u === 'all' ? 'a' + (opt.key || '') : u;
      const unit = Object.keys(vocab).find(k => vocab[k].includes(v));
      const sentence = v.e.replace(/\[([^\]]+)\]/g, '$1');
      const info = (u === 'all' ? `Unit ${unit}\n` : '') + `${sentence}\n${v.t}` + (v.f ? `\nأشكال ثانية: ${v.f}` : '');
      const ds = [];
      for (const d of pick(pool, Math.min(pool.length, 15), rnd, [])) if (ds.length < 3 && !ds.some(x => x.m === d.m || x.w === d.w)) ds.push(d);
      if (t === 0) qs.push({ id: `v${uu}m${i}`, q: `شنو معنى «${v.w}»؟`, o: [v.m, ...ds.map(d => d.m)], x: info });
      else if (t === 1) qs.push({ id: `v${uu}r${i}`, q: `أي كلمة معناها: ${v.m}`, o: [v.w, ...ds.map(d => d.w)], x: info });
      else {
        const m = v.e.match(/\[([^\]]+)\]/g).map(s => s.slice(1, -1));
        const blank = v.e.replace(/\[[^\]]+\]/g, '____');
        const form = e => e.match(/\[([^\]]+)\]/g).map(s => s.slice(1, -1)).join(' … ');
        const cap = v.e.startsWith('[');
        const fix = t => cap ? t.charAt(0).toUpperCase() + t.slice(1) : t.charAt(0).toLowerCase() + t.slice(1);
        const opts = [m.join(' … '), ...ds.map(d => form(d.e))].map(fix);
        if (new Set(opts).size === opts.length) qs.push({ id: `v${uu}f${i}`, q: `Fill in the blank:\n${blank}`, o: opts, x: info });
        else qs.push({ id: `v${uu}m${i}`, q: `شنو معنى «${v.w}»؟`, o: [v.m, ...ds.map(d => d.m)], x: info });
      }
    });
    return qs;
  }
  function u4(a) { return a.filter((x, i) => a.indexOf(x) === i).slice(0, 4); }
  function irrQs(rnd) {
    return IRR.map((v, i) => {
      const t = Math.floor(rnd() * 3);
      const ds = pick(IRR, 3, rnd, [v]);
      const x = `${v.b} → ${v.p} → ${v.v3} (${v.m})`;
      if (t === 0) return { id: `irp${i}`, q: `Past of '${v.b}':`, o: u4([v.p, v.b + 'ed', v.v3, v.b + 's', ds[0].p, ds[1].p]), x };
      if (t === 1) return { id: `irv${i}`, q: `V3 (past participle) of '${v.b}':`, o: u4([v.v3, v.p, v.b + 'ed', v.b + 'en', ds[0].v3]), x };
      return { id: `irm${i}`, q: `شنو معنى '${v.b} – ${v.p} – ${v.v3}'؟`, o: [v.m, ...ds.map(d => d.m)], x };
    });
  }
  function npQs(rnd) {
    const okVerbs = ['examine', 'check', 'record', 'treat', 'send', 'measure', 'label', 'monitor', 'sterilize', 'write', 'teach', 'clean', 'store', 'test'];
    return NOTPOSS.map((v, i) => ({ id: `np${i}`, q: 'Which verb can NOT be made passive?', o: [v.v, ...pick(okVerbs, 3, rnd, [])], x: `${v.v} = ${v.m} — ما له مفعول ← Not possible.` }));
  }
  function gramQs(key) {
    return G[key].map((it, i) => {
      const [q, o, x, a] = it;
      const ctx = key === 'read' ? (q.match(/^\((Passive [AB])\)/) || [])[1] : null;
      return { id: `${key}${i}`, q: ctx ? q.replace(/^\(Passive [AB]\)\s*/, '') : (key === 'err' ? `حدد الخطأ:\n${q}` : q), o, a: a === undefined ? 0 : a, fixed: a !== undefined, x, ctx: ctx ? PASSAGES[ctx] : null, sent: key === 'err' ? q : null };
    });
  }

  const S = (id, name, group, gen) => ({ id, name, group, learn: LEARN[id] || [], gen });
  const sections = [
    S('pas', 'Active & Passive', 'grammar', rnd => gramQs('pas').concat(npQs(rnd).slice(0, 8))),
    S('sva', 'Head Noun & Agreement', 'grammar', () => gramQs('sva')),
    S('cmp', 'Compound Sentences', 'grammar', () => gramQs('cmp')),
    S('adj', 'Adjective Clauses', 'grammar', () => gramQs('adj')),
    S('adv', 'Adverb Clauses', 'grammar', () => gramQs('adv')),
    S('pst', 'Past Simple', 'grammar', () => gramQs('pst')),
    S('irr', 'Irregular Verbs', 'grammar', rnd => irrQs(rnd)),
    S('qnt', 'Nouns & Quantifiers', 'grammar', () => gramQs('qnt')),
    S('mod', 'Modals', 'grammar', () => gramQs('mod')),
    S('art', 'Articles', 'grammar', () => gramQs('art')),
    S('comb', 'Sentence Combining', 'exam', () => gramQs('comb')),
    S('err', 'Error Identification', 'exam', () => gramQs('err')),
    S('read', 'Reading', 'exam', () => gramQs('read')),
  ];
  for (let u = 1; u <= 8; u++) {
    const s = S('v' + u, `Unit ${u} · ${UNIT_NAMES[u]}`, 'vocab', rnd => vocabQs(u, rnd));
    s.learn = vocab[u].map(v => `${v.w} = ${v.m}${v.f ? '  (' + v.f + ')' : ''}`);
    sections.push(s);
  }
  sections.push(S('conf', 'كلمات تلخبط', 'vocab', () => gramQs('conf')));
  sections.push(S('forms', 'أشكال الكلمات', 'vocab', () => gramQs('forms')));
  // appended last so old challenge links keep their category numbers; "top" shows them first
  const mean = S('vmean', 'معاني الكلمات بالعربي', 'vocab', rnd => vocabQs('all', rnd, { type: 0, pool: 'all', key: 'm' }));
  mean.top = true; mean.learn = ['كل كلمات الوحدات 1–8: تشوف الكلمة بالإنجليزي وتختار معناها بالعربي.'].concat(Object.values(vocab).flat().map(v => `${v.w} = ${v.m}`));
  const mix = S('vmix', 'كلمات ملخبطة من كل الوحدات', 'vocab', rnd => vocabQs('all', rnd, { pool: 'all', key: 'x' }));
  mix.top = true; mix.learn = ['كلمات من الوحدات 1–8 كلها مخلوطة: مرة معنى، مرة تختار الكلمة من معناها، ومرة تكمل الفراغ بالجملة.', 'الخيارات الغلط من وحدات ثانية بعد، فلازم تعرف الكلمة زين.'];
  sections.push(mean, mix);

  // exam blueprint like the final (60)
  const exam = [
    { from: ['v1', 'v2', 'v3', 'v4', 'v5', 'v6', 'v7', 'v8', 'conf', 'forms'], n: 10, label: 'I. Vocabulary' },
    { from: ['pas', 'pst', 'mod', 'sva', 'irr'], n: 10, label: 'II-A Cloze' },
    { from: ['cmp', 'adj', 'adv', 'qnt', 'art'], n: 15, label: 'II-B Cloze' },
    { from: ['pas'], n: 5, label: 'II-C Passive' },
    { from: ['err'], n: 5, label: 'II-D Error ID' },
    { from: ['comb'], n: 5, label: 'II-E Combining' },
    { from: ['read'], n: 10, label: 'III. Reading' },
  ];
  return { id: 'eng-final', title: 'Finals Game', sub: 'القواعد 1–8 + كلمات الوحدات 1–8 + الريدنق', sections, exam, builtIn: true };
})();
