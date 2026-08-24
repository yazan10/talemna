import React, { useState, useEffect } from 'react';
import { PlatformLogo } from './PlatformLogo';
import { Sparkles, ShieldCheck } from 'lucide-react';

export const InitialSplashToast: React.FC = () => {
  const [visible, setVisible] = useState(true);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setClosing(true);
      setTimeout(() => setVisible(false), 400);
    }, 1400);

    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 pointer-events-none transition-all duration-300">
      <div
        className={`flex items-center gap-3 px-5 py-2.5 rounded-full bg-[#1c1c1e]/90 text-white shadow-2xl border border-white/20 backdrop-blur-xl transition-all duration-400 ${
          closing ? 'opacity-0 -translate-y-4 scale-95' : 'opacity-100 translate-y-0 scale-100 animate-in fade-in slide-in-from-top-4'
        }`}
      >
        <div className="relative flex items-center justify-center">
          <PlatformLogo size={28} />
          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
        </div>

        <div className="text-right">
          <div className="flex items-center gap-1.5 text-xs font-black text-white">
            <span>منصة وأكاديمية تعليمنا</span>
            <span className="text-[10px] text-[#2997ff] font-bold font-mono">v4.3</span>
          </div>
          <p className="text-[10px] text-gray-300 font-medium">
            المحاضر يزن السلاق • جاري تهيئة مختبر السوفت وير...
          </p>
        </div>

        <div className="w-4 h-4 border-2 border-blue-400 border-t-transparent rounded-full animate-spin mr-1" />
      </div>
    </div>
  );
};
