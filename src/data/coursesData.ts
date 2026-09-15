import { CourseData, DiagnosticCase, SoftwareTool, Testimonial } from '../types';

export interface BrandModelInfo {
  brandName: string;
  brandArabic: string;
  category: 'android' | 'hyperos' | 'ios';
  logoType: string;
  badgeColor: string;
  popularModels: string[];
  supportedSystems: string[];
  keyTools: string[];
  cpuTypes: string[];
  specialFeatures: string;
}

export const SUPPORTED_BRANDS_CATALOG: BrandModelInfo[] = [
  {
    brandName: 'Samsung',
    brandArabic: 'سامسونج جلاكسي',
    category: 'android',
    logoType: 'samsung',
    badgeColor: '#1428a0',
    popularModels: [
      'Galaxy S24 / S24+ / S24 Ultra',
      'Galaxy S23 / S22 / S21 / S20 Series',
      'Galaxy Z Fold 6 / Fold 5 / Z Flip 6',
      'Galaxy A55 / A54 / A35 / A34 / A25 / A15',
      'Galaxy M & F Series',
      'Galaxy Note 20 Ultra / Note 10+'
    ],
    supportedSystems: ['One UI 6.1 (Android 14)', 'One UI 5/4/3', 'Legacy TouchWiz'],
    keyTools: ['Odin v3.14', 'SamFw FRP Tool', 'Smart Switch', 'Samsung USB Driver'],
    cpuTypes: ['Snapdragon 8 Gen 3/2', 'Exynos 2400/1480/1380', 'MediaTek Dimensity'],
    specialFeatures: 'تفليش 4 ملفات (BL, AP, CP, CSC) + إزالة قفل FRP وكود الحماية *#0*#'
  },
  {
    brandName: 'Xiaomi / Redmi / Poco',
    brandArabic: 'شاومي وريدمي وبوكو',
    category: 'hyperos',
    logoType: 'xiaomi',
    badgeColor: '#ff6900',
    popularModels: [
      'Xiaomi 14 / 14 Ultra / 13 Pro',
      'Redmi Note 13 Pro+ / Note 13 / Note 12 Series',
      'Redmi 13C / 12 / 10 / 9 Series',
      'Poco X6 Pro / Poco F6 / Poco F5 / X5',
      'Poco M6 Pro / C65'
    ],
    supportedSystems: ['HyperOS 1.0 (Android 14)', 'MIUI 14 / 13 / 12.5'],
    keyTools: ['Mi Flash Tool', 'SP Flash Tool', 'Qualcomm QFIL (EDL Mode)', 'Mi USB Drivers'],
    cpuTypes: ['Snapdragon 8 Gen 3/2/7+ Gen 2', 'MediaTek Dimensity 8300/7200', 'Helio G99/G85'],
    specialFeatures: 'أوضاع Fastboot و EDL Test Point و BROM Mode + فك البوت لودر وتجاوز Mi Account'
  },
  {
    brandName: 'Apple iPhone & iPad',
    brandArabic: 'آبل آيفون وآيباد',
    category: 'ios',
    logoType: 'apple',
    badgeColor: '#000000',
    popularModels: [
      'iPhone 16 / 16 Plus / 16 Pro / 16 Pro Max',
      'iPhone 15 / 15 Plus / 15 Pro / 15 Pro Max',
      'iPhone 14 / 13 / 12 / 11 Series',
      'iPhone X / XS Max / XR / 8 / 7 / 6s / SE',
      'iPad Pro (M4/M2) / iPad Air (M2) / iPad Mini'
    ],
    supportedSystems: ['iOS 18', 'iOS 17', 'iOS 16', 'iOS 15 ومادونها', 'iPadOS 18/17'],
    keyTools: ['3uTools', 'Apple iTunes / Finder', 'iMazing', 'ReiBoot', 'Apple Mobile Device Driver'],
    cpuTypes: ['Apple A18 Pro / A17 Pro / A16 / A15 / A14', 'Apple Silicon M4 / M2 / M1'],
    specialFeatures: 'أوضاع DFU Mode و Recovery Mode + فحص Panic Logs والتعامل القانوني مع Activation Lock'
  },
  {
    brandName: 'Huawei & Honor',
    brandArabic: 'هواوي وأونور',
    category: 'android',
    logoType: 'huawei',
    badgeColor: '#cf0a2c',
    popularModels: [
      'Huawei Mate 60 Pro / Mate 50 / Mate 40 Pro',
      'Huawei P60 Pro / P50 / P40 Series',
      'Huawei Nova 12 / 11 / 10 / 9 / Y90',
      'Honor Magic 6 Pro / Magic 5 Pro / 90 / 70',
      'Honor X9b / X8b / X7b Series'
    ],
    supportedSystems: ['HarmonyOS 4.0 / 3.0', 'EMUI 13 / 12', 'MagicOS 8.0 / 7.0'],
    keyTools: ['Huawei HiSuite', 'Huawei Multi-Tool', 'SP Flash Tool', 'Qualcomm QFIL'],
    cpuTypes: ['Kirin 9000s / 9000 / 990 / 710', 'Snapdragon 8+ Gen 1 (4G)', 'MediaTek Dimensity'],
    specialFeatures: 'تجاوز FRP عبر HiSuite و TalkBack ونقاط التيست بوينت BROM / USB COM 1.0'
  },
  {
    brandName: 'Oppo / Realme / OnePlus',
    brandArabic: 'أوبو وريلمي وون بلس',
    category: 'android',
    logoType: 'oppo',
    badgeColor: '#008450',
    popularModels: [
      'Oppo Find X7 Ultra / Find N3 Flip / Reno 11 / 10 Pro',
      'Oppo A79 / A58 / A38 / A18',
      'Realme GT 5 Pro / GT Neo / 12 Pro+ / 11 Pro',
      'Realme C67 / C55 / C53',
      'OnePlus 12 / 11 / Open / Nord 3 / CE 3'
    ],
    supportedSystems: ['ColorOS 14 / Realme UI 5.0 / OxygenOS 14 (Android 14)'],
    keyTools: ['Oppo Realme Flash Tool', 'Oppo MTK Download Tool', 'QFIL', 'Oppo USB Drivers'],
    cpuTypes: ['MediaTek Dimensity 9300/7050', 'Snapdragon 8 Gen 3/7 Gen 3', 'Helio G88/G85'],
    specialFeatures: 'تفليش أجهزة MTK بملف Scatter وتفليش كوالكوم بملف OFP و Rawprogram عبر EDL'
  },
  {
    brandName: 'Vivo & iQOO',
    brandArabic: 'فيفو وآي كيو',
    category: 'android',
    logoType: 'vivo',
    badgeColor: '#415fff',
    popularModels: [
      'Vivo X100 Pro / X90 Pro / V30 / V29 / V27',
      'Vivo Y27 / Y17s / Y02t',
      'iQOO 12 / 11 / Neo 9 / Z9'
    ],
    supportedSystems: ['Funtouch OS 14 / OriginOS 4 (Android 14)'],
    keyTools: ['Vivo Flash Tool', 'SP Flash Tool', 'QFIL', 'Vivo Driver Assistant'],
    cpuTypes: ['MediaTek Dimensity 9300', 'Snapdragon 8 Gen 3', 'Helio G99'],
    specialFeatures: 'إزالة حساب Vivo Account وفك FRP والتعامل مع وضع Fastboot و EDL'
  },
  {
    brandName: 'Infinix & Tecno & Itel',
    brandArabic: 'إنفينيكس وتكنو وإيتيل',
    category: 'android',
    logoType: 'infinix',
    badgeColor: '#2dc84d',
    popularModels: [
      'Infinix Zero 30 / GT 20 Pro / Note 40 Pro / Hot 40',
      'Tecno Camon 30 Premier / Spark 20 / Pova 6 Pro / Phantom V Fold',
      'Itel S23+ / P55 / A70'
    ],
    supportedSystems: ['XOS 14 / HiOS 14 / itel OS (Android 14/13)'],
    keyTools: ['SP Flash Tool (MTK)', 'SPD Upgrade Tool (Unisoc)', 'Transsion Flash Tool'],
    cpuTypes: ['MediaTek Helio G99 / Dimensity 8200', 'Unisoc T606 / T616 / SC9863A'],
    specialFeatures: 'فلاش أجهزة معالجات Unisoc و MediaTek ومعالجة أخطاء DA و Auth Bypassing'
  },
  {
    brandName: 'Motorola & Lenovo',
    brandArabic: 'موتورولا ولينوفو',
    category: 'android',
    logoType: 'motorola',
    badgeColor: '#001489',
    popularModels: [
      'Moto Edge 50 Ultra / Edge 40 / Razr 50 Ultra',
      'Moto G84 / G54 / G24 / E13',
      'Lenovo Legion Phone Duel / Tab P12'
    ],
    supportedSystems: ['Hello UI / My UX (Near Stock Android 14)'],
    keyTools: ['Rescue and Smart Assistant (RSA)', 'Motorola Fastboot Tool', 'Lenovo Moto Smart Assistant'],
    cpuTypes: ['Snapdragon 8s Gen 3/7 Gen 3', 'MediaTek Dimensity 7030'],
    specialFeatures: 'استرجاع السوفت وير الرسمي بضغطة زر وتفليش ملفات XML عبر Fastboot'
  },
  {
    brandName: 'Sony & Asus & Nokia & LG & Others',
    brandArabic: 'سوني، أسوس ROG، نوكيا، إل جي',
    category: 'android',
    logoType: 'others',
    badgeColor: '#6c757d',
    popularModels: [
      'Sony Xperia 1 VI / 5 V / 10 VI',
      'Asus ROG Phone 8 Pro / Zenfone 11 Ultra',
      'Nokia G42 5G / XR21 / C32',
      'LG Velvet / V60 ThinQ / Wing',
      'HTC U23 Pro / Desire Series'
    ],
    supportedSystems: ['Android 14 / 13 / Legacy OS'],
    keyTools: ['Sony New Flasher / Xperia Companion', 'Asus Flash Tool', 'Nokia Care Suite', 'LG UP'],
    cpuTypes: ['Qualcomm Snapdragon', 'MediaTek', 'Unisoc'],
    specialFeatures: 'طرق الدخول لأوضاع Download Mode و Bootloader و EDL لكل براند بشكل متخصص'
  }
];

