import React, { useRef, useState } from 'react';
import {
  X,
  Smartphone,
  Apple,
  Flame,
  Wrench,
  Award,
  MessageCircle,
  Instagram,
  HelpCircle,
  UserCheck,
  Sparkles,
  Layers,
  BookOpen,
  Send,
  PhoneCall,
  ShieldCheck,
  CheckCircle2,
  GraduationCap,
  Download,
  Headphones,
  FileText,
} from 'lucide-react';
import { CourseTier, CurrencyCode, CONTACT_INFO } from '../types';
import { CurrencyDropdown } from './CurrencyDropdown';
import { formatPrice, formatSavings } from './CurrencyConverter';

interface MobileDrawerNavProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTrack: (trackId: CourseTier) => void;
  onOpenCheckout: (trackId?: CourseTier) => void;
  onOpenConsultation: () => void;
  onOpenCustomOrder: () => void;
  onOpenCertificateViewer: () => void;
  onOpenDownloads?: () => void;
  onOpenStudentPortal?: () => void;
  onOpenSupportPortal?: () => void;
  onTriggerAdminAccess?: () => void;
  currentCurrency: CurrencyCode;
  onSelectCurrency: (code: CurrencyCode) => void;
}

export const MobileDrawerNav: React.FC<MobileDrawerNavProps> = ({
  isOpen,
  onClose,
  onSelectTrack,
  onOpenCheckout,
  onOpenConsultation,
  onOpenCertificateViewer,
  onOpenDownloads,
  onOpenStudentPortal,
  onOpenSupportPortal,
  onTriggerAdminAccess,
  currentCurrency,
  onSelectCurrency,
}) => {
  const clickCountRef = useRef(0);
  const lastClickTimeRef = useRef(0);
  const [closing, setClosing] = useState(false);

  // Animate slide-out before unmounting
  const requestClose = () => {
    if (closing) return;
    setClosing(true);
    setTimeout(() => {
      onClose();
      setClosing(false);
    }, 230);
  };

  if (!isOpen) return null;

  const fundPrice = formatPrice(600, currentCurrency);
  const compPrice = formatPrice(3000, currentCurrency);
  const icloudPrice = formatPrice(750, currentCurrency);
  const mdmPrice = formatPrice(1300, currentCurrency);
  const serverPrice = formatPrice(280, currentCurrency);
  const fundSavings = formatSavings(850, 600, currentCurrency);
  const compSavings = formatSavings(5300, 3000, currentCurrency);
  const icloudSavings = formatSavings(3000, 750, currentCurrency);

  const handleLogoClick = () => {
    const now = Date.now();
    if (now - lastClickTimeRef.current > 1800) {
      clickCountRef.current = 1;
    } else {
      clickCountRef.current += 1;
    }
    lastClickTimeRef.current = now;

    if (clickCountRef.current >= 6) {
      clickCountRef.current = 0;
      requestClose();
      // Open the standalone admin page in a separate tab
      window.open(`${window.location.pathname}?admin=1`, '_blank', 'noopener');
      return;
    }

    scrollTo('hero');
  };

  const scrollTo = (elementId: string) => {
    requestClose();
    setTimeout(() => {
      const el = document.getElementById(elementId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 150);
  };

  return (
    <div className="fixed inset-0 z-50 flex select-none">
      {/* Backdrop overlay */}
      <div
        className={`fixed inset-0 bg-black/80 backdrop-blur-md ${closing ? 'drawer-backdrop closing' : 'drawer-backdrop'}`}
        onClick={requestClose}
      />

      {/* Slide-out Sidebar from right */}
      <div className={`relative mr-auto w-full max-w-[340px] sm:max-w-[380px] bg-[#141416] text-[#f5f5f7] h-full shadow-2xl z-10 flex flex-col border-l border-[#2c2c2e] ${closing ? 'drawer-panel closing' : 'drawer-panel'}`}>
        
        {/* Drawer Header */}
        <div className="p-4 border-b border-[#2c2c2e] flex items-center justify-between bg-[#1a1a1d]">
          <div 
            onClick={handleLogoClick}
            className="flex items-center gap-2.5 cursor-pointer"
            title="منصة تعليمنا"
          >
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-[#0066cc] to-[#2997ff] flex items-center justify-center text-white font-bold text-[15px] shadow-md">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[15px] font-black text-white line-clamp-1">
                منصة تعليمنا
              </div>
              <div className="text-[10.5px] text-[#2997ff] font-bold">
                أكاديمية صيانة سوفت وير الموبايل
              </div>
            </div>
          </div>

          {/* Animated burger close button (X shape when open) */}
          <button
            onClick={requestClose}
            className="shrink-0 p-1.5"
            aria-label="إغلاق القائمة الجانبية"
          >
            <span className="burger is-open block">
              <span className="burger-line"></span>
              <span className="burger-line"></span>
              <span className="burger-line"></span>
            </span>
          </button>
        </div>

        {/* Currency Switcher Bar */}
        <div className="px-4 py-2.5 bg-[#19191c] border-b border-[#2c2c2e] flex items-center justify-between">
          <span className="text-[11px] text-[#86868b] font-bold">العملة الحالية للمنصة:</span>
          <CurrencyDropdown
            currentCurrency={currentCurrency}
            onSelectCurrency={onSelectCurrency}
            theme="dark"
          />
        </div>

        {/* Scrollable Nav Links */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar">
          
          {/* Quick Courses Selector Cards on Mobile */}
          <div className="space-y-2">
            <div className="text-[11px] font-bold text-[#86868b] px-1 uppercase tracking-wider">
              الدورات المتاحة للتسجيل:
            </div>

            {/* Course 1: Fundamentals */}
            <div
              onClick={() => {
                onSelectTrack('fundamentals');
                scrollTo('course-details');
              }}
              className="p-3 rounded-2xl bg-[#1e1e22] hover:bg-[#25252a] border border-[#2c2c2e] hover:border-[#0066cc]/50 cursor-pointer transition-all flex items-center justify-between"
            >
              <div className="space-y-0.5">
                <div className="text-[12.5px] font-bold text-white flex items-center gap-1.5">
                  <span>1. دورة الأساسيات</span>
                  <span className="text-[10px] text-[#30d158] font-bold bg-[#30d158]/15 px-1.5 py-0.2 rounded">
                    {fundSavings}
                  </span>
                </div>
                <div className="text-[10.5px] text-[#86868b] font-bold">
                  12 ساعة • 6 محاضرات • تأسيس شامل
                </div>
              </div>
              <div className="text-left shrink-0">
                <span className="text-[13px] font-extrabold text-[#2997ff] block">
                  {fundPrice.formatted}
                </span>
              </div>
            </div>

            {/* Course 2: Comprehensive */}
            <div
              onClick={() => {
                onSelectTrack('comprehensive');
                scrollTo('course-details');
              }}
              className="p-3 rounded-2xl bg-[#1e1e22] hover:bg-[#25252a] border border-[#2c2c2e] hover:border-[#30d158]/50 cursor-pointer transition-all flex items-center justify-between"
            >
              <div className="space-y-0.5">
                <div className="text-[12.5px] font-bold text-white flex items-center gap-1.5">
                  <span>2. الدورة الشاملة</span>
                  <span className="text-[10px] text-[#ff9f0a] font-black bg-[#ff9f0a]/15 px-1.5 py-0.2 rounded">
                    الأشمل ⭐
                  </span>
                </div>
                <div className="text-[10.5px] text-[#86868b] font-bold">
                  45 ساعة • 18 محاضرة • 14+ براند
                </div>
              </div>
              <div className="text-left shrink-0">
                <span className="text-[13px] font-extrabold text-[#30d158] block">
                  {compPrice.formatted}
                </span>
                <span className="text-[9.5px] text-[#ff9f0a] font-bold block">
                  {compSavings}
                </span>
              </div>
            </div>

            {/* Course 3: iCloud & Passcode Unlock */}
            <div
              onClick={() => {
                onSelectTrack('icloud-unlock');
                scrollTo('course-details');
              }}
              className="p-3 rounded-2xl bg-[#1e1e22] hover:bg-[#25252a] border border-[#2c2c2e] hover:border-[#ff375f]/50 cursor-pointer transition-all flex items-center justify-between"
            >
              <div className="space-y-0.5">
                <div className="text-[12.5px] font-bold text-white flex items-center gap-1.5">
                  <span>3. الآيكلاود وقفل الشاشة</span>
                  <span className="text-[10px] text-[#ff375f] font-black bg-[#ff375f]/15 px-1.5 py-0.2 rounded flex items-center gap-0.5">
                    Apple 🍏
                  </span>
                </div>
                <div className="text-[10.5px] text-[#86868b] font-bold">
                  18 ساعة • 6 أيام (3س/يوم) • iPhone & iPad
                </div>
              </div>
              <div className="text-left shrink-0">
                <span className="text-[13px] font-extrabold text-[#ff375f] block">
                  {icloudPrice.formatted}
                </span>
                <span className="text-[9.5px] text-[#fda4af] font-bold block">
                  {icloudSavings}
                </span>
              </div>
            </div>

            {/* Course 4: MDM Unlock */}
            <div
              onClick={() => {
                onSelectTrack('mdm-unlock');
                scrollTo('course-details');
              }}
              className="p-3 rounded-2xl bg-[#1e1e22] hover:bg-[#25252a] border border-[#2c2c2e] hover:border-[#a855f7]/50 cursor-pointer transition-all flex items-center justify-between"
            >
              <div className="space-y-0.5">
                <div className="text-[12.5px] font-bold text-white flex items-center gap-1.5">
                  <span>4. حذف قفل MDM</span>
                  <span className="text-[10px] text-[#c084fc] font-black bg-[#a855f7]/15 px-1.5 py-0.2 rounded">
                    3 مسارات 🛡️
                  </span>
                </div>
                <div className="text-[10.5px] text-[#86868b] font-bold">
                  15 ساعة • 5 أيام • Apple & Android
                </div>
              </div>
              <div className="text-left shrink-0">
                <span className="text-[13px] font-extrabold text-[#c084fc] block">
                  {mdmPrice.formatted}
                </span>
              </div>
            </div>

            {/* Course 5: Server Unlock */}
            <div
              onClick={() => {
                onSelectTrack('server-unlock');
                scrollTo('course-details');
              }}
              className="p-3 rounded-2xl bg-[#1e1e22] hover:bg-[#25252a] border border-[#2c2c2e] hover:border-[#38bdf8]/50 cursor-pointer transition-all flex items-center justify-between"
            >
              <div className="space-y-0.5">
                <div className="text-[12.5px] font-bold text-white flex items-center gap-1.5">
                  <span>5. سيرفرات فك الأقفال</span>
                  <span className="text-[10px] text-[#38bdf8] font-black bg-[#0284c7]/15 px-1.5 py-0.2 rounded">
                    عملي ⚡
                  </span>
                </div>
                <div className="text-[10.5px] text-[#86868b] font-bold">
                  3 ساعات • يومان (90د) • أسعار الجملة
                </div>
              </div>
              <div className="text-left shrink-0">
                <span className="text-[13px] font-extrabold text-[#38bdf8] block">
                  {serverPrice.formatted}
                </span>
              </div>
            </div>
          </div>

          {/* Student Portal Card */}
          {onOpenStudentPortal && (
            <button
              onClick={() => {
                requestClose();
                onOpenStudentPortal();
              }}
              className="w-full bg-gradient-to-r from-[#003918]/60 to-[#002447]/60 border border-[#30d158]/40 p-3 rounded-2xl flex items-center justify-between text-right transition-all hover:border-[#30d158] apple-btn-active"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#30d158]/20 text-[#30d158] flex items-center justify-center font-bold">
                  <UserCheck className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[12.5px] font-bold text-white flex items-center gap-1.5">
                    <span>بوابة الطالب والامتحانات</span>
                    <span className="w-2 h-2 rounded-full bg-[#30d158] animate-ping" />
                  </div>
                  <div className="text-[10.5px] text-[#30d158] font-bold">
                    سجل الحضور، الفواتير، والشهادة
                  </div>
                </div>
              </div>
            </button>
          )}

          {/* Quick Sections Nav */}
          <div className="space-y-1">
            <div className="text-[11px] font-bold text-[#86868b] px-1 uppercase tracking-wider mb-1.5">
              تصفح أقسام المنصة:
            </div>

            {/* Downloads Center Button */}
            {onOpenDownloads && (
              <button
                onClick={() => {
                  requestClose();
                  onOpenDownloads();
                }}
                className="w-full text-right p-2.5 rounded-xl hover:bg-[#242426] text-[#2997ff] bg-[#0066cc]/10 font-bold text-[12.5px] flex items-center justify-between transition-colors border border-[#0066cc]/20"
              >
                <div className="flex items-center gap-2.5">
                  <Download className="w-4 h-4 text-[#2997ff]" />
                  <span>مركز التحميلات والأدوات والتعريفات</span>
                </div>
                <span className="text-[9.5px] bg-[#2997ff]/20 text-[#2997ff] px-1.5 py-0.2 rounded font-black">
                  مباشر
                </span>
              </button>
            )}

            {/* My Apps Section Button */}
            <button
              onClick={() => scrollTo('my-apps-section')}
              className="w-full text-right p-2.5 rounded-xl hover:bg-[#242426] text-[#38bdf8] bg-[#0284c7]/10 font-bold text-[12.5px] flex items-center justify-between transition-colors border border-[#0284c7]/30"
            >
              <div className="flex items-center gap-2.5">
                <Smartphone className="w-4 h-4 text-[#38bdf8]" />
                <span>قسم تطبيقاتي (yaz info system AN)</span>
              </div>
              <span className="text-[9.5px] bg-[#38bdf8]/20 text-[#38bdf8] px-1.5 py-0.2 rounded font-black">
                APK ⚡
              </span>
            </button>

            <button
              onClick={() => scrollTo('what-you-learn')}
              className="w-full text-right p-2.5 rounded-xl hover:bg-[#242426] text-[#e0e0e0] font-bold text-[12.5px] flex items-center gap-2.5 transition-colors"
            >
              <CheckCircle2 className="w-4 h-4 text-[#30d158]" />
              <span>ماذا سيتعلم الطالب (11 مهارة)</span>
            </button>

            <button
              onClick={() => scrollTo('diagnostic-lab')}
              className="w-full text-right p-2.5 rounded-xl hover:bg-[#242426] text-[#e0e0e0] font-bold text-[12.5px] flex items-center gap-2.5 transition-colors"
            >
              <Wrench className="w-4 h-4 text-[#ff9f0a]" />
              <span>مختبر الأعطال العملية التفاعلي</span>
            </button>

            <button
              onClick={() => scrollTo('tools-section')}
              className="w-full text-right p-2.5 rounded-xl hover:bg-[#242426] text-[#e0e0e0] font-bold text-[12.5px] flex items-center gap-2.5 transition-colors"
            >
              <Layers className="w-4 h-4 text-[#bf5af2]" />
              <span>الأدوات والبرامج والبوكسات المعتمدة</span>
            </button>

            <button
              onClick={() => scrollTo('tech-support-section')}
              className="w-full text-right p-2.5 rounded-xl hover:bg-[#242426] text-[#e0e0e0] font-bold text-[12.5px] flex items-center gap-2.5 transition-colors"
            >
              <Headphones className="w-4 h-4 text-[#2997ff]" />
              <span>قسم الدعم الفني وتذاكر المساعدة</span>
            </button>

            <button
              onClick={() => scrollTo('posts-section')}
              className="w-full text-right p-2.5 rounded-xl hover:bg-[#242426] text-[#e0e0e0] font-bold text-[12.5px] flex items-center gap-2.5 transition-colors"
            >
              <BookOpen className="w-4 h-4 text-[#30d158]" />
              <span>المجلة التعليمية ومقالات الصيانة</span>
            </button>

            <button
              onClick={() => scrollTo('certificates-hub')}
              className="w-full text-right p-2.5 rounded-xl hover:bg-[#242426] text-[#2997ff] font-bold text-[12.5px] flex items-center gap-2.5 transition-colors"
            >
              <Award className="w-4 h-4 text-[#2997ff]" />
              <span>فحص وتوثيق الشهادات (YSM-XXX)</span>
            </button>

            <button
              onClick={() => scrollTo('instructor-profile')}
              className="w-full text-right p-2.5 rounded-xl hover:bg-[#242426] text-[#e0e0e0] font-bold text-[12.5px] flex items-center gap-2.5 transition-colors"
            >
              <ShieldCheck className="w-4 h-4 text-[#30d158]" />
              <span>عن المدرب يزن السلاق</span>
            </button>

            <button
              onClick={() => scrollTo('faq')}
              className="w-full text-right p-2.5 rounded-xl hover:bg-[#242426] text-[#e0e0e0] font-bold text-[12.5px] flex items-center gap-2.5 transition-colors"
            >
              <HelpCircle className="w-4 h-4 text-[#86868b]" />
              <span>الأسئلة الشائعة وتجهيز الورشة</span>
            </button>
          </div>

          {/* Social Links */}
          <div className="pt-2 border-t border-[#2c2c2e] space-y-2">
            <a
              href={CONTACT_INFO.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full bg-[#25D366]/20 hover:bg-[#25D366]/30 border border-[#25D366]/40 text-[#25D366] p-2.5 rounded-xl flex items-center gap-2.5 font-bold text-[12.5px] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>تواصل واتساب مع المدرب يزن السلاق</span>
            </a>

            <a
              href={CONTACT_INFO.telegramUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full bg-[#2AABEE]/20 hover:bg-[#2AABEE]/30 border border-[#2AABEE]/40 text-[#2AABEE] p-2.5 rounded-xl flex items-center gap-2.5 font-bold text-[12.5px] transition-colors"
            >
              <Send className="w-4 h-4" />
              <span>قناة وتواصل تيليجرام ({CONTACT_INFO.telegram})</span>
            </a>

            <a
              href={CONTACT_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full bg-[#E1306C]/20 hover:bg-[#E1306C]/30 border border-[#E1306C]/40 text-[#ff7597] p-2.5 rounded-xl flex items-center gap-2.5 font-bold text-[12.5px] transition-colors"
            >
              <Instagram className="w-4 h-4" />
              <span>حساب الإنستغرام (@{CONTACT_INFO.instagram})</span>
            </a>
          </div>

        </div>

        {/* Drawer Bottom CTA with Dynamic Price */}
        <div className="p-4 bg-[#1a1a1d] border-t border-[#2c2c2e]">
          <button
            onClick={() => {
              requestClose();
              onOpenCheckout('fundamentals');
            }}
            className="w-full bg-[#0066cc] hover:bg-[#0071e3] text-white text-[13.5px] font-bold py-3 px-4 rounded-full transition-all apple-btn-active shadow-lg flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-[#ff9f0a]" />
            <span>سجل في الدورة الآن ({fundPrice.formatted})</span>
          </button>
        </div>

      </div>
    </div>
  );
};
