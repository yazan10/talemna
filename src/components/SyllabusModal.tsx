import React, { useState } from 'react';
import { CourseData, CurrencyCode, CourseTier } from '../types';
import { COURSES } from '../data/coursesData';
import { X, BookOpen, Clock, Layers, ArrowLeft, CheckCircle2, Check, Smartphone, Apple, Flame, Calendar, Laptop } from 'lucide-react';
import { formatPrice } from './CurrencyConverter';

interface SyllabusModalProps {
  course: CourseData | null;
  isOpen: boolean;
  onClose: () => void;
  onOpenCheckout: (trackId: CourseTier) => void;
  currentCurrency: CurrencyCode;
}

export const SyllabusModal: React.FC<SyllabusModalProps> = ({
  course,
  isOpen,
  onClose,
  onOpenCheckout,
  currentCurrency,
}) => {
  const [selectedTier, setSelectedTier] = useState<CourseTier>(course?.id || 'comprehensive');

  if (!isOpen) return null;

  const currentCourse = COURSES.find(c => c.id === selectedTier) || course || COURSES[1] || COURSES[0];
  const priceInfo = formatPrice(currentCourse.price, currentCurrency);

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 overflow-y-auto select-none">
      <div className="bg-[#ffffff] text-[#1d1d1f] rounded-[28px] max-w-[900px] w-full border border-[#e0e0e0] shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 my-auto max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="bg-[#f5f5f7] border-b border-[#e0e0e0] px-6 py-4 flex items-center justify-between shrink-0">
          <div>
            <div className="text-[12px] font-bold text-[#0066cc] mb-0.5">
              منهاج التدريب الكامل والمفصل (Android & iOS & HyperOS)
            </div>
            <h3 className="text-[17px] sm:text-[19px] font-bold text-[#1d1d1f]">
              {currentCourse.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#ffffff] border border-[#d2d2d7] flex items-center justify-center text-[#7a7a7a] hover:text-[#1d1d1f] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Course Switcher Pills */}
        <div className="bg-[#f0f0f2] px-6 py-2.5 border-b border-[#e5e5ea] flex items-center gap-2 overflow-x-auto shrink-0">
          <span className="text-[12px] font-bold text-[#7a7a7a] shrink-0">اختر المنهج:</span>
          {COURSES.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedTier(c.id)}
              className={`px-3.5 py-1 rounded-full text-[12px] font-bold transition-all whitespace-nowrap ${
                selectedTier === c.id
                  ? 'bg-[#0066cc] text-white shadow-xs'
                  : 'bg-white text-[#555555] hover:text-[#1d1d1f] border border-[#d2d2d7]'
              }`}
            >
              {c.title} ({c.lecturesCount} محاضرات • {c.durationHours} ساعة)
            </button>
          ))}
        </div>

        {/* Scrollable Content */}
        <div className="p-6 md:p-8 overflow-y-auto space-y-6">
          
          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center bg-[#f5f5f7] p-4 rounded-2xl border border-[#e0e0e0]">
            <div>
              <div className="text-[17px] font-bold text-[#1d1d1f]">{currentCourse.durationHours} ساعة</div>
              <div className="text-[11px] text-[#7a7a7a] font-bold">إجمالي التدريب</div>
            </div>
            <div>
              <div className="text-[17px] font-bold text-[#1d1d1f]">
                {currentCourse.id === 'icloud-unlock' ? '6 أيام مكثفة' : `${currentCourse.lecturesCount} محاضرة`}
              </div>
              <div className="text-[11px] text-[#7a7a7a] font-bold">
                {currentCourse.id === 'icloud-unlock' ? '3 ساعات يومياً بفاصل 15د' : currentCourse.id === 'comprehensive' ? '2.5 ساعة لكل محاضرة' : currentCourse.id === 'server-unlock' ? '90 دقيقة لكل محاضرة' : 'ساعتان لكل محاضرة'}
              </div>
            </div>
            <div>
              <div className="text-[17px] font-bold text-[#1d1d1f]">
                {currentCourse.id === 'icloud-unlock' ? '6 أيام' : currentCourse.id === 'server-unlock' ? 'يومان' : `${currentCourse.weeksCount} أسابيع`}
              </div>
              <div className="text-[11px] text-[#7a7a7a] font-bold">
                {currentCourse.id === 'icloud-unlock' ? 'تدريب يومي مكثف' : currentCourse.id === 'server-unlock' ? 'تدريب مكثف' : 'محاضرتان أسبوعياً'}
              </div>
            </div>
            <div>
              <div className="text-[17px] font-bold text-[#0066cc]">{priceInfo.formatted}</div>
              <div className="text-[11px] text-[#7a7a7a] font-bold">الرسوم الشاملة</div>
            </div>
          </div>

          {/* Course Overview & What you will learn in Modal */}
          <div className="bg-[#f8f9fa] border border-[#e5e5ea] rounded-2xl p-4 sm:p-5 space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#0066cc]"></span>
              <h4 className="text-[14px] sm:text-[15px] font-bold text-[#1d1d1f]">
                نبذة ووصف الدورة:
              </h4>
            </div>
            <p className="text-[12px] sm:text-[13px] text-[#444444] leading-relaxed font-bold">
              {currentCourse.detailedDescription || currentCourse.tagline}
            </p>
          </div>

          {/* Lectures List */}
          <div className="space-y-4">
            <h4 className="text-[16px] font-bold text-[#1d1d1f] flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#0066cc]" />
              <span>تفاصيل المحاضرات الـ {currentCourse.lecturesCount} في المنهج:</span>
            </h4>

            {currentCourse.modules.map((mod, idx) => (
              <div key={mod.id} className="bg-[#fafafc] border border-[#e0e0e0] rounded-2xl p-5 shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="bg-[#0066cc] text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                      المحاضرة {idx + 1}
                    </span>
                    <span className="text-[14px] sm:text-[15px] font-bold text-[#1d1d1f]">
                      {mod.title.includes(':') ? mod.title.split(':')[1] : mod.title}
                    </span>
                  </div>
                  <span className="text-[11px] bg-[#ffffff] border border-[#d2d2d7] text-[#555555] px-2.5 py-0.5 rounded-full font-bold">
                    {mod.duration} • الأسبوع {Math.ceil((idx + 1) / 2)}
                  </span>
                </div>

                <p className="text-[12px] sm:text-[13px] text-[#7a7a7a] mb-3 leading-relaxed font-bold">
                  {mod.description}
                </p>

                <div className="bg-[#ffffff] p-3.5 rounded-xl border border-[#eeeeee]">
                  <div className="text-[11px] font-bold text-[#0066cc] mb-2">المحاور والتطبيقات العملية:</div>
                  <div className="space-y-1.5">
                    {mod.topics.map((topic, tIdx) => (
                      <div key={tIdx} className="flex items-start gap-2 text-[12px] text-[#333333] font-bold">
                        <Check className="w-3.5 h-3.5 text-[#30d158] shrink-0 mt-0.5" />
                        <span>{topic}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Footer Actions */}
        <div className="bg-[#f5f5f7] border-t border-[#e0e0e0] px-6 py-4 flex items-center justify-between shrink-0">
          <div className="text-[13px] text-[#555555] font-bold">
            رسوم الدورة: <span className="text-[#0066cc] font-extrabold text-[16px]">{priceInfo.formatted}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="bg-[#ffffff] hover:bg-[#e5e5ea] text-[#555555] text-[13px] font-bold px-4 py-2 rounded-full border border-[#d2d2d7] transition-all"
            >
              إغلاق
            </button>
            <button
              onClick={() => {
                onClose();
                onOpenCheckout(currentCourse.id);
              }}
              className="bg-[#0066cc] hover:bg-[#0071e3] text-white text-[13px] font-bold px-5 py-2 rounded-full transition-all apple-btn-active shadow-sm flex items-center gap-1"
            >
              <span>التسجيل الآن</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
