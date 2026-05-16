const LANG = {
    current: 'en',
    ar: {
        // Navigation
        '.nav-links a[href="#hero"]': 'الرئيسية',
        '.nav-links a[href="#civilization"]': 'الحضارة',
        '.nav-links a[href="#history"]': 'التاريخ',
        '.nav-links a[href="#kings"]': 'الملوك',
        '.nav-links a[href="#gods"]': 'الآلهة',
        '.nav-links a[href="#temples"]': 'المعابد',
        '.nav-links a[href="#gem"]': 'المتحف',
        // Hero
        '.hero-content h1.reveal-text': 'حضارةٌ أضاءت<span>العالم</span>',
        '.hero-content .reveal-text-sub': 'سبعة آلاف عام من العظمة، من ضفاف النيل الخالد إلى قمم الأهرامات الشامخة',
        '.scroll-indicator span': 'اكتشف المزيد',
        // Civilization section
        '#civilization .subtitle': 'أساس الحضارة البشرية',
        '#civilization .section-title h2': 'الحضارة المصرية القديمة',
        '#civilization .civ-card:nth-child(1) h3': 'الإبداع الهندسي',
        '#civilization .civ-card:nth-child(1) p': 'الهرم الأكبر (خوفو) بُني من أكثر من 2.3 مليون كتلة حجرية، يزن بعضها 80 طناً. ظل أطول مبنى في العالم لأكثر من 3,800 سنة بارتفاع 146 متراً. الدقة الهندسية في بنائه تذهل العلماء حتى اليوم.',
        '#civilization .civ-card:nth-child(2) h3': 'الكتابة والأدب',
        '#civilization .civ-card:nth-child(2) p': 'اخترع المصريون الكتابة الهيروغليفية حوالي 3200 ق.م، وهي من أقدم نظم الكتابة في العالم. طوّروا ورق البردي وأنتجوا أعمالاً أدبية خالدة مثل "قصة سنوحي" و"تعاليم بتاح حتب" التي تُعد من أقدم الحكم المكتوبة.',
        '#civilization .civ-card:nth-child(3) h3': 'الطب والعلوم',
        '#civilization .civ-card:nth-child(3) p': 'كتب المصريون أقدم النصوص الطبية المعروفة (بردية إدوين سميث 1600 ق.م). أجروا عمليات جراحية معقدة واستخدموا أكثر من 700 علاج طبيعي. اخترعوا التقويم الشمسي (365 يوماً) ووضعوا أسس علم الفلك.',
        '#civilization .civ-card:nth-child(4) h3': 'الفن والعمارة',
        '#civilization .civ-card:nth-child(4) p': 'معابد الأقصر والكرنك من أعظم المنشآت المعمارية في التاريخ. استخدم المصريون النسبة الذهبية في فنونهم وعمارتهم. نقوش المعابد والمقابر تروي حياة يومية بتفاصيل مذهلة صمدت آلاف السنين بألوانها الزاهية.',
        '#civilization .civ-card:nth-child(5) h3': 'الزراعة والري',
        '#civilization .civ-card:nth-child(5) p': 'طوّر المصريون نظام ري متقدم لترويض فيضان النيل السنوي. اخترعوا الشادوف والمحراث وأنشأوا شبكة قنوات معقدة حوّلت الصحراء إلى أرض خصبة، مما جعل مصر "سلة خبز العالم القديم".',
        '#civilization .civ-card:nth-child(6) h3': 'الدين والفلسفة',
        '#civilization .civ-card:nth-child(6) p': 'آمن المصريون بالحياة الآخرة وطوّروا فن التحنيط الذي لا يزال لغزاً. ابتكروا "كتاب الموتى" كدليل للآخرة. عبد إخناتون إلهاً واحداً (آتون) في أول تجربة توحيدية مسجّلة في التاريخ حوالي 1350 ق.م.',
        // History timeline
        '#history .timeline-header .subtitle': 'عبر الزمن',
        '#history .timeline-header h2': 'رحلة عبر التاريخ المصري',
        '.timeline-item:nth-child(1) .year': '5500 ق.م',
        '.timeline-item:nth-child(1) h3': 'حضارة ما قبل الأسرات',
        '.timeline-item:nth-child(1) p': 'نشأت مجتمعات زراعية متقدمة على ضفاف النيل في البداري ونقادة. صنعوا الفخار المزخرف والأدوات الحجرية المتطورة ومارسوا طقوس الدفن التي تشير إلى إيمانهم بالحياة الآخرة.',
        '.timeline-item:nth-child(2) .year': '3100 ق.م',
        '.timeline-item:nth-child(2) h3': 'توحيد مصر',
        '.timeline-item:nth-child(2) p': 'وحّد الملك نارمر (مينا) مصر العليا والسفلى وأسس أول دولة مركزية في التاريخ. صلاية نارمر تصور هذا الحدث التاريخي العظيم الذي أسس لحضارة استمرت أكثر من 3000 سنة.',
        '.timeline-item:nth-child(3) .year': '2686 ق.م',
        '.timeline-item:nth-child(3) h3': 'الدولة القديمة - عصر الأهرامات',
        '.timeline-item:nth-child(3) p': 'بدأ "عصر بناة الأهرام" مع هرم زوسر المدرج (أول بناء حجري ضخم). ثم شيّد خوفو وخفرع ومنقرع أهرامات الجيزة العظيمة. نُحت أبو الهول الغامض الذي يبلغ طوله 73 متراً.',
        '.timeline-item:nth-child(4) .year': '2055 ق.م',
        '.timeline-item:nth-child(4) h3': 'الدولة الوسطى - عصر النهضة',
        '.timeline-item:nth-child(4) p': 'عصر الأدب والفنون الكلاسيكية. شهدت مصر ازدهاراً في التجارة مع بلاد بونت والشام. بُنيت قلاع عسكرية في النوبة وتوسعت شبكات الري. يُعتبر العصر الذهبي للأدب المصري القديم.',
        '.timeline-item:nth-child(5) .year': '1550 ق.م',
        '.timeline-item:nth-child(5) h3': 'الدولة الحديثة - الإمبراطورية',
        '.timeline-item:nth-child(5) p': 'أعظم فترات القوة المصرية. طرد أحمس الأول الهكسوس وأسس إمبراطورية امتدت من النوبة إلى الفرات. بُني وادي الملوك ومعابد الأقصر الكرنك وأبو سمبل في هذه الحقبة المجيدة.',
        '.timeline-item:nth-child(6) .year': '1332 ق.م',
        '.timeline-item:nth-child(6) h3': 'توت عنخ آمون',
        '.timeline-item:nth-child(6) p': 'الملك الشاب الذي توفي في سن 19 عاماً. اكتشف هوارد كارتر مقبرته عام 1922 سليمة تقريباً وبها أكثر من 5000 قطعة أثرية. قناع الذهب الأسطوري يزن 11 كيلوغراماً من الذهب الخالص.',
        '.timeline-item:nth-child(7) .year': '1279 ق.م',
        '.timeline-item:nth-child(7) h3': 'رمسيس الثاني الأعظم',
        '.timeline-item:nth-child(7) p': 'حكم 66 عاماً وبنى معبد أبو سمبل المنحوت في الصخر. وقّع أول معاهدة سلام مكتوبة في التاريخ (معاهدة قادش مع الحيثيين). أنجب أكثر من 100 طفل وعاش حتى سن 90 عاماً.',
        '.timeline-item:nth-child(8) .year': '332 ق.م',
        '.timeline-item:nth-child(8) h3': 'العصر البطلمي',
        '.timeline-item:nth-child(8) p': 'دخل الإسكندر الأكبر مصر وأسس مدينة الإسكندرية التي أصبحت منارة العلم في العالم القديم. بُنيت مكتبة الإسكندرية العظيمة ومنارة فاروس (إحدى عجائب الدنيا السبع).',
        '.timeline-item:nth-child(9) .year': '196 ق.م',
        '.timeline-item:nth-child(9) h3': 'حجر رشيد',
        '.timeline-item:nth-child(9) p': 'نُقش بثلاث لغات: الهيروغليفية والديموطيقية واليونانية. اكتُشف عام 1799 وفكّ شامبليون رموزه عام 1822، مما فتح الباب لفهم أسرار الحضارة المصرية بعد قرون من الغموض.',
        '.timeline-item:nth-child(10) .year': '30 ق.م',
        '.timeline-item:nth-child(10) h3': 'كليوباترا السابعة',
        '.timeline-item:nth-child(10) p': 'آخر ملوك البطالمة وآخر فراعنة مصر. عُرفت بذكائها الحاد وإتقانها 9 لغات. تحالفت مع يوليوس قيصر ثم مارك أنطوني. انتهت بعدها مصر الفرعونية وبدأ العصر الروماني.',
        // Kings section
        '#kings .subtitle': 'عظماء على العرش',
        '#kings .section-title h2': 'أعظم ملوك مصر',
        '#kings .king-card:nth-child(1) h3': 'حتشبسوت',
        '#kings .king-card:nth-child(1) .king-title': 'الملكة الفرعون (1478–1458 ق.م)',
        '#kings .king-card:nth-child(1) p': 'أقوى امرأة حكمت مصر القديمة. حكمت 22 عاماً كفرعون كامل الصلاحيات. أرسلت بعثة تجارية شهيرة إلى بلاد بونت جلبت البخور والأبنوس والذهب. بنت معبدها الجنائزي في الدير البحري، تحفة معمارية فريدة من نوعها منحوتة في صخر الجبل.',
        '#kings .king-card:nth-child(2) h3': 'إخناتون',
        '#kings .king-card:nth-child(2) .king-title': 'الملك الثائر (1353–1336 ق.م)',
        '#kings .king-card:nth-child(2) p': 'أحدث ثورة دينية بعبادة إله واحد (آتون — قرص الشمس). هجر طيبة وأسس عاصمة جديدة "أخت آتون" في تل العمارنة. أسلوبه الفني كسر كل القواعد التقليدية. زوجته نفرتيتي من أشهر الملكات في التاريخ.',
        '#kings .king-card:nth-child(3) h3': 'تحتمس الثالث',
        '#kings .king-card:nth-child(3) .king-title': 'نابليون مصر القديمة (1479–1425 ق.م)',
        '#kings .king-card:nth-child(3) p': 'أعظم قائد عسكري فرعوني. خاض 17 حملة عسكرية ناجحة ووسّع الإمبراطورية لأقصى حدودها من النوبة جنوباً إلى نهر الفرات شمالاً. انتصر في معركة مجدو الشهيرة وغنم كنوزاً هائلة عاد بها لمصر.',
        '#kings .king-card:nth-child(4) h3': 'رمسيس الثاني',
        '#kings .king-card:nth-child(4) .king-title': 'البنّاء العظيم (1279–1213 ق.م)',
        '#kings .king-card:nth-child(4) p': 'أكثر الفراعنة بناءً وأطولهم حكماً (66 عاماً). بنى معبد أبو سمبل العملاق ومعبد الرمسيوم. وقّع أول معاهدة سلام مكتوبة في التاريخ مع الحيثيين. أنجب أكثر من 100 طفل وعاش حتى 90 عاماً.',
        // Achievements section
        '#achievements .subtitle': 'إنجازات خالدة',
        '#achievements .section-title h2': 'ماذا قدّمت مصر للعالم؟',
        '#achievements .achievement-row:nth-child(1) h3': 'الهندسة والرياضيات',
        '#achievements .achievement-row:nth-child(1) p': 'اخترع المصريون نظام الأعداد العشرية وحسبوا قيمة π (باي) بدقة مذهلة. بردية ريند الرياضية (1650 ق.م) تحتوي على 84 مسألة رياضية مع حلولها. طوّروا الهندسة لمسح الأراضي بعد فيضان النيل السنوي.',
        '#achievements .achievement-row:nth-child(2) h3': 'التحنيط وعلم التشريح',
        '#achievements .achievement-row:nth-child(2) p': 'أتقن المصريون فن التحنيط على مدى 3000 سنة. استخدموا النطرون والراتنجات والكتان لحفظ الأجسام. مومياء رمسيس الثاني عمرها أكثر من 3200 سنة وما زالت محفوظة بشكل مذهل.',
        '#achievements .achievement-row:nth-child(3) h3': 'الكتابة والورق',
        '#achievements .achievement-row:nth-child(3) p': 'اخترعوا ورق البردي من نبات البردي النيلي، مما أحدث ثورة في تسجيل المعرفة. طوّروا 3 أنواع من الكتابة: الهيروغليفية (للمعابد) والهيراطيقية (للكهنة) والديموطيقية (للعامة).',
        '#achievements .achievement-row:nth-child(4) h3': 'التقويم وعلم الفلك',
        '#achievements .achievement-row:nth-child(4) p': 'اخترعوا أول تقويم شمسي مكون من 365 يوماً و12 شهراً. رصدوا نجم الشعرى اليمانية للتنبؤ بفيضان النيل. قسّموا اليوم إلى 24 ساعة واخترعوا الساعة المائية والشمسية.',
        // Gods section
        '#gods .subtitle': 'عالم الآلهة',
        '#gods .section-title h2': 'الآلهة المصرية القديمة',
        '#gods .god-card:nth-child(1) h3': 'رع',
        '#gods .god-card:nth-child(1) .god-role': 'إله الشمس',
        '#gods .god-card:nth-child(1) p': 'ملك الآلهة وخالق الحياة. كان يُعتقد أنه يبحر عبر السماء نهاراً في قارب ذهبي ويعبر العالم السفلي ليلاً ليولد من جديد كل صباح.',
        '#gods .god-card:nth-child(2) h3': 'حورس',
        '#gods .god-card:nth-child(2) .god-role': 'إله السماء والملكية',
        '#gods .god-card:nth-child(2) p': 'ابن إيزيس وأوزيريس، حامي الفراعنة. عين حورس (عجت) رمز الحماية والقوة والصحة، من أشهر الرموز المصرية.',
        '#gods .god-card:nth-child(3) h3': 'إيزيس',
        '#gods .god-card:nth-child(3) .god-role': 'إلهة السحر والأمومة',
        '#gods .god-card:nth-child(3) p': 'أعظم الإلهات المصريات، رمز الزوجة المخلصة والأم الحنون. جمعت أجزاء جسد أوزيريس وأعادته للحياة بقوة سحرها.',
        '#gods .god-card:nth-child(4) h3': 'أوزيريس',
        '#gods .god-card:nth-child(4) .god-role': 'إله العالم الآخر',
        '#gods .god-card:nth-child(4) p': 'حاكم عالم الموتى وقاضي الأرواح. في محكمته يُوزن قلب الميت مقابل ريشة الحقيقة (ماعت) لتحديد مصيره الأبدي.',
        '#gods .god-card:nth-child(5) h3': 'تحوت',
        '#gods .god-card:nth-child(5) .god-role': 'إله الحكمة والكتابة',
        '#gods .god-card:nth-child(5) p': 'مخترع الكتابة الهيروغليفية وراعي العلماء والكتبة. برأس أبو منجل، كان يسجل نتيجة وزن القلب في محكمة أوزيريس.',
        '#gods .god-card:nth-child(6) h3': 'أنوبيس',
        '#gods .god-card:nth-child(6) .god-role': 'إله التحنيط',
        '#gods .god-card:nth-child(6) p': 'حارس المقابر ومرشد الموتى إلى العالم الآخر. برأس ابن آوى الأسود، أشرف على عملية التحنيط المقدسة وحماية الجثث.',
        // Temples section
        '#temples .subtitle': 'روائع العمارة',
        '#temples .section-title h2': 'أعظم المعابد والآثار',
        '#temples .achievement-row:nth-child(1) h3': 'معبد الكرنك — الأقصر',
        '#temples .achievement-row:nth-child(1) p': 'أكبر مجمع معابد في العالم، بُني على مدى 2000 عام. يحتوي على قاعة الأعمدة الكبرى بـ 134 عموداً عملاقاً يبلغ ارتفاعها 23 متراً. كان مركز عبادة الإله آمون وقلب الحياة الدينية في طيبة القديمة.',
        '#temples .achievement-row:nth-child(2) h3': 'معبد أبو سمبل — أسوان',
        '#temples .achievement-row:nth-child(2) p': 'بناه رمسيس الثاني منحوتاً في الصخر الصلب. أربعة تماثيل ضخمة بارتفاع 20 متراً تحرس المدخل. في عام 1968 نُقل المعبد بالكامل 65 متراً لإنقاذه من فيضان بحيرة ناصر، في أعظم عملية إنقاذ أثري في التاريخ.',
        '#temples .achievement-row:nth-child(3) h3': 'وادي الملوك — الأقصر',
        '#temples .achievement-row:nth-child(3) p': 'مقبرة ملكية سرية تضم 63 مقبرة محفورة في الصخر. هنا دُفن توت عنخ آمون ورمسيس الكبير وسيتي الأول. جدران المقابر مزينة بمشاهد من كتاب الموتى ورحلة الملك في العالم الآخر بألوان لا تزال نابضة بالحياة.',
        '#temples .achievement-row:nth-child(4) h3': 'أبو الهول — الجيزة',
        '#temples .achievement-row:nth-child(4) p': 'أقدم وأكبر تمثال منحوت من صخرة واحدة في العالم. بطول 73 متراً وارتفاع 20 متراً، جسم أسد ورأس إنسان. يحرس أهرامات الجيزة منذ أكثر من 4500 عام ولا يزال يحيّر العلماء بأسراره.',
        '#temples .achievement-row:nth-child(5) h3': 'معبد فيلة — أسوان',
        '#temples .achievement-row:nth-child(5) p': '"جوهرة النيل" المكرّس للإلهة إيزيس. نُقل من جزيرة فيلة إلى جزيرة أجيليكا لإنقاذه من مياه السد العالي. يتميز بأعمدته الرشيقة ونقوشه الدقيقة التي تروي أسطورة إيزيس وأوزيريس.',
        '#temples .achievement-row:nth-child(6) h3': 'معبد حتشبسوت — الدير البحري',
        '#temples .achievement-row:nth-child(6) p': 'تحفة معمارية فريدة بُنيت على ثلاث مصاطب متدرجة في سفح جبل القرنة. صمّمه المهندس سننموت لتخليد ذكرى الملكة حتشبسوت. يصوّر جداره بعثتها التجارية الشهيرة إلى بلاد بونت.',
        // Nile section
        '#nile .subtitle': 'شريان الحياة',
        '#nile .section-title h2': 'نهر النيل — هبة مصر',
        '#nile .nile-text p:nth-child(1)': 'قال هيرودوت قبل 2500 عام: "مصر هبة النيل"، وصدق. فبدون النيل لم تكن لتقوم حضارة مصر العظيمة. فيضانه السنوي كان يُخصّب الأرض بطمي غني يحوّل الصحراء إلى جنان خضراء. كان المصريون يحتفلون بفيضان النيل في عيد "وفاء النيل" ويعتبرونه نعمة من الإله حابي.',
        '#nile .nile-text p:nth-child(2)': 'على ضفافه نشأت أولى المدن، وعلى مياهه نُقلت أحجار الأهرامات العملاقة التي يصل وزن بعضها إلى 80 طناً. كان النيل طريق التجارة والسفر، ومصدر الغذاء والحياة. حتى تقويمهم قسّموه إلى ثلاثة فصول: الفيضان (آخت)، البذر (برت)، والحصاد (شمو). اخترعوا "مقياس النيل" (النيلومتر) لقياس منسوب المياه والتنبؤ بالمحاصيل وتحديد الضرائب.',
        '#nile .nile-text p:nth-child(3)': 'اليوم، يظل النيل شريان حياة 100 مليون مصري. يمتد 6,650 كم ليصب في البحر المتوسط عبر دلتا خصبة. بناء السد العالي عام 1970 حمى مصر من الفيضانات ووفّر الكهرباء لملايين المنازل، لكنه أيضاً غيّر النظام البيئي للنهر إلى الأبد.',
        '#nile .nile-fact-card:nth-child(1) span:last-child': 'كم طول النيل',
        '#nile .nile-fact-card:nth-child(2) span:last-child': 'دولة يمر بها',
        '#nile .nile-fact-card:nth-child(3) span:last-child': 'فصول زراعية',
        '#nile .nile-fact-card:nth-child(4) span:last-child': 'من سكان مصر على ضفافه',
        '#nile .nile-fact-card:nth-child(5) span:last-child': 'مليون مصري يعتمدون عليه',
        '#nile .nile-fact-card:nth-child(6) span:last-child': 'عام بناء السد العالي',
        // Daily Life section
        '#dailylife .subtitle': 'خلف الأهرامات',
        '#dailylife .section-title h2': 'الحياة اليومية في مصر القديمة',
        '#dailylife .civ-card:nth-child(1) h3': 'المنازل والعائلة',
        '#dailylife .civ-card:nth-child(1) p': 'عاش المصريون في بيوت من الطوب اللبن بأسطح مسطحة للنوم صيفاً. العائلة كانت نواة المجتمع. تمتعت المرأة المصرية بحقوق استثنائية لم تحظَ بها نساء أوروبا إلا بعد آلاف السنين: حق التملك، إدارة الأعمال، رفع الدعاوى أمام القضاء، وحتى طلب الطلاق. كان الأطفال يلعبون بدمى من الخشب والطين.',
        '#dailylife .civ-card:nth-child(2) h3': 'الطعام والشراب',
        '#dailylife .civ-card:nth-child(2) p': 'الخبز والجعة (البيرة) كانا الغذاء الأساسي لكل المصريين من الفلاح إلى الفرعون. زرعوا القمح والشعير والكتان والبصل والثوم. أكلوا السمك من النيل والطيور البرية. اكتشفوا التخمير وصنعوا أكثر من 17 نوعاً من الجعة. الأثرياء أكلوا لحم البقر وشربوا النبيذ الأحمر.',
        '#dailylife .civ-card:nth-child(3) h3': 'الأزياء والتجميل',
        '#dailylife .civ-card:nth-child(3) p': 'ارتدوا الكتان الأبيض الناعم المصنوع من ألياف نبات الكتان. استخدم الرجال والنساء الكحل الأسود (مسحوق الغالينا) لحماية العيون من الشمس والحشرات وللتجميل. اخترعوا الباروكات من شعر بشري حقيقي، والعطور من الزيوت العطرية، وأول معجون أسنان في التاريخ من قشر البيض والنعناع!',
        '#dailylife .civ-card:nth-child(4) h3': 'الموسيقى والترفيه',
        '#dailylife .civ-card:nth-child(4) p': 'أحب المصريون الموسيقى والرقص في الأعياد والاحتفالات. عزفوا على القيثارة والناي والطبول والصاجات. لعبوا لعبة "سنت" — أقدم لعبة لوحية معروفة في التاريخ (عمرها 5000 سنة). مارسوا المصارعة والسباحة في النيل وصيد الطيور بالعصي المعقوفة (البوميرانج).',
        '#dailylife .civ-card:nth-child(5) h3': 'التعليم والكتّاب',
        '#dailylife .civ-card:nth-child(5) p': 'كان الكاتب (السش) من أرفع المهن في المجتمع — معفى من الضرائب والسخرة. تعلّم الصبية من سن 5 سنوات القراءة والكتابة في "بيت الحياة" (بر عنخ). نسخوا النصوص مئات المرات على ألواح حجرية قبل السماح لهم باستخدام البردي الثمين. الأثرياء والفقراء سواء — من يتعلم يرتقي.',
        '#dailylife .civ-card:nth-child(6) h3': 'الحرف والصناعات',
        '#dailylife .civ-card:nth-child(6) p': 'برع المصريون في صناعة الذهب والفضة والفخار والزجاج الملون والنسيج الفاخر. صنعوا مجوهرات بدقة مذهلة باستخدام أحجار كريمة من سيناء والنوبة. الأبحاث الحديثة أثبتت أن بناة الأهرامات كانوا عمالاً مهرة (وليسوا عبيداً) حصلوا على حصص يومية من الطعام والجعة والرعاية الطبية.',
        // GEM section
        '#gem .gem-content .subtitle': 'أيقونة القرن الحادي والعشرين',
        '#gem .gem-content h2': 'المتحف المصري الكبير',
        '#gem .gem-content > p:nth-of-type(1)': 'أكبر متحف أثري في العالم مخصص لحضارة واحدة. يقع على هضبة الأهرامات على مساحة 480,000 متر مربع. يضم أكثر من 100,000 قطعة أثرية، منها مجموعة توت عنخ آمون الكاملة لأول مرة.',
        '#gem .gem-content > p:nth-of-type(2)': 'تبلغ تكلفته أكثر من مليار دولار، وصُمم ليكون تحفة معمارية تربط الماضي الفرعوني بالمستقبل، مع واجهة مثلثة مستوحاة من شكل الأهرامات.',
        '.btn-primary': 'استكشف المتحف',
        // Heritage section
        '#heritage .subtitle': 'كنوز مصر',
        '#heritage .section-title h2': 'تراثنا الثقافي',
        '.item-info h3': 'الأقنعة الذهبية',
        '.item-info span': 'رمز الثراء والقداسة في الحياة الآخرة',
        '.gallery-content > p': 'التراث المصري ليس مجرد آثار حجرية، بل هو روح خالدة تسري في كل ركن من أركان مصر — من شوارع القاهرة المعز العتيقة إلى ضفاف النيل الأزلي.',
        '.stat:nth-child(1) .label': 'سنة حضارة',
        '.stat:nth-child(2) .label': 'هرم مُكتشف',
        '.stat:nth-child(3) .label': 'موقع تراث عالمي',
        // Footer
        '.footer p': 'جميع الحقوق محفوظة &copy; 2026 — صُنع بكل حب لمصر 🇪🇬'
    }
};

