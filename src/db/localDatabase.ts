import {
  Testimonial,
  CertificateRecord,
  CertificateRequest,
  ConsultationRequest,
  CustomCourseOrder,
  AcademyStats,
  CourseTier,
  StudentProfile,
  AttendanceRecord,
  StudentAttendanceSummary,
  AttendanceStatus,
  AttendanceSession,
  ClassSection,
  SupportTicket,
  SupportMessage,
  AcademyPost,
  SystemSettings,
  PostCategory,
  CourseExam,
  QuizQuestion,
  ExamSubmission,
  HeroVideoConfig,
  DynamicCustomLink,
  DynamicSiteFeature,
  StudentInvoice,
  PlatformAnalytics,
  CustomCoursePackage,
  DownloadItem,
  MobileAppConfig,
  CustomAppItem,
} from '../types';
import { safeJsonParse, sanitizePlainString, securityRateLimiter } from '../utils/security';

// Zeroed Initial Data
const INITIAL_REVIEWS: Testimonial[] = [];
const INITIAL_STUDENTS: StudentProfile[] = [];
const INITIAL_ATTENDANCE: AttendanceRecord[] = [];
const INITIAL_CERTIFICATES: CertificateRecord[] = [];
const INITIAL_ATTENDANCE_SESSIONS: AttendanceSession[] = [];
const INITIAL_SUPPORT_TICKETS: SupportTicket[] = [];
const INITIAL_CONSULTATIONS: ConsultationRequest[] = [];
const INITIAL_CUSTOM_ORDERS: CustomCourseOrder[] = [];

const INITIAL_EXAMS: CourseExam[] = [
  {
    id: 'exam-comprehensive-final',
    title: 'الاختبار النهائي الشامل لصيانة وبرمجة سوفت وير الموبايل',
    description: 'الاختبار التقييمي النهائي المعتمد لقياس المهارات العملية في فلاش وتخطي حمايات أجهزة Android و HyperOS و iOS وتشخيص الأعطال.',
    courseId: 'comprehensive',
    courseTitle: 'الدورة التدريبية الشاملة (Android - HyperOS - iOS)',
    section: 'all',
    durationMinutes: 25,
    passingPercentage: 70,
    isOpen: true,
    createdAt: new Date().toISOString().split('T')[0],
    rewardGrade: 'ممتاز مع مرتبة الشرف',
    questions: [
      {
        id: 'q-1',
        question: 'ما هي الخطوة الأولى الأساسية قبل إجراء أي عملية تفليش (Flashing) أو تغيير روم على أجهزة Samsung الحديثة؟',
        options: [
          'مطابقة رقم الحماية (Binary / SW REV) ومعرفة إصدار المودم',
          'عمل فورمات مباشر بدون سحب نسخة احتياطية',
          'إدخال الهاتف في وضع EDL مباشرة',
          'توصيل كابل التيست بوينت بالبطارية'
        ],
        correctAnswerIndex: 0,
        explanation: 'التحقق من رقم الـ Binary في وضع Download Mode هو الخطوة الأهم لمنع موت البوت والوقوع في مشكلة Binary Mismatch.',
        points: 20,
      },
      {
        id: 'q-2',
        question: 'في أجهزة Xiaomi و Poco بنظام HyperOS، ما هو الشرط المسبق لتفليش الرومات المعدلة أو الرومات العالمية عبر Fastboot؟',
        options: [
          'فتح البوتلودر (Bootloader Unlocked)',
          'استبدال بطارية الهاتف ببطارية جديدة',
          'وضع الجهاز في وضع DFU Mode',
          'مسح ملفات الـ NVRAM فقط'
        ],
        correctAnswerIndex: 0,
        explanation: 'تفليش رومات فاست بوت أو كاستم يتطلب فك قفل البوتلودر لتصريح كتابة أقسام النظام.',
        points: 20,
      },
      {
        id: 'q-3',
        question: 'ما هو الفرق الرئيسي بين وضع Recovery Mode ووضع DFU Mode في أجهزة iPhone و iPad؟',
        options: [
          'وضع DFU يتجاوز تحميل نظام iBoot تماماً ويتصل مباشرة بالمعالج',
          'وضع Recovery لا يمكن الخروج منه إلا بفك الجهاز',
          'وضع DFU يستخدم فقط لتغيير شاشة الهاتف',
          'لا يوجد أي فرق بين الوضعين'
        ],
        correctAnswerIndex: 0,
        explanation: 'وضع DFU (Device Firmware Upgrade) هو أعمق وضع برمجي حيث يتصل الهاتف بالحاسوب دون تحميل نواة iBoot، مما يسمح بحل أعطال التعليق الشديد واستعادة النظام.',
        points: 20,
      },
      {
        id: 'q-4',
        question: 'عند التعامل مع أجهزة ذات معالجات MediaTek (MTK) الفاقدة للبوت أو العالقة، ما هو المنفذ البرمجي المستخدم للتعرف على الهاتف؟',
        options: [
          'MTK Preloader / BROM Port (BootROM)',
          'Qualcomm HS-USB QDLoader 9008',
          'Apple Mobile Device DFU Port',
          'Intel SoC Serial Interface'
        ],
        correctAnswerIndex: 0,
        explanation: 'معالجات MTK تتواصل عبر وضع BROM أو Preloader لتجاوز حماية الـ SLA/DA والتفليش المباشر.',
        points: 20,
      },
      {
        id: 'q-5',
        question: 'ما هي وظيفة نقطة الـ (Test Point) في هواتف معالجات Qualcomm Snapdragon؟',
        options: [
          'إجبار المعالج على الدخول في وضع الطوارئ EDL 9008 للكتابة المباشرة',
          'زيادة سرعة الشحن السريع للبطارية',
          'إلغاء بصمة الشاشة تلقائياً',
          'إعادة ضبط إعدادات المصنع للـ Wi-Fi'
        ],
        correctAnswerIndex: 0,
        explanation: 'قفل نقطة التيست بوينت مع الأرضي يرسل إشارة للمعالج للدخول في وضع EDL (Emergency Download Mode 9008).',
        points: 20,
      }
    ]
  }
];

const INITIAL_EXAM_SUBMISSIONS: ExamSubmission[] = [];

const INITIAL_POSTS: AcademyPost[] = [
  {
    id: 'post-1',
    title: 'افتتاح التسجيل في دورات سوفت وير الموبايل الاحترافية',
    content: 'يسر أكاديمية تعليمنا بإشراف المحاضر يزن السلاق الإعلان عن فتح باب التسجيل للشعبات (أ، ب، ج) للدورة الشاملة وأساسيات السوفت وير. تشمل الدورة تطبيقات عملية حية على أحدث أجهزة Android و HyperOS و iOS مع دعم فني مستمر وتأكيد حضور إلكتروني.',
    category: 'إعلان هام',
    pinned: true,
    author: 'يزن السلاق',
    authorRole: 'المشرف العام والمحاضر المعتمد',
    publishedAt: new Date().toISOString().split('T')[0],
    likesCount: 0,
    tags: ['دورات', 'سوفت وير', 'فلسطين', 'تسجيل'],
  },
  {
    id: 'post-2',
    title: 'تحديثات حماية الأجهزة الحديثة وتجاوز قيود البوتلودر',
    content: 'نصيحة تقنية لجميع الطلاب والفنيين: قبل إجراء أي عملية تفليش أو تعديل نظام على أجهزة شاومي و سامسونج الجديدة، تأكد دائماً من مطابقة الـ Binary والتحقق من حالة Knox و FRP لتجنب مشاكل الموت المفاجئ للبوت.',
    category: 'نصيحة تقنية',
    pinned: false,
    author: 'يزن السلاق',
    authorRole: 'خبير برمجة وصيانة الهواتف',
    publishedAt: new Date().toISOString().split('T')[0],
    likesCount: 0,
    tags: ['Xiaomi', 'Samsung', 'FRP', 'Bootloader'],
  },
];

const INITIAL_SETTINGS: SystemSettings = {
  maintenanceMode: false,
  maintenanceTitle: 'المنصة في وضع الصيانة والتطوير الدوري',
  maintenanceMessage: 'نقوم حالياً بترقية أنظمة المنصة وتحديث السيرفرات لتقديم أفضل تجربة تدريبية. سنعود للعمل قريباً جداً.',
  maintenanceExpectedEndTime: 'خلال ساعة واحدة',
  emergencyContactPhone: '+970598951793',
  allowAdminBypass: true,
  announcementTicker: '📢 باب التسجيل مفتوح الآن في دورات صيانة سوفت وير الموبايل مع المحاضر يزن السلاق 🚀',
  showTicker: true,

  // New Dynamic & Video Settings
  heroVideo: {
    enabled: true,
    title: 'مقدمة وشرح محاور دورات سوفت وير الموبايل',
    subtitle: 'شرح تطبيقي مع المدرب يزن السلاق يوضح كيفية تشخيص أعطال السوفت وير والتطبيق العملي على الأنظمة الحديثة',
    sourceType: 'upload',
    videoData: '',
    youtubeUrl: '',
    posterImage: '',
    showInHero: true,
  },
  customSections: ['أ', 'ب', 'ج'],
  dynamicLinks: [
    {
      id: 'link-whatsapp-community',
      title: 'مجتمع طلاب وأبطال السوفت وير على واتساب',
      url: 'https://wa.me/970598951793',
      description: 'مجموعة الدعم الفني وتبادل الخبرات وحلول المشاكل المستعصية',
      category: 'whatsapp',
      isPublic: true,
    },
  ],
  dynamicFeatures: [
    {
      id: 'feat-direct-support',
      title: 'دعم فني وتوجيه مباشر في ورشتك',
      subtitle: 'مساعدة حية على أجهزتك الحقيقية',
      description: 'متابعة دورية مع الأستاذ يزن السلاق لحل أعطال الأجهزة الصعبة والتوجيه خطوة بخطوة.',
      badge: 'ميزة حصرية',
      active: true,
    },
  ],
  mobileAppsConfig: {
    showPlayStore: true,
    playStoreStatus: 'in_development',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.yazansalaq.academy',
    playStoreVersion: 'v2.4.0 (2026)',

    showMicrosoftStore: true,
    microsoftStoreStatus: 'in_development',
    microsoftStoreUrl: 'https://apps.microsoft.com/detail/yazan-software-academy',
    microsoftStoreVersion: 'v1.8.2 Windows x64',

    offerDrawerEnabled: true,
    offerText: 'احصل على خصم التسجيل 25%',
    offerTopDrawerText: 'ينتهي العرض خلال...',
    offerBottomDrawerText: '...8 ساعات متبقية',
    offerDiscountPercent: 25,
    offerCouponCode: 'YAZAN2026',
  },
  securityShieldEnabled: true,
  antiInspectEnabled: true,
};


const INITIAL_STATS: AcademyStats = {
  totalGraduates: 0,
  activeStudents: 0,
  enrolledStudents: 0,
  graduatedStudents: 0,
  repairedDevicesEstimate: 0,
  averageRating: 5.0,
  reviewsCount: 0,
  countriesCount: 0,
  supportTicketsResolved: 0,
  practicalHours: 12,
};

export const ACADEMY_STATS: AcademyStats = INITIAL_STATS;

const INITIAL_CUSTOM_PACKAGES: CustomCoursePackage[] = [
  {
    id: 'pkg-xiaomi-hyperos-mastery',
    title: 'باقة احتراف تخطي حمايات شاومي ونظام HyperOS',
    tagline: 'كورس مخصص مكثف لفك البوتلودر وحلول مشاكل NV Data و Account Lock',
    targetAudience: 'فنيو ومحلات الصيانة وأصحاب الورش',
    durationHours: 6,
    priceCash: 1200,
    priceInstallment: 1500,
    installmentMonths: 3,
    includedModules: [
      'تخطي حماية Xiaomi Account & Mi Cloud',
      'فك قفل البوتلودر للأجهزة المغلقة رسمياً',
      'إصلاح مشاكل NV Data is Corrupted والسيريال',
      'تفليش رومات الهند والرومات العالمية دون قفل الهاتف',
      'التعامل مع وضع Sideload و Fastboot و EDL',
    ],
    instructor: 'يزن السلاق',
    isPublished: true,
    enrollmentCount: 0,
    createdAt: '2026-08-01',
  },
  {
    id: 'pkg-samsung-kg-frp-mastery',
    title: 'باقة حلول حمايات Samsung الحديثة (Knox & KG Locked)',
    tagline: 'تخطي حمايات سامسونج الحديثة وإصلاح البوت وحالات الموت المفاجئ',
    targetAudience: 'المحترفون ومبرمجو الأجهزة',
    durationHours: 8,
    priceCash: 1500,
    priceInstallment: 1900,
    installmentMonths: 4,
    includedModules: [
      'تخطي حماية KG Locked لجميع هواتف سامسونج',
      'تخطي FRP Lock على آخر الحمايات والأندرويد 14/15',
      'إصلاح البوت التالف عبر ISP و Test Point',
      'تحويل الأجهزة الموجهة وتغيير CSC بدون روت',
      'التعامل مع حماية Knox Guard وتطبيقات الشركات',
    ],
    instructor: 'يزن السلاق',
    isPublished: true,
    enrollmentCount: 0,
    createdAt: '2026-08-10',
  },
  {
    id: 'pkg-ios-deep-diagnostics',
    title: 'باقة تشخيص أعطال وسوفت وير هواتف Apple iPhone & iPad',
    tagline: 'استعادة النظام وتخطي مشاكل الريستور وأخطاء iTunes و 3uTools',
    targetAudience: 'المبتدئون والمتقدمون في صيانة أجهزة آبل',
    durationHours: 6,
    priceCash: 1100,
    priceInstallment: 1400,
    installmentMonths: 3,
    includedModules: [
      'حل أخطاء التفليش (Error 4013, 9, 14, 1110)',
      'وضع DFU و Recovery الاحترافي وإنقاذ البيانات',
      'تخطي حماية شاشة القفل وتجاوز MDM Remote Management',
      'فحص كود البطارية والشاشات الأصلية وبرمجة الـ TrueTone',
      'قراءة وتشخيص اللوقات وحرارة اللوحة Panic Full Logs',
    ],
    instructor: 'يزن السلاق',
    isPublished: true,
    enrollmentCount: 0,
    createdAt: '2026-08-15',
  },
];