export const COURSES: CourseData[] = [
  {
    id: 'fundamentals',
    platform: 'all',
    title: 'دورة أساسيات صيانة السوفت وير للموبايل',
    subtitle: '(Android - HyperOS - iOS) | انطلاقتك الشاملة من الصفر حتى حل 80% من مشاكل السوق',
    tagline: 'تأسيس عملي شامل وتطبيق مباشر على أجهزة حقيقية لفهم المعالجات وتشخيص الأعطال والتعامل مع أندرويد وشاومي وآيفون.',
    levelBadge: 'تأسيسي متكامل (من الصفر للاحتراف الميداني)',
    originalPrice: 850,
    price: 600,
    installmentPrice: 900,
    installmentPlan: {
      enabled: true,
      cashPrice: 600,
      totalInstallmentPrice: 900,
      monthsCount: 3,
      monthlyPayment: 300,
      downPayment: 300,
      description: 'دفعات ميسرة: 300 ₪ شهرياً على 3 دفعات (إجمالي 900 ₪) أو 600 ₪ كاش',
    },
    currency: '₪',
    durationHours: 12,
    lecturesCount: 6,
    weeksCount: 3,
    lessonsTotal: 24,
    trainingMethod: 'نظري مركز + تطبيق عملي مباشر على أجهزة حقيقية',
    popular: false,
    savingsLabel: 'كاش 600 ₪ (أو 900 ₪ تقسيط ميسر)',
    featuredTools: [
      '3uTools',
      'CPU-Z',
      'Android USB Drivers',
      'Xiaomi Mi Drivers',
      'Apple Drivers & iTunes',
      'Google Drive Cloud',
      'Mi Cloud Storage',
      'iCloud & Apple Finder'
    ],
    targetAudience: 'المبتدئون الراغبون بدخول مجال صيانة الهواتف، فنيو الهاردوير الراغبون بإضافة مهارات السوفت وير، وكل من يريد فتح مشروع صيانة منزلي أو العمل بمحلات الصيانة.',
    prerequisites: 'لا يشترط أي خبرة سابقة في الصيانة. يلزم فقط جهاز كمبيوتر (Windows أو Mac)، ويفضل وجود هاتف ذكي للتدريب والتطبيق العملي.',
    detailedDescription: 'دورة تأسيسية متكاملة مصممة لنقل المتدرب من نقطة الصفر تماماً وحتى حل 80% من مشاكل وأعطال السوفت وير الشائعة في سوق العمل. تغطي الدورة الأنظمة الثلاثة الأساسية (Android، HyperOS، و iOS)، وتدرب الطالب على فهم الفروقات في المعماريات والمعالجات، وتجهيز بيئة العمل بالتعريفات الأصلية والكابلات المناسبة، وتشخيص المشاكل اليومية من تعليق وتوقف على الشعار وبطء وفيروسات وإعلانات مزعجة، والاحتراف الكامل لأوضاع Safe Mode و DFU Mode و Recovery Mode واستراتيجيات النسخ الاحتياطي السحابي والمحلي الآمن.',
    highlightFeatures: [
      'التفرقة الحاسمة بين أعطال السوفت وير والهاردوير بسهولة تامة وبأقل وقت',
      'فهم كامل لبنية وأنظمة التشغيل الثلاثة: Android و HyperOS و iOS والفروقات الأساسية في الأمان والأداء',
      'تجهيز بيئة العمل والكمبيوتر: حزم التعريفات الشاملة (Drivers)، الكابلات الأصلية، وبرامج 3uTools و CPU-Z',
      'تشخيص المشاكل اليومية بدقة: البطء، التعليق، سخونة الجهاز، استنزاف الشحن، إغلاق التطبيقات المفاجئ، والإعلانات المزعجة',
      'احتراف الوضع الآمن (Safe Mode) في Android و HyperOS لتشخيص الأعطال وكشف التطبيقات المسببة للمشكلة',
      'احتراف أوضاع DFU Mode و Recovery Mode في iOS ومعرفة متى ولماذا يستخدم كل وضع لحل مشاكل الآيفون',
      'استراتيجيات النسخ الاحتياطي الكامل (Backup): Google Drive لأندرويد، Mi Cloud و Google لـ HyperOS، و iCloud و iTunes لـ iOS',
      'تنظيف الذاكرة ومساحة التخزين وحذف الملفات المؤقتة (Cache) والبيانات الثقيلة بطرق آمنة ومضمونة',
      'إعادة ضبط المصنع الآمن (Factory Reset) لجميع الأنظمة مع الحفاظ الكامل على البيانات عبر النسخ المسبق',
      'تطبيق مشروع عملي شامل: إصلاح جهاز Android بطيء وبه إعلانات + صيانة وتخزين وباك أب لجهاز iOS',
      'حل 80% من مشاكل السوفت وير اليومية التي تواجه المستخدمين والمحلات في السوق',
      'معرفة أنواع ومعماريات المعالجات في الهواتف وتأسيس كل مهارة في السوفت وير بشكل علمي دقيق'
    ],
    outcomes: [
      'العمل كفني سوفت وير مبتدئ في محلات وورش الصيانة التجارية',
      'فتح مشروع خاص لصيانة وبرمجة الهواتف من المنزل أو عن بُعد',
      'الانتقال بثقة وقوة للمستوى المتقدم في برمجة الهواتف والبوكسات',
      'التعامل مع مختلف الأجهزة ومعرفة نوع معالج الجهاز بدقة',
      'تأسيس متين وشامل لكل جزئية في عالم سوفت وير الموبايل'
    ],
    certificateDetails: {
      title: 'شهادة إتمام دورة أساسيات صيانة السوفت وير للموبايل (Android - HyperOS - iOS)',
      items: [
        'تحمل اسم الطالب رباعياً بدقة واعتماد رسمي.',
        'تحمل رقم تسلسلي خاص ومشفّر (yaz-XXX) للتوثيق والتحقق السريع عبر QR Code.',
        'تحمل توقيع المدرب يزن السلاق وختم المركز التدريبي المعتمد.',
        'تؤكد إتمام الطالب 12 ساعة تدريبية معتمدة موزعة على 6 محاضرات مكثفة.',
        'تذكر بوضوح كافة الأنظمة التي تم التدريب والتطبيق عليها (Android، HyperOS، iOS).',
        'تمنح الطالب نسخة ورقية أصلية فاخرة + نسخة رقمية PDF عالية الجودة صالحة للطباعة.',
        'صالحة للاستخدام المباشر في التقديم على وظائف فني صيانة مبتدئ في محلات ومراكز الصيانة.'
      ]
    },
    modules: [
      {
        id: 'fund-mod-1',
        title: 'المحاضرة 1: التفرقة بين الهارد والسوفت ومعمارية أنظمة (Android - HyperOS - iOS)',
        duration: 'ساعتان تدريبيتان',
        lessonsCount: 4,
        description: 'التأسيس النظري والعملي لفهم كيفية عمل أنظمة التشغيل والتمييز الدقيق بين العطل الميكانيكي/الصلب وعطل النظام.',
        platformCategory: 'all',
        topics: [
          'الفرق الجوهري الحاسم بين عطل السوفت وير وعطل الهاردوير وعلامات كل منهما',
          'بنية نظام أندرويد (Android) المفتوح، وتوزيع الأذونات وحماية النظام',
          'نظام شاومي الجديد HyperOS: مميزاته، معالجته للتطبيقات، والفرق بينه وبين واجهة MIUI القديمة',
          'نظام آبل (iOS): البيئة المغلقة، حماية البيانات، وإدارة الذاكرة والعتاد',
          'الفروقات الأساسية بين الأنظمة الثلاثة من حيث الأمان، الأداء، والتعامل مع التطبيقات'
        ]
      },
      {
        id: 'fund-mod-2',
        title: 'المحاضرة 2: تجهيز كمبيوتر الصيانة، التعريفات، والتعامل مع 3uTools و CPU-Z',
        duration: 'ساعتان تدريبيتان',
        lessonsCount: 4,
        description: 'إعداد ورشة العمل الرقمية على الكمبيوتر، تثبيت جميع تعريفات USB دون تعارض، وقراءة مواصفات الهواتف والمعالجات.',
        platformCategory: 'all',
        topics: [
          'تجهيز بيئة عمل الكمبيوتر (Windows / Mac) وضبط إعدادات منافذ USB',
          'تثبيت حزم تعريفات USB Drivers لجميع الهواتف وحل مشكلة جهاز غير معروف',
          'اختيار كابلات التوصيل الأصلية المناسبة لنقل البيانات والشحن السريع',
          'شرح شامل لبرنامج CPU-Z لمعرفة نوع المعالج وسرعته وتردده وحالة البطارية',
          'شرح شامل لأداة 3uTools لقراءة تقرير حالة الآيفون والبطارية والقطع الأصلية'
        ]
      },
      {
        id: 'fund-mod-3',
        title: 'المحاضرة 3: تشخيص المشاكل اليومية واحتراف الوضع الآمن (Safe Mode)',
        duration: 'ساعتان تدريبيتان',
        lessonsCount: 4,
        description: 'بروتوكول تشخيص المشاكل الشائعة وحل بطء الجهاز وسخونة البطارية والتخلص من الإعلانات الإجبارية.',
        platformCategory: 'android',
        topics: [
          'تشخيص أسباب بطء وتعليق الهاتف ومعالجة استنزاف البطارية والسخونة المفاجئة',
          'أسباب توقف التطبيقات الإجباري (App Crash) وطرق علاجها الفورية',
          'كيفية التخلص من الإعلانات المنبثقة والفيروسات الخفية في هواتف أندرويد وشاومي',
          'طرق الدخول والخروج من الوضع الآمن (Safe Mode) على أجهزة Android و HyperOS',
          'استخدام Safe Mode لعزل التطبيقات الضارة وحذف البرمجيات الخبيثة بدقة'
        ]
      },
      {
        id: 'fund-mod-4',
        title: 'المحاضرة 4: أوضاع أجهزة آبل (DFU Mode و Recovery Mode) في نظام iOS',
        duration: 'ساعتان تدريبيتان',
        lessonsCount: 4,
        description: 'إتقان الدخول لأوضاع صيانة الآيفون والآيباد والتفرقة بين وضع الاسترداد ووضع ترقية البرنامج الثابت DFU.',
        platformCategory: 'ios',
        topics: [
          'ما هو وضع الريكفري (Recovery Mode) في iOS ومتى نلجأ إليه؟',
          'ما هو وضع DFU Mode (Device Firmware Update) ولماذا يعتبر أعمق وضع في الآيفون؟',
          'طريقة إدخال جميع موديلات الآيفون (من الأزرار القديمة إلى أحدث طرازات Face ID) في DFU و Recovery',
          'معالجة أخطاء تعليق الآيفون على شعار أبل أو شاشة الكابل والكمبيوتر',
          'استخدام 3uTools و iTunes للخروج من الأوضاع العالقة بأمان'
        ]
      },
      {
        id: 'fund-mod-5',
        title: 'المحاضرة 5: النسخ الاحتياطي الشامل (Backup) وتنظيف التخزين الآمن',
        duration: 'ساعتان تدريبيتان',
        lessonsCount: 4,
        description: 'الحفاظ الكامل على بيانات العملاء قبل أي عملية صيانة وتفريغ مساحات الذاكرة وإزالة ملفات الـ Cache.',
        platformCategory: 'all',
        topics: [
          'استراتيجيات النسخ الاحتياطي في Android عبر Google Drive ومزامنة الصور وجهات الاتصال',
          'النسخ الاحتياطي في HyperOS عبر Mi Cloud وإدارة التخزين السحابي لشاومي',
          'النسخ الاحتياطي الكامل لـ iOS عبر iCloud والنسخ الاحتياطي المحلي المشفر عبر iTunes و 3uTools',
          'تنظيف الذاكرة المؤقتة (Cache Files) والملفات المتبقية دون فقدان أي بيانات شخصية',
          'حل مشكلة امتلاء وحدة التخزين وظهور رسالة (مساحة التخزين غير كافية)'
        ]
      },
      {
        id: 'fund-mod-6',
        title: 'المحاضرة 6: ضبط المصنع الآمن، المشروع العملي الشامل، وحل 80% من مشاكل السوق',
        duration: 'ساعتان تدريبيتان',
        lessonsCount: 4,
        description: 'التطبيق العملي الكامل لمشروعي التخرج على أجهزة أندرويد وآيفون حقيقية وتأهيل الطالب لسوق العمل.',
        platformCategory: 'all',
        topics: [
          'خطوات إعادة ضبط المصنع الآمن (Factory Reset) لجميع الأنظمة وتجنب قفل الحسابات المفاجئ',
          'مشروع عملي 1: استلام جهاز Android يعاني من بطء وإعلانات ← تشخيص وحل كامل وإعادته كالجديد',
          'مشروع عملي 2: استلام جهاز iOS ممتلئ التخزين ← تنظيف، عمل باك أب مشفر، وفحص تقرير الصيانة',
          'خارطة طريق حل 80% من المشاكل اليومية التي تأتي لمحلات الصيانة',
          'نصائح بدء العمل التجاري، تسعير خدمات السوفت وير، وتأسيس كل مهارة قادمة'
        ]
      }
    ]
  },
  {
    id: 'comprehensive',
    platform: 'all',
    title: 'الدورة التدريبية الشاملة: صيانة برمجيات الموبايل',
    subtitle: '(Android & iOS & HyperOS) | المنهج التفصيلي النهائي من الصفر حتى الاحتراف المتقدم مع المحاضر يزن سلاق',
    tagline: '45 ساعة تدريبية • 18 محاضرة • 9 أسابيع • 40% نظري + 60% تطبيق عملي على أجهزة حقيقية • أكثر من 14 براند',
    levelBadge: 'دورة شاملة احترافية (من الصفر حتى الاحتراف الكامل)',
    originalPrice: 5300,
    price: 3000,
    installmentPrice: 3800,
    installmentPlan: {
      enabled: true,
      cashPrice: 3000,
      totalInstallmentPrice: 3800,
      monthsCount: 4,
      monthlyPayment: 950,
      downPayment: 950,
      description: 'نظام التقسيط المريح: 950 ₪ شهرياً على 4 دفعات (إجمالي 3800 ₪) أو 3000 ₪ كاش',
    },
    currency: '₪',
    durationHours: 45,
    lecturesCount: 18,
    weeksCount: 9,
    lessonsTotal: 72,
    trainingMethod: '40% نظري + 60% تطبيق عملي على أجهزة حقيقية',
    popular: true,
    savingsLabel: 'كاش 3000 ₪ (أو 3800 ₪ بالتقسيط المريح)',
    featuredTools: [
      'Odin (Samsung)',
      'SP Flash Tool (MTK)',
      'Mi Flash Tool (Xiaomi)',
      'Qualcomm QFIL (EDL Firehose)',
      '3uTools & iTunes',
      'SamFw FRP Tool',
      'Miracle & Octoplus Box',
      'TWRP & Titanium Backup',
      'Test Point Jig & Tweezers',
      'ADB & Fastboot Console',
      'Panic Logs & Logcat Analyzers',
      'AdGuard & Malwarebytes'
    ],
    targetAudience: 'كل من يريد احتراف صيانة برمجيات الموبايل بجميع برانداتها (أكثر من 14 براند) من الصفر حتى إنعاش الأجهزة الميتة (Hard Brick)، فك FRP، التعامل مع التيست بوينت والفايرهاوس، وفلاش جميع المعالجات.',
    prerequisites: '1. معرفة أساسية باستخدام الهواتف الذكية (Android و iOS).\n2. القدرة على التعامل مع الكمبيوتر ونظام ويندوز بشكل عام.\n3. فهم بسيط لمصطلحات الصيانة الأساسية (الفلاش، الفورمات، النسخ الاحتياطي).\n4. لا يشترط وجود خبرة سابقة في مجال الصيانة البرمجية إطلاقاً.\n5. يبدأ الطالب من الصفر بطريقة منظمة وممنهجة.',
    detailedDescription: 'الدورة التدريبية الأضخم والأشمل في الوطن العربي لصيانة وتفليش وبرمجة الهواتف الذكية من الصفر وحتى الاحتراف النهائي. تمتد لـ 45 ساعة تدريبية تطبيقية عبر 18 محاضرة مكثفة، وتغطي أكثر من 14 براند عالمي (Samsung, Xiaomi, Apple, Huawei, Infinix, Tecno, Realme, Oppo, وغيرها). يتدرب الطالب على فلاش وتفليش كافة المعالجات العالمية (Qualcomm Snapdragon, MediaTek, Exynos, Unisoc, Apple A/M-Series)، وإحياء الأجهزة الميتة كلياً عبر نقاط التيست بوينت Test Point وملفات الفايرهاوس Firehose، وتخطي حمايات FRP وحسابات Mi Account و MDM وأقفال الشاشة، وتحليل سجلات الذعر Panic Logs وتحديد الأعطال بدقة جراحية.',
    highlightFeatures: [
      'فحص أي جهاز بشكل كامل واحترافي قبل وبعد الصيانة باستخدام البرامج والأكواد',
      'معرفة تفاصيل الجهاز الدقيقة من معالج، رام، تخزين، وحالة الأجهزة الداخلية دون فتحه',
      'استخدام جميع الأكواد الهندية والخدمية (Android & iOS) لتشخيص الأعطال بسرعة فائقة',
      'تثبيت جميع أنواع التعريفات وحل مشاكل تعرف الكمبيوتر على الجهاز المصاب بدقة',
      'تحليل بيانات الجهاز وسجلات الأخطاء (Logs و Panic Logs) لتحديد السبب الجذري للعطل',
      'إزالة الإعلانات والبرامج الضارة والفيروسات من أي جهاز بشكل آمن وجذري',
      'تعريب أي نظام تشغيل للغة العربية بالكامل (Android و iOS)',
      'التعامل مع نظام التيست بوينت (Test Point) والفايرهاوس (Firehose) لإنقاذ الأجهزة الميتة تماماً (Hard Brick)',
      'إصلاح جهاز الطالب الشخصي في حال تعطل نظامه باستخدام الأدوات التي تعلمها',
      'فك أي قفل FRP (أندرويد) أو Activation Lock (آيفون) عبر القنوات القانونية فقط مع التوثيق الكامل',
      'إنقاذ بيانات العميل وتثبيت نظام جديد دون فقدان أي ملف مهم',
      'التعامل بثقة واحترافية مع جميع براندات الموبايل في السوق (أكثر من 14 براند معتمد)',
      'حماية الفني قانونياً وأخلاقياً من خلال التوثيق الرسمي مع العميل (تعهدات ملكية وفواتير رسمية)',
      'القدرة على تشخيص الفرق بين العطل البرمجي والهاردويري بدقة متناهية',
      'امتلاك منهجية عمل احترافية تضمن سرعة الإنجاز وجودة الخدمة والأمان الرقمي'
    ],
    outcomes: [
      'فحص أي جهاز بشكل كامل واحترافي قبل وبعد الصيانة باستخدام البرامج والأكواد',
      'معرفة تفاصيل الجهاز الدقيقة: المعالج، الرام، التخزين UFS/eMMC، وحالة القطع الداخلية',
      'استخدام جميع الأكواد الهندية والخدمية لتشخيص الحساسات والشبكة والبطارية',
      'تثبيت كافة التعريفات وحل مشكلة عدم تعرف الكمبيوتر في أوضاع EDL/DFU/Fastboot',
      'تحليل سجلات الأخطاء ADB Logcat و Panic Logs وكشف أسباب الـ Bootloop',
      'إزالة الإعلانات والبرامج الضارة وحظر Adware على مستوى النظام',
      'تعريب أنظمة الأجهزة وتثبيت الرومات العربية وملفات CSC',
      'استخدام التيست بوينت والفايرهاوس لإنعاش الأجهزة الميتة تماماً (Hard Brick)',
      'إصلاح جهاز الفني الشخصي واستعادة النظام من حالات الفشل',
      'إزالة وتجاوز أقفال FRP وحسابات شاومي والتعامل القانوني مع Activation Lock',
      'إنقاذ بيانات العميل وعمل نسخ احتياطي Nandroid و Cloud كامل',
      'احتراف صيانة أكثر من 14 براند عالمي (سامسونج، شاومي، أبل، هواوي، أوبو، فيفو، إنفينيكس، إلخ)',
      'صياغة نماذج التعهدات القانونية وفواتير الصيانة لحماية الفني',
      'التمييز الدقيق بين العطل البرمجي وعطل الهاردوير الميكانيكي',
      'تأهيل كامل للعمل كفني صيانة سوفت وير محترف أو إدارة ورشة صيانة متكاملة'
    ],
    certificateDetails: {
      title: 'شهادة إتمام الدورة التدريبية الشاملة في صيانة برمجيات الموبايل - Android & iOS',
      items: [
        'تحمل اسم الطالب رباعيًا معتمدًا رسميًا.',
        'تحمل رقم تسلسلي خاص مشفر (YSM-XXX) للتوثيق والتحقق الفوري.',
        'تحمل توقيع المحاضر يزن سلاق وختم منصة تعليمنا التدريبية المعتمدة.',
        'تؤكد إتمام الطالب 45 ساعة تدريبية معتمدة موزعة على 18 محاضرة مكثفة.',
        'تذكر جميع المحاور والأنظمة والبراندات التي تم التدريب والتطبيق عليها (أكثر من 14 براند).',
        'تمنح الطالب نسخة ورقية أصلية مختومة + نسخة PDF رقمية عالية الجودة.',
        'صالحة للاستخدام في التقديم على وظائف فني صيانة محترف في كبرى الشركات ومراكز الصيانة.',
        'مرفق معها تقرير أداء عملي مفصل يوضح المشاريع والأجهزة التي أنجزها الطالب أثناء الدورة.'
      ]
    },
    modules: [
      {
        id: 'comp-w1-m1',
        title: 'الأسبوع 1 - محاضرة 1: مقدمة في صيانة السوفت وير وفهم معمارية الأنظمة',
        duration: 'ساعتان ونصف (2.5 ساعة)',
        lessonsCount: 4,
        description: 'بناء المفاهيم الأساسية، بنية الأنظمة، طبقات الإقلاع (Bootloader, Kernel, System)، وأوضاع التشغيل المختلفة.',
        platformCategory: 'all',
        topics: [
          'تعريف السوفت وير والفرق الجوهري بينه وبين الهاردوير وعلامات كل منهما',
          'تعريف أنظمة التشغيل: Android و iOS و HyperOS والفروقات الأساسية في الأمان والبنية',
          'شرح بنية النظام وطبقاته (Bootloader، Kernel، System، Recovery)',
          'شرح أوضاع التشغيل المختلفة (Normal Boot، Recovery Mode، Fastboot Mode، DFU Mode، Safe Mode)',
          'التعرف على مفهوم الـ Firmware والـ ROM والفرق بين الروم الرسمي والمعدل',
          'تطبيق عملي: التعرف على إعدادات الجهاز وقراءة معلومات النظام وقوائم التشغيل'
        ]
      },
      {
        id: 'comp-w1-m2',
        title: 'الأسبوع 1 - محاضرة 2: أدوات العمل وتجهيز بيئة الصيانة الشاملة',
        duration: 'ساعتان ونصف (2.5 ساعة)',
        lessonsCount: 4,
        description: 'تجهيز الكمبيوتر، حزم التعريفات، كابلات التوصيل، وبرامج الفلاش والتشخيص الأساسية.',
        platformCategory: 'all',
        topics: [
          'شرح الأدوات المطلوبة: مواصفات الكمبيوتر، الكابلات الأصلية (USB-C، Lightning، Micro-USB)',
          'تثبيت برامج التعريف (Drivers) لجميع أنواع المعالجات دون تعارض',
          'شرح برامج التشخيص: 3uTools، CPU-Z، Device Info HW، AIDA64',
          'التعرف على برامج الفلاش الأساسية: Odin، SP Flash Tool، Mi Flash Tool، iTunes',
          'تطبيق عملي: توصيل أجهزة مختلفة بالكمبيوتر والتأكد من استقرار المنافذ والتعريفات'
        ]
      },
      {
        id: 'comp-w2-m3',
        title: 'الأسبوع 2 - محاضرة 3: فحص الجهاز ومعرفة تفاصيله بالكامل (Device Info & Inspection)',
        duration: 'ساعتان ونصف (2.5 ساعة)',
        lessonsCount: 4,
        description: 'الفحص الميكروسكوبي الرقمي للهاتف: المعالج، الذاكرة، صحة البطارية، الحساسات، وسجلات الأخطاء.',
        platformCategory: 'all',
        topics: [
          'معرفة المواصفات الدقيقة للجهاز (Model, Serial, IMEI 1 & 2, CPU, RAM, ROM eMMC/UFS)',
          'فحص حالة البطارية برمجياً (Battery Health, Cycle Count, الحرارة والجهد واكتشاف البطاريات المقلدة)',
          'فحص حالة الشبكة والاتصالات (Signal Strength, Baseband Status, Wi-Fi & Bluetooth MAC)',
          'اختبار الحساسات (الشاشة واللمس، البوصلة، الجيروسكوب، الكاميرات، الميكروفون والسماعات، مدخل الشحن)',
          'قراءة سجلات الأعطال (Error Logs) باستخدام ADB Logcat و Panic Logs في آيفون',
          'التحقق من حالة القفل الأمني (FRP / Activation Lock / قفل الشاشة)',
          'تطبيق عملي: فحص جهاز كامل وإصدار تقرير فحص فني شامل'
        ]
      },
      {
        id: 'comp-w2-m4',
        title: 'الأسبوع 2 - محاضرة 4: شرح الأكواد واستخداماتها في iOS و Android',
        duration: 'ساعتان ونصف (2.5 ساعة)',
        lessonsCount: 4,
        description: 'أكواد USSD الخدمية، الأكواد الهندية، أكواد الهندسة (Engineering Mode)، وقراءة التحليلات.',
        platformCategory: 'all',
        topics: [
          'أكواد Android الخدمية (*#*#4636#*#*، *#06#، *#*#0*#*#* لسامسونج، *#*#34971539#*#* للكاميرا)',
          'كود الهندسة (Engineering Mode) لميدياتك (*#*#3646633#*#*) وكوالكوم (*#*#717717#*#*)',
          'كود فتح خيارات المطورين (Developer Options) وتفعيل تصحيح USB',
          'أكواد iOS وأوضاع الخدمة وتشخيص النظام وقراءة Analytics Logs',
          'تطبيق عملي: استخدام الأكواد في تشخيص 3 أجهزة من براندات مختلفة واكتشاف الأعطال بدقائق'
        ]
      },
      {
        id: 'comp-w3-m5',
        title: 'الأسبوع 3 - محاضرة 5: تثبيت التعريفات وحل مشاكل تعرف الكمبيوتر على الجهاز',
        duration: 'ساعتان ونصف (2.5 ساعة)',
        lessonsCount: 4,
        description: 'التعريفات المتخصصة لكل معالج، تعطيل التوقيع الإجباري لويندوز، وحل مشاكل منافذ COM.',
        platformCategory: 'all',
        topics: [
          'أنواع التعريفات المطلوبة لكل معالج (Qualcomm QDLoader, MediaTek VCOM, Samsung, Apple, Huawei, Xiaomi)',
          'تثبيت التعريفات يدوياً عبر إدارة الأجهزة (Device Manager) من ملفات .inf',
          'تعطيل توقيع التعريفات في ويندوز (Disable Driver Signature Enforcement)',
          'حل مشاكل عدم تعرف الكمبيوتر على الجهاز (الكابلات، المنافذ، وضع MTP/PTP، وتصحيح USB)',
          'أوامر ADB المتقدمة (adb kill-server, adb start-server, adb devices, fastboot devices)',
          'تطبيق عملي: تثبيت تعريفات لـ 4 أجهزة مختلفة وحل مشاكل Device Not Recognized'
        ]
      },
      {
        id: 'comp-w3-m6',
        title: 'الأسبوع 3 - محاضرة 6: أهم برامج الفلاش والتشخيص (الجزء 1 - Android)',
        duration: 'ساعتان ونصف (2.5 ساعة)',
        lessonsCount: 4,
        description: 'شرح عميق لبرامج فلاش سامسونج وميدياتك وشاومي والتعامل مع ملفات النظام.',
        platformCategory: 'android',
        topics: [
          'برنامج Odin لسامسونج بالتفصيل: ملفات BL, AP, CP, CSC والفرق بين CSC و HOME_CSC',
          'برنامج SP Flash Tool لميدياتك: ملف الـ Scatter، خيارات Download Only و Firmware Upgrade و Format All',
          'برنامج Mi Flash Tool لشاومي وريدمي وبوكو: فلاش عبر Fastboot وحفظ البيانات أو قفل البوت لودر',
          'مقدمة لأدوات Miracle Box و Octoplus Box لقراءة المعلومات وإزالة الأقفال',
          'تطبيق عملي: فلاشة كاملة لجهاز سامسونج وجهاز شاومي بنجاح'
        ]
      },
      {
        id: 'comp-w4-m7',
        title: 'الأسبوع 4 - محاضرة 7: أهم برامج الفلاش والتشخيص (الجزء 2 - Qualcomm & iOS)',
        duration: 'ساعتان ونصف (2.5 ساعة)',
        lessonsCount: 4,
        description: 'فلاش كوالكوم QFIL، براندات أوبو وفيفو وهواوي وموتورولا، وبرامج فلاش الآيفون والآيباد.',
        platformCategory: 'all',
        topics: [
          'برنامج Qualcomm Flash Tool (QFIL): فلاش أجهزة كوالكوم عبر منفذ EDL 9008 وملفات XML',
          'برامج براندات أندرويد: Oppo Realme Flash Tool, Vivo Flash Tool, Huawei HiSuite',
          'برامج Nokia Care Suite, Motorola RSA, LG UP, Sony New Flasher',
          'برامج فلاش iOS: iTunes, 3uTools, iMazing, ReiBoot لحل تعليق الشعار دون فقدان البيانات',
          'تطبيق عملي: فلاشة جهاز كوالكوم عبر وضع EDL وجهاز آيفون عبر 3uTools'
        ]
      },
      {
        id: 'comp-w4-m8',
        title: 'الأسبوع 4 - محاضرة 8: برامج إزالة الإعلانات، مكافحة البرمجيات الخبيثة، وإدارة النسخ الاحتياطي',
        duration: 'ساعتان ونصف (2.5 ساعة)',
        lessonsCount: 4,
        description: 'تطهير الأجهزة من Adware، برامج الحماية القوية، وإنشاء نسخ احتياطية شاملة Nandroid.',
        platformCategory: 'all',
        topics: [
          'برامج حظر الإعلانات المتقدمة: AdGuard, AdAway, Blokada, وتغيير DNS النظام لحظر الإعلانات',
          'برامج مكافحة الفيروسات المحترفة: Malwarebytes, Avast, Kaspersky, Norton',
          'برامج إدارة النسخ الاحتياطي: ريكفري TWRP وعمل Nandroid Backup كامل للنظام والأقسام',
          'استخدام Titanium Backup, iMazing, 3uTools, Dr.Fone لاستعادة البيانات المفقودة',
          'تطبيق عملي: تنظيف جهاز من الإعلانات والفيروسات وإنشاء نسخة احتياطية كاملة واسترجاعها'
        ]
      },
      {
        id: 'comp-w5-m9',
        title: 'الأسبوع 5 - محاضرة 9: تحليل بيانات الجهاز (Data Analysis) ومراحل الـ Boot Process',
        duration: 'ساعتان ونصف (2.5 ساعة)',
        lessonsCount: 4,
        description: 'تفكيك مراحل الإقلاع من الصفر، قراءة سجلات Logcat، Crash Dumps، و Panic Logs.',
        platformCategory: 'all',
        topics: [
          'شرح عملية الإقلاع من الصفر (Boot Process) بالتفصيل من زر الطاقة حتى واجهة المستخدم',
          'قراءة وتحليل سجلات النظام (ADB Logcat، Tombstone، Crash Dumps)',
          'تحليل تقارير Panic Logs في آيفون وتحديد الحساس أو المكون التالف المسبب لإعادة التشغيل',
          'تحليل حالة التخزين والأقسام (System, Data, Cache, Userdata) عبر DiskUsage',
          'تحليل حالة الشبكة وسلامة ملفات الـ NVRAM والـ Baseband و IMEI',
          'تطبيق عملي: تشخيص جهاز يعاني من إعادة تشغيل متكررة (Bootloop) وتحديد السبب من السجلات'
        ]
      },
      {
        id: 'comp-w5-m10',
        title: 'الأسبوع 5 - محاضرة 10: إزالة الإعلانات، تنظيف الفيروسات، وتعريب الأنظمة بالكامل',
        duration: 'ساعتان ونصف (2.5 ساعة)',
        lessonsCount: 4,
        description: 'علاج Adware العنيد، إزالة البرمجيات الخبيثة في Safe Mode، وتعريب أجهزة أندرويد وآيفون.',
        platformCategory: 'all',
        topics: [
          'التعرف على أنواع الإعلانات (In-App, Notification, Lock Screen, Pop-up) والتطبيقات المسببة',
          'خطوات كشف الفيروسات وإزالتها وإلغاء أذونات الإدارة والتطبيقات المشبوهة',
          'تنظيف الجهاز من Adware العنيد في الوضع الآمن وإعادة ضبط خدمات النظام',
          'تعريب الأنظمة غير الموجهة للشرق الأوسط: تطبيق MoreLocale 2، أوامر ADB Settings، وملفات CSC',
          'حل مشاكل النصوص العربية المقلوبة وتثبيت الخطوط الرسمية',
          'تطبيق عملي: تعريب جهاز كوري/أمريكي وإزالة إعلانات خبيثة من جهاز آخر'
        ]
      },
      {
        id: 'comp-w6-m11',
        title: 'الأسبوع 6 - محاضرة 11: نظام التيست بوينت (Test Point) والفايرهاوس (Firehose) - الجزء 1',
        duration: 'ساعتان ونصف (2.5 ساعة)',
        lessonsCount: 4,
        description: 'إنقاذ الأجهزة الميتة تماماً (Hard Brick)، فرض وضع EDL و BROM، وتحديد نقاط التيست بوينت بالمخططات.',
        platformCategory: 'android',
        topics: [
          'ما هو التيست بوينت ووظيفته في الربط الميكانيكي بين المعالج وشريحة التخزين EMMC/UFS',
          'متى نلجأ للتيست بوينت (الأجهزة الميتة تماماً Hard Brick وتلف البوت لودر)',
          'كيفية قراءة مخططات اللوحة (Schematics) وتحديد نقاط TP على البوردة',
          'استخدام الملقط المعدني (Tweezers) وماسك التيست بوينت لتقصير النقطة مع الأرضي GND بأمان',
          'شرح نظام الفايرهاوس (Firehose / Loader) ودوره كبروتوكول تواصل في ذاكرة RAM المؤقتة',
          'الفايرهاوس الرسمي (Signed) مقابل غير الموقع (Unsigned) وكيفية اختياره',
          'تطبيق عملي: فحص بوردة هاتف وتحديد نقطة التيست بوينت وإدخاله وضع Qualcomm 9008'
        ]
      },
      {
        id: 'comp-w6-m12',
        title: 'الأسبوع 6 - محاضرة 12: نظام التيست بوينت والفايرهاوس - الجزء 2 والإنعاش العملي',
        duration: 'ساعتان ونصف (2.5 ساعة)',
        lessonsCount: 4,
        description: 'تطبيق الإنعاش الكامل عبر برامج QFIL و Mi Flash، وتمرير ملفات Rawprogram و Patch0.',
        platformCategory: 'android',
        topics: [
          'خطوات استخدام الفايرهاوس مع برامج الفلاش (QFIL, Mi Flash, SP Flash Tool)',
          'تحميل وتجهيز ملفات النظام (Rawprogram0.xml و Patch0.xml)',
          'التعامل مع أخطاء الفلاش الشائعة في وضع EDL (مثل Sahara Fail و Hello Packet Error)',
          'إنعاش أجهزة كوالكوم وميدياتك الميتة بنجاح واستعادة إقلاع النظام',
          'الاحتياطات الكهربائية والميكانيكية لحماية اللوحة من الشورت والتلف',
          'تطبيق عملي: إنعاش جهاز ميت بالكامل (Hard Bricked) وإعادته للحياة والعمل'
        ]
      },
      {
        id: 'comp-w7-m13',
        title: 'الأسبوع 7 - محاضرة 13: التعامل مع قفل FRP وإزالته قانونياً (FRP Bypass) - الجزء 1',
        duration: 'ساعتان ونصف (2.5 ساعة)',
        lessonsCount: 4,
        description: 'فهم حماية Factory Reset Protection، الطرق اليدوية، وأدوات تجاوز FRP لسامسونج وهواوي.',
        platformCategory: 'android',
        topics: [
          'فهم آلية عمل حماية FRP في حسابات Google ومتى يتم قفل الجهاز',
          'الضوابط القانونية والأخلاقية لإزالة FRP واشتراط إثبات الملكية وتوقيع التعهد',
          'الطرق اليدوية بدون أدوات مدفوعة (عبر المساعد الصوتي، المتصفح، وثغرات الإعداد)',
          'إزالة FRP لأجهزة سامسونج بضغطة زر عبر SamFw FRP Tool وأكواد الخدمة',
          'إزالة FRP لأجهزة هواوي وأونور عبر HiSuite وثغرات TalkBack',
          'تطبيق عملي: إزالة قفل FRP لجهاز سامسونج وجهاز هواوي بعد إثبات الملكية'
        ]
      },
      {
        id: 'comp-w7-m14',
        title: 'الأسبوع 7 - محاضرة 14: التعامل مع FRP (الجزء 2) وقفل التنشيط Activation Lock في iOS',
        duration: 'ساعتان ونصف (2.5 ساعة)',
        lessonsCount: 4,
        description: 'إزالة FRP لشاومي وأوبو وفيفو، وفهم قفل iCloud / Activation Lock وطرق التعامل الرسمية.',
        platformCategory: 'all',
        topics: [
          'إزالة FRP لأجهزة شاومي وأوبو وفيفو باستخدام Mi Flash وأوضاع الهندسة',
          'استخدام أدوات Octoplus Box و Miracle Box المتقدمة في فك الحسابات',
          'الفرق الجوهري بين FRP (أندرويد) و Activation Lock / iCloud (آيفون)',
          'آلية حماية Find My iPhone ومتى يمكن فتح الجهاز رسمياً عبر دعم آبل بالفاتورة الأصلية',
          'توثيق بيانات العميل لحماية الفني من أي مساءلة قانونية',
          'تطبيق عملي: التعامل مع جهاز آيفون مقيد بحساب iCloud وجهاز أندرويد وتطبيق التوثيق'
        ]
      },
      {
        id: 'comp-w8-m15',
        title: 'الأسبوع 8 - محاضرة 15: التعامل مع جهاز الفني الشخصي وجميع براندات أندرويد',
        duration: 'ساعتان ونصف (2.5 ساعة)',
        lessonsCount: 4,
        description: 'تشخيص وإصلاح جهاز الطالب الخاص، التعامل مع حالات Flash Fail، واستعادة ملفات NVRAM.',
        platformCategory: 'android',
        topics: [
          'تشخيص عطل جهاز الطالب الشخصي وتحديد نوع العطل بدقة',
          'إصلاح جهاز الطالب بنفسه وتجربة الريكفري وتثبيت الروم واستعادة النظام',
          'التعامل مع حالات فشل الفلاش (Flash Fail) واستعادة الجهاز بأمان',
          'الاحتفاظ بنسخة احتياطية كاملة لملفات الـ NVRAM والسيريال والـ IMEI',
          'التعرف على جميع براندات أندرويد (14 براند) وأوضاع الصيانة لكل براند',
          'تطبيق عملي: كل طالب يقوم بصيانة جهازه الشخصي أو جهاز تدريب عملي'
        ]
      },
      {
        id: 'comp-w8-m16',
        title: 'الأسبوع 8 - محاضرة 16: مراجعة شاملة وتطبيق عملي على أكثر من 14 براند عالمي',
        duration: 'ساعتان ونصف (2.5 ساعة)',
        lessonsCount: 4,
        description: 'تطبيق عملي شامل يغطي سامسونج، شاومي، هواوي، أوبو، فيفو، موتورولا، نوكيا، إل جي، سوني، أسوس، إنفينيكس.',
        platformCategory: 'android',
        topics: [
          'مراجعة شاملة لجميع براندات أندرويد الـ 14 وطرق فلاش كل براند وأدواته',
          'التعامل مع خصوصيات أجهزة إنفينيكس وتكنو وإيتيل ومعالجات Unisoc و MediaTek',
          'التعامل مع أجهزة موتورولا عبر أداة RSA وأجهزة سوني عبر New Flasher',
          'أسرار التعامل مع مشاكل الشبكة وفقدان IMEI في مختلف الأجهزة',
          'تطبيق عملي: فلاشة كاملة وتشخيص لـ 3 أجهزة من براندات مختلفة'
        ]
      },
      {
        id: 'comp-w9-m17',
        title: 'الأسبوع 9 - محاضرة 17: الجانب القانوني، إقرارات الملكية، وأصول التعامل مع العميل',
        duration: 'ساعتان ونصف (2.5 ساعة)',
        lessonsCount: 4,
        description: 'التشريعات القانونية، صياغة إقرار ملكية الجهاز، فواتير الصيانة، وضمان الحماية والخصوصية.',
        platformCategory: 'all',
        topics: [
          'كتابة تعهد رسمي (إقرار ملكية الجهاز) قبل البدء بأي عمل برمجي أو فك أقفال',
          'نموذج التعهد القانوني: اسم العميل، رقم الهوية، توقيع العميل، الطراز، والرقم التسلسلي و IMEI',
          'المخاطر والعقوبات القانونية في حال فتح قفل جهاز مسروق دون تثبت',
          'إصدار الفاتورة الرسمية وتقرير العمل مع شروط الضمان بعد الصيانة',
          'ميثاق شرف الفني: حماية خصوصية بيانات العميل وعدم الاطلاع على ملفاته الشخصية',
          'تطبيق عملي: صياغة تعهد قانوني وفاتورة نموذجية مكتملة الأركان'
        ]
      },
      {
        id: 'comp-w9-m18',
        title: 'الأسبوع 9 - محاضرة 18: مشروع التخرج العملي الشامل وتوزيع الشهادات المعتمدة',
        duration: 'ساعتان ونصف (2.5 ساعة)',
        lessonsCount: 4,
        description: 'الاختبار العملي النهائي على 3 حالات صيانة حقيقية، التقييم الشامل، وتسليم الشهادات والتقارير.',
        platformCategory: 'all',
        topics: [
          'مشروع التخرج العملي 1: استلام جهاز Android به إعلانات وبطء + مقفل بـ FRP ← فحص وإصلاح كامل',
          'مشروع التخرج العملي 2: استلام جهاز iOS ممتلئ التخزين + مشكلة Activation Lock ← حل وتوثيق',
          'مشروع التخرج العملي 3: استلام جهاز ميت تماماً (Hard Brick) ← إنعاش كامل عبر التيست بوينت والفايرهاوس',
          'تقييم أداء كل طالب ومناقشة تفصيلية للأعطال والحلول مع المحاضر يزن سلاق',
          'توزيع شهادات إتمام الدورة الشاملة المعتمدة (YSM-XXX) وتقارير الأداء الفني'
        ]
      }
    ]
  },
  {
    id: 'network-unlock',
    platform: 'all',
    title: 'دورة فك قفل شبكة شريحة SIM للهواتف المحمولة (iPhone و Android)',
    subtitle: 'الموضوع الوحيد: قفل الشبكة (Carrier / Network Lock) — تخصص دقيق في 4 أيام فقط',
    tagline: '8 ساعات تدريبية • 4 محاضرات • 4 أيام (ساعتان يومياً) • تشخيص وفك قفل الشبكة بكل الطرق الرسمية والاحترافية',
    levelBadge: 'دورة تخصصية مكثفة (قفل الشبكة فقط)',
    originalPrice: 900,
    price: 700,
    currency: '₪',
    durationHours: 8,
    lecturesCount: 4,
    weeksCount: 1,
    lessonsTotal: 16,
    trainingMethod: 'نظري مركز + تطبيق عملي مباشر على أجهزة حقيقية مقفلة شبكياً',
    popular: false,
    savingsLabel: '700 ₪ فقط شامل ضريبة القيمة المضافة',
    featuredTools: [
      'IMEI Check Services',
      'Network Unlock Code (NCK)',
      'Master Control Code (MCK)',
      '*#06# IMEI Reader',
      'Carrier Eligibility Portals',
      'Pelephone / Cellcom / Partner / HOT Mobile'
    ],
    targetAudience: 'فنيو الصيانة الراغبون بالتخصص الدقيق في فك قفل الشبكة (Carrier Lock) لجميع الأجهزة، وأصحاب المحلات الذين يريدون إضافة خدمة فك شبكة SIM كخدمة مدفوعة، وكل من يتعامل مع أجهزة قادمة من الخارج مقفلة على شركات اتصالات.',
    prerequisites: 'معرفة أساسية باستخدام الهواتف الذكية والكمبيوتر. لا يشترط خبرة سابقة في الصيانة — الدورة تبدأ من التشخيص الأساسي لقفل الشبكة.',
    highlightFeatures: [
      'تشخيص قفل الشبكة بدقة: التأكد أن المشكلة Carrier Lock وليست أي نوع آخر من الأقفال',
      'قراءة وفهم رسائل الخطأ الخاصة بقفل الشبكة: SIM Not Supported و Invalid SIM و Network Locked',
      'تحديد شركة الاتصالات المقيّدة للجهاز بدقة قبل البدء بأي إجراء',
      'فك القفل عبر الطريقة الرسمية: شروط الأهلية وتقديم الطلب لشركات الاتصالات الكبرى',
      'التطبيق العملي على شركات: Pelephone و Cellcom و Partner و HOT Mobile وغيرها',
      'متابعة الطلب واستلام رمز فك القفل (NCK) وإدخاله بشكل صحيح على iPhone و Android',
      'استخراج الرقم التسلسلي (IMEI) لأي جهاز عبر الطلب *#06#',
      'التعامل مع خدمات IMEI الاحترافية عبر الإنترنت واختيار الخدمة الموثوقة',
      'حل مشكلة إدخال رمز خاطئ عدة مرات والحصول على رمز MCK الثانوي',
      'الجانب القانوني الكامل: التحقق من ملكية الجهاز وتجنب الاحتيال والبرامج الضارة',
      'التعامل مع جميع الماركات من ناحية قفل الشبكة: Apple و Samsung و Xiaomi و Huawei و OnePlus',
      'كتابة تقرير فني عن حالة قفل الشبكة وتوصياته للعميل'
    ],
    outcomes: [
      'شهادة معتمدة رسمياً بعنوان: فك قفل شبكات SIM - جميع أنواع شركات الاتصالات',
      'القدرة على فك قفل شبكة أي جهاز iPhone أو Android من أي شركة اتصالات في السوق',
      'ملف PDF يحتوي على جميع أكواد شركات الاتصالات المحلية والعالمية وخطوات الطلب الرسمي',
      'روابط الخدمات الموثوقة الخاصة بفك قفل الشبكة فقط',
      'قناة دعم مباشرة (مجموعة واتساب أو تلغرام) للاستفسارات لمدة شهر بعد الدورة',
      'فيديوهات مسجلة للمحاضرات العملية للمراجعة مدى الحياة',
      'إضافة خدمة فك قفل الشبكة كمصدر دخل مباشر في محلك أو مشروعك'
    ],
    certificateDetails: {
      title: 'شهادة معتمدة في فك قفل شبكات SIM - جميع أنواع شركات الاتصالات',
      items: [
        'تحمل اسم الطالب رباعياً مع اعتماد رسمي من منصة تعليمنا التدريبية.',
        'تحمل رقم تسلسلي خاص ومشفّر للتوثيق والتحقق الفوري عبر QR Code.',
        'تحمل توقيع المدرب يزن السلاق وختم المركز التدريبي المعتمد.',
        'تؤكد إتمام الطالب 8 ساعات تدريبية متخصصة موزعة على 4 أيام (ساعتان يومياً).',
        'تخصص حصريي في موضوع واحد: قفل الشبكة (Carrier / Network Lock) بجميع طرق فكه.',
        'تمنح الطالب نسخة ورقية أصلية مختومة + نسخة رقمية PDF عالية الجودة.',
        'تؤهل الطالب لتقديم خدمة فك قفل الشبكة تجارياً بأمان وقانونية كاملة.'
      ]
    },
    modules: [
      {
        id: 'nu-day-1',
        title: 'اليوم الأول: الأساسيات والتشخيص — فهم قفل الشبكة وشركة الاتصالات المقيّدة',
        duration: 'ساعتان تدريبيتان',
        lessonsCount: 4,
        description: 'مقدمة شاملة عن قفل الشبكة: تعريفه وأسبابه وكيفية ظهوره، والفرق الجوهري بينه وبين قفل الشريحة PUK، مع أساسيات IMEI والجانب القانوني.',
        platformCategory: 'all',
        topics: [
          'مقدمة عن قفل الشبكة: تعريفه، أسبابه، وكيفية ظهوره على الشاشة',
          'الفرق بين قفل الشبكة وقفل شريحة SIM (PUK) — توضيح أن هذه الدورة تخص الأول فقط',
          'كيفية معرفة شركة الاتصالات المقيّدة للجهاز بدقة',
          'شرح الرقم التسلسلي (IMEI) وأهميته وكيفية استخراجه عبر *#06#',
          'الجانب القانوني: الملكية، الغرامات، والأجهزة المسروقة'
        ]
      },
      {
        id: 'nu-day-2',
        title: 'اليوم الثاني: الطريقة الرسمية لفك قفل الشبكة عبر شركات الاتصالات',
        duration: 'ساعتان تدريبيتان',
        lessonsCount: 4,
        description: 'التطبيق العملي الكامل على الطريقة الرسمية: شروط الأهلية، تقديم الطلبات لشركات الاتصالات، واستلام وإدخال رمز NCK.',
        platformCategory: 'all',
        topics: [
          'شروط الأهلية لفك القفل من شركات الاتصالات (سداد ثمن الجهاز، عدم وجود غرامات، مدة الاشتراك)',
          'التطبيق العملي: تقديم طلب فك قفل لشركة Pelephone',
          'التطبيق العملي: تقديم طلب فك قفل لشركتي Cellcom و Partner',
          'التعامل مع الردود الرسمية واستلام رمز NCK الخاص بقفل الشبكة',
          'تطبيق عملي: إدخال الرمز على جهاز iPhone وجهاز Android'
        ]
      },
      {
        id: 'nu-day-3',
        title: 'اليوم الثالث: الطرق البديلة والمتقدمة — خدمات IMEI وحل مشاكل الرموز',
        duration: 'ساعتان تدريبيتان',
        lessonsCount: 4,
        description: 'فك قفل الشبكة عبر خدمات IMEI الاحترافية عبر الإنترنت، المقارنة بين الطرق، ومعالجة أخطاء الإدخال برمز MCK.',
        platformCategory: 'all',
        topics: [
          'فك قفل الشبكة باستخدام خدمات IMEI عبر الإنترنت (الشرح العملي فقط لقفل الشبكة)',
          'مقارنة بين الخدمات الرسمية والمدفوعة (المميزات والعيوب)',
          'حل مشكلة إدخال الرمز الخاطئ أكثر من مرة (رمز MCK الثانوي)',
          'التعامل مع الأجهزة التي لا تقبل الشريحة الجديدة بسبب أخطاء الإدخال',
          'نظرة عامة على أدوات الصيانة الاحترافية المستخدمة في فك قفل الشبكة فقط'
        ]
      },
      {
        id: 'nu-day-4',
        title: 'اليوم الرابع: التطبيق الشامل والاختبار النهائي ومنح الشهادة',
        duration: 'ساعتان تدريبيتان',
        lessonsCount: 4,
        description: 'ورشة عمل ختامية على 3 أجهزة حقيقية مقفلة شبكياً، محاكاة حالات واقعية، والاختبار النهائي النظري والعملي.',
        platformCategory: 'all',
        topics: [
          'ورشة عمل شاملة: تطبيق كل ما تعلمه على 3 أجهزة مختلفة (iPhone و Samsung و Xiaomi) لديها قفل شبكة فقط',
          'محاكاة حالات حقيقية (أجهزة مقفلة شبكياً، أخطاء في إدخال الرمز)',
          'مناقشة الأسئلة والاستفسارات وحل المشكلات التي واجهت الطلاب',
          'الاختبار النهائي (نظري وعملي) في فك قفل الشبكة فقط',
          'كتابة تقرير فني عن حالة قفل الشبكة للجهاز وتوصياته للعميل',
          'منح الشهادة المعتمدة "فك قفل شبكات SIM - جميع أنواع شركات الاتصالات"'
        ]
      }
    ]
  },
  {
    id: 'mdm-unlock',
    platform: 'all',
    title: 'دورة حذف قفل MDM — الحلول الثلاثية (القانوني، التجاوز، الدائم غير الرسمي)',
    subtitle: 'الدورة المهنية الشاملة: "MDM - الحلول الثلاثية (القانوني، التجاوز، الدائم غير الرسمي)" لأجهزة Apple و Android',
    tagline: '15 ساعة تدريبية • 5 أيام (3 ساعات يومياً) • المستوى المتقدم • المسارات الثلاثة: القانوني، التجاوز، والدائم غير الرسمي',
    levelBadge: 'متقدم احترافي (فنيو صيانة، تجار، مسؤولو أنظمة)',
    originalPrice: 1600,
    price: 1300,
    installmentPrice: 2100,
    installmentPlan: {
      enabled: true,
      cashPrice: 1300,
      totalInstallmentPrice: 2100,
      monthsCount: 3,
      monthlyPayment: 700,
      downPayment: 700,
      description: 'كاش 1300 ₪ | خصم المجموعات (3+ أشخاص): 800 ₪ للفرد | تقسيط 2100 ₪ على 3 دفعات (700 ₪ شهرياً)',
    },
    currency: '₪',
    durationHours: 15,
    lecturesCount: 5,
    weeksCount: 1,
    lessonsTotal: 15,
    trainingMethod: 'عرض شرائح + شرح معمق + تطبيق عملي على أجهزة حقيقية + مشروع شامل',
    popular: true,
    savingsLabel: 'كاش 1300 ₪ (خصم مجموعات 3+ أشخاص: 800 ₪ للفرد) | تقسيط 2100 ₪ على 3 دفعات',
    featuredTools: [
      'Apple Business Manager',
      'Google Zero-touch',
      'Apple Configurator',
      'iMazing',
      '3uTools',
      'iBypasser',
      'CheckM8',
      'Dr.Fone - Unlock',
      'ADB & Fastboot',
      'Odin (Samsung)',
      'SP Flash Tool (MTK)',
      'DNS Bypass',
      'IMEI.info',
      'CoconutBattery'
    ],
    targetAudience: 'فنيو صيانة محترفون، تجار أجهزة مستعملة، مسؤولو أنظمة، وكل من يريد احتراف التعامل مع أجهزة الشركات المقيدة بـ MDM بحلول جذرية وقانونية وتجاوز متقدم.',
    prerequisites: '• لابتوب (ويندوز أو ماك)\n• كابل USB أصلي (لايتننغ أو تايب سي)\n• جهاز آيفون أو أندرويد (يفضل جهاز تجريبي قديم للتطبيق على المسارين الثاني والثالث)\n• حساب Apple ID أو Google Account (للمسار القانوني)',
    highlightFeatures: [
      'فهم MDM من الداخل — كيف يعمل، آلية الاتصال، أنواع القيود (Apple vs Android)',
      'التشخيص المتقدم — فحص IMEI، قراءة الملف التعريفي (Profile)، تحليل حالة الجهاز (فحص 5 أجهزة عملياً)',
      'تصنيف الأجهزة حسب نوع القيد وتحديد أي جهاز يحتاج أي مسار من الحلول الثلاثة',
      'المسار الأول (القانوني والدائم): Apple Business Manager و Google Zero-touch ورفع طلبات فك القيد رسمياً',
      'التواصل الرسمي مع أقسام الـ IT والشركات وكتابة إيميلات وتذاكر دعم وإثبات الملكية',
      'المسار الثاني (التجاوز والتخطي Bypass): أدوات iOS (iBypasser، CheckM8، Dr.Fone) وأدوات Android (DNS Bypass، أدوات FRP، أوامر ADB المتقدمة)',
      'المسار الثالث (الحذف الدائم غير الرسمي): حذف MDM عبر تعديل ملفات الاحتياطي (Backup Manipulation) في iOS',
      'الحذف عبر الـ Recovery و Bootloader للأندرويد، فك الـ Bootloader وحرق نسخة معدلة',
      'أدوات الحذف الدائم غير الرسمية: برامج مدفوعة ومجانية، طريقة العمل، وإدارة المخاطر وتجنبها',
      'المشروع العملي الشامل: كل متدرب يستلم جهاز (حالة دراسة) ويختار الحل المناسب وينفذه من الألف إلى الياء',
      'جدول مقارنة تفصيلي بين الحلول الثلاثة لمعرفة إيجابيات وسلبيات وتوقيت استخدام كل حل',
      'كتيب الدورة الشامل (PDF) يحتوي على جميع الخطوات والأوامر لكل مسار',
      'قوالب جاهزة: نماذج إيميلات رسمية، تذاكر دعم، وفواتير إثبات ملكية',
      'قائمة مرجعية (Checklist) جاهزة للطباعة لفحص أي جهاز قبل الشراء',
      'دعم لمدة شهر كامل عبر مجموعة واتساب أو تلغرام للأسئلة بعد الدورة',
      'شهادة حضور معتمدة وموقعة ومختومة من المدرب يزن السلاق'
    ],
    outcomes: [
      'تشخيص أي جهاز ومعرفة نوع القيد المثبت عليه بدقة',
      'اختيار الحل المناسب من بين 3 مسارات (قانوني، تجاوز، غير رسمي دائم)',
      'تنفيذ الحل بشكل احترافي على أجهزة iOS و Android',
      'تجنب شراء أجهزة مقيدة من خلال الفحص السريع بالقائمة المرجعية',
      'التعامل مع الشركات المصنعة (Apple و Google) بشكل رسمي لفك القيد',
      'استخدام أدوات التجاوز والحذف غير الرسمي بشكل آمن مع معرفة المخاطر',
      'امتلاك قوالب المراسلات الرسمية وإثباتات الملكية الجاهزة للاستخدام التجاري'
    ],
    certificateDetails: {
      title: 'شهادة معتمدة في حذف قفل MDM — الحلول الثلاثية (iOS & Android)',
      items: [
        'تحمل اسم الطالب رباعياً بدقة مع اعتماد رسمي من منصة تعليمنا.',
        'تحمل رقم تسلسلي خاص ومشفّر للتوثيق والتحقق الفوري عبر كود QR.',
        'تحمل توقيع المدرب يزن السلاق وختم المركز التدريبي المعتمد.',
        'تؤكد إتمام الطالب 15 ساعة تدريبية متقدمة موزعة على 5 أيام مكثفة (3 ساعات يومياً).',
        'تذكر المسارات الثلاثة المتقنة: الحذف القانوني الدائم، التجاوز والتخطي Bypass، والحذف الدائم غير الرسمي.',
        'تمنح الطالب نسخة ورقية أصلية فاخرة + نسخة رقمية PDF عالية الجودة صالحة للطباعة.',
        'تؤهل الطالب لتقديم خدمات فك وتجاوز قيود MDM بأمان واحترافية.'
      ]
    },
    modules: [
      {
        id: 'mdm-day-1',
        title: 'اليوم الأول (الأحد) — فهم MDM والتشخيص المتقدم',
        duration: '3 ساعات تدريبية',
        lessonsCount: 3,
        description: 'فهم إدارة الأجهزة من الداخل، آلية الاتصال، فحص IMEI والملف التعريفي (Profile)، وتصنيف الأجهزة حسب الحل المناسب.',
        platformCategory: 'all',
        topics: [
          'الساعة 1: فهم MDM من الداخل — كيف يعمل، آلية الاتصال، أنواع القيود (Apple vs Android) | عرض شرائح + شرح معمق',
          'الساعة 2: التشخيص المتقدم — فحص IMEI، قراءة الملف التعريفي (Profile)، تحليل حالة الجهاز | تطبيق عملي: فحص 5 أجهزة',
          'الساعة 3: تصنيف الأجهزة حسب نوع القيد — أي جهاز يحتاج أي حل من الحلول الثلاثة | تمارين تصنيف + نقاش',
          'مخرجات اليوم الأول: المتدرب يفهم آلية MDM بشكل احترافي ويشخص الجهاز ويصنفه حسب الحل المناسب'
        ]
      },
      {
        id: 'mdm-day-2',
        title: 'اليوم الثاني (الإثنين) — المسار الأول: الحذف الدائم والقانوني',
        duration: '3 ساعات تدريبية',
        lessonsCount: 3,
        description: 'المسار القانوني الرسمي عبر Apple Business Manager و Google Zero-touch ومراسلة أقسام IT وإثبات الملكية.',
        platformCategory: 'all',
        topics: [
          'الساعة 1: Apple Business Manager — كيف يعمل، كيفية رفع طلب فك القيد رسمياً | شرح + نموذج طلب',
          'الساعة 2: Google Zero-touch — كيفية رفع طلب فك القيد رسمياً لأجهزة الأندرويد | شرح + نموذج طلب',
          'الساعة 3: التواصل مع قسم IT والشركات — كتابة إيميلات رسمية، إثبات الملكية، المستندات المطلوبة | تطبيق عملي: كتابة إيميل وتذكرة كاملة',
          'مخرجات اليوم الثاني: المتدرب يعرف كيف يفك القيد بشكل قانوني ودائم عبر Apple و Google ويمتلك قوالب المراسلات الرسمية'
        ]
      },
      {
        id: 'mdm-day-3',
        title: 'اليوم الثالث (الثلاثاء) — المسار الثاني: التجاوز والتخطي (Bypass)',
        duration: '3 ساعات تدريبية',
        lessonsCount: 3,
        description: 'احتراف أدوات التجاوز السريع وتخطي شاشات MDM في iOS و Android ومعرفة متى يستخدم التجاوز.',
        platformCategory: 'all',
        topics: [
          'الساعة 1: مفهوم التجاوز (Bypass) — كيف يعمل؟ الفرق بين التجاوز المؤقت والدائم، متى تستخدمه؟ | شرح نظري + أمثلة',
          'الساعة 2: أدوات التجاوز لـ iOS — iBypasser، CheckM8، Dr.Fone (طريقة العمل خطوة بخطوة) | تطبيق عملي: تجاوز جهاز آيفون',
          'الساعة 3: أدوات التجاوز لـ Android — DNS Bypass، أدوات FRP، أوامر ADB المتقدمة | تطبيق عملي: تجاوز جهاز أندرويد',
          'مخرجات اليوم الثالث: المتدرب يتقن طريقة التجاوز (Bypass) لكل من iOS و Android ويعرف متى يستخدمه ومتى لا'
        ]
      },
      {
        id: 'mdm-day-4',
        title: 'اليوم الرابع (الأربعاء) — المسار الثالث: الحذف الدائم غير الرسمي',
        duration: '3 ساعات تدريبية',
        lessonsCount: 3,
        description: 'تعديل ملفات النسخ الاحتياطي في iOS، فك Bootloader وتفليش رومات معدلة في أندرويد، وأدوات الحذف الدائم.',
        platformCategory: 'all',
        topics: [
          'الساعة 1: حذف MDM عبر ملفات الاحتياطي (Backup Manipulation) — تعديل ملفات الـ Configuration في iOS | تطبيق عملي خطوة بخطوة',
          'الساعة 2: الحذف عبر الـ Recovery و Bootloader — للأندرويد، فك الـ Bootloader وحرق نسخة معدلة | تطبيق عملي على جهاز أندرويد',
          'الساعة 3: أدوات الحذف الدائم غير الرسمية — برامج مدفوعة ومجانية، طريقة العمل، المخاطر | تجربة أداة + شرح النتائج',
          'مخرجات اليوم الرابع: المتدرب يعرف 3 طرق لحذف MDM بشكل دائم غير رسمي ويطبقها على أجهزة حقيقية مع تجنب المخاطر'
        ]
      },
      {
        id: 'mdm-day-5',
        title: 'اليوم الخامس (الخميس) — مشروع شامل + مقارنة الحلول + ختام',
        duration: '3 ساعات تدريبية',
        lessonsCount: 3,
        description: 'مقارنة الحلول الثلاثة، المشروع الفردي التطبيقي الشامل من الألف إلى الياء، القائمة المرجعية والشهادات.',
        platformCategory: 'all',
        topics: [
          'الساعة 1: مقارنة الحلول الثلاثة — متى تستخدم كل حل؟ إيجابيات وسلبيات كل مسار | جدول مقارنة + نقاش جماعي',
          'الساعة 2: مشروع عملي شامل — كل متدرب يستلم جهاز (حالة دراسة) ويختار الحل المناسب وينفذه من الألف إلى الياء | مشروع فردي + تقييم',
          'الساعة 3: الوقاية والنصائح الذهبية + أسئلة وأجوبة + توزيع الشهادات | قائمة مرجعية (Checklist) جاهزة للطباعة',
          'مخرجات اليوم الخامس: المتدرب يقرر بنفسه أي حل مناسب وينجز مشروعاً كاملاً ويحصل على الشهادة والكتيب الشامل'
        ]
      }
    ]
  },
  {
    id: 'server-unlock',
    platform: 'all',
    title: 'دورة التعامل مع سيرفرات فك الأقفال وحل مشاكل الموبايل',
    subtitle: 'الدورة الاحترافية: "التعامل مع سيرفرات فك الأقفلة وحل مشاكل الموبايل" (تدريب عملي تقني بحت)',
    tagline: '3 ساعات تدريبية • يومان (90 دقيقة لكل محاضرة) • المستوى المتقدم الاحترافي • بدون شهادة (تدريب عملي بحت)',
    levelBadge: 'متقدم احترافي (فنيو صيانة، تجار، مهتمون بالسيرفرات)',
    originalPrice: 450,
    price: 280,
    installmentPrice: 280,
    installmentPlan: {
      enabled: false,
      cashPrice: 280,
      totalInstallmentPrice: 280,
      monthsCount: 1,
      monthlyPayment: 280,
      downPayment: 280,
      description: 'سعر حصري ومخفّض لليومين معاً: 280 ₪ فقط كاش',
    },
    currency: '₪',
    durationHours: 3,
    lecturesCount: 2,
    weeksCount: 1,
    lessonsTotal: 8,
    trainingMethod: 'شرح معمق لبروتوكولات السيرفرات + مقارنة الأسعار + تطبيق عملي مباشر لإرسال طلبات فك حقيقية',
    popular: true,
    savingsLabel: 'سعر رمزي لليومين معاً: 280 ₪ فقط كاش (تدريب عملي بحت)',
    featuredTools: [
      'Doctor SIM',
      'Unlock Base',
      'Official iPhone Unlock',
      'Mobile Unlocked',
      'Cell Unlocker',
      'IMEI.org',
      'Chimera Tool',
      'Z3X Box',
      'EFT Dongle',
      'Decodeage Pro',
      'Device Unlock (T-Mobile / MetroPCS)'
    ],
    targetAudience: 'فنيو صيانة، تجار أجهزة، مهتمون بخدمات فك الأقفلة والتعامل مع السيرفرات العالمية باحترافية.',
    prerequisites: '• جهاز كمبيوتر متصل بالإنترنت\n• هاتف أو رقم IMEI لتطبيق الفحص وتتبع الطلبات\n• معرفة أساسية بمفاهيم صيانة السوفت وير',
    detailedDescription: 'تدريب عملي تقني مركز يفكك منظومة سيرفرات فك الأقفال العالمية وأسرارها التجارية والتقنية. يتعلم الطالب كيفية التمييز بين السيرفرات الرسمية (OEM) والسيرفرات المستغلة للثغرات، وكيفية فحص هوية الجهاز وسجل الـ Blacklist قبل الدفع لتفادي الخسارة المالية، مع مقارنة أسعار الخدمات في السوق للحصول على أقل تكلفة ممكنة، وتطبيق عملي حقيقي لإرسال أوامر الفك واستلام مفاتيح الـ Tokens وإكمال فتح الأجهزة بثقة وسرعة.',
    highlightFeatures: [
      'فهم ماهية سيرفرات فك الأقفال وكيف تعمل (FRP، iCloud، Network Lock، MDM، Mi Account)',
      'الفرق بين السيرفرات الرسمية (OEM Access مع RSA Keys)، السيرفرات المسربة، وسيرفرات استغلال الثغرات',
      'آلية التواصل وتوليد الـ Authorization Token والـ Signed Loaders وشهادات الفك (Unlock Certificate)',
      'البيانات الحساسة التي يرسلها الهاتف للسيرفر (IMEI, Serial, Chipset ID, Knox State, Crypto keys)',
      'كيفية فحص حالة الجهاز قبل إرسال طلب الفك لتجنب الخسارة (IMEI Check / Blacklist)',
      'مقارنة أسعار السوق والخدمات والحصول على أقل سعر بالشراء بالجملة ومتابعة العروض',
      'أفضل السيرفرات والخدمات الموثوقة: Doctor SIM، Unlock Base، Official iPhone Unlock، Cell Unlocker',
      'الأدوات الاحترافية المعتمدة على السيرفرات: Chimera، Z3X، EFT، DFT، Hydra، Octoplus، Decodeage Pro',
      'تطبيق عملي خطوة بخطوة: إرسال طلب فك وقراءة الردود والتحقق من نجاح الفك بعد الخدمة',
      'المخاطر والنصائح الذهبية لتجنب الاحتيال وسرقة بيانات الأجهزة وحظر السيرفرات',
      'تدريب عملي تقني بحت يركز على التطبيق الفعلي المباشر بدون شهادة'
    ],
    outcomes: [
      'فهم كامل لآلية عمل سيرفرات فك الأقفال الرسمية وغير الرسمية وكيفية توليد مفاتيح الفك',
      'معرفة شاملة بجميع أنواع الخدمات: فك الشبكة (SIM Lock)، فك iCloud، FRP، MDM، و Mi Account',
      'القدرة على اختيار أقوى سيرفر لكل جهاز وقفل بأقل سعر ممكن وتوفير تكاليف الصيانة',
      'تنفيذ طلبات فك الأجهزة عبر السيرفرات خطوة بخطوة ومتابعة النتائج بنجاح',
      'تجنب المخاطر والاحتيال والمواقع غير الموثوقة وحماية أجهزة وبيانات العملاء',
      'الاستفادة من أسعار الجملة لفتح مصدر دخل مربح في تقديم خدمات الفك والسيرفرات'
    ],
    certificateDetails: {
      title: 'تدريب عملي تقني بحت (بدون شهادة)',
      items: [
        'هذه الدورة تدريب عملي تقني بحت يركز بنسبة 100% على التطبيق الفعلي والربحي المباشر.',
        'لا تتضمن هذه الدورة شهادة ورقية أو كود شهادة، بل تركز على المهارة الفنية الصرفة.',
        'يحصل المتدرب على قائمة الروابط المباشرة لأفضل السيرفرات الموثوقة عالمياً وجدول مقارنة الأسعار.'
      ]
    },
    modules: [
      {
        id: 'server-day-1',
        title: 'اليوم الأول — فهم سيرفرات فك الأقفلة وآلية عملها',
        duration: 'ساعة ونصف (90 دقيقة)',
        lessonsCount: 4,
        description: 'شرح مفهوم السيرفرات، الفرق بين الرسمي والمسرب والثغرات، بروتوكولات الاتصال وتوليد مفاتيح التشفير، والبيانات المرسلة.',
        platformCategory: 'all',
        topics: [
          '(25 دقيقة) ما هو سيرفر فك القفل؟ — شرح ماهية السيرفرات المستخدمة (FRP، iCloud، Network Lock، MDM)، الفرق بين السيرفرات الرسمية وغير الرسمية، مفاتيح التشفير، وآلية التواصل (الأداة ← السيرفر ← توليد Token / مفتاح تشفير ← الهاتف)',
          '(25 دقيقة) أنواع السيرفرات وخدمات الفك — سيرفرات رسمية (OEM Access بـ RSA Keys)، سيرفرات مسربة، سيرفرات استغلال ثغرات (BootROM bug & Auth bypass)، وخدمات فك SIM Lock و iCloud و FRP و MDM و Mi Account',
          '(20 دقيقة) البيانات التي يرسلها الهاتف للسيرفر — قراءة IMEI، Serial، Chipset ID، Knox / Secure boot state، كيفية فحص حالة الجهاز عبر IMEI Check قبل الإرسال',
          '(20 دقيقة) أسئلة وأجوبة + نقاش مفتوح — أسباب رفض بعض الهواتف (Blacklist، انتهاء صلاحية Token، حظر من المصنع) وكيفية التعامل معها',
          'مخرجات اليوم الأول: المتدرب يفهم آلية عمل السيرفرات بالكامل ويعرف أنواع الخدمات والبيانات المطلوبة لإرسال أي طلب فك'
        ]
      },
      {
        id: 'server-day-2',
        title: 'اليوم الثاني — كيفية اختيار أقوى سيرفر بأقل سعر + تطبيق عملي',
        duration: 'ساعة ونصف (90 دقيقة)',
        lessonsCount: 4,
        description: 'مقارنة أسعار السيرفرات، أفضل المنصات الموثوقة، تطبيق عملي لإرسال طلب فك وتتبع النتيجة، وتجنب الاحتيال والمخاطر.',
        platformCategory: 'all',
        topics: [
          '(20 دقيقة) مقارنة أسعار السيرفرات والخدمات — أسعار السوق لفك الآيكلاود وقفل سامسونج وقفل T-Mobile/MetroPCS، كيفية الحصول على أقل سعر بالجملة وتجنب الاحتيال',
          '(20 دقيقة) أفضل السيرفرات والخدمات في السوق — شرح Doctor SIM، Unlock Base، Official iPhone Unlock، Cell Unlocker، وأدوات Chimera و Z3X و EFT و Decodeage Pro',
          '(25 دقيقة) تطبيق عملي: استخدام خدمة فك عبر السيرفر — خطوات إرسال الطلب، إدخال IMEI، الدفع، قراءة الردود (قبول/رفض/انتظار)، وفحص نجاح الفك',
          '(25 دقيقة) المخاطر والنصائح الذهبية + ختام — مخاطر السيرفرات غير الرسمية وسرقة البيانات، نصائح الأمان، متى تستخدم السيرفر وبدائله',
          'مخرجات اليوم الثاني: المتدرب يعرف أفضل السيرفرات وأسعارها، ويستطيع اختيار الخدمة الأنسب والأقل تكلفة، وينفذ طلباً عملياً ناجحاً'
        ]
      }
    ]
  },
  {
    id: 'icloud-unlock',
    platform: 'ios',
    title: 'دورة التعامل مع الآيكلاود وقفل الشاشة',
    subtitle: 'التعامل مع أجهزة Apple من الجذر، تشخيص أخطاء النظام العميقة، وفك وتخطي الأقفال بمسؤولية قانونية وأخلاقية',
    tagline: '18 ساعة تدريبية • 6 أيام (3 ساعات يومياً بفاصل 15 دقيقة استراحة) • مسار الآيفون والآيباد • فحص المالك الشرعي وحماية الفني',
    levelBadge: 'تخصص احترافي متقدم (Apple iOS & iPadOS)',
    originalPrice: 3000,
    price: 750,
    installmentPrice: 850,
    installmentPlan: {
      enabled: true,
      cashPrice: 750,
      totalInstallmentPrice: 850,
      monthsCount: 2,
      monthlyPayment: 425,
      downPayment: 425,
      description: 'سعر مخفض لفترة محدودة 750 ₪ كاش للآيفون (بدلاً من 3000 ₪)، أو 450 ₪ للآيباد (بدلاً من 2000 ₪)، أو 1000 ₪ للباقة الشاملة للقسمين',
    },
    currency: '₪',
    durationHours: 18,
    lecturesCount: 6,
    weeksCount: 1,
    lessonsTotal: 24,
    trainingMethod: 'تدريب تفاعلي وتطبيقي مباشر على أجهزة Apple حقيقية + ورش عمل لتخطي الأقفال بشبكة وبدون شبكة + إصلاح أخطاء ريستور الآيتونز + عقود ونماذج إخلاء المسؤولية القانونية',
    popular: true,
    badgeColor: '#1d1d1f',
    savingsLabel: 'خصم استثنائي لفترة محدودة: 750 ₪ بدلاً من 3000 ₪ لقسم الآيفون | 450 ₪ بدلاً من 2000 ₪ لقسم الآيباد',
    tracks: [
      {
        id: 'iphone',
        name: 'قسم أجهزة iPhone (من 5s حتى 18 Pro Max)',
        badge: 'الأكثر طلباً 📱',
        price: 750,
        originalPrice: 3000,
        description: 'تغطية شاملة لجميع سلاسل هواتف iPhone من iPhone 5s و iPhone X وحتى iPhone 16 و 17 و 18 Pro Max مع باسكود الشاشة، أخذ النسخ الاحتياطية، فحص المالك الشرعي، وأخطاء الريستور.',
        deviceCount: 42,
        featuredDevices: [
          'iPhone 18 Pro Max / 18 Pro',
          'iPhone 17 Pro Max / 17 Pro / 17 / 17e / Air',
          'iPhone 16 Pro Max / 16 Pro / 16 / 16 Plus / 16e',
          'iPhone 15 Pro Max / 15 Pro / 15 / 15 Plus',
          'iPhone 14 / 13 / 12 / 11 Series',
          'iPhone X / XR / XS / XS Max',
          'iPhone 8 / 7 / 6s / 6 / 5s / SE Series'
        ]
      },
      {
        id: 'ipad',
        name: 'قسم أجهزة iPad (Pro, Air, Mini, Standard)',
        badge: 'عرض حصري 📟',
        price: 450,
        originalPrice: 2000,
        description: 'تغطية متخصصة لكافة سلاسل أجهزة الآيباد: iPad Pro (بما فيها معالجات M4 و M5)، و iPad Air، و iPad mini، و Standard iPad، تشخيص الأعطال وتخطي الحمايات بأمان.',
        deviceCount: 36,
        featuredDevices: [
          'iPad Pro 11 & 13-inch (M4 / M5)',
          'iPad Pro 12.9 & 11-inch (Gen 1 - 6)',
          'iPad Air 11 & 13-inch (M2 / M3 / M4)',
          'iPad Air (Gen 1 - 5)',
          'iPad mini (Gen 1 - 6 & A17 Pro)',
          'iPad Standard (Gen 1 - 10 & A16)'
        ]
      },
      {
        id: 'combo',
        name: 'الباقة الشاملة المشتركة (iPhone + iPad)',
        badge: 'توفير استثنائي ⭐',
        price: 1000,
        originalPrice: 5000,
        description: 'المنهج الاحترافي الكامل الذي يجمع بين قسمي الآيفون والآيباد معاً بسعر 1000 ₪ فقط بدلاً من 5000 ₪ مع المتابعة الميدانية والشهادة المعتمدة وحزم الأدوات.',
        deviceCount: 78,
        featuredDevices: [
          'كافة أجهزة iPhone المعتمدة (42 موديل)',
          'كافة أجهزة iPad بجميع أجيالها (36 موديل)'
        ]
      }
    ],
    supportedDevicesList: [
      {
        category: 'أجهزة iPhone المدعومة بالتفصيل (42 موديلاً)',
        models: [
          'iPhone 5s', 'iPhone 6', 'iPhone 6 Plus', 'iPhone 6s', 'iPhone 6s Plus', 'iPhone SE (1st generation)',
          'iPhone 7', 'iPhone 7 Plus', 'iPhone 8', 'iPhone 8 Plus', 'iPhone X',
          'iPhone XR', 'iPhone XS', 'iPhone XS Max',
          'iPhone 11', 'iPhone 11 Pro', 'iPhone 11 Pro Max', 'iPhone SE (2nd generation)',
          'iPhone 12', 'iPhone 12 mini', 'iPhone 12 Pro', 'iPhone 12 Pro Max',
          'iPhone 13', 'iPhone 13 mini', 'iPhone 13 Pro', 'iPhone 13 Pro Max', 'iPhone SE (3rd generation)',
          'iPhone 14', 'iPhone 14 Plus', 'iPhone 14 Pro', 'iPhone 14 Pro Max',
          'iPhone 15', 'iPhone 15 Plus', 'iPhone 15 Pro', 'iPhone 15 Pro Max',
          'iPhone 16', 'iPhone 16 Plus', 'iPhone 16 Pro', 'iPhone 16 Pro Max', 'iPhone 16e',
          'iPhone 17', 'iPhone 17 Pro', 'iPhone 17 Pro Max', 'iPhone Air', 'iPhone 17e',
          'iPhone 18 Pro', 'iPhone 18 Pro Max'
        ]
      },
      {
        category: 'أجهزة iPad Pro Series المدعومة',
        models: [
          'iPad Pro (12.9-inch, 1st generation)',
          'iPad Pro (9.7-inch)',
          'iPad Pro (10.5-inch)',
          'iPad Pro (12.9-inch, 2nd generation)',
          'iPad Pro (11-inch, 1st generation)',
          'iPad Pro (12.9-inch, 3rd generation)',
          'iPad Pro (11-inch, 2nd generation)',
          'iPad Pro (12.9-inch, 4th generation)',
          'iPad Pro (11-inch, 3rd generation)',
          'iPad Pro (12.9-inch, 5th generation)',
          'iPad Pro (11-inch, 4th generation)',
          'iPad Pro (12.9-inch, 6th generation)',
          'iPad Pro (11-inch, M4)',
          'iPad Pro (13-inch, M4)',
          'iPad Pro (11-inch, M5)',
          'iPad Pro (13-inch, M5)'
        ]
      },
      {
        category: 'أجهزة iPad Air Series المدعومة',
        models: [
          'iPad Air (1st generation)',
          'iPad Air 2',
          'iPad Air (3rd generation)',
          'iPad Air (4th generation)',
          'iPad Air (5th generation)',
          'iPad Air (11-inch, M2)',
          'iPad Air (13-inch, M2)',
          'iPad Air (11-inch, M3)',
          'iPad Air (13-inch, M3)',
          'iPad Air (11-inch, M4)',
          'iPad Air (13-inch, M4)'
        ]
      },
      {
        category: 'أجهزة iPad mini Series المدعومة',
        models: [
          'iPad mini (1st generation)',
          'iPad mini 2',
          'iPad mini 3',
          'iPad mini 4',
          'iPad mini (5th generation)',
          'iPad mini (6th generation)',
          'iPad mini (7th generation) / iPad mini (A17 Pro)'
        ]
      },
      {
        category: 'أجهزة Standard iPad Series المدعومة',
        models: [
          'iPad (1st generation)',
          'iPad (2nd generation)',
          'iPad (3rd generation)',
          'iPad (4th generation)',
          'iPad (5th generation)',
          'iPad (6th generation)',
          'iPad (7th generation)',
          'iPad (8th generation)',
          'iPad (9th generation)',
          'iPad (10th generation)',
          'iPad (A16)'
        ]
      }
    ],
    featuredTools: [
      'Apple Configurator',
      '3uTools Pro Diagnostics',
      'iTunes / Finder',
      'palera1n & checkra1n',
      'Ramdisk Boot Utilities',
      'Panic Log Analyzer',
      'GSX & IMEI Portal',
      'Syslog Reader'
    ],
    targetAudience: 'فنيو صيانة الهواتف، أصحاب المحلات والورش، والراغبون في احتراف أجهزة أبل وفك أقفال الشاشة والآيكلاود بطرق علمية آمنة تحميهم قانونياً.',
    prerequisites: '• جهاز كمبيوتر محمول أو مكتبي بنظام Windows أو macOS\n• كابلات توصيل أصلية وموثوقة من نوع Lightning و USB-C\n• الرغبة الجادة في الالتزام بأخلاقيات المهنة وتوثيق الإجراءات القانونية',
    detailedDescription: 'دورة تخصصية احترافية ومكثفة تركز على التعامل مع أجهزة Apple (iPhone و iPad) من الجذر وحتى أحدث إصدارات iOS و iPadOS. تتناول الدورة بروتوكولات التعامل مع أجهزة باسكود الشاشة المقفلة (Passcode و Unavailable و Disabled)، وطرق أخذ النسخ الاحتياطية وسحب ملفات التفعيل والبيانات عند الإمكان قبل أي إجراء فورمات، مع دراسة تفصيلية لأخطاء ريستور الآيتونز الشهيرة وطرق تشخيصها وإصلاحها. كما تشمل الدورة تدريباً عملياً على تقنيات التخطي المشروعة لمالك الجهاز (بشبكة SIM وبدون شبكة)، والتعامل مع أدوات الجيلبريك الحديثة وثغرات المعالجات وبيئات الرامديسك، مع التركيز التام على حماية الفني قانونياً وأخلاقياً عبر نماذج إثبات الملكية وإخلاء المسؤولية.',
    highlightFeatures: [
      'التعامل مع أجهزة Apple من الجذر: فهم سلسلة الإقلاع Secure Enclave ومعالجات A-Series و M-Series',
      'بروتوكول التعامل الفوري مع أجهزة باسكود الشاشة المقفلة (Passcode / iPhone Unavailable)',
      'كيفية أخذ نسخة احتياطية من البيانات عند الإمكان قبل عمل أي فورمات أو ريستور',
      'التحقق القاطع من أن الشخص الذي أحضر الجهاز هو مالكه الشرعي وحماية الفني من المساءلة القانونية',
      'تشخيص وإصلاح أخطاء ريستور أبل الشهيرة (110، 1، 2، 3، 6، 8، 11، 1011) والتفرقة بين سوفت وهاردوير',
      'إجراء فحص عميق على النظام وبيانات الجهاز الداخلية وسجلات الذعر (Panic Logs & Syslog)',
      'تخطي آيكلاود الجهاز لمالكه عند استحالة الاسترداد بنوعيه: تفعيل بشبكة (Signal) وتفعيل بدون شبكة (WiFi Only)',
      'التعامل مع الجلبريك (Jailbreak) وأدوات checkm8 و palera1n وفهم قيود الحماية',
      'توفير نماذج إقرارات استلام خطية وعقود إخلاء مسؤولية لحماية المحل والفني قانونياً بنسبة 100%'
    ],
    outcomes: [
      'القدرة على فحص أي جهاز آيفون أو آيباد وتحديد هويته الداخلية وسلامة المودم وسيريال اللوحة في دقائق',
      'معرفة الإجراء الصحيح عند استلام جهاز بقفل شاشة أو باسكود دون التورط في أي مشكلة قانونية',
      'استخراج النسخ الاحتياطية وحفظ بيانات العملاء باستخدام خيارات Data Retention المتقدمة',
      'التمييز الفوري بين أعطال الهاردوير والبرمجة عند فشل الريستور وظهور أخطاء (110, 1, 2, 3, 6, 8, 11, 1011)',
      'تنفيذ التخطي لنوعي التفعيل: تفعيل بشبكة اتصال خلوية، وتفعيل بدون شبكة للأجهزة المدعومة',
      'التعامل الآمن مع أدوات الجلبريك وأوضاع Ramdisk و DFU Mode بثقة تامة',
      'حماية الفني ومحل الصيانة من خلال تطبيق عقود استلام رسمية ومطابقة إثبات ملكية الجهاز'
    ],
    certificateDetails: {
      title: 'شهادة تخصص معتمدة في صيانة وتخطي أجهزة Apple و iPadOS',
      items: [
        'شهادة إتمام معتمدة ومختومة من منصة تعليمنا بإشراف وتوقيع المحاضر يزن سلاق',
        'كود تحقق تسلسلي خاص برقم (APL-XXX) مع رمز QR للتحقق الرقمي الفوري',
        'تثبت إتمام 18 ساعة تدريبية مكثفة (6 محاضرات • 3 ساعات يومياً بفاصل 15 دقيقة استراحة)',
        'تأهيل تقني وقانوني للتعامل مع أجهزة Apple في ورش الصيانة الاحترافية'
      ]
    },
    modules: [
      {
        id: 'icloud-mod-1',
        title: 'اليوم الأول: التعامل مع أجهزة أبل من الجذر ومعمارية النظام وSecure Enclave',
        duration: '3 ساعات (مع استراحة 15 دقيقة)',
        lessonsCount: 4,
        description: 'التأسيس العميق لمعمارية أجهزة Apple، سلسلة الإقلاع Boot Chain، معالجات A-Series و M-Series، وشريحة الأمان SEP.',
        platformCategory: 'ios',
        topics: [
          '(45 دقيقة) معمارية بيئة أبل من الصفر — سلسلة الإقلاع الآمنة Boot Chain من BootROM إلى Kernel Cache',
          '(45 دقيقة) شريحة Secure Enclave Processor (SEP) — تشفير المفاتيح، البصمة والـ Face ID، وكيف تخزن الحمايات',
          '(15 دقيقة) استراحة مجدولة لتجديد النشاط والتركيز',
          '(40 دقيقة) أوضاع التشغيل والاتصال — DFU Mode الحقيقي مقابل Recovery Mode و وضع التمهيد اليدوي Ramdisk',
          '(35 دقيقة) فحص حالة التفعيل Activation Lock — قراءة حالة FMI: ON / OFF، وفهم الاتصال بسيرفرات ألبرت (albert.apple.com)',
          'مخرجات اليوم الأول: فهم عميق للبنية الداخلية لأجهزة أبل والقدرة على التحكم في جميع أوضاع الاتصال والإقلاع'
        ]
      },
      {
        id: 'icloud-mod-2',
        title: 'اليوم الثاني: التعامل مع قفل باسكود الشاشة وأخذ النسخة الاحتياطية وإثبات الملكية',
        duration: '3 ساعات (مع استراحة 15 دقيقة)',
        lessonsCount: 4,
        description: 'بروتوكول التعامل مع هواتف مقفلة بباسكود الشاشة، محاولات استرجاع البيانات والباك أب، وإجراءات التوثيق القانوني وحماية الفني.',
        platformCategory: 'ios',
        topics: [
          '(45 دقيقة) بروتوكول استلام جهاز بقفل شاشة — التعامل مع شاشات "iPhone Unavailable" و "تم إيقاف الآيفون"',
          '(45 دقيقة) إمكانية سحب نسخة من البيانات (Data Preservation) — متى يمكن الاحتفاظ بالبيانات وكيفية استخدام Data Retention Flashing',
          '(15 دقيقة) استراحة مجدولة لتجديد النشاط والتركيز',
          '(40 دقيقة) التحقق القاطع من هوية المالك الشرعي — مطابقة الهوية الشخصية مع فاتورة الشراء وعقد الخط ورقم السيريال',
          '(35 دقيقة) حماية الفني والمحل من المسؤولية القانونية — صياغة عقود إخلاء المسؤولية ونماذج التعهد الخطي المعتمدة',
          'مخرجات اليوم الثاني: حماية كاملة للفني من المساءلة، ومعرفة دقيقة بفرص استخراج البيانات قبل الفورمات'
        ]
      },
      {
        id: 'icloud-mod-3',
        title: 'اليوم الثالث: الفحص العميق للنظام وبيانات الجهاز العميقة وتحليل Panic Logs',
        duration: '3 ساعات (مع استراحة 15 دقيقة)',
        lessonsCount: 4,
        description: 'الفحص الميداني المتقدم لبيانات العتاد والنظام، كشف الأجهزة المبلغ عنها، وتحليل سجلات الذعر Panic Logs لتحديد الخلل بدقة.',
        platformCategory: 'ios',
        topics: [
          '(45 دقيقة) الفحص العميق لبيانات الجهاز الداخلية — قراءة Syslog و GSX Reports والتأكد من تطابق لوحة الأم مع الهيكل',
          '(45 دقيقة) كشف الأجهزة المبلغ عنها وتصنيف الحالات — التمييز بين Clean و Lost / Stolen وحظر الأجهزة المشبوهة',
          '(15 دقيقة) استراحة مجدولة لتجديد النشاط والتركيز',
          '(40 دقيقة) قراءة وتحليل سجلات الذعر (Panic Logs) — فحص أسباب الريستارت المفاجئ، وأعطال مجسات I2C ومشاكل فلاتة الشحن',
          '(35 دقيقة) فحص سلامة مودم الشبكة والبيسباند — التأكد من عدم وجود عطل Baseband Unknown أو IMEI Null قبل أي تدخل',
          'مخرجات اليوم الثالث: امتلاك أدوات الفحص المتقدمة لكشف تاريخ الجهاز بالكامل وتجنب الأجهزة التالفة أو المبلغ عنها'
        ]
      },
      {
        id: 'icloud-mod-4',
        title: 'اليوم الرابع: تشخيص وإصلاح أخطاء ريستور أبل الشهيرة (110, 1, 2, 3, 6, 8, 11, 1011)',
        duration: '3 ساعات (مع استراحة 15 دقيقة)',
        lessonsCount: 5,
        description: 'دليل ميداني شامل لحل أعطال وأخطاء الريستور في iTunes و 3uTools وتحديد ما إذا كان الخلل سوفت وير أو هاردوير بدقة.',
        platformCategory: 'ios',
        topics: [
          '(35 دقيقة) فك شيفرة أخطاء استعادة الآيتونز — قراءة ملفات Restore Logs والوصول لرمز الخطأ الدقيق في ثوانٍ',
          '(35 دقيقة) حل خطأ 110 — مشاكل منافذ USB، كابلات البيانات، وتحديث تعريفات Apple Mobile Device',
          '(15 دقيقة) استراحة مجدولة لتجديد النشاط والتركيز',
          '(40 دقيقة) حل أخطاء 1 و 2 و 3 و 6 — أخطاء وحدة معالجة البيسباند وتلف تغذية شريحة المودم (Baseband PMIC)',
          '(30 دقيقة) حل أخطاء 8 و 11 — أخطاء الذاكرة التخزينية NAND Flash ومشاكل تجزئة القرص وملفات الـ IPSW التالفة',
          '(25 دقيقة) حل خطأ 1011 — أعطال توقيع برمجيات المودم وطريقة فحص خطوط التغذية وعزل العطل',
          'مخرجات اليوم الرابع: حل أكثر من 90% من أخطاء ريستور أبل وتحديد الخطوة التالية دون إضاعة الوقت'
        ]
      },
      {
        id: 'icloud-mod-5',
        title: 'اليوم الخامس: تخطي آيكلاود الجهاز وأنواعه (بشبكة وبدون شبكة) عبر ثغرات المعالجات والرامديسك',
        duration: '3 ساعات (مع استراحة 15 دقيقة)',
        lessonsCount: 4,
        description: 'شرح الحالات المشروعة للتخطي بعد استنفاد طرق الاسترداد، وتطبيق التخطي بشبكة (Cellular) أو بدون شبكة (WiFi Only) بأحدث الطرق.',
        platformCategory: 'ios',
        topics: [
          '(45 دقيقة) الحالات المشروعة للتخطي — عندما يكون الجهاز لمالكه الشرعي ولكن استحال استرداد الحساب الرسمي بالكامل',
          '(45 دقيقة) النوع الأول: التخطي مع تفعيل شبكة الاتصال الخلوية (Bypass with Signal) — المتطلبات وشروط معالجات MEID/GSM',
          '(15 دقيقة) استراحة مجدولة لتجديد النشاط والتركيز',
          '(40 دقيقة) النوع الثاني: التخطي بدون شبكة (Bypass without Signal / WiFi Only) — آلية العمل وحفظ ملفات التفعيل',
          '(35 دقيقة) استخدام بيئات Ramdisk Bootloader — تمرير الباتشات وتوليد ملفات التفعيل وتثبيت ملفات منع قفل الجهاز مستقبلاً',
          'مخرجات اليوم الخامس: إتقان نوعي التخطي وتحديد الطريقة المناسبة لكل جهاز وموديل حسب نوع المعالج'
        ]
      },
      {
        id: 'icloud-mod-6',
        title: 'اليوم السادس: الجلبريك (Jailbreak)، الأخلاقيات المهنية، وحماية الفني من المسؤولية القانونية',
        duration: '3 ساعات (مع استراحة 15 دقيقة)',
        lessonsCount: 4,
        description: 'أدوات كسر الحماية الحديثة، الالتزام الأخلاقي والمهني الصارم، وتطبيق عملي شامل واختبار وتقييم المهارات.',
        platformCategory: 'ios',
        topics: [
          '(45 دقيقة) التعامل مع أدوات الجلبريك الحديثة — استخدام ثغرة checkm8، وأدوات palera1n و checkra1n و Dopamine',
          '(45 دقيقة) قيود نظام الأمان وحدود الوصول — التعامل مع الذاكرة الجذرية RootFS وتجنب تلف ملفات النظام الأساسية',
          '(15 دقيقة) استراحة مجدولة لتجديد النشاط والتركيز',
          '(40 دقيقة) شرف المهنة والأخلاقيات والقانون — الحماية القصوى للفني، الرفض القاطع لأي جهاز مشبوه، والتعامل مع البلاغات',
          '(35 دقيقة) ورشة عملية شاملة + اختبار ختامي — تقييم المتدرب في التعامل مع حالة واقعية من البداية وحتى التسليم وتسليم الشهادة',
          'مخرجات اليوم السادس: تخرج فني محترف يمتلك الكفاءة التقنية العالية مع أعلى معايير الأمانة والالتزام القانوني والأخلاقي'
        ]
      }
    ]
  }
];

