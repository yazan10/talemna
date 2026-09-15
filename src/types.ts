export type CourseTier = 'fundamentals' | 'beginner' | 'advanced' | 'comprehensive' | 'network-unlock' | 'mdm-unlock' | 'server-unlock' | 'icloud-unlock';
export type PlatformCategory = 'all' | 'android' | 'hyperos' | 'ios';
export type CurrencyCode = 'ILS' | 'USD' | 'JOD';

export interface CurrencyConfig {
  code: CurrencyCode;
  name: string;
  symbol: string;
  rateAgainstILS: number; // 1 ILS = rate
}

export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  ILS: {
    code: 'ILS',
    name: 'شيكل إسرائيلي (₪)',
    symbol: '₪',
    rateAgainstILS: 1,
  },
  USD: {
    code: 'USD',
    name: 'دولار أمريكي ($)',
    symbol: '$',
    rateAgainstILS: 0.27, // 600 ILS ≈ 160 USD
  },
  JOD: {
    code: 'JOD',
    name: 'دينار أردني (د.أ)',
    symbol: 'د.أ',
    rateAgainstILS: 0.19, // 600 ILS ≈ 114 JOD
  },
};

export const CONTACT_INFO = {
  platformName: 'منصة تعليمنا',
  instructorName: 'يزن السلاق',
  instructorTitle: 'خبير ومحاضر صيانة وبرمجة سوفت وير الموبايل (Android - HyperOS - iOS)',
  instructorBio: 'مدرب معتمد وخبير صيانة برمجيات الهواتف الذكية وتشخيص الأعطال، مع خبرة عملية في تأهيل المبتدئين للدخول لسوق العمل واحتراف صيانة السوفت وير بثقة.',
  phone: '+970598951793',
  whatsappUrl: 'https://wa.me/970598951793',
  whatsappDisplay: '+970 598 951 793',
  telegram: '@YAZsalaq',
  telegramUrl: 'https://t.me/YAZsalaq',
  telegramDisplay: '@YAZsalaq',
  instagram: 'yaz.salaqq',
  instagramUrl: 'https://instagram.com/yaz.salaqq',
  email: 'yazansalaq@gmail.com',
};

export type DownloadCategory = 'drivers' | 'samsung' | 'xiaomi' | 'apple' | 'mtk' | 'qualcomm' | 'guides' | 'tools' | 'servers';

export interface DownloadItem {
  id: string;
  name: string;
  category: DownloadCategory | string;
  categoryLabel: string;
  version: string;
  fileSize: string;
  releaseDate: string;
  description: string;
  directUrl: string;
  officialSource: string;
  sha256?: string;
  iconType: 'cpu' | 'smartphone' | 'apple' | 'zap' | 'archive' | 'terminal' | 'server';
  popular?: boolean;
  supportedCPUs?: string[];
  downloadsCount?: number;
  updatedAt?: string;
}

export interface CourseModule {
  id: string;
  title: string;
  duration: string;
  lessonsCount: number;
  description: string;
  topics: string[];
  platformCategory?: 'android' | 'hyperos' | 'ios' | 'all';
  isLockedPreview?: boolean;
}

export interface CourseInstallmentPlan {
  enabled: boolean;
  totalInstallmentPrice: number; // e.g. 3800 ILS for Pro, 900 ILS for Beginner
  cashPrice: number; // e.g. 3000 ILS for Pro, 600 ILS for Beginner
  monthsCount: number; // e.g. 4 months
  monthlyPayment: number; // monthly installment
  downPayment?: number; // initial payment
  description?: string;
}

export interface StudentBanInfo {
  isBanned: boolean;
  banReason?: string; // e.g. "عليك تسديد الدفعات المتبقية خلال 4 ايام والا سيتم حظرك بشكل نهائي من المنصة و الدورة"
  banTitle?: string; // "إيقاف وتجميد الحساب لعدم سداد الدفعة"
  banType?: 'payment_overdue' | 'terms_violation' | 'temporary_hold' | 'custom';
  bannedAt?: string;
  deadlineDate?: string; // grace period deadline
  remainingDays?: number;
  allowWhatsAppAppeal?: boolean;
}

