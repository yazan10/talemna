import React, { useRef } from 'react';
import { MessageCircle, Menu, UserCheck, Sparkles } from 'lucide-react';
import { CourseTier, CurrencyCode, CONTACT_INFO } from '../types';
import { CurrencyDropdown } from './CurrencyDropdown';
import { PlatformLogo } from './PlatformLogo';
import { TopNavMenuDropdown } from './TopNavMenuDropdown';
import { formatPrice } from './CurrencyConverter';

interface GlobalNavProps {
  onSelectTrack: (trackId: CourseTier) => void;
  onOpenCheckout: (trackId: CourseTier) => void;
  onOpenConsultation: () => void;
  onOpenCustomOrder: () => void;
  onOpenDownloads: () => void;
  onOpenStudentPortal?: () => void;
  onOpenSupportPortal?: () => void;
  onToggleMobileMenu: () => void;
  onTriggerAdminAccess: () => void;
  currentCurrency: CurrencyCode;
  onSelectCurrency: (c: CurrencyCode) => void;
}

export const GlobalNav: React.FC<GlobalNavProps> = ({
  onSelectTrack,
  onOpenCheckout,
  onOpenDownloads,
  onOpenStudentPortal,
  onOpenSupportPortal,
  onToggleMobileMenu,
  onTriggerAdminAccess,
  currentCurrency,
  onSelectCurrency,
}) => {
  const clickCountRef = useRef(0);
  const lastClickTimeRef = useRef(0);

  const enrollPrice = formatPrice(600, currentCurrency);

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
      // Open the standalone admin page in a separate tab
      window.open(`${window.location.pathname}?admin=1`, '_blank', 'noopener');
      return;
    }

    // Scroll smoothly to top of the page (no downward jump)
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#000000]/95 backdrop-blur-xl text-[#f5f5f7] border-b border-[#2c2c2e] select-none">
      <div className="max-w-[1280px] mx-auto px-3 sm:px-6 md:px-8 h-[56px] flex items-center justify-between gap-2 sm:gap-4">
        
        {/* Left: Brand & All-in-One Dropdown Menu */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {/* Mobile Menu Button — animated burger (opens drawer) */}
          <button
            type="button"
            onClick={onToggleMobileMenu}
            className="md:hidden shrink-0"
            aria-label="فتح القائمة الجانبية"
          >
            <span className="burger block">
              <span className="burger-line"></span>
              <span className="burger-line"></span>
              <span className="burger-line"></span>
            </span>
          </button>

          {/* Dedicated Brand Container with Platform Logo */}
          <div
            onClick={handleLogoClick}
            className="flex items-center gap-2 px-2 sm:px-3 py-1 sm:py-1.5 rounded-xl sm:rounded-2xl bg-[#1c1c1e]/90 hover:bg-[#242426] border border-[#2c2c2e] hover:border-[#0066cc]/50 shadow-inner cursor-pointer group select-none transition-all apple-btn-active shrink-0"
            title="منصة تعليمنا - تدريب وصيانة سوفت وير الموبايل"
          >
            <PlatformLogo size={28} />
            <div className="flex flex-col">
              <div className="flex items-center gap-1 sm:gap-1.5">
                <span className="font-extrabold text-[14px] sm:text-[16px] text-white tracking-tight leading-tight">
                  تعليمنا
                </span>
                <span className="text-[9px] sm:text-[10px] bg-[#0066cc]/30 text-[#2997ff] border border-[#0066cc]/40 px-1 sm:px-1.5 py-0.2 rounded-md font-bold hidden xs:inline-block">
                  Taalimna
                </span>
              </div>
              <span className="text-[10px] text-[#86868b] font-bold hidden sm:inline leading-none mt-0.5">
                صيانة وبرمجة سوفت وير الموبايل
              </span>
            </div>
          </div>

          {/* All Platform Sections & Hubs Dropdown Menu */}
          <div className="inline-block">
            <TopNavMenuDropdown
              onNavigate={scrollTo}
              onOpenDownloads={onOpenDownloads}
              onOpenStudentPortal={onOpenStudentPortal}
              onOpenSupportPortal={onOpenSupportPortal}
              onSelectTrack={onSelectTrack}
            />
          </div>
        </div>

        {/* Right Actions: [العملة] + [بوابة الطالب] + [واتساب] + [سجل الآن] */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          
          {/* 1. العملة (Currency Dropdown) */}
          <CurrencyDropdown
            currentCurrency={currentCurrency}
            onSelectCurrency={onSelectCurrency}
            theme="dark"
          />

          {/* 2. بوابة الطالب (Student Portal) */}
          {onOpenStudentPortal && (
            <button
              onClick={onOpenStudentPortal}
              className="flex items-center gap-1.5 bg-[#1c1c1e] hover:bg-[#2c2c2e] text-[#30d158] border border-[#30d158]/40 px-2.5 sm:px-3 py-1.5 rounded-full text-[11.5px] sm:text-[12px] font-bold transition-all apple-btn-active shrink-0"
              title="بوابة الطالب وسجل الحضور والشهادات"
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span className="hidden xs:inline">بوابة الطالب</span>
            </button>
          )}

          {/* 3. واتساب (Direct WhatsApp Pill) */}
          <a
            href={CONTACT_INFO.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 bg-[#25D366]/20 hover:bg-[#25D366]/30 text-[#25D366] border border-[#25D366]/40 px-2.5 py-1.5 rounded-full text-[11.5px] sm:text-[12px] font-bold transition-all apple-btn-active shrink-0"
            title="تواصل مباشر عبر الواتساب"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span className="hidden xs:inline">واتساب</span>
          </a>

          {/* 4. سجل الآن (Primary Enroll Action Button) */}
          <button
            onClick={() => onOpenCheckout('fundamentals')}
            className="bg-[#0066cc] hover:bg-[#0071e3] text-white text-[11px] sm:text-[12px] font-bold px-2.5 sm:px-3.5 py-1.5 rounded-full transition-all apple-btn-active shrink-0 shadow-md flex items-center gap-1 sm:gap-1.5"
            title="التسجيل في الدورة"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#ff9f0a] shrink-0" />
            <span className="whitespace-nowrap">
              <span className="sm:hidden">سجل الآن</span>
              <span className="hidden sm:inline">سجل الآن ({enrollPrice.formatted})</span>
            </span>
          </button>
        </div>

      </div>
    </header>
  );
};
