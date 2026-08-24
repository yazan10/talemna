import React from 'react';
import { CourseData, CurrencyCode } from '../types';
import { Check, ArrowLeft, BookOpen, Smartphone, Apple } from 'lucide-react';
import { formatPrice } from './CurrencyConverter';

interface CourseTileProps {
  course: CourseData;
  onOpenCheckout: (trackId: 'beginner' | 'advanced') => void;
  onOpenSyllabus: (course: CourseData) => void;
  currentCurrency: CurrencyCode;
}

export const BeginnerCourseTile: React.FC<CourseTileProps> = ({
  course,
  onOpenCheckout,
  onOpenSyllabus,
  currentCurrency,
}) => {
  const priceInfo = formatPrice(course.price, currentCurrency);
  const origPriceInfo = formatPrice(course.originalPrice, currentCurrency);

  return (
    <section
      id="beginner-course"
      className="w-full bg-[#f5f5f7] text-[#1d1d1f] py-16 md:py-24 border-b border-[#e0e0e0] select-none"
    >
      <div className="max-w-[1280px] mx-auto px-4 md:px-8">
        
        {/* Category Header */}
        <div className="text-center max-w-[800px] mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-[#ffffff] border border-[#d2d2d7] text-[#0066cc] text-[13px] font-bold px-3.5 py-1 rounded-full mb-3 shadow-xs">
            <span className="flex items-center gap-1">
              <Smartphone className="w-3.5 h-3.5 text-[#3DDC84]" />
              <Apple className="w-3.5 h-3.5 text-[#1d1d1f]" />
            </span>
            <span>مسار التأسيس السليم (Android & iOS)</span>
          </div>
          <h2 className="text-[30px] sm:text-[40px] font-bold text-[#1d1d1f] tracking-tight mb-3">
            {course.title}
          </h2>
          <p className="text-[17px] text-[#555555] font-bold leading-relaxed">
            {course.subtitle}
          </p>
        </div>

        {/* 2-Column Split Card */}
        <div className="bg-[#ffffff] border border-[#e0e0e0] rounded-[28px] p-6 sm:p-8 md:p-12 apple-product-shadow grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Details (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="text-[12px] font-bold uppercase tracking-wider text-[#0066cc] mb-2">
                انطلاقة من الصفر بدون تعقيد
              </div>
              <h3 className="text-[22px] sm:text-[24px] font-bold text-[#1d1d1f] mb-3">
                تعلم تفليش أشهر الهواتف بالأدوات الرسمية المجانية
              </h3>
              <p className="text-[15px] text-[#555555] font-bold leading-relaxed">
                ستتعلم خطوة بخطوة كيفية التعامل مع تعريفات الهواتف دون تعارض، أوضاع الإقلاع (Fastboot / Download / DFU)، تفليش سامسونج بـ Odin، وهواتف شاومي بـ Mi Flash، وأجهزة آبل بنظام iOS عبر 3uTools و iTunes.
              </p>
            </div>

            {/* Highlights */}
            <div className="space-y-2.5">
              {course.highlightFeatures.slice(0, 5).map((feat, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#0066cc]/10 border border-[#0066cc]/30 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-[#0066cc]" />
                  </div>
                  <span className="text-[14px] text-[#333333] font-bold leading-snug">
                    {feat}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <button
                onClick={() => onOpenSyllabus(course)}
                className="bg-[#f5f5f7] hover:bg-[#e5e5ea] text-[#1d1d1f] border border-[#d2d2d7] text-[14px] font-bold px-5 py-2.5 rounded-full transition-all apple-btn-active flex items-center gap-2"
              >
                <BookOpen className="w-4 h-4 text-[#0066cc]" />
                <span>استعرض مفردات دورة المبتدئين (48 درساً)</span>
              </button>
            </div>
          </div>

          {/* Pricing & Checkout Column (5 Cols) */}
          <div className="lg:col-span-5 bg-[#fafafc] border border-[#e0e0e0] rounded-[22px] p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[12px] font-bold bg-[#e5e5ea] text-[#555555] px-3 py-0.5 rounded-full">
                  استثمار التأسيس
                </span>
                <span className="text-[13px] text-[#86868b] line-through font-bold">
                  {origPriceInfo.formatted}
                </span>
              </div>

              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-[42px] font-bold text-[#1d1d1f] tracking-tight">
                  {priceInfo.formatted}
                </span>
                <span className="text-[13px] text-[#7a7a7a] font-bold">دفعة واحدة لمدى الحياة</span>
              </div>
              <p className="text-[13px] text-[#0066cc] font-bold">
                ✓ تشمل حزمة التعريفات الشاملة والفلاشات الأساسية
              </p>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-2 gap-3 py-2 border-y border-[#e0e0e0]">
              <div className="text-center p-3 bg-[#ffffff] rounded-[14px] border border-[#eeeeee]">
                <div className="text-[18px] font-bold text-[#1d1d1f]">32 ساعة</div>
                <div className="text-[11px] text-[#7a7a7a] font-bold">شرح عملي دقيق</div>
              </div>
              <div className="text-center p-3 bg-[#ffffff] rounded-[14px] border border-[#eeeeee]">
                <div className="text-[18px] font-bold text-[#1d1d1f]">48 درساً</div>
                <div className="text-[11px] text-[#7a7a7a] font-bold">فيديو تدريبي 4K</div>
              </div>
            </div>

            {/* Tools */}
            <div>
              <div className="text-[12px] font-bold text-[#7a7a7a] mb-2">
                البرامج المعتمدة في هذه الدورة:
              </div>
              <div className="flex flex-wrap gap-1.5">
                {course.featuredTools.map((t, i) => (
                  <span key={i} className="text-[11px] bg-[#ffffff] border border-[#d2d2d7] text-[#333333] px-2 py-0.5 rounded-md font-bold">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Action */}
            <button
              onClick={() => onOpenCheckout('beginner')}
              className="w-full bg-[#1d1d1f] hover:bg-[#333333] text-white text-[15px] font-bold py-3.5 px-6 rounded-full transition-all apple-btn-active flex items-center justify-center gap-2"
            >
              <span>اشترك في دورة المبتدئين</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
