import React, { useState, useEffect } from 'react';
import { CourseData, CurrencyCode, CourseTier } from '../types';
import { COURSES } from '../data/coursesData';
import { formatPrice, formatSavings } from './CurrencyConverter';
import { getStoredICloudSettings } from './AdminICloudCourseManager';
import {
  BookOpen,
  Clock,
  Calendar,
  Layers,
  Award,
  CheckCircle2,
  Sparkles,
  ArrowLeft,
  FileText,
  Target,
  Laptop,
  Check,
  ChevronDown,
  Cpu,
  ShieldCheck,
  Zap,
  Smartphone,
  Flame,
  Apple,
  Star,
  ChevronLeft,
  Copy,
  AlertTriangle,
  Send,
  FolderLock,
  Server,
  Globe,
  Key,
  Coins,
  Lock,
  CheckCircle,
  Search,
  Tablet,
  Radio
} from 'lucide-react';

interface FundamentalsCourseSectionProps {
  course: CourseData;
  activeCourseId?: CourseTier;
  onSelectTrack?: (trackId: CourseTier) => void;
  onOpenCheckout: (courseId?: CourseTier) => void;
  onOpenSyllabus: () => void;
  currentCurrency: CurrencyCode;
}

export const FundamentalsCourseSection: React.FC<FundamentalsCourseSectionProps> = ({
  course,
  activeCourseId = 'comprehensive',
  onSelectTrack,
  onOpenCheckout,
  onOpenSyllabus,
  currentCurrency,
}) => {
  const [selectedCourseTier, setSelectedCourseTier] = useState<CourseTier>(activeCourseId || 'comprehensive');

  useEffect(() => {
    if (activeCourseId) {
      setSelectedCourseTier(activeCourseId);
    }
  }, [activeCourseId]);

  const activeCourse = COURSES.find(c => c.id === selectedCourseTier) || COURSES[1] || COURSES[0];
  const priceInfo = formatPrice(activeCourse.price, currentCurrency);
  const origPriceInfo = formatPrice(activeCourse.originalPrice, currentCurrency);
  const savingsText = formatSavings(activeCourse.originalPrice, activeCourse.price, currentCurrency);

  const fundamentalsCourse = COURSES.find(c => c.id === 'fundamentals') || COURSES[1] || COURSES[0];
  const comprehensiveCourse = COURSES.find(c => c.id === 'comprehensive') || COURSES[0];
  const networkUnlockCourse = COURSES.find(c => c.id === 'network-unlock');
  const mdmUnlockCourse = COURSES.find(c => c.id === 'mdm-unlock');
  const serverUnlockCourse = COURSES.find(c => c.id === 'server-unlock');

  const fundPriceInfo = formatPrice(fundamentalsCourse.price, currentCurrency);
  const compPriceInfo = formatPrice(comprehensiveCourse.price, currentCurrency);
  const compOrigInfo = formatPrice(comprehensiveCourse.originalPrice, currentCurrency);
  const netPriceInfo = formatPrice(networkUnlockCourse?.price || 700, currentCurrency);
  const mdmPriceInfo = formatPrice(mdmUnlockCourse?.price || 1300, currentCurrency);
  const mdmOrigInfo = formatPrice(mdmUnlockCourse?.originalPrice || 1600, currentCurrency);
  const serverPriceInfo = formatPrice(serverUnlockCourse?.price || 280, currentCurrency);
  const icloudCourse = COURSES.find(c => c.id === 'icloud-unlock');
  const icloudPriceInfo = formatPrice(icloudCourse?.price || 750, currentCurrency);
  const icloudOrigInfo = formatPrice(icloudCourse?.originalPrice || 3000, currentCurrency);

  const isComprehensive = activeCourse.id === 'comprehensive';
  const isMdmUnlock = activeCourse.id === 'mdm-unlock';
  const isNetworkUnlock = activeCourse.id === 'network-unlock';
  const isServerUnlock = activeCourse.id === 'server-unlock';
  const isICloudUnlock = activeCourse.id === 'icloud-unlock';

  // Interactive states for iCloud Course
  const [icloudSettings, setICloudSettings] = useState(getStoredICloudSettings);
  const [selectedICloudErrorCode, setSelectedICloudErrorCode] = useState<string>('110');
  const [activeICloudTrack, setActiveICloudTrack] = useState<'iphone' | 'ipad' | 'combo'>('iphone');
  const [iCloudDeviceTab, setICloudDeviceTab] = useState<'all' | 'iphone' | 'ipad'>('all');
  const [iCloudSearch, setICloudSearch] = useState<string>('');
  const [copiedContract, setCopiedContract] = useState<boolean>(false);

  useEffect(() => {
    const handleStorage = () => {
      setICloudSettings(getStoredICloudSettings());
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const supportedModelsList = React.useMemo(() => {
    if (icloudSettings?.supportedDevices && icloudSettings.supportedDevices.length > 0) {
      return icloudSettings.supportedDevices;
    }
    return (icloudCourse?.supportedDevicesList || []).flatMap(g => g.models);
  }, [icloudSettings, icloudCourse]);

  const appleRestoreErrors = [
    {
      code: '110',
      badge: 'خطأ 110',
      title: 'فشل التوصيل وقطع حزم النقل (USB / Cable Handshake)',
      risk: 'منخفض • سوفت وير / منافذ وكابلات',
      riskColor: 'text-green-400 bg-green-500/10 border-green-500/30',
      cause: 'انقطاع تدفق حزم بيانات IPSW أثناء كتابة النظام، ناتج غالباً عن استخدام كابل غير أصلي أو التوصيل عبر USB Hub أو منافذ الكمبيوتر الأمامية، أو تعليق خدمة Apple Mobile Device Service.',
      solution: 'استخدام كابل Lightning/USB-C أصلي معتمد، التوصيل بمنفذ USB 2.0/3.0 خلفي مباشر باللوحة الأم، إعادة تشغيل خدمة تعريفات أبل وتحديثها، وتجنب استخدام أي وصلات وسيطة.'
    },
    {
      code: '1',
      badge: 'أخطاء 1 و -1',
      title: 'فشل مودم البيسباند وتلف تغذية الشبكة (Baseband Fault)',
      risk: 'حرج جداً • هاردوير / فحص إلزامي قبل التفليش',
      riskColor: 'text-red-400 bg-red-500/10 border-red-500/30',
      cause: 'فشل كتابة برنامج الفيرموير في شريحة المودم (Baseband IC)، أو انقطاع خطوط التغذية الرئيسية VDD_BB أو تلف شريحة Baseband PMIC. إذا تمت محاولة ريستور كامل للجهاز وهو بدون سيريال بيسباند، سيعلق الجهاز على شاشة التفعيل (Hello Screen)!',
      solution: 'فحص رقم IMEI قبل أي ريستور عبر مكالمة الطوارئ (*#06#) أو شاشة علامة التعجب (i). إذا كان الـ IMEI مفقوداً، يُمنع عمل ريستور ويجب عزل عطل الهاردوير أولاً كما نشرح بالدورة لتفادي موت الجهاز برمجياً.'
    },
    {
      code: '2_3_6',
      badge: 'أخطاء 2 و 3 و 6',
      title: 'فشل التحقق وتوقيع شريحة المودم والـ EEPROM',
      risk: 'متوسط إلى عالي • هاردوير / بروتوكول توقيع المودم',
      riskColor: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
      cause: 'فشل خوارزمية التحقق المشتركة بين المعالج وشريحة Baseband EEPROM أثناء كتابة التوقيع الأمني في المرحلة النهائية للريستور (غالباً عند 80% أو 99% من شريط التقدم).',
      solution: 'تحليل ملف Restore Log عبر 3uTools لتحديد الثانية الدقيقة للخطأ، محاولة عمل تحديث احتفاظ بالبيانات (Retention Flash)، أو إعادة برمجة شريحة الـ EEPROM عبر مبرمجة مخصصة عند تلف البيانات.'
    },
    {
      code: '8_11',
      badge: 'أخطاء 8 و 11',
      title: 'أخطاء الذاكرة التخزينية NAND Flash وتلف ملفات IPSW',
      risk: 'عالي • سوفت وهاردوير للذاكرة',
      riskColor: 'text-purple-400 bg-purple-500/10 border-purple-500/30',
      cause: 'تلف ملف الفيرموير المحمل (Corrupt IPSW file)، أو وجود قطاعات تالفة (Bad Blocks) في ذواكر NAND Flash، أو عدم توافق ملف التجزئة الخاص بالنظام مع السعة التخزينية.',
      solution: 'تحميل ملف IPSW نظيف ومطابق لرقم الموديل والتأكد من فحص كود التجزئة SHA-1، إدخال الجهاز في وضع DFU الحقيقي وعمل فورمات كامل للذاكرة، أو فحص حرارة واستجابة شريحة الـ NAND.'
    },
    {
      code: '1011',
      badge: 'خطأ 1011',
      title: 'انتهاء مهلة مصافحة برمجيات المودم (Handshake Timeout)',
      risk: 'متوسط • استقرار النظام وتذبذب الجهد',
      riskColor: 'text-blue-400 bg-blue-500/10 border-blue-500/30',
      cause: 'انتهاء مهلة استجابة المودم لسيرفرات التحقق أثناء مرحلة كتابة برمجيات المودم، ناتج عن بطء نقل البيانات أو تذبذب الجهد الكهربائي الصادر من منفذ الكمبيوتر أثناء التفليش.',
      solution: 'استخدام جهاز كمبيوتر ثابت بمصدر طاقة مستقر، إيقاف مضاد الفيروسات وجدار حماية Windows مؤقتاً، وتطبيق تقنية Fast Recovery Flashing لتجاوز تأخير التوقيع.'
    }
  ];

  // Interactive Checklist State for MDM
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Interactive Server Tool Calculator for Server Unlock
  const [selectedServerService, setSelectedServerService] = useState<'sim' | 'mi' | 'kg' | 'icloud' | 'frp'>('sim');

  const serverServiceData = {
    sim: {
      title: 'فك قفل الشبكة Carrier SIM Lock',
      bestServer: 'Doctor SIM / Unlock Base / Direct Carrier Portal',
      turnaround: 'من 10 دقائق حتى 48 ساعة (حسب المشغل)',
      priceRange: '10$ – 40$',
      method: 'كود NCK رسمي أو تحديث قاعدة بيانات المشغل الدائم',
      cleanOnly: true,
      tip: 'افحص الشبكة الأصلية والـ Blacklist قبل إرسال الطلب لتجنب رفض الطلب وخسارة الرصيد.'
    },
    mi: {
      title: 'حذف حساب شاومي الرسمي Mi Account',
      bestServer: 'Official Xiaomi Server / Decodeage Pro',
      turnaround: 'من 1 ساعة إلى 24 ساعة',
      priceRange: '15$ – 35$',
      method: 'حذف عبر سيرفر شاومي الرسمي بواسطة Lock Code ورقم الـ IMEI',
      cleanOnly: true,
      tip: 'يجب أن يكون الهاتف في حالة Clean (بدون رسالة ضياع أو سرقة على الشاشة).'
    },
    kg: {
      title: 'فك قفل Samsung KG / Knox Guard / Payjoy',
      bestServer: 'Chimera Server / Z3X Pandora / Server Token',
      turnaround: 'فوري عبر الكيبل (5 دقائق)',
      priceRange: '8$ – 25$',
      method: 'توليد Auth Token مشفر وإلغاء شهادة Knox Guard عبر وضع EDL / Download',
      cleanOnly: false,
      tip: 'تأكد من حالة Knox Trip (0x0 vs 0x1) لضمان قبول النظام للتعديل.'
    },
    icloud: {
      title: 'فك قفل iCloud / Activation Lock (Clean)',
      bestServer: 'Decodeage Pro / Apple GSX Official API',
      turnaround: 'من يوم إلى 7 أيام عمل',
      priceRange: '30$ – 120$',
      method: 'إزالة رسمية دائمة من سيرفرات Apple مع فحص كامل لـ FMI Status',
      cleanOnly: true,
      tip: 'خدمات الـ Lost/Erased غير مقبولة نهائياً ومخالفة، التدريب يركز على الأجهزة النظيفة Clean فقط.'
    },
    frp: {
      title: 'فك قفل حساب Google FRP عبر السيرفر',
      bestServer: 'SamFW Server / UnlockTool Server / Chimera',
      turnaround: 'فوري (أقل من دقيقتين)',
      priceRange: '1$ – 5$',
      method: 'توليد رمز FRP Token مشفر أو فك بضغطة زر عبر وضع MTP / ADB',
      cleanOnly: false,
      tip: 'أسرع حل تجاري في محلات الصيانة لتحقيق عائد ربحي فوري بدون فك الجهاز.'
    }
  };

  const mdmChecklist = [
    'تشغيل الجهاز والوصول لشاشة الإعداد الرئيسية دون قيود',
    'فحص الإعدادات > عام > VPN وإدارة الأجهزة (في iOS)',
    'فحص الإعدادات > الأمان > مشرفو الجهاز Device Administrators (في Android)',
    'فحص رقم IMEI عبر مواقع الفحص المعتمدة (IMEI.info)',
    'التأكد من إمكانية الدخول بحساب Apple ID أو Google جديد بحرية',
    'التأكد من عدم ظهور رسائل "هذا الجهاز خاضع لإشراف مؤسسة"',
    'إجراء إعادة ضبط مصنع تجريبية للتأكد من عدم معاودة القفل',
    'التحقق من إيقاف قفل العثور على الجهاز (Find My / FRP)'
  ];

  const toggleChecklist = (idx: number) => {
    setCheckedItems(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleCopyEmailTemplate = () => {
    const template = `الموضوع: طلب إزالة جهاز من حساب إدارة الأجهزة (MDM / Apple Business Manager / Zero-touch)

السادة / قسم تقنية المعلومات وتكنولوجيا الأنظمة المحترمين،

تحية طيبة وبعد،

أرجو من حضرتكم التكرم بإلغاء تسجيل وإزالة الجهاز الموضح بياناته أدناه من نظام إدارة الأجهزة الخاص بشركتكم / مؤسستكم، حيث تم شراء الجهاز بشكل نظامي وقانوني بموجب فاتورة الشراء المرفقة.

بيانات الجهاز:
- نوع وموديل الجهاز: [اكتب نوع الجهاز هنا، مثال: iPhone 14 Pro]
- الرقم التسلسلي (Serial Number): [اكتب السيريال هنا]
- رقم الـ IMEI: [اكتب الـ IMEI هنا]
- رقم وتاريخ فاتورة الشراء: [اكتب رقم الفاتورة]

مرفق مع هذا الطلب:
1. صورة عن فاتورة الشراء وإثبات الملكية.
2. صورة عن شاشة الجهاز توضح السيريال.

شاكرين لكم حسن تعاونكم وسرعة استجابتكم.

الاسم: [اسمك الرباعي]
رقم الهاتف: [رقم هاتفك]
البريد الإلكتروني: [بريدك]`;

    navigator.clipboard.writeText(template);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 3000);
  };

  const handleSwitchCourse = (tier: CourseTier) => {
    setSelectedCourseTier(tier);
    if (onSelectTrack) {
      onSelectTrack(tier);
    }
  };

  return (
    <section id="course-details" className="w-full bg-[#fbfbfd] py-8 sm:py-14 px-3.5 sm:px-6 md:px-8 border-b border-[#e5e5ea] select-none">
      <div className="max-w-[1180px] mx-auto space-y-6 sm:space-y-10">

        {/* Course Switcher Selector Banner */}
        <div className="bg-white rounded-2xl sm:rounded-3xl p-3 sm:p-4 border border-[#e5e5ea] shadow-xs flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 pr-1 w-full md:w-auto">
            <span className="text-[12px] sm:text-[13px] font-bold text-[#1d1d1f]">اختر الدورة التدريبية المطلوبة:</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-2 w-full md:w-auto">
            {/* Course 1: Fundamentals */}
            <button
              onClick={() => handleSwitchCourse('fundamentals')}
              className={`flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl sm:rounded-2xl border text-right transition-all apple-btn-active ${
                selectedCourseTier === 'fundamentals'
                  ? 'bg-[#0066cc]/10 border-[#0066cc] text-[#0066cc] shadow-xs ring-1 ring-[#0066cc]'
                  : 'bg-[#f5f5f7] border-[#e5e5ea] text-[#555555] hover:bg-white'
              }`}
            >
              <div>
                <div className="text-[11px] sm:text-[11.5px] font-bold text-[#1d1d1f]">1. أساسيات السوفت وير</div>
                <div className="text-[9px] sm:text-[9.5px] text-[#7a7a7a] font-bold">12 ساعة • 6 محاضرات</div>
              </div>
              <span className="text-[11.5px] sm:text-[12px] font-extrabold text-[#0066cc] shrink-0">{fundPriceInfo.formatted}</span>
            </button>

            {/* Course 2: Comprehensive */}
            <button
              onClick={() => handleSwitchCourse('comprehensive')}
              className={`flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl sm:rounded-2xl border text-right transition-all apple-btn-active ${
                selectedCourseTier === 'comprehensive'
                  ? 'bg-[#1d1d1f] border-[#1d1d1f] text-white shadow-md ring-1 ring-[#1d1d1f]'
                  : 'bg-[#f5f5f7] border-[#e5e5ea] text-[#555555] hover:bg-white'
              }`}
            >
              <div>
                <div className="flex items-center gap-1">
                  <span className="text-[11px] sm:text-[11.5px] font-bold">2. الدورة الشاملة</span>
                  <span className="bg-[#ff9f0a] text-black text-[8px] font-extrabold px-1.5 py-0.2 rounded-full">الأشمل</span>
                </div>
                <div className={`text-[9px] sm:text-[9.5px] font-bold ${selectedCourseTier === 'comprehensive' ? 'text-[#a1a1a6]' : 'text-[#7a7a7a]'}`}>
                  45 ساعة • 18 محاضرة
                </div>
              </div>
              <div className="text-left shrink-0">
                <span className={`text-[11.5px] sm:text-[12px] font-extrabold ${selectedCourseTier === 'comprehensive' ? 'text-[#30d158]' : 'text-[#0066cc]'}`}>
                  {compPriceInfo.formatted}
                </span>
              </div>
            </button>

            {/* Course 3: Network Unlock (SIM Carrier Lock) */}
            <button
              onClick={() => handleSwitchCourse('network-unlock')}
              className={`flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl sm:rounded-2xl border text-right transition-all apple-btn-active ${
                selectedCourseTier === 'network-unlock'
                  ? 'bg-[#0a2540] border-[#2c8fff] text-white shadow-md ring-1 ring-[#2c8fff]'
                  : 'bg-[#f5f5f7] border-[#e5e5ea] text-[#555555] hover:bg-white'
              }`}
            >
              <div>
                <div className="flex items-center gap-1">
                  <span className="text-[11px] sm:text-[11.5px] font-bold">3. قفل الشبكات</span>
                  <span className="bg-[#2c8fff] text-white text-[8px] font-extrabold px-1.5 py-0.2 rounded-full">🔓</span>
                </div>
                <div className={`text-[9px] sm:text-[9.5px] font-bold ${selectedCourseTier === 'network-unlock' ? 'text-[#a8c8e8]' : 'text-[#7a7a7a]'}`}>
                  8 ساعات • 4 أيام
                </div>
              </div>
              <span className={`text-[11.5px] sm:text-[12px] font-extrabold shrink-0 ${selectedCourseTier === 'network-unlock' ? 'text-[#2c8fff]' : 'text-[#0066cc]'}`}>
                {netPriceInfo.formatted}
              </span>
            </button>

            {/* Course 4: MDM Unlock — The 3 Solutions */}
            <button
              onClick={() => handleSwitchCourse('mdm-unlock')}
              className={`flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl sm:rounded-2xl border text-right transition-all apple-btn-active ${
                selectedCourseTier === 'mdm-unlock'
                  ? 'bg-gradient-to-r from-[#1a1429] to-[#2c1d4d] border-[#a855f7] text-white shadow-md ring-1 ring-[#a855f7]'
                  : 'bg-[#f5f5f7] border-[#e5e5ea] text-[#555555] hover:bg-white'
              }`}
            >
              <div>
                <div className="flex items-center gap-1">
                  <span className="text-[11px] sm:text-[11.5px] font-bold">4. قفل MDM</span>
                  <span className="bg-[#a855f7] text-white text-[8px] font-extrabold px-1.5 py-0.2 rounded-full">🛡️ 3 حلول</span>
                </div>
                <div className={`text-[9px] sm:text-[9.5px] font-bold ${selectedCourseTier === 'mdm-unlock' ? 'text-[#e9d5ff]' : 'text-[#7a7a7a]'}`}>
                  15 ساعة • 5 أيام
                </div>
              </div>
              <span className={`text-[11.5px] sm:text-[12px] font-extrabold shrink-0 ${selectedCourseTier === 'mdm-unlock' ? 'text-[#e9d5ff]' : 'text-[#7e22ce]'}`}>
                {mdmPriceInfo.formatted}
              </span>
            </button>

            {/* Course 5: Server Unlock */}
            <button
              onClick={() => handleSwitchCourse('server-unlock')}
              className={`flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl sm:rounded-2xl border text-right transition-all apple-btn-active ${
                selectedCourseTier === 'server-unlock'
                  ? 'bg-gradient-to-r from-[#0c2438] to-[#123e63] border-[#38bdf8] text-white shadow-md ring-1 ring-[#38bdf8]'
                  : 'bg-[#f5f5f7] border-[#e5e5ea] text-[#555555] hover:bg-white'
              }`}
            >
              <div>
                <div className="flex items-center gap-1">
                  <span className="text-[11px] sm:text-[11.5px] font-bold">5. سيرفرات الفك</span>
                  <span className="bg-[#0284c7] text-white text-[8px] font-extrabold px-1.5 py-0.2 rounded-full">⚡</span>
                </div>
                <div className={`text-[9px] sm:text-[9.5px] font-bold ${selectedCourseTier === 'server-unlock' ? 'text-[#bae6fd]' : 'text-[#7a7a7a]'}`}>
                  3 ساعات • يومان
                </div>
              </div>
              <span className={`text-[11.5px] sm:text-[12px] font-extrabold shrink-0 ${selectedCourseTier === 'server-unlock' ? 'text-[#7dd3fc]' : 'text-[#0284c7]'}`}>
                {serverPriceInfo.formatted}
              </span>
            </button>

            {/* Course 6: iCloud & Screen Passcode */}
            <button
              onClick={() => handleSwitchCourse('icloud-unlock')}
              className={`flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl sm:rounded-2xl border text-right transition-all apple-btn-active ${
                selectedCourseTier === 'icloud-unlock'
                  ? 'bg-gradient-to-r from-[#1c1c1e] to-[#2c2c2e] border-[#ff375f] text-white shadow-md ring-1 ring-[#ff375f]'
                  : 'bg-[#f5f5f7] border-[#e5e5ea] text-[#555555] hover:bg-white'
              }`}
            >
              <div>
                <div className="flex items-center gap-1">
                  <span className="text-[11px] sm:text-[11.5px] font-bold">6. الآيكلاود وقفل الشاشة</span>
                  <span className="bg-[#ff375f] text-white text-[8px] font-extrabold px-1.5 py-0.2 rounded-full">🍏 حصري</span>
                </div>
                <div className={`text-[9px] sm:text-[9.5px] font-bold ${selectedCourseTier === 'icloud-unlock' ? 'text-[#ff9bb0]' : 'text-[#7a7a7a]'}`}>
                  18 ساعة • 6 أيام (3س/يوم)
                </div>
              </div>
              <span className={`text-[11.5px] sm:text-[12px] font-extrabold shrink-0 ${selectedCourseTier === 'icloud-unlock' ? 'text-[#ff375f]' : 'text-[#ff375f]'}`}>
                {icloudPriceInfo.formatted}
              </span>
            </button>
          </div>
        </div>

        {/* 1. Header Card with Course Summary & Pricing */}
        <div className="bg-white rounded-2xl sm:rounded-[32px] p-4 sm:p-10 border border-[#e5e5ea] shadow-xl relative overflow-hidden">
          
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 sm:gap-8 pb-6 sm:pb-8 border-b border-[#f0f0f2]">
            <div className="space-y-2.5 sm:space-y-3 max-w-[700px]">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <span className={`px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full text-[11px] sm:text-[12px] font-bold text-white ${
                  isICloudUnlock
                    ? 'bg-gradient-to-r from-[#1c1c1e] to-[#ff375f]'
                    : isComprehensive
                    ? 'bg-[#1d1d1f]'
                    : isServerUnlock
                    ? 'bg-[#0284c7]'
                    : isMdmUnlock
                    ? 'bg-[#7e22ce]'
                    : 'bg-[#0066cc]'
                }`}>
                  {isICloudUnlock
                    ? 'دورة التعامل مع الآيكلاود وقفل الشاشة (Apple iOS & iPadOS)'
                    : isComprehensive
                    ? 'الدورة التدريبية الشاملة 2026'
                    : isServerUnlock
                    ? 'دورة السيرفرات الاحترافية (تدريب عملي بحت)'
                    : isMdmUnlock
                    ? 'دورة MDM المهنية (الحلول الثلاثية)'
                    : 'الدورة التأسيسية المعتمدة'}
                </span>
                {isICloudUnlock ? (
                  <>
                    <span className="bg-[#ff375f]/15 text-[#ff375f] px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full text-[11px] sm:text-[12px] font-bold">
                      iPhone (من 5s حتى 18 Pro Max)
                    </span>
                    <span className="bg-[#ff9f0a]/15 text-[#b25e00] px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full text-[11px] sm:text-[12px] font-bold">
                      iPad (Pro / Air / Mini / Standard)
                    </span>
                    <span className="bg-[#30d158]/15 text-[#006622] px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full text-[11px] sm:text-[12px] font-bold">
                      حماية الفني والمسؤولية القانونية
                    </span>
                  </>
                ) : (
                  <>
                    <span className="bg-[#3DDC84]/15 text-[#006622] px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full text-[11px] sm:text-[12px] font-bold">
                      Android (14+ براند)
                    </span>
                    <span className="bg-[#ff6900]/15 text-[#c24400] px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full text-[11px] sm:text-[12px] font-bold">
                      HyperOS شاومي
                    </span>
                    <span className="bg-[#1d1d1f]/10 text-[#1d1d1f] px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full text-[11px] sm:text-[12px] font-bold">
                      iOS آيفون وآيباد
                    </span>
                  </>
                )}
              </div>

              <h2 className="text-[22px] sm:text-[34px] font-bold text-[#1d1d1f] leading-tight">
                {activeCourse.title}
              </h2>
              <p className="text-[13px] sm:text-[16px] text-[#555555] font-bold leading-relaxed">
                {activeCourse.subtitle}
              </p>
            </div>

            {/* Price Box */}
            <div className="bg-[#f5f5f7] border border-[#d2d2d7] p-4 sm:p-6 rounded-2xl text-center min-w-full sm:min-w-[270px] shrink-0">
              <span className="text-[11px] sm:text-[12px] text-[#7a7a7a] font-bold block mb-1">رسوم الالتحاق بالدورة:</span>
              <div className="flex items-baseline justify-center gap-2 mb-1">
                <span className="text-[28px] sm:text-[38px] font-extrabold text-[#0066cc]">
                  {priceInfo.formatted}
                </span>
                {activeCourse.originalPrice > activeCourse.price && (
                  <span className="text-[14px] sm:text-[16px] text-[#86868b] line-through font-bold">
                    {origPriceInfo.formatted}
                  </span>
                )}
              </div>
              <span className="text-[11px] text-[#30d158] font-bold block mb-3 sm:mb-4">
                {savingsText}
              </span>

              <button
                onClick={() => onOpenCheckout(activeCourse.id)}
                className="w-full bg-[#0066cc] hover:bg-[#0071e3] text-white text-[13px] sm:text-[14px] font-bold py-2.5 px-4 rounded-xl transition-all apple-btn-active shadow-md flex items-center justify-center gap-2"
              >
                <span>سجل في هذه الدورة الآن</span>
                <ArrowLeft className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Schedule Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 pt-5 sm:pt-6 text-right">
            <div className="flex items-start gap-2.5 sm:gap-3">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#0066cc]/10 text-[#0066cc] flex items-center justify-center shrink-0">
                <Clock className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <span className="text-[10px] sm:text-[11px] text-[#86868b] font-bold block">إجمالي الساعات</span>
                <span className="text-[12px] sm:text-[14px] font-bold text-[#1d1d1f]">{activeCourse.durationHours} ساعة</span>
                <span className="text-[10px] sm:text-[11px] text-[#555555] block">{activeCourse.lecturesCount} محاضرة</span>
              </div>
            </div>

            <div className="flex items-start gap-2.5 sm:gap-3">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#30d158]/10 text-[#30d158] flex items-center justify-center shrink-0">
                <Calendar className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <span className="text-[10px] sm:text-[11px] text-[#86868b] font-bold block">مدة الانعقاد</span>
                <span className="text-[12px] sm:text-[14px] font-bold text-[#1d1d1f]">
                  {isICloudUnlock ? '6 أيام متتالية' : isServerUnlock ? 'يومان (محاضرتان)' : `${activeCourse.weeksCount} أسابيع`}
                </span>
                <span className="text-[10px] sm:text-[11px] text-[#555555] block">
                  {isICloudUnlock ? '3 ساعات/يوم (استراحة 15د)' : isServerUnlock ? '90 دقيقة لكل يوم' : 'محاضرات مكثفة'}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2.5 sm:gap-3">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#ff9f0a]/10 text-[#ff9f0a] flex items-center justify-center shrink-0">
                <Laptop className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <span className="text-[10px] sm:text-[11px] text-[#86868b] font-bold block">طريقة التدريب</span>
                <span className="text-[12px] sm:text-[14px] font-bold text-[#1d1d1f]">
                  {isICloudUnlock ? 'تدريب عملي مباشر على أجهزة Apple' : isComprehensive ? '40% نظري + 60% عملي' : isServerUnlock ? '100% تدريب عملي تطبيقي' : 'نظري + عملي'}
                </span>
                <span className="text-[10px] sm:text-[11px] text-[#555555] block">
                  {isICloudUnlock ? 'iPhone + iPad حقيقية' : 'أجهزة وسيرفرات حية'}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2.5 sm:gap-3">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#bf5af2]/10 text-[#bf5af2] flex items-center justify-center shrink-0">
                <Award className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <span className="text-[10px] sm:text-[11px] text-[#86868b] font-bold block">الشهادة الممنوحة</span>
                <span className="text-[12px] sm:text-[14px] font-bold text-[#1d1d1f]">
                  {isServerUnlock ? 'بدون شهادة' : 'شهادة إتمام معتمدة'}
                </span>
                <span className="text-[10px] sm:text-[11px] text-[#555555] block">
                  {isICloudUnlock ? 'كود APL-XXX مع QR' : isServerUnlock ? 'تدريب عملي تقني بحت' : `كود ${isComprehensive ? 'YSM-XXX' : isMdmUnlock ? 'MDM-XXX' : 'yaz-XXX'}`}
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* SPECIAL SECTION FOR SERVER UNLOCK: Servers & Cost Comparison */}
        {isServerUnlock && (
          <div className="bg-gradient-to-br from-[#0c2438] via-[#103452] to-[#081827] text-white rounded-2xl sm:rounded-[32px] p-4 sm:p-8 border border-[#1e4e75] shadow-2xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div>
                <span className="text-[11px] font-bold text-[#38bdf8] bg-[#38bdf8]/20 px-2.5 py-0.5 rounded-full border border-[#38bdf8]/40 mb-1 inline-block">
                  جوهر دورة السيرفرات: تحليل المنظومة ومقارنة التكاليف
                </span>
                <h3 className="text-[18px] sm:text-[24px] font-bold text-white">
                  دليل مقارنة سيرفرات فك الأقفال والأسعار والخدمات
                </h3>
              </div>
              <span className="text-[11px] text-[#38bdf8] font-bold">
                ⚡ فك SIM • Mi Account • Samsung KG • iCloud • FRP
              </span>
            </div>

            {/* Server Types Architecture 3-Column */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-right">
              {/* Type 1: Official Direct OEM */}
              <div className="bg-white/5 border border-[#38bdf8]/30 rounded-2xl p-4 sm:p-5 flex flex-col justify-between hover:border-[#38bdf8] transition-all">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="bg-[#0284c7] text-white text-[10.5px] font-extrabold px-2.5 py-0.5 rounded-full">
                      النوع 1: السيرفرات الرسمية (OEM)
                    </span>
                    <ShieldCheck className="w-5 h-5 text-[#38bdf8]" />
                  </div>
                  <h4 className="text-[15px] font-bold text-white mb-2">Direct OEM Access (Apple GSX / Samsung)</h4>
                  <p className="text-[11.5px] text-gray-300 leading-relaxed mb-3">
                    توقيع رقمي بمفاتيح RSA مشفرة عبر سيرفرات المصنع الرسمية. الحل الدائم المعتمد الذي يقبل التحديثات وضبط المصنع.
                  </p>
                  <ul className="text-[11px] text-gray-300 space-y-1.5 border-t border-white/10 pt-2.5">
                    <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-[#38bdf8]" /> فك دائم بنسبة 100%</li>
                    <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-[#38bdf8]" /> لا يبطل الضمان الرسمي</li>
                    <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-[#38bdf8]" /> يتطلب أجهزة Clean غير مبلغ عنها</li>
                  </ul>
                </div>
              </div>

              {/* Type 2: Leaked Keys & Tokens */}
              <div className="bg-white/5 border border-[#fbbf24]/30 rounded-2xl p-4 sm:p-5 flex flex-col justify-between hover:border-[#fbbf24] transition-all">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="bg-[#d97706] text-white text-[10.5px] font-extrabold px-2.5 py-0.5 rounded-full">
                      النوع 2: السيرفرات المسربة (Leaked Keys)
                    </span>
                    <Key className="w-5 h-5 text-[#fbbf24]" />
                  </div>
                  <h4 className="text-[15px] font-bold text-white mb-2">حسابات موظفي الصيانة المسربة والأرصدة</h4>
                  <p className="text-[11.5px] text-gray-300 leading-relaxed mb-3">
                    استخدام صلاحيات موظفين معتمدين ومفاتيح مسربة عبر وسطاء دوليين لتنفيذ عمليات الفك بأرصدة Tokens مدفوعة.
                  </p>
                  <ul className="text-[11px] text-gray-300 space-y-1.5 border-t border-white/10 pt-2.5">
                    <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-[#fbbf24]" /> سرعة في تنفيذ الطلب</li>
                    <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-[#fbbf24]" /> أسعار متغيرة حسب السوق</li>
                    <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-[#fbbf24]" /> تعلم كيفية تجنب خسارة الأرصدة والنصب</li>
                  </ul>
                </div>
              </div>

              {/* Type 3: BootROM & Auth Bypass Exploits */}
              <div className="bg-white/5 border border-[#34d399]/30 rounded-2xl p-4 sm:p-5 flex flex-col justify-between hover:border-[#34d399] transition-all">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="bg-[#059669] text-white text-[10.5px] font-extrabold px-2.5 py-0.5 rounded-full">
                      النوع 3: ثغرات المعالجات (Bypass Exploits)
                    </span>
                    <Cpu className="w-5 h-5 text-[#34d399]" />
                  </div>
                  <h4 className="text-[15px] font-bold text-white mb-2">تخطي مصادقة السيرفر SLA / DAA محلياً</h4>
                  <p className="text-[11.5px] text-gray-300 leading-relaxed mb-3">
                    استغلال ثغرات عتادية في معالجات MTK و Qualcomm (مثل MTK Auth Bypass) لتخطي فحص السيرفر والبرمجة مجاناً.
                  </p>
                  <ul className="text-[11px] text-gray-300 space-y-1.5 border-t border-white/10 pt-2.5">
                    <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-[#34d399]" /> توفير آلاف الدولارات في السيرفرات</li>
                    <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-[#34d399]" /> فك فوري خلال ثوانٍ عبر الكيبل</li>
                    <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-[#34d399]" /> يدعم أغلب أجهزة الفئة الاقتصادية والمتوسطة</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Interactive Server Service Cost & Diagnostic Tool */}
            <div className="bg-black/30 border border-white/10 rounded-2xl p-4 sm:p-6 text-right">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                <h4 className="text-[15px] font-bold text-white flex items-center gap-2">
                  <Coins className="w-4 h-4 text-[#38bdf8]" />
                  <span>حاسبة ومقارنة أسعار خدمات السيرفرات في السوق:</span>
                </h4>
                <span className="text-[11px] text-[#38bdf8] font-bold">اختر نوع القفل للاطلاع على التكلفة والمنصة المقترحة</span>
              </div>

              {/* Service Tabs */}
              <div className="flex flex-wrap gap-2 mb-4">
                {(Object.keys(serverServiceData) as Array<keyof typeof serverServiceData>).map(key => (
                  <button
                    key={key}
                    onClick={() => setSelectedServerService(key)}
                    className={`px-3 py-1.5 rounded-xl text-[11.5px] font-bold transition-all ${
                      selectedServerService === key
                        ? 'bg-[#0284c7] text-white shadow-md'
                        : 'bg-white/5 text-gray-300 hover:bg-white/10 border border-white/10'
                    }`}
                  >
                    {key === 'sim' && 'قفل الشبكة SIM'}
                    {key === 'mi' && 'حساب شاومي Mi Account'}
                    {key === 'kg' && 'Samsung KG / Knox'}
                    {key === 'icloud' && 'iCloud Clean'}
                    {key === 'frp' && 'FRP Server Token'}
                  </button>
                ))}
              </div>

              {/* Active Service Card */}
              {(() => {
                const s = serverServiceData[selectedServerService];
                return (
                  <div className="bg-white/5 border border-white/10 rounded-xl p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div>
                      <span className="text-[10px] text-gray-400 block mb-0.5">الخدمة المطلوبة:</span>
                      <span className="text-[13px] font-bold text-white">{s.title}</span>
                      <span className="text-[10px] text-[#38bdf8] block mt-1">المنصات: {s.bestServer}</span>
                    </div>

                    <div>
                      <span className="text-[10px] text-gray-400 block mb-0.5">متوسط السعر في السيرفرات:</span>
                      <span className="text-[16px] font-extrabold text-[#34d399]">{s.priceRange}</span>
                      <span className="text-[10px] text-gray-400 block mt-1">مدة الإنجاز: {s.turnaround}</span>
                    </div>

                    <div>
                      <span className="text-[10px] text-gray-400 block mb-0.5">آلية التنفيذ:</span>
                      <span className="text-[11.5px] text-gray-200 font-bold block">{s.method}</span>
                      <span className={`text-[10px] font-bold inline-block mt-1 px-2 py-0.5 rounded ${s.cleanOnly ? 'bg-amber-500/20 text-amber-300' : 'bg-green-500/20 text-green-300'}`}>
                        {s.cleanOnly ? 'يشترط جهاز Clean فقط' : 'يدعم جميع الحالات'}
                      </span>
                    </div>

                    <div className="border-t md:border-t-0 md:border-r border-white/10 md:pr-4">
                      <span className="text-[10px] text-amber-300 font-bold block mb-0.5">💡 نصيحة فنية من المدرب يزن سلاق:</span>
                      <p className="text-[11px] text-gray-300 leading-relaxed">{s.tip}</p>
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* Recommended Platforms Directory */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 sm:p-5 text-right">
              <h4 className="text-[14px] font-bold text-white mb-3 flex items-center gap-2">
                <Globe className="w-4 h-4 text-[#38bdf8]" />
                <span>دليل السيرفرات والأدوات العالمية المعتمدة التي ستتعلم التعامل معها:</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 text-[11px]">
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                  <span className="font-bold text-[#38bdf8] block mb-0.5">Doctor SIM & Unlock Base</span>
                  <span className="text-gray-300">فك الشبكات الرسمي لأكثر من 1000 طراز ومقارنة أسعار المشغلين.</span>
                </div>
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                  <span className="font-bold text-[#38bdf8] block mb-0.5">IMEI.org & IMEI24 Diagnostic</span>
                  <span className="text-gray-300">فحص Blacklist، FMI، وضمان عدم خسارة الرصيد في السيرفر قبل الطلب.</span>
                </div>
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                  <span className="font-bold text-[#38bdf8] block mb-0.5">Chimera Tool & Z3X Pandora</span>
                  <span className="text-gray-300">توليد Tokens مشفرة وفك حسابات وحماية Knox وسيرفرات سامسونج.</span>
                </div>
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                  <span className="font-bold text-[#38bdf8] block mb-0.5">Decodeage Pro & GSX Portals</span>
                  <span className="text-gray-300">سيرفرات التجاوز المباشر لأجهزة Apple و Xiaomi و Realme.</span>
                </div>
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                  <span className="font-bold text-[#38bdf8] block mb-0.5">MTK Auth Bypass Utilities</span>
                  <span className="text-gray-300">تخطي حماية السيرفر SLA/DAA مجاناً لمعالجات ميدياتك بضغطة زر.</span>
                </div>
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                  <span className="font-bold text-[#38bdf8] block mb-0.5">SamFW & UnlockTool Servers</span>
                  <span className="text-gray-300">توليد أكواد وتخطي FRP وتحديث البوتلودر عن بُعد بأسعار الجملة.</span>
                </div>
              </div>
            </div>

            {/* Legal and Practical Note */}
            <div className="bg-[#38bdf8]/10 border border-[#38bdf8]/30 rounded-2xl p-3.5 flex items-start gap-3 text-right">
              <AlertTriangle className="w-5 h-5 text-[#38bdf8] shrink-0 mt-0.5" />
              <div>
                <h5 className="text-[12px] font-bold text-[#38bdf8] mb-0.5">تنويه الدورة والشهادة:</h5>
                <p className="text-[10.5px] sm:text-[11px] text-gray-300 leading-relaxed">
                  هذه الدورة تركز بنسبة 100% على التدريب العملي المالي والتقني لفنيي الصيانة لتجنب الاحتيال وخسارة الأرصدة ورفع هوامش أرباح المحلات، ولذلك فهي <strong className="text-white">بدون شهادة ورقية</strong> لأن قيمتها الحقيقية في التطبيق الميداني الفوري. وتتطلب الالتزام بالقوانين وعدم التعامل مع أي أجهزة مسروقة أو غير نظامية.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* SPECIAL SECTION FOR MDM: The 3 Solutions Matrix */}
        {isMdmUnlock && (
          <div className="bg-gradient-to-br from-[#121214] via-[#1c1c1e] to-[#0d0914] text-white rounded-2xl sm:rounded-[32px] p-4 sm:p-8 border border-[#2c2c2e] shadow-2xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div>
                <span className="text-[11px] font-bold text-[#a855f7] bg-[#a855f7]/20 px-2.5 py-0.5 rounded-full border border-[#a855f7]/40 mb-1 inline-block">
                  جوهر الدورة: مقارنة المسارات الثلاثة
                </span>
                <h3 className="text-[18px] sm:text-[24px] font-bold text-white">
                  المسارات الثلاثة لحل قفل MDM وإدارة الأجهزة
                </h3>
              </div>
              <span className="text-[11px] text-[#30d158] font-bold">
                ✓ تغطية شاملة لـ Apple و Android
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-right">
              {/* Path 1: Legal & Permanent */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 sm:p-5 flex flex-col justify-between hover:border-[#30d158]/50 transition-all">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="bg-[#30d158] text-black text-[10.5px] font-extrabold px-2.5 py-0.5 rounded-full">
                      المسار الأول (الرسمي)
                    </span>
                    <ShieldCheck className="w-5 h-5 text-[#30d158]" />
                  </div>
                  <h4 className="text-[15px] font-bold text-white mb-2">الحذف الدائم والقانوني</h4>
                  <p className="text-[11.5px] text-gray-300 leading-relaxed mb-3">
                    التواصل الرسمي عبر Apple Business Manager و Google Zero-touch ورفع طلبات فك القيد المعتمدة مع إثبات الملكية.
                  </p>
                  <ul className="text-[11px] text-gray-300 space-y-1.5 border-t border-white/10 pt-2.5">
                    <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-[#30d158]" /> حل دائم بنسبة 100%</li>
                    <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-[#30d158]" /> يقبل التحديث والفورمات بأمان</li>
                    <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-[#30d158]" /> قانوني ورسمي بالكامل</li>
                  </ul>
                </div>
              </div>

              {/* Path 2: Bypass */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 sm:p-5 flex flex-col justify-between hover:border-[#2c8fff]/50 transition-all">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="bg-[#2c8fff] text-white text-[10.5px] font-extrabold px-2.5 py-0.5 rounded-full">
                      المسار الثاني (التجاوز)
                    </span>
                    <Smartphone className="w-5 h-5 text-[#2c8fff]" />
                  </div>
                  <h4 className="text-[15px] font-bold text-white mb-2">التجاوز والتخطي (Bypass)</h4>
                  <p className="text-[11.5px] text-gray-300 leading-relaxed mb-3">
                    استخدام أدوات التجاوز السريع iBypasser و CheckM8 و DNS Bypass وأوامر ADB لعزل بروتوكول MDM مؤقتاً.
                  </p>
                  <ul className="text-[11px] text-gray-300 space-y-1.5 border-t border-white/10 pt-2.5">
                    <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-[#2c8fff]" /> حل فوري وسريع في دقائق</li>
                    <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-[#2c8fff]" /> ممتاز لحالات الطوارئ الميدانية</li>
                    <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-[#2c8fff]" /> قد يعود القفل بعد ضبط المصنع</li>
                  </ul>
                </div>
              </div>

              {/* Path 3: Permanent Unofficial */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 sm:p-5 flex flex-col justify-between hover:border-[#a855f7]/50 transition-all">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="bg-[#a855f7] text-white text-[10.5px] font-extrabold px-2.5 py-0.5 rounded-full">
                      المسار الثالث (دائم غير رسمي)
                    </span>
                    <FolderLock className="w-5 h-5 text-[#a855f7]" />
                  </div>
                  <h4 className="text-[15px] font-bold text-white mb-2">الحذف الدائم غير الرسمي</h4>
                  <p className="text-[11.5px] text-gray-300 leading-relaxed mb-3">
                    تعديل ملفات النسخ الاحتياطي (Backup Manipulation) في iOS، فك Bootloader وحرق رومات مخصصة في Android.
                  </p>
                  <ul className="text-[11px] text-gray-300 space-y-1.5 border-t border-white/10 pt-2.5">
                    <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-[#a855f7]" /> حذف جذري لقيود Configuration</li>
                    <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-[#a855f7]" /> حل دائم بدون إعادة التسجيل</li>
                    <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-[#a855f7]" /> إدارة المخاطر وتجنب التعليق</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Email Template Tool & Interactive Checklist Toggle */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-2">
              
              {/* Interactive Checklist */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 sm:p-5 text-right">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h4 className="text-[14px] font-bold text-white flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#30d158]" />
                    <span>القائمة المرجعية السريعة (Checklist) قبل شراء أي جهاز:</span>
                  </h4>
                  <span className="text-[10px] bg-[#30d158]/20 text-[#30d158] px-2 py-0.5 rounded-full font-bold">
                    {Object.values(checkedItems).filter(Boolean).length} / {mdmChecklist.length}
                  </span>
                </div>
                <p className="text-[11px] text-gray-400 mb-3">
                  انقر على البنود لفحص الجهاز والتأكد من خلوه التام من قيود MDM قبل الشراء:
                </p>
                <div className="space-y-1.5 max-h-[220px] overflow-y-auto pr-1">
                  {mdmChecklist.map((item, idx) => (
                    <div 
                      key={idx}
                      onClick={() => toggleChecklist(idx)}
                      className={`flex items-start gap-2 p-2 rounded-xl border text-[11px] font-bold cursor-pointer transition-all ${
                        checkedItems[idx] 
                          ? 'bg-[#30d158]/15 border-[#30d158]/40 text-[#30d158]' 
                          : 'bg-white/5 border-white/5 text-gray-300 hover:bg-white/10'
                      }`}
                    >
                      <div className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 mt-0.5 ${
                        checkedItems[idx] ? 'bg-[#30d158] border-[#30d158] text-black' : 'border-gray-500'
                      }`}>
                        {checkedItems[idx] && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                      <span className="leading-tight">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Official Email Template */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 sm:p-5 text-right flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h4 className="text-[14px] font-bold text-white flex items-center gap-2">
                      <Send className="w-4 h-4 text-[#2c8fff]" />
                      <span>قالب الإيميل والتذكرة الرسمية لمراسلة قسم IT:</span>
                    </h4>
                    <span className="text-[10px] bg-[#2c8fff]/20 text-[#2c8fff] px-2 py-0.5 rounded-full font-bold">
                      جاهز للاستخدام
                    </span>
                  </div>
                  <p className="text-[11px] text-gray-400 mb-3 leading-relaxed">
                    نموذج قانوني رسمي معتمد لمراسلة الشركات الأم ومسؤولي الأنظمة لفك قفل Apple Business Manager و Google Zero-touch.
                  </p>

                  <div className="bg-black/40 p-3 rounded-xl border border-white/10 text-[10.5px] text-gray-300 font-mono space-y-1 max-h-[140px] overflow-y-auto leading-relaxed">
                    <div className="text-[#a855f7] font-bold">الموضوع: طلب إزالة جهاز من حساب إدارة الأجهزة MDM</div>
                    <div>السادة / قسم تقنية المعلومات وتكنولوجيا الأنظمة المحترمين...</div>
                    <div className="text-gray-400">أرجو التكرم بإلغاء تسجيل وإزالة الجهاز الموضح بياناته أدناه من نظام إدارة الأجهزة الخاص بكم...</div>
                  </div>
                </div>

                <div className="pt-3 mt-3 border-t border-white/10 flex items-center justify-between">
                  <span className="text-[10.5px] text-gray-400">
                    {copiedEmail ? '✓ تم النسخ إلى الحافظة بنجاح!' : 'اضغط للنسخ والتعديل المباشر'}
                  </span>
                  <button
                    onClick={handleCopyEmailTemplate}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0066cc] hover:bg-[#0071e3] text-white text-[11px] font-bold transition-all shadow-sm"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{copiedEmail ? 'تم النسخ!' : 'نسخ القالب كاملاً'}</span>
                  </button>
                </div>
              </div>

            </div>

            {/* Legal Disclaimer Banner */}
            <div className="bg-[#ff9f0a]/10 border border-[#ff9f0a]/30 rounded-2xl p-3.5 flex items-start gap-3 text-right">
              <AlertTriangle className="w-5 h-5 text-[#ff9f0a] shrink-0 mt-0.5" />
              <div>
                <h5 className="text-[12px] font-bold text-[#ff9f0a] mb-0.5">إخلاء مسؤولية وتوجيه قانوني ملزم:</h5>
                <p className="text-[10.5px] sm:text-[11px] text-gray-300 leading-relaxed">
                  هذه الدورة مخصصة للأغراض التعليمية والمهنية المشروعة وفك القيود عن الأجهزة المملوكة قانونياً أو المباعة كأجهزة مستعملة بعد انتهاء عقود الشركات. يُحظر تماماً استخدام أي من هذه المهارات على أجهزة مسروقة أو مفقودة أو بطرق غير قانونية.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* SPECIAL SECTION FOR iCLOUD & SCREEN PASSCODE */}
        {isICloudUnlock && (
          <div className="bg-gradient-to-br from-[#0c0c0e] via-[#161618] to-[#1e1014] text-white rounded-2xl sm:rounded-[32px] p-4 sm:p-8 border border-[#2c2c2e] shadow-2xl space-y-7 sm:space-y-9">
            
            {/* 1. Header with Course Tracks */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div>
                  <span className="text-[11px] font-bold text-[#ff375f] bg-[#ff375f]/15 px-3 py-0.5 rounded-full border border-[#ff375f]/30 mb-1.5 inline-block">
                    🍏 تدريب تخصصي متقدم في أجهزة Apple
                  </span>
                  <h3 className="text-[18px] sm:text-[26px] font-bold text-white tracking-tight">
                    محاور ومسارات دورة التعامل مع الآيكلاود وقفل الشاشة
                  </h3>
                  <p className="text-[11px] sm:text-[12px] text-gray-300 mt-1">
                    6 أيام تدريبية مكثفة • 3 ساعات يومياً • استراحة 15 دقيقة بعد كل 3 ساعات • بإشراف المحاضر يزن سلاق
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] bg-[#30d158]/20 text-[#30d158] border border-[#30d158]/40 px-3 py-1 rounded-full font-bold">
                    خصم استثنائي لفترة محدودة
                  </span>
                </div>
              </div>

              {/* Sub-Tracks Selection Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                {/* Track 1: iPhone Only */}
                <div 
                  onClick={() => setActiveICloudTrack('iphone')}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                    activeICloudTrack === 'iphone'
                      ? 'bg-gradient-to-b from-[#2c1d24] to-[#1c1c1e] border-[#ff375f] ring-2 ring-[#ff375f]/50 shadow-xl'
                      : 'bg-white/5 border-white/10 hover:bg-white/10'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-1 mb-2">
                      <span className="text-[10px] font-extrabold bg-[#ff375f]/20 text-[#ff375f] px-2.5 py-0.5 rounded-full">
                        المسار الأكثر طلباً
                      </span>
                      <span className="text-[10px] text-gray-400 font-bold">42 طراز آيفون</span>
                    </div>
                    <h4 className="text-[15px] font-bold text-white mb-1 flex items-center gap-1.5">
                      <Smartphone className="w-4 h-4 text-[#ff375f]" />
                      <span>مسار أجهزة الآيفون (iPhone)</span>
                    </h4>
                    <p className="text-[11px] text-gray-300 leading-relaxed mb-3">
                      من iPhone 5s وحتى iPhone 18 Pro Max • تخطي شاشة القفل والـ Hello • التعامل مع ثغرات Checkm8 و Ramdisk وتخطي السيرفر.
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                    <div>
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-[20px] font-extrabold text-[#30d158]">750 ₪</span>
                        <span className="text-[11px] text-gray-400 line-through">3000 ₪</span>
                      </div>
                      <span className="text-[9.5px] text-[#ff375f] font-bold">وفر 2250 ₪ (خصم 75%)</span>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenCheckout('icloud-unlock');
                      }}
                      className="px-3 py-1.5 rounded-xl bg-[#ff375f] hover:bg-[#ff2a55] text-white text-[11px] font-bold shadow-sm"
                    >
                      تسجيل
                    </button>
                  </div>
                </div>

                {/* Track 2: iPad Only */}
                <div 
                  onClick={() => setActiveICloudTrack('ipad')}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                    activeICloudTrack === 'ipad'
                      ? 'bg-gradient-to-b from-[#2c1d24] to-[#1c1c1e] border-[#ff375f] ring-2 ring-[#ff375f]/50 shadow-xl'
                      : 'bg-white/5 border-white/10 hover:bg-white/10'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-1 mb-2">
                      <span className="text-[10px] font-extrabold bg-[#ff9f0a]/20 text-[#ff9f0a] px-2.5 py-0.5 rounded-full">
                        تخصص لوحي احترافي
                      </span>
                      <span className="text-[10px] text-gray-400 font-bold">36 طراز آيباد</span>
                    </div>
                    <h4 className="text-[15px] font-bold text-white mb-1 flex items-center gap-1.5">
                      <Tablet className="w-4 h-4 text-[#ff9f0a]" />
                      <span>مسار أجهزة الآيباد (iPad)</span>
                    </h4>
                    <p className="text-[11px] text-gray-300 leading-relaxed mb-3">
                      يشمل كافة طرازات iPad Pro و Air و Mini والجيل العادي (WiFi + Cellular) وتغيير أرقام الـ Serial وتخطي قيود التفعيل.
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                    <div>
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-[20px] font-extrabold text-[#30d158]">450 ₪</span>
                        <span className="text-[11px] text-gray-400 line-through">2000 ₪</span>
                      </div>
                      <span className="text-[9.5px] text-[#ff9f0a] font-bold">وفر 1550 ₪ (خصم 78%)</span>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenCheckout('icloud-unlock');
                      }}
                      className="px-3 py-1.5 rounded-xl bg-[#ff9f0a] hover:bg-[#e08905] text-black text-[11px] font-extrabold shadow-sm"
                    >
                      تسجيل
                    </button>
                  </div>
                </div>

                {/* Track 3: Combo (iPhone + iPad) */}
                <div 
                  onClick={() => setActiveICloudTrack('combo')}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                    activeICloudTrack === 'combo'
                      ? 'bg-gradient-to-b from-[#2c1d24] to-[#1c1c1e] border-[#30d158] ring-2 ring-[#30d158]/50 shadow-xl'
                      : 'bg-white/5 border-white/10 hover:bg-white/10'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-1 mb-2">
                      <span className="text-[10px] font-extrabold bg-[#30d158]/20 text-[#30d158] px-2.5 py-0.5 rounded-full">
                        العرض الذهبي الشامل
                      </span>
                      <span className="text-[10px] text-gray-400 font-bold">78 طرازاً كاملاً</span>
                    </div>
                    <h4 className="text-[15px] font-bold text-white mb-1 flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-[#30d158]" />
                      <span>الباقة المزدوجة (iPhone + iPad)</span>
                    </h4>
                    <p className="text-[11px] text-gray-300 leading-relaxed mb-3">
                      الدورة الكاملة والشاملة لجميع أجهزة أبل بدون استثناء، تمنحك احترافاً مطلقاً في الآيفون والآيباد مع استشارات ومتابعة ممتدة.
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                    <div>
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-[20px] font-extrabold text-[#30d158]">1000 ₪</span>
                        <span className="text-[11px] text-gray-400 line-through">5000 ₪</span>
                      </div>
                      <span className="text-[9.5px] text-[#30d158] font-bold">وفر 4000 ₪ (أعلى توفير 80%)</span>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenCheckout('icloud-unlock');
                      }}
                      className="px-3 py-1.5 rounded-xl bg-[#30d158] hover:bg-[#28b84d] text-black text-[11px] font-extrabold shadow-sm"
                    >
                      تسجيل
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* 2. The 4 Fundamental Pillars */}
            <div className="space-y-3">
              <h4 className="text-[15px] sm:text-[17px] font-bold text-white flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#ff375f]" />
                <span>الركائز الأربع الجوهرية لمنهاج الدورة:</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {/* Pillar 1 */}
                <div className="bg-white/5 border border-white/10 p-4 rounded-2xl space-y-2">
                  <div className="w-8 h-8 rounded-xl bg-[#30d158]/20 text-[#30d158] flex items-center justify-center font-extrabold text-[13px]">
                    01
                  </div>
                  <h5 className="text-[13px] font-bold text-white">المسؤولية القانونية وحماية الفني</h5>
                  <p className="text-[11px] text-gray-300 leading-relaxed">
                    كيف تحمي محلك ونفسك من المساءلة الجنائية، كيفية التأكد من أن الزبون هو المالك الشرعي الحقيقي للجهاز وتوقيع عقد الخدمة الرسمي.
                  </p>
                </div>

                {/* Pillar 2 */}
                <div className="bg-white/5 border border-white/10 p-4 rounded-2xl space-y-2">
                  <div className="w-8 h-8 rounded-xl bg-[#0066cc]/20 text-[#2997ff] flex items-center justify-center font-extrabold text-[13px]">
                    02
                  </div>
                  <h5 className="text-[13px] font-bold text-white">قفل الشاشة وسحب البيانات</h5>
                  <p className="text-[11px] text-gray-300 leading-relaxed">
                    التعامل مع Passcode / Unavailable / Disabled، طرق سحب النسخ الاحتياطية عند الإمكانية وسحب ملفات التفعيل (Tokens) قبل أي فورمات.
                  </p>
                </div>

                {/* Pillar 3 */}
                <div className="bg-white/5 border border-white/10 p-4 rounded-2xl space-y-2">
                  <div className="w-8 h-8 rounded-xl bg-[#ff9f0a]/20 text-[#ff9f0a] flex items-center justify-center font-extrabold text-[13px]">
                    03
                  </div>
                  <h5 className="text-[13px] font-bold text-white">الفحص العميق وتحليل الأعطال</h5>
                  <p className="text-[11px] text-gray-300 leading-relaxed">
                    فحص النظام العميق، فك تشفير سجلات الأعطال (Panic Logs)، ومعالجة أخطاء الريستور الشهيرة (110، 1، 2، 3، 6، 8، 11، 1011).
                  </p>
                </div>

                {/* Pillar 4 */}
                <div className="bg-white/5 border border-white/10 p-4 rounded-2xl space-y-2">
                  <div className="w-8 h-8 rounded-xl bg-[#ff375f]/20 text-[#ff375f] flex items-center justify-center font-extrabold text-[13px]">
                    04
                  </div>
                  <h5 className="text-[13px] font-bold text-white">تخطي الآيكلاود والجيلبريك</h5>
                  <p className="text-[11px] text-gray-300 leading-relaxed">
                    طرق التخطي المعتمدة، تشغيل شبكات الاتصال SIM، بيئات Ramdisk التمهيدية، استغلال ثغرة Checkm8، وأدوات الجيلبريك الحديثة.
                  </p>
                </div>
              </div>
            </div>

            {/* 3. Interactive Apple Restore Error Diagnostic Table */}
            <div className="space-y-3 bg-black/40 p-4 sm:p-6 rounded-2xl border border-white/10">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <Cpu className="w-5 h-5 text-[#ff375f]" />
                  <h4 className="text-[15px] sm:text-[17px] font-bold text-white">
                    دليل تشخيص وإصلاح أخطاء تفليش وريستور نظام Apple iOS المعتمدة
                  </h4>
                </div>
                <span className="text-[11px] text-gray-400">
                  انقر على رمز الخطأ لمعرفة سببه الجذري وطريقة حله السليمة
                </span>
              </div>

              {/* Error Selector Tabs */}
              <div className="flex flex-wrap gap-2 pt-1">
                {appleRestoreErrors.map((err) => {
                  const isSelected = selectedICloudErrorCode === err.code;
                  return (
                    <button
                      key={err.code}
                      onClick={() => setSelectedICloudErrorCode(err.code)}
                      className={`px-3 py-1.5 rounded-xl text-[12px] font-bold border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#ff375f] text-white border-[#ff375f] shadow-md'
                          : 'bg-white/5 text-gray-300 border-white/10 hover:bg-white/10'
                      }`}
                    >
                      {err.badge}
                    </button>
                  );
                })}
              </div>

              {/* Selected Error Details Box */}
              {(() => {
                const currentErr = appleRestoreErrors.find(e => e.code === selectedICloudErrorCode) || appleRestoreErrors[0];
                return (
                  <div className="bg-[#1c1c1e] p-4 sm:p-5 rounded-2xl border border-white/10 space-y-3 text-right">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-[16px] sm:text-[18px] font-extrabold text-white">{currentErr.badge}:</span>
                        <span className="text-[13px] sm:text-[14px] font-bold text-gray-200">{currentErr.title}</span>
                      </div>
                      <span className={`text-[10.5px] font-bold px-2.5 py-0.5 rounded-full border ${currentErr.riskColor}`}>
                        {currentErr.risk}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[11.5px] pt-2 border-t border-white/10">
                      <div className="bg-white/5 p-3 rounded-xl border border-white/5 space-y-1">
                        <span className="text-[11px] font-bold text-[#ff9f0a] block">⚠️ السبب التقني الجذري للعطل:</span>
                        <p className="text-gray-300 leading-relaxed font-bold">{currentErr.cause}</p>
                      </div>

                      <div className="bg-white/5 p-3 rounded-xl border border-white/5 space-y-1">
                        <span className="text-[11px] font-bold text-[#30d158] block">✓ خطوات الحل والبرمجة المعتمدة في الدورة:</span>
                        <p className="text-gray-300 leading-relaxed font-bold">{currentErr.solution}</p>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* 4. Supported Devices List Browser */}
            <div className="space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <div className="flex items-center gap-2">
                  <Apple className="w-5 h-5 text-white" />
                  <h4 className="text-[15px] sm:text-[17px] font-bold text-white">
                    قائمة طرازات أجهزة Apple المدعومة تفصيلياً بالدورة:
                  </h4>
                </div>

                <div className="flex items-center gap-2">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="ابحث عن طراز (مثال: 15 Pro, Mini)..."
                      value={iCloudSearch}
                      onChange={(e) => setICloudSearch(e.target.value)}
                      className="bg-white/10 border border-white/20 rounded-xl px-3 py-1 text-[11px] text-white placeholder-gray-400 focus:outline-none focus:border-[#ff375f] w-[180px] sm:w-[220px]"
                    />
                    <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-2" />
                  </div>

                  {/* Filter Tabs */}
                  <div className="flex bg-white/10 p-0.5 rounded-xl border border-white/10 text-[11px]">
                    <button
                      onClick={() => setICloudDeviceTab('all')}
                      className={`px-2.5 py-1 rounded-lg font-bold transition-all ${iCloudDeviceTab === 'all' ? 'bg-[#ff375f] text-white' : 'text-gray-300'}`}
                    >
                      الكل
                    </button>
                    <button
                      onClick={() => setICloudDeviceTab('iphone')}
                      className={`px-2.5 py-1 rounded-lg font-bold transition-all ${iCloudDeviceTab === 'iphone' ? 'bg-[#ff375f] text-white' : 'text-gray-300'}`}
                    >
                      iPhone
                    </button>
                    <button
                      onClick={() => setICloudDeviceTab('ipad')}
                      className={`px-2.5 py-1 rounded-lg font-bold transition-all ${iCloudDeviceTab === 'ipad' ? 'bg-[#ff375f] text-white' : 'text-gray-300'}`}
                    >
                      iPad
                    </button>
                  </div>
                </div>
              </div>

              {/* Devices Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 max-h-[220px] overflow-y-auto p-3 bg-black/40 rounded-2xl border border-white/10">
                {supportedModelsList
                  .filter((dev) => {
                    const matchTab = 
                      iCloudDeviceTab === 'all' 
                        ? true 
                        : iCloudDeviceTab === 'iphone' 
                        ? dev.startsWith('iPhone') 
                        : dev.startsWith('iPad');
                    const matchSearch = dev.toLowerCase().includes(iCloudSearch.toLowerCase());
                    return matchTab && matchSearch;
                  })
                  .map((device, idx) => (
                    <div 
                      key={idx}
                      className="bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl p-2 text-center text-[10.5px] font-bold text-gray-200 transition-all flex items-center justify-center gap-1"
                    >
                      {device.startsWith('iPhone') ? (
                        <Smartphone className="w-3 h-3 text-[#ff375f] shrink-0" />
                      ) : (
                        <Tablet className="w-3 h-3 text-[#ff9f0a] shrink-0" />
                      )}
                      <span className="truncate">{device}</span>
                    </div>
                  ))}
              </div>
            </div>

            {/* 5. Legal Ownership Verification Contract Template */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 sm:p-5 text-right space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-[#30d158]" />
                  <h4 className="text-[14px] sm:text-[15px] font-bold text-white">
                    نموذج إقرار الملكية وإخلاء مسؤولية الفني (جاهز للطباعة والنسخ):
                  </h4>
                </div>
                <button
                  onClick={() => {
                    const text = 
                      "إقرار ملكية جهاز وتفويض صيانة برمجية\n\n" +
                      "أقر أنا الموقع أدناه بكامل قواي العقلية بأن الجهاز الموضح مواصفاته وسيرياله أدناه هو ملكي الشخصي الشرعي، وأنني المسؤول القانوني والجنائي الكامل عنه دون أدنى مسؤولية على محل الصيانة أو الفني القائم بالعمل.\n" +
                      "- اسم العميل الرباعي: ........................\n" +
                      "- رقم الهوية / جواز السفر: ........................\n" +
                      "- رقم الهاتف الشخصي: ........................\n" +
                      "- نوع وطراز الجهاز: ........................\n" +
                      "- رقم الـ IMEI / السيريال: ........................\n" +
                      "- نوع الخدمة المطلوبة: ريستور / تفليش / فحص عميق / تخطي قفل شاشة مصرح به\n" +
                      "- توقيع العميل: ........................\n" +
                      "- تاريخ الاستلام: ... / ... / 2026";
                    navigator.clipboard.writeText(text);
                    setCopiedContract(true);
                    setTimeout(() => setCopiedContract(false), 3000);
                  }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0066cc] hover:bg-[#0071e3] text-white text-[11px] font-bold transition-all self-start sm:self-auto"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{copiedContract ? '✓ تم النسخ بنجاح!' : 'نسخ النموذج القانوني'}</span>
                </button>
              </div>

              <p className="text-[11px] text-gray-300 leading-relaxed font-bold">
                في هذه الدورة نتعلم قاعدة أساسية لا تنازل عنها: حماية الفني تأتي في المقام الأول قبل أي ربح مالي. نلزم كل طالب باعتماد هذا الإقرار والتحقق من هوية الزبون ومطابقتها قبل الشروع في فحص أو سوفت وير أي جهاز مقفل.
              </p>
            </div>

            {/* Legal Warning */}
            <div className="bg-[#ff375f]/10 border border-[#ff375f]/30 rounded-2xl p-3.5 flex items-start gap-3 text-right">
              <AlertTriangle className="w-5 h-5 text-[#ff375f] shrink-0 mt-0.5" />
              <div>
                <h5 className="text-[12px] font-bold text-[#ff375f] mb-0.5">تحذير أمني وقانوني ملزم:</h5>
                <p className="text-[10.5px] sm:text-[11px] text-gray-300 leading-relaxed">
                  يُحظر استخدام أي من أدوات أو تقنيات فك أو تخطي القيود على أجهزة مسروقة، مفقودة (Lost Mode)، أو بطرق تخالف القوانين السارية. الغرض من الدورة هو تمكين فنيي الصيانة المعتمدين من فحص الأجهزة النظامية ومساعدة المالكين الشرعيين.
                </p>
              </div>
            </div>

          </div>
        )}

        {/* 2. What the Student Will Learn & Course Overview */}
        <div id="what-you-learn" className="bg-white rounded-2xl sm:rounded-[32px] p-4 sm:p-10 border border-[#e5e5ea] shadow-md space-y-8">
          
          {/* Course Detailed Description & Value Proposition */}
          <div className="bg-gradient-to-br from-[#f8f9fa] to-[#f1f3f5] p-5 sm:p-7 rounded-2xl border border-[#e5e5ea] space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#e5e5ea] pb-3.5">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#0066cc]/10 text-[#0066cc] flex items-center justify-center shrink-0">
                  <FileText className="w-4 h-4" />
                </div>
                <h4 className="text-[16px] sm:text-[18px] font-bold text-[#1d1d1f]">
                  وصف ومحتوى الدورة الشامل:
                </h4>
              </div>
              <span className="text-[11px] sm:text-[12px] bg-[#0066cc] text-white px-3 py-1 rounded-full font-bold self-start sm:self-auto">
                {activeCourse.durationHours} ساعة تدريبية معتمدة • {activeCourse.lecturesCount} محاضرات
              </span>
            </div>

            <p className="text-[13px] sm:text-[15px] text-[#333333] leading-relaxed font-bold text-right">
              {activeCourse.detailedDescription || activeCourse.tagline}
            </p>

            {/* Target Audience & Training Method Quick Chips */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 text-[12px]">
              <div className="bg-white p-3 rounded-xl border border-[#e0e0e0] flex items-start gap-2.5">
                <Target className="w-4 h-4 text-[#ff9f0a] shrink-0 mt-0.5" />
                <div>
                  <span className="font-extrabold text-[#1d1d1f] block mb-0.5">الفئة المستهدفة:</span>
                  <span className="text-[#555555] font-bold leading-normal">{activeCourse.targetAudience}</span>
                </div>
              </div>
              <div className="bg-white p-3 rounded-xl border border-[#e0e0e0] flex items-start gap-2.5">
                <Laptop className="w-4 h-4 text-[#30d158] shrink-0 mt-0.5" />
                <div>
                  <span className="font-extrabold text-[#1d1d1f] block mb-0.5">أسلوب التدريب:</span>
                  <span className="text-[#555555] font-bold leading-normal">{activeCourse.trainingMethod}</span>
                </div>
              </div>
            </div>
          </div>

          {/* What You Will Learn (Outcomes) Section */}
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#e5e5ea] pb-4">
              <div className="flex items-center gap-2.5 sm:gap-3">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#0066cc] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <BookOpen className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div>
                  <h3 className="text-[18px] sm:text-[24px] font-bold text-[#1d1d1f]">
                    ماذا ستتعلم في هذه الدورة؟ (الخبرات البعدية والمكتسبة)
                  </h3>
                  <p className="text-[11px] sm:text-[13px] text-[#7a7a7a] font-bold">
                    {activeCourse.outcomes.length} مهارة ومحور عملي تؤهلك مباشرة للعمل وسوق الصيانة باحتراف
                  </p>
                </div>
              </div>
              <span className="text-[11px] text-[#30d158] bg-[#30d158]/10 border border-[#30d158]/20 px-3 py-1 rounded-full font-bold self-start sm:self-auto">
                ✓ مهارات عملية ميدانية 100%
              </span>
            </div>

            {/* Desktop Grid */}
            <div className="hidden md:grid md:grid-cols-2 gap-3.5">
              {activeCourse.outcomes.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-3.5 sm:p-4 rounded-2xl bg-[#f8f9fa] hover:bg-[#f1f3f5] border border-[#e9ecef] transition-all text-right"
                >
                  <div className="w-7 h-7 rounded-full bg-[#0066cc] text-white font-bold text-[13px] flex items-center justify-center shrink-0 shadow-xs">
                    {idx + 1}
                  </div>
                  <p className="text-[13.5px] sm:text-[14px] text-[#1d1d1f] font-bold leading-relaxed">
                    {item}
                  </p>
                </div>
              ))}
            </div>

            {/* Mobile Compact Table View */}
            <div className="block md:hidden overflow-hidden rounded-xl border border-[#e5e5ea]">
              <table className="w-full text-right text-[11px]">
                <thead>
                  <tr className="bg-[#1c1c1e] text-white font-bold">
                    <th className="py-2.5 px-3 w-10 text-center">#</th>
                    <th className="py-2.5 px-3">المهارة والمحور العملي المكتسب</th>
                    <th className="py-2.5 px-3 w-20 text-center">التطبيق</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e5e5ea]">
                  {activeCourse.outcomes.map((item, idx) => (
                    <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#fbfbfd]'}>
                      <td className="py-2 px-2 text-center align-middle">
                        <span className="w-5 h-5 rounded-full bg-[#0066cc]/10 text-[#0066cc] font-extrabold text-[10px] inline-flex items-center justify-center">
                          {idx + 1}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-[#1d1d1f] font-bold leading-relaxed">
                        {item}
                      </td>
                      <td className="py-2.5 px-2 text-center align-middle">
                        <span className="bg-[#30d158]/15 text-[#1e8238] text-[9.5px] px-1.5 py-0.5 rounded-md font-bold">
                          عملي ✓
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* 3. The Detailed Lectures Breakdown (Syllabus Grid) */}
        <div className="bg-white rounded-2xl sm:rounded-[32px] p-4 sm:p-10 border border-[#e5e5ea] shadow-md">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-6 sm:mb-8">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#30d158] text-white flex items-center justify-center shrink-0 shadow-sm">
                <Layers className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <h3 className="text-[18px] sm:text-[26px] font-bold text-[#1d1d1f]">
                  توزيع المحاضرات والمنهج ({activeCourse.lecturesCount} محاضرة)
                </h3>
                <p className="text-[11px] sm:text-[13px] text-[#7a7a7a] font-bold">
                  {isComprehensive
                    ? '18 محاضرة مكثفة تغطي كافة الأنظمة والمعالجات ونظام التيست بوينت والأقفال'
                    : '6 محاضرات مركزة للتأسيس وحل 80% من مشاكل السوق'}
                </p>
              </div>
            </div>

            <button
              onClick={onOpenSyllabus}
              className="inline-flex items-center gap-1.5 text-[#0066cc] bg-[#0066cc]/10 hover:bg-[#0066cc]/20 px-3.5 sm:px-4 py-2 rounded-xl text-[12px] sm:text-[13px] font-bold transition-all apple-btn-active self-start sm:self-auto shrink-0"
            >
              <FileText className="w-4 h-4" />
              <span>عرض المنهج التفصيلي الكامل</span>
            </button>
          </div>

          {/* Desktop Grid of Lectures */}
          <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5">
            {activeCourse.modules.map((mod, idx) => (
              <div
                key={mod.id}
                className="bg-[#f5f5f7] border border-[#e0e0e0] p-4 sm:p-5 rounded-2xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="bg-[#1d1d1f] text-white text-[10px] sm:text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                      المحاضرة {idx + 1}
                    </span>
                    <span className="text-[10px] sm:text-[11px] text-[#0066cc] font-bold bg-[#0066cc]/10 px-2 py-0.5 rounded-md">
                      {mod.duration}
                    </span>
                  </div>

                  <h4 className="text-[14px] sm:text-[15px] font-bold text-[#1d1d1f] mb-1.5 leading-snug">
                    {mod.title.includes(':') ? mod.title.split(':')[1] : mod.title}
                  </h4>

                  <p className="text-[11px] sm:text-[12px] text-[#555555] font-bold leading-relaxed mb-3">
                    {mod.description}
                  </p>

                  <div className="space-y-1 pt-2 border-t border-[#e0e0e0]">
                    {mod.topics.slice(0, 3).map((topic, tIdx) => (
                      <div key={tIdx} className="flex items-start gap-1.5 text-[10px] sm:text-[11px] text-[#333333] font-bold">
                        <Check className="w-3.5 h-3.5 text-[#30d158] shrink-0 mt-0.5" />
                        <span className="leading-tight">{topic}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-3.5 pt-2.5 border-t border-[#e0e0e0]/60 flex items-center justify-between text-[10px] sm:text-[11px] text-[#7a7a7a] font-bold">
                  <span>الأسبوع {Math.ceil((idx + 1) / 2)}</span>
                  <span className="text-[#0066cc]">تطبيق عملي 100%</span>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile Schedule Table */}
          <div className="block md:hidden overflow-hidden rounded-xl border border-[#e5e5ea]">
            <table className="w-full text-right text-[11px]">
              <thead>
                <tr className="bg-[#1c1c1e] text-white font-bold">
                  <th className="py-2.5 px-2.5 w-16">المحاضرة</th>
                  <th className="py-2.5 px-3">الموضوع والتدريب العملي</th>
                  <th className="py-2.5 px-2 w-16 text-center">المدة</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e5e5ea]">
                {activeCourse.modules.map((mod, idx) => (
                  <tr key={mod.id} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#fbfbfd]'}>
                    <td className="py-2.5 px-2.5 align-top">
                      <span className="bg-[#1d1d1f] text-white text-[10px] font-bold px-1.5 py-0.5 rounded block text-center mb-1">
                        د {idx + 1}
                      </span>
                      <span className="text-[9px] text-[#86868b] font-bold block text-center">
                        أسبوع {Math.ceil((idx + 1) / 2)}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 align-top">
                      <div className="font-bold text-[#1d1d1f] text-[11.5px] mb-0.5 leading-snug">
                        {mod.title.includes(':') ? mod.title.split(':')[1] : mod.title}
                      </div>
                      <div className="text-[10px] text-[#666666] font-bold leading-tight line-clamp-2">
                        {mod.description}
                      </div>
                    </td>
                    <td className="py-2.5 px-2 text-center align-top">
                      <span className="text-[9.5px] font-bold text-[#0066cc] bg-[#0066cc]/10 px-1.5 py-0.5 rounded whitespace-nowrap inline-block">
                        {mod.duration}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 4. Pre-requisites & Post Opportunities (2 Columns) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-8">
          
          {/* Level Before (الخبرات القبلية) */}
          <div className="bg-white rounded-2xl sm:rounded-[32px] p-4 sm:p-8 border border-[#e5e5ea] shadow-md flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 sm:gap-3 mb-4 sm:mb-6">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#ff9f0a] text-white flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div>
                  <h3 className="text-[17px] sm:text-[24px] font-bold text-[#1d1d1f]">
                    الخبرات القبلية (المستوى القبلي)
                  </h3>
                  <p className="text-[11px] sm:text-[12px] text-[#7a7a7a] font-bold">
                    ما تحتاجه للبدء في هذه الدورة
                  </p>
                </div>
              </div>

              <div className="space-y-2.5 sm:space-y-3.5">
                {activeCourse.prerequisites.split('\n').map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 sm:gap-3 bg-[#f8f9fa] p-2.5 sm:p-3 rounded-xl border border-[#e9ecef]">
                    <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#0066cc] shrink-0 mt-0.5" />
                    <span className="text-[12px] sm:text-[13px] text-[#1d1d1f] font-bold leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 sm:mt-6 pt-3 sm:pt-5 border-t border-[#e5e5ea]">
              <span className="text-[11px] sm:text-[12px] text-[#30d158] font-bold block">
                ✓ لا يشترط وجود أي خبرة سابقة في الصيانة البرمجية، نبدأ من الصفر تماماً!
              </span>
            </div>
          </div>

          {/* Certificate & Verification Info */}
          <div className="bg-gradient-to-br from-[#121214] to-[#1c1c1e] text-white rounded-2xl sm:rounded-[32px] p-4 sm:p-8 border border-[#2c2c2e] shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 sm:gap-3 mb-4 sm:mb-6">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#0066cc] text-white flex items-center justify-center shrink-0">
                  <Award className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div>
                  <h3 className="text-[17px] sm:text-[24px] font-bold text-white">
                    الشهادة الممنوحة والاعتماد
                  </h3>
                  <p className="text-[11px] sm:text-[12px] text-[#86868b] font-bold">
                    معتمدة ومختومة من منصة تعليمنا وتوقيع المحاضر يزن سلاق
                  </p>
                </div>
              </div>

              <div className="space-y-2.5 sm:space-y-3">
                {activeCourse.certificateDetails.items.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 bg-[#242426] p-2.5 sm:p-3 rounded-xl border border-[#333333]">
                    <CheckCircle2 className="w-4 h-4 text-[#30d158] shrink-0 mt-0.5" />
                    <span className="text-[11px] sm:text-[13px] text-[#f5f5f7] font-bold leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 sm:mt-6 pt-3 sm:pt-5 border-t border-[#333333] flex flex-col sm:flex-row items-center justify-between gap-3">
              <span className="text-[12px] sm:text-[13px] text-[#a1a1a6] font-bold">
                السعر: <span className="text-[#30d158] text-[16px] sm:text-[18px] font-extrabold">{priceInfo.formatted}</span>
              </span>
              <button
                onClick={() => onOpenCheckout(activeCourse.id)}
                className="w-full sm:w-auto bg-[#0066cc] hover:bg-[#0071e3] text-white text-[12px] sm:text-[13px] font-bold px-5 sm:px-6 py-2.5 rounded-full transition-all apple-btn-active shadow-sm text-center"
              >
                سجل الآن في الدورة
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
