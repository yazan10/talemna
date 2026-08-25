import React, { useEffect, useState } from 'react';

/** صفحة الكتاب المتقلبة (نفس SVG لكل الصفحات) */
const PAGE_SVG = (
  <svg fill="currentColor" viewBox="0 0 90 120" aria-hidden="true">
    <path d="M90,0 L90,120 L11,120 C4.92486775,120 0,115.075132 0,109 L0,11 C0,4.92486775 4.92486775,0 11,0 L90,0 Z M71.5,81 L18.5,81 C17.1192881,81 16,82.1192881 16,83.5 C16,84.8254834 17.0315359,85.9100387 18.3356243,85.9946823 L18.5,86 L71.5,86 C72.8807119,86 74,84.8807119 74,83.5 C74,82.1745166 72.9684641,81.0899613 71.6643757,81.0053177 L71.5,81 Z M71.5,57 L18.5,57 C17.1192881,57 16,58.1192881 16,59.5 C16,60.8254834 17.0315359,61.9100387 18.3356243,61.9946823 L18.5,62 L71.5,62 C72.8807119,62 74,60.8807119 74,59.5 C74,58.1192881 72.8807119,57 71.5,57 Z M71.5,33 L18.5,33 C17.1192881,33 16,34.1192881 16,35.5 C16,36.8254834 17.0315359,37.9100387 18.3356243,37.9946823 L18.5,38 L71.5,38 C72.8807119,38 74,36.8807119 74,35.5 C74,34.1192881 72.8807119,33 71.5,33 Z" />
  </svg>
);

/**
 * BootLoadingScreen — شاشة التحميل الرئيسية فقط:
 * مشهد واحد متوازن عمودياً: كتاب متقلب فوقه، كرات مدارية تحته،
 * ثم الاسم وشريط التقدم — كل شيء بمقاسات مضبوطة لا تتكدس.
 * خلفية الصفحة الرئيسية تظهر خلفها ضبابية.
 */
export const BootLoadingScreen: React.FC<{ onReady?: () => void }> = ({ onReady }) => {
  const [progress, setProgress] = useState(10);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => (p >= 96 ? 96 : p + Math.random() * 12));
    }, 150);

    // Fast, ultra-responsive boot duration (~700ms)
    const readyTimer = setTimeout(() => {
      setProgress(100);
      if (onReady) onReady();
      setTimeout(() => setHidden(true), 300);
    }, 700);

    return () => {
      clearInterval(interval);
      clearTimeout(readyTimer);
    };
  }, [onReady]);

  if (hidden) return null;

  return (
    <div
      dir="rtl"
      role="status"
      aria-label="جاري تحميل المنصة"
      className={`fixed inset-0 z-[100] overflow-hidden transition-opacity duration-500 ${
        progress >= 100 ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Blurred homepage backdrop */}
      <div
        className="absolute inset-0 bg-[#0d1117]/70"
        style={{ backdropFilter: 'blur(18px)', WebkitBackdropFilter: 'blur(18px)' }}
      />
      <div className="absolute -top-32 -right-32 w-72 h-72 sm:w-96 sm:h-96 bg-[#275EFE]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-72 h-72 sm:w-96 sm:h-96 bg-[#23C4F8]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Single vertically-centered scene — compact & evenly spaced */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center gap-3 sm:gap-4 px-4">

        {/* Orbital balls */}
        <div className="orbital-main h-[100px] sm:h-[115px] shrink-0 scale-[0.62] sm:scale-[0.72]">
          <div className="orbital-loaders">
            {[...Array(9)].map((_, i) => (
              <div key={`l${i}`} className="orbital-loader"></div>
            ))}
          </div>
          <div className="orbital-loadersB">
            {[...Array(9)].map((_, i) => (
              <div key={`a${i}`} className="orbital-loaderA">
                <div className={`orbital-ball ${i > 0 ? `orbital-ball${i}` : ''}`}></div>
              </div>
            ))}
          </div>
        </div>

        {/* Progress bar + percentage (tight group) */}
        <div className="text-center shrink-0 -mt-1">
          <div className="w-56 sm:w-72 mx-auto h-2 rounded-full bg-white/10 overflow-hidden ring-1 ring-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#23C4F8] via-[#2997ff] to-[#275EFE] transition-all duration-300 ease-out"
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>
          <p className="mt-1.5 text-[11px] sm:text-xs text-gray-300 font-mono font-bold" dir="ltr">
            {Math.round(Math.min(progress, 100))}%
          </p>
        </div>

        {/* Book loader below the progress bar */}
        <div className="boot-loader !scale-[0.55] sm:!scale-[0.65] origin-top shrink-0 -mt-2">
          <div>
            <ul>
              {[...Array(6)].map((_, i) => (
                <li key={i}>{PAGE_SVG}</li>
              ))}
            </ul>
          </div>
          <span>جاري التحميل...</span>
        </div>

        {/* Title */}
        <div className="text-center shrink-0 -mt-2">
          <h1 className="text-base sm:text-xl font-extrabold tracking-tight mb-0.5">
            منصة وأكاديمية تعليمنا
          </h1>
          <p className="text-[11px] sm:text-sm text-gray-400 font-semibold">
            المحاضر يزن السلاق • جاري تهيئة مختبر السوفت وير...
          </p>
        </div>
      </div>

      <footer className="absolute bottom-4 inset-x-0 text-center text-[10px] text-gray-500 px-4 z-10">
        أكاديمية احتراف سوفت وير الموبايل © {new Date().getFullYear()}
      </footer>
    </div>
  );
};
