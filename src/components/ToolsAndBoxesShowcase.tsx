import React from 'react';
import { SOFTWARE_TOOLS } from '../data/coursesData';
import { CourseTier, CurrencyCode } from '../types';
import { Wrench, CheckCircle2, ArrowLeft, Cpu, Smartphone, Apple, Flame, Cloud, Download } from 'lucide-react';
import { formatPrice } from './CurrencyConverter';

interface ToolsShowcaseProps {
  onSelectTrack: (trackId: CourseTier) => void;
  onOpenCheckout: (trackId: CourseTier) => void;
  onOpenDownloads?: () => void;
  currentCurrency: CurrencyCode;
}

export const ToolsAndBoxesShowcase: React.FC<ToolsShowcaseProps> = ({
  onOpenCheckout,
  onOpenDownloads,
  currentCurrency,
}) => {
  const priceInfo = formatPrice(600, currentCurrency);

  return (
    <section id="tools-section" className="w-full bg-[#fbfbfd] py-16 md:py-20 border-b border-[#e0e0e0] select-none">
      <div className="max-w-[1140px] mx-auto px-4 md:px-8">
        
        {/* Header */}
        <div className="text-center max-w-[850px] mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 bg-[#f5f5f7] border border-[#e0e0e0] text-[#0066cc] text-[13px] font-bold px-3.5 py-1 rounded-full mb-3">
            <Cpu className="w-3.5 h-3.5" />
            <span>الأدوات والبرامج الاحترافية المشمولة</span>
          </div>
          <h2 className="scroll-reveal edge-blur-x text-[26px] sm:text-[36px] font-bold text-[#1d1d1f] tracking-tight mb-3">
            برامج وأدوات الصيانة التي ستتقن استخدامها
          </h2>
          <p className="text-[14px] sm:text-[17px] text-[#555555] font-bold leading-relaxed mb-4">
            ستتعلم تثبيت وإعداد برامج الفحص والتشخيص على جهاز الكمبيوتر الخاص بك (Windows / Mac) للتعامل السليم مع كافة الأجهزة.
          </p>

          {onOpenDownloads && (
            <button
              onClick={onOpenDownloads}
              className="inline-flex items-center gap-2 bg-[#0066cc]/10 hover:bg-[#0066cc]/15 text-[#0066cc] border border-[#0066cc]/30 px-4 py-2 rounded-full font-bold text-[12.5px] transition-all apple-btn-active"
            >
              <Download className="w-4 h-4" />
              <span>انتقل إلى مركز تحميل الأدوات والتعريفات الرسمية</span>
            </button>
          )}
        </div>

        {/* Tools Cards: Desktop Grid vs Mobile Compact Table */}
        
        {/* Desktop Grid */}
        <div className="hidden md:grid md:grid-cols-2 gap-6">
          {SOFTWARE_TOOLS.map((tool) => (
            <div
              key={tool.id}
              className="bg-white border border-[#e5e5ea] rounded-[24px] p-6 sm:p-7 shadow-sm flex flex-col justify-between apple-card-hover"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-mono bg-[#f0f7ff] text-[#0066cc] border border-[#b3d7ff] px-2.5 py-0.5 rounded-full font-bold">
                    {tool.name}
                  </span>
                  <span className="text-[11px] text-[#1d1d1f] bg-[#f5f5f7] px-2.5 py-0.5 rounded-full font-bold flex items-center gap-1">
                    {tool.platform === 'ios' && <Apple className="w-3 h-3 text-[#1d1d1f]" />}
                    {tool.platform === 'all' && <Smartphone className="w-3 h-3 text-[#3DDC84]" />}
                    <span>{tool.category}</span>
                  </span>
                </div>

                <h3 className="text-[18px] font-bold text-[#1d1d1f] mb-2">
                  {tool.arabicName}
                </h3>

                <p className="text-[13px] text-[#555555] font-bold leading-relaxed mb-4">
                  {tool.description}
                </p>

                <div className="bg-[#f8f9fa] p-3 rounded-xl border border-[#e9ecef] mb-3">
                  <div className="text-[11px] text-[#7a7a7a] font-bold mb-1">الاستخدام العملي في الصيانة:</div>
                  <div className="text-[12px] text-[#1d1d1f] font-bold leading-snug">
                    {tool.useCase}
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-[#f0f0f2] flex items-center justify-between text-[11px] text-[#86868b] font-bold">
                <span>المعالجات: {tool.supportedCPUs.slice(0, 2).join(' • ')}</span>
                <span className="text-[#30d158]">مشروح عملياً بالكامل ✓</span>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Compact Tools Table */}
        <div className="block md:hidden overflow-hidden rounded-2xl border border-[#e5e5ea] bg-white shadow-sm">
          <div className="p-3 bg-[#1c1c1e] text-white flex items-center justify-between">
            <span className="text-[12px] font-bold">برامج وأدوات الصيانة ({SOFTWARE_TOOLS.length})</span>
            <span className="text-[10px] bg-[#0066cc]/30 text-[#2997ff] px-2 py-0.5 rounded-full font-bold">
              مرفقة مجاناً
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-right text-[11px] border-collapse min-w-[420px]">
              <thead>
                <tr className="bg-[#f5f5f7] text-[#555555] font-bold border-b border-[#e5e5ea]">
                  <th className="py-2.5 px-3">الأداة / البرنامج</th>
                  <th className="py-2.5 px-3">الاستخدام العملي</th>
                  <th className="py-2.5 px-3">المعالجات المدعومة</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e5e5ea]">
                {SOFTWARE_TOOLS.map((tool, idx) => (
                  <tr key={tool.id} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#fafafa]'}>
                    <td className="py-2.5 px-3 align-top">
                      <div className="font-extrabold text-[#1d1d1f] text-[12px]">{tool.arabicName}</div>
                      <div className="font-mono text-[#0066cc] text-[10px]">{tool.name}</div>
                      <span className="text-[9px] bg-[#f0f0f2] text-[#555555] px-1.5 py-0.2 rounded inline-block mt-0.5">
                        {tool.category}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 align-top text-[#333333] font-bold text-[10.5px] leading-snug">
                      {tool.useCase}
                    </td>
                    <td className="py-2.5 px-3 align-top text-[#666666] font-bold text-[10px]">
                      {tool.supportedCPUs.join(' • ')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Bottom Banner */}
        <div className="mt-10 bg-gradient-to-r from-[#0066cc] to-[#0052a3] text-white p-6 sm:p-8 rounded-[24px] flex flex-col sm:flex-row items-center justify-between gap-6 shadow-lg">
          <div>
            <h3 className="text-[18px] sm:text-[20px] font-bold mb-1">
              جاهز لتجهيز ورشتك وبدء التعلم العملي؟
            </h3>
            <p className="text-[13px] text-[#d6e8ff] font-bold">
              احصل على كامل ملفات التعريفات والبرامج وشروحات التثبيت فور اشتراكك في الدورة.
            </p>
          </div>

          <button
            onClick={() => onOpenCheckout('fundamentals')}
            className="bg-white hover:bg-[#f5f5f7] text-[#0066cc] text-[13px] font-bold px-6 py-3 rounded-full transition-all apple-btn-active shrink-0 shadow-sm flex items-center gap-1.5"
          >
            <span>سجل في الدورة ({priceInfo.formatted})</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
