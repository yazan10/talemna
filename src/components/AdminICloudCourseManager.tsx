import React, { useState, useEffect } from 'react';
import {
  Apple,
  Smartphone,
  Tablet,
  Sparkles,
  Save,
  RotateCcw,
  Plus,
  Trash2,
  Edit3,
  CheckCircle2,
  AlertTriangle,
  FileText,
  Clock,
  ShieldCheck,
  Cpu,
  Search,
  Check,
  Copy,
  Layers,
  DollarSign
} from 'lucide-react';
import { COURSES } from '../data/coursesData';
import { localDb } from '../db/localDatabase';

export interface ICloudTrackConfig {
  id: string;
  name: string;
  badge: string;
  price: number;
  originalPrice: number;
  description: string;
  isActive: boolean;
}

export interface AppleErrorCodeItem {
  code: string;
  badge: string;
  title: string;
  risk: string;
  riskColor: string;
  cause: string;
  solution: string;
}

export interface ICloudCourseSettings {
  title: string;
  subtitle: string;
  durationDays: number;
  dailyHours: number;
  breakMinutes: number;
  instructorName: string;
  registrationStatus: 'open' | 'limited' | 'closed';
  announcementBadge: string;
  tracks: ICloudTrackConfig[];
  errorCodes: AppleErrorCodeItem[];
  supportedDevices: string[];
  contractTemplate: string;
  legalDisclaimer: string;
}

const STORAGE_KEY = 'yazan_academy_v4_icloud_course_config';