// Clean storage keys for v4.3 fresh start
const STORAGE_KEYS = {
  REVIEWS: 'yazan_academy_v4_reviews',
  CERTIFICATES: 'yazan_academy_v4_certificates',
  CERTIFICATE_REQUESTS: 'yazan_academy_v4_certificate_requests',
  STUDENTS: 'yazan_academy_v4_students',
  ATTENDANCE: 'yazan_academy_v4_attendance',
  ATTENDANCE_SESSIONS: 'yazan_academy_v4_attendance_sessions',
  CONSULTATIONS: 'yazan_academy_v4_consultations',
  CUSTOM_ORDERS: 'yazan_academy_v4_custom_orders',
  SUPPORT_TICKETS: 'yazan_academy_v4_support_tickets',
  POSTS: 'yazan_academy_v4_posts',
  SETTINGS: 'yazan_academy_v4_settings',
  STATS: 'yazan_academy_v4_stats',
  EXAMS: 'yazan_academy_v4_exams',
  EXAM_SUBMISSIONS: 'yazan_academy_v4_exam_submissions',
  INVOICES: 'yazan_academy_v4_invoices',
  CUSTOM_PACKAGES: 'yazan_academy_v4_custom_packages',
  ANALYTICS_EVENTS: 'yazan_academy_v4_analytics_events',
  DOWNLOADS: 'yazan_academy_v4_downloads',
  CUSTOM_APPS: 'yazan_academy_v4_custom_apps',
};

export const INITIAL_CUSTOM_APPS: CustomAppItem[] = [
  {
    id: 'app-yaz-info-system-an',
    name: 'yaz info system AN',
    arabicTitle: 'أداة فحص وتفصيل أجهزة الأندرويد الاحترافية',
    tagline: 'تطبيق فحص وتفصيل كل جزء في اجهزة الاندرويد',
    description: 'الأداة الميدانية الشاملة لفحص كافة مكونات وأجزاء أجهزة الأندرويد بدقة، وقراءة بيانات المعالج (CPU)، معالج الرسوميات (GPU)، حالة الروت، قفل البوتلودر، حساسية المستشعرات، وصحة البطارية ومواصفات النظام بدقة واحترافية عالية.',
    downloadUrl: 'https://www.mediafire.com/file/rbudlt4n916eyhs/yaz_info_system_AN_1.0.apk/file',
    version: '1.0 APK',
    fileSize: '8.5 MB',
    platform: 'android',
    packageName: 'com.yaz.infosystem.an',
    targetAndroidVersion: 'Android 5.0 - Android 15 (API 21 - 35)',
    developer: 'المحاضر يزن السلاق (Yazan Sallaq)',
    releaseDate: '2026',
    features: [
      'فحص مواصفات المعالج (CPU & SoC) والأنوية وترددات التشغيل الحية',
      'تفصيل معالج الرسوميات (GPU Renderer) وإصدار OpenGL و Vulkan',
      'فحص صحة البطارية (Health) وفولت الشحن ودرجة الحرارة وسرعة التيار',
      'قراءة أقسام النظام (System Partitions) ونواة اللينكس (Kernel)',
      'التحقق من حالة الروت (Root Status) وقفل البوتلودر وحماية SELinux',
      'فحص الشاشة ومعدل التحديث (Refresh Rate Hz) ودقة الـ DPI وتعدد اللمس',
      'اختبار الحساسات الحية: الجيروسكوب، التسارع، التقارب، ومستشعر الإضاءة',
      'معلومات شبكات الاتصال والـ Wi-Fi ومعرفات النطاق الأساسي (Baseband)',
      'واجهة عصرية خفيفة وسريعة خالية من الإعلانات المزعجة'
    ],
    downloadsCount: 1680,
    rating: 5.0,
    iconType: 'cpu',
    badge: 'تطبيق رسمي معتمد ⚡',
    isFeatured: true,
    isActive: true,
    createdAt: '2026-08-01',
  },
];

let cloudSyncTimer: any = null;
export function scheduleGlobalCloudSync(): void {
  if (typeof window === 'undefined') return;
  if (cloudSyncTimer) clearTimeout(cloudSyncTimer);
  cloudSyncTimer = setTimeout(() => {
    localDb.triggerCloudSync().catch(() => {});
  }, 100);
}