export const DIAGNOSTIC_CASES: DiagnosticCase[] = [
  {
    id: 'diag-1',
    device: 'Xiaomi Redmi Note 13 (HyperOS)',
    platform: 'hyperos',
    brand: 'Xiaomi',
    problemTitle: 'ظهور إعلانات مفاجئة وبطء شديد في واجهة HyperOS',
    symptom: 'الجهاز يفتح نوافذ إعلانية عشوائية عند فتح أي تطبيق مع بطء واستهلاك سريع للبطارية.',
    rootCause: 'تثبيت تطبيق ضار خفي بصلاحية العرض فوق التطبيقات الأخرى وتراكم ملفات الكاش.',
    solutionTrack: 'fundamentals',
    requiredTools: ['الوضع الآمن (Safe Mode)', 'مدير تطبيقات HyperOS', 'أداة تنظيف الكاش'],
    difficulty: 'مبتدئ',
    courseRef: 'المحاضرة 3: تشخيص المشاكل والوضع الآمن في أجهزة HyperOS',
    steps: [
      'إعادة تشغيل الهاتف مع الضغط المطول على زر خفض الصوت للدخول إلى الوضع الآمن Safe Mode.',
      'ملاحظة اختفاء الإعلانات في Safe Mode مما يؤكد أن المشكلة من تطبيق خارجي وليس من النظام.',
      'الدخول إلى مدير التطبيقات وحذف التطبيق المجهول الذي لا يحمل أيقونة أو اسماً واضحاً.',
      'إعادة التشغيل للوضع الطبيعي وتنظيف الذاكرة المؤقتة من خلال إعدادات التخزين.'
    ]
  },
  {
    id: 'diag-2',
    device: 'Apple iPhone 15 Pro (iOS 18)',
    platform: 'ios',
    brand: 'Apple',
    problemTitle: 'امتلاء التخزين والتعليق على شعار Apple (Bootloop) + تحليل Panic Logs',
    symptom: 'الهاتف ممتلئ بالكامل (0 بايت متبقية)، بدأ يهنج ثم علق على شعار أبل ورفض فتح الشاشة الرئيسية.',
    rootCause: 'نفاد مساحة التخزين المؤقتة اللازمة لإقلاع نظام iOS.',
    solutionTrack: 'comprehensive',
    requiredTools: ['كابل USB-C أصلي', 'كمبيوتر بنظام Windows/Mac', 'برنامج 3uTools / iTunes', 'محلل Panic Logs'],
    difficulty: 'متوسط',
    courseRef: 'الدورة الشاملة - المحاضرة 4 و 9: أوضاع iOS وتحليل Panic Logs والنسخ الاحتياطي',
    steps: [
      'توصيل الآيفون بالكمبيوتر وإدخاله في وضع Recovery Mode عبر تسلسل الأزرار الصحيح.',
      'استخدام أداة 3uTools لعمل تحديث Retention (مع الاحتفاظ بالبيانات) لفك تعليق النظام.',
      'بعد إقلاع الجهاز، فحص سجلات Panic Logs للتأكد من سلامة حساسات المعالج والبطارية.',
      'عمل نسخة احتياطية فورية عبر iTunes / 3uTools ثم تحرير مساحة أمان لا تقل عن 10GB.'
    ]
  },
  {
    id: 'diag-3',
    device: 'Samsung Galaxy S24 Ultra (Android 14)',
    platform: 'android',
    brand: 'Samsung',
    problemTitle: 'قفل حماية FRP بعد ضبط المصنع بدون تذكر حساب Google القديم',
    symptom: 'الجهاز متوقف على شاشة إثبات ملكية الحساب Google FRP بعد عملية الفورمات.',
    rootCause: 'تفعيل حماية Factory Reset Protection بعد إعادة الضبط دون تسجيل الخروج المسبق.',
    solutionTrack: 'comprehensive',
    requiredTools: ['SamFw FRP Tool', 'كابل سامسونج الأصلي', 'نموذج إقرار ملكية الجهاز المعتمد'],
    difficulty: 'متوسط',
    courseRef: 'الدورة الشاملة - المحاضرة 13 & 14: التعامل القانوني مع قفل FRP وأدوات SamFw',
    steps: [
      'الحصول على إقرار ملكية رسمي موقع من العميل مع صورة الهوية وفاتورة الشراء.',
      'توصيل الهاتف بالكمبيوتر والدخول إلى كود الاختبار الموحد #*#0#*# من مكالمات الطوارئ.',
      'تشغيل برنامج SamFw FRP Tool وتفعيل تصحيح USB (ADB) وتجاوز الشاشة بضغطة زر.',
      'إضافة حساب Google جديد وتأكيد الحماية وإصدار فاتورة وتقرير صيانة رسمي للعميل.'
    ]
  },
  {
    id: 'diag-4',
    device: 'Xiaomi Poco F5 / Redmi Note (Qualcomm)',
    platform: 'hyperos',
    brand: 'Xiaomi',
    problemTitle: 'جهاز ميت تماماً (Hard Brick) بعد انقطاع فلاش خاطئ ولا يستجيب لأي زر',
    symptom: 'شاشة سوداء مطفأة، الهاتف لا يدخل ريكفري أو فاست بوت ولا يهتز عند الضغط على الباور.',
    rootCause: 'تلف كامل لقطاع الإقلاع الرئيسي (Bootloader Partition Corruption).',
    solutionTrack: 'comprehensive',
    requiredTools: ['ملقط معدني للتيست بوينت (Tweezers)', 'برنامج Qualcomm QFIL', 'ملف Firehose المعتمد', 'ملفات Rawprogram.xml'],
    difficulty: 'متقدم احترافي',
    courseRef: 'الدورة الشاملة - المحاضرة 11 & 12: التيست بوينت والفايرهاوس وإنعاش الأجهزة الميتة',
    steps: [
      'فتح ظهر الجهاز وتحديد نقطة التيست بوينت (Test Point) بجوار المعالج استناداً للمخطط.',
      'تقصير نقطة TP مع الأرضي GND وتوصيل كابل USB لفرض تعرف الكمبيوتر كـ Qualcomm HS-USB QDLoader 9008.',
      'فتح برنامج QFIL وتعيين ملف الفايرهاوس (Prog_firehose_ddr.elf) وملفات Rawprogram0.xml و Patch0.xml.',
      'بدء عملية الفلاش لإعادة بناء أقسام البوت لودر، ثم إعادة تشغيل الهاتف ليعود للعمل كالجديد.'
    ]
  },
  {
    id: 'diag-5',
    device: 'Apple iPhone 14 Pro / iPad (iOS 17/18)',
    platform: 'ios',
    brand: 'Apple',
    problemTitle: 'قفل إدارة الأجهزة MDM (Remote Management) وظهور رسالة إشراف الشركة',
    symptom: 'الجهاز متوقف على شاشة "الإدارة عن بعد" (Remote Management) ويطلب اسم مستخدم وكلمة مرور لشركة أو مؤسسة.',
    rootCause: 'الجهاز مسجل مسبقاً في نظام Apple Business Manager ومقيد بملف إدارة MDM Configuration Profile.',
    solutionTrack: 'mdm-unlock',
    requiredTools: ['Apple Configurator', 'iMazing / 3uTools', 'iBypasser / CheckM8', 'سيرفر فحص IMEI'],
    difficulty: 'متقدم احترافي',
    courseRef: 'دورة حذف قفل MDM — الحلول الثلاثية (القانوني، التجاوز، والدائم غير الرسمي)',
    steps: [
      'فحص سيرفرات Apple و IMEI للتحقق من حالة التسجيل ونوع المنظمة المقيدة للجهاز.',
      'تحديد المسار الأنسب: المسار 1 (رفع طلب رسمي عبر Apple Business Manager وإثبات الملكية)، المسار 2 (التجاوز Bypass عبر أدوات iBypasser / CheckM8)، أو المسار 3 (تعديل ملفات Configuration Backup).',
      'تنفيذ الإجراء المختار والتأكد من فتح النظام والوصول لسطح المكتب وإيقاف بروتوكول الإشراف.',
      'إجراء فحص كامل بالقائمة المرجعية (Checklist) لضمان استقرار الجهاز وعدم عودة القفل.'
    ]
  },
  {
    id: 'diag-6',
    device: 'Samsung Galaxy S24 Ultra & Xiaomi 14',
    platform: 'android',
    brand: 'Samsung',
    problemTitle: 'قفل حساب Mi Account / Samsung KG / شبكة T-Mobile وتوليد Token عبر السيرفر',
    symptom: 'الجهاز مقيد بحساب المصنع أو مشفر على شبكة أجنبية ويحتاج إلى ملف ترخيص مشفر (Auth Token / Unlock Certificate) من سيرفرات OEM.',
    rootCause: 'نظام الحماية يتطلب توقيع RSA مشفر لا يمكن تجاوزه محلياً بدون تواصل مباشر مع سيرفر مصادقة معتمد.',
    solutionTrack: 'server-unlock',
    requiredTools: ['Doctor SIM / Unlock Base', 'IMEI.org Checker', 'Chimera / Z3X / Decodeage Pro'],
    difficulty: 'متقدم احترافي',
    courseRef: 'دورة التعامل مع سيرفرات فك الأقفال وحل مشاكل الموبايل (تدريب عملي)',
    steps: [
      'قراءة رقم IMEI و Serial و Chipset ID وحالة Knox عبر الوضع التشخيصي أو أوامر Fastboot/ADB.',
      'فحص حالة الجهاز على سيرفرات IMEI Check للتحقق من عدم وجود بلاغ سرقة (Clean vs Blacklisted) ونوع القفل.',
      'اختيار أقوى سيرفر بأقل سعر مناسب للخدمة المطلوبة (Doctor SIM, Unlock Base, أو أدوات الدونجل المباشرة).',
      'إرسال الطلب، استلام ملف التوقيع أو كود الفك، وتنفيذه على الجهاز للتأكد من فتح القفل نهائياً بدون رجوع.'
    ]
  }
];

