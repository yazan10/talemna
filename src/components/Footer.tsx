import React from 'react';
import { Smartphone, Apple, MessageCircle, Instagram, Award, ShieldCheck, PhoneCall, GraduationCap, Flame, Download, Send } from 'lucide-react';
import { CourseTier, CurrencyCode, CONTACT_INFO } from '../types';
import { CurrencyDropdown } from './CurrencyDropdown';
import { formatPrice } from './CurrencyConverter';

interface FooterProps {
  onSelectTrack: (trackId: CourseTier) => void;
  onOpenCheckout: (trackId: CourseTier) => void;
  onOpenConsultation: () => void;
  onOpenCustomOrder: () => void;
  onOpenCertificateViewer: () => void;
  onOpenDownloads?: () => void;
  onOpenStudentPortal?: () => void;
  currentCurrency: CurrencyCode;
  onSelectCurrency: (c: CurrencyCode) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectTrack,
  onOpenCheckout,
  onOpenConsultation,
  onOpenDownloads,
  onOpenStudentPortal,
  currentCurrency,
  onSelectCurrency,
}) => {
  const priceInfo = formatPrice(600, currentCurrency);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-[#f5f5f7] text-[#333333] pt-14 pb-20 md:pb-24 border-t border-[#e0e0e0] select-none text-[13px]">
      <div className="max-w-[1140px] mx-auto px-4 md:px-8">
        
        {/* Top Footnote & Instructor Authority */}
        <div className="pb-6 mb-8 border-b border-[#e0e0e0] text-[12px] text-[#7a7a7a] space-y-2 leading-relaxed font-bold">
          <div className="flex items-center gap-2 text-[#0066cc] mb-1">
            <GraduationCap className="w-4 h-4" />
            <span className="font-bold">
              منصة تعليمنا — جميع البرامج التدريبية بإشراف وإدارة وتدريب الأستاذ والمدرب: {CONTACT_INFO.instructorName}
            </span>
          </div>
          <p>
            * جميع الدروس والتطبيقات البرمجية مخصصة لأغراض التدريب المهني القانوني وإصلاح هواتف العملاء المشروعة بعد إثبات الملكية.
          </p>
          <p>
            * أسماء العلامات التجارية (Samsung, Xiaomi, Apple, Qualcomm, MediaTek) وأسماء الأدوات (3uTools, CPU-Z) هي علامات مسجلة لأصحابها وتُذكر لغرض الشرح التعليمي فقط.
          </p>
        </div>

        {/* 4 Navigation Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          
          {/* Column 1: Course */}
          <div>
            <h4 className="font-bold text-[14px] text-[#1d1d1f] mb-3">الدورة التدريبية</h4>
            <ul className="space-y-2.5 text-[#555555] font-bold">
              <li>
                <button
                  onClick={() => {
                    onSelectTrack('comprehensive');
                    scrollTo('course-details');
                  }}
                  className="hover:text-[#0066cc] text-right flex items-center gap-1.5"
                >
                  <span>الدورة الشاملة لسوفت وير الموبايل</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onSelectTrack('icloud-unlock');
                    scrollTo('course-details');
                  }}
                  className="hover:text-[#ff375f] text-right flex items-center gap-1.5 text-[#ff375f] font-bold"
                >
                  <Apple className="w-3.5 h-3.5 text-[#ff375f]" />
                  <span>دورة الآيكلاود وقفل الشاشة 🍏</span>
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('what-you-learn')} className="hover:text-[#0066cc] text-right flex items-center gap-1.5">
                  <span>ماذا سيتعلم الطالب (11 مهارة)</span>
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('diagnostic-lab')} className="hover:text-[#0066cc] text-right flex items-center gap-1.5">
                  <span>مختبر الأعطال العملية</span>
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('my-apps-section')} className="hover:text-[#0066cc] text-right flex items-center gap-1.5 text-[#0066cc] font-bold">
                  <Smartphone className="w-3.5 h-3.5 text-[#0066cc]" />
                  <span>قسم تطبيقاتي (yaz info system AN)</span>
                </button>
              </li>
              {onOpenDownloads && (
                <li>
                  <button onClick={onOpenDownloads} className="hover:text-[#0066cc] text-right flex items-center gap-1.5 text-[#555555]">
                    <Download className="w-3.5 h-3.5" />
                    <span>مركز التحميلات والتعريفات</span>
                  </button>
                </li>
              )}
            </ul>
          </div>

          {/* Column 2: Supported Systems */}
          <div>
            <h4 className="font-bold text-[14px] text-[#1d1d1f] mb-3">الأنظمة المشمولة</h4>
            <ul className="space-y-2.5 text-[#555555] font-bold">
              <li>
                <button onClick={() => scrollTo('course-details')} className="hover:text-[#0066cc] text-right flex items-center gap-1.5">
                  <Smartphone className="w-3.5 h-3.5 text-[#3DDC84]" />
                  <span>نظام أندرويد (Android)</span>
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('course-details')} className="hover:text-[#0066cc] text-right flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5 text-[#ff6900]" />
                  <span>نظام شاومي (HyperOS)</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onSelectTrack('icloud-unlock');
                    scrollTo('course-details');
                  }}
                  className="hover:text-[#ff375f] text-right flex items-center gap-1.5 text-[#1d1d1f]"
                >
                  <Apple className="w-3.5 h-3.5 text-[#ff375f]" />
                  <span>نظام آبل (iOS & iPadOS)</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Certificates & Student Portal */}
          <div>
            <h4 className="font-bold text-[14px] text-[#1d1d1f] mb-3">الشهادات والخدمات</h4>
            <ul className="space-y-2.5 text-[#555555] font-bold">
              {onOpenStudentPortal && (
                <li>
                  <button
                    onClick={onOpenStudentPortal}
                    className="hover:text-[#0066cc] text-right flex items-center gap-1 text-[#30d158] font-bold"
                  >
                    <span>👤 بوابة الطالب وسجل الحضور</span>
                  </button>
                </li>
              )}
              <li>
                <button onClick={() => scrollTo('certificates-hub')} className="hover:text-[#0066cc] text-right flex items-center gap-1 text-[#0066cc]">
                  <Award className="w-3.5 h-3.5" />
                  <span>التحقق من الشهادات (YSM-XXX)</span>
                </button>
              </li>
              <li>
                <button onClick={onOpenConsultation} className="hover:text-[#0066cc] text-right flex items-center gap-1">
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>حجز استشارة فنية قبل التسجيل</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Social */}
          <div>
            <h4 className="font-bold text-[14px] text-[#1d1d1f] mb-3">التواصل المباشر</h4>
            <ul className="space-y-2.5 text-[#555555] font-bold">
              <li>
                <a
                  href={CONTACT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#25D366] text-right flex items-center gap-1.5"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>واتساب: {CONTACT_INFO.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.telegramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#2AABEE] text-right flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5 text-[#2AABEE]" />
                  <span>تيليجرام: {CONTACT_INFO.telegram}</span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#E1306C] text-right flex items-center gap-1.5"
                >
                  <Instagram className="w-3.5 h-3.5 text-[#E1306C]" />
                  <span>إنستغرام: @{CONTACT_INFO.instagram}</span>
                </a>
              </li>
              <li className="pt-2">
                <CurrencyDropdown
                  currentCurrency={currentCurrency}
                  onSelectCurrency={onSelectCurrency}
                  theme="light"
                />
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 border-t border-[#e0e0e0] flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-[#7a7a7a] font-bold">
          <div>
            © 2026 منصة تعليمنا (Taalimna). جميع الحقوق محفوظة لـ يزن السلاق.
          </div>

          <div className="flex items-center gap-4 text-[#555555]">
            <span>12 ساعة تدريبية</span>
            <span>•</span>
            <span>6 محاضرات</span>
            <span>•</span>
            <span>3 أسابيع</span>
            <span>•</span>
            <span className="text-[#0066cc] font-black">{priceInfo.formatted} فقط</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
