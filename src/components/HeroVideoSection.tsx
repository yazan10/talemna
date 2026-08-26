import React, { useState, useRef, useEffect } from 'react';
import { Play, Video, Sparkles, CheckCircle2, Shield, Smartphone, Cpu, Layers, ExternalLink } from 'lucide-react';
import { HeroVideoConfig, MobileAppConfig } from '../types';
import { localDb } from '../db/localDatabase';
import { VideoPlayPauseToggle } from './VideoPlayPauseToggle';
import { DiscountOfferButton } from './DiscountOfferButton';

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
  const videoRef = useRef<HTMLVideoElement>(null);
  const [appConfig, setAppConfig] = useState<MobileAppConfig>(() => localDb.getMobileAppsConfig());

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

  useEffect(() => {
    setAppConfig(localDb.getMobileAppsConfig());
  }, []);

  if (!config || !config.enabled || !config.showInHero) {
    return null;
  }

  const handleTogglePlay = (playState: boolean) => {
    setIsPlaying(playState);
    if (videoRef.current) {
      if (playState) {
        videoRef.current.play().catch(() => {});
      } else {
        videoRef.current.pause();
      }
    }
  };

  // Parse YouTube URL to embed format if applicable
  const getYouTubeEmbedUrl = (url?: string) => {
    if (!url) return '';
    try {
      if (url.includes('embed/')) return url;
      if (url.includes('youtu.be/')) {
        const id = url.split('youtu.be/')[1]?.split('?')[0];
        return `https://www.youtube.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`;
      }
      if (url.includes('watch?v=')) {
        const id = url.split('watch?v=')[1]?.split('&')[0];
        return `https://www.youtube.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`;
      }
      if (url.includes('shorts/')) {
        const id = url.split('shorts/')[1]?.split('?')[0];
        return `https://www.youtube.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`;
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
    <section className="w-full max-w-5xl mx-auto px-3 sm:px-6 pt-2 sm:pt-4 pb-6 sm:pb-8" dir="rtl">
      <div className="relative bg-gradient-to-b from-[#111622] via-[#0c1017] to-[#080b10] rounded-2xl sm:rounded-3xl border border-white/10 shadow-xl sm:shadow-2xl overflow-hidden p-3.5 sm:p-6 lg:p-8">
        
        {/* Ambient Backlight Glow */}
        <div className="absolute -top-12 right-1/4 w-48 sm:w-80 h-48 sm:h-80 bg-[#0066cc]/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-12 left-1/4 w-40 sm:w-64 h-40 sm:h-64 bg-[#00a2ff]/10 rounded-full blur-3xl pointer-events-none" />

        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-4 mb-4 sm:mb-6 relative z-10">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-[#0066cc]/15 border border-[#0066cc]/30 text-[#4da6ff] text-[11px] sm:text-xs font-bold font-mono">
              <Video className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              <span>فيديو توضيحي وشرح المحاور</span>
            </div>
            
            <h2 className="text-lg sm:text-2xl font-black text-white leading-tight">
              {config.title || 'شرح عملي لمواضيع ومحاور دورات سوفت وير الموبايل'}
            </h2>
            
            <p className="text-[12px] sm:text-sm text-gray-400 max-w-2xl font-bold leading-relaxed">
              {config.subtitle ||
                'شاهد العرض التوضيحي للورشة التدريبية ومحاور التطبيق العملي على أحدث الأجهزة مع المحاضر يزن السلاق.'}
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            {onOpenAdminConfig && (
              <button
                onClick={onOpenAdminConfig}
                className="text-[11px] sm:text-xs px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg sm:rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 transition-all font-bold shrink-0"
              >
                إدارة الفيديو
              </button>
            )}
          </div>
        </div>

        {/* Video Player Frame */}
        <div className="relative w-full aspect-video rounded-xl sm:rounded-2xl overflow-hidden bg-black/90 border border-white/15 shadow-2xl flex items-center justify-center group">
          {hasVideoSource ? (
            config.sourceType === 'youtube' ? (
              <iframe
                src={getYouTubeEmbedUrl(config.youtubeUrl)}
                title="شرح دورات السوفت وير"
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            ) : (
              <div className="relative w-full h-full flex items-center justify-center">
                <video
                  ref={videoRef}
                  src={config.videoData}
                  poster={config.posterImage}
                  className="w-full h-full object-contain bg-black"
                  playsInline
                  preload="metadata"
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onClick={() => handleTogglePlay(!isPlaying)}
                />

                {/* Animated Play / Pause Control Overlay */}
                <div className="absolute bottom-4 left-4 z-20 bg-black/60 backdrop-blur-md p-2 rounded-2xl border border-white/10 shadow-lg flex items-center gap-2">
                  <VideoPlayPauseToggle
                    isPlaying={isPlaying}
                    onToggle={handleTogglePlay}
                    size={28}
                  />
                  <span className="text-[11px] text-white font-bold pl-1">
                    {isPlaying ? 'إيقاف' : 'تشغيل'}
                  </span>
                </div>
              </div>
            )
          ) : (
            /* Dedicated Video Frame Placeholder */
            <div className="relative inset-0 w-full h-full flex flex-col items-center justify-center p-4 text-center bg-black">
              <div className="relative">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#0066cc]/30 border-2 border-[#0066cc] flex items-center justify-center text-[#4da6ff] shadow-[0_0_30px_rgba(0,102,204,0.6)] group-hover:scale-110 transition-transform">
                  <Play className="w-7 h-7 sm:w-9 sm:h-9 fill-current -translate-x-0.5" />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Action Bar / Offer Section below Video */}
        {appConfig.offerDrawerEnabled && (
          <div className="mt-5 pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-right">
              <span className="text-xs font-black text-white flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-lime-400" />
                <span>عرض لفترة محدودة على جميع مسارات السوفت وير:</span>
              </span>
              <p className="text-[11px] text-gray-400 font-bold">
                استخدم كود الخصم <code className="text-lime-400 font-mono px-1 py-0.5 bg-black/40 rounded">{appConfig.offerCouponCode}</code> عند التسجيل
              </p>
            </div>

            <DiscountOfferButton
              topText={appConfig.offerTopDrawerText}
              bottomText={appConfig.offerBottomDrawerText}
              buttonText={appConfig.offerText}
              onClick={onOpenEnroll}
            />
          </div>
        )}

      </div>
    </section>
  );
};
