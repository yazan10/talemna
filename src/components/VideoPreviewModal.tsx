import React, { useState } from 'react';
import { X, Play, Shield, Terminal, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { CourseTier } from '../types';

interface VideoPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenCheckout: (trackId: CourseTier) => void;
}

export const VideoPreviewModal: React.FC<VideoPreviewModalProps> = ({
  isOpen,
  onClose,
  onOpenCheckout,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 select-none">
      <div className="bg-[#1d1d1f] text-white rounded-[24px] max-w-[850px] w-full border border-[#333333] shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 my-auto">
        
        {/* Modal Header */}
        <div className="bg-[#272729] px-6 py-4 flex items-center justify-between border-b border-[#333333]">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-[#2997ff]" />
            <span className="font-bold text-[15px] text-white">
              معاينة بيئة التدريب العملي والتطبيقات المباشرة
            </span>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#333333] hover:bg-[#444444] flex items-center justify-center text-[#cccccc] hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Video Canvas Simulation */}
        <div className="relative aspect-video bg-[#000000] flex items-center justify-center overflow-hidden border-b border-[#333333]">
          {!isPlaying ? (
            <div className="relative w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-t from-black via-zinc-950 to-zinc-900">
              
              {/* Play Button Trigger */}
              <button
                onClick={() => setIsPlaying(true)}
                className="w-20 h-20 rounded-full bg-[#0066cc] hover:bg-[#0071e3] text-white flex items-center justify-center shadow-2xl transition-transform hover:scale-110 mb-4 group apple-btn-active"
              >
                <Play className="w-8 h-8 fill-current ml-1" />
              </button>

              <h4 className="text-[20px] md:text-[24px] font-bold text-white mb-2">
                شاهد كيف يتم شرح تفليش وتخطي حماية FRP عبر UnlockTool
              </h4>
              <p className="text-[14px] text-[#cccccc] max-w-[500px]">
                شرح عملي دقيق 4K على جهاز سامسونج حقيقي مع فحص البوتلودر ومنافذ الـ COM
              </p>

              <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[12px] text-[#2997ff] font-bold border border-[#333333]">
                مدة المعاينة: 3 دقائق
              </div>
            </div>
          ) : (
            <div className="w-full h-full bg-[#111113] p-6 flex flex-col justify-between text-right">
              {/* Interactive Video Playback Simulation */}
              <div className="flex items-center justify-between text-[12px] text-[#7a7a7a]">
                <span>الدرس العملي 14: تخطي حماية سامسونج 2025 Test Mode</span>
                <span className="text-[#2997ff] font-mono">01:45 / 03:20</span>
              </div>

              <div className="my-auto space-y-4 max-w-[650px] mx-auto text-center">
                <div className="inline-block bg-[#0066cc]/20 text-[#2997ff] border border-[#2997ff]/40 px-3 py-1 rounded-full text-[13px] font-bold">
                  ✓ تم توصيل الهاتف في وضع Samsung Modem Port
                </div>
                <div className="font-mono text-[13px] text-emerald-400 bg-black/70 p-4 rounded-[12px] border border-emerald-900/50 text-left dir-ltr">
                  &gt; Sending payload to device... OK<br/>
                  &gt; Reading device security bit: B3 (Bit 3)... OK<br/>
                  &gt; Exploiting Test Mode (*#0*#)... SUCCESS<br/>
                  &gt; Authorizing ADB shell RSA key... ACCEPTED<br/>
                  &gt; Removing FRP user locks... DONE (Rebooting)
                </div>
                <div className="text-[14px] text-white font-bold">
                  تم تجاوز الحساب بالكامل بنجاح في 18 ثانية دون أخطاء!
                </div>
              </div>

              {/* Fake Progress Bar */}
              <div className="w-full bg-[#333333] h-1.5 rounded-full overflow-hidden">
                <div className="bg-[#0066cc] h-full w-1/2"></div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Bottom CTA */}
        <div className="p-6 bg-[#252527] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-[14px] text-[#cccccc]">
            <CheckCircle2 className="w-4 h-4 text-[#2997ff]" />
            <span>جميع الدروس تشرح خطوات العمل الفعلي بالتفصيل</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="text-[14px] font-bold text-[#cccccc] hover:text-white px-4 py-2"
            >
              إغلاق
            </button>

            <button
              onClick={() => {
                onClose();
                onOpenCheckout('comprehensive');
              }}
              className="bg-[#0066cc] hover:bg-[#0071e3] text-white text-[14px] font-bold px-6 py-2.5 rounded-full transition-all apple-btn-active flex items-center gap-1.5"
            >
              <span>اشترك في الدورة الشاملة ($119)</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
