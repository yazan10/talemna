import React, { useState } from 'react';
import { CourseData, CurrencyCode, CourseTier } from '../types';
import { COURSES } from '../data/coursesData';
import { formatPrice, formatSavings } from './CurrencyConverter';
import {
  BookOpen,
  Clock,
  Calendar,
  Layers,
  Award,
  CheckCircle2,
  Sparkles,
  ArrowLeft,
  FileText,
  Target,
  Laptop,
  Check,
  ChevronDown,
  Cpu,
  ShieldCheck,
  Zap,
  Smartphone,
  Flame,
  Apple,
  Star,
  ChevronLeft
} from 'lucide-react';

interface FundamentalsCourseSectionProps {
  course: CourseData;
  activeCourseId?: CourseTier;
  onSelectTrack?: (trackId: CourseTier) => void;
  onOpenCheckout: (courseId?: CourseTier) => void;
  onOpenSyllabus: () => void;
  currentCurrency: CurrencyCode;
}

export const FundamentalsCourseSection: React.FC<FundamentalsCourseSectionProps> = ({
  course,
  activeCourseId = 'comprehensive',
  onSelectTrack,
  onOpenCheckout,
  onOpenSyllabus,
  currentCurrency,
}) => {
  const [selectedCourseTier, setSelectedCourseTier] = useState<CourseTier>(
    activeCourseId === 'fundamentals' ? 'fundamentals' : 'comprehensive'
  );

  const activeCourse = COURSES.find(c => c.id === selectedCourseTier) || COURSES[1] || COURSES[0];
  const priceInfo = formatPrice(activeCourse.price, currentCurrency);
  const origPriceInfo = formatPrice(activeCourse.originalPrice, currentCurrency);
  const savingsText = formatSavings(activeCourse.originalPrice, activeCourse.price, currentCurrency);

  const fundamentalsCourse = COURSES.find(c => c.id === 'fundamentals') || COURSES[1] || COURSES[0];
  const comprehensiveCourse = COURSES.find(c => c.id === 'comprehensive') || COURSES[0];

  const fundPriceInfo = formatPrice(fundamentalsCourse.price, currentCurrency);
  const compPriceInfo = formatPrice(comprehensiveCourse.price, currentCurrency);
  const compOrigInfo = formatPrice(comprehensiveCourse.originalPrice, currentCurrency);

  const isComprehensive = activeCourse.id === 'comprehensive';

  const handleSwitchCourse = (tier: CourseTier) => {
    setSelectedCourseTier(tier);
    if (onSelectTrack) {
      onSelectTrack(tier);
    }
  };

  return (
    <section id="course-details" className="w-full bg-[#fbfbfd] py-8 sm:py-14 px-3.5 sm:px-6 md:px-8 border-b border-[#e5e5ea] select-none">
      <div className="max-w-[1140px] mx-auto space-y-6 sm:space-y-10">

        {/* Course Switcher Selector Banner */}
        <div className="bg-white rounded-2xl sm:rounded-3xl p-3 sm:p-4 border border-[#e5e5ea] shadow-xs flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 pr-1 w-full md:w-auto">
            <span className="text-[12px] sm:text-[13px] font-bold text-[#1d1d1f]">اختر الدورة التدريبية المطلوبة:</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 w-full md:w-auto">
            {/* Course 1: Fundamentals */}
            <button
              onClick={() => handleSwitchCourse('fundamentals')}
              className={`flex items-center justify-between gap-3 px-3.5 sm:px-4 py-2.5 rounded-xl sm:rounded-2xl border text-right transition-all apple-btn-active ${
                selectedCourseTier === 'fundamentals'
                  ? 'bg-[#0066cc]/10 border-[#0066cc] text-[#0066cc] shadow-xs'
                  : 'bg-[#f5f5f7] border-[#e5e5ea] text-[#555555] hover:bg-white'
              }`}
            >
              <div>
                <div className="text-[12px] sm:text-[13px] font-bold text-[#1d1d1f]">1. دورة أساسيات السوفت وير</div>
                <div className="text-[10px] sm:text-[11px] text-[#7a7a7a] font-bold">12 ساعة • 6 محاضرات • {fundPriceInfo.formatted}</div>
              </div>
              <span className="text-[13px] sm:text-[14px] font-extrabold text-[#0066cc] shrink-0">{fundPriceInfo.formatted}</span>
            </button>

            {/* Course 2: Comprehensive */}
            <button
              onClick={() => handleSwitchCourse('comprehensive')}
              className={`flex items-center justify-between gap-3 px-3.5 sm:px-4 py-2.5 rounded-xl sm:rounded-2xl border text-right transition-all apple-btn-active ${
                selectedCourseTier === 'comprehensive'
                  ? 'bg-[#1d1d1f] border-[#1d1d1f] text-white shadow-md'
                  : 'bg-[#f5f5f7] border-[#e5e5ea] text-[#555555] hover:bg-white'
              }`}
            >
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[12px] sm:text-[13px] font-bold">2. الدورة التدريبية الشاملة</span>
                  <span className="bg-[#ff9f0a] text-black text-[9px] font-extrabold px-1.5 py-0.2 rounded-full">الأشمل</span>
                </div>
                <div className={`text-[10px] sm:text-[11px] font-bold ${selectedCourseTier === 'comprehensive' ? 'text-[#a1a1a6]' : 'text-[#7a7a7a]'}`}>
                  45 ساعة • 18 محاضرة • 14+ براند
                </div>
              </div>
              <div className="text-left shrink-0">
                <span className={`text-[13px] sm:text-[14px] font-extrabold ${selectedCourseTier === 'comprehensive' ? 'text-[#30d158]' : 'text-[#0066cc]'}`}>
                  {compPriceInfo.formatted}
                </span>
                <span className="text-[10px] line-through text-[#86868b] block">{compOrigInfo.formatted}</span>
              </div>
            </button>

            {/* Course 3: Network Unlock (SIM Carrier Lock) */}
            <button
              onClick={() => handleSwitchCourse('network-unlock')}
              className={`flex items-center justify-between gap-3 px-3.5 sm:px-4 py-2.5 rounded-xl sm:rounded-2xl border text-right transition-all apple-btn-active ${
                selectedCourseTier === 'network-unlock'
                  ? 'bg-[#0a2540] border-[#2c8fff] text-white shadow-md'
                  : 'bg-[#f5f5f7] border-[#e5e5ea] text-[#555555] hover:bg-white'
              }`}
            >
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[12px] sm:text-[13px] font-bold">3. فك قفل الشبكات</span>
                  <span className="bg-[#2c8fff] text-white text-[9px] font-extrabold px-1.5 py-0.2 rounded-full">جديدة 🔓</span>
                </div>
                <div className={`text-[10px] sm:text-[11px] font-bold ${selectedCourseTier === 'network-unlock' ? 'text-[#a8c8e8]' : 'text-[#7a7a7a]'}`}>
                  8 ساعات • 4 أيام • قفل الشبكة فقط
                </div>
              </div>
              <span className={`text-[13px] sm:text-[14px] font-extrabold shrink-0 ${selectedCourseTier === 'network-unlock' ? 'text-[#2c8fff]' : 'text-[#0066cc]'}`}>
                700 ₪
              </span>
            </button>
          </div>
        </div>

        {/* 1. Header Card with Course Summary & Pricing */}
        <div className="bg-white rounded-2xl sm:rounded-[32px] p-4 sm:p-10 border border-[#e5e5ea] shadow-xl relative overflow-hidden">
          
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 sm:gap-8 pb-6 sm:pb-8 border-b border-[#f0f0f2]">
            <div className="space-y-2.5 sm:space-y-3 max-w-[700px]">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <span className={`px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full text-[11px] sm:text-[12px] font-bold text-white ${isComprehensive ? 'bg-[#1d1d1f]' : 'bg-[#0066cc]'}`}>
                  {isComprehensive ? 'الدورة التدريبية الشاملة 2026' : 'الدورة التأسيسية المعتمدة'}
                </span>
                <span className="bg-[#3DDC84]/15 text-[#006622] px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full text-[11px] sm:text-[12px] font-bold">
                  Android (14+ براند)
                </span>
                <span className="bg-[#ff6900]/15 text-[#c24400] px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full text-[11px] sm:text-[12px] font-bold">
                  HyperOS شاومي
                </span>
                <span className="bg-[#1d1d1f]/10 text-[#1d1d1f] px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full text-[11px] sm:text-[12px] font-bold">
                  iOS آيفون وآيباد
                </span>
              </div>

              <h2 className="text-[22px] sm:text-[34px] font-bold text-[#1d1d1f] leading-tight">
                {activeCourse.title}
              </h2>
              <p className="text-[13px] sm:text-[16px] text-[#555555] font-bold leading-relaxed">
                {activeCourse.subtitle}
              </p>
            </div>

            {/* Price Box */}
            <div className="bg-[#f5f5f7] border border-[#d2d2d7] p-4 sm:p-6 rounded-2xl text-center min-w-full sm:min-w-[270px] shrink-0">
              <span className="text-[11px] sm:text-[12px] text-[#7a7a7a] font-bold block mb-1">رسوم الالتحاق بالدورة:</span>
              <div className="flex items-baseline justify-center gap-2 mb-1">
                <span className="text-[28px] sm:text-[38px] font-extrabold text-[#0066cc]">
                  {priceInfo.formatted}
                </span>
                <span className="text-[14px] sm:text-[16px] text-[#86868b] line-through font-bold">
                  {origPriceInfo.formatted}
                </span>
              </div>
              <span className="text-[11px] text-[#30d158] font-bold block mb-3 sm:mb-4">
                {savingsText}
              </span>

              <button
                onClick={() => onOpenCheckout(activeCourse.id)}
                className="w-full bg-[#0066cc] hover:bg-[#0071e3] text-white text-[13px] sm:text-[14px] font-bold py-2.5 px-4 rounded-xl transition-all apple-btn-active shadow-md flex items-center justify-center gap-2"
              >
                <span>سجل في هذه الدورة الآن</span>
                <ArrowLeft className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Schedule Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 pt-5 sm:pt-6 text-right">
            <div className="flex items-start gap-2.5 sm:gap-3">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#0066cc]/10 text-[#0066cc] flex items-center justify-center shrink-0">
                <Clock className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <span className="text-[10px] sm:text-[11px] text-[#86868b] font-bold block">إجمالي الساعات</span>
                <span className="text-[12px] sm:text-[14px] font-bold text-[#1d1d1f]">{activeCourse.durationHours} ساعة</span>
                <span className="text-[10px] sm:text-[11px] text-[#555555] block">{activeCourse.lecturesCount} محاضرة</span>
              </div>
            </div>

            <div className="flex items-start gap-2.5 sm:gap-3">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#30d158]/10 text-[#30d158] flex items-center justify-center shrink-0">
                <Calendar className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <span className="text-[10px] sm:text-[11px] text-[#86868b] font-bold block">مدة الانعقاد</span>
                <span className="text-[12px] sm:text-[14px] font-bold text-[#1d1d1f]">{activeCourse.weeksCount} أسابيع</span>
                <span className="text-[10px] sm:text-[11px] text-[#555555] block">محاضرتان أسبوعياً</span>
              </div>
            </div>

            <div className="flex items-start gap-2.5 sm:gap-3">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#ff9f0a]/10 text-[#ff9f0a] flex items-center justify-center shrink-0">
                <Laptop className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <span className="text-[10px] sm:text-[11px] text-[#86868b] font-bold block">طريقة التدريب</span>
                <span className="text-[12px] sm:text-[14px] font-bold text-[#1d1d1f]">
                  {isComprehensive ? '40% نظري + 60% عملي' : 'نظري + عملي'}
                </span>
                <span className="text-[10px] sm:text-[11px] text-[#555555] block">أجهزة حقيقية</span>
              </div>
            </div>

            <div className="flex items-start gap-2.5 sm:gap-3">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#bf5af2]/10 text-[#bf5af2] flex items-center justify-center shrink-0">
                <Award className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <span className="text-[10px] sm:text-[11px] text-[#86868b] font-bold block">الشهادة الممنوحة</span>
                <span className="text-[12px] sm:text-[14px] font-bold text-[#1d1d1f]">شهادة إتمام معتمدة</span>
                <span className="text-[10px] sm:text-[11px] text-[#555555] block">
                  كود {isComprehensive ? 'YSM-XXX' : 'yaz-XXX'}
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* 2. What the Student Will Learn & Post-Competencies */}
        <div id="what-you-learn" className="bg-white rounded-2xl sm:rounded-[32px] p-4 sm:p-10 border border-[#e5e5ea] shadow-md">
          <div className="flex items-center gap-2.5 sm:gap-3 mb-5 sm:mb-6">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#0066cc] text-white flex items-center justify-center shrink-0 shadow-sm">
              <BookOpen className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div>
              <h3 className="text-[18px] sm:text-[26px] font-bold text-[#1d1d1f]">
                الخبرات البعدية والمكتسبة
              </h3>
              <p className="text-[11px] sm:text-[13px] text-[#7a7a7a] font-bold">
                {activeCourse.outcomes.length} مهارة ومحور عملي تؤهلك مباشرة للعمل وسوق الصيانة باحتراف
              </p>
            </div>
          </div>

          {/* Desktop Grid */}
          <div className="hidden md:grid md:grid-cols-2 gap-4">
            {activeCourse.outcomes.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 p-4 rounded-2xl bg-[#f8f9fa] hover:bg-[#f1f3f5] border border-[#e9ecef] transition-all text-right"
              >
                <div className="w-7 h-7 rounded-full bg-[#0066cc] text-white font-bold text-[13px] flex items-center justify-center shrink-0 shadow-xs">
                  {idx + 1}
                </div>
                <p className="text-[14px] text-[#1d1d1f] font-bold leading-relaxed">
                  {item}
                </p>
              </div>
            ))}
          </div>

          {/* Mobile Compact Table View */}
          <div className="block md:hidden overflow-hidden rounded-xl border border-[#e5e5ea]">
            <table className="w-full text-right text-[11px]">
              <thead>
                <tr className="bg-[#1c1c1e] text-white font-bold">
                  <th className="py-2.5 px-3 w-10 text-center">#</th>
                  <th className="py-2.5 px-3">المهارة والمحور العملي المكتسب</th>
                  <th className="py-2.5 px-3 w-20 text-center">التطبيق</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e5e5ea]">
                {activeCourse.outcomes.map((item, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#fbfbfd]'}>
                    <td className="py-2 px-2 text-center align-middle">
                      <span className="w-5 h-5 rounded-full bg-[#0066cc]/10 text-[#0066cc] font-extrabold text-[10px] inline-flex items-center justify-center">
                        {idx + 1}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-[#1d1d1f] font-bold leading-relaxed">
                      {item}
                    </td>
                    <td className="py-2.5 px-2 text-center align-middle">
                      <span className="bg-[#30d158]/15 text-[#1e8238] text-[9.5px] px-1.5 py-0.5 rounded-md font-bold">
                        عملي ✓
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 3. The Detailed Lectures Breakdown (Syllabus Grid) */}
        <div className="bg-white rounded-2xl sm:rounded-[32px] p-4 sm:p-10 border border-[#e5e5ea] shadow-md">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-6 sm:mb-8">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#30d158] text-white flex items-center justify-center shrink-0 shadow-sm">
                <Layers className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <h3 className="text-[18px] sm:text-[26px] font-bold text-[#1d1d1f]">
                  توزيع المحاضرات والمنهج ({activeCourse.lecturesCount} محاضرة)
                </h3>
                <p className="text-[11px] sm:text-[13px] text-[#7a7a7a] font-bold">
                  {isComprehensive
                    ? '18 محاضرة مكثفة تغطي كافة الأنظمة والمعالجات ونظام التيست بوينت والأقفال'
                    : '6 محاضرات مركزة للتأسيس وحل 80% من مشاكل السوق'}
                </p>
              </div>
            </div>

            <button
              onClick={onOpenSyllabus}
              className="inline-flex items-center gap-1.5 text-[#0066cc] bg-[#0066cc]/10 hover:bg-[#0066cc]/20 px-3.5 sm:px-4 py-2 rounded-xl text-[12px] sm:text-[13px] font-bold transition-all apple-btn-active self-start sm:self-auto shrink-0"
            >
              <FileText className="w-4 h-4" />
              <span>عرض المنهج التفصيلي الكامل</span>
            </button>
          </div>

          {/* Desktop Grid of Lectures */}
          <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5">
            {activeCourse.modules.map((mod, idx) => (
              <div
                key={mod.id}
                className="bg-[#f5f5f7] border border-[#e0e0e0] p-4 sm:p-5 rounded-2xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="bg-[#1d1d1f] text-white text-[10px] sm:text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                      المحاضرة {idx + 1}
                    </span>
                    <span className="text-[10px] sm:text-[11px] text-[#0066cc] font-bold bg-[#0066cc]/10 px-2 py-0.5 rounded-md">
                      {mod.duration}
                    </span>
                  </div>

                  <h4 className="text-[14px] sm:text-[15px] font-bold text-[#1d1d1f] mb-1.5 leading-snug">
                    {mod.title.includes(':') ? mod.title.split(':')[1] : mod.title}
                  </h4>

                  <p className="text-[11px] sm:text-[12px] text-[#555555] font-bold leading-relaxed mb-3">
                    {mod.description}
                  </p>

                  <div className="space-y-1 pt-2 border-t border-[#e0e0e0]">
                    {mod.topics.slice(0, 3).map((topic, tIdx) => (
                      <div key={tIdx} className="flex items-start gap-1.5 text-[10px] sm:text-[11px] text-[#333333] font-bold">
                        <Check className="w-3.5 h-3.5 text-[#30d158] shrink-0 mt-0.5" />
                        <span className="leading-tight">{topic}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-3.5 pt-2.5 border-t border-[#e0e0e0]/60 flex items-center justify-between text-[10px] sm:text-[11px] text-[#7a7a7a] font-bold">
                  <span>الأسبوع {Math.ceil((idx + 1) / 2)}</span>
                  <span className="text-[#0066cc]">تطبيق عملي 100%</span>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile Schedule Table */}
          <div className="block md:hidden overflow-hidden rounded-xl border border-[#e5e5ea]">
            <table className="w-full text-right text-[11px]">
              <thead>
                <tr className="bg-[#1c1c1e] text-white font-bold">
                  <th className="py-2.5 px-2.5 w-16">المحاضرة</th>
                  <th className="py-2.5 px-3">الموضوع والتدريب العملي</th>
                  <th className="py-2.5 px-2 w-16 text-center">المدة</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e5e5ea]">
                {activeCourse.modules.map((mod, idx) => (
                  <tr key={mod.id} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#fbfbfd]'}>
                    <td className="py-2.5 px-2.5 align-top">
                      <span className="bg-[#1d1d1f] text-white text-[10px] font-bold px-1.5 py-0.5 rounded block text-center mb-1">
                        د {idx + 1}
                      </span>
                      <span className="text-[9px] text-[#86868b] font-bold block text-center">
                        أسبوع {Math.ceil((idx + 1) / 2)}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 align-top">
                      <div className="font-bold text-[#1d1d1f] text-[11.5px] mb-0.5 leading-snug">
                        {mod.title.includes(':') ? mod.title.split(':')[1] : mod.title}
                      </div>
                      <div className="text-[10px] text-[#666666] font-bold leading-tight line-clamp-2">
                        {mod.description}
                      </div>
                    </td>
                    <td className="py-2.5 px-2 text-center align-top">
                      <span className="text-[9.5px] font-bold text-[#0066cc] bg-[#0066cc]/10 px-1.5 py-0.5 rounded whitespace-nowrap inline-block">
                        {mod.duration}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 4. Pre-requisites & Post Opportunities (2 Columns) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-8">
          
          {/* Level Before (الخبرات القبلية) */}
          <div className="bg-white rounded-2xl sm:rounded-[32px] p-4 sm:p-8 border border-[#e5e5ea] shadow-md flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 sm:gap-3 mb-4 sm:mb-6">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#ff9f0a] text-white flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div>
                  <h3 className="text-[17px] sm:text-[24px] font-bold text-[#1d1d1f]">
                    الخبرات القبلية (المستوى القبلي)
                  </h3>
                  <p className="text-[11px] sm:text-[12px] text-[#7a7a7a] font-bold">
                    ما تحتاجه للبدء في هذه الدورة
                  </p>
                </div>
              </div>

              <div className="space-y-2.5 sm:space-y-3.5">
                {activeCourse.prerequisites.split('\n').map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 sm:gap-3 bg-[#f8f9fa] p-2.5 sm:p-3 rounded-xl border border-[#e9ecef]">
                    <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#0066cc] shrink-0 mt-0.5" />
                    <span className="text-[12px] sm:text-[13px] text-[#1d1d1f] font-bold leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 sm:mt-6 pt-3 sm:pt-5 border-t border-[#e5e5ea]">
              <span className="text-[11px] sm:text-[12px] text-[#30d158] font-bold block">
                ✓ لا يشترط وجود أي خبرة سابقة في الصيانة البرمجية، نبدأ من الصفر تماماً!
              </span>
            </div>
          </div>

          {/* Certificate & Verification Info */}
          <div className="bg-gradient-to-br from-[#121214] to-[#1c1c1e] text-white rounded-2xl sm:rounded-[32px] p-4 sm:p-8 border border-[#2c2c2e] shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 sm:gap-3 mb-4 sm:mb-6">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#0066cc] text-white flex items-center justify-center shrink-0">
                  <Award className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div>
                  <h3 className="text-[17px] sm:text-[24px] font-bold text-white">
                    الشهادة الممنوحة والاعتماد
                  </h3>
                  <p className="text-[11px] sm:text-[12px] text-[#86868b] font-bold">
                    معتمدة ومختومة من منصة تعليمنا وتوقيع المحاضر يزن سلاق
                  </p>
                </div>
              </div>

              <div className="space-y-2.5 sm:space-y-3">
                {activeCourse.certificateDetails.items.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 bg-[#242426] p-2.5 sm:p-3 rounded-xl border border-[#333333]">
                    <CheckCircle2 className="w-4 h-4 text-[#30d158] shrink-0 mt-0.5" />
                    <span className="text-[11px] sm:text-[13px] text-[#f5f5f7] font-bold leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 sm:mt-6 pt-3 sm:pt-5 border-t border-[#333333] flex flex-col sm:flex-row items-center justify-between gap-3">
              <span className="text-[12px] sm:text-[13px] text-[#a1a1a6] font-bold">
                السعر: <span className="text-[#30d158] text-[16px] sm:text-[18px] font-extrabold">{priceInfo.formatted}</span>
              </span>
              <button
                onClick={() => onOpenCheckout(activeCourse.id)}
                className="w-full sm:w-auto bg-[#0066cc] hover:bg-[#0071e3] text-white text-[12px] sm:text-[13px] font-bold px-5 sm:px-6 py-2.5 rounded-full transition-all apple-btn-active shadow-sm text-center"
              >
                سجل الآن في الدورة
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