export const SOFTWARE_TOOLS: SoftwareTool[] = [
  {
    id: 'tool-doctorsim',
    name: 'Doctor SIM Global Unlock Server',
    platform: 'all',
    category: 'Official Tool',
    arabicName: 'سيرفر Doctor SIM العالمي لفك الشبكات',
    description: 'أقوى المنصات العالمية لفك تشفير قفل شبكات المحمول لأكثر من 1000 طراز هاتف وأكثر من 100 مشغل اتصالات دولي.',
    useCase: 'فك قفل SIM Lock الرسمي الدائم والحفاظ على الضمان والتحديثات.',
    supportedCPUs: ['All Snapdragon, Exynos, Dimensity, Apple Silicon'],
    includedInCourses: ['server-unlock', 'network-unlock']
  },
  {
    id: 'tool-unlockbase',
    name: 'Unlock Base Professional Server',
    platform: 'all',
    category: 'Official Tool',
    arabicName: 'سيرفر Unlock Base للمحترفين وتجار الأجهزة',
    description: 'سيرفر متخصص بفك أقفال الشبكات والـ IMEI لجميع أجهزة iPhone و Android مع تقديم عروض أسعار ومدة الإنجاز قبل الطلب.',
    useCase: 'معرفة تكلفة ومدة الفك مسبقاً وتوفير أفضل أسعار الجملة لتجار الصيانة.',
    supportedCPUs: ['All Supported Architectures'],
    includedInCourses: ['server-unlock']
  },
  {
    id: 'tool-decodeage',
    name: 'Decodeage Pro Server Suite',
    platform: 'all',
    category: 'Free Diagnostic Tool',
    arabicName: 'حزمة سيرفرات Decodeage Pro لخدمات التجاوز والحسابات',
    description: 'سيرفرات متخصصة في تجاوز وحذف حسابات Mi Account و FRP و MDM و KG Lock لأجهزة iPhone و Samsung و Xiaomi و Realme.',
    useCase: 'تنفيذ عمليات التجاوز عن بُعد وتوليد أكواد المصادقة السريعة.',
    supportedCPUs: ['Apple A-Series', 'Qualcomm', 'MediaTek'],
    includedInCourses: ['server-unlock', 'mdm-unlock']
  },
  {
    id: 'tool-imei-org',
    name: 'IMEI.org Diagnostic Portal',
    platform: 'all',
    category: 'Free Diagnostic Tool',
    arabicName: 'بوابة فحص السيرفرات IMEI.org',
    description: 'أداة فحص حالة الأجهزة قبل الفك: التحقق من القائمة السوداء Blacklist، قفل الشبكة، FMI iCloud، وحالة MDM.',
    useCase: 'فحص الأجهزة وتجنب خسارة الأموال في طلبات فك أجهزة غير مؤهلة.',
    supportedCPUs: ['All Devices'],
    includedInCourses: ['server-unlock', 'mdm-unlock', 'network-unlock']
  },
  {
    id: 'tool-apple-configurator',
    name: 'Apple Configurator',
    platform: 'ios',
    category: 'Official Tool',
    arabicName: 'أداة Apple Configurator الرسمية من آبل',
    description: 'الأداة الرسمية من شركة Apple لإدارة أجهزة iOS والماك، وفحص وحذف ملفات التكوين والـ Profiles والتعامل مع Apple Business Manager.',
    useCase: 'فحص ملفات تعريف MDM الرسمية، إعداد وتجهيز الأجهزة، وفك القيود الرسمية.',
    supportedCPUs: ['Apple Silicon M-Series', 'Apple A-Series'],
    includedInCourses: ['mdm-unlock', 'comprehensive']
  },
  {
    id: 'tool-imazing',
    name: 'iMazing Configuration Studio',
    platform: 'ios',
    category: 'Official Tool',
    arabicName: 'برنامج iMazing لإدارة وتعديل ملفات النسخ الاحتياطي',
    description: 'البرنامج الرائد في قراءة وتعديل ملفات Backup Manipulation واستخراج الـ Profiles وتعديل إعدادات النظام بدون جيلبريك.',
    useCase: 'حذف وتعديل قيود MDM عبر تعديل ملفات النسخ الاحتياطي بأمان.',
    supportedCPUs: ['All Apple Devices (iOS 12 - iOS 18)'],
    includedInCourses: ['mdm-unlock']
  },
  {
    id: 'tool-ibypasser',
    name: 'iBypasser / CheckM8 Studio',
    platform: 'ios',
    category: 'Free Diagnostic Tool',
    arabicName: 'أدوات التجاوز المتقدمة iBypasser و CheckM8',
    description: 'حزم برمجية لتجاوز شاشات Remote Management و MDM و Activation Lock للأجهزة المتوافقة وتخطي قيود الشركات.',
    useCase: 'التجاوز السريع والفوري لشاشة الإدارة عن بعد في حالات الصيانة الطارئة.',
    supportedCPUs: ['Apple A-Series A7 to A18'],
    includedInCourses: ['mdm-unlock']
  },
  {
    id: 'tool-google-zerotouch',
    name: 'Google Zero-touch & Enterprise Console',
    platform: 'android',
    category: 'Official Tool',
    arabicName: 'بوابة Google Zero-touch Enterprise للأندرويد',
    description: 'البوابة السحابية المعتمدة لإدارة وتوثيق أجهزة Android Enterprise ورفع طلبات فك القيد الرسمية عبر السيرفر.',
    useCase: 'فك قفل الأجهزة المؤسسية وإلغاء تسجيل أجهزة سامسونج وشاومي وموتورولا المقيدة رسمياً.',
    supportedCPUs: ['All Android Architectures'],
    includedInCourses: ['mdm-unlock']
  },
  {
    id: 'tool-3utools',
    name: '3uTools for Windows',
    platform: 'ios',
    category: 'Free Diagnostic Tool',
    arabicName: 'أداة 3uTools الاحترافية للآيفون',
    description: 'الأداة الأهم والأشمل لفحص أجهزة iOS وقراءة تقارير الصيانة والبطارية وعمل الباك أب وإدخال الجهاز في أوضاع Recovery و DFU.',
    useCase: 'فحص أصالة قطع الآيفون، إدارة النسخ الاحتياطي، الدخول والخروج من أوضاع الصيانة بضغطة زر.',
    supportedCPUs: ['Apple A-Series (A11 to A18 Pro)', 'Apple M-Series'],
    includedInCourses: ['fundamentals', 'comprehensive']
  },
  {
    id: 'tool-odin',
    name: 'Odin Flasher Tool',
    platform: 'android',
    category: 'Official Tool',
    arabicName: 'برنامج Odin الرسمي لسامسونج',
    description: 'البرنامج الرسمي لتفليش هواتف سامسونج جلاكسي بملفات النظام الأربعة (BL, AP, CP, CSC) وتحديث وإصلاح السوفت وير.',
    useCase: 'تثبيت الرومات الرسمية، معالجة مشاكل التعليق على الشعار، واستعادة نظام سامسونج الأصلي.',
    supportedCPUs: ['Qualcomm Snapdragon', 'Samsung Exynos', 'MediaTek Dimensity'],
    includedInCourses: ['comprehensive']
  },
  {
    id: 'tool-spflash',
    name: 'SP Flash Tool (Smart Phone Flash Tool)',
    platform: 'android',
    category: 'Official Tool',
    arabicName: 'برنامج SP Flash Tool لمعالجات MediaTek',
    description: 'الأداة القياسية لفلاش جميع الهواتف التي تعمل بمعالجات ميدياتك عبر ملفات الـ Scatter وحل أعطال النظام والأجهزة المتوقفة.',
    useCase: 'تفليش أجهزة شاومي، ريلمي، إنفينيكس، تكنو، هواوي، وأوبو ذات معالجات MTK.',
    supportedCPUs: ['MediaTek Dimensity', 'MediaTek Helio', 'MTK Legacy CPUs'],
    includedInCourses: ['comprehensive']
  },
  {
    id: 'tool-miflash',
    name: 'Xiaomi Mi Flash Tool',
    platform: 'hyperos',
    category: 'Official Tool',
    arabicName: 'برنامج Mi Flash Tool لشاومي وبوكو وريدمي',
    description: 'أداة فلاش أجهزة شاومي الرسمية عبر وضع Fastboot ووضع EDL لتثبيت رومات Fastboot وإصلاح واجهة HyperOS و MIUI.',
    useCase: 'تفليش رومات شاومي الرسمية، قفل أو فتح البوت لودر، وإنقاذ الأجهزة العالقة.',
    supportedCPUs: ['Snapdragon', 'MediaTek'],
    includedInCourses: ['comprehensive']
  },
  {
    id: 'tool-qfil',
    name: 'Qualcomm Flash Image Loader (QFIL)',
    platform: 'android',
    category: 'Official Tool',
    arabicName: 'برنامج QFIL لمعالجات كوالكوم سناب دراغون',
    description: 'البرنامج العملاق لتفليش هواتف كوالكوم في وضع طوارئ التحميل (EDL 9008) عبر ملفات الفايرهاوس (Firehose Loader).',
    useCase: 'إنعاش الأجهزة الميتة تماماً (Hard Brick)، استعادة السيريال، وتفليش البوردات المقطوعة.',
    supportedCPUs: ['Qualcomm Snapdragon All Series'],
    includedInCourses: ['comprehensive']
  },
  {
    id: 'tool-samfw',
    name: 'SamFw FRP Tool',
    platform: 'android',
    category: 'Free Diagnostic Tool',
    arabicName: 'أداة SamFw لإزالة FRP وفحص النظام',
    description: 'أداة قوية وسريعة لإزالة قفل FRP لسامسونج وشاومي وتغيير CSC وقراءة معلومات النظام بدقة.',
    useCase: 'تجاوز قفل حساب Google بعد إثبات الملكية القانوني وقراءة تفاصيل الحماية.',
    supportedCPUs: ['All Architectures'],
    includedInCourses: ['comprehensive']
  },
  {
    id: 'tool-cpuz',
    name: 'CPU-Z Mobile & PC',
    platform: 'all',
    category: 'Free Diagnostic Tool',
    arabicName: 'أداة CPU-Z لتشخيص المعالجات',
    description: 'البرنامج القياسي العالمي لقراءة معمارية المعالج، عدد الأنوية، الترددات، نوع الذاكرة، وحساسات الحرارة والبطارية بدقة متناهية.',
    useCase: 'معرفة نوع معالج الجهاز (Snapdragon, MediaTek, Exynos, Unisoc) وتشخيص أسباب السخونة والبطء.',
    supportedCPUs: ['Qualcomm Snapdragon', 'MediaTek Dimensity/Helio', 'Samsung Exynos', 'Unisoc/Spreadtrum'],
    includedInCourses: ['fundamentals', 'comprehensive']
  },
  {
    id: 'tool-drivers',
    name: 'Universal USB Drivers Pack',
    platform: 'all',
    category: 'Driver Package',
    arabicName: 'حزمة التعريفات الشاملة (Drivers Pack)',
    description: 'حزمة التعريفات الرسمية المعتمدة لربط كافة أجهزة أندرويد وشاومي وآيفون بالحاسوب دون تعارض وبأعلى سرعة نقل بيانات.',
    useCase: 'التعرف السليم على الهاتف في جميع الأوضاع وحل مشكلة جهاز غير معروف (Unknown Device).',
    supportedCPUs: ['Qualcomm', 'MediaTek', 'Samsung Exynos', 'Unisoc', 'Apple USB'],
    includedInCourses: ['fundamentals', 'comprehensive']
  }
];