export interface CourseData {
  id: CourseTier;
  platform: 'android' | 'hyperos' | 'ios' | 'all';
  title: string;
  subtitle: string;
  tagline: string;
  levelBadge: string;
  originalPrice: number; // in ILS
  price: number; // cash price in ILS (600 ILS for beginner, 3000 ILS for comprehensive)
  installmentPrice?: number; // installment price in ILS (900 ILS for beginner, 3800 ILS for comprehensive)
  installmentPlan?: CourseInstallmentPlan;
  currency: string;
  durationHours: number; // 12 hours
  lecturesCount: number; // 6 lectures
  weeksCount: number; // 3 weeks
  lessonsTotal: number;
  featuredTools: string[];
  highlightFeatures: string[];
  targetAudience: string;
  prerequisites: string;
  trainingMethod: string;
  detailedDescription?: string;
  modules: CourseModule[];
  outcomes: string[];
  certificateDetails: {
    title: string;
    items: string[];
  };
  badgeColor?: string;
  popular?: boolean;
  savingsLabel?: string;
  tracks?: CourseSubTrack[];
  supportedDevicesList?: { category: string; models: string[] }[];
}

export interface CourseSubTrack {
  id: string;
  name: string;
  badge?: string;
  originalPrice: number;
  price: number;
  description: string;
  deviceCount?: number;
  featuredDevices?: string[];
}

export interface DiagnosticCase {
  id: string;
  device: string;
  platform: 'android' | 'hyperos' | 'ios';
  brand: 'Samsung' | 'Xiaomi' | 'Apple' | 'Infinix/Tecno' | 'Huawei' | 'Qualcomm' | 'MediaTek';
  problemTitle: string;
  symptom: string;
  rootCause: string;
  solutionTrack: CourseTier;
  requiredTools: string[];
  steps: string[];
  difficulty: 'مبتدئ' | 'متوسط' | 'متقدم احترافي';
  courseRef: string;
}

export interface SoftwareTool {
  id: string;
  name: string;
  platform: 'android' | 'hyperos' | 'ios' | 'all';
  category: 'Driver Package' | 'Free Diagnostic Tool' | 'Backup Cloud' | 'Official Tool';
  arabicName: string;
  description: string;
  useCase: string;
  supportedCPUs: string[];
  includedInCourses: CourseTier[];
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  country?: string;
  city?: string;
  role: string;
  avatar: string;
  rating: number;
  courseTaken: string;
  comment: string;
  date?: string;
  shopName?: string;
  revenueBoost?: string;
  verified?: boolean;
}

export interface CertificateRecord {
  id: string;
  certificateCode: string; // Format: 'YSM-XXX' or 'yaz-XXX'
  studentId: string; // Matches certificate code (e.g. YSM-001)
  studentName: string; // Student 4-part full name
  courseId: CourseTier | string;
  courseTitle: string;
  issueDate: string;
  startDate?: string;
  completionDate?: string;
  grade: 'ممتاز مع مرتبة الشرف' | 'امتياز' | 'جيد جداً مرتفع' | string;
  percentageScore?: number; // e.g. 95 (المعدل المئوي للطالب)
  certificateImageUrl?: string; // Custom uploaded or generated design snapshot
  deliveryType?: 'digital_pdf' | 'printed_hardcopy'; // PDF مجاني vs مطبوع بـ 120 شيكل
  deliveryAddress?: string;
  deliveryCity?: string;
  deliveryPhone?: string;
  deliveryFee?: number; // 120 ILS if printed
  deliveryStatus?: 'pending_payment' | 'paid' | 'shipped' | 'delivered';
  instructor: string;
  studentCountry: string;
  trainingHours: number; // 12 or 45 hours
  lecturesCount: number; // 6 or 18 lectures
  totalHours?: number;
  totalLectures?: number;
  trackId?: CourseTier | string;
  systemsCovered: string; // 'Android - HyperOS - iOS'
  verificationUrl?: string;
  credentialQr?: string;
  isApprovedByAdmin?: boolean;
  approvedAt?: string;
}

export interface CertificateRequest {
  id: string;
  studentId: string;
  studentName: string;
  studentPhone: string;
  studentCountry: string;
  studentCity?: string;
  courseId: CourseTier | string;
  courseTitle: string;
  examSubmissionId?: string;
  percentageScore: number; // e.g. 94%
  grade: string;
  deliveryType: 'digital_pdf' | 'printed_hardcopy'; // PDF مجاني vs مطبوع 120 ₪ واصلة
  deliveryAddress?: string;
  deliveryCity?: string;
  deliveryNotes?: string;
  price: number; // 0 for PDF, 120 for printed hardcopy
  currency: 'ILS';
  status: 'pending_approval' | 'approved' | 'rejected' | 'shipped' | 'delivered';
  requestedAt: string;
  approvedAt?: string;
  generatedCertificateCode?: string;
  adminNotes?: string;
}

