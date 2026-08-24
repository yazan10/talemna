import React from 'react';
import { Home, Sparkles, UserCheck, MessageCircle, PhoneCall, Download } from 'lucide-react';
import { CONTACT_INFO } from '../types';

interface MobileAppBottomBarProps {
  onOpenCheckout?: () => void;
  onOpenStudentPortal: () => void;
  onOpenConsultation?: () => void;
  onOpenDownloads?: () => void;
  onOpenSupportPortal?: () => void;
  onOpenSyllabus?: () => void;
}

export const MobileAppBottomBar: React.FC<MobileAppBottomBarProps> = ({
  onOpenCheckout,
  onOpenStudentPortal,
  onOpenConsultation,
  onOpenDownloads,
}) => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#121214]/95 backdrop-blur-xl border-t border-[#2c2c2e] px-1 sm:px-2 py-1.5 shadow-2xl select-none">
      <div className="flex items-center justify-around max-w-md mx-auto">
        
        {/* Home */}
        <button
          onClick={() => scrollTo('hero')}
          className="flex flex-col items-center justify-center p-1 rounded-xl text-[#86868b] hover:text-white transition-colors apple-btn-active"
        >
          <Home className="w-4 h-4 sm:w-5 sm:h-5" />
          <span className="text-[9px] sm:text-[10px] font-bold mt-0.5">الرئيسية</span>
        </button>

        {/* Downloads Center */}
        {onOpenDownloads && (
          <button
            onClick={onOpenDownloads}
            className="flex flex-col items-center justify-center p-1 rounded-xl text-[#2997ff] hover:text-white transition-colors apple-btn-active relative"
          >
            <Download className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="text-[9px] sm:text-[10px] font-bold mt-0.5">التحميلات</span>
          </button>
        )}

        {/* Enroll Checkout CTA */}
        {onOpenCheckout && (
          <button
            onClick={onOpenCheckout}
            className="flex flex-col items-center justify-center p-1 rounded-xl text-[#ff9f0a] hover:text-white transition-colors apple-btn-active relative"
          >
            <span className="absolute -top-0.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#ff9f0a]" />
            <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="text-[9px] sm:text-[10px] font-bold mt-0.5">التسجيل</span>
          </button>
        )}

        {/* Student Portal & Attendance */}
        <button
          onClick={onOpenStudentPortal}
          className="flex flex-col items-center justify-center p-1 rounded-xl text-[#30d158] hover:text-white transition-colors apple-btn-active relative"
        >
          <span className="absolute -top-0.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#30d158] animate-ping" />
          <span className="absolute -top-0.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#30d158]" />
          <UserCheck className="w-4 h-4 sm:w-5 sm:h-5" />
          <span className="text-[9px] sm:text-[10px] font-bold mt-0.5">بوابة الطالب</span>
        </button>

        {/* Consultation CTA */}
        {onOpenConsultation && (
          <button
            onClick={onOpenConsultation}
            className="flex flex-col items-center justify-center p-1 rounded-xl text-[#a1a1a6] hover:text-white transition-colors apple-btn-active"
          >
            <PhoneCall className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="text-[9px] sm:text-[10px] font-bold mt-0.5">استشارة</span>
          </button>
        )}

        {/* Direct WhatsApp */}
        <a
          href={CONTACT_INFO.whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="flex flex-col items-center justify-center p-1 rounded-xl text-[#25D366] hover:text-white transition-colors apple-btn-active"
        >
          <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
          <span className="text-[9px] sm:text-[10px] font-bold mt-0.5">واتساب</span>
        </a>

      </div>
    </div>
  );
};