export const REVIEWS: Testimonial[] = [
  {
    id: 'rev-1',
    name: 'أحمد محمود النابلسي',
    location: 'نابلس، فلسطين',
    role: 'فني صيانة معتمد - خريج الدورة الشاملة',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    rating: 5,
    courseTaken: 'الدورة التدريبية الشاملة في صيانة برمجيات الموبايل',
    comment: 'أتممت 45 ساعة تدريبية مع المحاضر يزن سلاق، وتعلمت كيفية إنعاش أجهزة كوالكوم الميتة بالتيست بوينت والفايرهاوس والتعامل مع أكثر من 14 براند. الدورة نقلتني من الصفر إلى فتح ورشة صيانة متكاملة!',
    shopName: 'مركز الأقصى للصيانة المتقدمة',
    revenueBoost: 'حل أصعب الأعطال وإنعاش الأجهزة الميتة',
    date: '2026-02-15',
    verified: true
  },
  {
    id: 'rev-2',
    name: 'طارق عبد الله الزعبي',
    location: 'إربد، الأردن',
    role: 'صاحب مركز صيانة وبرمجة هواتف',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    rating: 5,
    courseTaken: 'الدورة التدريبية الشاملة في صيانة برمجيات الموبايل',
    comment: 'محاضرات FRP وفلاش Odin و QFIL و 3uTools وتوثيق إقرارات الملكية القانونية أعطتني الأمان والاحتراف في التعامل مع زبائني. شهادة الدورة المعتمدة (YSM-002) وتوقيع الأستاذ يزن زادت ثقة العملاء بي.',
    shopName: 'الزعبي فون للبرمجيات',
    revenueBoost: 'مضاعفة أرباح قسم السوفت وير',
    date: '2026-02-01',
    verified: true
  },
  {
    id: 'rev-3',
    name: 'محمود كمال الصالحي',
    location: 'رام الله، فلسطين',
    role: 'خريج دورة أساسيات السوفت وير',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    rating: 5,
    courseTaken: 'دورة أساسيات صيانة السوفت وير للموبايل',
    comment: 'دورة الأساسيات (600 شيقل) كانت ممتازة جداً لفهم DFU Mode والوضع الآمن والباك أب وتنظيف التخزين. تأسيس متين جداً أنصح به كل مبتدئ قبل الدخول في المستويات المتقدمة.',
    shopName: 'الصالحي للخدمات الرقمية',
    revenueBoost: 'استرداد قيمة الدورة بأول أسبوعين',
    date: '2026-01-20',
    verified: true
  },
  {
    id: 'rev-4',
    name: 'خالد ناصر الدوسري',
    location: 'الرياض، السعودية',
    role: 'فني برمجيات محترف',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    rating: 5,
    courseTaken: 'الدورة التدريبية الشاملة في صيانة برمجيات الموبايل',
    comment: 'من أفضل المناهج التدريبية التي رأيتها في الوطن العربي! يغطي Android و iOS و HyperOS وجميع المعالجات من Snapdragon و Dimensity و Kirin إلى Apple Silicon. المحاضر يزن سلاق متابع وصبور ومتمكن جداً.',
    shopName: 'دقة الصيانة المتطورة',
    revenueBoost: 'تشخيص الأعطال المستعصية بدقائق',
    date: '2026-02-19',
    verified: true
  }
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: 'ما هو الفرق بين دورة الأساسيات والدورة التدريبية الشاملة؟',
    answer: 'دورة الأساسيات (12 ساعة تدريبية • 6 محاضرات • 600 ₪) تركز على التأسيس القوي وفهم الأنظمة الثلاثة وحل 80% من مشاكل السوق اليومية مثل البطء والامتلاء والباك أب والوضع الآمن و DFU.\n\nبينما الدورة التدريبية الشاملة (45 ساعة تدريبية • 18 محاضرة • 3000 ₪ بدلاً من 5300 ₪) هي منهج احترافي متكامل من الصفر حتى إنعاش الأجهزة الميتة تماماً (Hard Brick) بالتيست بوينت والفايرهاوس، وفلاش أكثر من 14 براند عالمي، وفك FRP و Activation Lock قانونياً، وتأهيلك للعمل كفني صيانة محترف.'
  },
  {
    question: 'ما هي الأجهزة والبراندات المشمولة في التدريب؟',
    answer: 'تشمل الدورة أكثر من 14 براند عالمي: سامسونج، شاومي/ريدمي/بوكو (HyperOS)، آبل (iPhone & iPad)، هواوي وأونور، أوبو وريلمي وون بلس، فيفو وآي كيو، إنفينيكس وتكنو وإيتيل، موتورولا ولينوفو، نوكيا، سوني إكسبيريا، أسوس ROG، وإل جي، وجميع معالجات Snapdragon و MediaTek و Apple Silicon و Exynos و Kirin و Unisoc.'
  },
  {
    question: 'كم يبلغ سعر الدورة الشاملة وما هي العملات المدعومة؟',
    answer: 'سعر الدورة الشاملة هو 3000 شيقل فقط بدلاً من 5300 شيقل (خصم 2300 ₪)، وسعر دورة الأساسيات 600 شيقل. يمكن التحويل بما يعادلها بالدولار الأمريكي ($) أو الدينار الأردني (د.أ) عبر الواتساب أو الإنستغرام مباشرة.'
  },
  {
    question: 'ما هي مواصفات الشهادة الممنوحة بعد إتمام الدورة الشاملة؟',
    answer: 'يحصل الخريج على "شهادة إتمام الدورة التدريبية الشاملة في صيانة برمجيات الموبايل - Android & iOS" معتمدة ومختومة من منصة تعليمنا وتوقيع المحاضر يزن سلاق، برقم تسلسلي خاص (YSM-XXX) ورمز QR للتحقق الرقمي، تثبت إتمام 45 ساعة تدريبية (18 محاضرة)، مع تقرير أداء فني مفصل.'
  },
  {
    question: 'هل يحصل الطالب على برامج الفلاش والتعريفات مجاناً؟',
    answer: 'نعم! يحصل كل طالب مسجل على مكتبة برامج فلاش رسمية كاملة، حزم تعريفات USB Drivers، ملفات الفايرهاوس المعتمدة، مخططات التيست بوينت، ومذكرات المنهج بصيغة PDF مجاناً مدى الحياة.'
  },
  {
    question: 'ما هي تفاصيل وأسعار دورة حذف قفل MDM — الحلول الثلاثية؟',
    answer: 'دورة مهنية متقدمة وشاملة (15 ساعة تدريبية • 5 أيام • 3 ساعات يومياً • بسعر 1300 ₪ كاش، أو 800 ₪ للفرد لمجموعات 3 أشخاص فما فوق، وخيار تقسيط 2100 ₪ على 3 دفعات ميسرة بقيمة 700 ₪ للدفعة) مخصصة لاحتراف التعامل مع أجهزة الشركات وإدارة الأجهزة المتنقلة (MDM) لأجهزة Apple و Android عبر 3 مسارات: القانوني الدائم، التجاوز والتخطي السريع Bypass، والحذف الدائم غير الرسمي مع قوالب المراسلات الرسمية والكتيب الشامل.'
  },
  {
    question: 'ما هي تفاصيل دورة "التعامل مع سيرفرات فك الأقفلة وحل مشاكل الموبايل"؟',
    answer: 'دورة تدريبية عملية وتطبيقية مركزة مدتها يومان (محاضرتان • 90 دقيقة لكل يوم • بسعر 280 ₪ كاش لليومين معاً) بدون شهادة لأنها تدريب عملي تقني وربحي بحت. تشرح آلية عمل السيرفرات الرسمية (OEM) والمسربة وثغرات الـ BootROM، فك أقفال SIM و iCloud و FRP و MDM و Mi Account، مقارنة أسعار السيرفرات (Doctor SIM، Unlock Base، Cell Unlocker، Chimera، Decodeage Pro) وتطبيق عملي لإرسال طلبات فك وتجنب الاحتيال والمخاطر.'
  },
  {
    question: 'ما هي تفاصيل دورة "التعامل مع الآيكلاود وقفل الشاشة" وأسعارها؟',
    answer: 'دورة تخصصية احترافية مدتها 6 أيام (3 ساعات يومياً بمجموع 18 ساعة تدريبية مع استراحة 15 دقيقة لكل 3 ساعات). تتناول التعامل مع أجهزة أبل من الجذر، باس كود الشاشة، سحب البيانات الممكنة، فحص الملكية الشرعية وحماية الفني قانونياً، فحص أخطاء الريستور (110, 1, 2, 3, 6, 8, 11, 1011)، وتخطي الآيكلاود بشبكة وبدون شبكة، وأدوات الجلبريك. الأسعار مخفضة لفترة محدودة: قسم الآيفون 750 ₪ (بدلاً من 3000 ₪)، قسم الآيباد 450 ₪ (بدلاً من 2000 ₪)، أو الباقة المشتركة للقسمين 1000 ₪ (بدلاً من 5000 ₪).'
  },
  {
    question: 'كيف يتم التسجيل وحجز المقعد وتفعيل الاشتراك؟',
    answer: 'التسجيل وتأكيد الحجز والتفعيل يتمان مباشرة وبشكل فوري عبر الواتساب (+970 598 951 793) أو الإنستغرام (@yaz.salaqq) مع المحاضر يزن سلاق.'
  }
];