export const localDb = {
  // System Settings & Maintenance Mode
  getSettings(): SystemSettings {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      if (stored) {
        const parsed = safeJsonParse(stored, INITIAL_SETTINGS);
        // Ensure default properties exist in old storage
        return {
          ...INITIAL_SETTINGS,
          ...parsed,
          heroVideo: {
            ...INITIAL_SETTINGS.heroVideo,
            ...(parsed.heroVideo || {}),
          },
          customSections: parsed.customSections && parsed.customSections.length > 0 ? parsed.customSections : ['أ', 'ب', 'ج'],
          dynamicLinks: parsed.dynamicLinks || INITIAL_SETTINGS.dynamicLinks,
          dynamicFeatures: parsed.dynamicFeatures || INITIAL_SETTINGS.dynamicFeatures,
          mobileAppsConfig: {
            ...INITIAL_SETTINGS.mobileAppsConfig,
            ...(parsed.mobileAppsConfig || {}),
          },
        };
      }
    } catch {
      // fallback
    }
    return INITIAL_SETTINGS;
  },

  updateSettings(updates: Partial<SystemSettings>): SystemSettings {
    const current = this.getSettings();
    const updated = { ...current, ...updates };
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(updated));
      scheduleGlobalCloudSync();
    } catch {
      // ignore
    }
    return updated;
  },

  toggleMaintenanceMode(): boolean {
    const current = this.getSettings();
    const newStatus = !current.maintenanceMode;
    this.updateSettings({ maintenanceMode: newStatus });
    return newStatus;
  },

  // Dynamic Class Sections Management
  getSections(): string[] {
    const settings = this.getSettings();
    return settings.customSections && settings.customSections.length > 0 ? settings.customSections : ['أ', 'ب', 'ج'];
  },

  addSection(sectionName: string): string[] {
    const clean = sanitizePlainString(sectionName).trim();
    if (!clean) return this.getSections();
    const sections = this.getSections();
    if (!sections.includes(clean)) {
      const updated = [...sections, clean];
      this.updateSettings({ customSections: updated });
      return updated;
    }
    return sections;
  },

  deleteSection(sectionName: string): string[] {
    const sections = this.getSections();
    const updated = sections.filter((s) => s !== sectionName);
    const finalSections = updated.length > 0 ? updated : ['أ'];
    this.updateSettings({ customSections: finalSections });
    return finalSections;
  },

  // Hero Video Management
  getHeroVideo(): HeroVideoConfig {
    const settings = this.getSettings();
    return settings.heroVideo || INITIAL_SETTINGS.heroVideo;
  },

  updateHeroVideo(videoConfig: Partial<HeroVideoConfig>): HeroVideoConfig {
    const current = this.getHeroVideo();
    const updated: HeroVideoConfig = { ...current, ...videoConfig };
    this.updateSettings({ heroVideo: updated });
    return updated;
  },

  // Dynamic Site Links & Features
  getDynamicLinks(): DynamicCustomLink[] {
    const settings = this.getSettings();
    return settings.dynamicLinks || [];
  },

  saveDynamicLink(link: DynamicCustomLink): DynamicCustomLink {
    const currentLinks = this.getDynamicLinks();
    const existingIndex = currentLinks.findIndex((l) => l.id === link.id);
    let updated: DynamicCustomLink[];
    if (existingIndex >= 0) {
      updated = currentLinks.map((l) => (l.id === link.id ? link : l));
    } else {
      updated = [link, ...currentLinks];
    }
    this.updateSettings({ dynamicLinks: updated });
    return link;
  },

  deleteDynamicLink(linkId: string): boolean {
    const currentLinks = this.getDynamicLinks();
    const updated = currentLinks.filter((l) => l.id !== linkId);
    this.updateSettings({ dynamicLinks: updated });
    return true;
  },

  getDynamicFeatures(): DynamicSiteFeature[] {
    const settings = this.getSettings();
    return settings.dynamicFeatures || [];
  },

  saveDynamicFeature(feature: DynamicSiteFeature): DynamicSiteFeature {
    const current = this.getDynamicFeatures();
    const existingIndex = current.findIndex((f) => f.id === feature.id);
    let updated: DynamicSiteFeature[];
    if (existingIndex >= 0) {
      updated = current.map((f) => (f.id === feature.id ? feature : f));
    } else {
      updated = [feature, ...current];
    }
    this.updateSettings({ dynamicFeatures: updated });
    return feature;
  },

  deleteDynamicFeature(featureId: string): boolean {
    const current = this.getDynamicFeatures();
    const updated = current.filter((f) => f.id !== featureId);
    this.updateSettings({ dynamicFeatures: updated });
    return true;
  },

  // Mobile & Desktop Apps Config
  getMobileAppsConfig(): MobileAppConfig {
    const settings = this.getSettings();
    return (
      settings.mobileAppsConfig || {
        showPlayStore: true,
        playStoreStatus: 'in_development',
        playStoreUrl: 'https://play.google.com/store/apps/details?id=com.yazansalaq.academy',
        playStoreVersion: 'v2.4.0 (2026)',
        showMicrosoftStore: true,
        microsoftStoreStatus: 'in_development',
        microsoftStoreUrl: 'https://apps.microsoft.com/detail/yazan-software-academy',
        microsoftStoreVersion: 'v1.8.2 Windows x64',
        offerDrawerEnabled: true,
        offerText: 'احصل على خصم التسجيل 25%',
        offerTopDrawerText: 'ينتهي العرض خلال...',
        offerBottomDrawerText: '...8 ساعات متبقية',
        offerDiscountPercent: 25,
        offerCouponCode: 'YAZAN2026',
      }
    );
  },

  updateMobileAppsConfig(config: Partial<MobileAppConfig>): MobileAppConfig {
    const current = this.getMobileAppsConfig();
    const updated: MobileAppConfig = { ...current, ...config };
    this.updateSettings({ mobileAppsConfig: updated });
    return updated;
  },


  // Quizzes & Exams Management
  getExams(): CourseExam[] {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.EXAMS);
      if (stored) {
        const parsed = safeJsonParse<CourseExam[]>(stored, []);
        if (parsed.length > 0) return parsed;
      }
    } catch {
      // fallback
    }
    return INITIAL_EXAMS;
  },

  getExamById(examId: string): CourseExam | null {
    const exams = this.getExams();
    return exams.find((e) => e.id === examId) || null;
  },

  saveExam(examData: CourseExam): CourseExam {
    const exams = this.getExams();
    const existingIndex = exams.findIndex((e) => e.id === examData.id);
    let updated: CourseExam[];
    if (existingIndex >= 0) {
      updated = exams.map((e) => (e.id === examData.id ? examData : e));
    } else {
      updated = [examData, ...exams];
    }
    try {
      localStorage.setItem(STORAGE_KEYS.EXAMS, JSON.stringify(updated));
      scheduleGlobalCloudSync();
    } catch {
      // ignore
    }
    return examData;
  },

  deleteExam(examId: string): boolean {
    const exams = this.getExams();
    const updated = exams.filter((e) => e.id !== examId);
    try {
      localStorage.setItem(STORAGE_KEYS.EXAMS, JSON.stringify(updated));
      scheduleGlobalCloudSync();
      return true;
    } catch {
      return false;
    }
  },

  toggleExamStatus(examId: string): boolean {
    const exams = this.getExams();
    const exam = exams.find((e) => e.id === examId);
    if (!exam) return false;
    exam.isOpen = !exam.isOpen;
    this.saveExam(exam);
    return exam.isOpen;
  },

  // Exam Submissions
  getExamSubmissions(): ExamSubmission[] {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.EXAM_SUBMISSIONS);
      if (stored) {
        return safeJsonParse<ExamSubmission[]>(stored, INITIAL_EXAM_SUBMISSIONS);
      }
    } catch {
      // fallback
    }
    return INITIAL_EXAM_SUBMISSIONS;
  },

  getStudentSubmissions(studentId: string): ExamSubmission[] {
    const submissions = this.getExamSubmissions();
    return submissions.filter((s) => s.studentId === studentId);
  },

  submitExam(data: Omit<ExamSubmission, 'id' | 'submittedAt'>): ExamSubmission {
    const existing = this.getExamSubmissions();
    const now = new Date();
    
    // For failed students, retake is locked for 1 week (7 days) from the failure date
    const retakeAllowedAt = !data.passed
      ? new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString()
      : undefined;

    const newSubmission: ExamSubmission = {
      ...data,
      id: `submission-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      submittedAt: now.toISOString(),
      retakeAllowedAt,
    };

    const updated = [newSubmission, ...existing];
    try {
      localStorage.setItem(STORAGE_KEYS.EXAM_SUBMISSIONS, JSON.stringify(updated));
      scheduleGlobalCloudSync();
    } catch {
      // ignore
    }

    // If passed and student exists, update student grade and completion status
    if (newSubmission.passed) {
      const student = this.getStudentById(newSubmission.studentId) || this.findStudentByNameOrPhone(newSubmission.studentName);
      if (student) {
        const grade = newSubmission.percentage >= 90 ? 'ممتاز مع مرتبة الشرف' : newSubmission.percentage >= 80 ? 'امتياز' : 'جيد جداً مرتفع';
        this.updateStudent(student.studentId, {
          grade,
          status: 'completed',
        });
      }
    }

    return newSubmission;
  },

  resetStudentExamRetake(studentId: string, examId: string): boolean {
    const submissions = this.getExamSubmissions();
    const updated = submissions.map((s) => {
      if (s.studentId === studentId && s.examId === examId) {
        return {
          ...s,
          retakeAllowedAt: new Date(Date.now() - 10000).toISOString(), // set to past so retake unlocks immediately
        };
      }
      return s;
    });
    try {
      localStorage.setItem(STORAGE_KEYS.EXAM_SUBMISSIONS, JSON.stringify(updated));
      scheduleGlobalCloudSync();
      return true;
    } catch {
      return false;
    }
  },

  deleteSubmission(submissionId: string): boolean {
    const existing = this.getExamSubmissions();
    const updated = existing.filter((s) => s.id !== submissionId);
    try {
      localStorage.setItem(STORAGE_KEYS.EXAM_SUBMISSIONS, JSON.stringify(updated));
      scheduleGlobalCloudSync();
      return true;
    } catch {
      return false;
    }
  },

  // Stats
  getStats(): AcademyStats {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.STATS);
      if (stored) {
        return safeJsonParse(stored, INITIAL_STATS);
      }
    } catch {
      // fallback
    }
    const students = this.getStudents();
    const certs = this.getCertificates();
    const reviews = this.getReviews();
    const tickets = this.getSupportTickets();

    return {
      totalGraduates: certs.length,
      activeStudents: students.filter((s) => s.status === 'started' || s.status === 'active').length,
      enrolledStudents: students.length,
      graduatedStudents: students.filter((s) => s.status === 'completed' || s.status === 'graduated').length,
      repairedDevicesEstimate: 0,
      averageRating: reviews.length > 0 ? Number((reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)) : 5.0,
      reviewsCount: reviews.length,
      countriesCount: Array.from(new Set(students.map((s) => s.country).filter(Boolean))).length,
      supportTicketsResolved: tickets.filter((t) => t.status === 'resolved').length,
      practicalHours: 12,
    };
  },

  updateStats(newStats: Partial<AcademyStats>): AcademyStats {
    const current = this.getStats();
    const updated = { ...current, ...newStats };
    try {
      localStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(updated));
    } catch {
      // ignore
    }
    return updated;
  },

  // Students
  getStudents(): StudentProfile[] {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.STUDENTS);
      if (stored) {
        const parsed = safeJsonParse<StudentProfile[]>(stored, INITIAL_STUDENTS);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch {
      // fallback
    }
    return INITIAL_STUDENTS;
  },

  getStudentById(studentId: string): StudentProfile | undefined {
    const normalized = sanitizePlainString(studentId).toLowerCase();
    const students = this.getStudents();
    return students.find(
      (s) => s.studentId.toLowerCase() === normalized || s.id.toLowerCase() === normalized
    );
  },

  findStudentByNameOrPhone(nameOrPhone: string): StudentProfile | undefined {
    const trimmed = sanitizePlainString(nameOrPhone).toLowerCase();
    const cleanDigits = trimmed.replace(/\D/g, '');
    const students = this.getStudents();
    return students.find((s) => {
      const studentName = s.fullName.trim().toLowerCase();
      const studentPhoneClean = s.phone.replace(/\D/g, '');
      const studentIdClean = s.studentId.toLowerCase();
      return (
        studentName === trimmed ||
        studentName.includes(trimmed) ||
        (cleanDigits.length >= 7 && studentPhoneClean.includes(cleanDigits)) ||
        studentIdClean === trimmed
      );
    });
  },

  // Student Login with Brute-Force Rate Limiter & Security
  verifyStudentLogin(identifier: string, password: string): { student: StudentProfile | null; error?: string } {
    const trimmedId = sanitizePlainString(identifier).toLowerCase();
    const cleanDigits = trimmedId.replace(/\D/g, '');
    const trimmedPass = password.trim();

    if (!trimmedId || !trimmedPass) {
      return { student: null, error: 'يرجى إدخال الاسم أو رقم الهاتف وكلمة المرور.' };
    }

    // Check rate limit
    const rateCheck = securityRateLimiter.checkAttemptAllowed(trimmedId);
    if (!rateCheck.allowed) {
      return {
        student: null,
        error: `تم إيقاف المحاولات مؤقتاً لحماية الحساب. يرجى الانتظار لمدة ${rateCheck.waitSeconds || 60} ثانية ثم إعادة المحاولة.`,
      };
    }

    const students = this.getStudents();
    const student = students.find((s) => {
      const sName = s.fullName.trim().toLowerCase();
      const sPhoneClean = s.phone.replace(/\D/g, '');
      const sId = s.studentId.toLowerCase();

      const isIdentityMatch =
        sName === trimmedId ||
        sId === trimmedId ||
        (cleanDigits.length >= 7 && (sPhoneClean === cleanDigits || sPhoneClean.endsWith(cleanDigits)));

      return isIdentityMatch && s.password.trim() === trimmedPass;
    });

    if (!student) {
      const fail = securityRateLimiter.recordFailedAttempt(trimmedId);
      if (fail.locked) {
        return {
          student: null,
          error: 'تم تجاوز الحد الأقصى للمحاولات الخاطئة. تم قفل المحاولات لمدة 5 دقائق لحماية البيانات.',
        };
      }
      return {
        student: null,
        error: `بيانات الدخول غير صحيحة. متبقي لك ${fail.remainingAttempts} محاولات قبل القفل المؤقت.`,
      };
    }

    // Check if student account is banned or suspended
    if (student.isBanned || student.status === 'banned' || student.status === 'suspended') {
      const defaultBanReason = 'عليك تسديد الدفعات المتبقية خلال 4 أيام وإلا سيتم حظرك بشكل نهائي من المنصة والدورة.';
      const banTitle = student.banTitle || '⚠️ تم إيقاف وتجميد حسابك في الأكاديمية';
      const banMsg = student.banMessage || defaultBanReason;
      return {
        student: {
          ...student,
          isBanned: true,
          banTitle,
          banMessage: banMsg,
        },
        error: `${banTitle}: ${banMsg}`,
      };
    }

    securityRateLimiter.resetAttempts(trimmedId);
    return { student };
  },

  addStudent(
    studentData: Omit<StudentProfile, 'id' | 'studentId' | 'enrolledDate'> & {
      customIdNumber?: number;
      customStudentId?: string;
    }
  ): StudentProfile {
    const existing = this.getStudents();

    let idCode = '';
    if (studentData.customStudentId && studentData.customStudentId.trim()) {
      idCode = sanitizePlainString(studentData.customStudentId.trim());
    } else if (studentData.customIdNumber) {
      idCode = `STD-${String(studentData.customIdNumber).padStart(3, '0')}`;
    } else {
      let maxNum = 0;
      existing.forEach((s) => {
        const match = s.studentId.match(/(\d+)/);
        if (match) {
          const n = parseInt(match[1], 10);
          if (!isNaN(n) && n > maxNum) maxNum = n;
        }
      });
      idCode = `STD-${String(maxNum + 1).padStart(3, '0')}`;
    }

    const total = Number(studentData.totalFee) || (studentData.billingType === 'installment' ? 3800 : 3000);
    const paid = Number(studentData.paidAmount) || 0;
    const remaining = Math.max(0, total - paid);
    let payStatus: StudentProfile['paymentStatus'] = studentData.paymentStatus;
    if (!payStatus) {
      if (total > 0 && paid >= total) payStatus = 'paid';
      else if (paid > 0) payStatus = 'partial';
      else payStatus = 'pending';
    }

    const newStudent: StudentProfile = {
      ...studentData,
      fullName: sanitizePlainString(studentData.fullName),
      phone: sanitizePlainString(studentData.phone),
      id: idCode,
      studentId: idCode,
      section: studentData.section || 'أ',
      country: sanitizePlainString(studentData.country) || 'فلسطين',
      city: studentData.city ? sanitizePlainString(studentData.city) : undefined,
      enrolledDate: new Date().toISOString().split('T')[0],
      password: studentData.password ? studentData.password.trim() : '123456',
      billingType: studentData.billingType || 'cash',
      totalFee: total,
      paidAmount: paid,
      remainingAmount: remaining,
      paymentStatus: payStatus,
      installmentMonths: studentData.installmentMonths || (studentData.billingType === 'installment' ? 4 : undefined),
      monthlyInstallmentAmount: studentData.monthlyInstallmentAmount || (studentData.billingType === 'installment' && studentData.installmentMonths ? Math.round(total / (studentData.installmentMonths || 4)) : undefined),
      nextDueDate: studentData.nextDueDate,
      installmentsNotes: studentData.installmentsNotes ? sanitizePlainString(studentData.installmentsNotes) : undefined,
      status: studentData.status || 'started',
      isBanned: studentData.isBanned || studentData.status === 'banned',
      banTitle: studentData.banTitle ? sanitizePlainString(studentData.banTitle) : undefined,
      banMessage: studentData.banMessage ? sanitizePlainString(studentData.banMessage) : undefined,
      banType: studentData.banType || 'payment_overdue',
      banDeadline: studentData.banDeadline,
      graceDaysRemaining: studentData.graceDaysRemaining,
      notes: studentData.notes ? sanitizePlainString(studentData.notes) : undefined,
    };

    const updated = [newStudent, ...existing];
    try {
      localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(updated));
      scheduleGlobalCloudSync();
    } catch {
      // ignore
    }
    return newStudent;
  },

  updateStudent(studentId: string, updates: Partial<StudentProfile>): boolean {
    const existing = this.getStudents();
    const normalized = sanitizePlainString(studentId).toLowerCase();
    const updated = existing.map((s) => {
      if (s.studentId.toLowerCase() === normalized || s.id.toLowerCase() === normalized) {
        const merged = { ...s, ...updates };
        if (updates.fullName) merged.fullName = sanitizePlainString(updates.fullName);
        if (updates.phone) merged.phone = sanitizePlainString(updates.phone);
        if (updates.country) merged.country = sanitizePlainString(updates.country);
        if (updates.city) merged.city = sanitizePlainString(updates.city);
        if (updates.notes) merged.notes = sanitizePlainString(updates.notes);
        if (updates.banTitle) merged.banTitle = sanitizePlainString(updates.banTitle);
        if (updates.banMessage) merged.banMessage = sanitizePlainString(updates.banMessage);
        if (updates.installmentsNotes) merged.installmentsNotes = sanitizePlainString(updates.installmentsNotes);

        if (updates.isBanned !== undefined) {
          merged.isBanned = updates.isBanned;
          if (updates.isBanned) {
            merged.status = 'banned';
            if (!merged.banMessage) {
              merged.banMessage = 'عليك تسديد الدفعات المتبقية خلال 4 ايام والا سيتم حظرك بشكل نهائي من المنصة و الدورة';
            }
            if (!merged.banTitle) {
              merged.banTitle = 'إيقاف وتجميد الحساب لعدم سداد الدفعة';
            }
          } else if (merged.status === 'banned') {
            merged.status = 'active';
          }
        }

        if (updates.totalFee !== undefined || updates.paidAmount !== undefined) {
          const total = Number(merged.totalFee) || 0;
          const paid = Number(merged.paidAmount) || 0;
          merged.remainingAmount = Math.max(0, total - paid);
          if (total > 0 && paid >= total) merged.paymentStatus = 'paid';
          else if (paid > 0) merged.paymentStatus = 'partial';
          else merged.paymentStatus = 'pending';
        }
        return merged;
      }
      return s;
    });
    try {
      localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(updated));
      scheduleGlobalCloudSync();
      return true;
    } catch {
      return false;
    }
  },

  // Ban or Suspend a student account with custom title, message, and deadline
  banStudent(
    studentId: string, 
    banDetails: {
      banTitle?: string;
      banMessage: string;
      banType?: 'payment_overdue' | 'terms_violation' | 'temporary_hold' | 'custom';
      banDeadline?: string;
      graceDaysRemaining?: number;
    }
  ): boolean {
    return this.updateStudent(studentId, {
      isBanned: true,
      status: 'banned',
      banTitle: banDetails.banTitle || 'إيقاف وتجميد الحساب لعدم سداد الدفعة',
      banMessage: banDetails.banMessage || 'عليك تسديد الدفعات المتبقية خلال 4 ايام والا سيتم حظرك بشكل نهائي من المنصة و الدورة',
      banType: banDetails.banType || 'payment_overdue',
      banDeadline: banDetails.banDeadline,
      graceDaysRemaining: banDetails.graceDaysRemaining,
      bannedAt: new Date().toISOString(),
    });
  },

  // Unban / Reactivate a student account
  unbanStudent(studentId: string): boolean {
    return this.updateStudent(studentId, {
      isBanned: false,
      status: 'active',
      banTitle: undefined,
      banMessage: undefined,
      banDeadline: undefined,
      graceDaysRemaining: undefined,
    });
  },

  changeStudentPassword(studentId: string, newPassword: string): boolean {
    return this.updateStudent(studentId, { password: newPassword.trim() });
  },

  deleteStudent(studentId: string): boolean {
    const existing = this.getStudents();
    const normalized = sanitizePlainString(studentId).toLowerCase();
    const updated = existing.filter((s) => s.studentId.toLowerCase() !== normalized && s.id.toLowerCase() !== normalized);
    try {
      localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(updated));
      scheduleGlobalCloudSync();
      return true;
    } catch {
      return false;
    }
  },

  // Share text builder for WhatsApp / Copy
  generateStudentShareText(student: StudentProfile): string {
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://yazansallaq.com';
    const portalUrl = `${origin}?p=student`;
    const remaining = Math.max(0, (student.totalFee || 0) - (student.paidAmount || 0));

    return `🎉 مبروك تم تسجيلك وبياناتك بنجاح في منصة تعليمنا لتدريب سوفت وير الموبايل 🎓
المحاضر: يزن السلاق

📋 إليك بيانات حسابك الرسمية للدخول إلى بوابة الطالب:
👤 الاسم المسجل: ${student.fullName}
📱 رقم الهاتف: ${student.phone}
🔑 كلمة المرور: ${student.password}
🏫 الشعبة: شعبة (${student.section || 'أ'})
📚 الدورة: ${student.courseTitle}
💰 الرسوم: ${student.totalFee || 0} ₪ (المدفوع: ${student.paidAmount || 0} ₪ | المتبقي: ${remaining} ₪)
📅 تاريخ التسجيل: ${student.enrolledDate || new Date().toISOString().split('T')[0]}

🔗 رابط بوابة الطالب وتأكيد الحضور:
${portalUrl}

✨ نتمنى لك رحلة تدريبية ممتعة وموفقة!
لأي استفسار تواصل مباشرة مع المحاضر يزن السلاق: 970598951793+`;
  },

  // Attendance Sessions & Records
  getAttendanceSessions(): AttendanceSession[] {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.ATTENDANCE_SESSIONS);
      if (stored) {
        const parsed = safeJsonParse<AttendanceSession[]>(stored, INITIAL_ATTENDANCE_SESSIONS);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch {
      // fallback
    }
    return INITIAL_ATTENDANCE_SESSIONS;
  },

  getAttendanceSessionById(sessionId: string): AttendanceSession | undefined {
    const sessions = this.getAttendanceSessions();
    return sessions.find((s) => s.id === sessionId);
  },

  createAttendanceSession(data: {
    sessionNumber: number;
    sessionTitle: string;
    section: ClassSection;
    courseId: CourseTier;
    courseTitle: string;
    date?: string;
    time?: string;
  }): AttendanceSession {
    const existing = this.getAttendanceSessions();
    const now = new Date();
    const currentDate = data.date || now.toISOString().split('T')[0];
    const currentTime = data.time || now.toTimeString().slice(0, 5);

    const newSession: AttendanceSession = {
      id: `session-${Date.now()}`,
      sessionNumber: data.sessionNumber,
      sessionTitle: sanitizePlainString(data.sessionTitle),
      section: data.section,
      courseId: data.courseId,
      courseTitle: sanitizePlainString(data.courseTitle),
      date: currentDate,
      time: currentTime,
      status: 'active',
      createdAt: now.toISOString(),
      attendeeStudentIds: [],
      attendees: [],
    };

    const updated = [newSession, ...existing];
    try {
      localStorage.setItem(STORAGE_KEYS.ATTENDANCE_SESSIONS, JSON.stringify(updated));
      scheduleGlobalCloudSync();
    } catch {
      // ignore
    }
    return newSession;
  },

  closeAttendanceSession(sessionId: string): boolean {
    const existing = this.getAttendanceSessions();
    const updated = existing.map((s) => (s.id === sessionId ? { ...s, status: 'closed' as const } : s));
    try {
      localStorage.setItem(STORAGE_KEYS.ATTENDANCE_SESSIONS, JSON.stringify(updated));
      scheduleGlobalCloudSync();
      return true;
    } catch {
      return false;
    }
  },

  deleteAttendanceSession(sessionId: string): boolean {
    const existing = this.getAttendanceSessions();
    const updated = existing.filter((s) => s.id !== sessionId);
    try {
      localStorage.setItem(STORAGE_KEYS.ATTENDANCE_SESSIONS, JSON.stringify(updated));
      scheduleGlobalCloudSync();
      return true;
    } catch {
      return false;
    }
  },

  // Student Attendance Confirmation via Link / Live Session
  confirmAttendanceForStudent(
    sessionId: string,
    identifier: string,
    password: string
  ): { success: boolean; message: string; student?: StudentProfile; session?: AttendanceSession } {
    const session = this.getAttendanceSessionById(sessionId);
    if (!session) {
      return { success: false, message: 'جلسة الحضور غير موجودة أو انتهت صلاحيتها.' };
    }
    if (session.status === 'closed') {
      return { success: false, message: 'تم إغلاق تسجيل الحضور لهذه الجلسة من قِبل المدرب.' };
    }

    const loginRes = this.verifyStudentLogin(identifier, password);
    if (!loginRes.student) {
      return { success: false, message: loginRes.error || 'بيانات الدخول غير صحيحة.' };
    }
    const student = loginRes.student;

    // Check if student belongs to this section
    if (student.section && session.section && student.section !== session.section) {
      return {
        success: false,
        message: `أنت مسجل في الشعبة (${student.section})، وهذه الجلسة مخصصة لطلاب الشعبة (${session.section}). يرجى مراجعة المدرب.`,
      };
    }

    // Check if already confirmed
    if (session.attendeeStudentIds.includes(student.studentId) || session.attendeeStudentIds.includes(student.id)) {
      return { success: true, message: `أهلاً ${student.fullName}، لقد تم تسجيل حضورك مسبقاً في هذه الجلسة! ✅`, student, session };
    }

    // Add to session
    const confirmedTime = new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const newAttendee = {
      studentId: student.studentId,
      studentName: student.fullName,
      phone: student.phone,
      section: student.section,
      confirmedAt: `${session.date} ${confirmedTime}`,
    };

    const existingSessions = this.getAttendanceSessions();
    const updatedSessions = existingSessions.map((s) => {
      if (s.id === sessionId) {
        return {
          ...s,
          attendeeStudentIds: [...s.attendeeStudentIds, student.studentId],
          attendees: [...s.attendees, newAttendee],
        };
      }
      return s;
    });

    try {
      localStorage.setItem(STORAGE_KEYS.ATTENDANCE_SESSIONS, JSON.stringify(updatedSessions));
    } catch {
      // ignore
    }

    // Record in permanent log
    this.recordAttendance({
      studentId: student.studentId,
      studentName: student.fullName,
      sessionNumber: session.sessionNumber,
      sessionTitle: session.sessionTitle,
      section: session.section,
      date: session.date,
      time: session.time,
      status: 'present',
      confirmedByStudent: true,
      notes: `تم تأكيد الحضور إلكترونياً الساعة ${confirmedTime}`,
    });

    return {
      success: true,
      message: `تم تأكيد حضورك بنجاح يا ${student.fullName} في الشعبة (${session.section})! ⏱️`,
      student,
      session,
    };
  },

  getAttendanceRecords(): AttendanceRecord[] {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.ATTENDANCE);
      if (stored) {
        const parsed = safeJsonParse<AttendanceRecord[]>(stored, INITIAL_ATTENDANCE);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch {
      // fallback
    }
    return INITIAL_ATTENDANCE;
  },

  getStudentAttendance(studentId: string): StudentAttendanceSummary | null {
    const student = this.getStudentById(studentId);
    if (!student) return null;

    const allRecords = this.getAttendanceRecords();
    const normalized = student.studentId.toLowerCase();
    const history = allRecords
      .filter((r) => r.studentId.toLowerCase() === normalized)
      .sort((a, b) => a.sessionNumber - b.sessionNumber);

    const totalSessions = history.length;
    const attendedSessions = history.filter((r) => r.status === 'present').length;
    const absentSessions = history.filter((r) => r.status === 'absent').length;
    const excusedSessions = history.filter((r) => r.status === 'excused').length;
    const lateSessions = history.filter((r) => r.status === 'late').length;

    const effectiveAttended = attendedSessions + lateSessions * 0.8 + excusedSessions * 0.5;
    const attendanceRate = totalSessions > 0 ? Math.round((effectiveAttended / totalSessions) * 100) : 100;

    return {
      studentId: student.studentId,
      studentName: student.fullName,
      courseTitle: student.courseTitle,
      totalSessions,
      attendedSessions,
      absentSessions,
      excusedSessions,
      lateSessions,
      attendanceRate,
      records: history,
      history: history,
    };
  },

  recordAttendance(record: Omit<AttendanceRecord, 'id'>): AttendanceRecord {
    const existing = this.getAttendanceRecords();
    const newRecord: AttendanceRecord = {
      ...record,
      studentName: record.studentName ? sanitizePlainString(record.studentName) : undefined,
      sessionTitle: sanitizePlainString(record.sessionTitle),
      notes: record.notes ? sanitizePlainString(record.notes) : undefined,
      id: `att-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`,
    };
    const updated = [...existing, newRecord];
    try {
      localStorage.setItem(STORAGE_KEYS.ATTENDANCE, JSON.stringify(updated));
    } catch {
      // ignore
    }
    return newRecord;
  },

  updateAttendanceRecord(id: string, status: AttendanceStatus, notes?: string): boolean {
    const existing = this.getAttendanceRecords();
    const updated = existing.map((r) => (r.id === id ? { ...r, status, notes: notes !== undefined ? sanitizePlainString(notes) : r.notes } : r));
    try {
      localStorage.setItem(STORAGE_KEYS.ATTENDANCE, JSON.stringify(updated));
      return true;
    } catch {
      return false;
    }
  },

  deleteAttendanceRecord(id: string): boolean {
    const existing = this.getAttendanceRecords();
    const updated = existing.filter((r) => r.id !== id);
    try {
      localStorage.setItem(STORAGE_KEYS.ATTENDANCE, JSON.stringify(updated));
      return true;
    } catch {
      return false;
    }
  },

  // Certificate Requests Management
  getCertificateRequests(): CertificateRequest[] {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.CERTIFICATE_REQUESTS);
      if (stored) {
        const parsed = safeJsonParse<CertificateRequest[]>(stored, []);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch {
      // fallback
    }
    return [];
  },

  getStudentCertificateRequest(studentId: string): CertificateRequest | undefined {
    const requests = this.getCertificateRequests();
    const trimmed = sanitizePlainString(studentId).toLowerCase();
    return requests.find((r) => r.studentId.toLowerCase() === trimmed);
  },

  createCertificateRequest(data: {
    studentId: string;
    studentName: string;
    studentPhone: string;
    studentCountry: string;
    studentCity?: string;
    courseId: CourseTier | string;
    courseTitle: string;
    examSubmissionId?: string;
    percentageScore: number;
    grade: string;
    deliveryType: 'digital_pdf' | 'printed_hardcopy';
    deliveryAddress?: string;
    deliveryCity?: string;
    deliveryNotes?: string;
  }): CertificateRequest {
    const existing = this.getCertificateRequests();
    
    // Check if request already exists for this student
    const existingReq = existing.find((r) => r.studentId.toLowerCase() === data.studentId.toLowerCase());
    const price = data.deliveryType === 'printed_hardcopy' ? 120 : 0;
    
    const newRequest: CertificateRequest = {
      id: existingReq ? existingReq.id : `cert-req-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      studentId: sanitizePlainString(data.studentId),
      studentName: sanitizePlainString(data.studentName),
      studentPhone: sanitizePlainString(data.studentPhone),
      studentCountry: sanitizePlainString(data.studentCountry) || 'فلسطين',
      studentCity: data.studentCity ? sanitizePlainString(data.studentCity) : undefined,
      courseId: data.courseId,
      courseTitle: sanitizePlainString(data.courseTitle),
      examSubmissionId: data.examSubmissionId,
      percentageScore: data.percentageScore,
      grade: sanitizePlainString(data.grade),
      deliveryType: data.deliveryType,
      deliveryAddress: data.deliveryAddress ? sanitizePlainString(data.deliveryAddress) : undefined,
      deliveryCity: data.deliveryCity ? sanitizePlainString(data.deliveryCity) : undefined,
      deliveryNotes: data.deliveryNotes ? sanitizePlainString(data.deliveryNotes) : undefined,
      price,
      currency: 'ILS',
      status: 'pending_approval',
      requestedAt: new Date().toISOString(),
    };

    const updated = existingReq
      ? existing.map((r) => (r.id === newRequest.id ? newRequest : r))
      : [newRequest, ...existing];

    try {
      localStorage.setItem(STORAGE_KEYS.CERTIFICATE_REQUESTS, JSON.stringify(updated));
    } catch {
      // ignore
    }

    return newRequest;
  },

  approveCertificateRequest(requestId: string, adminNotes?: string): { success: boolean; certificate?: CertificateRecord; message: string } {
    const requests = this.getCertificateRequests();
    const req = requests.find((r) => r.id === requestId);
    if (!req) {
      return { success: false, message: 'طلب الشهادة غير موجود.' };
    }

    const cert = this.generateStudentCertificate({
      studentName: req.studentName,
      courseId: req.courseId as CourseTier,
      courseTitle: req.courseTitle,
      studentCountry: req.studentCountry,
      grade: req.grade as any,
      percentageScore: req.percentageScore,
      deliveryType: req.deliveryType,
      deliveryAddress: req.deliveryAddress,
      deliveryCity: req.deliveryCity,
      deliveryPhone: req.studentPhone,
      deliveryFee: req.price,
    });

    const updatedRequests = requests.map((r) => {
      if (r.id === requestId) {
        return {
          ...r,
          status: 'approved' as const,
          approvedAt: new Date().toISOString(),
          generatedCertificateCode: cert.certificateCode,
          adminNotes: adminNotes ? sanitizePlainString(adminNotes) : undefined,
        };
      }
      return r;
    });

    try {
      localStorage.setItem(STORAGE_KEYS.CERTIFICATE_REQUESTS, JSON.stringify(updatedRequests));
    } catch {
      // ignore
    }

    return { success: true, certificate: cert, message: 'تم اعتماد الشهادة بنجاح وتوليد كود التوثيق الرسمي.' };
  },

  rejectCertificateRequest(requestId: string, adminNotes?: string): boolean {
    const requests = this.getCertificateRequests();
    const updated = requests.map((r) => {
      if (r.id === requestId) {
        return {
          ...r,
          status: 'rejected' as const,
          adminNotes: adminNotes ? sanitizePlainString(adminNotes) : undefined,
        };
      }
      return r;
    });
    try {
      localStorage.setItem(STORAGE_KEYS.CERTIFICATE_REQUESTS, JSON.stringify(updated));
      return true;
    } catch {
      return false;
    }
  },

  updateCertificateRequestDelivery(requestId: string, status: CertificateRequest['status']): boolean {
    const requests = this.getCertificateRequests();
    const updated = requests.map((r) => (r.id === requestId ? { ...r, status } : r));
    try {
      localStorage.setItem(STORAGE_KEYS.CERTIFICATE_REQUESTS, JSON.stringify(updated));
      return true;
    } catch {
      return false;
    }
  },

  // Certificates
  getCertificates(): CertificateRecord[] {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.CERTIFICATES);
      if (stored) {
        const parsed = safeJsonParse<CertificateRecord[]>(stored, INITIAL_CERTIFICATES);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch {
      // fallback
    }
    return INITIAL_CERTIFICATES;
  },

  findCertificateByCode(code: string): CertificateRecord | undefined {
    const trimmed = sanitizePlainString(code).toLowerCase();
    const certs = this.getCertificates();
    return certs.find(
      (c) =>
        c.certificateCode.toLowerCase() === trimmed ||
        c.studentId.toLowerCase() === trimmed ||
        c.studentName.toLowerCase().includes(trimmed)
    );
  },

  generateStudentCertificate(data: {
    studentName: string;
    courseId: CourseTier | string;
    courseTitle: string;
    studentCountry: string;
    grade?: 'ممتاز مع مرتبة الشرف' | 'امتياز' | 'جيد جداً مرتفع' | string;
    percentageScore?: number;
    deliveryType?: 'digital_pdf' | 'printed_hardcopy';
    deliveryAddress?: string;
    deliveryCity?: string;
    deliveryPhone?: string;
    deliveryFee?: number;
    customCode?: string;
    issueDate?: string;
  }): CertificateRecord {
    const existing = this.getCertificates();
    const isComprehensive = data.courseId === 'comprehensive' || data.courseTitle.includes('الشاملة');
    const isNetworkUnlock = data.courseId === 'network-unlock' || data.courseTitle.includes('قفل شبكة');
    const prefix = isComprehensive ? 'YSM-CMP' : isNetworkUnlock ? 'YSM-NET' : 'YSM';

    // Check if certificate already exists
    const normalizedName = sanitizePlainString(data.studentName).toLowerCase();
    const existingCert = existing.find(
      (c) => c.studentName.toLowerCase() === normalizedName && c.courseId === data.courseId
    );

    if (existingCert) {
      const updated = existing.map((c) => {
        if (c.id === existingCert.id) {
          return {
            ...c,
            percentageScore: data.percentageScore !== undefined ? data.percentageScore : c.percentageScore,
            deliveryType: data.deliveryType || c.deliveryType,
            deliveryAddress: data.deliveryAddress || c.deliveryAddress,
            deliveryCity: data.deliveryCity || c.deliveryCity,
            deliveryPhone: data.deliveryPhone || c.deliveryPhone,
            deliveryFee: data.deliveryFee !== undefined ? data.deliveryFee : c.deliveryFee,
            isApprovedByAdmin: true,
            approvedAt: new Date().toISOString(),
          };
        }
        return c;
      });
      try {
        localStorage.setItem(STORAGE_KEYS.CERTIFICATES, JSON.stringify(updated));
      } catch {}
      return updated.find((c) => c.id === existingCert.id)!;
    }

    // Generate certificate code based on student ID / name hash
    // Format: YSM-XXX where XXX is derived from student name
    const nameHash = sanitizePlainString(data.studentName)
      .split(' ')
      .map(word => word.charCodeAt(0))
      .reduce((acc, val) => acc + val, 0);
    const certCode = `YSM-${String(nameHash % 900 + 100).padStart(3, '0')}`;

    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://yazansallaq.com';
    const verifyUrl = `${origin}/?cert=${certCode}`;

    const newCert: CertificateRecord = {
      id: `cert-${Date.now()}`,
      certificateCode: certCode,
      studentId: certCode,
      studentName: sanitizePlainString(data.studentName),
      courseId: data.courseId,
      trackId: data.courseId,
      courseTitle: sanitizePlainString(data.courseTitle),
      issueDate: data.issueDate || new Date().toISOString().split('T')[0],
      grade: data.grade || 'ممتاز مع مرتبة الشرف',
      percentageScore: data.percentageScore,
      deliveryType: data.deliveryType || 'digital_pdf',
      deliveryAddress: data.deliveryAddress ? sanitizePlainString(data.deliveryAddress) : undefined,
      deliveryCity: data.deliveryCity ? sanitizePlainString(data.deliveryCity) : undefined,
      deliveryPhone: data.deliveryPhone ? sanitizePlainString(data.deliveryPhone) : undefined,
      deliveryFee: data.deliveryFee,
      instructor: 'يزن السلاق (Yazan Al-Salaq)',
      studentCountry: sanitizePlainString(data.studentCountry) || 'فلسطين',
      trainingHours: isNetworkUnlock ? 8 : isComprehensive ? 45 : 12,
      lecturesCount: isNetworkUnlock ? 4 : isComprehensive ? 18 : 6,
      totalHours: isNetworkUnlock ? 8 : isComprehensive ? 45 : 12,
      totalLectures: isNetworkUnlock ? 4 : isComprehensive ? 18 : 6,
      systemsCovered: 'Android - HyperOS - iOS & All SoC Processors',
      credentialQr: `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(verifyUrl)}`,
      isApprovedByAdmin: true,
      approvedAt: new Date().toISOString(),
    };

    const updated = [newCert, ...existing];
    try {
      localStorage.setItem(STORAGE_KEYS.CERTIFICATES, JSON.stringify(updated));
    } catch {
      // ignore
    }

    // Sync student profile if matching name
    const student = this.findStudentByNameOrPhone(data.studentName);
    if (student) {
      this.updateStudent(student.studentId, {
        certificateCode: certCode,
        status: 'graduated',
        grade: (data.grade as any) || 'ممتاز مع مرتبة الشرف',
        graduationDate: data.issueDate || new Date().toISOString().split('T')[0],
      });
    }

    this.triggerCloudSync();
    return newCert;
  },

  // Direct Generation & Attachment to Student Profile
  generateAndAttachStudentCertificate(data: {
    studentId?: string;
    studentName: string;
    courseId: CourseTier | string;
    courseTitle: string;
    startDate?: string;
    completionDate?: string;
    issueDate?: string;
    grade?: string;
    percentageScore?: number;
    customCode?: string;
    studentCountry?: string;
    certificateImageUrl?: string;
    trainingHours?: number;
    lecturesCount?: number;
  }): CertificateRecord {
    const existingCerts = this.getCertificates();
    const isComprehensive = data.courseId === 'comprehensive' || data.courseTitle.includes('الشاملة');
    const isNetworkUnlock = data.courseId === 'network-unlock' || data.courseTitle.includes('قفل شبكة');

    // Determine final certificate code
    let certCode = data.customCode ? sanitizePlainString(data.customCode).trim() : '';
    if (!certCode) {
      if (data.studentId && data.studentId.startsWith('YSM-')) {
        certCode = data.studentId;
      } else {
        const nameHash = sanitizePlainString(data.studentName)
          .split(' ')
          .map((word) => word.charCodeAt(0))
          .reduce((acc, val) => acc + val, 0);
        certCode = `YSM-${String((nameHash % 900) + 100).padStart(3, '0')}`;
      }
    }

    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://yazansallaq.com';
    const verifyUrl = `${origin}/?cert=${certCode}`;

    const newCert: CertificateRecord = {
      id: `cert-${Date.now()}`,
      certificateCode: certCode,
      studentId: data.studentId || certCode,
      studentName: sanitizePlainString(data.studentName),
      courseId: data.courseId,
      trackId: data.courseId,
      courseTitle: sanitizePlainString(data.courseTitle),
      issueDate: data.issueDate || new Date().toISOString().split('T')[0],
      startDate: data.startDate,
      completionDate: data.completionDate,
      grade: data.grade || 'ممتاز مع مرتبة الشرف',
      percentageScore: data.percentageScore || 95,
      certificateImageUrl: data.certificateImageUrl,
      deliveryType: 'digital_pdf',
      instructor: 'يزن السلاق (Yazan Al-Salaq)',
      studentCountry: sanitizePlainString(data.studentCountry) || 'فلسطين',
      trainingHours: data.trainingHours || (isNetworkUnlock ? 8 : isComprehensive ? 45 : 12),
      lecturesCount: data.lecturesCount || (isNetworkUnlock ? 4 : isComprehensive ? 18 : 6),
      totalHours: data.trainingHours || (isNetworkUnlock ? 8 : isComprehensive ? 45 : 12),
      totalLectures: data.lecturesCount || (isNetworkUnlock ? 4 : isComprehensive ? 18 : 6),
      systemsCovered: 'Android - HyperOS - iOS & All SoC Processors',
      credentialQr: `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(verifyUrl)}`,
      isApprovedByAdmin: true,
      approvedAt: new Date().toISOString(),
    };

    // Filter out existing certificate with the same code or same student name/course
    const filtered = existingCerts.filter(
      (c) => c.certificateCode.toLowerCase() !== certCode.toLowerCase() &&
             !(c.studentName.toLowerCase() === newCert.studentName.toLowerCase() && c.courseId === newCert.courseId)
    );
    const updated = [newCert, ...filtered];

    try {
      localStorage.setItem(STORAGE_KEYS.CERTIFICATES, JSON.stringify(updated));
    } catch {}

    // Update target student profile immediately
    const student = data.studentId
      ? this.getStudentById(data.studentId)
      : this.findStudentByNameOrPhone(data.studentName);

    if (student) {
      this.updateStudent(student.studentId, {
        certificateCode: certCode,
        status: 'graduated',
        grade: (data.grade as any) || 'ممتاز مع مرتبة الشرف',
        graduationDate: data.completionDate || data.issueDate || new Date().toISOString().split('T')[0],
        startDate: data.startDate || student.startDate,
        certificateImageUrl: data.certificateImageUrl || student.certificateImageUrl,
      });
    }

    this.triggerCloudSync();
    return newCert;
  },

  deleteCertificate(id: string): boolean {
    const existing = this.getCertificates();
    const updated = existing.filter((c) => c.id !== id);
    try {
      localStorage.setItem(STORAGE_KEYS.CERTIFICATES, JSON.stringify(updated));
      this.triggerCloudSync();
      return true;
    } catch {
      return false;
    }
  },

  // -------------------------------------------------------------
  // CLOUD DATABASE & CROSS-DEVICE SYNCHRONIZATION ENGINE
  // -------------------------------------------------------------
  getAllDatabaseSnapshot(): Record<string, any> {
    const snapshot: Record<string, any> = {};
    Object.entries(STORAGE_KEYS).forEach(([name, key]) => {
      try {
        const item = localStorage.getItem(key);
        if (item) {
          snapshot[name] = JSON.parse(item);
        }
      } catch {}
    });
    return snapshot;
  },

  loadDatabaseSnapshot(snapshot: Record<string, any>): void {
    if (!snapshot || typeof snapshot !== 'object') return;
    Object.entries(STORAGE_KEYS).forEach(([name, key]) => {
      if (snapshot[name] !== undefined) {
        try {
          localStorage.setItem(key, JSON.stringify(snapshot[name]));
        } catch {}
      }
    });
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('yazan-cloud-db-updated'));
    }
  },

  async triggerCloudSync(): Promise<{ success: boolean; message: string }> {
    if (typeof window === 'undefined') return { success: false, message: 'SSR environment' };
    try {
      const snapshot = this.getAllDatabaseSnapshot();
      const res = await fetch('/api/db', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(snapshot),
      });
      if (res.ok) {
        return { success: true, message: 'تمت المزامنة السحابية بنجاح' };
      }
    } catch {
      // Offline fallback
    }
    return { success: false, message: 'حفظ محلي (سيتم المزامنة عند الاتصال)' };
  },

  async syncWithCloudBackend(): Promise<{ success: boolean; message: string; updated?: boolean }> {
    if (typeof window === 'undefined') return { success: false, message: 'SSR' };
    try {
      // 1. Pull latest data from shared cloud
      const getRes = await fetch('/api/db', { method: 'GET' });
      if (getRes.ok) {
        const json = await getRes.json();
        if (json.success && json.data && Object.keys(json.data).length > 0) {
          this.loadDatabaseSnapshot(json.data);
          return { success: true, message: 'تم استرداد وتحديث البيانات من السيرفر السحابي المشترك', updated: true };
        }
      }

      // If server was empty, push current snapshot
      const pushRes = await this.triggerCloudSync();
      return pushRes;
    } catch (e: any) {
      return { success: false, message: e?.message || 'تعذر الاتصال بالسيرفر' };
    }
  },

  // Academy Posts / Blog / Announcements
  getPosts(): AcademyPost[] {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.POSTS);
      if (stored) {
        const parsed = safeJsonParse<AcademyPost[]>(stored, INITIAL_POSTS);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch {
      // fallback
    }
    return INITIAL_POSTS;
  },

  getPostById(id: string): AcademyPost | undefined {
    const posts = this.getPosts();
    return posts.find((p) => p.id === id);
  },

  addPost(data: Omit<AcademyPost, 'id' | 'publishedAt' | 'likesCount'>): AcademyPost {
    const existing = this.getPosts();
    const newPost: AcademyPost = {
      ...data,
      id: `post-${Date.now()}`,
      title: sanitizePlainString(data.title),
      content: sanitizePlainString(data.content),
      category: data.category || 'إعلان هام',
      author: sanitizePlainString(data.author) || 'يزن السلاق',
      authorRole: data.authorRole ? sanitizePlainString(data.authorRole) : 'المشرف العام',
      publishedAt: new Date().toISOString().split('T')[0],
      likesCount: 0,
      tags: data.tags?.map((t) => sanitizePlainString(t)).filter(Boolean) || [],
      pinned: data.pinned || false,
    };
    const updated = [newPost, ...existing];
    try {
      localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(updated));
      scheduleGlobalCloudSync();
    } catch {
      // ignore
    }
    return newPost;
  },

  updatePost(id: string, updates: Partial<AcademyPost>): boolean {
    const existing = this.getPosts();
    const updated = existing.map((p) => {
      if (p.id === id) {
        return {
          ...p,
          ...updates,
          title: updates.title ? sanitizePlainString(updates.title) : p.title,
          content: updates.content ? sanitizePlainString(updates.content) : p.content,
        };
      }
      return p;
    });
    try {
      localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(updated));
      scheduleGlobalCloudSync();
      return true;
    } catch {
      return false;
    }
  },

  togglePinPost(id: string): boolean {
    const existing = this.getPosts();
    const updated = existing.map((p) => (p.id === id ? { ...p, pinned: !p.pinned } : p));
    try {
      localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(updated));
      scheduleGlobalCloudSync();
      return true;
    } catch {
      return false;
    }
  },

  likePost(id: string): number {
    const existing = this.getPosts();
    let newCount = 0;
    const updated = existing.map((p) => {
      if (p.id === id) {
        newCount = (p.likesCount || 0) + 1;
        return { ...p, likesCount: newCount };
      }
      return p;
    });
    try {
      localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(updated));
      scheduleGlobalCloudSync();
    } catch {
      // ignore
    }
    return newCount;
  },

  deletePost(id: string): boolean {
    const existing = this.getPosts();
    const updated = existing.filter((p) => p.id !== id);
    try {
      localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(updated));
      scheduleGlobalCloudSync();
      return true;
    } catch {
      return false;
    }
  },

  // Reviews
  getReviews(): Testimonial[] {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.REVIEWS);
      if (stored) {
        const parsed = safeJsonParse<Testimonial[]>(stored, INITIAL_REVIEWS);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch {
      // fallback
    }
    return INITIAL_REVIEWS;
  },

  addReview(review: Omit<Testimonial, 'id' | 'date' | 'verified'> & { verified?: boolean }): Testimonial {
    const existing = this.getReviews();
    const newReview: Testimonial = {
      ...review,
      name: sanitizePlainString(review.name),
      comment: sanitizePlainString(review.comment),
      location: review.location ? sanitizePlainString(review.location) : undefined,
      city: review.city ? sanitizePlainString(review.city) : undefined,
      country: review.country ? sanitizePlainString(review.country) : undefined,
      id: `rev-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      verified: review.verified !== undefined ? review.verified : true,
    };
    const updated = [newReview, ...existing];
    try {
      localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(updated));
      scheduleGlobalCloudSync();
    } catch {
      // ignore
    }
    return newReview;
  },

  deleteReview(id: string): boolean {
    const existing = this.getReviews();
    const updated = existing.filter((r) => r.id !== id);
    try {
      localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(updated));
      scheduleGlobalCloudSync();
      return true;
    } catch {
      return false;
    }
  },

  toggleReviewVerification(id: string): boolean {
    const existing = this.getReviews();
    const updated = existing.map((r) => (r.id === id ? { ...r, verified: !r.verified } : r));
    try {
      localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(updated));
      scheduleGlobalCloudSync();
      return true;
    } catch {
      return false;
    }
  },

  // Consultations
  getConsultations(): ConsultationRequest[] {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.CONSULTATIONS);
      if (stored) {
        return safeJsonParse(stored, INITIAL_CONSULTATIONS);
      }
    } catch {
      // ignore
    }
    return INITIAL_CONSULTATIONS;
  },

  saveConsultation(req: Omit<ConsultationRequest, 'id' | 'createdAt' | 'status'>): ConsultationRequest {
    const existing = this.getConsultations();
    const newRecord: ConsultationRequest = {
      ...req,
      fullName: sanitizePlainString(req.fullName),
      phone: sanitizePlainString(req.phone),
      country: sanitizePlainString(req.country),
      city: req.city ? sanitizePlainString(req.city) : undefined,
      details: req.details ? sanitizePlainString(req.details) : undefined,
      notes: req.notes ? sanitizePlainString(req.notes) : undefined,
      id: `cons-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'pending',
    };
    const updated = [newRecord, ...existing];
    try {
      localStorage.setItem(STORAGE_KEYS.CONSULTATIONS, JSON.stringify(updated));
      scheduleGlobalCloudSync();
    } catch {
      // ignore
    }
    return newRecord;
  },

  updateConsultationStatus(id: string, status: 'pending' | 'contacted'): boolean {
    const existing = this.getConsultations();
    const updated = existing.map((c) => (c.id === id ? { ...c, status } : c));
    try {
      localStorage.setItem(STORAGE_KEYS.CONSULTATIONS, JSON.stringify(updated));
      scheduleGlobalCloudSync();
      return true;
    } catch {
      return false;
    }
  },

  deleteConsultation(id: string): boolean {
    const existing = this.getConsultations();
    const updated = existing.filter((c) => c.id !== id);
    try {
      localStorage.setItem(STORAGE_KEYS.CONSULTATIONS, JSON.stringify(updated));
      scheduleGlobalCloudSync();
      return true;
    } catch {
      return false;
    }
  },

  // Custom Orders
  getCustomOrders(): CustomCourseOrder[] {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.CUSTOM_ORDERS);
      if (stored) {
        return safeJsonParse(stored, INITIAL_CUSTOM_ORDERS);
      }
    } catch {
      // ignore
    }
    return INITIAL_CUSTOM_ORDERS;
  },

  saveCustomOrder(order: Omit<CustomCourseOrder, 'id' | 'createdAt' | 'status'>): CustomCourseOrder {
    const existing = this.getCustomOrders();
    const newRecord: CustomCourseOrder = {
      ...order,
      fullName: order.fullName ? sanitizePlainString(order.fullName) : undefined,
      clientName: order.clientName ? sanitizePlainString(order.clientName) : undefined,
      phone: sanitizePlainString(order.phone),
      country: sanitizePlainString(order.country),
      city: order.city ? sanitizePlainString(order.city) : undefined,
      shopOrWorkshopName: order.shopOrWorkshopName ? sanitizePlainString(order.shopOrWorkshopName) : undefined,
      notes: order.notes ? sanitizePlainString(order.notes) : undefined,
      id: `order-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'new',
    };
    const updated = [newRecord, ...existing];
    try {
      localStorage.setItem(STORAGE_KEYS.CUSTOM_ORDERS, JSON.stringify(updated));
      scheduleGlobalCloudSync();
    } catch {
      // ignore
    }
    return newRecord;
  },

  updateCustomOrderStatus(id: string, status: 'new' | 'reviewed'): boolean {
    const existing = this.getCustomOrders();
    const updated = existing.map((o) => (o.id === id ? { ...o, status } : o));
    try {
      localStorage.setItem(STORAGE_KEYS.CUSTOM_ORDERS, JSON.stringify(updated));
      scheduleGlobalCloudSync();
      return true;
    } catch {
      return false;
    }
  },

  deleteCustomOrder(id: string): boolean {
    const existing = this.getCustomOrders();
    const updated = existing.filter((o) => o.id !== id);
    try {
      localStorage.setItem(STORAGE_KEYS.CUSTOM_ORDERS, JSON.stringify(updated));
      scheduleGlobalCloudSync();
      return true;
    } catch {
      return false;
    }
  },

  // Support Tickets
  getSupportTickets(): SupportTicket[] {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.SUPPORT_TICKETS);
      if (stored) {
        const parsed = safeJsonParse<SupportTicket[]>(stored, INITIAL_SUPPORT_TICKETS);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch {
      // fallback
    }
    return INITIAL_SUPPORT_TICKETS;
  },

  getTicketById(ticketIdOrNumber: string): SupportTicket | undefined {
    const normalized = sanitizePlainString(ticketIdOrNumber).toLowerCase();
    const tickets = this.getSupportTickets();
    return tickets.find((t) => t.id.toLowerCase() === normalized || t.ticketNumber.toLowerCase() === normalized);
  },

  createSupportTicket(
    data: Omit<SupportTicket, 'id' | 'ticketNumber' | 'createdAt' | 'updatedAt' | 'messages' | 'status'> & {
      initialMessage: string;
    }
  ): SupportTicket {
    const existing = this.getSupportTickets();
    const ticketNum = `TIK-${Math.floor(1000 + Math.random() * 9000)}`;
    const now = new Date().toISOString();

    const newTicket: SupportTicket = {
      ...data,
      userFullName: sanitizePlainString(data.userFullName),
      userPhone: sanitizePlainString(data.userPhone),
      subject: sanitizePlainString(data.subject),
      id: `ticket-${Date.now()}`,
      ticketNumber: ticketNum,
      status: 'open',
      createdAt: now,
      updatedAt: now,
      messages: [
        {
          id: `msg-${Date.now()}`,
          sender: 'user',
          senderName: sanitizePlainString(data.userFullName),
          message: sanitizePlainString(data.initialMessage),
          timestamp: now,
        },
      ],
    };

    const updated = [newTicket, ...existing];
    try {
      localStorage.setItem(STORAGE_KEYS.SUPPORT_TICKETS, JSON.stringify(updated));
      scheduleGlobalCloudSync();
    } catch {
      // ignore
    }
    return newTicket;
  },

  addMessageToTicket(
    ticketId: string,
    sender: 'user' | 'admin',
    senderName: string,
    message: string
  ): SupportTicket | null {
    const existing = this.getSupportTickets();
    const ticket = existing.find((t) => t.id === ticketId || t.ticketNumber === ticketId);
    if (!ticket) return null;

    const newMessage: SupportMessage = {
      id: `msg-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`,
      sender,
      senderName: sanitizePlainString(senderName),
      message: sanitizePlainString(message),
      timestamp: new Date().toISOString(),
    };

    const updatedTicket: SupportTicket = {
      ...ticket,
      updatedAt: new Date().toISOString(),
      status: sender === 'admin' ? (ticket.status === 'open' ? 'in_progress' : ticket.status) : 'open',
      messages: [...ticket.messages, newMessage],
    };

    const updated = existing.map((t) => (t.id === ticket.id ? updatedTicket : t));
    try {
      localStorage.setItem(STORAGE_KEYS.SUPPORT_TICKETS, JSON.stringify(updated));
      scheduleGlobalCloudSync();
    } catch {
      // ignore
    }
    return updatedTicket;
  },

  updateTicketStatus(ticketId: string, status: 'open' | 'in_progress' | 'resolved' | 'closed'): boolean {
    const existing = this.getSupportTickets();
    const updated = existing.map((t) =>
      t.id === ticketId || t.ticketNumber === ticketId ? { ...t, status, updatedAt: new Date().toISOString() } : t
    );
    try {
      localStorage.setItem(STORAGE_KEYS.SUPPORT_TICKETS, JSON.stringify(updated));
      scheduleGlobalCloudSync();
      return true;
    } catch {
      return false;
    }
  },

  deleteTicket(ticketId: string): boolean {
    const existing = this.getSupportTickets();
    const updated = existing.filter((t) => t.id !== ticketId && t.ticketNumber !== ticketId);
    try {
      localStorage.setItem(STORAGE_KEYS.SUPPORT_TICKETS, JSON.stringify(updated));
      scheduleGlobalCloudSync();
      return true;
    } catch {
      return false;
    }
  },

  // Export / Import
  exportFullDatabaseJSON(): string {
    const dump = {
      version: '4.3',
      exportedAt: new Date().toISOString(),
      instructor: 'يزن السلاق',
      settings: this.getSettings(),
      stats: this.getStats(),
      students: this.getStudents(),
      attendance: this.getAttendanceRecords(),
      attendanceSessions: this.getAttendanceSessions(),
      exams: this.getExams(),
      examSubmissions: this.getExamSubmissions(),
      posts: this.getPosts(),
      reviews: this.getReviews(),
      certificates: this.getCertificates(),
      consultations: this.getConsultations(),
      customOrders: this.getCustomOrders(),
      supportTickets: this.getSupportTickets(),
    };
    return JSON.stringify(dump, null, 2);
  },

  importDatabaseJSON(jsonString: string): boolean {
    try {
      const data = safeJsonParse<any>(jsonString, null);
      if (!data) return false;

      if (data.students && Array.isArray(data.students)) {
        localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(data.students));
      }
      if (data.attendance && Array.isArray(data.attendance)) {
        localStorage.setItem(STORAGE_KEYS.ATTENDANCE, JSON.stringify(data.attendance));
      }
      if (data.attendanceSessions && Array.isArray(data.attendanceSessions)) {
        localStorage.setItem(STORAGE_KEYS.ATTENDANCE_SESSIONS, JSON.stringify(data.attendanceSessions));
      }
      if (data.exams && Array.isArray(data.exams)) {
        localStorage.setItem(STORAGE_KEYS.EXAMS, JSON.stringify(data.exams));
      }
      if (data.examSubmissions && Array.isArray(data.examSubmissions)) {
        localStorage.setItem(STORAGE_KEYS.EXAM_SUBMISSIONS, JSON.stringify(data.examSubmissions));
      }
      if (data.posts && Array.isArray(data.posts)) {
        localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(data.posts));
      }
      if (data.reviews && Array.isArray(data.reviews)) {
        localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(data.reviews));
      }
      if (data.certificates && Array.isArray(data.certificates)) {
        localStorage.setItem(STORAGE_KEYS.CERTIFICATES, JSON.stringify(data.certificates));
      }
      if (data.consultations && Array.isArray(data.consultations)) {
        localStorage.setItem(STORAGE_KEYS.CONSULTATIONS, JSON.stringify(data.consultations));
      }
      if (data.customOrders && Array.isArray(data.customOrders)) {
        localStorage.setItem(STORAGE_KEYS.CUSTOM_ORDERS, JSON.stringify(data.customOrders));
      }
      if (data.supportTickets && Array.isArray(data.supportTickets)) {
        localStorage.setItem(STORAGE_KEYS.SUPPORT_TICKETS, JSON.stringify(data.supportTickets));
      }
      if (data.settings && typeof data.settings === 'object') {
        localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(data.settings));
      }
      if (data.stats && typeof data.stats === 'object') {
        localStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(data.stats));
      }
      scheduleGlobalCloudSync();
      return true;
    } catch {
      return false;
    }
  },

  // Invoices System
  getInvoices(): StudentInvoice[] {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.INVOICES);
      if (stored) {
        return safeJsonParse<StudentInvoice[]>(stored, []);
      }
    } catch {
      // ignore
    }
    return [];
  },

  getInvoiceByNumber(invoiceNum: string): StudentInvoice | null {
    const list = this.getInvoices();
    return list.find((i) => i.invoiceNumber.toLowerCase() === invoiceNum.trim().toLowerCase()) || null;
  },

  getInvoiceByStudentId(studentId: string): StudentInvoice | null {
    const list = this.getInvoices();
    return list.find((i) => i.studentId.toLowerCase() === studentId.trim().toLowerCase()) || null;
  },

  generateInvoiceForStudent(student: StudentProfile): StudentInvoice {
    const existing = this.getInvoices();
    const found = existing.find((i) => i.studentId.toLowerCase() === student.studentId.toLowerCase());
    
    const now = new Date();
    const dateStr = now.toISOString().split('T')[0];
    const total = student.totalFee || (student.billingType === 'installment' ? 3800 : 3000);
    const paid = student.paidAmount || 0;
    const remaining = Math.max(0, total - paid);
    const status: StudentInvoice['status'] = remaining === 0 ? 'paid_in_full' : paid > 0 ? 'partially_paid' : 'overdue';

    if (found) {
      const updatedInvoice: StudentInvoice = {
        ...found,
        studentName: student.fullName,
        phone: student.phone,
        city: student.city,
        country: student.country,
        courseTitle: student.courseTitle,
        billingType: student.billingType || 'cash',
        totalFee: total,
        paidAmount: paid,
        remainingAmount: remaining,
        installmentMonths: student.installmentMonths,
        monthlyInstallmentAmount: student.monthlyInstallmentAmount,
        nextDueDate: student.nextDueDate,
        status,
        notes: student.notes,
      };
      this.saveInvoice(updatedInvoice);
      return updatedInvoice;
    }

    const cleanIdNum = student.studentId.replace(/\D/g, '') || String(Math.floor(100 + Math.random() * 900));
    const invoiceNumber = `INV-${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${cleanIdNum}`;

    const newInvoice: StudentInvoice = {
      invoiceNumber,
      studentId: student.studentId,
      studentName: student.fullName,
      phone: student.phone,
      city: student.city,
      country: student.country || 'فلسطين',
      courseTitle: student.courseTitle,
      courseId: student.courseId,
      billingType: student.billingType || 'cash',
      totalFee: total,
      paidAmount: paid,
      remainingAmount: remaining,
      installmentMonths: student.installmentMonths,
      monthlyInstallmentAmount: student.monthlyInstallmentAmount,
      nextDueDate: student.nextDueDate,
      issuedAt: dateStr,
      status,
      instructorName: 'يزن السلاق',
      academyName: 'أكاديمية تعليمنا لتدريب وصيانة سوفت وير الموبايل',
      notes: student.notes,
    };

    this.saveInvoice(newInvoice);
    return newInvoice;
  },

  saveInvoice(invoice: StudentInvoice): boolean {
    const existing = this.getInvoices();
    const idx = existing.findIndex((i) => i.invoiceNumber === invoice.invoiceNumber || i.studentId === invoice.studentId);
    let updated: StudentInvoice[];
    if (idx >= 0) {
      updated = existing.map((inv, i) => (i === idx ? invoice : inv));
    } else {
      updated = [invoice, ...existing];
    }
    try {
      localStorage.setItem(STORAGE_KEYS.INVOICES, JSON.stringify(updated));
      scheduleGlobalCloudSync();
      return true;
    } catch {
      return false;
    }
  },

  deleteInvoice(invoiceNumber: string): boolean {
    const existing = this.getInvoices();
    const updated = existing.filter((i) => i.invoiceNumber !== invoiceNumber);
    try {
      localStorage.setItem(STORAGE_KEYS.INVOICES, JSON.stringify(updated));
      scheduleGlobalCloudSync();
      return true;
    } catch {
      return false;
    }
  },

  // Custom Packages (Custom Courses CRUD)
  getCustomPackages(): CustomCoursePackage[] {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.CUSTOM_PACKAGES);
      if (stored) {
        const parsed = safeJsonParse<CustomCoursePackage[]>(stored, INITIAL_CUSTOM_PACKAGES);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // ignore
    }
    return INITIAL_CUSTOM_PACKAGES;
  },

  saveCustomPackage(pkg: CustomCoursePackage): boolean {
    const existing = this.getCustomPackages();
    const idx = existing.findIndex((p) => p.id === pkg.id);
    let updated: CustomCoursePackage[];
    if (idx >= 0) {
      updated = existing.map((p, i) => (i === idx ? pkg : p));
    } else {
      updated = [pkg, ...existing];
    }
    try {
      localStorage.setItem(STORAGE_KEYS.CUSTOM_PACKAGES, JSON.stringify(updated));
      scheduleGlobalCloudSync();
      return true;
    } catch {
      return false;
    }
  },

  deleteCustomPackage(pkgId: string): boolean {
    const existing = this.getCustomPackages();
    const updated = existing.filter((p) => p.id !== pkgId);
    try {
      localStorage.setItem(STORAGE_KEYS.CUSTOM_PACKAGES, JSON.stringify(updated));
      scheduleGlobalCloudSync();
      return true;
    } catch {
      return false;
    }
  },

  // Analytics & User Behavior Tracking
  logAnalyticsEvent(eventType: string, details: string, location?: string): void {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.ANALYTICS_EVENTS);
      const events: Array<{ id: string; eventType: string; details: string; timestamp: string; location?: string }> = stored
        ? safeJsonParse(stored, [])
        : [];
      
      const newEvent = {
        id: `ev-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
        eventType: sanitizePlainString(eventType),
        details: sanitizePlainString(details),
        timestamp: new Date().toISOString(),
        location: location ? sanitizePlainString(location) : 'فلسطين',
      };

      const updated = [newEvent, ...events].slice(0, 100);
      localStorage.setItem(STORAGE_KEYS.ANALYTICS_EVENTS, JSON.stringify(updated));
    } catch {
      // ignore
    }
  },

  getAnalyticsSummary(): PlatformAnalytics {
    const students = this.getStudents();
    const submissions = this.getExamSubmissions();
    const consultations = this.getConsultations();
    const certs = this.getCertificates();

    let rawEvents: any[] = [];
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.ANALYTICS_EVENTS);
      if (stored) rawEvents = safeJsonParse(stored, []);
    } catch {
      // ignore
    }

    const totalCash = students.filter(s => s.billingType !== 'installment').reduce((sum, s) => sum + (s.paidAmount || 0), 0);
    const totalInstallmentsCollected = students.filter(s => s.billingType === 'installment').reduce((sum, s) => sum + (s.paidAmount || 0), 0);
    const totalRemainingDebts = students.reduce((sum, s) => sum + Math.max(0, (s.totalFee || 0) - (s.paidAmount || 0)), 0);
    const totalRevenue = students.reduce((sum, s) => sum + (s.totalFee || 0), 0);

    const hasData = students.length > 0 || submissions.length > 0 || consultations.length > 0 || rawEvents.length > 0;
    const baseVisitors = hasData ? (students.length * 12 + submissions.length * 5 + consultations.length * 8 + rawEvents.length * 2) : 0;
    const pageViews = baseVisitors * 3;

    return {
      totalVisitors: baseVisitors,
      todayVisitors: Math.round(baseVisitors * 0.2),
      pageViews,
      deviceBreakdown: {
        mobile: hasData ? 70 : 0,
        desktop: hasData ? 25 : 0,
        tablet: hasData ? 5 : 0,
      },
      topLocations: hasData
        ? [
            { name: 'جنين وقراها', count: Math.round(baseVisitors * 0.4), percentage: 40 },
            { name: 'نابلس والوسط', count: Math.round(baseVisitors * 0.3), percentage: 30 },
            { name: 'رام الله والقدس', count: Math.round(baseVisitors * 0.2), percentage: 20 },
            { name: 'باقي المناطق', count: Math.round(baseVisitors * 0.1), percentage: 10 },
          ]
        : [],
      funnelSteps: [
        { step: 'زيارة الصفحة الرئيسية واستعراض المحاور', count: baseVisitors, conversion: hasData ? 100 : 0 },
        { step: 'تشغيل محاكي البرامج ومختبر الأعطال', count: Math.round(baseVisitors * 0.6), conversion: hasData ? 60 : 0 },
        { step: 'فحص الشهادة أو الدخول لبوابة الطالب', count: Math.round(baseVisitors * 0.4), conversion: hasData ? 40 : 0 },
        { step: 'تقديم طلب تسجيل أو استشارة أو حجز دورة', count: Math.round(baseVisitors * 0.2), conversion: hasData ? 20 : 0 },
        { step: 'الاعتماد النهائي وسداد الرسوم', count: students.length, conversion: baseVisitors > 0 ? Math.round((students.length / baseVisitors) * 100) : 0 },
      ],
      actionClicks: [
        { action: 'نقرات زر واتساب المباشر', count: consultations.length },
        { action: 'دخول بوابة الطالب', count: students.length * 2 },
        { action: 'تشغيل محاكي بوكسات السوفت وير', count: Math.round(baseVisitors * 0.5) },
        { action: 'طلب استشارة مجانية', count: consultations.length },
        { action: 'بدء الاختبار التقييمي النهائي', count: submissions.length },
      ],
      revenueSummary: {
        totalRevenue,
        cashCollected: totalCash + totalInstallmentsCollected,
        installmentsRemaining: totalRemainingDebts,
        overdueDebts: students.filter(s => s.isBanned || s.status === 'banned').reduce((sum, s) => sum + Math.max(0, (s.totalFee || 0) - (s.paidAmount || 0)), 0),
      },
      eventLog: rawEvents,
    };
  },

  clearAttendanceRecords(): void {
    localStorage.removeItem(STORAGE_KEYS.ATTENDANCE);
  },

  clearExamSubmissions(): void {
    localStorage.removeItem(STORAGE_KEYS.EXAM_SUBMISSIONS);
  },

  clearResolvedTickets(): void {
    const tickets = this.getSupportTickets().filter((t) => t.status === 'open');
    localStorage.setItem(STORAGE_KEYS.SUPPORT_TICKETS, JSON.stringify(tickets));
  },

  clearContactedConsultations(): void {
    const cons = this.getConsultations().filter((c) => c.status === 'pending');
    localStorage.setItem(STORAGE_KEYS.CONSULTATIONS, JSON.stringify(cons));
  },

  zeroAllAcademyData(): void {
    // Clear all dynamic entries
    localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify([]));
    localStorage.setItem(STORAGE_KEYS.CERTIFICATES, JSON.stringify([]));
    localStorage.setItem(STORAGE_KEYS.CERTIFICATE_REQUESTS, JSON.stringify([]));
    localStorage.setItem(STORAGE_KEYS.ATTENDANCE, JSON.stringify([]));
    localStorage.setItem(STORAGE_KEYS.ATTENDANCE_SESSIONS, JSON.stringify([]));
    localStorage.setItem(STORAGE_KEYS.CONSULTATIONS, JSON.stringify([]));
    localStorage.setItem(STORAGE_KEYS.CUSTOM_ORDERS, JSON.stringify([]));
    localStorage.setItem(STORAGE_KEYS.SUPPORT_TICKETS, JSON.stringify([]));
    localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify([]));
    localStorage.setItem(STORAGE_KEYS.EXAM_SUBMISSIONS, JSON.stringify([]));
    localStorage.setItem(STORAGE_KEYS.INVOICES, JSON.stringify([]));
    localStorage.setItem(STORAGE_KEYS.ANALYTICS_EVENTS, JSON.stringify([]));
    localStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(INITIAL_STATS));
    
    // Sync with cloud backend
    this.triggerCloudSync().catch(() => {});
  },

  // ==========================================
  // DOWNLOADS & TOOLS CENTER
  // ==========================================
  getDownloads(): DownloadItem[] {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.DOWNLOADS);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // fallback
    }
    // Default initial list
    return [
      {
        id: 'samsung-drivers-v17',
        name: 'Samsung Mobile USB Drivers Official',
        category: 'drivers',
        categoryLabel: 'تعريفات سامسونج',
        version: 'v1.7.59.0 (Latest 2026)',
        fileSize: '35.4 MB',
        releaseDate: '2026',
        description: 'حزمة تعريفات سامسونج الرسمية الشاملة لجميع أجهزة Galaxy في وضع Download Mode و MTP.',
        directUrl: 'https://developer.samsung.com/android-usb-driver',
        officialSource: 'Samsung Developer Official',
        sha256: 'a8f4c391be02d8479e43b6791240c98f',
        iconType: 'smartphone',
        popular: true,
        downloadsCount: 1420,
      },
      {
        id: 'odin3-v314',
        name: 'Odin3 Flash Tool Official',
        category: 'samsung',
        categoryLabel: 'سامسونج',
        version: 'v3.14.4 (Patched & Clean)',
        fileSize: '3.2 MB',
        releaseDate: '2026',
        description: 'الأداة الرسمية لتفليش رومات سامسونج الرسمية المكونة من 4 أو 5 ملفات (BL, AP, CP, CSC, HOME_CSC).',
        directUrl: 'https://odindownload.com/',
        officialSource: 'Odin Official Platform',
        sha256: '98d348a1c9fe801bb3644df1359c2794',
        iconType: 'zap',
        popular: true,
        downloadsCount: 2380,
      },
      {
        id: 'qualcomm-hsusb-9008',
        name: 'Qualcomm HS-USB QDLoader 9008 Driver',
        category: 'qualcomm',
        categoryLabel: 'كوالكوم',
        version: 'v2.1.3.0 (x64 / x86 Signed)',
        fileSize: '18.6 MB',
        releaseDate: '2026',
        description: 'تعريف وضع الطوارئ EDL 9008 لإنعاش الأجهزة الميتة وتفليش الهارد بريك عبر Test Point.',
        directUrl: 'https://qualcommdrivers.com/download/qualcomm-hs-usb-qdloader-9008-driver-64-bit',
        officialSource: 'Qualcomm Certified',
        sha256: '64e81fa438dc208b88f343a4e9b987b1',
        iconType: 'cpu',
        popular: true,
        downloadsCount: 1890,
      },
      {
        id: 'xiaomi-miflash-2026',
        name: 'Xiaomi Mi Flash Tool & Fastboot Driver',
        category: 'xiaomi',
        categoryLabel: 'شاومي & HyperOS',
        version: 'v20200314 Portable',
        fileSize: '68.2 MB',
        releaseDate: '2026',
        description: 'أداة تفليش رومات Fastboot الرسمية لهواتف شاومي، ريدمي، وبوكو بنظام MIUI و HyperOS.',
        directUrl: 'https://xiaomiflashtool.com/',
        officialSource: 'Xiaomi Official Tools',
        sha256: '77ac90184b2389d4ee44541ff91b29a0',
        iconType: 'zap',
        popular: true,
        downloadsCount: 1650,
      },
      {
        id: 'apple-3utools-v3',
        name: '3uTools All-in-One iOS Suite',
        category: 'apple',
        categoryLabel: 'آبل iOS',
        version: 'v3.05 (Multilingual)',
        fileSize: '115.0 MB',
        releaseDate: '2026',
        description: 'الأداة الأشمل لفحص بطاريات آيفون، تقارير الصيانة والقطع الأصلية، وتفليش iOS في وضعي DFU و Recovery.',
        directUrl: 'http://www.3u.com/',
        officialSource: '3uTools Official Center',
        sha256: '55bc11283c79a9b231998492aa1cbb43',
        iconType: 'apple',
        popular: true,
        downloadsCount: 3100,
      },
      {
        id: 'mtk-vcom-libusb',
        name: 'MediaTek MTK Auto Installer & LibUSB Filter',
        category: 'mtk',
        categoryLabel: 'ميديا تيك',
        version: 'v5.2308 + LibUSB 1.2.6',
        fileSize: '42.1 MB',
        releaseDate: '2026',
        description: 'تعريفات معالجات Helio و Dimensity مع فلتر تجاوز حماية SLA / DAA لتخطي FRP وتفليش BROM.',
        directUrl: 'https://androidmtk.com/download-mtk-usb-all-drivers',
        officialSource: 'MediaTek Dev Portal',
        sha256: '12ef490a03bb4923485771ab415fce99',
        iconType: 'cpu',
        popular: true,
        downloadsCount: 1720,
      },
      {
        id: 'sp-flash-tool-v5',
        name: 'SP Flash Tool (Smart Phone Flash Tool)',
        category: 'mtk',
        categoryLabel: 'ميديا تيك',
        version: 'v5.1952 Win & Linux',
        fileSize: '54.5 MB',
        releaseDate: '2026',
        description: 'أداة تفليش ملفات Scatter للهواتف التي تعمل بمعالجات MediaTek لإصلاح البوت وحل Bootloop.',
        directUrl: 'https://spflashtool.com/',
        officialSource: 'SP Flash Official',
        sha256: '88bc34512ae490199043cba214a6ee10',
        iconType: 'archive',
        popular: false,
        downloadsCount: 890,
      },
      {
        id: 'adb-fastboot-minimal',
        name: 'Minimal ADB and Fastboot Tool v1.4.3',
        category: 'drivers',
        categoryLabel: 'أوامر النظام',
        version: 'v1.4.3 Portable',
        fileSize: '2.1 MB',
        releaseDate: '2026',
        description: 'حزمة أوامر ADB و Fastboot الخفيفة لتنفيذ أوامر sideload، قراءة معلومات البوتلودر، وتمرير ملفات ريكفري.',
        directUrl: 'https://androidfilehost.com/?fid=745425885120698566',
        officialSource: 'Android Open Source',
        sha256: '33da4421bc09e84711fa241908bc44fa',
        iconType: 'terminal',
        popular: true,
        downloadsCount: 2450,
      },
      {
        id: 'taalimna-testpoints-guide',
        name: 'دليل التيست بوينت الشامل (Test Points PDF 2026)',
        category: 'guides',
        categoryLabel: 'كتيبات ومخططات',
        version: 'الإصدار المعتمد 2026',
        fileSize: '48.0 MB',
        releaseDate: '2026',
        description: 'كتيب عالي الدقة يحتوي على نقاط التيست بوينت لأشهر أجهزة شاومي، هواوي، وسامسونج مع خطوات التوصيل الآمنة.',
        directUrl: '#',
        officialSource: 'أكاديمية تعليمنا - يزن السلاق',
        sha256: '99aa887766554433221100ffeeddccbb',
        iconType: 'archive',
        popular: true,
        downloadsCount: 1980,
      },
    ];
  },

  saveDownload(item: DownloadItem): void {
    const list = this.getDownloads();
    const idx = list.findIndex((x) => x.id === item.id);
    if (idx >= 0) {
      list[idx] = { ...item, updatedAt: new Date().toISOString() };
    } else {
      list.unshift({ ...item, updatedAt: new Date().toISOString() });
    }
    localStorage.setItem(STORAGE_KEYS.DOWNLOADS, JSON.stringify(list));
    scheduleGlobalCloudSync();
  },

  deleteDownload(id: string): void {
    const list = this.getDownloads().filter((x) => x.id !== id);
    localStorage.setItem(STORAGE_KEYS.DOWNLOADS, JSON.stringify(list));
    scheduleGlobalCloudSync();
  },

  incrementDownloadCount(id: string): void {
    const list = this.getDownloads();
    const item = list.find((x) => x.id === id);
    if (item) {
      item.downloadsCount = (item.downloadsCount || 0) + 1;
      localStorage.setItem(STORAGE_KEYS.DOWNLOADS, JSON.stringify(list));
    }
  },

  // ==========================================
  // CUSTOM APPS / MY APPS (قسم تطبيقاتي)
  // ==========================================
  getCustomApps(): CustomAppItem[] {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.CUSTOM_APPS);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // fallback
    }
    return INITIAL_CUSTOM_APPS;
  },

  getCustomAppById(id: string): CustomAppItem | undefined {
    const list = this.getCustomApps();
    return list.find((a) => a.id === id);
  },

  saveCustomApp(app: CustomAppItem): void {
    const list = this.getCustomApps();
    const idx = list.findIndex((a) => a.id === app.id);
    if (idx >= 0) {
      list[idx] = { ...app };
    } else {
      list.unshift({ ...app });
    }
    try {
      localStorage.setItem(STORAGE_KEYS.CUSTOM_APPS, JSON.stringify(list));
      scheduleGlobalCloudSync();
    } catch {}
  },

  addCustomApp(data: Omit<CustomAppItem, 'id' | 'createdAt'>): CustomAppItem {
    const list = this.getCustomApps();
    const newApp: CustomAppItem = {
      ...data,
      id: `app-${Date.now()}`,
      createdAt: new Date().toISOString(),
      downloadsCount: data.downloadsCount || 0,
      rating: data.rating || 5.0,
      isActive: data.isActive !== undefined ? data.isActive : true,
      isFeatured: data.isFeatured !== undefined ? data.isFeatured : true,
    };
    list.unshift(newApp);
    try {
      localStorage.setItem(STORAGE_KEYS.CUSTOM_APPS, JSON.stringify(list));
      scheduleGlobalCloudSync();
    } catch {}
    return newApp;
  },

  updateCustomApp(id: string, updates: Partial<CustomAppItem>): boolean {
    const list = this.getCustomApps();
    const idx = list.findIndex((a) => a.id === id);
    if (idx >= 0) {
      list[idx] = { ...list[idx], ...updates };
      try {
        localStorage.setItem(STORAGE_KEYS.CUSTOM_APPS, JSON.stringify(list));
        scheduleGlobalCloudSync();
        return true;
      } catch {}
    }
    return false;
  },

  deleteCustomApp(id: string): boolean {
    const list = this.getCustomApps().filter((a) => a.id !== id);
    try {
      localStorage.setItem(STORAGE_KEYS.CUSTOM_APPS, JSON.stringify(list));
      scheduleGlobalCloudSync();
      return true;
    } catch {
      return false;
    }
  },

  incrementCustomAppDownloads(id: string): void {
    const list = this.getCustomApps();
    const item = list.find((a) => a.id === id);
    if (item) {
      item.downloadsCount = (item.downloadsCount || 0) + 1;
      try {
        localStorage.setItem(STORAGE_KEYS.CUSTOM_APPS, JSON.stringify(list));
      } catch {}
    }
  },

  resetCustomAppsToDefaults(): CustomAppItem[] {
    try {
      localStorage.setItem(STORAGE_KEYS.CUSTOM_APPS, JSON.stringify(INITIAL_CUSTOM_APPS));
      scheduleGlobalCloudSync();
    } catch {}
    return INITIAL_CUSTOM_APPS;
  },

  factoryResetAll(): void {
    Object.values(STORAGE_KEYS).forEach((key) => {
      localStorage.removeItem(key);
    });
    this.triggerCloudSync().catch(() => {});
  },
};