export type AttendanceStatus = 'present' | 'absent' | 'excused' | 'late';
export type ClassSection = 'أ' | 'ب' | 'ج';

export interface AttendanceRecord {
  id: string;
  studentId: string; // ID or student code
  studentName?: string;
  sessionNumber: number; // 1 to 18
  sessionTitle: string;
  section?: ClassSection | string;
  date: string;
  time?: string;
  status: AttendanceStatus;
  notes?: string;
  confirmedByStudent?: boolean;
}

export interface AttendanceSession {
  id: string;
  sessionNumber: number; // 1 to 18
  sessionTitle: string;
  section: ClassSection;
  courseId: CourseTier;
  courseTitle: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  status: 'active' | 'closed';
  createdAt: string;
  attendeeStudentIds: string[];
  attendees: {
    studentId: string;
    studentName: string;
    phone: string;
    section: string;
    confirmedAt: string;
  }[];
}

export type StudentStatus = 
  | 'started'      // بدأ التدريب
  | 'active'       // نشط ومستمر
  | 'completed'    // خلص وتخرج
  | 'graduated'    // خريج معتمد
  | 'cancelled'    // لغى الاشتراك
  | 'suspended'    // منسحب / معلق / موقوف
  | 'banned'       // محظور ومجمد لعدم سداد الدفعات أو مخالفة
  | 'pending';     // قيد الانتظار / تسجيل جديد

export interface StudentProfile {
  id: string; // Unique student identifier
  studentId: string;
  fullName: string;
  phone: string;
  section: ClassSection | string; // 'أ' | 'ب' | 'ج'
  age?: number | string;
  country: string;
  city?: string;
  villageOrArea?: string;
  email?: string;
  courseId: CourseTier;
  courseTitle: string;
  password: string; // Set and managed by Admin
  enrolledDate: string;
  startDate?: string;
  completionDate?: string;
  status: StudentStatus;
  grade?: 'ممتاز مع مرتبة الشرف' | 'امتياز' | 'جيد جداً مرتفع';
  percentageScore?: number;
  certificateCode?: string;
  certificateImageUrl?: string;
  graduationDate?: string;
  
  // Financial & Installment Info
  billingType?: 'cash' | 'installment'; // كاش أو تقسيط
  totalFee?: number;
  paidAmount?: number;
  remainingAmount?: number;
  paymentStatus?: 'paid' | 'partial' | 'pending';
  paymentMethod?: 'cash' | 'whatsapp_transfer' | 'bank' | 'usdt' | 'other';
  
  // Installment Details
  installmentMonths?: number; // e.g. 4 months
  monthlyInstallmentAmount?: number; // e.g. 950 ₪ / month
  nextDueDate?: string; // موعد استحقاق الدفعة القادمة YYYY-MM-DD
  installmentsNotes?: string;

  // Account Suspension / Ban System
  isBanned?: boolean;
  banTitle?: string; // عنوان رسالة الحظر
  banMessage?: string; // نص رسالة الحظر (e.g. "عليك تسديد الدفعات المتبقية خلال 4 ايام والا سيتم حظرك بشكل نهائي من المنصة و الدورة")
  banType?: 'payment_overdue' | 'terms_violation' | 'temporary_hold' | 'custom';
  bannedAt?: string;
  banDeadline?: string; // مهلة السداد المحددة
  graceDaysRemaining?: number; // عدد أيام المهلة

  // Technical & Experience
  experienceLevel?: 'beginner' | 'intermediate' | 'shop_owner' | 'advanced';
  deviceFocus?: string;
  notes?: string;
}

export interface StudentAttendanceSummary {
  studentId: string;
  studentName: string;
  courseTitle: string;
  totalSessions: number;
  attendedSessions: number;
  absentSessions: number;
  lateSessions: number;
  excusedSessions: number;
  attendanceRate: number; // percentage e.g. 100%
  records: AttendanceRecord[];
  history?: AttendanceRecord[];
}

export interface ConsultationRequest {
  id: string;
  fullName: string;
  phone: string;
  country: string;
  city?: string;
  villageOrArea?: string;
  deviceOrTopic?: string;
  topic?: string;
  details?: string;
  preferredTime?: string;
  experienceLevel?: string;
  primaryGoal?: string;
  preferredContact?: 'whatsapp' | 'instagram';
  createdAt: string;
  status: 'pending' | 'contacted';
  notes?: string;
}

