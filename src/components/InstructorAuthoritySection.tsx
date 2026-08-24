import React from 'react';
import { CONTACT_INFO } from '../types';
import { CheckCircle2, MessageCircle, Instagram, ShieldCheck, Award, Terminal, Cpu, PhoneCall, ArrowLeft, GraduationCap } from 'lucide-react';

interface InstructorProps {
  onOpenConsultation: () => void;
  onOpenCheckout: () => void;
}

export const InstructorAuthoritySection: React.FC<InstructorProps> = ({
  onOpenConsultation,
  onOpenCheckout,
}) => {
  return (
    <section
      id="instructor-profile"
      className="w-full bg-[#f5f5f7] py-16 md:py-20 border-b border-[#e0e0e0] select-none"
    >
      <div className="max-w-[1140px] mx-auto px-4 md:px-8">
        
        {/* Main Card */}
        <div className="bg-[#ffffff] border border-[#e0e0e0] rounded-[28px] p-6 sm:p-8 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center shadow-lg">
          
          {/* Left Column: Instructor Visual Bio Card */}
          <div className="lg:col-span-5 bg-[#171718] text-white rounded-[24px] p-6 sm:p-8 flex flex-col justify-between space-y-6 relative overflow-hidden border border-[#333333] shadow-xl">
            {/* Background pattern */}
            <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-[#0066cc]/20 rounded-full blur-3xl pointer-events-none" />

            <div>
              {/* Badge */}
              <div className="inline-flex items-center gap-1.5 bg-[#242426] border border-[#444446] text-[#2997ff] text-[12px] font-bold px-3 py-1 rounded-full mb-4">
                <GraduationCap className="w-3.5 h-3.5" />
                <span>إشراف وتدريب مباشر معتمد</span>
              </div>

              {/* Photo & Name Avatar */}
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-tr from-[#0066cc] to-[#2997ff] text-white flex items-center justify-center font-bold text-[24px] shadow-lg border-2 border-white/20">
                  YS
                </div>
                <div>
                  <h3 className="text-[22px] sm:text-[24px] font-bold text-white tracking-tight">
                    {CONTACT_INFO.instructorName}
                  </h3>
                  <div className="text-[13px] text-[#2997ff] font-bold">
                    Yazan Al-Salaq
                  </div>
                  <div className="text-[12px] text-[#86868b] font-bold mt-0.5">
                    مدرب وخبير صيانة سوفت وير الموبايل
                  </div>
                </div>
              </div>

              <p className="text-[13px] sm:text-[14px] text-[#cccccc] font-bold leading-relaxed mb-4">
                {CONTACT_INFO.instructorBio}
              </p>

              <div className="space-y-2 border-t border-[#2c2c2e] pt-4 text-[12px]">
                <div className="flex items-center gap-2 text-[#e0e0e0] font-bold">
                  <Terminal className="w-4 h-4 text-[#2997ff]" />
                  <span>تدريب على بيئات Windows & Mac وأنظمة الأجهزة</span>
                </div>
                <div className="flex items-center gap-2 text-[#e0e0e0] font-bold">
                  <Award className="w-4 h-4 text-[#30d158]" />
                  <span>بروتوكول تشخيص عملي يحل 80% من مشاكل السوق</span>
                </div>
                <div className="flex items-center gap-2 text-[#e0e0e0] font-bold">
                  <Cpu className="w-4 h-4 text-[#ff9f0a]" />
                  <span>شرح معماريات المعالجات (Qualcomm, MTK, Apple Silicon)</span>
                </div>
              </div>
            </div>

            {/* Direct Connect Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 bg-[#25D366] hover:bg-[#20bd5a] text-white text-[12px] font-bold py-2.5 px-4 rounded-full transition-all flex items-center justify-center gap-2 shadow-sm apple-btn-active"
              >
                <MessageCircle className="w-4 h-4" />
                <span>واتساب: {CONTACT_INFO.whatsappDisplay}</span>
              </a>

              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="bg-[#242426] hover:bg-[#2e2e30] text-[#f5f5f7] border border-[#444446] text-[12px] font-bold py-2.5 px-4 rounded-full transition-all flex items-center justify-center gap-2 apple-btn-active"
              >
                <Instagram className="w-4 h-4 text-[#E1306C]" />
                <span>@{CONTACT_INFO.instagram}</span>
              </a>
            </div>

          </div>

          {/* Right Column: Training Methodology & Pledge */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="text-[12px] font-bold uppercase tracking-wider text-[#0066cc] mb-1.5">
                منهجية التدريب العملي في منصة تعليمنا
              </div>
              <h2 className="text-[24px] sm:text-[30px] font-bold text-[#1d1d1f] tracking-tight leading-snug mb-3">
                تأسيس سليم ينقلك من نقطة الصفر إلى التعامل الواثق مع الأجهزة
              </h2>
              <p className="text-[14px] sm:text-[15px] text-[#555555] font-bold leading-relaxed">
                في هذه الدورة (12 ساعة تدريبية، 6 محاضرات)، ركزت على أن يتعلم المتدرب كيف يفكر ويشخص العطل أولاً قبل الضغط على أي زر. لا نكتفي بالشرح النظري، بل نطبق على أجهزة حقيقية لفهم أوضاع Safe Mode و DFU وعمل الباك أب وحل مشاكل البطء والامتلاء.
              </p>
            </div>

            {/* 4 Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="bg-[#f5f5f7] p-4 rounded-2xl border border-[#e0e0e0]">
                <div className="flex items-center gap-2 text-[13px] font-bold text-[#1d1d1f] mb-1">
                  <CheckCircle2 className="w-4 h-4 text-[#0066cc]" />
                  <span>تطبيق عملي على أجهزة حقيقية</span>
                </div>
                <p className="text-[12px] text-[#666666] font-bold leading-relaxed">
                  تطبيق كل خطوة على أجهزة Android و HyperOS و iOS لترسيخ المعلومة في ذهن المتدرب.
                </p>
              </div>

              <div className="bg-[#f5f5f7] p-4 rounded-2xl border border-[#e0e0e0]">
                <div className="flex items-center gap-2 text-[13px] font-bold text-[#1d1d1f] mb-1">
                  <CheckCircle2 className="w-4 h-4 text-[#0066cc]" />
                  <span>متابعة وتوجيه أثناء التدريب</span>
                </div>
                <p className="text-[12px] text-[#666666] font-bold leading-relaxed">
                  إشراف مباشر وإجابة عن جميع التساؤلات والمشاكل التي تظهر أثناء التطبيق.
                </p>
              </div>

              <div className="bg-[#f5f5f7] p-4 rounded-2xl border border-[#e0e0e0]">
                <div className="flex items-center gap-2 text-[13px] font-bold text-[#1d1d1f] mb-1">
                  <CheckCircle2 className="w-4 h-4 text-[#0066cc]" />
                  <span>حل 80% من مشاكل السوق</span>
                </div>
                <p className="text-[12px] text-[#666666] font-bold leading-relaxed">
                  التركيز على أكثر الأعطال شيوعاً مثل الامتلاء، التعليق، الإعلانات، وعمليات ضبط المصنع الآمنة.
                </p>
              </div>

              <div className="bg-[#f5f5f7] p-4 rounded-2xl border border-[#e0e0e0]">
                <div className="flex items-center gap-2 text-[13px] font-bold text-[#1d1d1f] mb-1">
                  <CheckCircle2 className="w-4 h-4 text-[#0066cc]" />
                  <span>شهادة معتمدة برمز QR</span>
                </div>
                <p className="text-[12px] text-[#666666] font-bold leading-relaxed">
                  شهادة إتمام رسمية برقم كود خاص (yaz-XXX) تؤكد إتمام 12 ساعة تدريبية وتصلح للتقديم للوظائف.
                </p>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
              <button
                onClick={onOpenCheckout}
                className="w-full sm:w-auto bg-[#0066cc] hover:bg-[#0071e3] text-white text-[13px] font-bold px-6 py-3 rounded-full transition-all apple-btn-active shadow-md flex items-center justify-center gap-2"
              >
                <span>سجل في الدورة الآن (600 ₪)</span>
                <ArrowLeft className="w-4 h-4" />
              </button>

              <button
                onClick={onOpenConsultation}
                className="w-full sm:w-auto bg-[#ffffff] hover:bg-[#f5f5f7] text-[#1d1d1f] border border-[#d2d2d7] text-[13px] font-bold px-5 py-3 rounded-full transition-all apple-btn-active flex items-center justify-center gap-2"
              >
                <PhoneCall className="w-4 h-4 text-[#0066cc]" />
                <span>حجز مكالمة استفسار</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
