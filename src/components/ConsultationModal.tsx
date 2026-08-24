import React, { useState } from 'react';
import { X, MessageCircle, Instagram, CheckCircle2, ShieldCheck, Sparkles, Send, PhoneCall, ChevronRight } from 'lucide-react';
import { CONTACT_INFO } from '../types';
import { localDb } from '../db/localDatabase';
import { LocationSelector } from './LocationSelector';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('فلسطين');
  const [city, setCity] = useState('نابلس');
  const [villageOrArea, setVillageOrArea] = useState('رفيديا');
  const [deviceOrTopic, setDeviceOrTopic] = useState('مشكلة سوفت وير مستعصية (FRP / IMEI / Bootloop)');
  const [details, setDetails] = useState('');
  const [preferredTime, setPreferredTime] = useState('مساءً (4:00 - 9:00 م)');
  const [contactChannel, setContactChannel] = useState<'whatsapp' | 'instagram'>('whatsapp');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim()) return;

    // Save to local database so no data is lost
    localDb.saveConsultation({
      fullName: fullName.trim(),
      phone: phone.trim(),
      country,
      city,
      villageOrArea,
      deviceOrTopic,
      details: details.trim(),
      preferredTime,
    });

    setSubmitted(true);
  };

  const handleOpenWhatsApp = () => {
    const text = encodeURIComponent(
      `مرحباً أستاذ يزن السلاق، أود حجز استشارة فنية مجانية:\n` +
      `👤 الاسم: ${fullName}\n` +
      `📱 الهاتف: ${phone}\n` +
      `📍 الموقع: ${country} - ${city} (${villageOrArea})\n` +
      `🛠️ موضوع الاستشارة: ${deviceOrTopic}\n` +
      `📝 التفاصيل: ${details || 'لا توجد ملاحظات إضافية'}\n` +
      `⏰ الوقت المفضل: ${preferredTime}`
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
    setDetails('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#000000]/80 backdrop-blur-md overflow-y-auto select-none flex flex-col justify-start">
      
      {/* Top Header */}
      <div className="w-full bg-[#1c1c1e] text-white border-b border-[#2c2c2e] sticky top-0 z-20 shadow-md">
        <div className="max-w-4xl mx-auto px-3 sm:px-6 py-3 sm:py-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-gradient-to-tr from-[#0066cc] to-[#2997ff] flex items-center justify-center shadow-md shrink-0">
              <PhoneCall className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h2 className="text-[14px] sm:text-[18px] font-extrabold text-white tracking-tight truncate">
                  صفحة حجز الاستشارة المباشرة
                </h2>
                <span className="hidden md:inline-flex text-[10px] bg-[#30d158]/20 text-[#30d158] border border-[#30d158]/40 px-2.5 py-0.5 rounded-full font-bold whitespace-nowrap">
                  استشارة مجانية 100%
                </span>
              </div>
              <p className="text-[11px] sm:text-[12px] text-[#a1a1a6] font-bold truncate">
                إرشاد تقني مع المدرب يزن السلاق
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
              
              <div className="bg-[#0066cc]/10 border border-[#0066cc]/20 rounded-2xl p-4 text-[13px] text-[#0066cc] font-bold flex items-center gap-2.5">
                <Sparkles className="w-5 h-5 shrink-0 text-[#ff9f0a]" />
                <span>الاستشارة مجانية بالكامل وتهدف لمساعدتك في حل أعطال السوفت وير وتحديد الدورة المناسبة لورشتك.</span>
              </div>

              {/* Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-[#555555] mb-1">
                    الاسم الكريم *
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
                    رقم الواتساب للتواصل *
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
              </div>

              {/* Detailed Location Hierarchy */}
              <div>
                <label className="block text-[12px] font-bold text-[#1d1d1f] mb-2">
                  الموقع الجغرافي (الدولة، المدينة، القرية / الحي):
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

              {/* Consultation Topic & Time */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-[#555555] mb-1">
                    موضوع الاستشارة الأساسي
                  </label>
                  <select
                    value={deviceOrTopic}
                    onChange={(e) => setDeviceOrTopic(e.target.value)}
                    className="w-full bg-[#fafafc] border border-[#d2d2d7] rounded-[12px] px-3.5 py-2.5 text-[13px] text-[#1d1d1f] focus:outline-none focus:border-[#0066cc] font-bold"
                  >
                    <option value="مشكلة سوفت وير مستعصية (FRP / IMEI / Bootloop)">
                      مشكلة سوفت وير مستعصية (FRP / IMEI / Bootloop)
                    </option>
                    <option value="اختيار البوكسات والأدوات المناسبة لورشتي وميزانيتي">
                      اختيار البوكسات والأدوات المناسبة لورشتي وميزانيتي
                    </option>
                    <option value="استفسار عن الدورة الأنسب لمستواي">
                      استفسار عن الدورة الأنسب لمستواي
                    </option>
                    <option value="تدريب خاص ومكثف لفريق صيانة كامل">
                      تدريب خاص ومكثف لفريق صيانة كامل
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[#555555] mb-1">
                    الوقت المفضل للتواصل
                  </label>
                  <select
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    className="w-full bg-[#fafafc] border border-[#d2d2d7] rounded-[12px] px-3.5 py-2.5 text-[13px] text-[#1d1d1f] focus:outline-none focus:border-[#0066cc] font-bold"
                  >
                    <option value="صباحاً (10:00 ص - 2:00 م)">صباحاً (10:00 ص - 2:00 م)</option>
                    <option value="مساءً (4:00 - 9:00 م)">مساءً (4:00 - 9:00 م)</option>
                    <option value="أي وقت متاح">أي وقت متاح</option>
                  </select>
                </div>
              </div>

              {/* Details */}
              <div>
                <label className="block text-[11px] font-bold text-[#555555] mb-1">
                  تفاصيل إضافية أو موديل الهاتف (اختياري)
                </label>
                <textarea
                  rows={3}
                  placeholder="اكتب هنا أي تفاصيل تود مناقشتها مع المدرب يزن السلاق..."
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  className="w-full bg-[#fafafc] border border-[#d2d2d7] rounded-[12px] p-3 text-[13px] text-[#1d1d1f] focus:outline-none focus:border-[#0066cc] font-bold resize-none"
                />
              </div>

              {/* Preferred Channel */}
              <div>
                <label className="block text-[11px] font-bold text-[#555555] mb-1">
                  قناة التواصل المفضلة للتفعيل والرد:
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setContactChannel('whatsapp')}
                    className={`p-3 rounded-xl border text-center font-bold text-[12px] flex items-center justify-center gap-2 transition-all ${
                      contactChannel === 'whatsapp'
                        ? 'border-[#25D366] bg-[#25D366]/10 text-[#128C7E]'
                        : 'border-[#d2d2d7] bg-[#fafafc] text-[#555555]'
                    }`}
                  >
                    <MessageCircle className="w-4 h-4 text-[#25D366]" />
                    <span>محادثة واتساب</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setContactChannel('instagram')}
                    className={`p-3 rounded-xl border text-center font-bold text-[12px] flex items-center justify-center gap-2 transition-all ${
                      contactChannel === 'instagram'
                        ? 'border-[#E1306C] bg-[#E1306C]/10 text-[#C13584]'
                        : 'border-[#d2d2d7] bg-[#fafafc] text-[#555555]'
                    }`}
                  >
                    <Instagram className="w-4 h-4 text-[#E1306C]" />
                    <span>دايركت إنستغرام</span>
                  </button>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-[#0066cc] hover:bg-[#0055b3] text-white text-[14px] font-bold py-3.5 rounded-full transition-all apple-btn-active shadow-md flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>تأكيد طلب الاستشارة المجانية</span>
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
                  تم تسجيل طلب استشارتك بنجاح!
                </h4>
                <p className="text-[13px] text-[#555555] font-bold mt-2 leading-relaxed max-w-md mx-auto">
                  شكراً لك يا {fullName}. تم حفظ طلبك من ({country} - {city} - {villageOrArea}) في قاعدة بيانات الأكاديمية.
                </p>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={handleOpenWhatsApp}
                  className="w-full sm:w-auto bg-[#25D366] hover:bg-[#20bd5a] text-white text-[14px] font-bold px-6 py-3 rounded-full transition-all shadow-md flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>فتح واتساب المدرب يزن الآن</span>
                </button>

                <button
                  onClick={handleOpenInstagram}
                  className="w-full sm:w-auto bg-[#E1306C] hover:bg-[#c9265f] text-white text-[14px] font-bold px-6 py-3 rounded-full transition-all shadow-md flex items-center justify-center gap-2"
                >
                  <Instagram className="w-5 h-5" />
                  <span>فتح إنستغرام</span>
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
