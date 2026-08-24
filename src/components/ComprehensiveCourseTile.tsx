import React from 'react';
import { CourseData, CurrencyCode, CONTACT_INFO } from '../types';
import { Check, ArrowLeft, BookOpen, Star, Sparkles, MessageCircle } from 'lucide-react';
import { formatPrice } from './CurrencyConverter';

interface ComprehensiveCourseTileProps {
  course: CourseData;
  onOpenCheckout: (trackId: 'comprehensive') => void;
  onOpenSyllabus: (course: CourseData) => void;
  currentCurrency: CurrencyCode;
}

export const ComprehensiveCourseTile: React.FC<ComprehensiveCourseTileProps> = ({
  course,
  onOpenCheckout,
  onOpenSyllabus,
  currentCurrency,
}) => {
  const priceInfo = formatPrice(course.price, currentCurrency);
  const origPriceInfo = formatPrice(course.originalPrice, currentCurrency);

  return (
    <section
      id="comprehensive-course"
      className="w-full bg-[#272729] text-[#f5f5f7] py-16 md:py-24 border-b border-[#3a3a3c] select-none"
    >
      <div className="max-w-[1280px] mx-auto px-4 md:px-8">
        
        {/* Apple Style Top Category Eyebrow */}
        <div className="text-center mb-4">
          <span className="inline-flex items-center gap-1.5 bg-[#0066cc]/20 border border-[#2997ff]/30 text-[#2997ff] text-[13px] font-bold px-3.5 py-1 rounded-full">
            <Sparkles className="w-3.5 h-3.5" />
            <span>الباقة الأكثر شمولاً وتوفيراً (Android & iOS)</span>
          </span>
        </div>

        {/* Heading & Subtitle */}
        <div className="text-center max-w-[850px] mx-auto mb-12">
          <h2 className="text-[32px] sm:text-[42px] font-bold text-white tracking-tight mb-3">
            {course.title}
          </h2>
          <p className="text-[17px] sm:text-[19px] text-[#cccccc] font-bold leading-relaxed">
            {course.subtitle}
          </p>
        </div>

        {/* Main 2-Column Showcase Card */}
        <div className="bg-[#1d1d1f] border border-[#3a3a3c] rounded-[28px] p-6 sm:p-8 md:p-12 apple-product-shadow-dark grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Left Column: What's Included & Highlights (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="text-[12px] font-bold uppercase tracking-wider text-[#2997ff] mb-2">
                محتوى تدريبي استثنائي وشامل
              </div>
              <h3 className="text-[22px] sm:text-[26px] font-bold text-white mb-4">
                تغطي جميع مهارات صيانة السوفت وير من الألف إلى الياء
              </h3>
              <p className="text-[15px] text-[#cccccc] font-bold leading-relaxed">
                تحصل على محتوى دورة المبتدئين بالكامل بالإضافة إلى أسرار الدورة المتقدمة، مع شرح تفصيلي لأحدث أجهزة سامسونج، شاومي، أوبو، فيفو، وأجهزة آبل بنظام iOS.
              </p>
            </div>

            {/* Feature Checklist */}
            <div className="space-y-3 pt-2">
              {course.highlightFeatures.slice(0, 6).map((feat, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#0066cc]/20 border border-[#2997ff]/40 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-[#2997ff]" />
                  </div>
                  <span className="text-[14px] sm:text-[15px] text-[#e0e0e0] font-bold leading-snug">
                    {feat}
                  </span>
                </div>
              ))}
            </div>

            {/* Direct WhatsApp VIP Support Callout */}
            <div className="bg-[#242426] border border-[#333333] p-4 rounded-[18px] flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#25D366]/20 border border-[#25D366]/40 flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5 text-[#25D366]" />
                </div>
                <div>
                  <div className="text-[14px] font-bold text-white">دعم فني VIP مباشر عبر واتساب</div>
                  <div className="text-[12px] text-[#999999] font-bold">{CONTACT_INFO.whatsappDisplay}</div>
                </div>
              </div>
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="bg-[#25D366] hover:bg-[#20bd5a] text-white text-[12px] font-bold px-3 py-1.5 rounded-full transition-all apple-btn-active shrink-0"
              >
                استفسر الآن
              </a>
            </div>

            {/* Action Buttons inside left */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => onOpenSyllabus(course)}
                className="bg-[#2a2a2c] hover:bg-[#333333] text-white border border-[#444444] text-[14px] font-bold px-5 py-2.5 rounded-full transition-all apple-btn-active flex items-center gap-2"
              >
                <BookOpen className="w-4 h-4 text-[#2997ff]" />
                <span>استعرض مفردات المنهاج كاملاً (120 درساً)</span>
              </button>
            </div>
          </div>

          {/* Right Column: Pricing Box & Included Tools (5 Cols) */}
          <div className="lg:col-span-5 bg-[#252527] border border-[#3a3a3c] rounded-[22px] p-6 sm:p-8 flex flex-col justify-between space-y-6">
            
            {/* Price Badge */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[12px] font-bold bg-[#ff9f0a]/20 text-[#ff9f0a] border border-[#ff9f0a]/30 px-3 py-0.5 rounded-full">
                  عرض التوفير الأكبر
                </span>
                <span className="text-[13px] text-[#999999] line-through font-bold">
                  {origPriceInfo.formatted}
                </span>
              </div>

              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-[44px] sm:text-[50px] font-bold text-white tracking-tight">
                  {priceInfo.formatted}
                </span>
                <span className="text-[14px] text-[#a1a1a6] font-bold">وصول كامل مدى الحياة</span>
              </div>

              <p className="text-[13px] text-[#2997ff] font-bold">
                ✓ تشمل قروب الدعم الفني VIP + سيرفر الفلاشات الحصري
              </p>
            </div>

            {/* Course Metrics */}
            <div className="grid grid-cols-2 gap-3 py-2 border-y border-[#3a3a3c]">
              <div className="text-center p-3 bg-[#1d1d1f] rounded-[14px]">
                <div className="text-[20px] font-bold text-white">85+ ساعة</div>
                <div className="text-[11px] text-[#86868b] font-bold">مدة الفيديو التدريبي</div>
              </div>
              <div className="text-center p-3 bg-[#1d1d1f] rounded-[14px]">
                <div className="text-[20px] font-bold text-white">120 درساً</div>
                <div className="text-[11px] text-[#86868b] font-bold">تطبيقات عملية حية</div>
              </div>
            </div>

            {/* Tools Covered */}
            <div>
              <div className="text-[12px] font-bold text-[#a1a1a6] mb-2.5">
                أهم البوكسات والأدوات المشروحة في هذه الباقة:
              </div>
              <div className="flex flex-wrap gap-1.5">
                {course.featuredTools.map((tool, idx) => (
                  <span
                    key={idx}
                    className="text-[12px] bg-[#1d1d1f] border border-[#444444] text-[#e0e0e0] px-2.5 py-1 rounded-lg font-bold"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA Button */}
            <button
              onClick={() => onOpenCheckout('comprehensive')}
              className="w-full bg-[#0066cc] hover:bg-[#0071e3] text-white text-[16px] font-bold py-3.5 px-6 rounded-full transition-all apple-btn-active shadow-lg flex items-center justify-center gap-2"
            >
              <span>اشترك في الباقة الشاملة الآن</span>
              <ArrowLeft className="w-4 h-4" />
            </button>

          </div>

        </div>

      </div>
    </section>
  );
};