export interface CustomCourseOrder {
  id: string;
  clientName?: string;
  fullName?: string;
  workshopName?: string;
  shopOrWorkshopName?: string;
  phone: string;
  country: string;
  city?: string;
  villageOrArea?: string;
  studentCount?: number;
  traineesCount?: number;
  customTopics?: string[];
  selectedTopics?: string[];
  preferredDates?: string;
  preferredActivation?: 'whatsapp' | 'instagram';
  notes?: string;
  createdAt: string;
  status: 'new' | 'reviewed';
}

export interface AcademyStats {
  totalGraduates: number;
  activeStudents: number;
  enrolledStudents: number;
  graduatedStudents: number;
  repairedDevicesEstimate: number;
  averageRating: number;
  reviewsCount: number;
  countriesCount: number;
  supportTicketsResolved: number;
  practicalHours: number;
}

export interface SupportTicket {
  id: string;
  ticketNumber: string; // 'TIK-XXXX'
  userId?: string;
  studentId?: string;
  userFullName: string;
  userPhone: string;
  userEmail?: string;
  country: string;
  city?: string;
  villageOrArea?: string;
  deviceModel?: string;
  category: 'تفعيل دورة' | 'مشكلة فنية' | 'استفسار عن الشهادة' | 'طلب مساعدة في جهاز' | 'أخرى' | 'activation' | 'dongle_driver';
  activationChannel: 'whatsapp' | 'instagram';
  preferredContact?: 'whatsapp' | 'instagram';
  priority?: 'low' | 'medium' | 'high' | 'urgent';
  subject: string;
  messages: SupportMessage[];
  status: 'open' | 'in_progress' | 'resolved' | 'closed';
  createdAt: string;
  updatedAt: string;
}

export interface SupportMessage {
  id: string;
  sender: 'user' | 'admin';
  senderName: string;
  message: string;
  timestamp: string;
}

export type PostCategory = 'إعلان هام' | 'تحديث سوفت وير' | 'مواعيد المحاضرات' | 'نصيحة تقنية' | 'تخطي حماية' | 'أخرى';

export interface AcademyPost {
  id: string;
  title: string;
  content: string;
  category: PostCategory;
  imageUrl?: string;
  pinned?: boolean;
  author: string;
  authorRole?: string;
  publishedAt: string;
  likesCount?: number;
  tags?: string[];
  externalLink?: string;
  externalLinkTitle?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[]; // 2 to 4 choices
  correctAnswerIndex: number; // 0, 1, 2, 3
  explanation?: string;
  points: number; // e.g. 10 or 20
  imageUrl?: string;
}

export interface CourseExam {
  id: string;
  title: string;
  description: string;
  courseId: CourseTier | string;
  courseTitle: string;
  section?: string; // specific section or 'all'
  durationMinutes: number; // e.g. 30
  passingPercentage: number; // e.g. 75
  questions: QuizQuestion[];
  isOpen: boolean; // whether students can take it
  createdAt: string;
  rewardGrade?: 'ممتاز مع مرتبة الشرف' | 'امتياز' | 'جيد جداً مرتفع';
}

export interface ExamSubmission {
  id: string;
  examId: string;
  examTitle: string;
  studentId: string;
  studentName: string;
  courseId: string;
  section?: string;
  answers: Record<string, number>; // questionId -> selectedIndex
  score: number;
  totalPoints: number;
  percentage: number;
  passed: boolean;
  submittedAt: string;
  retakeAllowedAt?: string; // Unlock date after 7 days from failure (أسبوع من الرسوب)
  certificateGeneratedCode?: string;
  certificateRequested?: boolean;
  certificateRequestId?: string;
}

export interface HeroVideoConfig {
  enabled: boolean;
  title?: string;
  subtitle?: string;
  sourceType: 'upload' | 'youtube' | 'url';
  videoData?: string; // base64, blob data url, or direct file url
  youtubeUrl?: string;
  posterImage?: string;
  showInHero: boolean;
}

export interface DynamicCustomSection {
  id: string;
  name: string; // e.g. 'شعبة د' or 'شعبة VIP'
  description?: string;
  color?: string; // 'blue' | 'emerald' | 'purple' | 'amber' | 'rose'
}

