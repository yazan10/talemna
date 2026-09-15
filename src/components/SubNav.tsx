import React from 'react';
import { CourseTier, PlatformCategory, CurrencyCode } from '../types';
import { COURSES } from '../data/coursesData';
import { ArrowLeft, Smartphone, Apple, Flame, Sparkles } from 'lucide-react';
import { formatPrice } from './CurrencyConverter';

interface SubNavProps {
  activeCourseId: CourseTier;
  onSelectTrack: (trackId: CourseTier) => void;
  onOpenCheckout: (trackId?: CourseTier) => void;
  platformFilter: PlatformCategory;
  onSelectPlatform: (p: PlatformCategory) => void;
  currentCurrency: CurrencyCode;
}

export const SubNav: React.FC<SubNavProps> = ({
  activeCourseId,
  onSelectTrack,
  onOpenCheckout,
  platformFilter,
  onSelectPlatform,
  currentCurrency,
}) => {
  const currentCourse = COURSES.find(c => c.id === activeCourseId) || COURSES[1] || COURSES[0];
  const priceInfo = formatPrice(currentCourse.price, currentCurrency);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="sticky top-[56px] z-40 w-full frosted-glass border-b border-[#e0e0e0] select-none shadow-xs overflow-x-auto no-scrollbar">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 h-[48px] flex items-center justify-between gap-3">
        
        {/* Left: Platform quick filters (Android vs HyperOS vs iOS vs All) */}
        <div className="flex items-center gap-1 bg-[#e5e5ea] p-1 rounded-full border border-[#d2d2d7]">
          <button
            onClick={() => onSelectPlatform('all')}
            className={`px-2.5 py-0.5 rounded-full text-[11px] sm:text-[12px] font-bold transition-all apple-btn-active ${
              platformFilter === 'all'
                ? 'bg-[#ffffff] text-[#1d1d1f] shadow-xs'
                : 'text-[#555555] hover:text-[#1d1d1f]'
            }`}
          >
            جميع الأنظمة
          </button>
          <button
            onClick={() => onSelectPlatform('android')}
            className={`flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] sm:text-[12px] font-bold transition-all apple-btn-active ${
              platformFilter === 'android'
                ? 'bg-[#3DDC84] text-[#003918] shadow-xs'
                : 'text-[#555555] hover:text-[#1d1d1f]'
            }`}
          >
            <Smartphone className="w-3 h-3" />
            <span>Android</span>
          </button>
          <button
            onClick={() => onSelectPlatform('hyperos')}
            className={`flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] sm:text-[12px] font-bold transition-all apple-btn-active ${
              platformFilter === 'hyperos'
                ? 'bg-[#ff6900] text-white shadow-xs'
                : 'text-[#555555] hover:text-[#1d1d1f]'
            }`}
          >
            <Flame className="w-3 h-3" />
            <span>HyperOS</span>
          </button>
          <button
            onClick={() => {
              onSelectPlatform('ios');
              onSelectTrack('icloud-unlock');
            }}
            className={`flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] sm:text-[12px] font-bold transition-all apple-btn-active ${
              platformFilter === 'ios'
                ? 'bg-[#1d1d1f] text-white shadow-xs'
                : 'text-[#555555] hover:text-[#1d1d1f]'
            }`}
          >
            <Apple className="w-3 h-3 text-[#ff375f]" />
            <span>iOS (الآيكلاود)</span>
          </button>
        </div>

        {/* Center: Course Title Pill */}
        <div className="hidden lg:flex items-center gap-2 text-[12px] text-[#555555]">
          <span className={`px-2.5 py-0.5 rounded-md font-bold ${
            currentCourse.id === 'icloud-unlock'
              ? 'bg-[#ff375f]/15 text-[#e11d48]'
              : 'bg-[#0066cc]/10 text-[#0066cc]'
          }`}>
            {currentCourse.id === 'icloud-unlock'
              ? '18 ساعة تدريبية • 6 أيام مكثفة • تخطي وحماية قانونية وأخطاء ريستور'
              : `${currentCourse.durationHours} ساعة تدريبية • ${currentCourse.lecturesCount} محاضرة • ${currentCourse.weeksCount} أسابيع`}
          </span>
          <span className="font-bold text-[#1d1d1f]">
            {currentCourse.trainingMethod}
          </span>
        </div>

        {/* Right: Price & Quick Action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="text-left md:text-right flex items-baseline gap-1.5">
            <span className="text-[11px] text-[#7a7a7a] hidden sm:inline font-bold">السعر:</span>
            <span className={`text-[15px] sm:text-[16px] font-bold ${currentCourse.id === 'icloud-unlock' ? 'text-[#e11d48]' : 'text-[#0066cc]'}`}>
              {priceInfo.formatted}
            </span>
          </div>

          <button
            onClick={() => onOpenCheckout(currentCourse.id)}
            className={`text-white text-[12px] font-bold px-3.5 py-1 rounded-full transition-all apple-btn-active flex items-center gap-1 shadow-xs ${
              currentCourse.id === 'icloud-unlock'
                ? 'bg-[#ff375f] hover:bg-[#e11d48]'
                : 'bg-[#0066cc] hover:bg-[#0071e3]'
            }`}
          >
            <span>التسجيل المباشر</span>
            <ArrowLeft className="w-3 h-3" />
          </button>
        </div>

      </div>
    </div>
  );
};
