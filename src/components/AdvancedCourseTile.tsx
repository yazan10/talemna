import React from 'react';
import { CourseData, CurrencyCode } from '../types';
import { Check, ArrowLeft, BookOpen, Terminal, Smartphone } from 'lucide-react';
import { formatPrice } from './CurrencyConverter';

interface AdvancedCourseTileProps {
  course: CourseData;
  onOpenCheckout: (trackId: 'advanced') => void;
  onOpenSyllabus: (course: CourseData) => void;
  currentCurrency: CurrencyCode;
}

export const AdvancedCourseTile: React.FC<AdvancedCourseTileProps> = ({
  course,
  onOpenCheckout,
  onOpenSyllabus,
  currentCurrency,
}) => {
  const priceInfo = formatPrice(course.price, currentCurrency);
  const origPriceInfo = formatPrice(course.originalPrice, currentCurrency);

  return (
    <section
      id="advanced-course"
      className="w-full bg-[#202022] text-[#f5f5f7] py-16 md:py-24 border-b border-[#333333] select-none"
    >
      <div className="max-w-[1280px] mx-auto px-4 md:px-8">
        
        {/* Category Header */}
        <div className="text-center max-w-[850px] mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-[#2a2a2c] border border-[#444444] text-[#2997ff] text-[13px] font-bold px-3.5 py-1 rounded-full mb-3">
            <Terminal className="w-3.5 h-3.5" />
            <span>مسار الاحتراف والبوكسات (Android & iOS)</span>
          </div>
          <h2 className="text-[30px] sm:text-[40px] font-bold text-white tracking-tight mb-3">
            {course.title}
          </h2>
          <p className="text-[17px] text-[#cccccc] font-bold leading-relaxed">
            {course.subtitle}
          </p>
        </div>

        {/* 2-Column Split Card */}
        <div className="bg-[#171718] border border-[#333333] rounded-[28px] p-6 sm:p-8 md:p-12 apple-product-shadow-dark grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Details (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="text-[12px] font-bold uppercase tracking-wider text-[#2997ff] mb-2">
                للتقنيين المتمرسين وأصحاب ورش الصيانة
              </div>
              <h3 className="text-[22px] sm:text-[24px] font-bold text-white mb-3">
                إتقان الـ Test Point و EDL 9008 وإصلاح الشبكة والسيريال
              </h3>
              <p className="text-[15px] text-[#cccccc] font-bold leading-relaxed">
                انتقل إلى أعلى مستوى تقني مع شرح معمق لواجهات UnlockTool, Chimera, EFT Pro, Pandora. تعلم حل أصعب الأعطال مثل موت الأجهزة، فقدان البيسباند، وتخطي أحدث حمايات أندرويد و iOS لعام 2026.
              </p>
            </div>

            {/* Highlights */}
            <div className="space-y-2.5">
              {course.highlightFeatures.slice(0, 5).map((feat, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#0066cc]/20 border border-[#2997ff]/40 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-[#2997ff]" />
                  </div>
                  <span className="text-[14px] text-[#e0e0e0] font-bold leading-snug">
                    {feat}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <button
                onClick={() => onOpenSyllabus(course)}
                className="bg-[#242426] hover:bg-[#2e2e30] text-white border border-[#444444] text-[14px] font-bold px-5 py-2.5 rounded-full transition-all apple-btn-active flex items-center gap-2"
              >
                <BookOpen className="w-4 h-4 text-[#2997ff]" />
                <span>استعرض مفردات الدورة المتقدمة (72 درساً)</span>
              </button>
            </div>
          </div>

          {/* Pricing & Action Column (5 Cols) */}
          <div className="lg:col-span-5 bg-[#1f1f21] border border-[#333333] rounded-[22px] p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[12px] font-bold bg-[#333333] text-[#cccccc] px-3 py-0.5 rounded-full">
                  المسار الاحترافي
                </span>
                <span className="text-[13px] text-[#86868b] line-through font-bold">
                  {origPriceInfo.formatted}
                </span>
              </div>

              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-[42px] font-bold text-white tracking-tight">
                  {priceInfo.formatted}
                </span>
                <span className="text-[13px] text-[#a1a1a6] font-bold">وصول دائم غير مقيد</span>
              </div>
              <p className="text-[13px] text-[#2997ff] font-bold">
                ✓ تشمل مكتبة ملفات QCN ومخططات الـ Test Point النادرة
              </p>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-2 gap-3 py-2 border-y border-[#333333]">
              <div className="text-center p-3 bg-[#171718] rounded-[14px]">
                <div className="text-[18px] font-bold text-white">45 ساعة</div>
                <div className="text-[11px] text-[#86868b] font-bold">تطبيقات بوكسات حية</div>
              </div>
              <div className="text-center p-3 bg-[#171718] rounded-[14px]">
                <div className="text-[18px] font-bold text-white">72 درساً</div>
                <div className="text-[11px] text-[#86868b] font-bold">معالجات كوالكوم & MTK</div>
              </div>
            </div>

            {/* Tools */}
            <div>
              <div className="text-[12px] font-bold text-[#86868b] mb-2">
                البوكسات المشروحة في هذا المسار:
              </div>
              <div className="flex flex-wrap gap-1.5">
                {course.featuredTools.map((t, i) => (
                  <span key={i} className="text-[11px] bg-[#171718] border border-[#333333] text-[#e0e0e0] px-2 py-0.5 rounded-md font-bold">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Action */}
            <button
              onClick={() => onOpenCheckout('advanced')}
              className="w-full bg-[#0066cc] hover:bg-[#0071e3] text-white text-[15px] font-bold py-3.5 px-6 rounded-full transition-all apple-btn-active shadow-md flex items-center justify-center gap-2"
            >
              <span>اشترك في الدورة المتقدمة</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