export interface DynamicCustomLink {
  id: string;
  title: string;
  url: string;
  description?: string;
  icon?: string;
  category: 'telegram' | 'whatsapp' | 'cloud' | 'youtube' | 'tool' | 'other';
  isPublic: boolean;
}

export interface DynamicSiteFeature {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  badge?: string;
  iconName?: string;
  active: boolean;
}

export interface StudentInvoice {
  invoiceNumber: string; // e.g. "INV-2026-0801"
  studentId: string;
  studentName: string;
  phone: string;
  city?: string;
  country?: string;
  courseTitle: string;
  courseId: CourseTier | string;
  billingType: 'cash' | 'installment';
  totalFee: number;
  paidAmount: number;
  remainingAmount: number;
  installmentMonths?: number;
  monthlyInstallmentAmount?: number;
  nextDueDate?: string;
  issuedAt: string;
  status: 'paid_in_full' | 'partially_paid' | 'overdue';
  instructorName: string;
  academyName: string;
  notes?: string;
}

export interface PlatformAnalytics {
  totalVisitors: number;
  todayVisitors: number;
  pageViews: number;
  deviceBreakdown: { mobile: number; desktop: number; tablet: number };
  topLocations: { name: string; count: number; percentage: number }[];
  funnelSteps: { step: string; count: number; conversion: number }[];
  actionClicks: { action: string; count: number }[];
  revenueSummary: {
    totalRevenue: number;
    cashCollected: number;
    installmentsRemaining: number;
    overdueDebts: number;
  };
  eventLog: { id: string; eventType: string; details: string; timestamp: string; location?: string }[];
}

export interface CustomCoursePackage {
  id: string;
  title: string;
  tagline: string;
  targetAudience: string;
  durationHours: number;
  priceCash: number;
  priceInstallment: number;
  installmentMonths: number;
  includedModules: string[];
  instructor: string;
  isPublished: boolean;
  enrollmentCount?: number;
  createdAt?: string;
}

export interface MobileAppConfig {
  showPlayStore: boolean;
  playStoreStatus: 'in_development' | 'released'; // قيد العمل والتطوير | تم الإطلاق
  playStoreUrl: string;
  playStoreVersion?: string;

  showMicrosoftStore: boolean;
  microsoftStoreStatus: 'in_development' | 'released'; // قيد العمل والتطوير | تم الإطلاق
  microsoftStoreUrl: string;
  microsoftStoreVersion?: string;

  offerDrawerEnabled: boolean;
  offerText: string;
  offerTopDrawerText: string;
  offerBottomDrawerText: string;
  offerDiscountPercent: number;
  offerCouponCode: string;
}

export interface SystemSettings {
  maintenanceMode: boolean;
  maintenanceTitle: string;
  maintenanceMessage: string;
  maintenanceExpectedEndTime?: string;
  emergencyContactPhone: string;
  allowAdminBypass: boolean;
  announcementTicker?: string;
  showTicker?: boolean;

  // New Dynamic & Video Settings
  heroVideo: HeroVideoConfig;
  customSections: string[]; // e.g. ['أ', 'ب', 'ج', 'د']
  dynamicLinks: DynamicCustomLink[];
  dynamicFeatures: DynamicSiteFeature[];
  
  // Mobile & Desktop Apps & Offers Config
  mobileAppsConfig?: MobileAppConfig;

  // Security Shield
  securityShieldEnabled: boolean;
  antiInspectEnabled: boolean;
}

export interface CustomAppItem {
  id: string;
  name: string; // e.g. "yaz info system AN"
  arabicTitle?: string; // e.g. "أداة فحص وتشخيص أجهزة الأندرويد"
  tagline: string; // "تطبيق فحص وتفصيل كل جزء في اجهزة الاندرويد"
  description: string;
  downloadUrl: string; // MediaFire / direct APK link
  version: string; // e.g. "1.0"
  fileSize?: string; // e.g. "8.5 MB"
  platform: 'android' | 'windows' | 'all' | 'ios';
  packageName?: string; // e.g. "com.yaz.infosystem.an"
  targetAndroidVersion?: string; // e.g. "Android 5.0 - Android 15"
  developer?: string;
  releaseDate?: string;
  features: string[];
  downloadsCount?: number;
  rating?: number;
  iconType?: 'smartphone' | 'cpu' | 'wrench' | 'shield' | 'activity';
  badge?: string;
  isFeatured?: boolean;
  isActive?: boolean;
  createdAt?: string;
}

