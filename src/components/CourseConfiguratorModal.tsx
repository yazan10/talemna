import React, { useState, useEffect } from 'react';
import { CourseTier, CurrencyCode, CONTACT_INFO } from '../types';
import { COURSES } from '../data/coursesData';
import { 
  X, 
  ShieldCheck, 
  ArrowLeft, 
  MessageCircle, 
  Instagram, 
  Sparkles, 
  CheckCircle2, 
  ChevronRight, 
  Lock, 
  Layers,
  GraduationCap,
  Clock,
  Calendar,
  Check,
  Award
} from 'lucide-react';
import { formatPrice } from './CurrencyConverter';
import { LocationSelector } from './LocationSelector';

interface CourseConfiguratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTrack?: CourseTier;
  currentCurrency: CurrencyCode;
  onSelectCurrency: (c: CurrencyCode) => void;
}

export const CourseConfiguratorModal: React.FC<CourseConfiguratorModalProps> = ({
  isOpen,
  onClose,
  initialTrack = 'comprehensive',
  currentCurrency,
  onSelectCurrency,
}) => {
  const [selectedTrack, setSelectedTrack] = useState<CourseTier>(initialTrack);
  const [selectedSubTrack, setSelectedSubTrack] = useState<string>('iphone');
  const [activationChannel, setActivationChannel] = useState<'whatsapp' | 'instagram'>('whatsapp');
  
  // User Form with Location Hierarchy
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState('فلسطين');
  const [city, setCity] = useState('نابلس');
  const [villageOrArea, setVillageOrArea] = useState('رفيديا');
  const [notes, setNotes] = useState('');
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  useEffect(() => {
    if (initialTrack) {
      setSelectedTrack(initialTrack);
    }
  }, [initialTrack]);

  if (!isOpen) return null;

  const currentCourse = COURSES.find(c => c.id === selectedTrack) || COURSES[1] || COURSES[0];
  
  const activeSubTrack = (selectedTrack === 'icloud-unlock' && currentCourse.tracks)
    ? currentCourse.tracks.find(t => t.id === selectedSubTrack) || currentCourse.tracks[0]
    : null;

  const effectivePrice = activeSubTrack ? activeSubTrack.price : currentCourse.price;
  const effectiveOrigPrice = activeSubTrack ? activeSubTrack.originalPrice : currentCourse.originalPrice;

  const priceInfo = formatPrice(effectivePrice, currentCurrency);
  const origPriceInfo = formatPrice(effectiveOrigPrice, currentCurrency);

  const getOrderSummaryText = () => {
    return (
      `⭐ طلب حجز وتسجيل في ${currentCourse.title} ⭐\n\n` +
      `📌 اسم الدورة: ${currentCourse.title}${activeSubTrack ? ` [${activeSubTrack.name}]` : ''}\n` +
      `⏱️ المدة الإجمالية: ${currentCourse.durationHours} ساعة تدريبية (${currentCourse.lecturesCount} محاضرات • ${currentCourse.id === 'icloud-unlock' ? '6 أيام بمعدل 3 ساعات يومياً بفاصل 15 د' : `${currentCourse.weeksCount} أسابيع`})\n` +
      `👤 اسم المتدرب: ${fullName || 'طالب جديد'}\n` +
      `📱 رقم الهاتف / الواتساب: ${phone || 'غير محدد'}\n` +
      `📍 الموقع: ${country} - ${city} (${villageOrArea})\n` +
      `💰 قيمة الاشتراك: ${priceInfo.formatted}\n` +
      `⚡ قناة السداد والتفعيل المعتمدة: ${activationChannel === 'whatsapp' ? 'واتساب' : 'إنستغرام'}\n` +
      (notes ? `📝 ملاحظات خاصة: ${notes}\n` : '') +
      `\nيرجى تزويدي بحساب السداد المعتمد وتأكيد تسجيل مقعدي مع المحاضر يزن سلاق.`
    );
  };

  const handleWhatsAppCheckout = () => {
    const text = encodeURIComponent(getOrderSummaryText());
    window.open(`${CONTACT_INFO.whatsappUrl}?text=${text}`, '_blank');
    setSubmittedSuccess(true);
  };

  const handleInstagramCheckout = () => {
    window.open(CONTACT_INFO.instagramUrl, '_blank');
    setSubmittedSuccess(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#000000]/80 backdrop-blur-md overflow-y-auto select-none flex flex-col justify-start">
      
      {/* Top Header */}
      <div className="w-full bg-[#1c1c1e] text-white border-b border-[#2c2c2e] sticky top-0 z-20 shadow-md">
        <div className="max-w-5xl mx-auto px-3 sm:px-6 py-3 sm:py-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-gradient-to-tr from-[#0066cc] to-[#2997ff] flex items-center justify-center shadow-md shrink-0">
              <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h2 className="text-[14px] sm:text-[18px] font-extrabold text-white tracking-tight truncate">
                  صفحة التسجيل وتأكيد الاشتراك
                </h2>
                <span className="hidden md:inline-flex text-[10px] bg-[#30d158]/20 text-[#30d158] border border-[#30d158]/40 px-2.5 py-0.5 rounded-full font-bold whitespace-nowrap">
                  سداد وتفعيل حصري عبر الواتساب & إنستغرام
                </span>
              </div>
              <p className="text-[11px] sm:text-[12px] text-[#a1a1a6] font-bold truncate">
                منصة تعليمنا | إشراف وتدريب المحاضر يزن سلاق
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-[#2c2c2e] hover:bg-[#3a3a3c] text-[#f5f5f7] text-[12px] sm:text-[13px] font-bold border border-[#48484a] transition-all apple-btn-active flex items-center gap-1 shrink-0"
          >
            <span>إغلاق والعودة</span>
            <ChevronRight className="w-3.5 h-3.5 rotate-180" />
          </button>
        </div>
      </div>

      {/* Main Page Container */}
      <div className="max-w-5xl mx-auto w-full p-3 sm:p-6 lg:p-8 flex-1">
        
        {!submittedSuccess ? (
          <div className="bg-[#ffffff] text-[#1d1d1f] rounded-2xl sm:rounded-[28px] border border-[#e5e5ea] p-4 sm:p-8 shadow-2xl space-y-6 sm:space-y-8 animate-in fade-in zoom-in-95">
            
            {/* Mobile Badge Notice */}
            <div className="md:hidden bg-[#30d158]/10 border border-[#30d158]/30 rounded-xl p-2.5 flex items-center gap-2 text-[11px] text-[#006622] font-bold">
              <ShieldCheck className="w-4 h-4 text-[#30d158] shrink-0" />
              <span>سداد وتفعيل فوري ومعتمد عبر الواتساب & إنستغرام</span>
            </div>

            {/* Course Selector Tabs */}
            <div className="space-y-3">
              <label className="block text-[13px] sm:text-[14px] font-bold text-[#1d1d1f]">
                1. اختر الدورة التدريبية التي تود التسجيل فيها:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {COURSES.map((course) => {
                  const isSelected = selectedTrack === course.id;
                  const cPrice = formatPrice(course.price, currentCurrency);
                  const cOrig = formatPrice(course.originalPrice, currentCurrency);

                  return (
                    <div
                      key={course.id}
                      onClick={() => {
                        setSelectedTrack(course.id);
                        if (course.id === 'icloud-unlock') {
                          setSelectedSubTrack('iphone');
                        }
                      }}
                      className={`p-3.5 sm:p-4 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between ${
                        isSelected
                          ? 'border-[#0066cc] bg-[#0066cc]/5 shadow-md'
                          : 'border-[#e5e5ea] bg-[#fbfbfd] hover:border-[#0066cc]/40'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className={`text-[10px] sm:text-[11px] font-bold px-2.5 py-0.5 rounded-full whitespace-nowrap ${
                            course.id === 'icloud-unlock'
                              ? 'bg-[#ff375f] text-white'
                              : course.id === 'comprehensive'
                              ? 'bg-[#ff9f0a] text-black'
                              : course.id === 'mdm-unlock'
                              ? 'bg-[#a855f7] text-white'
                              : course.id === 'server-unlock'
                              ? 'bg-[#0284c7] text-white'
                              : course.id === 'network-unlock'
                              ? 'bg-[#0a2540] text-[#2c8fff]'
                              : 'bg-[#0066cc] text-white'
                          }`}>
                            {course.id === 'icloud-unlock'
                              ? 'آيكلاود وقفل الشاشة 🍏'
                              : course.id === 'comprehensive'
                              ? 'الدورة الشاملة'
                              : course.id === 'mdm-unlock'
                              ? 'قفل MDM (3 حلول)'
                              : course.id === 'server-unlock'
                              ? 'سيرفرات الفك'
                              : course.id === 'network-unlock'
                              ? 'فك الشبكات SIM'
                              : 'دورة الأساسيات'}
                          </span>
                          <div className="text-left shrink-0">
                            <span className="text-[14px] sm:text-[15px] font-extrabold text-[#0066cc]">{cPrice.formatted}</span>
                            <span className="text-[10px] sm:text-[11px] line-through text-[#86868b] block">{cOrig.formatted}</span>
                          </div>
                        </div>

                        <h4 className="text-[13px] sm:text-[14px] font-bold text-[#1d1d1f] mb-1">{course.title}</h4>
                        <p className="text-[10.5px] sm:text-[11px] text-[#555555] font-bold leading-relaxed mb-2.5">
                          {course.durationHours} ساعة تدريبية ({course.lecturesCount} محاضرات • {course.id === 'icloud-unlock' ? '6 أيام (3 س/يوم)' : course.id === 'server-unlock' ? 'يومان' : `${course.weeksCount} أسابيع`})
                        </p>
                      </div>

                      <div className="flex items-center justify-between text-[10.5px] font-bold text-[#0066cc] pt-2 border-t border-[#e5e5ea]">
                        <span className="truncate">{course.id === 'icloud-unlock' ? 'iPhone & iPad معاً' : course.trainingMethod}</span>
                        <div className="w-4 h-4 rounded-full border-2 flex items-center justify-center border-[#0066cc] shrink-0">
                          {isSelected && <div className="w-2 h-2 rounded-full bg-[#0066cc]" />}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Sub-Tracks Selector for iCloud & Screen Lock Course */}
            {selectedTrack === 'icloud-unlock' && currentCourse.tracks && (
              <div className="bg-[#1c1c1e] text-white p-4 sm:p-5 rounded-2xl border border-[#3a3a3c] space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                  <span className="text-[13px] font-bold text-white flex items-center gap-1.5">
                    <span>📱 اختر المسار المطلوب لدورة الآيكلاود وقفل الشاشة:</span>
                  </span>
                  <span className="text-[11px] text-[#ff375f] font-bold bg-[#ff375f]/15 px-2.5 py-0.5 rounded-full border border-[#ff375f]/30">
                    خصم استثنائي لفترة محدودة
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {currentCourse.tracks.map((track) => {
                    const isTrackActive = selectedSubTrack === track.id;
                    const tPrice = formatPrice(track.price, currentCurrency);
                    const tOrig = formatPrice(track.originalPrice, currentCurrency);

                    return (
                      <button
                        key={track.id}
                        type="button"
                        onClick={() => setSelectedSubTrack(track.id)}
                        className={`p-3 rounded-xl border text-right transition-all flex flex-col justify-between cursor-pointer ${
                          isTrackActive
                            ? 'bg-[#2c2c2e] border-[#ff375f] shadow-lg ring-2 ring-[#ff375f]/50'
                            : 'bg-white/5 border-white/10 hover:bg-white/10'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-1 mb-1.5">
                            <span className="text-[10px] font-extrabold bg-[#ff375f]/20 text-[#ff375f] px-2 py-0.5 rounded-full">
                              {track.badge || 'مسار'}
                            </span>
                            <span className="text-[9.5px] text-gray-400 font-bold">{track.deviceCount} طراز مدعوم</span>
                          </div>
                          <h5 className="text-[12.5px] font-bold text-white mb-1">{track.name}</h5>
                          <p className="text-[10.5px] text-gray-300 leading-relaxed mb-2.5 line-clamp-2">{track.description}</p>
                        </div>

                        <div className="flex items-baseline justify-between pt-2 border-t border-white/10 w-full">
                          <span className="text-[15px] font-extrabold text-[#30d158]">{tPrice.formatted}</span>
                          <span className="text-[11px] text-gray-400 line-through">{tOrig.formatted}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Selected Course Summary Banner */}
            <div className="bg-[#f5f5f7] border border-[#e5e5ea] p-4 sm:p-6 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="bg-[#0066cc] text-white text-[10px] sm:text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                    الدورة المختارة
                  </span>
                  <span className="text-[11px] sm:text-[12px] text-[#555555] font-bold">
                    {currentCourse.durationHours} ساعة تدريبية • {currentCourse.lecturesCount} محاضرة • {currentCourse.weeksCount} أسابيع
                  </span>
                </div>
                <h3 className="text-[16px] sm:text-[20px] font-bold text-[#1d1d1f]">
                  {currentCourse.title}
                </h3>
                <p className="text-[11px] sm:text-[12px] text-[#7a7a7a] font-bold mt-1">
                  {currentCourse.trainingMethod} + شهادة معتمدة مختومة ({currentCourse.id === 'comprehensive' ? 'كود YSM-XXX' : 'كود yaz-XXX'})
                </p>
              </div>

              <div className="bg-white p-3 sm:p-4 rounded-xl border border-[#d2d2d7] text-center shrink-0">
                <span className="text-[10px] sm:text-[11px] text-[#7a7a7a] font-bold block">قيمة الاشتراك:</span>
                <div className="flex items-baseline justify-center gap-2">
                  <span className="text-[22px] sm:text-[26px] font-extrabold text-[#0066cc]">{priceInfo.formatted}</span>
                  <span className="text-[12px] sm:text-[13px] text-[#86868b] line-through font-bold">{origPriceInfo.formatted}</span>
                </div>
                <span className="text-[10px] text-[#30d158] font-bold block">{currentCourse.savingsLabel}</span>
              </div>
            </div>

            {/* 2. Trainee Info Form */}
            <div className="space-y-3.5 sm:space-y-4">
              <h3 className="text-[14px] sm:text-[16px] font-bold text-[#1d1d1f] pb-2 border-b border-[#e5e5ea]">
                2. بيانات المتدرب للتسجيل وإصدار الشهادة الرسمية:
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label className="block text-[12px] sm:text-[13px] font-bold text-[#333333] mb-1">
                    الاسم الرباعي الكامل (كما سيظهر بالشهادة) *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="مثال: يزن أحمد سلاق"
                    className="w-full bg-[#f5f5f7] border border-[#e5e5ea] rounded-xl px-3.5 py-2 sm:py-2.5 text-[13px] sm:text-[14px] font-bold text-[#1d1d1f] focus:outline-hidden focus:border-[#0066cc] focus:bg-white transition-all"
                  />
                </div>

                <div>
                  <label className="block text-[12px] sm:text-[13px] font-bold text-[#333333] mb-1">
                    رقم الهاتف / الواتساب للتواصل *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="مثال: 0598951793"
                    className="w-full bg-[#f5f5f7] border border-[#e5e5ea] rounded-xl px-3.5 py-2 sm:py-2.5 text-[13px] sm:text-[14px] font-bold text-[#1d1d1f] focus:outline-hidden focus:border-[#0066cc] focus:bg-white transition-all text-left"
                    dir="ltr"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[12px] sm:text-[13px] font-bold text-[#333333] mb-1">
                  البريد الإلكتروني (اختياري لاستلام ملفات PDF والبرامج)
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full bg-[#f5f5f7] border border-[#e5e5ea] rounded-xl px-3.5 py-2 sm:py-2.5 text-[13px] sm:text-[14px] font-bold text-[#1d1d1f] focus:outline-hidden focus:border-[#0066cc] focus:bg-white transition-all text-left"
                  dir="ltr"
                />
              </div>

              {/* Geographic Location Selector */}
              <div className="pt-1">
                <LocationSelector
                  country={country}
                  city={city}
                  villageOrArea={villageOrArea}
                  onChangeCountry={setCountry}
                  onChangeCity={setCity}
                  onChangeVillageOrArea={setVillageOrArea}
                  onCountryChange={setCountry}
                  onCityChange={setCity}
                  onVillageChange={setVillageOrArea}
                />
              </div>

              <div>
                <label className="block text-[12px] sm:text-[13px] font-bold text-[#333333] mb-1">
                  أي استفسار أو ملاحظات تود إرفاقها للمدرب يزن سلاق:
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="مثال: أمتلك كمبيوتر ويندوز وأود التركيز على تفليش أجهزة كوالكوم والسامسونج..."
                  className="w-full bg-[#f5f5f7] border border-[#e5e5ea] rounded-xl px-3.5 py-2 text-[12px] sm:text-[13px] font-bold text-[#1d1d1f] focus:outline-hidden focus:border-[#0066cc] focus:bg-white transition-all"
                />
              </div>
            </div>

            {/* 3. Activation Channel Selection */}
            <div className="space-y-3 sm:space-y-4 pt-1">
              <h3 className="text-[14px] sm:text-[16px] font-bold text-[#1d1d1f] pb-2 border-b border-[#e5e5ea]">
                3. اختر قناة السداد والتفعيل المباشر:
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={() => setActivationChannel('whatsapp')}
                  className={`p-3.5 sm:p-4 rounded-2xl border-2 transition-all text-right flex items-center justify-between ${
                    activationChannel === 'whatsapp'
                      ? 'border-[#25D366] bg-[#25D366]/10 text-[#006622] shadow-xs'
                      : 'border-[#e5e5ea] bg-[#fbfbfd] text-[#555555] hover:bg-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#25D366] text-white flex items-center justify-center shrink-0">
                      <MessageCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[13px] sm:text-[14px] font-bold text-[#1d1d1f]">عبر تطبيق WhatsApp</div>
                      <div className="text-[11px] text-[#666666] font-bold">{CONTACT_INFO.whatsappDisplay}</div>
                    </div>
                  </div>
                  <div className="w-5 h-5 rounded-full border-2 flex items-center justify-center border-[#25D366] shrink-0">
                    {activationChannel === 'whatsapp' && <div className="w-2.5 h-2.5 rounded-full bg-[#25D366]" />}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setActivationChannel('instagram')}
                  className={`p-3.5 sm:p-4 rounded-2xl border-2 transition-all text-right flex items-center justify-between ${
                    activationChannel === 'instagram'
                      ? 'border-[#E4405F] bg-[#E4405F]/10 text-[#961c33] shadow-xs'
                      : 'border-[#e5e5ea] bg-[#fbfbfd] text-[#555555] hover:bg-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#E4405F] text-white flex items-center justify-center shrink-0">
                      <Instagram className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[13px] sm:text-[14px] font-bold text-[#1d1d1f]">عبر Instagram Direct</div>
                      <div className="text-[11px] text-[#666666] font-bold">{CONTACT_INFO.instagram}</div>
                    </div>
                  </div>
                  <div className="w-5 h-5 rounded-full border-2 flex items-center justify-center border-[#E4405F] shrink-0">
                    {activationChannel === 'instagram' && <div className="w-2.5 h-2.5 rounded-full bg-[#E4405F]" />}
                  </div>
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 border-t border-[#e5e5ea] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-center sm:text-right w-full sm:w-auto">
                <span className="text-[11px] sm:text-[12px] text-[#7a7a7a] font-bold block">المجموع النهائي للاشتراك:</span>
                <span className="text-[22px] sm:text-[26px] font-extrabold text-[#0066cc]">{priceInfo.formatted}</span>
              </div>

              {activationChannel === 'whatsapp' ? (
                <button
                  type="button"
                  onClick={handleWhatsAppCheckout}
                  className="w-full sm:w-auto bg-[#25D366] hover:bg-[#20ba59] text-white text-[13px] sm:text-[15px] font-bold px-6 sm:px-8 py-3 sm:py-3.5 rounded-full transition-all apple-btn-active shadow-lg flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                  <span className="truncate">إرسال طلب التسجيل عبر WhatsApp</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleInstagramCheckout}
                  className="w-full sm:w-auto bg-[#E4405F] hover:bg-[#d02c4b] text-white text-[13px] sm:text-[15px] font-bold px-6 sm:px-8 py-3 sm:py-3.5 rounded-full transition-all apple-btn-active shadow-lg flex items-center justify-center gap-2"
                >
                  <Instagram className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                  <span className="truncate">التواصل والتسجيل عبر Instagram Direct</span>
                </button>
              )}
            </div>

          </div>
        ) : (
          /* Success Screen */
          <div className="bg-[#ffffff] text-[#1d1d1f] rounded-[28px] border border-[#e5e5ea] p-8 sm:p-12 shadow-2xl text-center space-y-6 animate-in fade-in">
            <div className="w-16 h-16 rounded-full bg-[#30d158]/20 text-[#30d158] flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <h3 className="text-[24px] font-bold text-[#1d1d1f]">
                تم توجيه طلب التسجيل بنجاح!
              </h3>
              <p className="text-[14px] text-[#555555] font-bold max-w-md mx-auto leading-relaxed">
                تم تجهيز بياناتك لحجز مقعدك في <span className="text-[#0066cc]">{currentCourse.title}</span>. سيقوم المحاضر يزن سلاق بتأكيد الحجز وتزويدك ببيانات بدء المحاضرات.
              </p>
            </div>

            <div className="bg-[#f5f5f7] p-4 rounded-2xl max-w-md mx-auto text-right text-[12px] font-bold text-[#555555] space-y-1 border border-[#e5e5ea]">
              <div>👤 المتدرب: <span className="text-[#1d1d1f]">{fullName || 'طالب مسجل'}</span></div>
              <div>📍 الموقع: <span className="text-[#1d1d1f]">{country} - {city} ({villageOrArea})</span></div>
              <div>💰 القيمة: <span className="text-[#0066cc]">{priceInfo.formatted}</span></div>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={onClose}
                className="bg-[#0066cc] hover:bg-[#0071e3] text-white text-[14px] font-bold px-8 py-3 rounded-full transition-all apple-btn-active shadow-md"
              >
                العودة للصفحة الرئيسية
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
