import type { LocalizedDataPack } from "./contentTypes";

export const CONTENT_PACKS_A: Record<
  "ar" | "pt" | "ja" | "ko",
  LocalizedDataPack
> = {
  ar: {
    regimes: {
      baseline_expansion: {
        name: "خط الأساس الانكماشي المنظم",
        summary:
          "تضخم منضبط، وتوفر ائتماني مستقر، وتقلب معتدل في الأسهم دون تصفية قسرية للديون.",
        historicalAnalogue: "التوسع منخفض التقلب 2017",
      },
      stagflation_squeeze: {
        name: "ضغط الهوامش بالركود التضخمي",
        summary:
          "تآكل مستمر في القوة الشرائية الحقيقية بسبب التضخم مع إبقاء البنوك المركزية على أسعار فائدة مقيدة.",
        historicalAnalogue: "1973-1974 / التراجع المزدوج للأسهم والسندات 2022",
      },
      credit_crunch_tail: {
        name: "أزمة ائتمان نظامية وتصفية ديون",
        summary:
          "تجمد التمويل بين البنوك، واتساع فروق الائتمان، وخصم حاد على الأصول غير السائلة وانكماش الوظائف.",
        historicalAnalogue: "دوامة الريبو والضمانات في الربع الرابع 2008",
      },
      sovereign_yield_shock: {
        name: "صدمة العوائد السيادية وأسعار الفائدة",
        summary:
          "ارتفاع سريع في عوائد السندات طويلة الأجل يعاقب المحافظ طويلة الأمد والديون متغيرة الفائدة في وقت واحد.",
        historicalAnalogue: "مذبحة السندات 1994 / أزمة صناديق LDI البريطانية 2022",
      },
      deflationary_shock: {
        name: "صدمة طلب حادة وتجمد السيولة",
        summary:
          "انقطاع مفاجئ في التدفقات النقدية يجبر المشغلين المعتمدين على الرافعة المالية على بيع الأصول بأبخس الأثمان.",
        historicalAnalogue: "التدافع نحو النقد في مارس 2020",
      },
    },
    questions: {
      la_01: {
        axisLabel: "النفور من الخسارة وعدم التماثل",
        scenario:
          "تراجع مركز استثماري أساسي بنسبة 22% عقب نتائج أرباح دون التوقعات مع بقاء أطروحة التدفقات النقدية لـ 5 سنوات سليمة.",
        prompt: "كيف تنفذ تخصيص رأس المال خلال الـ 48 ساعة القادمة؟",
        options: {
          la_01_a: "تصفية المركز بالكامل لإيقاف الألم النفسي الفوري",
          la_01_b: "الاحتفاظ دون تحرك مع مراقبة الأسعار كل 15 دقيقة",
          la_01_c: "إعادة فحص شروط التفنيد قبل زيادة الحجم أو تقليصه",
        },
      },
      la_02: {
        axisLabel: "النفور من الخسارة وعدم التماثل",
        scenario:
          "تحتفظ بأصلين: الأصل أ مرتفع بنسبة +38%، والأصل ب منخفض بنسبة -29%. وتحتاج إلى توفير 15,000 دولار نقداً فوراً.",
        prompt: "أي مركز تقوم بتصفيته دون بيانات أساسية جديدة؟",
        options: {
          la_02_a: "بيع الأصل أ فقط لتأمين «ربح مضمون»",
          la_02_b: "بيع نصف كل من أ و ب بالتساوي دون النظر للعائد المتوقع",
          la_02_c: "الترتيب حسب العائد المستقبلي المتوقع والأثر الضريبي متجاهلاً سعر الدخول",
        },
      },
      la_03: {
        axisLabel: "النفور من الخسارة وعدم التماثل",
        scenario:
          "رهان رمي عملة يمنح +150% عند الوجه و-50% عند الخلف (قيمة متوقعة إيجابية = +50%).",
        prompt: "بحجم 3% من المحفظة، كيف تتعامل مع رهانات مستقلة متكررة؟",
        options: {
          la_03_a: "رفض الرهان لأن خسارة 50% تؤلم أكثر من مكسب 150%",
          la_03_b: "الدخول مرة واحدة ثم التوقف إذا خسرت الرمية الأولى",
          la_03_c: "التنفيذ المنهجي عبر التكرارات باستخدام معيار كيلي الجزئي",
        },
      },
      hb_01: {
        axisLabel: "تحيز الحداثة وسلوك القطيع",
        scenario:
          "حقق أحد الأصول عائداً مركباً بنسبة +42% سنوياً لـ 3 سنوات متتالية ويهيمن على السرد الإعلامي السائد.",
        prompt: "كيف يؤثر الأداء التاريخي الحديث على نموذج تخصيصك؟",
        options: {
          hb_01_a: "زيادة الوزن بقوة حتى لا يفوتني التحول الجيلي",
          hb_01_b: "مطابقة وزن المؤشر التوافقي لتفادي التأخر عن الأقران",
          hb_01_c: "تقييم توسع مضاعفات التقييم ومعدل العائد الداخلي المستقبلي الضمني",
        },
      },
      hb_02: {
        axisLabel: "تحيز الحداثة وسلوك القطيع",
        scenario:
          "توقع ثلاثة محللين كليين مرموقين في وقت واحد انهياراً نظامياً وشيكاً للسوق خلال 60 يوماً.",
        prompt: "ماذا يحدث لجدول إعادة التوازن المخطط لمحفظتك؟",
        options: {
          hb_02_a: "التحول بنسبة 80% إلى النقد فوراً حتى يعود الإجماع متفائلاً",
          hb_02_b: "إيقاف المساهمات المجدولة مؤقتاً بانتظار «الوضوح»",
          hb_02_c: "التحقق من أفق الملاءة أولاً ثم الالتزام بنطاقات إعادة التوازن الميكانيكية",
        },
      },
      hb_03: {
        axisLabel: "تحيز الحداثة وسلوك القطيع",
        scenario:
          "انتهت آخر 4 صفقات أو قرارات لك بخسائر صغيرة رغم اتباع قائمة فحص سليمة.",
        prompt: "كيف تعدّل قواعد المخاطر في القرار رقم 5؟",
        options: {
          hb_03_a: "ترك النظام وتبني أي استراتيجية تفوقت الشهر الماضي",
          hb_03_b: "مضاعفة حجم المركز لتعويض الخسائر الأربع بسرعة",
          hb_03_c: "تدقيق حجم العينة مقابل التباين المتوقع قبل تعديل المعايير",
        },
      },
      oc_01: {
        axisLabel: "الثقة المفرطة والمعايرة",
        scenario:
          "تحدد حجم رهان مركز عالي القناعة حيث تعتقد أن لديك ميزة معلوماتية.",
        prompt: "ما نطاق الثقة الذي تحدده للسيناريو الأساسي؟",
        options: {
          oc_01_a: "نطاق ضيق (+/- 5%) مع تخصيص 35% من صافي الثروة السائلة",
          oc_01_b: "نطاق متوسط (+/- 15%) مع وقف خسارة ذهني غير مكتوب",
          oc_01_c: "نطاق ثقة واسع 90% مع سقف خسارة أقصى ومحفز ما قبل الفشل",
        },
      },
      oc_02: {
        axisLabel: "الثقة المفرطة والمعايرة",
        scenario:
          "خلال العام الماضي، حقق رهان مركز +68% أثناء توسع واسع في السيولة.",
        prompt: "إلى ماذا تنسب المحرك الأساسي لهذا العائد؟",
        options: {
          oc_02_a: "تفوق اختيار الأطروحة والمهارة التحليلية؛ زيادة الرافعة",
          oc_02_b: "معظمه مهارة مع دعم طفيف من السوق؛ إبقاء التركيز بلا سقف",
          oc_02_c: "فصل بيتا السوق عن الألفا الخاصة وإعادة التوازن وفق ميزانية المخاطر",
        },
      },
      oc_03: {
        axisLabel: "الثقة المفرطة والمعايرة",
        scenario:
          "قبل الالتزام برأس مال في صفقة خاصة غير سائلة، قُدمت توقعات الصعود فقط.",
        prompt: "ما هي خطوتك التحليلية الأولى؟",
        options: {
          oc_03_a: "قبول عائد الجهة المروجة والاستثمار قبل إغلاق النافذة",
          oc_03_b: "خصم العائد المتوقع للمروج بنسبة 20% كقاعدة تقريبية",
          oc_03_c: "إجراء تحليل ما قبل الفشل باستخدام معدلات الفشل التاريخية المرجعية",
        },
      },
      hd_01: {
        axisLabel: "التفضيل الزمني الزائدي",
        scenario:
          "تتلقى مكافأة غير متوقعة بقيمة 25,000 دولار بينما تغطي احتياطياتك الطارئة 3 أشهر فقط.",
        prompt: "كيف تخصص هذا التدفق النقدي المفاجئ؟",
        options: {
          hd_01_a: "رفع الالتزامات المعيشية الثابتة المتكررة فوراً",
          hd_01_b: "ضخ 100% في أصول مضاربة عالية التقلب لمضاعفة سريعة",
          hd_01_c: "استكمال احتياطي أذون خزانة لـ 6 أشهر أولاً ثم استثمار الفائض ميكانيكياً",
        },
      },
      hd_02: {
        axisLabel: "التفضيل الزمني الزائدي",
        scenario:
          "قارن بين هيكلين: الخيار X يدفع 100% خلال 12 شهراً؛ الخيار Y يتراكم بهدوء بنسبة 11% لمدة 15 عاماً.",
        prompt: "أي احتكاك يفسد خطط التراكم طويلة الأجل لديك في أغلب الأحيان؟",
        options: {
          hd_02_a: "الملل في السنوات 2–4 يدفعني للتحول نحو سرديات سريعة الحركة",
          hd_02_b: "تجاهل الرسوم السنوية (1.5%+) لأنها تبدو ضئيلة في كشف السنة الأولى",
          hd_02_c: "لا شيء منهما — أؤتمت التراكم الأساسي وأعزل المضاربة في محفظة مقيدة",
        },
      },
      hd_03: {
        axisLabel: "التفضيل الزمني الزائدي",
        scenario:
          "تتواجد ديون قصيرة الأجل بفائدة 19% سنوياً بجانب فرصة تدّعي عائداً سنوياً متوقعاً 14%.",
        prompt: "أي إجراء بين الالتزام والأصل يمتلك الأولوية الرياضية؟",
        options: {
          hd_03_a: "دفع الحد الأدنى لدين الـ 19% لإبقاء رأس المال يطارد عائد 14%",
          hd_03_b: "تقسيم النقد 50/50 بين سداد الدين والفرصة المضاربية",
          hd_03_c: "إطفاء الدين المضمون بتكلفة سلبية 19% فوراً بعد تأمين الحد الأدنى للسيولة",
        },
      },
    },
    models: {
      ergodicity_ruin: {
        title: "الإرغودية والدمار غير الخطي",
        coreMechanism:
          "يعيش المستثمر الفردي مساراً زمنياً متسلسلاً واحداً، وليس متوسط 1,000 كون موازٍ. الاستراتيجية ذات العائد المتوقع +15% واحتمال إفلاس سنوي 5% تؤول حتماً إلى الصفر.",
        failureMode:
          "استخدام متوسطات القطاع أو اختبارات رجعية بالرافعة لتبرير أحجام تعرض الميزانية للتصفية القسرية.",
        tacticalProtocol:
          "حصر أقصى خسارة لكل أطروحة بحيث يبقي أسوأ سيناريو ضغط 12 شهراً على الأقل من السيولة التشغيلية سليماً.",
      },
      fractional_kelly: {
        title: "تحجيم كيلي الجزئي",
        coreMechanism:
          "يعظم معيار كيلي الكامل النمو الهندسي فقط عند معرفة الأفضلية دون خطأ. ونظراً لتغير المعاملات واقعياً، يحقق نصف كيلي 75% من وتيرة النمو مع خفض التباين 50%.",
        failureMode:
          "المبالغة في تقدير احتمال الفوز بالأسواق الصاعدة، مما يدفع لتجاوز قمة المنحنى حيث يقلص الحجم الأكبر الثروة.",
        tacticalProtocol:
          "عدم تجاوز 0.50 ضعف كيلي الضمني مطلقاً. اخصم احتمال الفوز المقدر 25% عند تجاوز الارتباط 0.60.",
      },
      prospect_asymmetry: {
        title: "نظرية الاحتمال وعدم تماثل التصرف",
        coreMechanism:
          "يشعر البشر بألم مضاعف بنحو 2.25 مرة للخسارة مقارنة بمتعة ربح مساوٍ، مما يدفع لبيع الرابحين مبكراً والاحتفاظ بالخاسرين أملاً في التعادل.",
        failureMode:
          "تحول المحفظة إلى مجموعة من الأصول المتدهورة بينما يتم تقليم محركات النمو المركب مبكراً للراحة النفسية.",
        tacticalProtocol:
          "تقييم كل حيازة يومياً وكأنك تدخلها اليوم بنقد جديد. إذا لم تكن تستحق الشراء بالسعر الحالي فسعر التكلفة غير مهم.",
      },
      base_rate_neglect: {
        title: "الرؤية الخارجية ومعايرة المعدل الأساسي",
        coreMechanism:
          "يميل صانعو القرار لبناء سردية «رؤية داخلية» مقنعة حول صفقة بعينها متجاهلين المعدل الأساسي الإحصائي للمشاريع المماثلة.",
        failureMode:
          "منح احتمال نجاح 70% لمشروع مبكر بينما تنجح فئته المرجعية التجريبية في أقل من 15% من الحالات.",
        tacticalProtocol:
          "إلزام كل سجل ما قبل الفشل بتضمين المعدل الأساسي للفئة المرجعية قبل احتساب القيمة المتوقعة.",
      },
      convexity_concavity: {
        title: "تحدب العائد مقابل تقعر التقلب القصير",
        coreMechanism:
          "تحصر الهياكل المحدبة الخسارة مع إبقاء الصعود غير محدود عند ارتفاع التقلب. أما المقعرة فتدر دخلاً صغيراً مستقراً حتى يمحو حدث ذيلي سنوات من الأرباح.",
        failureMode:
          "اعتقاد أن انخفاض التقلب التاريخي أو ارتفاع نسبة شارب في الأسواق الهادئة يعني انخفاض المخاطر الهيكلية.",
        tacticalProtocol:
          "فحص الأصول المدرة للعائد بحثاً عن مخاطر بيع خيارات مخفية أو قيود سيولة أو شروط تعاقدية قسرية.",
      },
      minsky_instability: {
        title: "دورة عدم الاستقرار المالي لمينسكي",
        coreMechanism:
          "يدفع الاستقرار الكلي المطول المقرضين والمقترضين لتقليص هوامش الأمان، منتقلين من التمويل المتحوط إلى المضاربي ثم بونزي.",
        failureMode:
          "افتراض استمرار وفرة الائتمان أثناء صدمات الفائدة، مما يحاصر الديون المتغيرة مع هبوط قيمة الضمانات.",
        tacticalProtocol:
          "اختبار تغطية خدمة الدين الشخصي والتجاري ضد قفزة +350 نقطة أساس في أسعار الفائدة المتغيرة.",
      },
      liquidity_spirals: {
        title: "دوامات الضمانات من الدرجة الثانية",
        coreMechanism:
          "عند الضغط النظامي تقترب ارتباطات الأصول من 1.0 ليس لتطابق الأساسيات بل لأن الصناديق تبيع كل أصل سائل لتغطية نداءات الهامش.",
        failureMode:
          "الاعتماد على أصول خطرة يُزعم أنها «غير مرتبطة» كاحتياطي طوارئ أثناء أزمات تصفية الديون.",
        tacticalProtocol:
          "فصل سيولة البقاء حصرياً في أذون خزانة قصيرة أو نقد مؤمن؛ ومنح الأصول الخطرة صفر اعتماد طوارئ.",
      },
      hyperbolic_drag: {
        title: "تآكل التفضيل الزمني الزائدي",
        coreMechanism:
          "يهبط الخصم الزمني البشري بحدة بين «الآن» و«الشهر القادم» ثم يتسطح، مما يفسر انهيار خطط الـ 20 عاماً في السنة الثالثة أمام الإغراء اللحظي.",
        failureMode:
          "التضحية بمسار تراكمي عالي العائد مقابل إشباع فوري أو تضخم مبكر في النفقات أو تسرب مزمن بالرسوم.",
        tacticalProtocol:
          "تثبيت قواعد إعادة التوازن مسبقاً وفرض فترة تهدئة 72 ساعة في سجل القرارات قبل تعديل التخصيص طويل الأجل.",
      },
    },
    briefs: {
      brief_2008_repo: {
        title: "دوامة خصومات الريبو 2008 وتبخر التمويل بالجملة",
        era: "2007–2009",
        executiveAbstract:
          "كيف قفزت خصومات الضمانات الليلية من 0–2% إلى 45%+ عبر الائتمان المهيكل، محولة ميزانيات تبدو مليئة إلى بائعين قسريين خلال 72 ساعة.",
        metricLabels: [
          "ذروة قفزة خصم الريبو الثلاثي",
          "تراجع S&P 500 من القمة للقاع",
          "اتساع فروق الائتمان (HY)",
          "الارتباط عبر الأصول",
        ],
        metricValues: ["2% -> 45%", "-56.8%", "+1,680 ن.أ", "0.89"],
        mechanicsBreakdown: [
          "عدم تطابق الآجال: التزامات ليلية قصيرة موّلت ضمانات معقدة طويلة الأمد.",
          "مسايرة الهامش للدورة: أدى هبوط الأسعار لرفع الخصومات مما ضاعف العجز الرأسمالي أسرع من البيع.",
          "تجمد سلوكي: تشبثت اللجان بالتصنيفات السابقة وأخرت الاعتراف بالخسارة حتى اختفت طلبات الشراء.",
        ],
      },
      brief_disposition_retail: {
        title: "تأثير التصرف ومطاردة جاما السلبية لدى الأفراد",
        era: "2020–2022",
        executiveAbstract:
          "تحليل تجريبي يوضح كيف يؤدي جني الأرباح المبكر وتعزيز المراكز الخاسرة إلى عبء سلوكي قدره -4.8% سنوياً.",
        metricLabels: [
          "عبء التوقيت السنوي",
          "نسبة احتفاظ الرابح مقابل الخاسر",
          "عبء الرسوم والانزلاق السعري",
          "فجوة التراكم لـ 10 سنوات ($100k)",
        ],
        metricValues: ["-4.80% / سنة", "0.58x", "-1.95% / سنة", "-$91,400"],
        mechanicsBreakdown: [
          "يدفع عدم تماثل النفور من الخسارة المستثمرين لحصد +8% بسرعة بينما يتركون خسائر -40% تتفاقم.",
          "يدفع التزاحم أثناء ذروة التقلب الضمني المشاركين لشراء تحدب باهظ قبيل عودة التقلب لمتوسطه.",
          "خفضت محفزات التفنيد الملتزم بها مسبقاً تباين الذيل الأيسر بأكثر من 41% لدى المنضبطين.",
        ],
      },
      brief_uk_ldi_2022: {
        title: "تتالي هامش LDI للسندات البريطانية 2022 وفخ التحدب",
        era: "سبتمبر 2022",
        executiveAbstract:
          "حين قفزت عوائد السندات السيادية «الخالية من المخاطر» بمقدار 130 نقطة أساس في أربع جلسات، استُنزفت ضمانات صناديق المعاشات فوراً.",
        metricLabels: [
          "قفزة عائد Gilt 30 عاماً (4 أيام)",
          "هبوط سعر السندات الطويلة",
          "الرافعة الضمنية لصناديق LDI",
          "نافذة السيولة الطارئة",
        ],
        metricValues: ["+132 ن.أ", "-31.4%", "4.0x - 7.0x", "< 48 ساعة"],
        mechanicsBreakdown: [
          "أوهم التقلب المنخفض الأمناء باعتبار السندات لأجل 30 عاماً ضماناً منخفض المخاطر رغم تحدبها الحاد.",
          "افتقرت محافظ LDI المجمعة للسرعة التشغيلية لطلب سيولة من الشركات الراعية خلال مهلة 24 ساعة.",
          "أدى ذلك إلى بيع قسري لسوق السندات الحكومية نفسها حتى تدخل البنك المركزي لتثبيت العطاءات.",
        ],
      },
      brief_ltcm_1998: {
        title: "LTCM 1998: الثقة المفرطة بالنماذج وعمى القيمة المعرضة للمخاطر",
        era: "أغسطس–سبتمبر 1998",
        executiveAbstract:
          "كيف حولت الرافعة 25:1 تداولات المراجحة الإحصائية المتقاربة إلى أزمة سيولة وجودية إثر تخلف روسيا عن السداد.",
        metricLabels: [
          "رافعة الميزانية العمومية",
          "خطأ الأفق اليومي لنموذج VaR",
          "ذروة تراجع حقوق الملكية",
          "القيمة الاسمية خارج الميزانية",
        ],
        metricValues: ["25.4x", "8.3 سيجما", "-92.1%", "$1.25T"],
        mechanicsBreakdown: [
          "افترضت نماذج VaR الغاوسية بقاء مصفوفات التغاير التاريخية ثابتة تحت ضغط السوق.",
          "أدى ازدحام صفقات الإجماع إلى قيام جميع المكاتب المنافسة بتصفية نفس الفروق السعرية معاً.",
          "يثبت سبب الهشاشة الرياضية للميزة الإحصائية دون أفق ملاءة كافٍ.",
        ],
      },
      brief_1970s_stagflation: {
        title: "الوهم الاسمي مقابل تآكل القوة الشرائية الحقيقية (1973–1981)",
        era: "1973–1981",
        executiveAbstract:
          "تفكيك وهم النقود: لماذا دمرت العوائد الاسمية المسطحة خلال تضخم 7–11% بصمت أكثر من 48% من القوة الشرائية الحقيقية.",
        metricLabels: [
          "الارتفاع التراكمي للتضخم CPI",
          "التراجع الحقيقي للأسهم (1973-74)",
          "ذروة سعر الفائدة الرئيسي",
          "ضغط العائد الحقيقي للسندات",
        ],
        metricValues: ["+104.2%", "-53.6%", "20.0%", "-3.8% متوسط"],
        mechanicsBreakdown: [
          "أخفق المستثمرون المتمسكون بالأرصدة الاسمية في تعديل معدلات الإنفاق والعائد الأدنى لتآكل العملة.",
          "تجاوز انكماش مضاعفات التقييم (هبوط P/E من 19x إلى 7x) نمو الأرباح الاسمية للشركات.",
          "حفظت التدفقات ذات القوة التسعيرية والأدوات قصيرة الأجل ذات العائد العائم هامش الاختيار.",
        ],
      },
    },
    ledgerSeeds: {
      "dec-seed-104": {
        title: "تخصيص أرضية تشغيلية من أذون الخزانة لـ 9 أشهر",
        assetOrDomain: "السيولة السيادية",
        thesis:
          "تثبيت عائد سيادي قصير الأجل يعزل مسار سيولة الأسرة عن ارتباطات تراجع سوق الأسهم.",
        falsificationTrigger:
          "تجاوز التضخم المحقق ما يدفع العائد الحقيقي قصير الأجل دون -1.5% دون تعويض اسمي.",
        preMortemScenario:
          "تكلفة الفرصة البديلة إذا ارتفعت الأصول الخطرة +25% مما يغري بالسحب المبكر من الاحتياطي.",
        postMortemNotes:
          "تم الحفاظ على انضباط الاحتياطي بنسبة 100% خلال قفزة التقلبات في الربع الرابع.",
      },
      "dec-seed-103": {
        title: "تقليص تركّز بيتا أشباه الموصلات فوق وزن 22%",
        assetOrDomain: "الأسهم العامة",
        thesis:
          "إعادة موازنة الانحراف غير المقصود إلى سقف 12% لتجنب صدمة ارتباط قطاعي منفرد.",
        falsificationTrigger:
          "انكماش مضاعف القيمة للقطاع EV/EBIT دون 18x مع توسع هوامش الربح الإجمالية.",
        preMortemScenario:
          "استمرار صعود الحصة المباعة +30% إضافية مما يثير رغبة العودة المتسرعة بدافع FOMO.",
      },
      "dec-seed-102": {
        title: "مطاردة اختراق عالي البيتا بعد 3 أسابيع صعود متتالية",
        assetOrDomain: "الزخم التكتيكي",
        thesis:
          "دخول في منتصف الموجة الصاعدة توقعاً للاستمرار دون تحجيم المركز وفق متوسط المدى الحقيقي ATR.",
        falsificationTrigger:
          "إغلاق دون نطاق التقلب المحقق لـ 20 يوماً.",
        preMortemScenario:
          "تراجع للارتداد نحو المتوسط يوقف المركز عند -14% خلال 9 أيام.",
        postMortemNotes:
          "تحقق شرط التفنيد خلال 6 جلسات. تم الخروج ميكانيكياً وفق قاعدة ما قبل الفشل وتحديد الخسارة.",
      },
      "dec-seed-101": {
        title: "سداد خط ائتمان متغير بفائدة 11.4% قبل النفقات الرأسمالية",
        assetOrDomain: "إدارة الالتزامات",
        thesis:
          "معدل عائد مضمون خالٍ من المخاطر بنسبة 11.4% يتفوق على علاوة مخاطر الأسهم غير المؤكدة.",
        falsificationTrigger:
          "توفر إعادة تمويل بفائدة ثابتة أقل من 4.5% سنوياً.",
        preMortemScenario:
          "انخفاض مؤقت للسيولة إذا هبط الاحتياطي النقدي دون مصروفات 5 أشهر.",
      },
    },
  },
  pt: {
    regimes: {
      baseline_expansion: {
        name: "Base Desinflacionária Ordenada",
        summary:
          "Inflação contida, oferta de crédito estável e volatilidade moderada sem desalavancagem sistêmica.",
        historicalAnalogue: "Expansão de Baixa Volatilidade 2017",
      },
      stagflation_squeeze: {
        name: "Compressão de Margens por Estagflação",
        summary:
          "Inflação persistente corrói o poder de compra real enquanto bancos centrais mantêm juros restritivos.",
        historicalAnalogue: "1973-1974 / Queda Dupla Ações-Títulos 2022",
      },
      credit_crunch_tail: {
        name: "Contração Creditícia Sistêmica",
        summary:
          "Financiamento interbancário congela, spreads de crédito disparam, ativos ilíquidos sofrem deságio severo e o emprego encolhe.",
        historicalAnalogue: "Espiral Repo e Colateral Q4 2008",
      },
      sovereign_yield_shock: {
        name: "Choque de Juros e Prêmios Soberanos",
        summary:
          "Rendimentos soberanos longos disparam rapidamente, punindo carteiras de longa duração e dívida pós-fixada.",
        historicalAnalogue: "Massacre dos Títulos 1994 / Crise LDI UK 2022",
      },
      deflationary_shock: {
        name: "Choque Agudo de Demanda e Liquidez",
        summary:
          "Interrupção súbita de fluxo de caixa força operadores alavancados a liquidar ativos produtivos a preços de liquidação.",
        historicalAnalogue: "Corrida por Caixa Março 2020",
      },
    },
    questions: {
      la_01: {
        axisLabel: "Aversão à Perda e Assimetria",
        scenario:
          "Uma posição central cai 22% após lucro trimestral abaixo do esperado, mas sua tese de fluxo de caixa em 5 anos segue intacta.",
        prompt: "Como você executa a alocação de capital nas próximas 48 horas?",
        options: {
          la_01_a: "Liquidar toda a posição para cessar a dor psicológica imediata",
          la_01_b: "Manter imóvel enquanto checa a cotação a cada 15 minutos",
          la_01_c: "Reavaliar os critérios de falseamento antes de aumentar ou reduzir tamanho",
        },
      },
      la_02: {
        axisLabel: "Aversão à Perda e Assimetria",
        scenario:
          "Você mantém duas posições: Ativo A sobe +38%, Ativo B cai -29%. Precisa levantar $15.000 em caixa imediatamente.",
        prompt: "Qual posição você liquida sem novos dados fundamentais?",
        options: {
          la_02_a: "Vender apenas o Ativo A para travar um 'ganho garantido'",
          la_02_b: "Vender metades iguais de A e B sem considerar o valor esperado futuro",
          la_02_c: "Ordenar por retorno futuro esperado e impacto fiscal, ignorando o preço de entrada",
        },
      },
      la_03: {
        axisLabel: "Aversão à Perda e Assimetria",
        scenario:
          "Uma aposta de cara ou coroa oferece +150% no ganho e -50% na perda (valor esperado positivo = +50%).",
        prompt: "Com tamanho de 3% da carteira, como você trata apostas independentes repetidas?",
        options: {
          la_03_a: "Recusar a aposta porque perder 50% dói mais do que ganhar 150%",
          la_03_b: "Fazer uma vez e parar se o primeiro lançamento perder",
          la_03_c: "Executar sistematicamente ao longo das tentativas usando critério de Kelly fracionário",
        },
      },
      hb_01: {
        axisLabel: "Viés Recente e Efeito Manada",
        scenario:
          "Uma classe de ativos compôs +42% ao ano por 3 anos seguidos e domina as manchetes financeiras.",
        prompt: "Como o desempenho recente influencia seu modelo de alocação?",
        options: {
          hb_01_a: "Aumentar o peso agressivamente para não perder a mudança geracional",
          hb_01_b: "Igualar o peso do consenso para não ficar atrás dos pares",
          hb_01_c: "Avaliar a expansão de múltiplos e a TIR futura implícita",
        },
      },
      hb_02: {
        axisLabel: "Viés Recente e Efeito Manada",
        scenario:
          "Três comentaristas macro respeitados preveem simultaneamente uma queda sistêmica iminente em 60 dias.",
        prompt: "O que acontece com seu cronograma planejado de rebalanceamento?",
        options: {
          hb_02_a: "Mover 80% para caixa imediatamente até o consenso voltar a ficar otimista",
          hb_02_b: "Pausar aportes programados enquanto aguarda 'clareza'",
          hb_02_c: "Verificar a pista de solvência primeiro e seguir as bandas mecânicas",
        },
      },
      hb_03: {
        axisLabel: "Viés Recente e Efeito Manada",
        scenario:
          "Suas últimas 4 operações consecutivas terminaram em perdas pequenas apesar de seguir um checklist sólido.",
        prompt: "Como você ajusta as regras de risco na decisão #5?",
        options: {
          hb_03_a: "Abandonar o sistema e adotar a estratégia que mais rendeu no mês passado",
          hb_03_b: "Dobrar o tamanho da posição para recuperar rapidamente a sequência negativa",
          hb_03_c: "Auditar o tamanho da amostra frente à variância esperada antes de alterar parâmetros",
        },
      },
      oc_01: {
        axisLabel: "Excesso de Confiança e Calibração",
        scenario:
          "Você dimensiona uma aposta concentrada de alta convicção onde acredita ter vantagem informacional.",
        prompt: "Qual intervalo de confiança você atribui ao cenário-base?",
        options: {
          oc_01_a: "Faixa estreita (+/- 5%), alocando 35% do patrimônio líquido",
          oc_01_b: "Faixa moderada (+/- 15%) com stop-loss mental informal",
          oc_01_c: "Intervalo amplo de 90% com perda máxima limitada e gatilho pré-mortem",
        },
      },
      oc_02: {
        axisLabel: "Excesso de Confiança e Calibração",
        scenario:
          "No último ano, uma posição concentrada subiu +68% durante ampla expansão de liquidez.",
        prompt: "A que você atribui o principal motor desse retorno?",
        options: {
          oc_02_a: "Seleção superior de tese e habilidade analítica; aumentar alavancagem",
          oc_02_b: "Majoritariamente habilidade com leve ajuda do mercado; manter concentração sem teto",
          oc_02_c: "Decompor beta vs. alfa idiossincrático e rebalancear ao orçamento de risco",
        },
      },
      oc_03: {
        axisLabel: "Excesso de Confiança e Calibração",
        scenario:
          "Antes de comprometer capital em um negócio privado ilíquido, apenas projeções otimistas são fornecidas.",
        prompt: "Qual é seu primeiro passo analítico?",
        options: {
          oc_03_a: "Aceitar a TIR base do promotor e investir antes do encerramento",
          oc_03_b: "Aplicar um corte arbitrário de 20% na TIR projetada como regra prática",
          oc_03_c: "Executar um Pré-Mortem explícito usando taxas-base históricas de fracasso",
        },
      },
      hd_01: {
        axisLabel: "Preferência Temporal Hiperbólica",
        scenario:
          "Você recebe um bônus inesperado de $25.000 mantendo uma reserva de emergência de apenas 3 meses.",
        prompt: "Como você aloca esse recurso inesperado?",
        options: {
          hd_01_a: "Elevar imediatamente os compromissos fixos de estilo de vida",
          hd_01_b: "Aplicar 100% em ativos especulativos voláteis para multiplicação rápida",
          hd_01_c: "Completar primeiro o piso de 6 meses em títulos curtos e alocar o excedente mecanicamente",
        },
      },
      hd_02: {
        axisLabel: "Preferência Temporal Hiperbólica",
        scenario:
          "Compare duas estruturas: Opção X paga 100% em 12 meses; Opção Y compõe a 11% por 15 anos.",
        prompt: "Qual atrito quebra com mais frequência seus planos de longo prazo?",
        options: {
          hd_02_a: "O tédio nos anos 2–4 me leva a girar para narrativas rápidas",
          hd_02_b: "Ignorar taxas anuais (1,5%+) por parecerem pequenas no extrato do ano 1",
          hd_02_c: "Nenhum — automatizo o núcleo composto e isolo a especulação em conta separada",
        },
      },
      hd_03: {
        axisLabel: "Preferência Temporal Hiperbólica",
        scenario:
          "Uma dívida de curto prazo a 19% ao ano coexiste com uma oportunidade que projeta 14% ao ano.",
        prompt: "Qual ação entre passivo e ativo tem prioridade matemática?",
        options: {
          hd_03_a: "Pagar o mínimo da dívida de 19% para manter capital perseguindo os 14%",
          hd_03_b: "Dividir o caixa 50/50 entre amortização da dívida e aposta especulativa",
          hd_03_c: "Extinguir imediatamente o custo negativo garantido de 19% após liquidez mínima",
        },
      },
    },
    models: {
      ergodicity_ruin: {
        title: "Ergodicidade e Ruína Não Linear",
        coreMechanism:
          "Um investidor individual percorre uma única trajetória sequencial no tempo, não a média de 1.000 universos paralelos. Estratégia com +15% esperado e 5% ao ano de ruína converge para zero.",
        failureMode:
          "Usar médias setoriais ou backtests alavancados para justificar tamanhos que expõem o patrimônio a chamadas de margem ou liquidação forçada.",
        tacticalProtocol:
          "Limite a perda máxima por tese para que o pior estresse correlacionado preserve >= 12 meses de reserva líquida operacional.",
      },
      fractional_kelly: {
        title: "Dimensionamento Kelly Fracionário",
        coreMechanism:
          "O Kelly pleno maximiza o crescimento geométrico apenas sem erro de estimação. Como parâmetros reais oscilam, meio Kelly captura 75% da taxa de crescimento reduzindo a variância em 50%.",
        failureMode:
          "Superestimar a probabilidade de acerto em mercados de alta, apostando além do pico da curva onde tamanho maior destrói riqueza.",
        tacticalProtocol:
          "Nunca dimensionar acima de 0,50x o Kelly implícito. Corte a probabilidade estimada em 25% quando correlações excederem 0,60.",
      },
      prospect_asymmetry: {
        title: "Teoria do Prospecto e Assimetria de Disposição",
        coreMechanism:
          "A dor de uma perda é ~2,25x mais intensa que o prazer de um ganho equivalente, levando a realizar lucros cedo demais e segurar perdedores.",
        failureMode:
          "A carteira acumula ativos deteriorados enquanto os melhores motores compostos são podados prematuramente por conforto emocional.",
        tacticalProtocol:
          "Reavalie cada posição diariamente como se entrasse hoje com caixa novo. O preço de custo histórico é irrelevante.",
      },
      base_rate_neglect: {
        title: "Visão Externa e Calibração de Taxa-Base",
        coreMechanism:
          "Decisores criam narrativas internas vívidas sobre negócios específicos e ignoram a taxa-base estatística de projetos históricos semelhantes.",
        failureMode:
          "Atribuir 70% de chance de sucesso a um projeto inicial quando sua classe de referência empírica vence menos de 15% das vezes.",
        tacticalProtocol:
          "Exija um campo explícito de taxa-base da classe de referência em cada registro Pré-Mortem antes de calcular o valor esperado.",
      },
      convexity_concavity: {
        title: "Convexidade de Retorno vs. Concavidade de Volatilidade",
        coreMechanism:
          "Estruturas convexas limitam perdas e mantêm alta ilimitada sob volatilidade elevada. Estruturas côncavas pagam prêmios pequenos até um evento extremo apagar anos de retorno.",
        failureMode:
          "Confundir baixa volatilidade realizada ou alto índice de Sharpe em mercados calmos com baixo risco estrutural.",
        tacticalProtocol:
          "Audite ativos geradores de renda buscando exposição implícita vendida em opções, travas de resgate ou gatilhos contratuais.",
      },
      minsky_instability: {
        title: "Ciclo de Instabilidade Financeira de Minsky",
        coreMechanism:
          "Estabilidade macro prolongada induz credores e tomadores a comprimir margens de segurança, migrando de financiamento Hedge para Especulativo e Ponzi.",
        failureMode:
          "Presumir que o crédito farto persiste em choques de juros, prendendo dívidas variáveis enquanto garantias caem.",
        tacticalProtocol:
          "Submeta a cobertura do serviço da dívida pessoal e empresarial a testes de choque de +350 bps nos juros variáveis.",
      },
      liquidity_spirals: {
        title: "Espirais de Colateral e Deságios de Segunda Ordem",
        coreMechanism:
          "Em estresse sistêmico, correlações convergem a 1,0 não por fundamentos, mas porque fundos vendem tudo que ainda tem liquidez para cobrir margens.",
        failureMode:
          "Confiar em ativos de risco supostamente 'descorrelacionados' como reserva de emergência em desalavancagens agudas.",
        tacticalProtocol:
          "Isole liquidez de sobrevivência exclusivamente em títulos soberanos curtos ou caixa segurado; dê peso zero de emergência a ativos de risco.",
      },
      hyperbolic_drag: {
        title: "Erosão por Preferência Temporal Hiperbólica",
        coreMechanism:
          "O desconto humano cai abruptamente entre 'agora' e 'próximo mês', explicando por que planos de 20 anos colapsam no ano 3 diante de tentações imediatas.",
        failureMode:
          "Sacrificar trajetórias compostas de alta TIR por gratificação instantânea, inflação de custo fixo ou vazamento crônico de taxas.",
        tacticalProtocol:
          "Pré-comprometa regras de rebalanceamento e imponha janela de espera de 72 horas no livro antes de alterar alocações longas.",
      },
    },
    briefs: {
      brief_2008_repo: {
        title: "A Espiral de Haircuts Repo de 2008 e Seca do Atacado",
        era: "2007–2009",
        executiveAbstract:
          "Como os cortes de garantia overnight saltaram de 0–2% para 45%+ no crédito estruturado, tornando balanços solventes vendedores forçados em 72 horas.",
        metricLabels: [
          "Salto Máximo Haircut Tri-Party",
          "Queda Máxima do S&P 500",
          "Abertura Spread Crédito (HY)",
          "Correlação entre Ativos",
        ],
        metricValues: ["2% -> 45%", "-56,8%", "+1.680 bps", "0,89"],
        mechanicsBreakdown: [
          "Descasamento de prazos: passivos overnight financiavam colateral complexo de longa duração.",
          "Prociclicidade da margem: queda de preços acionava cortes maiores, ampliando déficits de capital.",
          "Paralisia comportamental: comitês ancorados em ratings antigos adiaram vendas até secar a liquidez.",
        ],
      },
      brief_disposition_retail: {
        title: "Efeito Disposição e Busca por Gama Negativa no Varejo",
        era: "2020–2022",
        executiveAbstract:
          "Análise empírica demonstrando como realizar ganhos cedo e segurar perdedores gera um arrasto comportamental de -4,8% ao ano.",
        metricLabels: [
          "Arrasto Anual de Timing",
          "Razão Retenção Ganhador/Perdedor",
          "Custo de Giro e Slippage",
          "Lacuna Composta 10 Anos ($100k)",
        ],
        metricValues: ["-4,80% / ano", "0,58x", "-1,95% / ano", "-$91.400"],
        mechanicsBreakdown: [
          "A assimetria da aversão à perda leva investidores a colher +8% rápido enquanto toleram perdas de -40%.",
          "Manadas em picos de volatilidade implícita forçam compras caras de convexidade antes da reversão.",
          "Gatilhos de falseamento pré-acordados cortaram a variância de cauda esquerda em mais de 41%.",
        ],
      },
      brief_uk_ldi_2022: {
        title: "Cascata de Margem LDI em Gilts do Reino Unido 2022",
        era: "Setembro 2022",
        executiveAbstract:
          "Quando taxas soberanas 'livres de risco' subiram 130 bps em quatro pregões, fundos de pensão alavancados esgotaram garantias imediatamente.",
        metricLabels: [
          "Alta Gilt 30A (4 Dias)",
          "Queda de Preço Gilt Longo",
          "Alavancagem LDI Embutida",
          "Janela Crítica de Liquidez",
        ],
        metricValues: ["+132 bps", "-31,4%", "4,0x - 7,0x", "< 48 hrs"],
        mechanicsBreakdown: [
          "Regimes calmos levaram gestores a tratar duração soberana de 30 anos como baixo risco apesar da convexidade extrema.",
          "Fundos LDI coletivos não conseguiram chamar caixa corporativo dentro dos prazos de margem de 24 horas.",
          "Gerou vendas forçadas do próprio mercado soberano até intervenção estabilizadora do banco central.",
        ],
      },
      brief_ltcm_1998: {
        title: "LTCM 1998: Excesso de Confiança e Cegueira do VaR",
        era: "Agosto–Setembro 1998",
        executiveAbstract:
          "Como alavancagem 25:1 transformou arbitragem estatística convergente em crise existencial após o calote russo.",
        metricLabels: [
          "Alavancagem de Balanço",
          "Erro Diário do Modelo VaR",
          "Queda Máxima de Patrimônio",
          "Nocional Fora de Balanço",
        ],
        metricValues: ["25,4x", "8,3 sigma", "-92,1%", "$1,25T"],
        mechanicsBreakdown: [
          "Modelos VaR gaussianos assumiram matrizes de covariância estacionárias sob estresse agudo.",
          "Posições lotadas fizeram mesas rivais liquidarem spreads idênticos simultaneamente.",
          "Prova por que vantagem estatística sem pista de solvência é matematicamente frágil.",
        ],
      },
      brief_1970s_stagflation: {
        title: "Ilusão Nominal vs. Erosão do Poder de Compra (1973–1981)",
        era: "1973–1981",
        executiveAbstract:
          "Desconstruindo a ilusão monetária: retornos nominais estáveis sob inflação de 7–11% destruíram mais de 48% do poder de compra real.",
        metricLabels: [
          "Alta Acumulada do IPC",
          "Queda Real Ações (1973-74)",
          "Taxa Básica Máxima",
          "Compressão Juro Real Títulos",
        ],
        metricValues: ["+104,2%", "-53,6%", "20,0%", "-3,8% méd"],
        mechanicsBreakdown: [
          "Investidores ancorados em saldos nominais falharam em ajustar gastos e taxas mínimas à erosão monetária.",
          "Compressão de múltiplos (P/L caindo de 19x para 7x) superou o crescimento nominal dos lucros.",
          "Fluxos com poder de repasse de preços e letras curtas pós-fixadas preservaram opcionalidade.",
        ],
      },
    },
    ledgerSeeds: {
      "dec-seed-104": {
        title: "Blindar reserva operacional de 9 meses em T-bills",
        assetOrDomain: "Liquidez Soberana",
        thesis:
          "Travar rendimento soberano curto isola a reserva familiar da correlação com quedas acionárias.",
        falsificationTrigger:
          "Alta do IPC empurrar juro real curto abaixo de -1,5% sem reajuste nominal.",
        preMortemScenario:
          "Custo de oportunidade se ativos de risco subirem +25%, tentando saque antecipado da reserva.",
        postMortemNotes:
          "Disciplina mantida em 100% da reserva durante o pico de volatilidade do 4º trimestre.",
      },
      "dec-seed-103": {
        title: "Reduzir beta concentrado em semicondutores acima de 22%",
        assetOrDomain: "Ações Listadas",
        thesis:
          "Rebalancear desvio involuntário para o teto de 12% evitando choque de correlação setorial única.",
        falsificationTrigger:
          "Múltiplo EV/EBIT futuro do setor comprimir abaixo de 18x com margens brutas em expansão.",
        preMortemScenario:
          "Exposição vendida continuar subindo +30%, provocando reentrada impulsiva por FOMO.",
      },
      "dec-seed-102": {
        title: "Perseguição de rompimento high-beta após 3 semanas de alta",
        assetOrDomain: "Momentum Tático",
        thesis:
          "Entrada no meio do rali esperando continuação sem dimensionar pelo ATR.",
        falsificationTrigger:
          "Fechamento abaixo da banda de volatilidade realizada de 20 dias.",
        preMortemScenario:
          "Recuo à média estopar posição com -14% em até 9 dias.",
        postMortemNotes:
          "Atingiu o gatilho de falseamento em 6 pregões. Saída mecânica executada conforme pré-mortem, limitando a perda.",
      },
      "dec-seed-101": {
        title: "Quitar linha de crédito variável a 11,4% antes de capex",
        assetOrDomain: "Gestão de Passivos",
        thesis:
          "Taxa livre de risco garantida de 11,4% supera o prêmio incerto do mercado acionário.",
        falsificationTrigger:
          "Surgimento de refinanciamento abaixo de 4,5% de taxa fixa anual.",
        preMortemScenario:
          "Redução temporária de liquidez caso a reserva caia abaixo de 5 meses de despesas.",
      },
    },
  },
  ja: {
    regimes: {
      baseline_expansion: {
        name: "秩序あるディスインフレ基準線",
        summary:
          "抑制されたインフレ、安定した信用供与、システミックなデレバレッジを伴わない緩やかな株式変動。",
        historicalAnalogue: "2017年 低ボラティリティ拡大期",
      },
      stagflation_squeeze: {
        name: "スタグフレーション利益圧縮",
        summary:
          "持続的なコストインフレが実質購買力を侵食する一方、中央銀行は引き締め的な高金利を維持。",
        historicalAnalogue: "1973–1974年 / 2022年 株・債券同時下落",
      },
      credit_crunch_tail: {
        name: "システミック信用収縮と強制解消",
        summary:
          "銀行間資金市場が凍結し信用スプレッドが急拡大、非流動資産は大幅なヘアカットを受け雇用が縮小。",
        historicalAnalogue: "2008年第4四半期 レポ・担保スパイラル",
      },
      sovereign_yield_shock: {
        name: "国債利回り急騰と金利ショック",
        summary:
          "長期国債利回りが急騰し、長期デュレーション資産と変動金利債務者の双方を同時に打撃。",
        historicalAnalogue: "1994年債券暴落 / 2022年英国LDI危機",
      },
      deflationary_shock: {
        name: "急性需要ショックと流動性凍結",
        summary:
          "突発的なキャッシュフロー途絶により、レバレッジ運用者が優良資産を投売り価格で換金せざるを得ない局面。",
        historicalAnalogue: "2020年3月 ダッシュ・フォー・キャッシュ",
      },
    },
    questions: {
      la_01: {
        axisLabel: "損失回避とドローダウン非対称性",
        scenario:
          "中核銘柄が決算未達で22%急落しましたが、5年間のキャッシュフロー投資仮説は損なわれていません。",
        prompt: "今後48時間でどのように資本配分を実行しますか？",
        options: {
          la_01_a: "心理的苦痛を直ちに止めるため全ポジションを売却する",
          la_01_b: "何もせず15分おきに株価ティックを確認し続ける",
          la_01_c: "積み増しや縮小の前に反証条件（仮説崩壊基準）を再検証する",
        },
      },
      la_02: {
        axisLabel: "損失回避とドローダウン非対称性",
        scenario:
          "2銘柄を保有中：資産Aは+38%上昇、資産Bは-29%下落。直ちに$15,000の現金を確保する必要があります。",
        prompt: "新たなファンダメンタル情報がない状態でどちらを売却しますか？",
        options: {
          la_02_a: "「確実な利益」を確定させるため資産Aのみを売る",
          la_02_b: "将来の期待値を考慮せずAとBを半分ずつ売却する",
          la_02_c: "取得単価を無視し、将来の期待リターンと税調整後コストで順位付けする",
        },
      },
      la_03: {
        axisLabel: "損失回避とドローダウン非対称性",
        scenario:
          "表で+150%上昇、裏で-50%下落するコイントス投資（期待値+50%）があります。",
        prompt: "ポートフォリオの3%サイズで独立した試行を繰り返す場合どう対処しますか？",
        options: {
          la_03_a: "50%の損失は150%の利益より苦痛が大きいため見送る",
          la_03_b: "一度だけ参加し、初回で負けたら中止する",
          la_03_c: "分数ケリー基準を用いて複数試行にわたり機械的に反復実行する",
        },
      },
      hb_01: {
        axisLabel: "近視眼・群集心理バイアス",
        scenario:
          "ある資産クラスが3年連続で年率+42%の複利成長を遂げ、主要メディアの報道を独占しています。",
        prompt: "直近の好成績はあなたの配分モデルにどう影響しますか？",
        options: {
          hb_01_a: "歴史的転換に乗り遅れないよう比率を積極的に引き上げる",
          hb_01_b: "同業者に劣後しないようコンセンサス水準の比率に合わせる",
          hb_01_c: "バリュエーション倍率の拡大と暗黙の将来期待IRRを精査する",
        },
      },
      hb_02: {
        axisLabel: "近視眼・群集心理バイアス",
        scenario:
          "著名なマクロ専門家3人が同時に60日以内のシステミックな市場暴落を予測しました。",
        prompt: "予定していたポートフォリオのリバランス計画はどうなりますか？",
        options: {
          hb_02_a: "コンセンサスが強気へ戻るまで直ちに80%を現金へ移す",
          hb_02_b: "「見通しが晴れる」まで定期積立を一時停止する",
          hb_02_c: "まず支払能力（生存期間）を確認した上で機械的リバランス帯を守る",
        },
      },
      hb_03: {
        axisLabel: "近視眼・群集心理バイアス",
        scenario:
          "健全なチェックリストに従ったにもかかわらず、直近4回連続で小さな損失に終わりました。",
        prompt: "5回目のトレードでリスクルールをどう調整しますか？",
        options: {
          hb_03_a: "現行手法を放棄し、先月最も好調だった手法へ乗り換える",
          hb_03_b: "4連敗を素早く取り戻すためポジションサイズを倍増させる",
          hb_03_c: "パラメータを変える前に想定分散に対する標本数を監査する",
        },
      },
      oc_01: {
        axisLabel: "過信とキャリブレーション",
        scenario:
          "情報の優位性があると確信する集中投資ポジションのサイズを決めています。",
        prompt: "基本シナリオに対しどのような信頼区間を設定しますか？",
        options: {
          oc_01_a: "狭い幅（+/- 5%）を見込み、流動純資産の35%を配分する",
          oc_01_b: "中程度の幅（+/- 15%）と頭の中の非公式な損切りライン",
          oc_01_c: "広い90%信頼区間と最大損失上限・事前検死トリガーを設定する",
        },
      },
      oc_02: {
        axisLabel: "過信とキャリブレーション",
        scenario:
          "過去1年間の広範な流動性拡大局面で、集中保有ポジションが+68%上昇しました。",
        prompt: "このリターンの主因をどこに帰属させますか？",
        options: {
          oc_02_a: "優れた銘柄選定と分析力の成果であり、レバレッジを引き上げる",
          oc_02_b: "大半は実力で市場の追い風はわずか。集中度上限は設けない",
          oc_02_c: "市場ベータと固有アルファを分解し、リスク予算に沿ってリバランスする",
        },
      },
      oc_03: {
        axisLabel: "過信とキャリブレーション",
        scenario:
          "非流動的なプライベート案件への出資前、提示されているのは上振れ予想だけです。",
        prompt: "最初の分析ステップは何ですか？",
        options: {
          oc_03_a: "組成者の提示IRRを前提に募集締切前に投資実行する",
          oc_03_b: "経験則として提示IRRを20%割り引いて評価する",
          oc_03_c: "過去の同種案件の失敗基準率を用いて明示的な事前検死を行う",
        },
      },
      hd_01: {
        axisLabel: "双曲時間割引選好",
        scenario:
          "緊急予備資金が生活費3ヶ月分しかない状態で、予期せぬ$25,000の賞与を受け取りました。",
        prompt: "この臨時収入をどのように配分しますか？",
        options: {
          hd_01_a: "毎月の固定生活費レベルを直ちに引き上げる",
          hd_01_b: "急速な倍増を狙い高ボラティリティ投機資産へ100%投入する",
          hd_01_c: "まず6ヶ月分の国債生存防衛線を満たし、余剰を機械的に配分する",
        },
      },
      hd_02: {
        axisLabel: "双曲時間割引選好",
        scenario:
          "2案を比較：案Xは12ヶ月で+100%、案Yは年11%で15年間静かに複利成長します。",
        prompt: "長期複利計画を最も頻繁に挫折させる摩擦は何ですか？",
        options: {
          hd_02_a: "2〜4年目の退屈さから値動きの速いテーマ株へ乗り換えてしまう",
          hd_02_b: "初年度には小さく見える年率1.5%以上の手数料ロスを軽視する",
          hd_02_c: "該当なし — 中核複利を自動化し、投機は上限付き別枠へ隔離している",
        },
      },
      hd_03: {
        axisLabel: "双曲時間割引選好",
        scenario:
          "年利19%の短期負債がある一方で、年率14%を謳う投資機会があります。",
        prompt: "負債返済と資産投資のどちらが数学的優先権を持ちますか？",
        options: {
          hd_03_a: "19%負債は最低返済に留め、14%の期待収益を追い続ける",
          hd_03_b: "現金を負債返済と投機案件に50対50で振り分ける",
          hd_03_c: "最低限の流動性確保後、確実な年19%の逆ザヤ負債を即座に完済する",
        },
      },
    },
    models: {
      ergodicity_ruin: {
        title: "エルゴード性と非線形破滅",
        coreMechanism:
          "個人投資家が歩むのは1,000の並行世界の集合平均ではなく単一の時系列経路です。期待リターン+15%でも年5%の破産確率があれば長期終値はゼロへ収束します。",
        failureMode:
          "業界平均やレバレッジ付バックテストを根拠に、強制ロスカットや追証へ晒される過大なサイズを取ること。",
        tacticalProtocol:
          "最悪の相関ストレス下でも最低12ヶ月分の流動運用防衛線が残るよう単一仮説の最大損失を制限せよ。",
      },
      fractional_kelly: {
        title: "分数ケリー基準ポジショニング",
        coreMechanism:
          "フル・ケリーが幾何成長率を最大化するのは優位性に推定誤差がない場合のみ。現実にはパラメータが変動するため、ハーフ・ケリーで成長率の75%を保ちつつ分散を50%削減できます。",
        failureMode:
          "強気相場で勝率を過大評価し、サイズ増が逆に資産を削る成長曲線の頂点を超えて過剰賭けすること。",
        tacticalProtocol:
          "暗黙のケリー比率の0.50倍を上限とし、資産相関が0.60を超える場合は推定勝率を25%割り引け。",
      },
      prospect_asymmetry: {
        title: "プロスペクト理論とディスポジション非対称性",
        coreMechanism:
          "人間の損失の痛みは同額の利益の喜びより約2.25倍大きく、利益銘柄を早売りし損失銘柄を塩漬けにする行動を誘発します。",
        failureMode:
          "心理的安心のため優良な複利銘柄を早期に刈り取り、ポートフォリオが低迷銘柄の吹き溜まりと化すこと。",
        tacticalProtocol:
          "保有資産を毎日「今日新たに現金で買うとしたら」の観点で再評価せよ。過去の取得単価は無意味である。",
      },
      base_rate_neglect: {
        title: "外部視点（アウトサイドビュー）と基準率校正",
        coreMechanism:
          "意思決定者は個別案件に説得力ある「内部ストーリー」を組み立てる一方、過去の類似案件の統計的基準成功率を無視しがちです。",
        failureMode:
          "実証的成功率が15%未満の領域で、初期案件に70%の成功確率を割り当ててしまうこと。",
        tacticalProtocol:
          "期待値を算出する前に、すべての事前検死台帳へ参照クラスの基準率項目を必須入力とせよ。",
      },
      convexity_concavity: {
        title: "ペイオフ凸性 vs. ショートボラティリティ凹性",
        coreMechanism:
          "凸型構造は損失を限定しつつボラティリティ急上昇時の無制限な上振れを保持します。凹型は小幅利益を積み上げた末に一発のテール事象で数年分を失います。",
        failureMode:
          "平穏時の低い実現ボラティリティや高いシャープレシオを構造的低リスクと誤認すること。",
        tacticalProtocol:
          "インカム商品を監査し、潜在的なプット売りエクスポージャー、解約制限、契約上の強制条項を洗い出せ。",
      },
      minsky_instability: {
        title: "ミンスキーの金融不安定性サイクル",
        coreMechanism:
          "長期のマクロ安定は貸し手と借り手の安全余裕度を縮小させ、ヘッジ金融から投機金融、さらにはポンジ金融へとバランスシートを劣化させます。",
        failureMode:
          "金利ショック時も従前の信用供給が続くと過信し、担保価値下落時に変動金利債務が圧迫されること。",
        tacticalProtocol:
          "個人および企業の債務返済カバー率に対し、変動金利+350bps上昇時の負荷テストを実施せよ。",
      },
      liquidity_spirals: {
        title: "二次担保スパイラルとヘアカット連鎖",
        coreMechanism:
          "システミック危機時に資産相関が1.0へ収束するのはファンダメンタルズではなく、マルチアセット基金が追証確保のため換金可能な資産を手当たり次第売却するためです。",
        failureMode:
          "「無相関」とされるリスク資産を急性デレバレッジ時の緊急流動性備蓄として当てにすること。",
        tacticalProtocol:
          "生存流動性は短期国債または保護預金のみに隔離し、リスク資産の緊急担保掛目はゼロとせよ。",
      },
      hyperbolic_drag: {
        title: "双曲時間選好による資産侵食",
        coreMechanism:
          "人間の割引率は「現在」と「来月」の間で急低下し、長期の20年計画が3年目に目先の誘惑や恐怖で崩壊する理由を説明します。",
        failureMode:
          "即時満足や早期の生活水準引き上げ、慢性的な手数料漏出のために高IRR複利トラックを放棄すること。",
        tacticalProtocol:
          "リバランス規則を事前約定し、長期配分を変更する前には意思決定台帳上で72時間の冷却期間を義務付けよ。",
      },
    },
    briefs: {
      brief_2008_repo: {
        title: "2008年レポ・ヘアカット螺旋と卸売資金調達の蒸発",
        era: "2007–2009",
        executiveAbstract:
          "証券化クレジットの翌日物担保ヘアカットが0–2%から45%超へ急騰し、見かけ上健全なバランスシートを72時間以内に強制売却者へ変貌させた構造。",
        metricLabels: [
          "トライパーティ担保掛目急変",
          "S&P 500 最高値比下落率",
          "信用スプレッド拡大 (HY)",
          "クロスアセット相関係数",
        ],
        metricValues: ["2% -> 45%", "-56.8%", "+1,680 bps", "0.89"],
        mechanicsBreakdown: [
          "満期ミスマッチ：短期翌日物負債で長期かつ複雑な構造化担保を調達していた。",
          "証拠金の順循環性：時価下落がより高いヘアカットを呼び、売却以上の速さで資本不足が拡大。",
          "行動凍結：委員会が過去の格付けに固執し、流動性買い気配が消えるまで損失認識を先送りした。",
        ],
      },
      brief_disposition_retail: {
        title: "個人注文フローにおけるディスポジション効果と負のガンマ追従",
        era: "2020–2022",
        executiveAbstract:
          "個人投資家群の実証分析により、利確の早すぎと損失銘柄のナンピンが年率-4.8%の行動ドラッグを生む実態を解明。",
        metricLabels: [
          "年率タイミング損失",
          "勝ち銘柄 vs 負け銘柄保有比",
          "回転売買手数料・スリッページ",
          "10年複利格差 ($100k)",
        ],
        metricValues: ["-4.80% / 年", "0.58x", "-1.95% / 年", "-$91,400"],
        mechanicsBreakdown: [
          "損失回避の非対称性が+8%の小利確を急がせる一方、-40%の含み損を放置させる。",
          "インプライド・ボラティリティ頂点での群集買いにより、低下直前の割高な凸性を掴まされる。",
          "事前約定の反証トリガーは規律ある群で左テール分散を41%以上削減した。",
        ],
      },
      brief_uk_ldi_2022: {
        title: "2022年英国債LDI追証連鎖とデュレーション凸性の罠",
        era: "2022年9月",
        executiveAbstract:
          "「無リスク」国債利回りが4営業日で130bps急騰した際、レバレッジを効かせたLDI年金枠が即座に担保枯渇へ陥ったメカニズム。",
        metricLabels: [
          "30年英国債利回り急騰 (4日間)",
          "長期英国債価格下落率",
          "内包LDIレバレッジ倍率",
          "緊急流動性猶予窓",
        ],
        metricValues: ["+132 bps", "-31.4%", "4.0x - 7.0x", "< 48 時間"],
        mechanicsBreakdown: [
          "低変動レジームにより、受託者は極端な凸性を持つ30年国債を低リスク担保と誤認した。",
          "合同LDIファンドは24時間以内の変動証拠金期限内にスポンサー企業から追加資金を徴収できなかった。",
          "中央銀行が買い支えに介入するまで、基盤となる国債市場自体の強制投げ売りが連鎖した。",
        ],
      },
      brief_ltcm_1998: {
        title: "LTCM 1998年：モデル過信とVaR盲点",
        era: "1998年8–9月",
        executiveAbstract:
          "ロシアのデフォルトが世界的な質への逃避を引き起こした際、25倍レバレッジがいかに統計的裁定取引を存亡の危機に変えたか。",
        metricLabels: [
          "バランスシート倍率",
          "VaR日次モデル予測誤差",
          "最大純資産ドローダウン",
          "オフバランス想定元本",
        ],
        metricValues: ["25.4x", "8.3 シグマ", "-92.1%", "$1.25T"],
        mechanicsBreakdown: [
          "ガウス型VaRモデルはストレス下でも過去の共分散行列が定常であると仮定していた。",
          "混雑したコンセンサス取引により競合各社が同時に同一スプレッドを解消し、かえって乖離が拡大。",
          "支払能力の猶予期間を欠く統計的優位性がいかに数学的に脆弱であるかを証明した。",
        ],
      },
      brief_1970s_stagflation: {
        title: "名目錯覚 vs. 実質購買力の侵食（1973–1981年）",
        era: "1973–1981",
        executiveAbstract:
          "貨幣錯覚の解体：7–11%の持続的インフレ下で横ばいの名目株式リターンが実質購買力の48%以上を静かに破壊した理由。",
        metricLabels: [
          "累積CPI上昇率",
          "実質株式下落率 (1973-74)",
          "政策金利ピーク",
          "実質債券利回り圧縮",
        ],
        metricValues: ["+104.2%", "-53.6%", "20.0%", "-3.8% 平均"],
        mechanicsBreakdown: [
          "名目口座残高に固執した投資家は、通貨価値下落に合わせて支出率や要求利回りを修正しなかった。",
          "バリュエーション倍率の圧縮（PER 19倍から7倍へ）が名目企業利益の成長を上回った。",
          "価格決定力のあるキャッシュフローと短期変動金利証券のみが選択権を維持した。",
        ],
      },
    },
    ledgerSeeds: {
      "dec-seed-104": {
        title: "9ヶ月分の短期国債による生活防衛ラインの隔離",
        assetOrDomain: "ソブリン流動性",
        thesis:
          "短期国債利回りを固定することで家計の耐久ラインを株式ドローダウンとの相関から切り離す。",
        falsificationTrigger:
          "実現CPI急騰により名目金利上昇なしに短期実質利回りが-1.5%を下回った場合。",
        preMortemScenario:
          "リスク資産が+25%上昇した際の機会費用により、防衛資金を早期取り崩したくなる誘惑。",
        postMortemNotes:
          "第4四半期のボラティリティ急上昇期間中も100%の準備金規律を維持した。",
      },
      "dec-seed-103": {
        title: "22%超へ偏った半導体セクター・ベータの段階削減",
        assetOrDomain: "上場株式",
        thesis:
          "意図せぬ偏りを上限12%へリバランスし、単一セクターの相関ショックを回避する。",
        falsificationTrigger:
          "粗利益率拡大を伴いながらセクター予想EV/EBITが18倍未満へ低下した場合。",
        preMortemScenario:
          "売却後に当該銘柄がさらに+30%続伸し、FOMOによる再参入衝動が生じるケース。",
      },
      "dec-seed-102": {
        title: "3週連続上昇後の高ベータ・ブレイクアウト追い",
        assetOrDomain: "戦術モメンタム",
        thesis:
          "ATRに基づくリスクサイジングなしに上昇局面の中盤で続伸を期待して参入。",
        falsificationTrigger:
          "20日実現ボラティリティ・バンドを下回って引けた場合。",
        preMortemScenario:
          "平均回帰の押し目により9日以内に-14%で損切りに掛かるシナリオ。",
        postMortemNotes:
          "6営業日で反証トリガーに到達。事前検死ルールに従い機械的に撤退し損失を限定した。",
      },
      "dec-seed-101": {
        title: "設備投資に先立つ年11.4%変動金利クレジット枠の完済",
        assetOrDomain: "負債管理",
        thesis:
          "確実かつ無リスクの年11.4%ハードルレートは不確実な株式リスクプレミアムを上回る。",
        falsificationTrigger:
          "年利4.5%未満の固定金利での借り換えが可能になった場合。",
        preMortemScenario:
          "手元現金が月間支出5ヶ月分を下回る一時的な流動性低下リスク。",
      },
    },
  },
  ko: {
    regimes: {
      baseline_expansion: {
        name: "질서 있는 디스인플레이션 기준선",
        summary:
          "통제된 인플레이션, 안정적인 신용 공급, 시스템적 디레버리징 없는 완만한 주식 변동성.",
        historicalAnalogue: "2017년 저변동성 확장기",
      },
      stagflation_squeeze: {
        name: "스태그플레이션 마진 압박",
        summary:
          "지속적인 비용 인플레이션이 실질 구매력을 잠식하는 가운데 중앙은행이 긴축 금리를 유지하는 국면.",
        historicalAnalogue: "1973–1974년 / 2022년 주식·채권 동반 하락",
      },
      credit_crunch_tail: {
        name: "시스템적 신용 경색 및 디레버리징",
        summary:
          "은행 간 자금 조달이 동결되고 신용 스프레드가 급등하며 비유동 자산이 대폭 할인되는 경기 수축 국면.",
        historicalAnalogue: "2008년 4분기 레포·담보 악순환",
      },
      sovereign_yield_shock: {
        name: "국채 금리 급등 및 이자 쇼크",
        summary:
          "장기 국채 금리가 가파르게 상승해 장기 듀레이션 자산과 변동금리 차입자를 동시에 타격.",
        historicalAnalogue: "1994년 채권 대학살 / 2022년 영국 LDI 위기",
      },
      deflationary_shock: {
        name: "급성 수요 충격 및 유동성 동결",
        summary:
          "갑작스러운 현금흐름 단절로 레버리지 보유자들이 우량 자산을 헐값에 투매하게 되는 국면.",
        historicalAnalogue: "2020년 3월 현금 확보 대란",
      },
    },
    questions: {
      la_01: {
        axisLabel: "손실 회피 및 낙폭 비대칭",
        scenario:
          "핵심 보유 종목이 실적 부진으로 22% 급락했지만 5년 현금흐름 투자 논리는 그대로 유지되고 있습니다.",
        prompt: "향후 48시간 동안 자본 배분을 어떻게 실행하시겠습니까?",
        options: {
          la_01_a: "심리적 고통을 즉시 멈추기 위해 전량 매도한다",
          la_01_b: "아무 조치 없이 15분마다 주가 호가만 확인한다",
          la_01_c: "비중 확대 또는 축소 전에 기존 반증 기준(논리 훼손 여부)을 재검증한다",
        },
      },
      la_02: {
        axisLabel: "손실 회피 및 낙폭 비대칭",
        scenario:
          "두 자산을 보유 중입니다: 자산 A는 +38% 수익, 자산 B는 -29% 손실. 즉시 현금 $15,000을 마련해야 합니다.",
        prompt: "새로운 펀더멘털 자료 없이 어떤 포지션을 청산하시겠습니까?",
        options: {
          la_02_a: "'확정 수익'을 챙기기 위해 자산 A만 매도한다",
          la_02_b: "미래 기대가치를 따지지 않고 A와 B를 절반씩 매도한다",
          la_02_c: "매수 단가를 무시하고 향후 기대수익률과 세후 비용 순으로 결정한다",
        },
      },
      la_03: {
        axisLabel: "손실 회피 및 낙폭 비대칭",
        scenario:
          "앞면이 나오면 +150%, 뒷면이 나오면 -50%가 되는 동전 던지기 투자(양의 기대값 = +50%)가 있습니다.",
        prompt: "포트폴리오의 3% 비중으로 독립적인 반복 베팅을 어떻게 처리하시겠습니까?",
        options: {
          la_03_a: "50% 손실의 고통이 150% 이익의 기쁨보다 커서 거절한다",
          la_03_b: "한 번 참여해 보고 첫 판에 잃으면 중단한다",
          la_03_c: "부분 켈리(Fractional Kelly) 비중으로 반복 시행에 걸쳐 체계적으로 실행한다",
        },
      },
      hb_01: {
        axisLabel: "최신 편향 및 군집 전염",
        scenario:
          "한 자산군이 3년 연속 연평균 +42% 복리 성장하며 주류 언론 보도를 장악하고 있습니다.",
        prompt: "최근의 고성과가 귀하의 자산 배분 모델에 어떤 영향을 미칩니까?",
        options: {
          hb_01_a: "시대적 전환을 놓치지 않기 위해 비중을 공격적으로 늘린다",
          hb_01_b: "동료 집단 대비 뒤처지지 않도록 컨센서스 벤치마크 비중에 맞춘다",
          hb_01_c: "밸류에이션 멀티플 확장과 내재 미래 기대수익률(IRR)을 평가한다",
        },
      },
      hb_02: {
        axisLabel: "최신 편향 및 군집 전염",
        scenario:
          "저명한 거시경제 논평가 3인이 동시에 60일 내 시스템적 시장 붕괴를 경고했습니다.",
        prompt: "사전에 계획된 포트폴리오 리밸런싱 일정은 어떻게 됩니까?",
        options: {
          hb_02_a: "시장 컨센서스가 다시 강세로 돌아설 때까지 즉시 80%를 현금화한다",
          hb_02_b: "'불확실성이 해소될' 때까지 정기 적립식 투자를 중단한다",
          hb_02_c: "지급여력 생존 기간을 먼저 확인한 뒤 기계적 리밸런싱 밴드를 고수한다",
        },
      },
      hb_03: {
        axisLabel: "최신 편향 및 군집 전염",
        scenario:
          "건전한 체크리스트를 따랐음에도 최근 4번 연속 소폭 손실로 마감되었습니다.",
        prompt: "5번째 거래에서 리스크 규칙을 어떻게 조정하시겠습니까?",
        options: {
          hb_03_a: "기존 시스템을 버리고 지난달 가장 성과가 좋았던 전략으로 갈아탄다",
          hb_03_b: "4연패 손실을 빠르게 만회하기 위해 포지션 규모를 2배로 늘린다",
          hb_03_c: "변수를 바꾸기 전에 기대 분산 대비 표본 크기를 먼저 감사한다",
        },
      },
      oc_01: {
        axisLabel: "과잉 확신 및 보정",
        scenario:
          "정보적 우위가 있다고 확신하는 고확신 집중 투자 비중을 결정하고 있습니다.",
        prompt: "기본 시나리오 결과에 어떤 신뢰 구간을 부여하시겠습니까?",
        options: {
          oc_01_a: "좁은 범위(+/- 5%)를 가정하고 유동 순자산의 35%를 투입한다",
          oc_01_b: "중간 범위(+/- 15%)와 머릿속 비공식 손절 기준을 둔다",
          oc_01_c: "넓은 90% 신뢰 구간과 최대 손실 상한 및 사전 부검 트리거를 설정한다",
        },
      },
      oc_02: {
        axisLabel: "과잉 확신 및 보정",
        scenario:
          "지난 1년간 광범위한 유동성 확장기 속에서 집중 투자 종목이 +68% 급등했습니다.",
        prompt: "이 수익률의 주된 동력을 무엇으로 귀속시키십니까?",
        options: {
          oc_02_a: "탁월한 종목 선별과 분석 실력 덕분이므로 레버리지를 늘린다",
          oc_02_b: "대부분 실력이고 시장의 도움은 미미하므로 집중도 상한을 두지 않는다",
          oc_02_c: "시장 베타와 고유 알파를 분해하고 리스크 예산에 맞춰 리밸런싱한다",
        },
      },
      oc_03: {
        axisLabel: "과잉 확신 및 보정",
        scenario:
          "비유동 사모 투자에 자본을 약정하기 전, 낙관적 상향 전망치만 제시된 상태입니다.",
        prompt: "첫 번째 분석 단계는 무엇입니까?",
        options: {
          oc_03_a: "운용사가 제시한 기본 IRR을 수용하고 모집 마감 전 투자한다",
          oc_03_b: "경험칙으로 운용사 전망 IRR을 20% 할인하여 본다",
          oc_03_c: "과거 동종 사례의 실패 기준율을 적용한 명시적 사전 부검을 실행한다",
        },
      },
      hd_01: {
        axisLabel: "쌍곡선 시간 선호",
        scenario:
          "비상금이 3개월치 생활비만 확보된 상태에서 예기치 못한 $25,000 보너스를 받았습니다.",
        prompt: "이 횡재 현금을 어떻게 배분하시겠습니까?",
        options: {
          hd_01_a: "매월 고정 생활비 지출 수준을 즉시 상향 조정한다",
          hd_01_b: "빠른 자산 증식을 위해 고변동성 투기 자산에 100% 투입한다",
          hd_01_c: "6개월분 단기국채 생존 하한을 먼저 채우고 잉여분을 기계적으로 배분한다",
        },
      },
      hd_02: {
        axisLabel: "쌍곡선 시간 선호",
        scenario:
          "두 구조를 비교하십시오: X안은 12개월 내 100% 지급, Y안은 연 11%로 15년간 조용히 복리 성장합니다.",
        prompt: "장기 복리 계획을 가장 자주 무너뜨리는 마찰 요인은 무엇입니까?",
        options: {
          hd_02_a: "2~4년 차의 지루함 때문에 빠르게 움직이는 테마로 갈아탄다",
          hd_02_b: "첫해 명세서에서 작아 보인다는 이유로 연 1.5%+ 수수료 누수를 방치한다",
          hd_02_c: "해당 없음 — 핵심 복리를 자동화하고 투기는 한도 계좌로 격리한다",
        },
      },
      hd_03: {
        axisLabel: "쌍곡선 시간 선호",
        scenario:
          "연 19% 금리의 단기 부채와 연 14% 기대수익을 내세운 투자 기회가 동시에 놓여 있습니다.",
        prompt: "부채와 자산 행동 중 수학적으로 우선순위가 높은 것은 무엇입니까?",
        options: {
          hd_03_a: "14% 기대수익을 쫓기 위해 19% 부채는 최소 금액만 상환한다",
          hd_03_b: "현금을 50:50으로 나누어 부채 상환과 투기 기회에 동시 배분한다",
          hd_03_c: "최소 유동성 확보 후 확실한 19% 역마진 부채를 즉시 전액 상환한다",
        },
      },
    },
    models: {
      ergodicity_ruin: {
        title: "에르고딕성과 비선형 파산",
        coreMechanism:
          "개별 투자자는 1,000개 평행 우주의 평균이 아니라 단 하나의 연속 시간 경로만 경험합니다. 기대수익 +15%라도 매년 5% 파산 확률이 있으면 장기 종착점은 0입니다.",
        failureMode:
          "업계 평균이나 레버리지 백테스트를 근거로 마진콜 및 강제 청산 장벽에 노출된 포지션 규모를 정당화하는 오류.",
        tacticalProtocol:
          "최악의 상관 스트레스 시나리오에서도 최소 12개월분의 유동 생존 자금이 남도록 단일 가설 손실 한도를 제한하라.",
      },
      fractional_kelly: {
        title: "부분 켈리(Fractional Kelly) 비중 산정",
        coreMechanism:
          "완전 켈리는 우위(p)를 오차 없이 알 때만 기하 성장을 극대화합니다. 현실 파라미터는 변동하므로 하프 켈리는 성장률의 75%를 취하면서 분산을 50% 줄입니다.",
        failureMode:
          "상승장에서 승률을 과신하여 더 큰 비중이 오히려 부를 파괴하는 곡선 정점 너머로 과잉 베팅하는 현상.",
        tacticalProtocol:
          "내재 켈리 비중의 0.50배를 절대 초과하지 마라. 자산 상관계수가 0.60을 넘으면 추정 승률을 25% 할인하라.",
      },
      prospect_asymmetry: {
        title: "전망 이론과 처분 효과 비대칭",
        coreMechanism:
          "인간은 같은 크기의 이익 기쁨보다 손실 고통을 약 2.25배 강하게 느껴 수익 종목은 일찍 팔고 손실 종목은 본전 심리 때문에 오래 쥡니다.",
        failureMode:
          "심리적 안정을 위해 최고의 복리 엔진은 일찍 잘라내고 포트폴리오가 부실 자산 집합소로 변질되는 현상.",
        tacticalProtocol:
          "매일 모든 보유 자산을 오늘 현금을 들고 새로 매수하는 관점으로 평가하라. 과거 매입 단가는 무의미하다.",
      },
      base_rate_neglect: {
        title: "외부 관점(Outside View)과 기준율 보정",
        coreMechanism:
          "의사결정자는 개별 사안에 그럴듯한 '내부 서사'를 엮으면서 과거 유사 사례의 통계적 기준 성공률을 무시하는 경향이 있습니다.",
        failureMode:
          "실증 성공률이 15% 미만인 초기 벤처에 70% 성공 확률을 부여하는 인지 오류.",
        tacticalProtocol:
          "기대값을 산출하기 전 모든 사전 부검 기록에 참조 집단 기준율 항목 기입을 의무화하라.",
      },
      convexity_concavity: {
        title: "수익 볼록성(Convexity) vs. 숏 변동성 오목성",
        coreMechanism:
          "볼록 구조는 손실을 제한하고 변동성 급등 시 무한한 상승 여력을 보존합니다. 오목 구조는 꾸준한 소액 수익을 내다 한 번의 극단 사건으로 수년 치 수익을 잃습니다.",
        failureMode:
          "평온한 시장의 낮은 실현 변동성이나 높은 샤프 지수를 구조적 저위험으로 오인하는 함정.",
        tacticalProtocol:
          "수익 추구 상품의 숨겨진 풋옵션 매도 노출, 환매 제한, 재무 약정(Covenant) 트리거를 감사하라.",
      },
      minsky_instability: {
        title: "민스키의 금융 불안정성 순환",
        coreMechanism:
          "장기간의 거시 안정은 대출자와 차입자의 안전마진을 축소시켜 헤지 금융에서 투기 금융, 결국 폰지 차환 구조로 이동시킵니다.",
        failureMode:
          "금리 충격 시에도 과거의 신용 공급이 유지될 것이라 가정해 담보 하락과 변동금리 급등에 동시 포위되는 위기.",
        tacticalProtocol:
          "개인 및 사업체 부채 상환 커버리지 비율을 변동금리 +350bp 급등 조건으로 스트레스 테스트하라.",
      },
      liquidity_spirals: {
        title: "2차 담보 악순환 및 헤어컷 연쇄",
        coreMechanism:
          "시스템 위기 시 자산 상관계수가 1.0으로 수렴하는 이유는 펀더멘털 동조가 아니라 펀드들이 마진콜 대응을 위해 유동적인 자산을 무차별 매도하기 때문입니다.",
        failureMode:
          "급격한 디레버리징 국면에서 '비상관'이라 홍보되던 위험 자산을 비상 유동성 자금으로 의존하는 실수.",
        tacticalProtocol:
          "생존 유동성은 오직 단기 국채나 예금자 보호 현금으로만 격리하고 위험 자산의 비상 담보 가치는 0으로 책정하라.",
      },
      hyperbolic_drag: {
        title: "쌍곡선 시간 선호 잠식",
        coreMechanism:
          "인간의 시간 할인율은 '지금'과 '다음 달' 사이에서 가파르게 꺾인 뒤 완만해지며, 이는 20년 복리 계획이 3년 차 유혹에 무너지는 이유를 설명합니다.",
        failureMode:
          "즉각적인 도파민 만족, 조기 생활비 상승, 만성적 수수료 누수를 위해 고IRR 복리 궤도를 희생하는 행태.",
        tacticalProtocol:
          "리밸런싱 규칙을 사전 약정하고 장기 배분 변경 전 원장에 72시간 냉각 기간을 강제하라.",
      },
    },
    briefs: {
      brief_2008_repo: {
        title: "2008년 레포 헤어컷 악순환과 도매 자금 증발",
        era: "2007–2009",
        executiveAbstract:
          "구조화 크레딧의 익일물 담보 헤어컷이 0–2%에서 45%+로 급등하며 외견상 지급여력이 있던 기관을 72시간 내 강제 매도자로 바꾼 메커니즘.",
        metricLabels: [
          "트라이파티 헤어컷 급변",
          "S&P 500 고점 대비 낙폭",
          "신용 스프레드 확대 (HY)",
          "자산 간 상관계수",
        ],
        metricValues: ["2% -> 45%", "-56.8%", "+1,680 bps", "0.89"],
        mechanicsBreakdown: [
          "만기 불일치: 단기 익일물 부채로 장기·고복잡도 담보 자산을 조달함.",
          "증거금 경기순응성: 시가 하락이 더 높은 헤어컷을 유발해 자산 매각 속도보다 빠르게 자본 결손이 확대됨.",
          "행동 동결: 기관 위원회가 과거 신용등급에 고착되어 유동성 매수 호가가 사라질 때까지 손실 인식을 지연함.",
        ],
      },
      brief_disposition_retail: {
        title: "개인 주문 흐름의 처분 효과와 음(-)의 감마 추종",
        era: "2020–2022",
        executiveAbstract:
          "개인 투자자 집단의 실증 분석을 통해 조기 익절과 손실 종목 물타기가 연 -4.8%의 행동 손실을 유발함을 입증.",
        metricLabels: [
          "연환산 타이밍 손실",
          "승자 vs 패자 보유 기간비",
          "회전율 수수료·슬리피지",
          "10년 복리 격차 ($100k)",
        ],
        metricValues: ["-4.80% / 년", "0.58x", "-1.95% / 년", "-$91,400"],
        mechanicsBreakdown: [
          "손실 회피 비대칭성이 감정적 위안을 위해 +8% 소폭 익절을 유도하는 반면 -40% 손실은 방치하게 만듦.",
          "내재 변동성 정점에서의 군집 매수는 변동성 평균 회귀 직전 비싼 볼록성을 매수하게 만듦.",
          "사전 약정 반증 트리거는 규율 있는 집단의 좌측 꼬리 분산을 41% 이상 줄였음.",
        ],
      },
      brief_uk_ldi_2022: {
        title: "2022년 영국 국채(Gilt) LDI 마진 연쇄 붕괴",
        era: "2022년 9월",
        executiveAbstract:
          "'무위험' 국채 금리가 4거래일 만에 130bp 급등하자 레버리지를 사용한 LDI 연금 계좌들이 즉각 담보 고갈에 직면한 사례.",
        metricLabels: [
          "30년물 길트 금리 급등 (4일)",
          "장기 길트 가격 낙폭",
          "내재 LDI 레버리지 배수",
          "긴급 유동성 확보 창구",
        ],
        metricValues: ["+132 bps", "-31.4%", "4.0x - 7.0x", "< 48 시간"],
        mechanicsBreakdown: [
          "저변동성 체제에 안주한 수탁자들이 극단적 볼록성을 지닌 30년 만기 국채를 저위험 담보로 오판함.",
          "집합 LDI 펀드들은 24시간 변동증거금 마감 시한 내 모기업 스폰서로부터 추가 현금을 조달하지 못함.",
          "중앙은행이 시장 개입으로 매수 호가를 안정시킬 때까지 기초 국채 시장 자체의 강제 투매가 연쇄 발생함.",
        ],
      },
      brief_ltcm_1998: {
        title: "LTCM 1998: 모델 과신과 VaR 맹점",
        era: "1998년 8–9월",
        executiveAbstract:
          "러시아 모라토리엄이 글로벌 안전자산 선호를 촉발했을 때 25:1 레버리지가 수렴형 통계 차익거래를 생존 위기로 바꾼 과정.",
        metricLabels: [
          "재무상태표 레버리지",
          "VaR 일간 모델 예측 오차",
          "최대 자기자본 낙폭",
          "부외 파생 명목금액",
        ],
        metricValues: ["25.4x", "8.3 시그마", "-92.1%", "$1.25T"],
        mechanicsBreakdown: [
          "가우시안 VaR 모델은 시장 스트레스 하에서도 과거 공분산 행렬이 안정적으로 유지된다고 가정함.",
          "과밀 컨센서스 거래로 모든 경쟁 데스크가 동일한 스프레드 포지션을 동시 청산하며 스프레드가 오히려 확대됨.",
          "지급여력 생존 기간이 뒷받침되지 않은 통계적 우위가 수학적으로 얼마나 취약한지 입증함.",
        ],
      },
      brief_1970s_stagflation: {
        title: "명목 환상 vs. 실질 구매력 잠식 (1973–1981)",
        era: "1973–1981",
        executiveAbstract:
          "화폐 환상 해부: 7–11%의 지속적 인플레이션 아래 횡보한 명목 주식 수익률이 실질 구매력의 48% 이상을 조용히 파괴한 이유.",
        metricLabels: [
          "누적 CPI 상승률",
          "실질 주식 낙폭 (1973-74)",
          "정점 기준금리",
          "실질 채권수익률 압박",
        ],
        metricValues: ["+104.2%", "-53.6%", "20.0%", "-3.8% 평균"],
        mechanicsBreakdown: [
          "명목 계좌 잔고에 고착된 투자자들이 화폐 가치 하락에 맞춰 지출률과 요구수익률을 조정하지 못함.",
          "밸류에이션 멀티플 압축(PER 19배에서 7배로 하락)이 명목 기업 이익 성장을 압도함.",
          "가격 결정력이 있는 현금흐름과 단기 변동금리 국채만이 선택권(Optionality)을 보존함.",
        ],
      },
    },
    ledgerSeeds: {
      "dec-seed-104": {
        title: "9개월분 단기국채(T-bill) 운용 방어선 격리 확보",
        assetOrDomain: "국채 유동성",
        thesis:
          "단기 국채 금리를 고정하여 가계 생존 런웨이를 주식 하락 상관관계로부터 완전히 분리함.",
        falsificationTrigger:
          "명목 금리 인상 없이 실현 CPI 급등으로 단기 실질금리가 -1.5% 아래로 떨어질 경우.",
        preMortemScenario:
          "위험자산이 +25% 랠리할 때 발생하는 기회비용으로 인해 방어 자금을 조기 인출하고 싶은 유혹.",
        postMortemNotes:
          "4분기 변동성 급등 구간 내내 100% 준비금 규율을 유지함.",
      },
      "dec-seed-103": {
        title: "비중 22% 초과 반도체 집중 베타 축소 리밸런싱",
        assetOrDomain: "상장 주식",
        thesis:
          "의도치 않은 비중 쏠림을 12% 상한으로 되돌려 단일 섹터 상관 충격 위험을 차단함.",
        falsificationTrigger:
          "매출총이익률 확대와 함께 섹터 선행 EV/EBIT 멀티플이 18배 미만으로 압축될 경우.",
        preMortemScenario:
          "축소한 비중이 매도 후 추가로 +30% 상승해 FOMO 재진입 충동이 발생하는 상황.",
      },
      "dec-seed-102": {
        title: "3주 연속 상승 이후 고베타 돌파 추격 매수",
        assetOrDomain: "전술적 모멘텀",
        thesis:
          "ATR 기준 비중 산정 없이 랠리 중반 추가 상승을 기대하며 추격 진입함.",
        falsificationTrigger:
          "20일 실현 변동성 밴드 하단 이탈 종가 마감.",
        preMortemScenario:
          "평균 회귀 되돌림으로 9일 이내 -14% 손절가에 도달하는 시나리오.",
        postMortemNotes:
          "6거래일 만에 반증 트리거 도달. 사전 부검 규칙에 따라 기계적으로 청산해 손실을 통제함.",
      },
      "dec-seed-101": {
        title: "자본지출 집행 전 연 11.4% 변동 신용대출 전액 상환",
        assetOrDomain: "부채 관리",
        thesis:
          "확실한 무위험 연 11.4% 절감 수익률이 불확실한 주식 위험 프리미엄을 압도함.",
        falsificationTrigger:
          "연 4.5% 미만 고정금리 대환 대출이 가능해질 경우.",
        preMortemScenario:
          "현금 보유액이 월 필수 지출 5개월분 아래로 내려가는 일시적 유동성 저하.",
      },
    },
  },
};
