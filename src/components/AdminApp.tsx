import React, { useState } from 'react';
import { AdminAuthModal } from './AdminAuthModal';
import { AdminDashboardModal } from './AdminDashboardModal';
import { PlatformLogo } from './PlatformLogo';
import { ShieldCheck, ArrowRight } from 'lucide-react';

/**
 * AdminApp — صفحة الإدارة المستقلة تماماً عن موقع المستخدم.
 * تُفتح عبر ?admin=1 وتطلب كلمة المرور، ثم تعرض لوحة التحكم الكاملة.
 * لا تحتوي أي محتوى عام للمستخدمين.
 */
export const AdminApp: React.FC = () => {
  const [authenticated, setAuthenticated] = useState(false);
  const [authOpen, setAuthOpen] = useState(true);

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#0d1117] text-white flex flex-col items-center justify-center p-4 font-['IBM_Plex_Sans_Arabic'] relative overflow-hidden"
    >
      {/* Ambient glows */}
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-[#0066cc]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      {!authenticated && (
        <div className="relative z-10 text-center max-w-md w-full">
          <div className="flex flex-col items-center gap-3 mb-8">
            <PlatformLogo size={64} />
            <h1 className="text-xl sm:text-2xl font-black">منصة تعليمنا — لوحة الإدارة</h1>
            <p className="text-xs text-gray-400 font-bold flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              منطقة محمية — للمشرف فقط
            </p>
          </div>

          {/* Login prompt card */}
          <button
            onClick={() => setAuthOpen(true)}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-l from-[#275EFE] to-[#0066cc] hover:brightness-110 text-white font-black text-sm shadow-lg shadow-blue-900/40 transition-all active:scale-95"
          >
            تسجيل دخول المشرف
          </button>

          <a
            href={typeof window !== 'undefined' ? window.location.pathname : '/'}
            className="mt-6 inline-flex items-center gap-1.5 text-[11px] text-gray-500 hover:text-gray-300 font-bold transition-colors"
          >
            <ArrowRight className="w-3.5 h-3.5" />
            العودة إلى الموقع العام
          </a>
        </div>
      )}

      {/* Auth modal */}
      <AdminAuthModal
        isOpen={authOpen && !authenticated}
        onClose={() => {
          // On this isolated page, closing without auth returns to the public site
          if (!authenticated) {
            window.location.href = window.location.pathname;
          }
          setAuthOpen(false);
        }}
        onSuccess={() => {
          setAuthenticated(true);
          setAuthOpen(false);
        }}
      />

      {/* Full admin dashboard once authenticated */}
      {authenticated && (
        <AdminDashboardModal
          isOpen={true}
          onClose={() => {
            if (window.confirm('تسجيل الخروج من لوحة الإدارة؟')) {
              window.location.href = window.location.pathname;
            }
          }}
          onDataChanged={() => {}}
          onOpenSupportPortal={() => {}}
        />
      )}
    </div>
  );
};
