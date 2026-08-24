import React, { useState } from 'react';
import { X, Send, CheckCircle2, Sparkles, Building2, User, Phone, CheckSquare, Square, ChevronRight, MessageCircle, Instagram } from 'lucide-react';
import { localDb } from '../db/localDatabase';
import { CONTACT_INFO } from '../types';
import { LocationSelector } from './LocationSelector';

interface CustomCourseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AVAILABLE_TOPICS = [
  'احتراف تفليش EDL ومعالجات Qualcomm و Test Point',
  'برمجة وتخطي أجهزة Xiaomi وفتح البوتلودر المقفل',
  'إصلاح السيريال والشبكة واستعادة ملفات QCN و NVRAM',
  'تخطي حسابات جوجل FRP و Samsung Account لجميع الحمايات',
  'تخطي وكسر حمايات Knox Guard و PayJoy و MDM',
  'سوفت وير الآيفون المتقدم (Ramdisk, Passcode Bypass, DFU)',
  'احتراف بوكس UnlockTool و Chimera Tool و EFT Pro',
  'تأسيس كامل للورشة والمبتدئين من الصفر خطوة بخطوة',
];

export const CustomCourseModal: React.FC<CustomCourseModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [fullName, setFullName] = useState('');
  const [shopName, setShopName] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('فلسطين');
  const [city, setCity] = useState('نابلس');
  const [villageOrArea, setVillageOrArea] = useState('رفيديا');
  const [traineesCount, setTraineesCount] = useState('فردي (متدرب واحد)');
  const [preferredActivation, setPreferredActivation] = useState<'whatsapp' | 'instagram'>('whatsapp');
  const [selectedTopics, setSelectedTopics] = useState<string[]>([
    AVAILABLE_TOPICS[0],
    AVAILABLE_TOPICS[2],
  ]);
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const toggleTopic = (topic: string) => {
    if (selectedTopics.includes(topic)) {
      setSelectedTopics(selectedTopics.filter((t) => t !== topic));
    } else {
      setSelectedTopics([...selectedTopics, topic]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || selectedTopics.length === 0) return;

    localDb.saveCustomOrder({
      fullName: fullName.trim(),
      shopOrWorkshopName: shopName.trim(),
      phone: phone.trim(),
      country,
      city,
      villageOrArea,
      preferredActivation,
      selectedTopics,
      traineesCount,
      notes: notes.trim(),
    });

    setSubmitted(true);
  };

  const handleOpenWhatsApp = () => {
    const text = encodeURIComponent(
      `مرحباً أستاذ يزن السلاق، أود طلب دورة تدريبية مخصصة:\n` +
      `👤 الاسم: ${fullName}\n` +
      `🏬 اسم المحل/الورشة: ${shopName || 'فردي'}\n` +
      `📍 الموقع: ${country} - ${city} (${villageOrArea})\n` +
      `👥 عدد المتدربين: ${traineesCount}\n` +
      `📚 المواضيع المطلوبة:\n${selectedTopics.map((t) => `• ${t}`).join('\n')}\n` +
      `📝 ملاحظات: ${notes || 'لا توجد'}\n` +
      `⚡ قناة التفعيل المعتمدة: ${preferredActivation === 'whatsapp' ? 'واتساب' : 'إنستغرام'}`
    );
    window.open(`${CONTACT_INFO.whatsappUrl}?text=${text}`, '_blank');
    onClose();
  };

  const handleOpenInstagram = () => {
    window.open(CONTACT_INFO.instagramUrl, '_blank');
    onClose();
  };

  const handleReset = () => {
    setSubmitted(false);
    setFullName('');
    setPhone('');
    setShopName('');
    setNotes('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#000000]/80 backdrop-blur-md overflow-y-auto select-none flex flex-col justify-start">
      
      {/* Page Header */}
      <div className="w-full bg-[#1c1c1e] text-white border-b border-[#2c2c2e] sticky top-0 z-20 shadow-md">
        <div className="max-w-4xl mx-auto px-3 sm:px-6 py-3 sm:py-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-gradient-to-tr from-[#0066cc] to-[#2997ff] flex items-center justify-center shadow-md shrink-0">
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h2 className="text-[14px] sm:text-[18px] font-extrabold text-white tracking-tight truncate">
                  تصميم دورة مخصصة لورشتك
                </h2>
                <span className="hidden md:inline-flex text-[10px] bg-[#0066cc]/30 text-[#2997ff] border border-[#0066cc]/50 px-2.5 py-0.5 rounded-full font-bold whitespace-nowrap">
                  تدريب خاص مكثف
                </span>
              </div>
              <p className="text-[11px] sm:text-[12px] text-[#a1a1a6] font-bold truncate">
                صمم برنامج تدريب عملي مع المدرب يزن السلاق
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

      {/* Main Container */}
      <div className="max-w-4xl mx-auto w-full p-3 sm:p-6 lg:p-8 flex-1">
        <div className="bg-[#ffffff] text-[#1d1d1f] rounded-2xl sm:rounded-[28px] border border-[#e5e5ea] p-4 sm:p-8 shadow-2xl space-y-4 sm:space-y-6 animate-in fade-in zoom-in-95">
          
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Name & Shop */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-[#555555] mb-1">
                    الاسم الكامل *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="الاسم الثلاثي"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-[#fafafc] border border-[#d2d2d7] rounded-[12px] px-3.5 py-2.5 text-[13px] text-[#1d1d1f] focus:outline-none focus:border-[#0066cc] font-bold"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[#555555] mb-1">
                    اسم المركز / المحل (اختياري)
                  </label>
                  <input
                    type="text"
                    placeholder="مثال: مركز المحترف للصيانة"
                    value={shopName}
                    onChange={(e) => setShopName(e.target.value)}
                    className="w-full bg-[#fafafc] border border-[#d2d2d7] rounded-[12px] px-3.5 py-2.5 text-[13px] text-[#1d1d1f] focus:outline-none focus:border-[#0066cc] font-bold"
                  />
                </div>
              </div>

              {/* Phone & Trainees Count */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-[#555555] mb-1">
                    رقم الواتساب للتفعيل والتواصل *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+970 59x xxx xxx"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-[#fafafc] border border-[#d2d2d7] rounded-[12px] px-3.5 py-2.5 text-[13px] text-[#1d1d1f] focus:outline-none focus:border-[#0066cc] font-bold dir-ltr text-right"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[#555555] mb-1">
                    عدد المتدربين
                  </label>
                  <select
                    value={traineesCount}
                    onChange={(e) => setTraineesCount(e.target.value)}
                    className="w-full bg-[#fafafc] border border-[#d2d2d7] rounded-[12px] px-3.5 py-2.5 text-[13px] text-[#1d1d1f] focus:outline-none focus:border-[#0066cc] font-bold"
                  >
                    <option value="فردي (متدرب واحد)">فردي (شخص واحد VIP)</option>
                    <option value="فريق صغير (2 - 3 فنيين)">فريق صغير (2 - 3 فنيين)</option>
                    <option value="ورشة كاملة (4 فنيين فأكثر)">ورشة كاملة (4 فنيين فأكثر)</option>
                  </select>
                </div>
              </div>

              {/* Detailed Location Hierarchy */}
              <div>
                <label className="block text-[12px] font-bold text-[#1d1d1f] mb-2">
                  الموقع وتفاصيل العنوان (الدولة، المدينة، القرية / الحي):
                </label>
                <LocationSelector
                  country={country}
                  city={city}
                  villageOrArea={villageOrArea}
                  onChangeCountry={setCountry}
                  onChangeCity={setCity}
                  onChangeVillageOrArea={setVillageOrArea}
                />
              </div>

              {/* Multi-select Topics */}
              <div>
                <label className="block text-[12px] font-bold text-[#1d1d1f] mb-2">
                  حدد المهارات والبوكسات التي ترغب في التركيز عليها:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 bg-[#fafafc] p-3.5 rounded-2xl border border-[#d2d2d7]">
                  {AVAILABLE_TOPICS.map((topic) => {
                    const isChecked = selectedTopics.includes(topic);
                    return (
                      <div
                        key={topic}
                        onClick={() => toggleTopic(topic)}
                        className={`flex items-center gap-2.5 p-2.5 rounded-xl cursor-pointer transition-colors text-[12px] font-bold ${
                          isChecked ? 'bg-[#0066cc]/10 text-[#0066cc] border border-[#0066cc]/30' : 'hover:bg-[#e5e5ea] text-[#333333] border border-transparent'
                        }`}
                      >
                        {isChecked ? (
                          <CheckSquare className="w-4 h-4 text-[#0066cc] shrink-0" />
                        ) : (
                          <Square className="w-4 h-4 text-[#86868b] shrink-0" />
                        )}
                        <span>{topic}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Activation Channel (WhatsApp / Instagram ONLY) */}
              <div>
                <label className="block text-[11px] font-bold text-[#555555] mb-1">
                  طريقة السداد والتفعيل المعتمدة (واتساب أو إنستغرام فقط):
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setPreferredActivation('whatsapp')}
                    className={`p-3 rounded-xl border text-center font-bold text-[12px] flex items-center justify-center gap-2 transition-all ${
                      preferredActivation === 'whatsapp'
                        ? 'border-[#25D366] bg-[#25D366]/10 text-[#128C7E]'
                        : 'border-[#d2d2d7] bg-[#fafafc] text-[#555555]'
                    }`}
                  >
                    <MessageCircle className="w-4 h-4 text-[#25D366]" />
                    <span>تفعيل واتساب فوري</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPreferredActivation('instagram')}
                    className={`p-3 rounded-xl border text-center font-bold text-[12px] flex items-center justify-center gap-2 transition-all ${
                      preferredActivation === 'instagram'
                        ? 'border-[#E1306C] bg-[#E1306C]/10 text-[#C13584]'
                        : 'border-[#d2d2d7] bg-[#fafafc] text-[#555555]'
                    }`}
                  >
                    <Instagram className="w-4 h-4 text-[#E1306C]" />
                    <span>تفعيل عبر إنستغرام</span>
                  </button>
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-[11px] font-bold text-[#555555] mb-1">
                  ملاحظات إضافية أو وقت البدء المقترح (اختياري)
                </label>
                <textarea
                  rows={2}
                  placeholder="اكتب أهدافك أو الأجهزة التي تريد التركيز عليها..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full bg-[#fafafc] border border-[#d2d2d7] rounded-[12px] p-3 text-[13px] text-[#1d1d1f] focus:outline-none focus:border-[#0066cc] font-bold resize-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={selectedTopics.length === 0}
                  className="w-full bg-[#0066cc] hover:bg-[#0055b3] text-white text-[14px] font-bold py-3.5 rounded-full transition-all apple-btn-active shadow-md flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>إرسال وتجهيز الدورة المخصصة</span>
                </button>
              </div>

            </form>
          ) : (
            <div className="text-center py-6 space-y-5">
              <div className="w-16 h-16 bg-[#30d158]/20 text-[#30d158] rounded-full flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <h4 className="text-[22px] font-bold text-[#1d1d1f]">
                  تم استلام طلب دورتك المخصصة بنجاح!
                </h4>
                <p className="text-[13px] text-[#555555] font-bold mt-2 leading-relaxed max-w-md mx-auto">
                  شكراً لك يا {fullName}. تم تسجيل طلبك من ({country} - {city} - {villageOrArea}) في سجلات الأكاديمية.
                </p>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={handleOpenWhatsApp}
                  className="w-full sm:w-auto bg-[#25D366] hover:bg-[#20bd5a] text-white text-[14px] font-bold px-6 py-3 rounded-full transition-all shadow-md flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>تأكيد الخطة عبر الواتساب</span>
                </button>

                <button
                  onClick={handleOpenInstagram}
                  className="w-full sm:w-auto bg-[#E1306C] hover:bg-[#c9265f] text-white text-[14px] font-bold px-6 py-3 rounded-full transition-all shadow-md flex items-center justify-center gap-2"
                >
                  <Instagram className="w-5 h-5" />
                  <span>تأكيد عبر إنستغرام</span>
                </button>

                <button
                  onClick={handleReset}
                  className="w-full sm:w-auto bg-[#f5f5f7] hover:bg-[#e5e5ea] text-[#1d1d1f] text-[13px] font-bold px-6 py-3 rounded-full transition-all border border-[#d2d2d7]"
                >
                  إغلاق
                </button>
              </div>
            </div>
          )}

        </div>
      </div>

    </div>
  );
};
