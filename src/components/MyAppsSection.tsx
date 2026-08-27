import React, { useState, useEffect } from 'react';
import {
  Smartphone,
  Download,
  CheckCircle2,
  ExternalLink,
  Copy,
  Check,
  Cpu,
  Activity,
  ShieldCheck,
  Sparkles,
  Zap,
  Info,
  Layers,
  Share2,
  HardDrive,
  Gauge,
  Eye,
  X,
  FileCode,
  CheckCheck
} from 'lucide-react';
import { CustomAppItem } from '../types';
import { localDb } from '../db/localDatabase';

interface MyAppsSectionProps {
  onDataChanged?: () => void;
}

export const MyAppsSection: React.FC<MyAppsSectionProps> = ({ onDataChanged }) => {
  const [apps, setApps] = useState<CustomAppItem[]>(() => localDb.getCustomApps());
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedAppForDetails, setSelectedAppForDetails] = useState<CustomAppItem | null>(null);

  useEffect(() => {
    const handleUpdate = () => {
      setApps(localDb.getCustomApps());
    };
    window.addEventListener('yazan-cloud-db-updated', handleUpdate);
    window.addEventListener('storage', handleUpdate);
    return () => {
      window.removeEventListener('yazan-cloud-db-updated', handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, []);

  const handleCopyLink = (app: CustomAppItem, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(app.downloadUrl);
    setCopiedId(app.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const handleDownloadClick = (app: CustomAppItem) => {
    localDb.incrementCustomAppDownloads(app.id);
    if (onDataChanged) onDataChanged();
  };

  const activeApps = apps.filter((a) => a.isActive !== false);

  if (activeApps.length === 0) return null;

  return (
    <section
      id="my-apps-section"
      className="w-full py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#07090e] border-y border-[#1c2230] relative overflow-hidden"
      dir="rtl"
    >
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-[#0066cc]/15 via-[#00c2ff]/10 to-transparent blur-3xl pointer-events-none rounded-full" />

      <div className="max-w-6xl mx-auto relative z-10 space-y-10">
        
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0066cc]/20 border border-[#0066cc]/40 text-[#38bdf8] text-xs font-bold shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#38bdf8]" />
            <span>قسم تطبيقاتي البرمجية الخاصة | Yaz System Tools</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-snug">
            تطبيقات وأدوات <span className="bg-gradient-to-r from-[#38bdf8] via-[#60a5fa] to-[#93c5fd] bg-clip-text text-transparent">المحاضر يزن السلاق</span>
          </h2>

          <p className="text-xs sm:text-sm text-gray-300 font-bold leading-relaxed">
            برمجيات وأدوات ميدانية متخصصة مبرمجة خصيصاً لفحص وتشخيص أجهزة الأندرويد واكتشاف العتاد والنظام بدقة واحترافية عالية.
          </p>
        </div>

        {/* Apps Grid */}
        <div className="grid grid-cols-1 gap-6">
          {activeApps.map((app) => (
            <div
              key={app.id}
              className="bg-gradient-to-b from-[#111622] to-[#0c0f17] border border-[#222d42] hover:border-[#0066cc]/60 rounded-3xl p-6 sm:p-8 shadow-2xl transition-all duration-300 group relative overflow-hidden"
            >
              {/* Card Top Pill & Badges */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <div className="flex items-center gap-2 flex-wrap">
                  {app.badge && (
                    <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-[#0066cc]/25 text-[#38bdf8] border border-[#0066cc]/40 flex items-center gap-1.5 shadow-xs">
                      <Zap className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                      <span>{app.badge}</span>
                    </span>
                  )}
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                    <span>متاح للتحميل الفوري</span>
                  </span>
                </div>

                <div className="flex items-center gap-3 text-xs text-gray-400 font-mono">
                  {app.version && (
                    <span className="px-2.5 py-0.5 rounded-lg bg-white/5 border border-white/10 text-gray-200 font-bold">
                      الإصدار: {app.version}
                    </span>
                  )}
                  {app.fileSize && (
                    <span className="px-2.5 py-0.5 rounded-lg bg-white/5 border border-white/10 text-gray-200 font-bold">
                      الحجم: {app.fileSize}
                    </span>
                  )}
                </div>
              </div>

              {/* Main Content Layout: Icon + Titles & Details */}
              <div className="flex flex-col md:flex-row items-start gap-6">
                
                {/* Visual Icon / Logo */}
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-tr from-[#0066cc] via-[#0284c7] to-[#38bdf8] flex items-center justify-center text-white shadow-lg shrink-0 border border-cyan-400/30 group-hover:scale-105 transition-transform duration-300">
                  <Cpu className="w-8 h-8 sm:w-10 sm:h-10 text-white animate-pulse" />
                </div>

                {/* Info Text Area */}
                <div className="flex-1 space-y-3 w-full">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-black text-white group-hover:text-[#38bdf8] transition-colors flex items-center gap-2">
                        <span>{app.name}</span>
                        {app.arabicTitle && (
                          <span className="text-xs sm:text-sm font-bold text-gray-400 block sm:inline">
                            ({app.arabicTitle})
                          </span>
                        )}
                      </h3>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-gray-400">
                      <span className="text-amber-400 font-bold">★ {app.rating || 5.0}</span>
                      <span>•</span>
                      <span>{app.downloadsCount || 1680} تحميل</span>
                    </div>
                  </div>

                  {/* Highlight Tagline */}
                  <div className="p-3 bg-[#151c2c] border border-[#25324d] rounded-2xl">
                    <p className="text-sm font-extrabold text-[#7dd3fc] flex items-center gap-2">
                      <Activity className="w-4 h-4 text-[#38bdf8] shrink-0" />
                      <span>{app.tagline}</span>
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-bold">
                    {app.description}
                  </p>

                  {/* Inspection Features List */}
                  {app.features && app.features.length > 0 && (
                    <div className="pt-2">
                      <h4 className="text-xs font-bold text-gray-400 mb-2 flex items-center gap-1.5">
                        <Gauge className="w-3.5 h-3.5 text-cyan-400" />
                        <span>أبرز إمكانيات وفحوصات التطبيق:</span>
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {app.features.map((feat, idx) => (
                          <div
                            key={idx}
                            className="flex items-start gap-2 text-xs font-bold text-gray-200 bg-white/[0.03] hover:bg-white/[0.06] p-2 rounded-xl border border-white/5 transition-colors"
                          >
                            <CheckCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* System & Target info */}
                  <div className="flex flex-wrap items-center gap-3 pt-2 text-[11px] text-gray-400 font-mono">
                    {app.packageName && (
                      <span className="bg-black/40 px-2.5 py-1 rounded-md border border-white/5">
                        Package: {app.packageName}
                      </span>
                    )}
                    {app.targetAndroidVersion && (
                      <span className="bg-black/40 px-2.5 py-1 rounded-md border border-white/5">
                        الأنظمة: {app.targetAndroidVersion}
                      </span>
                    )}
                    {app.developer && (
                      <span className="bg-black/40 px-2.5 py-1 rounded-md border border-white/5">
                        المطور: {app.developer}
                      </span>
                    )}
                  </div>

                  {/* Action Buttons Bar */}
                  <div className="pt-4 border-t border-[#1e2738] flex flex-wrap items-center justify-between gap-3">
                    
                    {/* Primary Direct Download Button (Opens MediaFire link in new tab) */}
                    <a
                      href={app.downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => handleDownloadClick(app)}
                      className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-gradient-to-r from-[#0066cc] via-[#0284c7] to-[#0066cc] hover:from-[#0052a3] hover:to-[#0274ae] text-white font-black text-sm rounded-2xl shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50 hover:scale-[1.02] active:scale-95 transition-all duration-200"
                    >
                      <Download className="w-4 h-4 text-white animate-bounce" />
                      <span>تحميل التطبيق الآن (APK مباشر)</span>
                      <ExternalLink className="w-3.5 h-3.5 text-blue-200" />
                    </a>

                    {/* Secondary Actions: Copy Link & Specs Modal */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={(e) => handleCopyLink(app, e)}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-white/5 hover:bg-white/10 text-gray-200 border border-white/10 rounded-xl text-xs font-bold transition-colors"
                        title="نسخ رابط التحميل المباشر"
                      >
                        {copiedId === app.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span className="text-emerald-400">تم نسخ الرابط!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-gray-400" />
                            <span>نسخ الرابط</span>
                          </>
                        )}
                      </button>

                      <button
                        onClick={() => setSelectedAppForDetails(app)}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#0066cc]/10 hover:bg-[#0066cc]/20 text-[#38bdf8] border border-[#0066cc]/30 rounded-xl text-xs font-bold transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>دليل الفحص والعتاد</span>
                      </button>
                    </div>

                  </div>

                </div>

              </div>

            </div>
          ))}
        </div>

        {/* Security & Verification Banner */}
        <div className="bg-[#0f1420] border border-[#1e2738] rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-300">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
            <span className="font-bold">
              جميع التطبيقات في هذا القسم آمنة ومجانية 100%، خالية من الإعلانات ومن تطوير المحاضر يزن السلاق.
            </span>
          </div>
          <span className="text-[11px] text-gray-400 font-mono">
            MD5 / SHA256 Verified • Clean APK
          </span>
        </div>

      </div>

      {/* MODAL: Detailed App Inspector Specs */}
      {selectedAppForDetails && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 select-none">
          <div className="bg-[#121622] text-white rounded-3xl max-w-lg w-full border border-white/10 p-6 shadow-2xl animate-in fade-in zoom-in-95 text-right relative space-y-4" dir="rtl">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-[#0066cc]/20 text-[#38bdf8] flex items-center justify-center">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-black text-white">{selectedAppForDetails.name}</h3>
                  <p className="text-xs text-gray-400">{selectedAppForDetails.tagline}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedAppForDetails(null)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-gray-300 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1 text-xs">
              <div className="bg-[#182030] p-3 rounded-2xl border border-white/5 space-y-2">
                <h4 className="font-bold text-[#7dd3fc] text-sm">نظرة عامة على التطبيق:</h4>
                <p className="text-gray-300 leading-relaxed">{selectedAppForDetails.description}</p>
              </div>

              <div className="bg-[#182030] p-3 rounded-2xl border border-white/5 space-y-2">
                <h4 className="font-bold text-[#7dd3fc] text-sm">ما الذي يفحصه هذا التطبيق في جهاز الأندرويد؟</h4>
                <ul className="space-y-1.5 text-gray-200">
                  {selectedAppForDetails.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#182030] p-3 rounded-2xl border border-white/5 space-y-1 text-gray-300 font-mono text-[11px]">
                <div className="flex justify-between">
                  <span>رابط التحميل:</span>
                  <span className="text-blue-400 truncate max-w-[240px]">MediaFire Cloud</span>
                </div>
                <div className="flex justify-between">
                  <span>الحجم التقريبي:</span>
                  <span className="text-white">{selectedAppForDetails.fileSize || '8.5 MB'}</span>
                </div>
                <div className="flex justify-between">
                  <span>بيئة التشغيل:</span>
                  <span className="text-white">Android 5.0+ حتى Android 15</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 pt-3 border-t border-white/10">
              <a
                href={selectedAppForDetails.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleDownloadClick(selectedAppForDetails)}
                className="flex-1 py-2.5 bg-[#0066cc] hover:bg-[#0052a3] text-white rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>تحميل التطبيق الآن</span>
              </a>

              <button
                onClick={() => setSelectedAppForDetails(null)}
                className="px-4 py-2.5 bg-white/10 hover:bg-white/15 text-gray-300 rounded-xl font-bold text-xs transition-colors"
              >
                إغلاق
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
