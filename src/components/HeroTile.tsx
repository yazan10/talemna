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
  ChevronLeft,
  Server,
  FolderLock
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
  activeTrack?: CourseTier;
}

export const HeroTile: React.FC<HeroTileProps> = ({
  onSelectTrack,
  onOpenCheckout,
  onOpenVideoPreview,
  onOpenConsultation,
  currentCurrency,
  platformFilter,
  onSelectPlatform,
  activeTrack,
}) => {
  const [activeCourseTier, setActiveCourseTier] = useState<CourseTier>(activeTrack || 'comprehensive');

  React.useEffect(() => {
    if (activeTrack) {
      setActiveCourseTier(activeTrack);
    }
  }, [activeTrack]);

  React.useEffect(() => {
    if (platformFilter === 'ios') {
      setActiveCourseTier('icloud-unlock');
      onSelectTrack('icloud-unlock');
    }
  }, [platformFilter]);

  const selectedCourse = COURSES.find(c => c.id === activeCourseTier) || COURSES[1] || COURSES[0];
  const priceInfo = formatPrice(selectedCourse.price, currentCurrency);
  const origPriceInfo = formatPrice(selectedCourse.originalPrice, currentCurrency);
  const savingsText = formatSavings(selectedCourse.originalPrice, selectedCourse.price, currentCurrency);

  const fundamentalsCourse = COURSES.find(c => c.id === 'fundamentals') || COURSES[1] || COURSES[0];
  const comprehensiveCourse = COURSES.find(c => c.id === 'comprehensive') || COURSES[0];
  const networkUnlockCourse = COURSES.find(c => c.id === 'network-unlock');
  const mdmUnlockCourse = COURSES.find(c => c.id === 'mdm-unlock');
  const serverUnlockCourse = COURSES.find(c => c.id === 'server-unlock');
  const icloudUnlockCourse = COURSES.find(c => c.id === 'icloud-unlock');

  const fundPriceInfo = formatPrice(fundamentalsCourse.price, currentCurrency);
  const compPriceInfo = formatPrice(comprehensiveCourse.price, currentCurrency);
  const compOrigInfo = formatPrice(comprehensiveCourse.originalPrice, currentCurrency);
  const netPriceInfo = formatPrice(networkUnlockCourse?.price || 700, currentCurrency);
  const mdmPriceInfo = formatPrice(mdmUnlockCourse?.price || 1300, currentCurrency);
  const mdmOrigInfo = formatPrice(mdmUnlockCourse?.originalPrice || 1600, currentCurrency);
  const serverPriceInfo = formatPrice(serverUnlockCourse?.price || 280, currentCurrency);
  const icloudPriceInfo = formatPrice(icloudUnlockCourse?.price || 750, currentCurrency);
  const icloudOrigInfo = formatPrice(icloudUnlockCourse?.originalPrice || 3000, currentCurrency);

  const handleSelectTier = (tier: CourseTier) => {
    setActiveCourseTier(tier);
    onSelectTrack(tier);
  };

  return (
    <section id="hero" className="w-full bg-[#ffffff] pt-6 sm:pt-12 pb-8 sm:pb-12 px-3.5 sm:px-6 md:px-8 border-b border-[#e5e5ea] select-none">
      <div className="max-w-[1280px] mx-auto text-center">
        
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

          {/* Subtitle */}
          <RevealText as="p" mode="blur" delay={350}
            text="من الصفر التام حتى الاحتراف المتقدم وإنعاش الأجهزة الميتة (Hard Brick)، فك أقفال FRP و iCloud و MDM قانونياً، والتعامل مع جميع المعالجات والبوكسات والسيرفرات."
            className="text-[13px] sm:text-[16px] text-[#555555] font-bold max-w-[880px] mx-auto leading-relaxed mb-5 sm:mb-7 mt-2 block text-right sm:text-center" />
        </ScrollFadeBlur>

        {/* Course Toggle Cards in Hero */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-2.5 sm:gap-3 max-w-[1360px] mx-auto mb-6 sm:mb-8 text-right">
          
          {/* Card 1: Fundamentals */}
          <div
            onClick={() => handleSelectTier('fundamentals')}
            className={`p-3.5 sm:p-4 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between ${
              activeCourseTier === 'fundamentals'
                ? 'bg-[#0066cc]/5 border-[#0066cc] shadow-md ring-2 ring-[#0066cc]/20'
                : 'bg-[#fbfbfd] border-[#e5e5ea] hover:border-[#0066cc]/50 opacity-85'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-1.5 mb-2">
                <span className="bg-[#0066cc] text-white text-[9.5px] sm:text-[10.5px] font-bold px-2 py-0.5 rounded-full">
                  1. التأسيسية
                </span>
                <span className="text-[12.5px] sm:text-[13.5px] font-extrabold text-[#0066cc]">
                  {fundPriceInfo.formatted}
                </span>
              </div>
              <h3 className="text-[13.5px] sm:text-[14px] font-bold text-[#1d1d1f] mb-1">
                أساسيات السوفت وير
              </h3>
              <p className="text-[10.5px] sm:text-[11.5px] text-[#666666] font-bold leading-relaxed mb-2.5">
                12 ساعة • 6 محاضرات • حل 80% من المشاكل اليومية (DFU، Safe Mode، والباك أب).
              </p>
            </div>
            <div className="flex items-center justify-between gap-1 text-[10px] sm:text-[10.5px] font-bold text-[#0066cc] pt-2 border-t border-[#e5e5ea]">
              <span>تأسيس صلب للمبتدئين</span>
              <span className="flex items-center gap-0.5">التفاصيل <ChevronLeft className="w-3 h-3" /></span>
            </div>
          </div>

          {/* Card 2: Comprehensive */}
          <div
            onClick={() => handleSelectTier('comprehensive')}
            className={`p-3.5 sm:p-4 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between relative overflow-hidden ${
              activeCourseTier === 'comprehensive'
                ? 'bg-[#1d1d1f] border-[#1d1d1f] text-white shadow-xl ring-2 ring-[#1d1d1f]/30'
                : 'bg-[#fbfbfd] border-[#e5e5ea] hover:border-[#1d1d1f]/50 opacity-85'
            }`}
          >
            <div className="absolute top-1.5 left-1.5 bg-[#ff9f0a] text-black text-[8.5px] sm:text-[9px] font-extrabold px-1.5 py-0.2 rounded-full">
              الأشمل ⭐
            </div>
            <div>
              <div className="flex items-center justify-between gap-1.5 mb-2 mt-2 sm:mt-0">
                <span className={`text-[9.5px] sm:text-[10.5px] font-bold px-2 py-0.5 rounded-full ${activeCourseTier === 'comprehensive' ? 'bg-[#30d158] text-black' : 'bg-[#1d1d1f] text-white'}`}>
                  2. الشاملة
                </span>
                <div className="text-left shrink-0">
                  <span className={`text-[12.5px] sm:text-[13.5px] font-extrabold ${activeCourseTier === 'comprehensive' ? 'text-[#30d158]' : 'text-[#0066cc]'}`}>
                    {compPriceInfo.formatted}
                  </span>
                  <span className="text-[9.5px] line-through text-[#86868b] block">{compOrigInfo.formatted}</span>
                </div>
              </div>
              <h3 className={`text-[13.5px] sm:text-[14px] font-bold mb-1 ${activeCourseTier === 'comprehensive' ? 'text-white' : 'text-[#1d1d1f]'}`}>
                الدورة الشاملة المتكاملة
              </h3>
              <p className={`text-[10.5px] sm:text-[11.5px] font-bold leading-relaxed mb-2.5 ${activeCourseTier === 'comprehensive' ? 'text-[#d2d2d7]' : 'text-[#666666]'}`}>
                45 ساعة • 18 محاضرة • 14+ براند، تيست بوينت، إنعاش Hard Brick، وشهادة YSM.
              </p>
            </div>
            <div className={`flex items-center justify-between gap-1 text-[10px] sm:text-[10.5px] font-bold pt-2 border-t ${activeCourseTier === 'comprehensive' ? 'border-[#333333] text-[#30d158]' : 'border-[#e5e5ea] text-[#0066cc]'}`}>
              <span>احتراف متكامل</span>
              <span className="flex items-center gap-0.5">التفاصيل <ChevronLeft className="w-3 h-3" /></span>
            </div>
          </div>

          {/* Card 3: Network Unlock (SIM Carrier Lock) */}
          <div
            onClick={() => handleSelectTier('network-unlock')}
            className={`p-3.5 sm:p-4 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between relative overflow-hidden ${
              activeCourseTier === 'network-unlock'
                ? 'bg-[#0a2540] border-[#0066cc] shadow-md ring-2 ring-[#0066cc]/20'
                : 'bg-[#fbfbfd] border-[#e5e5ea] hover:border-[#0066cc]/50 opacity-85'
            }`}
          >
            <div className="absolute top-1.5 left-1.5 bg-[#2c8fff] text-white text-[8.5px] sm:text-[9px] font-extrabold px-1.5 py-0.2 rounded-full">
              تخصص 🔓
            </div>
            <div>
              <div className="flex items-center justify-between gap-1.5 mb-2 mt-2 sm:mt-0">
                <span className={`text-[9.5px] sm:text-[10.5px] font-bold px-2 py-0.5 rounded-full ${activeCourseTier === 'network-unlock' ? 'bg-[#2c8fff] text-white' : 'bg-[#0066cc] text-white'}`}>
                  3. فك الشبكات
                </span>
                <SignalBarsIcon small />
              </div>
              <h3 className={`text-[13.5px] sm:text-[14px] font-bold mb-1 ${activeCourseTier === 'network-unlock' ? 'text-white' : 'text-[#1d1d1f]'}`}>
                فك قفل شبكة SIM
              </h3>
              <p className={`text-[10.5px] sm:text-[11.5px] font-bold leading-relaxed mb-2.5 ${activeCourseTier === 'network-unlock' ? 'text-[#c9ddf2]' : 'text-[#666666]'}`}>
                8 ساعات • 4 أيام. تشخيص Carrier Lock، الطريقة الرسمية، ورموز NCK/MCK.
              </p>
            </div>
            <div className={`flex items-center justify-between gap-1 text-[10px] sm:text-[10.5px] font-bold pt-2 border-t ${activeCourseTier === 'network-unlock' ? 'border-[#1e4066] text-[#2c8fff]' : 'border-[#e5e5ea] text-[#0066cc]'}`}>
              <span>{netPriceInfo.formatted}</span>
              <span className="flex items-center gap-0.5">التفاصيل <ChevronLeft className="w-3 h-3" /></span>
            </div>
          </div>

          {/* Card 4: MDM Unlock — The 3 Solutions */}
          <div
            onClick={() => handleSelectTier('mdm-unlock')}
            className={`p-3.5 sm:p-4 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between relative overflow-hidden ${
              activeCourseTier === 'mdm-unlock'
                ? 'bg-gradient-to-br from-[#1a1429] to-[#2c1d4d] border-[#a855f7] shadow-xl ring-2 ring-[#a855f7]/30 text-white'
                : 'bg-[#fbfbfd] border-[#e5e5ea] hover:border-[#a855f7]/50 opacity-85'
            }`}
          >
            <div className="absolute top-1.5 left-1.5 bg-gradient-to-r from-[#a855f7] to-[#ec4899] text-white text-[8.5px] sm:text-[9px] font-extrabold px-1.5 py-0.2 rounded-full shadow-sm">
              3 حلول 🛡️
            </div>
            <div>
              <div className="flex items-center justify-between gap-1.5 mb-2 mt-2 sm:mt-0">
                <span className={`text-[9.5px] sm:text-[10.5px] font-bold px-2 py-0.5 rounded-full ${activeCourseTier === 'mdm-unlock' ? 'bg-[#a855f7] text-white' : 'bg-[#7e22ce] text-white'}`}>
                  4. قفل MDM
                </span>
                <span className={`text-[12.5px] sm:text-[13.5px] font-extrabold ${activeCourseTier === 'mdm-unlock' ? 'text-[#e9d5ff]' : 'text-[#7e22ce]'}`}>
                  {mdmPriceInfo.formatted}
                </span>
              </div>
              <h3 className={`text-[13.5px] sm:text-[14px] font-bold mb-1 ${activeCourseTier === 'mdm-unlock' ? 'text-white' : 'text-[#1d1d1f]'}`}>
                حذف قفل MDM للشركات
              </h3>
              <p className={`text-[10.5px] sm:text-[11.5px] font-bold leading-relaxed mb-2.5 ${activeCourseTier === 'mdm-unlock' ? 'text-[#e2d4f5]' : 'text-[#666666]'}`}>
                15 ساعة • 5 أيام. المسارات الثلاثة: القانوني، التجاوز Bypass، والدائم غير الرسمي.
              </p>
            </div>
            <div className={`flex items-center justify-between gap-1 text-[10px] sm:text-[10.5px] font-bold pt-2 border-t ${activeCourseTier === 'mdm-unlock' ? 'border-[#4c1d95] text-[#d8b4fe]' : 'border-[#e5e5ea] text-[#7e22ce]'}`}>
              <span>تقسيط 2100 ₪ / 3 دفعات</span>
              <span className="flex items-center gap-0.5">التفاصيل <ChevronLeft className="w-3 h-3" /></span>
            </div>
          </div>

          {/* Card 5: Server Unlock */}
          <div
            onClick={() => handleSelectTier('server-unlock')}
            className={`p-3.5 sm:p-4 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between relative overflow-hidden ${
              activeCourseTier === 'server-unlock'
                ? 'bg-gradient-to-br from-[#0c2438] to-[#123e63] border-[#38bdf8] shadow-xl ring-2 ring-[#38bdf8]/30 text-white'
                : 'bg-[#fbfbfd] border-[#e5e5ea] hover:border-[#38bdf8]/50 opacity-85'
            }`}
          >
            <div className="absolute top-1.5 left-1.5 bg-gradient-to-r from-[#0284c7] to-[#06b6d4] text-white text-[8.5px] sm:text-[9px] font-extrabold px-1.5 py-0.2 rounded-full shadow-sm">
              جديدة ⚡
            </div>
            <div>
              <div className="flex items-center justify-between gap-1.5 mb-2 mt-2 sm:mt-0">
                <span className={`text-[9.5px] sm:text-[10.5px] font-bold px-2 py-0.5 rounded-full ${activeCourseTier === 'server-unlock' ? 'bg-[#0284c7] text-white' : 'bg-[#0369a1] text-white'}`}>
                  5. سيرفرات الفك
                </span>
                <span className={`text-[12.5px] sm:text-[13.5px] font-extrabold ${activeCourseTier === 'server-unlock' ? 'text-[#7dd3fc]' : 'text-[#0284c7]'}`}>
                  {serverPriceInfo.formatted}
                </span>
              </div>
              <h3 className={`text-[13.5px] sm:text-[14px] font-bold mb-1 ${activeCourseTier === 'server-unlock' ? 'text-white' : 'text-[#1d1d1f]'}`}>
                سيرفرات فك الأقفال
              </h3>
              <p className={`text-[10.5px] sm:text-[11.5px] font-bold leading-relaxed mb-2.5 ${activeCourseTier === 'server-unlock' ? 'text-[#bae6fd]' : 'text-[#666666]'}`}>
                3 ساعات • يومان (90 دقيقة). السيرفرات الرسمية والمسربة، أسعار الجملة وتطبيق عملي.
              </p>
            </div>
            <div className={`flex items-center justify-between gap-1 text-[10px] sm:text-[10.5px] font-bold pt-2 border-t ${activeCourseTier === 'server-unlock' ? 'border-[#075985] text-[#7dd3fc]' : 'border-[#e5e5ea] text-[#0284c7]'}`}>
              <span>تدريب عملي بحت</span>
              <span className="flex items-center gap-0.5">التفاصيل <ChevronLeft className="w-3 h-3" /></span>
            </div>
          </div>

          {/* Card 6: iCloud & Passcode Unlock */}
          <div
            onClick={() => handleSelectTier('icloud-unlock')}
            className={`p-3.5 sm:p-4 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between relative overflow-hidden ${
              activeCourseTier === 'icloud-unlock'
                ? 'bg-gradient-to-br from-[#1c1c1e] via-[#2a131b] to-[#14080e] border-[#ff375f] shadow-xl ring-2 ring-[#ff375f]/35 text-white'
                : 'bg-[#fbfbfd] border-[#e5e5ea] hover:border-[#ff375f]/50 opacity-85'
            }`}
          >
            <div className="absolute top-1.5 left-1.5 bg-gradient-to-r from-[#ff375f] to-[#ff2d55] text-white text-[8.5px] sm:text-[9px] font-extrabold px-1.5 py-0.2 rounded-full shadow-sm flex items-center gap-0.5">
              <span>Apple </span>
            </div>
            <div>
              <div className="flex items-center justify-between gap-1.5 mb-2 mt-2 sm:mt-0">
                <span className={`text-[9.5px] sm:text-[10px] font-bold px-2 py-0.5 rounded-full ${activeCourseTier === 'icloud-unlock' ? 'bg-[#ff375f] text-white' : 'bg-[#e11d48] text-white'}`}>
                  6. الآيكلاود وقفل الشاشة
                </span>
                <span className={`text-[12px] sm:text-[13px] font-extrabold ${activeCourseTier === 'icloud-unlock' ? 'text-[#fda4af]' : 'text-[#e11d48]'}`}>
                  {icloudPriceInfo.formatted}
                </span>
              </div>
              <h3 className={`text-[13.5px] sm:text-[14px] font-bold mb-1 flex items-center gap-1 ${activeCourseTier === 'icloud-unlock' ? 'text-white' : 'text-[#1d1d1f]'}`}>
                <span>الآيكلاود وقفل الشاشة</span>
                <Apple className="w-3.5 h-3.5 text-[#ff375f]" />
              </h3>
              <p className={`text-[10.5px] sm:text-[11.5px] font-bold leading-relaxed mb-2.5 ${activeCourseTier === 'icloud-unlock' ? 'text-[#fecdd3]' : 'text-[#666666]'}`}>
                18 ساعة • 6 أيام (3س/يوم). تخطي وباسكود، أخطاء ريستور (110, 1..)، وحماية الفني قانونياً.
              </p>
            </div>
            <div className={`flex items-center justify-between gap-1 text-[10px] sm:text-[10.5px] font-bold pt-2 border-t ${activeCourseTier === 'icloud-unlock' ? 'border-[#881337] text-[#fda4af]' : 'border-[#e5e5ea] text-[#e11d48]'}`}>
              <span>مسار الآيباد 450 ₪</span>
              <span className="flex items-center gap-0.5">التفاصيل <ChevronLeft className="w-3 h-3" /></span>
            </div>
          </div>

        </div>

        {/* Selected Course Action & Pricing Banner */}
        <div className={`text-white p-4 sm:p-8 rounded-2xl sm:rounded-[28px] max-w-[900px] mx-auto shadow-2xl border relative overflow-hidden mb-6 sm:mb-8 transition-all ${
          activeCourseTier === 'icloud-unlock'
            ? 'bg-gradient-to-br from-[#151518] via-[#211118] to-[#0c090c] border-[#ff375f]/40 shadow-[#ff375f]/10'
            : activeCourseTier === 'mdm-unlock'
            ? 'bg-gradient-to-br from-[#12101f] via-[#1d1233] to-[#0c0a18] border-[#a855f7]/40 shadow-[#a855f7]/10'
            : activeCourseTier === 'server-unlock'
            ? 'bg-gradient-to-br from-[#0c1f30] via-[#0e2d46] to-[#081522] border-[#38bdf8]/40 shadow-[#38bdf8]/10'
            : 'bg-gradient-to-br from-[#121214] via-[#1c1c1e] to-[#0a0a0c] border-[#2c2c2e]'
        }`}>
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6">
            
            {/* Left: Price Details */}
            <div className="text-center md:text-right w-full md:w-auto">
              <div className={`inline-flex items-center gap-2 px-3 py-0.5 rounded-full text-[11px] font-bold mb-2 border ${
                activeCourseTier === 'icloud-unlock'
                  ? 'bg-[#ff375f]/20 border-[#ff375f]/40 text-[#fda4af]'
                  : 'bg-[#ff9f0a]/20 border-[#ff9f0a]/40 text-[#ff9f0a]'
              }`}>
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
              {activeCourseTier === 'icloud-unlock' ? (
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mt-2">
                  <span className="bg-white/10 text-white text-[11px] font-bold px-2 py-0.5 rounded-md border border-white/10">
                    📱 باقة الآيفون: 750 ₪
                  </span>
                  <span className="bg-[#ff375f]/20 text-[#fda4af] text-[11px] font-bold px-2 py-0.5 rounded-md border border-[#ff375f]/30">
                    📟 باقة الآيباد: 450 ₪
                  </span>
                  <span className="bg-[#ff9f0a]/20 text-[#ff9f0a] text-[11px] font-bold px-2 py-0.5 rounded-md border border-[#ff9f0a]/30">
                    ✨ الباقة الشاملة (اثنين معاً): 1000 ₪
                  </span>
                </div>
              ) : (
                <p className="text-[11px] sm:text-[13px] text-[#a1a1a6] mt-2 font-bold leading-relaxed">
                  ✓ شامل {selectedCourse.durationHours} ساعة تدريبية ({selectedCourse.lecturesCount} محاضرة) + أدوات الفلاش + المتابعة والشهادة
                </p>
              )}
            </div>

            {/* Right: Actions */}
            <div className="flex flex-col sm:flex-row items-center gap-2.5 sm:gap-3 w-full md:w-auto">
              <button
                onClick={() => onOpenCheckout(selectedCourse.id)}
                className={`w-full sm:w-auto text-white text-[14px] sm:text-[15px] font-bold px-6 sm:px-7 py-3 sm:py-3.5 rounded-full transition-all apple-btn-active shadow-lg flex items-center justify-center gap-2 shrink-0 ${
                  activeCourseTier === 'icloud-unlock'
                    ? 'bg-[#ff375f] hover:bg-[#e11d48]'
                    : 'bg-[#0066cc] hover:bg-[#0071e3]'
                }`}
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
            {activeCourseTier === 'icloud-unlock' ? (
              <>
                <div className="flex items-center gap-2 text-[11px] sm:text-[12px] text-[#d2d2d7]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#ff375f] shrink-0" />
                  <span>فحص المالك الشرعي وعقود إخلاء المسؤولية القانونية</span>
                </div>
                <div className="flex items-center gap-2 text-[11px] sm:text-[12px] text-[#d2d2d7]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#ff375f] shrink-0" />
                  <span>تشخيص وحل أخطاء ريستور الآيتونز (110, 1, 2, 3...)</span>
                </div>
                <div className="flex items-center gap-2 text-[11px] sm:text-[12px] text-[#d2d2d7]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#ff375f] shrink-0" />
                  <span>تغطية 78+ موديلاً بشبكة وبدون شبكة (WiFi Only)</span>
                </div>
              </>
            ) : (
              <>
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
              </>
            )}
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