export const DEFAULT_ICLOUD_SETTINGS: ICloudCourseSettings = {
  title: 'دورة التعامل مع الآيكلاود وقفل الشاشة',
  subtitle: 'التعامل مع أجهزة Apple من الجذر، تشخيص أخطاء النظام العميقة، وفك وتخطي الأقفال بمسؤولية قانونية وأخلاقية',
  durationDays: 6,
  dailyHours: 3,
  breakMinutes: 15,
  instructorName: 'المحاضر يزن السلاق',
  registrationStatus: 'open',
  announcementBadge: 'خصم استثنائي لفترة محدودة ⚡',
  tracks: [
    {
      id: 'iphone',
      name: 'مسار أجهزة الآيفون (iPhone)',
      badge: 'المسار الأكثر طلباً 📱',
      price: 750,
      originalPrice: 3000,
      description: 'من iPhone 5s وحتى iPhone 18 Pro Max • تخطي شاشة القفل والـ Hello • التعامل مع ثغرات Checkm8 و Ramdisk وتخطي السيرفر.',
      isActive: true,
    },
    {
      id: 'ipad',
      name: 'مسار أجهزة الآيباد (iPad)',
      badge: 'تخصص لوحي احترافي 📟',
      price: 450,
      originalPrice: 2000,
      description: 'يشمل كافة طرازات iPad Pro و Air و Mini والجيل العادي (WiFi + Cellular) وتغيير أرقام الـ Serial وتخطي قيود التفعيل.',
      isActive: true,
    },
    {
      id: 'combo',
      name: 'الباقة المزدوجة الشاملة (iPhone + iPad)',
      badge: 'العرض الذهبي الشامل 🌟',
      price: 1000,
      originalPrice: 5000,
      description: 'الدورة الكاملة والشاملة لجميع أجهزة أبل بدون استثناء، تمنحك احترافاً مطلقاً في الآيفون والآيباد مع استشارات ومتابعة ممتدة.',
      isActive: true,
    },
  ],
  errorCodes: [
    {
      code: '110',
      badge: 'Error 110',
      title: 'عطل ذاكرة التخزين وسجل التحديث',
      risk: 'برمجي / هاردوير ناند',
      riskColor: 'bg-rose-500/20 text-rose-400 border-rose-500/30',
      cause: 'فشل عملية التحقق من سلامة البارتيشن أثناء تحديث أو استعادة النظام، غالباً بسبب تلف قطاعات من ذاكرة الـ NAND Flash أو امتلاء الذاكرة التام قبل التفليش.',
      solution: 'إدخال الجهاز في وضع DFU الحقيقي (وليس ريكفري)، استخدام كابل أصلي وتحديث عبر أحدث إصدار iTunes، أو تفليش فلاشة نظيفة مع مسح كامل (Retain User Data معطل).'
    },
    {
      code: '1',
      badge: 'Error 1 / -1',
      title: 'عطل مودم الشبكة ونطاق الاتصال (Baseband)',
      risk: 'هاردوير خطير (آيسي بيسباند)',
      riskColor: 'bg-red-500/20 text-red-400 border-red-500/30',
      cause: 'فشل تفليش فلاشة المودم (Baseband Firmware) أو انقطاع خطوط التغذية عن آيسي البيسباند والـ BB-CPU، يمنع تفليش الجهاز ويفشل عند خطوة 80% تقريباً.',
      solution: 'فحص خطوط التغذية الرئيسية VDD_BB_PMU، التأكد من عدم وجود شورت على مكثفات التغذية، وفي حالة الجهاز المرمم إعادة شبلنة أو تغيير آيسي الـ Baseband PMIC.'
    },
    {
      code: '2_3_6',
      badge: 'Error 2, 3, 6',
      title: 'أخطاء انقطاع الاتصال والتوقيع الرقمي',
      risk: 'برمجي / منفذ USB',
      riskColor: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
      cause: 'انقطاع تدفق حزم التفليش بين الحاسوب ومعالج الهاتف، استخدام منافذ USB أمامية أو وصلات رديئة الجودة، أو برامج مكافحة الفيروسات تحظر خادم Apple TSS.',
      solution: 'تغيير كابل التوصيل إلى كابل Type-C أصلي، استخدام منفذ خلفي مباشر باللوحة الأم، تعطيل برامج الحماية والجدار الناري مؤقتاً، وتحديث تعريفات Apple Mobile Device USB.'
    },
    {
      code: '8_11',
      badge: 'Error 8, 11',
      title: 'أعطال الذاكرة العشوائية ومسار رام المعالج',
      risk: 'هاردوير / فلاش غير متوافق',
      riskColor: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
      cause: 'فشل قراءة البوت لودر في مرحلة iBoot المبكرة بسبب خلل في الذاكرة العشوائية RAM أو تفليش ملف IPSW غير متطابق تماماً مع معمارية الجهاز المحددة.',
      solution: 'التحقق الدقيق من موديل الجهاز الفعلي (Axxxx) خلف الجهاز أو في بيت الشريحة وتحميل ملف الـ IPSW المخصص له، وإعادة التفليش بعد تنظيف مدخل الشحن.'
    },
    {
      code: '1011',
      badge: 'Error 1011',
      title: 'خطأ رخصة التفعيل وفشل شهادة النظام',
      risk: 'سيرفر تفعيل / ذاكرة',
      riskColor: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      cause: 'فشل السيرفر في إصدار شهادة التفعيل بسبب تلف بيانات منطقة الـ SysCFG في الـ NAND، أو تلف أرقام الـ SN / Wi-Fi / BT Mac عند تبديل الذاكرة.',
      solution: 'قراءة ومطابقة السيريال والماك أدرس عبر مبرمجة الـ NAND، وتصحيح التكوينات الرقمية (SysCFG Repair) قبل إعادة تنصيب نظام iOS من جديد.'
    }
  ],
  supportedDevices: [
    'iPhone 18 Pro Max', 'iPhone 18 Pro', 'iPhone 17 Pro Max', 'iPhone 17 Pro', 'iPhone 17', 'iPhone 17 Air',
    'iPhone 16 Pro Max', 'iPhone 16 Pro', 'iPhone 16', 'iPhone 16 Plus', 'iPhone 16e',
    'iPhone 15 Pro Max', 'iPhone 15 Pro', 'iPhone 15', 'iPhone 15 Plus',
    'iPhone 14 Pro Max', 'iPhone 14 Pro', 'iPhone 14', 'iPhone 14 Plus',
    'iPhone 13 Pro Max', 'iPhone 13 Pro', 'iPhone 13', 'iPhone 13 mini',
    'iPhone 12 Pro Max', 'iPhone 12 Pro', 'iPhone 12', 'iPhone 12 mini',
    'iPhone 11 Pro Max', 'iPhone 11 Pro', 'iPhone 11',
    'iPhone XS Max', 'iPhone XS', 'iPhone XR', 'iPhone X',
    'iPhone 8 Plus', 'iPhone 8', 'iPhone 7 Plus', 'iPhone 7', 'iPhone SE 2022', 'iPhone SE 2020', 'iPhone 6s Plus', 'iPhone 6s',
    'iPad Pro 13 (M4)', 'iPad Pro 11 (M4)', 'iPad Pro 12.9 (6th Gen M2)', 'iPad Pro 11 (4th Gen M2)', 'iPad Pro 12.9 (5th Gen M1)', 'iPad Pro 11 (3rd Gen M1)',
    'iPad Air 13 (M2)', 'iPad Air 11 (M2)', 'iPad Air 5 (M1)', 'iPad Air 4', 'iPad Air 3',
    'iPad mini 7 (A17 Pro)', 'iPad mini 6', 'iPad mini 5', 'iPad mini 4',
    'iPad 10 (10.9-inch)', 'iPad 9 (10.2-inch)', 'iPad 8 (10.2-inch)', 'iPad 7', 'iPad 6'
  ],
  contractTemplate: 
`إقرار ملكية جهاز وتفويض صيانة برمجية

أقر أنا الموقع أدناه بكامل قواي العقلية بأن الجهاز الموضح مواصفاته وسيرياله أدناه هو ملكي الشخصي الشرعي، وأنني المسؤول القانوني والجنائي الكامل عنه دون أدنى مسؤولية على محل الصيانة أو الفني القائم بالعمل.
- اسم العميل الرباعي: ........................
- رقم الهوية / جواز السفر: ........................
- رقم الهاتف الشخصي: ........................
- نوع وطراز الجهاز: ........................
- رقم الـ IMEI / السيريال: ........................
- نوع الخدمة المطلوبة: ريستور / تفليش / فحص عميق / تخطي قفل شاشة مصرح به
- توقيع العميل: ........................
- تاريخ الاستلام: ... / ... / 2026`,
  legalDisclaimer: 'يُحظر تماماً استخدام أي من هذه المهارات على أجهزة مسروقة أو مفقودة (Lost Mode) أو بطرق غير قانونية. الغرض من الدورة هو تمكين الفنيين المعتمدين من فحص الأجهزة النظامية ومساعدة المالكين الشرعيين.'
};

