import React, { useEffect, useRef } from 'react';
import { Home, Tv, RotateCcw, AlertTriangle, Radio } from 'lucide-react';
import { WalkingCharacter } from './WalkingCharacter';

interface NotFoundScreenProps {
  onGoHome: () => void;
}

export const NotFoundScreen: React.FC<NotFoundScreenProps> = ({ onGoHome }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Generate realistic CRT static noise
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = 320);
    let height = (canvas.height = 240);

    const renderStatic = () => {
      const imgData = ctx.createImageData(width, height);
      const buffer = new Uint32Array(imgData.data.buffer);
      const len = buffer.length;

      for (let i = 0; i < len; i++) {
        // Random grayscale noise with occasional colored artifacts
        const val = Math.random() < 0.98 ? (Math.random() * 255) | 0 : 255;
        buffer[i] = (255 << 24) | (val << 16) | (val << 8) | val;
      }

      ctx.putImageData(imgData, 0, 0);
      animationFrameId = requestAnimationFrame(renderStatic);
    };

    renderStatic();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div
      className="min-h-screen bg-[#07090e] text-white flex flex-col items-center justify-center p-4 sm:p-6 font-['IBM_Plex_Sans_Arabic'] font-bold select-none relative overflow-hidden"
      dir="rtl"
    >
      {/* Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-xl w-full flex flex-col items-center text-center space-y-6">
        
        {/* Retro TV Cabinet Frame */}
        <div className="relative bg-[#161922] p-5 sm:p-7 rounded-[32px] border-4 border-[#2d3244] shadow-[0_20px_60px_rgba(0,0,0,0.8),inset_0_2px_4px_rgba(255,255,255,0.1)] w-full max-w-md">
          {/* TV Screen Container */}
          <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-black border-2 border-[#1a1d27] shadow-[inset_0_0_40px_rgba(0,0,0,0.9)] flex items-center justify-center">
            
            {/* White Noise Static Canvas */}
            <canvas
              ref={canvasRef}
              className="absolute inset-0 w-full h-full object-cover opacity-80 mix-blend-screen pointer-events-none"
            />

            {/* Scanlines Effect */}
            <div
              className="absolute inset-0 pointer-events-none opacity-40"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0, 0, 0, 0.8) 3px, rgba(0, 0, 0, 0.8) 4px)',
              }}
            />

            {/* CRT Glass Reflection & Vignette */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_50%,rgba(0,0,0,0.7)_100%)] pointer-events-none" />

            {/* NO SIGNAL Glitch Text */}
            <div className="relative z-10 flex flex-col items-center justify-center space-y-2 bg-black/60 backdrop-blur-xs px-6 py-3 rounded-xl border border-white/20">
              <div className="flex items-center gap-2 text-red-400 font-mono text-xs font-black tracking-widest uppercase animate-pulse">
                <Radio className="w-4 h-4 animate-spin" />
                <span>NO SIGNAL • 404</span>
              </div>
              <span className="text-2xl sm:text-3xl font-black font-mono tracking-wider text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]">
                انقطع البث
              </span>
              <span className="text-[11px] text-gray-300 font-mono">CH 404 - NOT FOUND</span>
            </div>

            {/* VHS OSD Bar */}
            <div className="absolute top-3 left-3 text-[10px] font-mono text-emerald-400 font-bold tracking-widest opacity-80">
              AUTO-TUNE: FAILED
            </div>
          </div>

          {/* TV Front Panel Controls (Vintage knobs decoration) */}
          <div className="flex items-center justify-between pt-4 px-2 text-gray-400">
            <div className="flex items-center gap-1.5 text-xs font-mono">
              <Tv className="w-4 h-4 text-[#0066cc]" />
              <span className="text-gray-300 font-bold">YAZAN-VISION CRT</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80 animate-ping" />
              <div className="w-4 h-4 rounded-full border border-gray-600 bg-gray-800" />
              <div className="w-5 h-5 rounded-full border border-gray-600 bg-gray-800 flex items-center justify-center text-[8px] font-mono">
                VOL
              </div>
            </div>
          </div>
        </div>

        {/* Walking Character — searching for the lost page */}
        <div className="flex justify-center -mb-4 sm:-mb-6">
          <WalkingCharacter />
        </div>

        {/* Informative Text */}
        <div className="space-y-2 max-w-sm mx-auto">
          <h2 className="text-2xl font-black text-white">404 - الصفحة غير موجودة</h2>
          <p className="text-sm text-gray-400 leading-relaxed font-bold">
            يبدو أن الرابط الذي طلبته غير موجود أو تم تغيير مساره، أو أنك تحاول الوصول لقناة غير مبرمجة.
          </p>
        </div>

        {/* Action Button */}
        <div>
          <button
            onClick={onGoHome}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#0066cc] hover:bg-[#0052a3] text-white rounded-2xl font-bold shadow-lg shadow-blue-500/25 transition-all transform hover:-translate-y-0.5 active:translate-y-0 text-sm"
          >
            <Home className="w-4 h-4" />
            <span>العودة إلى المنصة الرئيسية</span>
          </button>
        </div>
      </div>
    </div>
  );
};
