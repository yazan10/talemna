import React, { useState } from 'react';
import { Play, Video, Sparkles, CheckCircle2, Shield, Smartphone, Cpu, Layers } from 'lucide-react';
import { HeroVideoConfig } from '../types';
import { localDb } from '../db/localDatabase';

interface HeroVideoSectionProps {
  config?: HeroVideoConfig;
  onOpenAdminConfig?: () => void;
  onOpenEnroll?: () => void;
}

export const HeroVideoSection: React.FC<HeroVideoSectionProps> = ({
  config: passedConfig,
  onOpenAdminConfig,
  onOpenEnroll,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const config = passedConfig || localDb.getHeroVideo() || {
    enabled: true,
    title: 'مقدمة وشرح محاور دورات سوفت وير الموبايل',
    subtitle: 'شرح تطبيقي مع المدرب يزن السلاق يوضح كيفية تشخيص أعطال السوفت وير والتطبيق العملي على الأنظمة الحديثة',
    sourceType: 'upload',
    videoData: '',
    youtubeUrl: '',
    posterImage: '',
    showInHero: true,
  };

  if (!config || !config.enabled || !config.showInHero) {
    return null;
  }

  // Parse YouTube URL to embed format if applicable
  const getYouTubeEmbedUrl = (url?: string) => {
    if (!url) return '';
    try {
      if (url.includes('embed/')) return url;
      if (url.includes('youtu.be/')) {
        const id = url.split('youtu.be/')[1]?.split('?')[0];
        return `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`;
      }
      if (url.includes('watch?v=')) {
        const id = url.split('watch?v=')[1]?.split('&')[0];
        return `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`;
      }
      return url;
    } catch {
      return url;
    }
  };

  const hasVideoSource =
    (config.sourceType === 'upload' && config.videoData && config.videoData.length > 20) ||
    (config.sourceType === 'youtube' && config.youtubeUrl && config.youtubeUrl.trim().length > 5) ||
    (config.sourceType === 'url' && config.videoData && config.videoData.trim().length > 5);

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 pt-4 pb-8" dir="rtl">
      <div className="relative bg-gradient-to-b from-[#111622] to-[#0c1017] rounded-3xl border border-white/10 shadow-2xl overflow-hidden p-4 sm:p-6 lg:p-8">
        
        {/* Subtle Background Glow */}
        <div className="absolute top-0 right-1/4 w-72 h-72 bg-[#0066cc]/15 rounded-full blur-3xl pointer-events-none" />
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 relative z-10">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0066cc]/15 border border-[#0066cc]/30 text-[#4da6ff] text-xs font-bold font-mono">
              <Video className="w-3.5 h-3.5" />
              <span>فيديو توضيحي وشرح المحاور</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white">
              {config.title || 'شرح عملي لمواضيع ومحاور دورات سوفت وير الموبايل'}
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 max-w-2xl font-bold">
              {config.subtitle ||
                'شاهد العرض التوضيحي للورشة التدريبية ومحاور التطبيق العملي على أجهزة Android و HyperOS و iOS مع المحاضر يزن السلاق.'}
            </p>
          </div>

          {onOpenAdminConfig && (
            <button
              onClick={onOpenAdminConfig}
              className="self-start sm:self-auto text-xs px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 transition-all font-bold"
            >
              إدارة الفيديو
            </button>
          )}
        </div>

        {/* Video Player or Empty Placeholder Frame */}
        <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-black/80 border border-white/10 shadow-inner flex items-center justify-center group">
          {hasVideoSource ? (
            // Active Video Content
            config.sourceType === 'youtube' ? (
              <iframe
                src={getYouTubeEmbedUrl(config.youtubeUrl)}
                title="شرح دورات السوفت وير"
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <video
                src={config.videoData}
                controls
                poster={config.posterImage}
                className="w-full h-full object-contain"
                playsInline
              />
            )
          ) : (
            // Placeholder: Ready for admin video upload
            <div className="relative inset-0 w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[radial-gradient(ellipse_at_center,rgba(0,102,204,0.15)_0%,rgba(5,7,12,0.95)_100%)]">
              {/* Play Button Visual Placeholder */}
              <div className="relative mb-4">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#0066cc]/20 border-2 border-[#0066cc] flex items-center justify-center text-[#4da6ff] shadow-[0_0_30px_rgba(0,102,204,0.4)] group-hover:scale-105 transition-transform">
                  <Play className="w-8 h-8 sm:w-10 sm:h-10 fill-current translate-x-[-2px]" />
                </div>
                <span className="absolute -bottom-2 right-1/2 translate-x-1/2 px-2 py-0.5 bg-[#0066cc] text-white text-[10px] rounded-full font-bold">
                  قريباً
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-black text-white mb-2">
                فيديو تعريفي ومقدمة الدورة التدريبية
              </h3>
              <p className="text-xs sm:text-sm text-gray-400 max-w-md mb-6 font-bold leading-relaxed">
                يتم حالياً تجهيز الفيديو التوضيحي بواسطة المدرب يزن السلاق لشرح بيئة العمل والتطبيقات العملية. يمكنك رفع الفيديو مباشرة من لوحة الإدارة بصيغة MP4 أو تضمين رابط يوتيوب.
              </p>

              {/* Badges of covered topics in video */}
              <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-[11px] text-gray-300 font-bold">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10">
                  <Smartphone className="w-3.5 h-3.5 text-blue-400" />
                  Samsung & Knox Binary
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10">
                  <Cpu className="w-3.5 h-3.5 text-emerald-400" />
                  HyperOS & Fastboot
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10">
                  <Shield className="w-3.5 h-3.5 text-purple-400" />
                  iOS DFU & Recovery
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10">
                  <Layers className="w-3.5 h-3.5 text-amber-400" />
                  EDL 9008 & Test Point
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
