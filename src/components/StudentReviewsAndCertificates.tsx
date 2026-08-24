import React, { useState } from 'react';
import { Star, ShieldCheck, Award, CheckCircle2, User, Quote, ArrowLeft, PlusCircle, Filter, ThumbsUp } from 'lucide-react';
import { Testimonial, CourseTier } from '../types';
import { localDb } from '../db/localDatabase';

interface StudentReviewsProps {
  onOpenCheckout: (trackId: CourseTier) => void;
  onOpenAddReviewModal: () => void;
  onOpenCertificateViewer?: () => void;
}

export const StudentReviewsAndCertificates: React.FC<StudentReviewsProps> = ({
  onOpenCheckout,
  onOpenAddReviewModal,
  onOpenCertificateViewer,
}) => {
  const stats = localDb.getStats();
  const reviewsList = localDb.getReviews();

  return (
    <section id="reviews" className="w-full bg-[#1c1c1e] text-[#ffffff] py-16 md:py-20 border-b border-[#333333] select-none">
      <div className="max-w-[1140px] mx-auto px-4 md:px-8">
        
        {/* Header */}
        <div className="text-center max-w-[850px] mx-auto mb-10">
          <div className="inline-flex items-center gap-2 bg-[#2c2c2e] border border-[#444446] text-[#2997ff] text-[13px] font-bold px-4 py-1.5 rounded-full mb-3">
            <Star className="w-4 h-4 fill-[#ff9f0a] text-[#ff9f0a]" />
            <span>تقييمات وآراء خريجي الدورة المباشرة</span>
          </div>

          <h2 className="text-[28px] sm:text-[36px] font-bold text-white tracking-tight leading-tight mb-3">
            تجارب حقيقية لخريجي دورة أساسيات صيانة السوفت وير
          </h2>
          <p className="text-[15px] sm:text-[16px] text-[#cccccc] font-bold leading-relaxed">
            استمع لتجارب المتدربين وكيف مكنتهم الدورة من تشخيص أعطال Android و HyperOS و iOS وحل مشاكل السوق بثقة.
          </p>
        </div>

        {/* Rating Breakdown Dashboard Banner */}
        <div className="bg-[#242426] border border-[#3a3a3c] rounded-[24px] p-6 sm:p-8 mb-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-xl">
          
          {/* Overall Score Box */}
          <div className="lg:col-span-4 text-center lg:text-right border-b lg:border-b-0 lg:border-l border-[#3a3a3c] pb-6 lg:pb-0 lg:pl-8">
            <div className="text-[50px] font-bold text-white tracking-tight leading-none mb-2">
              4.9
            </div>
            <div className="flex items-center justify-center lg:justify-start gap-1 text-[#ff9f0a] mb-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="w-5 h-5 fill-current" />
              ))}
            </div>
            <div className="text-[14px] font-bold text-white">
              مبني على تقييمات موثقة من الطلاب الخريجين
            </div>
            <div className="text-[12px] text-[#86868b] font-bold mt-1">
              100% نسبة رضا وتوصية بالدورة للمبتدئين
            </div>
          </div>

          {/* Progress Bars */}
          <div className="lg:col-span-5 space-y-2 text-[12px] font-bold">
            <div className="flex items-center gap-3">
              <span className="w-16 text-[#cccccc]">5 نجوم</span>
              <div className="flex-1 h-2.5 bg-[#333336] rounded-full overflow-hidden">
                <div className="h-full bg-[#ff9f0a] rounded-full w-[96%]" />
              </div>
              <span className="w-10 text-left text-white">96%</span>
            </div>

            <div className="flex items-center gap-3">
              <span className="w-16 text-[#cccccc]">4 نجوم</span>
              <div className="flex-1 h-2.5 bg-[#333336] rounded-full overflow-hidden">
                <div className="h-full bg-[#ff9f0a] rounded-full w-[4%]" />
              </div>
              <span className="w-10 text-left text-white">4%</span>
            </div>
          </div>

          {/* Add Review Action CTA */}
          <div className="lg:col-span-3 flex flex-col items-center lg:items-stretch gap-3">
            <button
              onClick={onOpenAddReviewModal}
              className="w-full bg-[#0066cc] hover:bg-[#0071e3] text-white text-[13px] font-bold py-3 px-4 rounded-full transition-all apple-btn-active shadow-md flex items-center justify-center gap-2"
            >
              <PlusCircle className="w-4 h-4" />
              <span>أضف تقييمك وتجربتك</span>
            </button>

            <div className="text-[11px] text-[#86868b] text-center font-bold">
              مفتوح لجميع المتدربين والخريجين
            </div>
          </div>

        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {reviewsList.length > 0 ? (
            reviewsList.slice(0, 6).map((item) => (
              <div
                key={item.id}
                className="bg-[#242426] border border-[#38383a] rounded-[22px] p-5 sm:p-6 flex flex-col justify-between apple-card-hover"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-9 h-9 rounded-full bg-[#0066cc] text-white font-bold text-[13px] flex items-center justify-center">
                        {item.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-bold text-[14px] text-white leading-snug">
                          {item.name}
                        </div>
                        <div className="text-[11px] text-[#86868b] font-bold">
                          {item.location || (item.country ? `${item.country} • ${item.city || ''}` : 'فلسطين')}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-0.5 text-[#ff9f0a]">
                      {[...Array(item.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                  </div>

                  <div className="inline-block bg-[#1a1a1c] border border-[#333336] text-[#2997ff] text-[11px] font-bold px-2.5 py-0.5 rounded-md mb-3">
                    {item.courseTaken || 'دورة أساسيات السوفت وير'}
                  </div>

                  <p className="text-[13px] text-[#d2d2d7] font-bold leading-relaxed mb-4">
                    "{item.comment}"
                  </p>
                </div>

                <div className="pt-3 border-t border-[#333336] flex items-center justify-between text-[11px] text-[#86868b] font-bold">
                  <span>{item.date || 'حديثاً'}</span>
                  <span className="text-[#30d158] flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>طالب معتمد</span>
                  </span>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full bg-[#242426] border border-[#38383a] rounded-[22px] p-8 text-center">
              <Star className="w-8 h-8 text-[#ff9f0a] mx-auto mb-2 opacity-60" />
              <h4 className="font-bold text-[16px] text-white mb-1">
                كن أول من يشارك تجربته وتقييمه!
              </h4>
              <p className="text-[13px] text-[#86868b] font-bold max-w-md mx-auto mb-4">
                شارك انطباعك عن التدريب العملي مع المحاضر يزن السلاق وكيف ساعدتك الدورة في صيانة وبرمجة سوفت وير الموبايل.
              </p>
              <button
                onClick={onOpenAddReviewModal}
                className="bg-[#0066cc] hover:bg-[#0071e3] text-white text-[13px] font-bold py-2.5 px-6 rounded-full transition-all"
              >
                أضف تقييمك الآن
              </button>
            </div>
          )}
        </div>

        {/* Bottom CTA Banner */}
        <div className="bg-gradient-to-r from-[#0066cc] to-[#004499] rounded-[24px] p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div>
            <h3 className="text-[18px] sm:text-[22px] font-bold text-white mb-1">
              انضم الآن إلى دفعة المتدربين القادمة
            </h3>
            <p className="text-[13px] text-[#d6e8ff] font-bold">
              12 ساعة تدريبية (6 محاضرات) تؤهلك فوراً لحل 80% من مشاكل السوق بسعر 600 ₪ فقط.
            </p>
          </div>

          <button
            onClick={() => onOpenCheckout('fundamentals')}
            className="bg-white hover:bg-[#f5f5f7] text-[#0066cc] text-[13px] font-bold px-7 py-3 rounded-full transition-all apple-btn-active shrink-0 shadow-md flex items-center gap-1.5"
          >
            <span>احجز مقعدك الآن</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