// تخزين المحتوى
const enContent = {};

function storeEnglishContent() {
    for (const selector in LANG.ar) {
        const el = document.querySelector(selector);
        if (el) {
            enContent[selector] = el.innerHTML;
        }
    }
}

// التبديل بين اللغتين
function switchLang(lang) {
    const html = document.documentElement;
    
    if (lang === 'ar') {
        html.setAttribute('lang', 'ar');
        html.setAttribute('dir', 'rtl');
        document.body.style.fontFamily = "'Cairo', sans-serif";
        
        
        for (const selector in LANG.ar) {
            const el = document.querySelector(selector);
            if (el) {
                el.innerHTML = LANG.ar[selector];
            }
        }
        document.querySelector('.lang-switch').textContent = 'EN';
        LANG.current = 'ar';
    } else {
        html.setAttribute('lang', 'en');
        html.setAttribute('dir', 'ltr');
        document.body.style.fontFamily = "'Outfit', sans-serif";
        
        
        for (const selector in enContent) {
            const el = document.querySelector(selector);
            if (el && enContent[selector]) {
                el.innerHTML = enContent[selector];
            }
        }
        document.querySelector('.lang-switch').textContent = 'AR';
        LANG.current = 'en';
    }
    
    // ضبط التايم لاين
    setTimeout(() => {
        if (window.rebuildTimeline) window.rebuildTimeline();
        if (window.initGlobalAnimations) window.initGlobalAnimations();
        if (window.ScrollTrigger) ScrollTrigger.refresh();
    }, 100);
}

document.addEventListener('DOMContentLoaded', () => {
    storeEnglishContent();
    
    const langSwitch = document.querySelector('.lang-switch');
    if (langSwitch) {
        langSwitch.addEventListener('click', () => {
            const newLang = LANG.current === 'en' ? 'ar' : 'en';
            switchLang(newLang);
        });
    }
});