import React, { useState } from 'react';
import { Wrench, ShieldAlert, PhoneCall, MessageCircle, Lock, KeyRound, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { SystemSettings, CONTACT_INFO } from '../types';

interface MaintenanceScreenProps {
  settings: SystemSettings;
  onAdminUnlock: (password: string) => boolean;
}

export const MaintenanceScreen: React.FC<MaintenanceScreenProps> = ({
  settings,
  onAdminUnlock,
}) => {
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [adminPass, setAdminPass] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleUnlockSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminPass.trim()) {
      setErrorMsg('يرجى إدخال كلمة مرور الإدارة');
      return;
    }
    const success = onAdminUnlock(adminPass.trim());
    if (!success) {
      setErrorMsg('كلمة المرور غير صحيحة، تم رفض الوصول');
    } else {
      setErrorMsg('');
    }
  };

  const whatsappUrl = `https://wa.me/${CONTACT_INFO.phone.replace(/\D/g, '')}?text=${encodeURIComponent('مرحباً أ. يزن السلاق، أود الاستفسار بخصوص منصة تدريب سوفت وير الموبايل.')}`;

  return (
    <div className="min-h-screen bg-[#0d1117] text-white flex flex-col items-center justify-center p-4 selection:bg-[#0066cc] selection:text-white relative overflow-hidden font-['IBM_Plex_Sans_Arabic'] font-bold" dir="rtl">
      {/* Background Decorative Rings */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#0066cc]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-[#28cd41]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-2xl w-full text-center relative z-10 bg-[#161b22] border border-[#30363d] rounded-3xl p-6 sm:p-10 shadow-2xl">
        {/* Top Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#f59e0b]/15 text-[#fbbf24] border border-[#f59e0b]/30 text-xs sm:text-sm font-semibold mb-6">
          <Wrench className="w-4 h-4 animate-spin" />
          <span>وضع الصيانة والتحديث الفني</span>
        </div>

        {/* Icon & Title */}
        <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-tr from-[#0066cc] to-[#00a2ff] flex items-center justify-center shadow-lg shadow-[#0066cc]/30">
          <ShieldAlert className="w-10 h-10 text-white" />
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-white mb-4 tracking-tight leading-tight">
          {settings.maintenanceTitle || 'المنصة في وضع الصيانة والتطوير الدوري'}
        </h1>

        <p className="text-sm sm:text-base text-gray-300 mb-6 leading-relaxed max-w-lg mx-auto">
          {settings.maintenanceMessage || 'نقوم حالياً بترقية أنظمة المنصة وتحديث السيرفرات لتقديم أفضل تجربة تدريبية. سنعود للعمل قريباً جداً.'}
        </p>

        {settings.maintenanceExpectedEndTime && (
          <div className="inline-block bg-[#21262d] border border-[#30363d] px-4 py-2 rounded-xl text-xs sm:text-sm text-gray-300 mb-8">
            ⏱️ <span className="text-gray-400">الوقت المتوقع لعودة العمل:</span>{' '}
            <strong className="text-white">{settings.maintenanceExpectedEndTime}</strong>
          </div>
        )}

        {/* Contact & Support Section */}
        <div className="border-t border-[#30363d] pt-6 mb-6">
          <p className="text-xs text-gray-400 mb-4">
            للتسجيل العاجل أو الاستفسار مع المحاضر يزن السلاق مباشرة:
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-sm transition-all shadow-md active:scale-95"
            >
              <MessageCircle className="w-5 h-5" />
              <span>مراسلة عبر واتساب</span>
            </a>
            <a
              href={`tel:${CONTACT_INFO.phone}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#21262d] hover:bg-[#30363d] text-white border border-[#30363d] font-bold text-sm transition-all active:scale-95"
            >
              <PhoneCall className="w-4 h-4 text-[#0066cc]" />
              <span>اتصال مباشر: {CONTACT_INFO.phone}</span>
            </a>
          </div>
        </div>

        {/* Admin Emergency Unlock Accordion */}
        <div className="border-t border-[#30363d] pt-4 flex flex-col items-center">
          {!showAdminLogin ? (
            <button
              onClick={() => setShowAdminLogin(true)}
              className="inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-300 transition-colors py-1 px-3 rounded-lg hover:bg-[#21262d]"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>دخول إدارة المنصة (Admin Bypass)</span>
            </button>
          ) : (
            <form onSubmit={handleUnlockSubmit} className="w-full max-w-sm bg-[#21262d] p-4 rounded-2xl border border-[#30363d]">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-gray-300 flex items-center gap-1">
                  <KeyRound className="w-3.5 h-3.5 text-[#0066cc]" />
                  دخول مسؤول النظام
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setShowAdminLogin(false);
                    setErrorMsg('');
                  }}
                  className="text-xs text-gray-400 hover:text-white"
                >
                  إلغاء
                </button>
              </div>
              <div className="space-y-2">
                <input
                  type="password"
                  value={adminPass}
                  onChange={(e) => setAdminPass(e.target.value)}
                  placeholder="أدخل كلمة مرور الأدمن..."
                  className="w-full bg-[#0d1117] border border-[#30363d] rounded-xl px-3 py-2 text-sm text-white focus:border-[#0066cc] focus:outline-none placeholder:text-gray-600"
                  autoFocus
                />
                {errorMsg && (
                  <p className="text-xs text-red-400 text-right">{errorMsg}</p>
                )}
                <button
                  type="submit"
                  className="w-full py-2 bg-[#0066cc] hover:bg-[#0052a3] text-white rounded-xl text-xs font-bold transition-all"
                >
                  دخول وفك وضع الصيانة
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      <footer className="mt-8 text-center text-xs text-gray-600">
        أكاديمية تعليمنا لتدريب صيانة سوفت وير الموبايل © {new Date().getFullYear()} — المحاضر يزن السلاق
      </footer>
    </div>
  );
};
