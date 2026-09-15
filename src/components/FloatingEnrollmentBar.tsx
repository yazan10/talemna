import React from 'react';
import { CourseTier, CurrencyCode } from '../types';
import { COURSES } from '../data/coursesData';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { formatPrice } from './CurrencyConverter';

interface FloatingEnrollmentBarProps {
  activeTrack: CourseTier;
  onOpenCheckout: (trackId?: CourseTier) => void;
  currentCurrency: CurrencyCode;
}

export const FloatingEnrollmentBar: React.FC<FloatingEnrollmentBarProps> = ({
  activeTrack,
  onOpenCheckout,
  currentCurrency,
}) => {
  const currentCourse = COURSES.find(c => c.id === activeTrack) || COURSES[1] || COURSES[0];
  const priceInfo = formatPrice(currentCourse.price, currentCurrency);
  const origPriceInfo = formatPrice(currentCourse.originalPrice, currentCurrency);

  return (
    <div className="hidden md:block fixed bottom-0 left-0 right-0 z-30 frosted-glass border-t border-[#e0e0e0] px-4 md:px-8 py-2.5 select-none transition-all shadow-lg">
      <div className="max-w-[1140px] mx-auto flex items-center justify-between gap-4">
        
        {/* Course Info */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <span className={`text-[11px] font-bold px-2.5 py-1 rounded-md text-white ${
              currentCourse.id === 'icloud-unlock'
                ? 'bg-[#ff375f]'
                : currentCourse.id === 'comprehensive'
                ? 'bg-[#1d1d1f]'
                : currentCourse.id === 'mdm-unlock'
                ? 'bg-[#7e22ce]'
                : currentCourse.id === 'server-unlock'
                ? 'bg-[#0284c7]'
                : currentCourse.id === 'network-unlock'
                ? 'bg-[#0a2540]'
                : 'bg-[#0066cc]'
            }`}>
              {currentCourse.id === 'icloud-unlock'
                ? 'آيكلاود وقفل الشاشة 🍏'
                : currentCourse.id === 'comprehensive'
                ? 'الدورة الشاملة'
                : currentCourse.id === 'mdm-unlock'
                ? 'قفل MDM'
                : currentCourse.id === 'server-unlock'
                ? 'سيرفرات الفك'
                : currentCourse.id === 'network-unlock'
                ? 'فك الشبكات'
                : 'دورة الأساسيات'}
            </span>
          </div>
          <div>
            <div className="text-[13px] md:text-[14px] font-bold text-[#1d1d1f] line-clamp-1">
              {currentCourse.title}
            </div>
            <div className="text-[11px] text-[#7a7a7a] font-bold">
              {currentCourse.id === 'icloud-unlock'
                ? '18 ساعة تدريبية • 6 أيام مكثفة • iPhone & iPad'
                : currentCourse.id === 'server-unlock'
                ? '3 ساعات تدريبية • يومان (90 دقيقة لكل محاضرة)'
                : `${currentCourse.durationHours} ساعة تدريبية • ${currentCourse.lecturesCount} محاضرة • ${currentCourse.weeksCount} أسابيع`}
            </div>
          </div>
        </div>

        {/* Price & Action Button */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="text-left md:text-right">
            <span className={`text-[18px] md:text-[20px] font-bold ${currentCourse.id === 'icloud-unlock' ? 'text-[#ff375f]' : 'text-[#0066cc]'}`}>
              {priceInfo.formatted}
            </span>
            <span className="hidden md:inline-block text-[12px] text-[#7a7a7a] line-through mr-1.5 font-bold">
              {origPriceInfo.formatted}
            </span>
          </div>

          <button
            onClick={() => onOpenCheckout(currentCourse.id)}
            className={`text-white text-[12px] md:text-[13px] font-bold px-4 md:px-5 py-2 rounded-full transition-all apple-btn-active shadow-sm flex items-center gap-1 ${
              currentCourse.id === 'icloud-unlock'
                ? 'bg-[#ff375f] hover:bg-[#e11d48]'
                : 'bg-[#0066cc] hover:bg-[#0071e3]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-[#ff9f0a]" />
            <span>سجل الآن</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
};
