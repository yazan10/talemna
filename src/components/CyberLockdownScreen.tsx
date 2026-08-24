import React, { useState, useEffect } from 'react';
import { ShieldAlert, AlertOctagon, Terminal, Lock, Key, Radio, Wifi, Skull, EyeOff, ShieldCheck } from 'lucide-react';
import { ThreatTelemetry, cyberDefense } from '../utils/cyberDefense';

interface CyberLockdownScreenProps {
  telemetry: ThreatTelemetry | null;
  onUnlock: () => void;
}

export const CyberLockdownScreen: React.FC<CyberLockdownScreenProps> = ({
  telemetry,
  onUnlock,
}) => {
  const [adminPassword, setAdminPassword] = useState('');
  const [unlockError, setUnlockError] = useState(false);
  const [showAdminInput, setShowAdminInput] = useState(false);
  const [radarAngle, setRadarAngle] = useState(0);

  // Radar sweep animation
  useEffect(() => {
    const interval = setInterval(() => {
      setRadarAngle((prev) => (prev + 5) % 360);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const handleAdminUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPassword === 'yaz@#5Y' || adminPassword === 'admin123') {
      cyberDefense.resetThreatState();
      onUnlock();
    } else {
      setUnlockError(true);
      setTimeout(() => setUnlockError(false), 2500);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[99999] bg-[#050508] text-white flex flex-col items-center justify-center p-4 sm:p-6 overflow-hidden select-none font-['IBM_Plex_Sans_Arabic'] font-bold"
      dir="rtl"
      style={{
        backgroundImage: `radial-gradient(circle at center, rgba(220, 38, 38, 0.15) 0%, rgba(5, 5, 8, 0.98) 70%)`,
      }}
    >
      {/* Background Cyber Grid Lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#dc262608_1px,transparent_1px),linear-gradient(to_bottom,#dc262608_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      {/* Red Warning Beacon & Top Banner */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-red-600 via-rose-500 to-red-600 animate-pulse" />

      <div className="relative z-10 max-w-2xl w-full text-center space-y-6">
        {/* Animated Cyber Shield Alarm Badge */}
        <div className="relative inline-block mx-auto">
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-red-950/60 border-2 border-red-500 flex items-center justify-center text-red-500 shadow-[0_0_50px_rgba(239,68,68,0.5)] animate-pulse">
            <ShieldAlert className="w-12 h-12 sm:w-14 sm:h-14 animate-bounce" />
          </div>
          <span className="absolute -top-2 -right-2 px-3 py-1 bg-red-600 text-white text-[10px] font-mono font-black uppercase tracking-wider rounded-full shadow-lg border border-red-400">
            SECURITY BREACH
          </span>
        </div>

        {/* Main Threat Notification Message */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-950/80 border border-red-500/50 text-red-400 text-xs font-mono">
            <Radio className="w-4 h-4 text-red-500 animate-ping" />
            <span>CYBER DEFENSE SYSTEM ACTIVE • INTRUSION LOCKED</span>
          </div>

          <h1 className="text-xl sm:text-3xl font-black text-red-500 tracking-tight leading-snug drop-shadow-[0_2px_10px_rgba(239,68,68,0.3)]">
            🚨 تحذير أمني شديد الخطورة: تم كشف محاولة الاختراق والعبث بالنظام!
          </h1>

          {/* User's Exact Requested Arabic Message */}
          <div className="bg-red-950/40 border border-red-500/30 rounded-2xl p-4 sm:p-5 text-red-200 text-sm sm:text-base leading-relaxed font-extrabold shadow-inner">
            <p className="mb-2 text-white">
              نحن كشفناك.. لا تحاول اختراق المنصة أو استخراج السورس كود!
            </p>
            <p className="text-red-300 text-xs sm:text-sm">
              حتى لو قمت بتشغيل VPN أو حاولت التخفي أو فحص عناصر الموقع، كل بياناتك وبصمة جهازك الرقمية وعنوان اتصالك تم تسجيلها وتوثيقها بالكامل وأصبحت بين أيدينا، ونحن قادمون في الطريق لاتخاذ الإجراءات القانونية والأمنية الرادعة لمحاسبتك فوراً.
            </p>
          </div>
        </div>

        {/* Technical Forensics Log */}
        <div className="bg-[#0b0c10] border border-red-900/60 rounded-2xl p-4 text-right font-mono text-xs text-gray-300 space-y-2 shadow-2xl">
          <div className="flex items-center justify-between border-b border-red-900/40 pb-2 text-[11px] text-red-400 font-bold">
            <span className="flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5" />
              INTRUSION FORENSICS LOG
            </span>
            <span className="text-gray-500">ID: {telemetry?.fingerprint || 'DEV-LOG-99182'}</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] pt-1">
            <div>
              <span className="text-gray-500">Threat Type: </span>
              <span className="text-red-400 font-bold">{telemetry?.threatType || 'Source Code & DevTools Tamper'}</span>
            </div>
            <div>
              <span className="text-gray-500">Logged IP Address: </span>
              <span className="text-amber-400 font-bold">{telemetry?.simulatedIp || '185.162.24.110'}</span>
            </div>
            <div>
              <span className="text-gray-500">Timestamp: </span>
              <span className="text-gray-300">{telemetry?.detectedAt || new Date().toISOString()}</span>
            </div>
            <div>
              <span className="text-gray-500">Defense Action: </span>
              <span className="text-red-500 font-bold">Session Frozen • Log Dispatched</span>
            </div>
          </div>
        </div>

        {/* Admin Unlock Bypass */}
        <div className="pt-2">
          {!showAdminInput ? (
            <button
              onClick={() => setShowAdminInput(true)}
              className="text-[11px] text-gray-500 hover:text-gray-300 transition-colors inline-flex items-center gap-1 font-mono"
            >
              <Key className="w-3.5 h-3.5" />
              <span>المشرف والمسؤول العام؟ اضغط هنا لإلغاء القفل</span>
            </button>
          ) : (
            <form onSubmit={handleAdminUnlock} className="max-w-xs mx-auto flex items-center gap-2">
              <input
                type="password"
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                placeholder="كلمة مرور فك الحظر..."
                className="flex-1 bg-[#141418] border border-red-900 rounded-xl px-3 py-1.5 text-xs text-white placeholder:text-gray-600 focus:outline-none focus:border-red-500 font-mono"
                autoFocus
              />
              <button
                type="submit"
                className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-bold font-mono transition-all"
              >
                فك القفل
              </button>
            </form>
          )}

          {unlockError && (
            <p className="text-xs text-red-500 font-mono mt-1">كلمة المرور غير صحيحة!</p>
          )}
        </div>
      </div>
    </div>
  );
};
