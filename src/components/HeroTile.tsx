import React, { useState } from 'react';
import { CourseTier, CurrencyCode, PlatformCategory, CONTACT_INFO } from '../types';
import { COURSES } from '../data/coursesData';
import { formatPrice, formatSavings } from './CurrencyConverter';
import { SignalBarsIcon } from './SignalBarsIcon';
import { ScrollFadeBlur, ScrollTypingText } from './ScrollAnimatedText';
import { RevealText } from './RevealText';
import {
  Sparkles,
  CheckCircle2,
  Clock,
  Calendar,
  Layers,
  Award,
  ShieldCheck,
  Play,
  ArrowLeft,
  Smartphone,
  Apple,
  Flame,
  Wrench,
  Cpu,
  Star,
  ChevronLeft
} from 'lucide-react';

interface HeroTileProps {
  onSelectTrack: (trackId: CourseTier) => void;
  onOpenCheckout: (trackId: CourseTier) => void;
  onOpenVideoPreview: () => void;
  onOpenConsultation: () => void;
  onOpenCustomOrder: () => void;
  currentCurrency: CurrencyCode;
  platformFilter: PlatformCategory;
  onSelectPlatform: (p: PlatformCategory) => void;
}

export const HeroTile: React.FC<HeroTileProps> = ({
  onSelectTrack,
  onOpenCheckout,
  onOpenVideoPreview,
  onOpenConsultation,
  currentCurrency,
}) => {
  const [activeCourseTier, setActiveCourseTier] = useState<CourseTier>('comprehensive');

  const selectedCourse = COURSES.find(c => c.id === activeCourseTier) || COURSES[1] || COURSES[0];
  const priceInfo = formatPrice(selectedCourse.price, currentCurrency);
  const origPriceInfo = formatPrice(selectedCourse.originalPrice, currentCurrency);
  const savingsText = formatSavings(selectedCourse.originalPrice, selectedCourse.price, currentCurrency);

  const fundamentalsCourse = COURSES.find(c => c.id === 'fundamentals') || COURSES[1] || COURSES[0];
  const comprehensiveCourse = COURSES.find(c => c.id === 'comprehensive') || COURSES[0];

  const fundPriceInfo = formatPrice(fundamentalsCourse.price, currentCurrency);
  const compPriceInfo = formatPrice(comprehensiveCourse.price, currentCurrency);
  const compOrigInfo = formatPrice(comprehensiveCourse.originalPrice, currentCurrency);

  const handleSelectTier = (tier: CourseTier) => {
    setActiveCourseTier(tier);
    onSelectTrack(tier);
  };

  return (
    <section id="hero" className="w-full bg-[#ffffff] pt-6 sm:pt-12 pb-8 sm:pb-12 px-3.5 sm:px-6 md:px-8 border-b border-[#e5e5ea] select-none">
      <div className="max-w-[1140px] mx-auto text-center">
        
        {/* Top Badges */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mb-3 sm:mb-4">
          <span className="inline-flex items-center gap-1.5 bg-[#0066cc]/10 text-[#0066cc] border border-[#0066cc]/25 px-2.5 sm:px-3.5 py-0.5 sm:py-1 rounded-full text-[11px] sm:text-[13px] font-bold">
            <Sparkles className="w-3.5 h-3.5 text-[#0066cc] shrink-0" />
            <span>منصة تعليمنا التدريبية — مع المحاضر يزن سلاق</span>
          </span>
          <span className="inline-flex items-center gap-1 bg-[#30d158]/10 text-[#1e8238] border border-[#30d158]/30 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full text-[11px] sm:text-[12px] font-bold">
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
            <span>تطبيق عملي على أجهزة حقيقية (14+ براند)</span>
          </span>
        </div>

        {/* Main Hero Headline — reveal with fade + blur, then typed subtitle */}
        <ScrollFadeBlur delayMs={50}>
          <RevealText as="h1" mode="blur" text="دبلوم واحتراف صيانة برمجيات الموبايل"
            className="block text-[24px] sm:text-[38px] md:text-[48px] font-extrabold text-[#1d1d1f] leading-[1.2] mb-2.5 sm:mb-3 tracking-tight" />
          <RevealText as="span" mode="typing" typingSpeed={45}
            text="(Android — HyperOS — iOS)"
            className="block text-[19px] sm:text-[30px] md:text-[36px] text-[#0066cc] mt-1 font-extrabold" />

          {/* Subtitle */}
          <RevealText as="p" mode="blur" delay={350}
            text="من الصفر التام حتى الاحتراف المتقدم وإنعاش الأجهزة الميتة (Hard Brick)، فك أقفال FRP و iCloud قانونياً، والتعامل مع جميع المعالجات والبوكسات."
            className="text-[13px] sm:text-[16px] text-[#555555] font-bold max-w-[880px] mx-auto leading-relaxed mb-5 sm:mb-7 mt-2 block text-right sm:text-center" />
        </ScrollFadeBlur>

        {/* Course Toggle Cards in Hero */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 max-w-[1100px] mx-auto mb-6 sm:mb-8 text-right">
          
          {/* Card 1: Fundamentals */}
          <div
            onClick={() => handleSelectTier('fundamentals')}
            className={`p-3.5 sm:p-5 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between ${
              activeCourseTier === 'fundamentals'
                ? 'bg-[#0066cc]/5 border-[#0066cc] shadow-md ring-2 ring-[#0066cc]/20'
                : 'bg-[#fbfbfd] border-[#e5e5ea] hover:border-[#0066cc]/50 opacity-80'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="bg-[#0066cc] text-white text-[10px] sm:text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                  الدورة 1: التأسيسية
                </span>
                <span className="text-[13px] sm:text-[14px] font-extrabold text-[#0066cc]">
                  {fundPriceInfo.formatted}
                </span>
              </div>
              <h3 className="text-[15px] sm:text-[16px] font-bold text-[#1d1d1f] mb-1">
                دورة أساسيات صيانة السوفت وير
              </h3>
              <p className="text-[11px] sm:text-[12px] text-[#666666] font-bold leading-relaxed mb-3">
                12 ساعة تدريبية • 6 محاضرات • 3 أسابيع. التفرقة بين الهارد والسوفت، الوضع الآمن، DFU Mode، والباك أب.
              </p>
            </div>
            <div className="flex items-center justify-between gap-1.5 flex-wrap text-[10.5px] sm:text-[11px] font-bold text-[#0066cc] pt-2 border-t border-[#e5e5ea]">
              <span>حل 80% من مشاكل السوق</span>
              <span className="flex items-center gap-1">عرض التفاصيل <ChevronLeft className="w-3 h-3" /></span>
            </div>
          </div>

          {/* Card 2: Comprehensive */}
          <div
            onClick={() => handleSelectTier('comprehensive')}
            className={`p-3.5 sm:p-5 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between relative overflow-hidden ${
              activeCourseTier === 'comprehensive'
                ? 'bg-[#1d1d1f] border-[#1d1d1f] text-white shadow-xl ring-2 ring-[#1d1d1f]/30'
                : 'bg-[#fbfbfd] border-[#e5e5ea] hover:border-[#1d1d1f]/50 opacity-80'
            }`}
          >
            <div className="absolute top-2 left-2 bg-[#ff9f0a] text-black text-[9.5px] sm:text-[10px] font-extrabold px-2 py-0.5 rounded-full">
              الأشمل والأكثر طلباً ⭐
            </div>
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className={`text-[10px] sm:text-[11px] font-bold px-2.5 py-0.5 rounded-full ${activeCourseTier === 'comprehensive' ? 'bg-[#30d158] text-black' : 'bg-[#1d1d1f] text-white'}`}>
                  الدورة 2: الدورة الشاملة
                </span>
                <div className="text-left shrink-0">
                  <span className={`text-[14px] sm:text-[15px] font-extrabold ${activeCourseTier === 'comprehensive' ? 'text-[#30d158]' : 'text-[#0066cc]'}`}>
                    {compPriceInfo.formatted}
                  </span>
                  <span className="text-[10px] line-through text-[#86868b] block">{compOrigInfo.formatted}</span>
                </div>
              </div>
              <h3 className={`text-[15px] sm:text-[16px] font-bold mb-1 ${activeCourseTier === 'comprehensive' ? 'text-white' : 'text-[#1d1d1f]'}`}>
                الدورة التدريبية الشاملة في السوفت وير
              </h3>
              <p className={`text-[11px] sm:text-[12px] font-bold leading-relaxed mb-3 ${activeCourseTier === 'comprehensive' ? 'text-[#d2d2d7]' : 'text-[#666666]'}`}>
                45 ساعة تدريبية • 18 محاضرة • 9 أسابيع. فلاش 14+ براند، تيست بوينت وفايرهاوس، إنعاش الهارد بريك، وفك FRP.
              </p>
            </div>
            <div className={`flex items-center justify-between gap-1.5 flex-wrap text-[10.5px] sm:text-[11px] font-bold pt-2 border-t ${activeCourseTier === 'comprehensive' ? 'border-[#333333] text-[#30d158]' : 'border-[#e5e5ea] text-[#0066cc]'}`}>
              <span>احتراف متكامل + شهادة YSM-XXX</span>
              <span className="flex items-center gap-1">عرض التفاصيل <ChevronLeft className="w-3 h-3" /></span>
            </div>
          </div>

          {/* Card 3: Network Unlock (SIM Carrier Lock) */}
          <div
            onClick={() => handleSelectTier('network-unlock')}
            className={`p-3.5 sm:p-5 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between relative overflow-hidden ${
              activeCourseTier === 'network-unlock'
                ? 'bg-[#0a2540] border-[#0066cc] shadow-md ring-2 ring-[#0066cc]/20'
                : 'bg-[#fbfbfd] border-[#e5e5ea] hover:border-[#0066cc]/50 opacity-80'
            }`}
          >
            <div className="absolute top-2 left-2 bg-[#2c8fff] text-white text-[9.5px] sm:text-[10px] font-extrabold px-2 py-0.5 rounded-full">
              دورة تخصصية جديدة 🔓
            </div>
            <div>
              <div className="flex items-center justify-between gap-2 mb-2 mt-4 sm:mt-0">
                <span className={`text-[10px] sm:text-[11px] font-bold px-2.5 py-0.5 rounded-full ${activeCourseTier === 'network-unlock' ? 'bg-[#2c8fff] text-white' : 'bg-[#0066cc] text-white'}`}>
                  الدورة 3: فك قفل الشبكات
                </span>
                <SignalBarsIcon small />
              </div>
              <h3 className={`text-[15px] sm:text-[16px] font-bold mb-1 ${activeCourseTier === 'network-unlock' ? 'text-white' : 'text-[#1d1d1f]'}`}>
                فك قفل شبكة شريحة SIM (iPhone و Android)
              </h3>
              <p className={`text-[11px] sm:text-[12px] font-bold leading-relaxed mb-3 ${activeCourseTier === 'network-unlock' ? 'text-[#c9ddf2]' : 'text-[#666666]'}`}>
                8 ساعات • 4 أيام (ساعتان يومياً). تشخيص Carrier Lock، الطريقة الرسمية وخدمات IMEI، رموز NCK و MCK لكل شركات الاتصالات.
              </p>
            </div>
            <div className={`flex items-center justify-between gap-1.5 flex-wrap text-[10.5px] sm:text-[11px] font-bold pt-2 border-t ${activeCourseTier === 'network-unlock' ? 'border-[#1e4066] text-[#2c8fff]' : 'border-[#e5e5ea] text-[#0066cc]'}`}>
              <span>شهادة معتمدة • 700 ₪ فقط</span>
              <span className="flex items-center gap-1">عرض التفاصيل <ChevronLeft className="w-3 h-3" /></span>
            </div>
          </div>

        </div>

        {/* Selected Course Action & Pricing Banner */}
        <div className="bg-gradient-to-br from-[#121214] via-[#1c1c1e] to-[#0a0a0c] text-white p-4 sm:p-8 rounded-2xl sm:rounded-[28px] max-w-[900px] mx-auto shadow-2xl border border-[#2c2c2e] relative overflow-hidden mb-6 sm:mb-8">
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6">
            
            {/* Left: Price Details */}
            <div className="text-center md:text-right w-full md:w-auto">
              <div className="inline-flex items-center gap-2 bg-[#ff9f0a]/20 border border-[#ff9f0a]/40 text-[#ff9f0a] px-3 py-0.5 rounded-full text-[11px] font-bold mb-2">
                <span>⚡ {selectedCourse.title}</span>
              </div>
              <div className="flex flex-wrap items-baseline justify-center md:justify-start gap-2.5 sm:gap-3">
                <span className="text-[30px] sm:text-[44px] font-extrabold text-white tracking-tight leading-none">
                  {priceInfo.formatted}
                </span>
                <span className="text-[15px] sm:text-[20px] text-[#86868b] line-through font-bold">
                  {origPriceInfo.formatted}
                </span>
                <span className="text-[11px] sm:text-[13px] text-[#30d158] font-bold bg-[#30d158]/20 px-2 py-0.5 rounded-md">
                  {savingsText}
                </span>
              </div>
              <p className="text-[11px] sm:text-[13px] text-[#a1a1a6] mt-2 font-bold leading-relaxed">
                ✓ شامل {selectedCourse.durationHours} ساعة تدريبية ({selectedCourse.lecturesCount} محاضرة) + أدوات الفلاش + المتابعة والشهادة
              </p>
            </div>

            {/* Right: Actions */}
            <div className="flex flex-col sm:flex-row items-center gap-2.5 sm:gap-3 w-full md:w-auto">
              <button
                onClick={() => onOpenCheckout(selectedCourse.id)}
                className="w-full sm:w-auto bg-[#0066cc] hover:bg-[#0071e3] text-white text-[14px] sm:text-[15px] font-bold px-6 sm:px-7 py-3 sm:py-3.5 rounded-full transition-all apple-btn-active shadow-lg flex items-center justify-center gap-2 shrink-0"
              >
                <span>سجل في الدورة الآن</span>
                <ArrowLeft className="w-4 h-4" />
              </button>

              <button
                onClick={onOpenConsultation}
                className="w-full sm:w-auto bg-[#2c2c2e] hover:bg-[#3a3a3c] text-[#f5f5f7] border border-[#444444] text-[12px] sm:text-[13px] font-bold px-4 sm:px-5 py-3 sm:py-3.5 rounded-full transition-all apple-btn-active flex items-center justify-center gap-2"
              >
                <span>استفسار عبر الواتساب</span>
              </button>
            </div>

          </div>

          {/* Quick Pillars Row inside Hero Card */}
          <div className="mt-5 pt-4 border-t border-[#2c2c2e] grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-right">
            <div className="flex items-center gap-2 text-[11px] sm:text-[12px] text-[#d2d2d7]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#30d158] shrink-0" />
              <span>لا يشترط أي خبرة سابقة في الصيانة</span>
            </div>
            <div className="flex items-center gap-2 text-[11px] sm:text-[12px] text-[#d2d2d7]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#30d158] shrink-0" />
              <span>تغطية أكثر من 14 براند وجميع المعالجات</span>
            </div>
            <div className="flex items-center gap-2 text-[11px] sm:text-[12px] text-[#d2d2d7]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#30d158] shrink-0" />
              <span>شهادة معتمدة ومختومة + تقرير أداء</span>
            </div>
          </div>

        </div>

        {/* Platforms Badges Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] sm:text-[13px] font-bold text-[#555555]">
          <span className="text-[#86868b] w-full sm:w-auto mb-1 sm:mb-0">الأنظمة المغطاة:</span>
          <div className="flex items-center gap-1.5 bg-[#f5f5f7] border border-[#e5e5ea] px-2.5 py-1 rounded-full text-[#1d1d1f]">
            <Smartphone className="w-3.5 h-3.5 text-[#3DDC84] shrink-0" />
            <span>نظام Android (سامسونج، شاومي، هواوي...)</span>
          </div>
          <div className="flex items-center gap-1.5 bg-[#f5f5f7] border border-[#e5e5ea] px-2.5 py-1 rounded-full text-[#1d1d1f]">
            <Flame className="w-3.5 h-3.5 text-[#ff6900] shrink-0" />
            <span>نظام HyperOS & MIUI</span>
          </div>
          <div className="flex items-center gap-1.5 bg-[#f5f5f7] border border-[#e5e5ea] px-2.5 py-1 rounded-full text-[#1d1d1f]">
            <Apple className="w-3.5 h-3.5 text-[#000000] shrink-0" />
            <span>نظام Apple iOS</span>
          </div>
        </div>

      </div>
    </section>
  );
};
