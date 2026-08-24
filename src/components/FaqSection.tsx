import React, { useState } from 'react';
import { ChevronDown, HelpCircle, ArrowLeft } from 'lucide-react';
import { FAQS } from '../data/coursesData';
import { CourseTier } from '../types';

interface FaqSectionProps {
  onOpenCheckout: (trackId: CourseTier) => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ onOpenCheckout }) => {
  const [openIndices, setOpenIndices] = useState<number[]>([0, 1, 2]);

  const toggleFaq = (index: number) => {
    if (openIndices.includes(index)) {
      setOpenIndices(openIndices.filter((i) => i !== index));
    } else {
      setOpenIndices([...openIndices, index]);
    }
  };

  return (
    <section id="faq" className="w-full bg-[#f5f5f7] text-[#1d1d1f] py-16 md:py-20 border-b border-[#e0e0e0] select-none">
      <div className="max-w-[980px] mx-auto px-4 md:px-8">
        
        {/* Header */}
        <div className="text-center max-w-[700px] mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-[#ffffff] border border-[#d2d2d7] text-[#1d1d1f] text-[13px] font-bold px-4 py-1.5 rounded-full mb-3">
            <HelpCircle className="w-4 h-4 text-[#0066cc]" />
            <span>الإجابات المباشرة والاستفسارات الشائعة</span>
          </div>

          <h2 className="scroll-reveal edge-blur-x text-[28px] sm:text-[36px] font-bold text-[#1d1d1f] tracking-tight leading-[1.2] mb-3">
            الأسئلة الشائعة حول دورة أساسيات السوفت وير
          </h2>
          <p className="text-[15px] sm:text-[16px] text-[#7a7a7a] font-bold">
            كل ما يهمك معرفته حول مدة الدورة، التطبيق العملي، متطلبات الأجهزة، والشهادة المعتمدة.
          </p>
        </div>

        {/* FAQs List */}
        <div className="space-y-3.5 mb-12">
          {FAQS.map((faq, index) => {
            const isOpen = openIndices.includes(index);
            return (
              <div
                key={index}
                className="bg-[#ffffff] rounded-2xl border border-[#e0e0e0] overflow-hidden transition-all shadow-2xs"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full p-5 text-right flex items-center justify-between gap-4 font-bold text-[15px] sm:text-[17px] text-[#1d1d1f] hover:text-[#0066cc] transition-colors"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#7a7a7a] transition-transform duration-200 shrink-0 ${
                      isOpen ? 'transform rotate-180 text-[#0066cc]' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-[14px] text-[#555555] font-bold leading-relaxed border-t border-[#f0f0f0]">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Final CTA Box inside FAQ */}
        <div className="bg-[#1d1d1f] text-white rounded-[28px] p-6 sm:p-8 text-center space-y-4 border border-[#333333] shadow-xl">
          <h3 className="text-[22px] sm:text-[26px] font-bold">جاهز لبدء رحلتك واحتراف صيانة السوفت وير؟</h3>
          <p className="text-[14px] text-[#cccccc] font-bold max-w-[600px] mx-auto leading-relaxed">
            احجز مقعدك الآن في دورة أساسيات سوفت وير الموبايل (12 ساعة تدريبية • 600 شيقل فقط) وابدأ التطبيق العملي على أجهزة حقيقية.
          </p>
          <div className="pt-2">
            <button
              onClick={() => onOpenCheckout('fundamentals')}
              className="bg-[#0066cc] hover:bg-[#0071e3] text-white text-[15px] font-bold px-8 py-3.5 rounded-full transition-all apple-btn-active inline-flex items-center gap-2 shadow-lg"
            >
              <span>سجل الآن بالدورة (600 ₪)</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
