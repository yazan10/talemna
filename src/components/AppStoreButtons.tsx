import React, { useState } from 'react';
import { Smartphone, Monitor, Info, CheckCircle2, Clock, Sparkles, Send, Download, X, ExternalLink } from 'lucide-react';
import { MobileAppConfig, CONTACT_INFO } from '../types';
import { localDb } from '../db/localDatabase';

interface GooglePlayButtonProps {
  url?: string;
  status?: 'in_development' | 'released';
  version?: string;
  darkTheme?: boolean;
  className?: string;
}

export const GooglePlayButton: React.FC<GooglePlayButtonProps> = ({
  url,
  status = 'in_development',
  version = 'v2.4 (2026)',
  darkTheme = false,
  className = '',
}) => {
  const [showDevModal, setShowDevModal] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    if (status === 'in_development') {
      e.preventDefault();
      setShowDevModal(true);
    } else if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <>
      <div className={`inline-flex flex-col items-center sm:items-start gap-1.5 ${className}`}>
        <div className="flex items-center gap-2">
          {/* Uiverse.io by Yaya12085 - Google Play Button */}
          <a
            className={`playstore-button ${darkTheme ? 'playstore-button-dark' : ''}`}
            href={status === 'released' && url ? url : '#'}
            onClick={handleClick}
            title="تحميل تطبيق الأكاديمية لنظام Android"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              className="icon"
              viewBox="0 0 512 512"
            >
              <path d="M99.617 8.057a50.191 50.191 0 00-38.815-6.713l230.932 230.933 74.846-74.846L99.617 8.057zM32.139 20.116c-6.441 8.563-10.148 19.077-10.148 30.199v411.358c0 11.123 3.708 21.636 10.148 30.199l235.877-235.877L32.139 20.116zM464.261 212.087l-67.266-37.637-81.544 81.544 81.548 81.548 67.273-37.64c16.117-9.03 25.738-25.442 25.738-43.908s-9.621-34.877-25.749-43.907zM291.733 279.711L60.815 510.629c3.786.891 7.639 1.371 11.492 1.371a50.275 50.275 0 0027.31-8.07l266.965-149.372-74.849-74.847z" />
            </svg>
            <span className="texts">
              <span className="text-1">GET IT ON</span>
              <span className="text-2">Google Play</span>
            </span>
          </a>

          {/* Status Badge */}
          <button
            onClick={() => setShowDevModal(true)}
            className={`px-2.5 py-1 rounded-full text-[11px] font-bold flex items-center gap-1 transition-all ${
              status === 'released'
                ? 'bg-emerald-500/15 border border-emerald-500/40 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/25'
                : 'bg-amber-500/15 border border-amber-500/40 text-amber-700 dark:text-amber-300 hover:bg-amber-500/25 animate-pulse'
            }`}
          >
            {status === 'released' ? (
              <>
                <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                <span>تم الإطلاق ⚡</span>
              </>
            ) : (
              <>
                <Clock className="w-3 h-3 text-amber-500" />
                <span>قيد العمل 🛠️</span>
              </>
            )}
          </button>
        </div>

        {version && (
          <span className="text-[10px] text-gray-500 font-mono pr-2">
            إصدار Android: {version}
          </span>
        )}
      </div>

      {/* Modal on Click (If in development) */}
      {showDevModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 select-none">
          <div className="bg-[#18181b] text-white rounded-3xl max-w-md w-full border border-white/10 p-6 shadow-2xl animate-in fade-in zoom-in-95 text-right relative" dir="rtl">
            <button
              onClick={() => setShowDevModal(false)}
              className="absolute top-4 left-4 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-gray-300 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 mb-4">
              <Smartphone className="w-6 h-6" />
            </div>

            <h3 className="text-lg font-black text-white mb-2">
              {status === 'in_development'
                ? 'تطبيق الأندرويد قيد التطوير والمراجعة'
                : 'تطبيق الأندرويد متوفر للتحميل'}
            </h3>

            <p className="text-xs text-gray-300 leading-relaxed font-bold mb-4">
              {status === 'in_development'
                ? 'فريق البرمجة يعمل على التجهيزات النهائية لنشر تطبيق منصة يزن السلاق على متجر Google Play مع مزامنة كاملة للمحاضرات ومكتبة السوفت وير. يمكنك متابعة التحديثات أو طلب نسخة APK التجريبية عبر تيليجرام.'
                : 'التطبيق متوفر الآن رسمياً مع مميزات الوصول السريع لدروس السوفت وير والامتحانات وشهاداتك.'}
            </p>

            <div className="bg-black/40 border border-white/10 rounded-xl p-3 mb-5 space-y-2 text-xs">
              <div className="flex items-center justify-between text-gray-400">
                <span>حالة التطبيق الحالية:</span>
                <span className="font-bold text-amber-400">
                  {status === 'in_development' ? 'قيد التطوير والاختبار (Beta 2026)' : 'جاهز للتحميل'}
                </span>
              </div>
              <div className="flex items-center justify-between text-gray-400">
                <span>الأنظمة المدعومة:</span>
                <span className="font-bold text-white">Android 9.0+ وحتى Android 15</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <a
                href={CONTACT_INFO.telegramUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 bg-[#2AABEE] hover:bg-[#229ed9] text-white py-2.5 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <Send className="w-4 h-4" />
                <span>قناة التيليجرام (@YAZsalaq)</span>
              </a>

              <button
                onClick={() => setShowDevModal(false)}
                className="py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/15 text-gray-300 font-bold text-xs transition-colors"
              >
                إغلاق
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

interface MicrosoftStoreButtonProps {
  url?: string;
  status?: 'in_development' | 'released';
  version?: string;
  className?: string;
}

export const MicrosoftStoreButton: React.FC<MicrosoftStoreButtonProps> = ({
  url,
  status = 'in_development',
  version = 'v1.8 Windows x64',
  className = '',
}) => {
  const [showDevModal, setShowDevModal] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    if (status === 'in_development') {
      e.preventDefault();
      setShowDevModal(true);
    } else if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <>
      <div className={`inline-flex flex-col items-center sm:items-start gap-1.5 ${className}`}>
        <div className="flex items-center gap-2">
          {/* Uiverse.io by 0xnihilism - Microsoft Store Brutalist Button */}
          <button
            className="brutalist-button"
            onClick={handleClick}
            title="تحميل برنامج الورشة والأدوات لنظام Windows"
          >
            <div className="ms-logo">
              <div className="ms-logo-square" />
              <div className="ms-logo-square" />
              <div className="ms-logo-square" />
              <div className="ms-logo-square" />
            </div>
            <div className="button-text">
              <span>Get it from</span>
              <span>Microsoft</span>
            </div>
          </button>

          {/* Status Badge */}
          <button
            onClick={() => setShowDevModal(true)}
            className={`px-2.5 py-1 rounded-full text-[11px] font-bold flex items-center gap-1 transition-all ${
              status === 'released'
                ? 'bg-emerald-500/15 border border-emerald-500/40 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/25'
                : 'bg-cyan-500/15 border border-cyan-500/40 text-cyan-700 dark:text-cyan-300 hover:bg-cyan-500/25 animate-pulse'
            }`}
          >
            {status === 'released' ? (
              <>
                <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                <span>تم الإطلاق ⚡</span>
              </>
            ) : (
              <>
                <Clock className="w-3 h-3 text-cyan-500" />
                <span>قيد العمل 🛠️</span>
              </>
            )}
          </button>
        </div>

        {version && (
          <span className="text-[10px] text-gray-500 font-mono pr-2">
            إصدار Windows: {version}
          </span>
        )}
      </div>

      {/* Modal on Click (If in development) */}
      {showDevModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 select-none">
          <div className="bg-[#18181b] text-white rounded-3xl max-w-md w-full border border-white/10 p-6 shadow-2xl animate-in fade-in zoom-in-95 text-right relative" dir="rtl">
            <button
              onClick={() => setShowDevModal(false)}
              className="absolute top-4 left-4 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-gray-300 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400 mb-4">
              <Monitor className="w-6 h-6" />
            </div>

            <h3 className="text-lg font-black text-white mb-2">
              {status === 'in_development'
                ? 'أداة الويندوز للورشة قيد الإعداد والإطلاق'
                : 'برنامج الويندوز متوفر للتحميل المباشر'}
            </h3>

            <p className="text-xs text-gray-300 leading-relaxed font-bold mb-4">
              {status === 'in_development'
                ? 'يجري حالياً تجميع حزمة أدوات السوفت وير وبرامج التفليش الرسمية وتثبيت التعريفات بنقرة واحدة لأجهزة الكمبيوتر التي تعمل بنظام Windows 10/11. سيتم تفعيل الرابط قريباً.'
                : 'يمكنك الآن تحميل البرنامج المكتبي لتشغيل شروحات السوفت وير والتطبيق العملي.'}
            </p>

            <div className="bg-black/40 border border-white/10 rounded-xl p-3 mb-5 space-y-2 text-xs">
              <div className="flex items-center justify-between text-gray-400">
                <span>حالة البرنامج:</span>
                <span className="font-bold text-cyan-400">
                  {status === 'in_development' ? 'قيد التجميع والبرمجة' : 'متاح للتحميل'}
                </span>
              </div>
              <div className="flex items-center justify-between text-gray-400">
                <span>بيئة التشغيل:</span>
                <span className="font-bold text-white">Windows 10 / 11 (64-bit)</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 bg-[#25D366] hover:bg-[#20ba5c] text-white py-2.5 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <span>استفسار عبر واتساب</span>
              </a>

              <button
                onClick={() => setShowDevModal(false)}
                className="py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/15 text-gray-300 font-bold text-xs transition-colors"
              >
                إغلاق
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export const AppDownloadShowcase: React.FC = () => {
  const [config, setConfig] = useState<MobileAppConfig>(() => localDb.getMobileAppsConfig());

  return (
    <div className="w-full max-w-4xl mx-auto my-6 px-4 py-5 bg-gradient-to-r from-[#121622] via-[#0d1017] to-[#121622] border border-white/10 rounded-2xl sm:rounded-3xl shadow-xl select-none" dir="rtl">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Info text */}
        <div className="space-y-1.5 text-center md:text-right">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#0066cc]/20 border border-[#0066cc]/30 text-[#4da6ff] text-[11px] font-bold">
            <Smartphone className="w-3 h-3" />
            <span>تطبيقات المنصة للهواتف والكمبيوتر</span>
          </div>
          <h3 className="text-base sm:text-lg font-black text-white">
            حمل تطبيق الأكاديمية وبرنامج الورشة الذكية
          </h3>
          <p className="text-xs text-gray-400 max-w-md font-bold leading-relaxed">
            تابع دوراتك، راجع مخططات السوفت وير، وثبت التعريفات من أي مكان مع تطبيق الأندرويد وبرنامج الويندوز.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          {config.showPlayStore && (
            <GooglePlayButton
              url={config.playStoreUrl}
              status={config.playStoreStatus}
              version={config.playStoreVersion}
              darkTheme={true}
            />
          )}

          {config.showMicrosoftStore && (
            <MicrosoftStoreButton
              url={config.microsoftStoreUrl}
              status={config.microsoftStoreStatus}
              version={config.microsoftStoreVersion}
            />
          )}
        </div>

      </div>
    </div>
  );
};