export function getStoredICloudSettings(): ICloudCourseSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_ICLOUD_SETTINGS;
    return { ...DEFAULT_ICLOUD_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_ICLOUD_SETTINGS;
  }
}

export function saveStoredICloudSettings(settings: ICloudCourseSettings): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    localDb.triggerCloudSync().catch(() => {});
  } catch (err) {
    console.error('Failed to save iCloud course settings:', err);
  }
}

interface AdminICloudCourseManagerProps {
  onDataChanged?: () => void;
}

export const AdminICloudCourseManager: React.FC<AdminICloudCourseManagerProps> = ({ onDataChanged }) => {
  const [settings, setSettings] = useState<ICloudCourseSettings>(getStoredICloudSettings);
  const [activeSubTab, setActiveSubTab] = useState<'pricing' | 'errors' | 'devices' | 'legal'>('pricing');
  const [savedSuccess, setSavedSuccess] = useState(false);
  
  // New Device Input
  const [newDeviceName, setNewDeviceName] = useState('');
  const [deviceSearch, setDeviceSearch] = useState('');
  const [deviceFilter, setDeviceFilter] = useState<'all' | 'iphone' | 'ipad'>('all');

  // New Error Code Form
  const [showAddErrorModal, setShowAddErrorModal] = useState(false);
  const [editingErrorCode, setEditingErrorCode] = useState<AppleErrorCodeItem | null>(null);
  const [errFormCode, setErrFormCode] = useState('');
  const [errFormBadge, setErrFormBadge] = useState('');
  const [errFormTitle, setErrFormTitle] = useState('');
  const [errFormRisk, setErrFormRisk] = useState('برمجي / معتدل');
  const [errFormCause, setErrFormCause] = useState('');
  const [errFormSolution, setErrFormSolution] = useState('');

  // Copy Contract State
  const [copiedContract, setCopiedContract] = useState(false);

  useEffect(() => {
    setSettings(getStoredICloudSettings());
  }, []);

  const handleSave = () => {
    saveStoredICloudSettings(settings);
    setSavedSuccess(true);
    if (onDataChanged) onDataChanged();
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const handleResetToDefaults = () => {
    if (window.confirm('هل أنت متأكد من رغبتك في استعادة الإعدادات والأسعار والأجهزة الافتراضية لدورة الآيكلاود وقفل الشاشة؟')) {
      setSettings(DEFAULT_ICLOUD_SETTINGS);
      saveStoredICloudSettings(DEFAULT_ICLOUD_SETTINGS);
      setSavedSuccess(true);
      if (onDataChanged) onDataChanged();
      setTimeout(() => setSavedSuccess(false), 2500);
    }
  };

  // Track field update
  const handleTrackChange = (index: number, field: keyof ICloudTrackConfig, val: any) => {
    const updatedTracks = [...settings.tracks];
    updatedTracks[index] = { ...updatedTracks[index], [field]: val };
    setSettings(prev => ({ ...prev, tracks: updatedTracks }));
  };

  // Add Device
  const handleAddDevice = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newDeviceName.trim();
    if (!trimmed) return;
    if (settings.supportedDevices.includes(trimmed)) {
      alert('هذا الطراز موجود بالفعل في القائمة!');
      return;
    }
    setSettings(prev => ({
      ...prev,
      supportedDevices: [trimmed, ...prev.supportedDevices]
    }));
    setNewDeviceName('');
  };

  // Remove Device
  const handleRemoveDevice = (deviceName: string) => {
    if (window.confirm(`هل أنت متأكد من إزالة الطراز (${deviceName}) من القائمة؟`)) {
      setSettings(prev => ({
        ...prev,
        supportedDevices: prev.supportedDevices.filter(d => d !== deviceName)
      }));
    }
  };

  // Error Code Operations
  const handleOpenAddError = () => {
    setEditingErrorCode(null);
    setErrFormCode('');
    setErrFormBadge('Error ');
    setErrFormTitle('');
    setErrFormRisk('برمجي / معتدل');
    setErrFormCause('');
    setErrFormSolution('');
    setShowAddErrorModal(true);
  };

  const handleOpenEditError = (err: AppleErrorCodeItem) => {
    setEditingErrorCode(err);
    setErrFormCode(err.code);
    setErrFormBadge(err.badge);
    setErrFormTitle(err.title);
    setErrFormRisk(err.risk);
    setErrFormCause(err.cause);
    setErrFormSolution(err.solution);
    setShowAddErrorModal(true);
  };

  const handleSaveError = (e: React.FormEvent) => {
    e.preventDefault();
    if (!errFormCode.trim() || !errFormTitle.trim()) {
      alert('يرجى ملء كود الخطأ وعنوان العطل.');
      return;
    }

    const newItem: AppleErrorCodeItem = {
      code: errFormCode.trim(),
      badge: errFormBadge.trim() || `Error ${errFormCode}`,
      title: errFormTitle.trim(),
      risk: errFormRisk.trim(),
      riskColor: errFormRisk.includes('هاردوير') 
        ? 'bg-red-500/20 text-red-400 border-red-500/30' 
        : 'bg-amber-500/20 text-amber-400 border-amber-500/30',
      cause: errFormCause.trim(),
      solution: errFormSolution.trim()
    };

    if (editingErrorCode) {
      setSettings(prev => ({
        ...prev,
        errorCodes: prev.errorCodes.map(item => item.code === editingErrorCode.code ? newItem : item)
      }));
    } else {
      setSettings(prev => ({
        ...prev,
        errorCodes: [...prev.errorCodes, newItem]
      }));
    }

    setShowAddErrorModal(false);
  };

  const handleDeleteError = (code: string) => {
    if (window.confirm(`هل أنت متأكد من حذف كود الخطأ (${code})؟`)) {
      setSettings(prev => ({
        ...prev,
        errorCodes: prev.errorCodes.filter(item => item.code !== code)
      }));
    }
  };

  const filteredDevices = settings.supportedDevices.filter(d => {
    const matchFilter = 
      deviceFilter === 'all' 
        ? true 
        : deviceFilter === 'iphone' 
        ? d.startsWith('iPhone') 
        : d.startsWith('iPad');
    const matchSearch = d.toLowerCase().includes(deviceSearch.toLowerCase());
    return matchFilter && matchSearch;
  });

  return (
    <div className="space-y-6 text-right font-['IBM_Plex_Sans_Arabic']" dir="rtl">
      
      {/* Top Banner & Action Controls */}
      <div className="bg-white p-5 sm:p-6 rounded-2xl border border-[#e5e5ea] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-black text-white flex items-center justify-center shrink-0 shadow-md">
            <Apple className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h2 className="text-base sm:text-lg font-extrabold text-[#1d1d1f]">
                إدارة قسم دورة التعامل مع الآيكلاود وقفل الشاشة
              </h2>
              <span className="text-[11px] bg-rose-100 text-rose-800 font-bold px-2.5 py-0.5 rounded-full border border-rose-200">
                Apple Specialist
              </span>
            </div>
            <p className="text-xs text-gray-500 font-bold">
              التحكم في أسعار المسارات (iPhone / iPad / Combo)، دليل أخطاء الـ Restore، قائمة الأجهزة المدعومة، ونموذج إقرار الملكية.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-end sm:self-auto">
          {savedSuccess && (
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200 animate-in fade-in flex items-center gap-1">
              <Check className="w-3.5 h-3.5" />
              <span>تم حفظ التعديلات بنجاح!</span>
            </span>
          )}

          <button
            onClick={handleResetToDefaults}
            className="px-3 py-2 rounded-xl text-xs font-bold text-gray-600 bg-gray-100 hover:bg-gray-200 transition-all flex items-center gap-1.5"
            title="استعادة الإعدادات الافتراضية"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">استعادة الافتراضي</span>
          </button>

          <button
            onClick={handleSave}
            className="px-5 py-2 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#0066cc] hover:bg-[#0052a3] shadow-xs active:scale-95 transition-all flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>حفظ كافة التعديلات</span>
          </button>
        </div>
      </div>

      {/* Sub Tabs Navigation */}
      <div className="flex bg-white p-1.5 rounded-2xl border border-[#e5e5ea] shadow-xs gap-1.5 overflow-x-auto text-xs font-bold">
        <button
          onClick={() => setActiveSubTab('pricing')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all whitespace-nowrap ${
            activeSubTab === 'pricing'
              ? 'bg-[#0066cc] text-white shadow-xs'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <DollarSign className="w-4 h-4" />
          <span>الأسعار ومسارات الدورة (3 مسارات)</span>
        </button>

        <button
          onClick={() => setActiveSubTab('errors')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all whitespace-nowrap ${
            activeSubTab === 'errors'
              ? 'bg-[#0066cc] text-white shadow-xs'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <Cpu className="w-4 h-4" />
          <span>دليل تشخيص أخطاء Apple Restore ({settings.errorCodes.length})</span>
        </button>

        <button
          onClick={() => setActiveSubTab('devices')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all whitespace-nowrap ${
            activeSubTab === 'devices'
              ? 'bg-[#0066cc] text-white shadow-xs'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <Smartphone className="w-4 h-4" />
          <span>قائمة أجهزة Apple المدعومة ({settings.supportedDevices.length})</span>
        </button>

        <button
          onClick={() => setActiveSubTab('legal')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all whitespace-nowrap ${
            activeSubTab === 'legal'
              ? 'bg-[#0066cc] text-white shadow-xs'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <ShieldCheck className="w-4 h-4" />
          <span>نموذج إقرار الملكية وإخلاء المسؤولية</span>
        </button>
      </div>

      {/* SUB-TAB 1: PRICING & TRACKS */}
      {activeSubTab === 'pricing' && (
        <div className="space-y-6">
          {/* General Course Info */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-[#e5e5ea] shadow-xs space-y-4">
            <h3 className="text-sm sm:text-base font-extrabold text-[#1d1d1f] flex items-center gap-2 border-b border-gray-100 pb-3">
              <Clock className="w-4 h-4 text-[#0066cc]" />
              <span>المواصفات العامة وجدولة المحاضرات</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs">
              <div>
                <label className="block text-gray-600 font-bold mb-1">مدة الدورة (أيام):</label>
                <input
                  type="number"
                  value={settings.durationDays}
                  onChange={(e) => setSettings(prev => ({ ...prev, durationDays: Number(e.target.value) }))}
                  className="w-full bg-[#f9f9fb] border border-[#d2d2d7] rounded-xl px-3 py-2 text-gray-900 font-bold focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-gray-600 font-bold mb-1">ساعات المحاضرة اليومية:</label>
                <input
                  type="number"
                  value={settings.dailyHours}
                  onChange={(e) => setSettings(prev => ({ ...prev, dailyHours: Number(e.target.value) }))}
                  className="w-full bg-[#f9f9fb] border border-[#d2d2d7] rounded-xl px-3 py-2 text-gray-900 font-bold focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-gray-600 font-bold mb-1">فاصل الاستراحة لكل 3 ساعات (دقيقة):</label>
                <input
                  type="number"
                  value={settings.breakMinutes}
                  onChange={(e) => setSettings(prev => ({ ...prev, breakMinutes: Number(e.target.value) }))}
                  className="w-full bg-[#f9f9fb] border border-[#d2d2d7] rounded-xl px-3 py-2 text-gray-900 font-bold focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-gray-600 font-bold mb-1">حالة التسجيل:</label>
                <select
                  value={settings.registrationStatus}
                  onChange={(e) => setSettings(prev => ({ ...prev, registrationStatus: e.target.value as any }))}
                  className="w-full bg-[#f9f9fb] border border-[#d2d2d7] rounded-xl px-3 py-2 text-gray-900 font-bold focus:bg-white focus:outline-none"
                >
                  <option value="open">🟢 التسجيل متاح الآن</option>
                  <option value="limited">🟡 مقاعد محدودة جداً</option>
                  <option value="closed">🔴 التسجيل مكتمل ومغلق</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-gray-600 font-bold mb-1 text-xs">شارة العرض والترويج (Badge):</label>
              <input
                type="text"
                value={settings.announcementBadge}
                onChange={(e) => setSettings(prev => ({ ...prev, announcementBadge: e.target.value }))}
                className="w-full bg-[#f9f9fb] border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs text-gray-900 font-bold focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {/* Tracks Manager */}
          <div className="space-y-4">
            <h3 className="text-sm sm:text-base font-extrabold text-[#1d1d1f] flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#ff375f]" />
              <span>إدارة وتعديل أسعار المسارات التخصصية (Tracks):</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {settings.tracks.map((track, idx) => (
                <div key={track.id} className="bg-white p-5 rounded-2xl border border-[#e5e5ea] shadow-xs space-y-3.5 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-extrabold bg-rose-50 text-rose-700 px-2.5 py-0.5 rounded-full border border-rose-200">
                        مسار {track.id.toUpperCase()}
                      </span>
                      <label className="flex items-center gap-1.5 text-xs text-gray-600 font-bold cursor-pointer">
                        <input
                          type="checkbox"
                          checked={track.isActive}
                          onChange={(e) => handleTrackChange(idx, 'isActive', e.target.checked)}
                          className="rounded text-[#0066cc]"
                        />
                        <span>مفعل</span>
                      </label>
                    </div>

                    <div>
                      <label className="block text-[11px] text-gray-500 font-bold mb-1">اسم المسار:</label>
                      <input
                        type="text"
                        value={track.name}
                        onChange={(e) => handleTrackChange(idx, 'name', e.target.value)}
                        className="w-full bg-[#f9f9fb] border border-[#d2d2d7] rounded-xl px-3 py-1.5 text-xs font-bold text-gray-900 focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[11px] text-emerald-700 font-bold mb-1">السعر بعد الخصم (₪):</label>
                        <input
                          type="number"
                          value={track.price}
                          onChange={(e) => handleTrackChange(idx, 'price', Number(e.target.value))}
                          className="w-full bg-emerald-50/50 border border-emerald-300 rounded-xl px-3 py-1.5 text-xs font-extrabold text-emerald-800 focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] text-gray-500 font-bold mb-1">السعر الأساسي (₪):</label>
                        <input
                          type="number"
                          value={track.originalPrice}
                          onChange={(e) => handleTrackChange(idx, 'originalPrice', Number(e.target.value))}
                          className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3 py-1.5 text-xs font-bold text-gray-600 focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] text-gray-500 font-bold mb-1">شارة التمييز:</label>
                      <input
                        type="text"
                        value={track.badge}
                        onChange={(e) => handleTrackChange(idx, 'badge', e.target.value)}
                        className="w-full bg-[#f9f9fb] border border-[#d2d2d7] rounded-xl px-3 py-1.5 text-xs font-bold text-gray-900 focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] text-gray-500 font-bold mb-1">الوصف التفصيلي:</label>
                      <textarea
                        rows={3}
                        value={track.description}
                        onChange={(e) => handleTrackChange(idx, 'description', e.target.value)}
                        className="w-full bg-[#f9f9fb] border border-[#d2d2d7] rounded-xl px-3 py-1.5 text-xs font-bold text-gray-800 focus:bg-white focus:outline-none leading-relaxed"
                      />
                    </div>
                  </div>

                  <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-500 font-bold">
                    <span>نسبة التوفير الحالية:</span>
                    <span className="text-rose-600 font-extrabold">
                      {Math.round(((track.originalPrice - track.price) / track.originalPrice) * 100)}% خصم
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: APPLE RESTORE ERRORS */}
      {activeSubTab === 'errors' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 sm:p-5 rounded-2xl border border-[#e5e5ea] shadow-xs">
            <div>
              <h3 className="text-sm sm:text-base font-extrabold text-[#1d1d1f] flex items-center gap-2">
                <Cpu className="w-4 h-4 text-rose-600" />
                <span>دليل تشخيص وإصلاح أخطاء ريستور وتفليش أجهزة Apple</span>
              </h3>
              <p className="text-xs text-gray-500 font-bold">
                أخطاء الآيتونز الشائعة (110, 1, 2, 3, 6, 8, 11, 1011) وأسبابها وطرق إصلاحها المعروضة للطلاب في المنصة.
              </p>
            </div>

            <button
              onClick={handleOpenAddError}
              className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-xs active:scale-95 transition-all flex items-center gap-1.5 self-start sm:self-auto"
            >
              <Plus className="w-4 h-4" />
              <span>إضافة كود خطأ جديد</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {settings.errorCodes.map((err) => (
              <div key={err.code} className="bg-white p-5 rounded-2xl border border-[#e5e5ea] shadow-xs space-y-3 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-sm font-extrabold text-gray-900 bg-gray-100 px-3 py-0.5 rounded-lg border border-gray-200">
                      {err.badge}
                    </span>
                    <span className={`text-[10.5px] font-bold px-2.5 py-0.5 rounded-full border ${err.riskColor}`}>
                      {err.risk}
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-[#1d1d1f] mb-2">{err.title}</h4>

                  <div className="space-y-2 text-xs">
                    <div className="bg-amber-50/50 p-2.5 rounded-xl border border-amber-200/60">
                      <span className="text-[11px] font-bold text-amber-800 block mb-0.5">⚠️ السبب التقني:</span>
                      <p className="text-gray-700 leading-relaxed font-bold">{err.cause}</p>
                    </div>

                    <div className="bg-emerald-50/50 p-2.5 rounded-xl border border-emerald-200/60">
                      <span className="text-[11px] font-bold text-emerald-800 block mb-0.5">✓ طريقة الحل:</span>
                      <p className="text-gray-700 leading-relaxed font-bold">{err.solution}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-gray-100 flex items-center justify-end gap-2">
                  <button
                    onClick={() => handleOpenEditError(err)}
                    className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg text-xs font-bold flex items-center gap-1"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>تعديل</span>
                  </button>
                  <button
                    onClick={() => handleDeleteError(err.code)}
                    className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg text-xs font-bold flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>حذف</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 3: SUPPORTED DEVICES LIST */}
      {activeSubTab === 'devices' && (
        <div className="space-y-4">
          <div className="bg-white p-5 rounded-2xl border border-[#e5e5ea] shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-3">
              <div>
                <h3 className="text-sm sm:text-base font-extrabold text-[#1d1d1f] flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-[#0066cc]" />
                  <span>إدارة طرازات أجهزة Apple المدعومة تفصيلياً بالدورة</span>
                </h3>
                <p className="text-xs text-gray-500 font-bold">
                  إجمالي الطرازات المسجلة: <strong className="text-gray-900">{settings.supportedDevices.length}</strong> طراز (iPhone & iPad).
                </p>
              </div>

              {/* Add Device Input */}
              <form onSubmit={handleAddDevice} className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="مثال: iPhone 19 Pro Max..."
                  value={newDeviceName}
                  onChange={(e) => setNewDeviceName(e.target.value)}
                  className="bg-[#f9f9fb] border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs font-bold text-gray-900 focus:bg-white focus:outline-none w-[200px]"
                />
                <button
                  type="submit"
                  className="px-3 py-2 bg-[#0066cc] hover:bg-[#0052a3] text-white rounded-xl text-xs font-bold flex items-center gap-1 shadow-xs"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>إضافة</span>
                </button>
              </form>
            </div>

            {/* Filter & Search Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="relative flex-1 max-w-sm">
                <Search className="w-4 h-4 text-gray-400 absolute right-3 top-2.5" />
                <input
                  type="text"
                  placeholder="ابحث عن طراز في القائمة..."
                  value={deviceSearch}
                  onChange={(e) => setDeviceSearch(e.target.value)}
                  className="w-full bg-[#f9f9fb] border border-[#d2d2d7] rounded-xl pr-9 pl-3 py-2 text-xs font-bold text-gray-900 focus:bg-white focus:outline-none"
                />
              </div>

              <div className="flex bg-gray-100 p-1 rounded-xl text-xs font-bold">
                <button
                  onClick={() => setDeviceFilter('all')}
                  className={`px-3 py-1 rounded-lg transition-all ${deviceFilter === 'all' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-600'}`}
                >
                  الكل ({settings.supportedDevices.length})
                </button>
                <button
                  onClick={() => setDeviceFilter('iphone')}
                  className={`px-3 py-1 rounded-lg transition-all ${deviceFilter === 'iphone' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-600'}`}
                >
                  iPhone ({settings.supportedDevices.filter(d => d.startsWith('iPhone')).length})
                </button>
                <button
                  onClick={() => setDeviceFilter('ipad')}
                  className={`px-3 py-1 rounded-lg transition-all ${deviceFilter === 'ipad' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-600'}`}
                >
                  iPad ({settings.supportedDevices.filter(d => d.startsWith('iPad')).length})
                </button>
              </div>
            </div>

            {/* Devices Badges Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 max-h-[350px] overflow-y-auto p-3 bg-gray-50 rounded-2xl border border-gray-200">
              {filteredDevices.map((device, idx) => (
                <div
                  key={idx}
                  className="bg-white hover:bg-gray-100 border border-gray-200 rounded-xl p-2 flex items-center justify-between text-xs font-bold text-gray-800 transition-all shadow-2xs group"
                >
                  <div className="flex items-center gap-1.5 truncate">
                    {device.startsWith('iPhone') ? (
                      <Smartphone className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                    ) : (
                      <Tablet className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                    )}
                    <span className="truncate">{device}</span>
                  </div>
                  <button
                    onClick={() => handleRemoveDevice(device)}
                    className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-rose-600 p-0.5 rounded transition-all"
                    title="حذف هذا الطراز"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 4: LEGAL CONTRACT & DISCLAIMER */}
      {activeSubTab === 'legal' && (
        <div className="space-y-4">
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-[#e5e5ea] shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div>
                <h3 className="text-sm sm:text-base font-extrabold text-[#1d1d1f] flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-600" />
                  <span>نموذج إقرار الملكية وإخلاء مسؤولية الفني (Contract Template)</span>
                </h3>
                <p className="text-xs text-gray-500 font-bold">
                  النموذج القانوني المعتمد الذي ينسخه فنيو الصيانة لتوقيعه من أصحاب الأجهزة المقفلة لحمايتهم قانونياً وجنائياً.
                </p>
              </div>

              <button
                onClick={() => {
                  navigator.clipboard.writeText(settings.contractTemplate);
                  setCopiedContract(true);
                  setTimeout(() => setCopiedContract(false), 2500);
                }}
                className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{copiedContract ? '✓ تم النسخ!' : 'نسخ النص'}</span>
              </button>
            </div>

            <div>
              <label className="block text-xs text-gray-600 font-bold mb-1.5">نص العقد والإقرار القانوني المتاح للنسخ والطباعة:</label>
              <textarea
                rows={9}
                value={settings.contractTemplate}
                onChange={(e) => setSettings(prev => ({ ...prev, contractTemplate: e.target.value }))}
                className="w-full bg-[#f9f9fb] border border-[#d2d2d7] rounded-xl p-3 text-xs font-mono font-bold text-gray-900 focus:bg-white focus:outline-none leading-relaxed"
              />
            </div>

            <div>
              <label className="block text-xs text-gray-600 font-bold mb-1.5">نص إخلاء المسؤولية والتحذير الأمني:</label>
              <textarea
                rows={3}
                value={settings.legalDisclaimer}
                onChange={(e) => setSettings(prev => ({ ...prev, legalDisclaimer: e.target.value }))}
                className="w-full bg-[#f9f9fb] border border-[#d2d2d7] rounded-xl p-3 text-xs font-bold text-gray-900 focus:bg-white focus:outline-none leading-relaxed"
              />
            </div>
          </div>
        </div>
      )}

      {/* MODAL: ADD / EDIT ERROR CODE */}
      {showAddErrorModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-3xl p-6 shadow-2xl border border-[#e5e5ea] animate-in fade-in max-h-[90vh] overflow-y-auto">
            <h3 className="text-base font-bold text-[#1d1d1f] mb-4 pb-3 border-b border-gray-100 flex items-center gap-2">
              <Cpu className="w-5 h-5 text-rose-600" />
              <span>{editingErrorCode ? 'تعديل كود الخطأ' : 'إضافة كود خطأ ريستور جديد'}</span>
            </h3>

            <form onSubmit={handleSaveError} className="space-y-3.5 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-700 font-bold mb-1">رمز الخطأ البرمجي *</label>
                  <input
                    type="text"
                    required
                    placeholder="مثال: 4013"
                    value={errFormCode}
                    onChange={(e) => setErrFormCode(e.target.value)}
                    className="w-full bg-[#f9f9fb] border border-[#d2d2d7] rounded-xl px-3 py-2 text-gray-900 font-bold focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-bold mb-1">الشارة (Badge)</label>
                  <input
                    type="text"
                    placeholder="مثال: Error 4013"
                    value={errFormBadge}
                    onChange={(e) => setErrFormBadge(e.target.value)}
                    className="w-full bg-[#f9f9fb] border border-[#d2d2d7] rounded-xl px-3 py-2 text-gray-900 font-bold focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-1">عنوان ووصف العطل *</label>
                <input
                  type="text"
                  required
                  placeholder="مثال: عطل خطوط اتصال المعالج أو فلاتة الحساسات"
                  value={errFormTitle}
                  onChange={(e) => setErrFormTitle(e.target.value)}
                  className="w-full bg-[#f9f9fb] border border-[#d2d2d7] rounded-xl px-3 py-2 text-gray-900 font-bold focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-1">مستوى الخطورة وطبيعة العطل</label>
                <select
                  value={errFormRisk}
                  onChange={(e) => setErrFormRisk(e.target.value)}
                  className="w-full bg-[#f9f9fb] border border-[#d2d2d7] rounded-xl px-3 py-2 text-gray-900 font-bold focus:bg-white focus:outline-none"
                >
                  <option value="برمجي / معتدل">برمجي / معتدل</option>
                  <option value="هاردوير معتدل (فلاتات / بطارية)">هاردوير معتدل (فلاتات / بطارية)</option>
                  <option value="هاردوير خطير (آيسي ناند / بيسباند / معالج)">هاردوير خطير (آيسي ناند / بيسباند / معالج)</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-1">السبب الجذري للعطل *</label>
                <textarea
                  rows={3}
                  required
                  placeholder="اشرح السبب التقني الجذري لظهور هذا الخطأ أثناء الاستعادة..."
                  value={errFormCause}
                  onChange={(e) => setErrFormCause(e.target.value)}
                  className="w-full bg-[#f9f9fb] border border-[#d2d2d7] rounded-xl p-2.5 text-gray-900 font-bold focus:bg-white focus:outline-none leading-relaxed"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-1">خطوات الحل المعتمدة *</label>
                <textarea
                  rows={3}
                  required
                  placeholder="خطوات الفحص والتفليش والإصلاح الدقيقة خطوة بخطوة..."
                  value={errFormSolution}
                  onChange={(e) => setErrFormSolution(e.target.value)}
                  className="w-full bg-[#f9f9fb] border border-[#d2d2d7] rounded-xl p-2.5 text-gray-900 font-bold focus:bg-white focus:outline-none leading-relaxed"
                />
              </div>

              <div className="pt-3 border-t border-gray-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddErrorModal(false)}
                  className="px-4 py-2 rounded-xl text-gray-600 hover:bg-gray-100 font-bold"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold shadow-xs"
                >
                  حفظ كود الخطأ
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
