import React, { useState } from 'react';
import { DIAGNOSTIC_CASES } from '../data/coursesData';
import { DiagnosticCase, CourseTier, PlatformCategory } from '../types';
import { Wrench, CheckCircle2, ShieldAlert, Cpu, ArrowLeft, Smartphone, Apple, Flame, Check } from 'lucide-react';

interface WorkbenchSimulatorProps {
  onOpenCheckout: (trackId: CourseTier) => void;
}

export const SoftwareWorkbenchSimulator: React.FC<WorkbenchSimulatorProps> = ({
  onOpenCheckout,
}) => {
  const [platformFilter, setPlatformFilter] = useState<PlatformCategory>('all');
  const filteredCases = DIAGNOSTIC_CASES.filter((c) => {
    if (platformFilter === 'all') return true;
    return c.platform === platformFilter;
  });

  const [selectedCaseId, setSelectedCaseId] = useState<string>(filteredCases[0]?.id || DIAGNOSTIC_CASES[0].id);

  const currentCase = DIAGNOSTIC_CASES.find((c) => c.id === selectedCaseId) || filteredCases[0] || DIAGNOSTIC_CASES[0];

  return (
    <section id="diagnostic-lab" className="w-full bg-[#ffffff] py-16 md:py-20 border-b border-[#e0e0e0] select-none">
      <div className="max-w-[1140px] mx-auto px-4 md:px-8">
        
        {/* Header */}
        <div className="text-center max-w-[850px] mx-auto mb-10">
          <div className="inline-flex items-center gap-2 bg-[#f5f5f7] border border-[#e0e0e0] text-[#0066cc] text-[13px] font-bold px-3.5 py-1 rounded-full mb-3">
            <Wrench className="w-3.5 h-3.5" />
            <span>مختبر التشخيص العملي التفاعلي</span>
          </div>
          <h2 className="text-[28px] sm:text-[36px] font-bold text-[#1d1d1f] tracking-tight mb-3">
            نماذج من الأعطال التي ستتعلم حلها في الدورة
          </h2>
          <p className="text-[15px] sm:text-[17px] text-[#555555] font-bold leading-relaxed">
            اختر حالة حقيقية وشاهد كيف يتم تشخيصها ومعالجتها خطوة بخطوة على هواتف Android و HyperOS و iOS.
          </p>
        </div>

        {/* Platform Quick Filter */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex items-center gap-1.5 bg-[#f5f5f7] p-1.5 rounded-full border border-[#d2d2d7]">
            <button
              onClick={() => {
                setPlatformFilter('all');
                setSelectedCaseId(DIAGNOSTIC_CASES[0].id);
              }}
              className={`px-3 py-1 rounded-full text-[12px] font-bold transition-all apple-btn-active ${
                platformFilter === 'all'
                  ? 'bg-[#0066cc] text-white shadow-xs'
                  : 'text-[#555555] hover:text-[#1d1d1f]'
              }`}
            >
              جميع الحالات
            </button>
            <button
              onClick={() => {
                setPlatformFilter('hyperos');
                const found = DIAGNOSTIC_CASES.find(c => c.platform === 'hyperos');
                if (found) setSelectedCaseId(found.id);
              }}
              className={`flex items-center gap-1 px-3 py-1 rounded-full text-[12px] font-bold transition-all apple-btn-active ${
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
                setPlatformFilter('ios');
                const found = DIAGNOSTIC_CASES.find(c => c.platform === 'ios');
                if (found) setSelectedCaseId(found.id);
              }}
              className={`flex items-center gap-1 px-3 py-1 rounded-full text-[12px] font-bold transition-all apple-btn-active ${
                platformFilter === 'ios'
                  ? 'bg-[#1d1d1f] text-white shadow-xs'
                  : 'text-[#555555] hover:text-[#1d1d1f]'
              }`}
            >
              <Apple className="w-3 h-3" />
              <span>iOS</span>
            </button>
            <button
              onClick={() => {
                setPlatformFilter('android');
                const found = DIAGNOSTIC_CASES.find(c => c.platform === 'android');
                if (found) setSelectedCaseId(found.id);
              }}
              className={`flex items-center gap-1 px-3 py-1 rounded-full text-[12px] font-bold transition-all apple-btn-active ${
                platformFilter === 'android'
                  ? 'bg-[#3DDC84] text-[#003918] shadow-xs'
                  : 'text-[#555555] hover:text-[#1d1d1f]'
              }`}
            >
              <Smartphone className="w-3 h-3" />
              <span>Android</span>
            </button>
          </div>
        </div>

        {/* Interactive Workspace Container */}
        <div className="bg-[#f5f5f7] border border-[#e0e0e0] rounded-[28px] p-4 sm:p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 shadow-md">
          
          {/* Left: Case Selector Tabs */}
          <div className="lg:col-span-4 space-y-2.5">
            <div className="text-[12px] font-bold text-[#7a7a7a] px-2 uppercase tracking-wider mb-1">
              اختر حالة العطل:
            </div>

            {filteredCases.map((c) => {
              const isSelected = c.id === currentCase.id;
              return (
                <button
                  key={c.id}
                  onClick={() => setSelectedCaseId(c.id)}
                  className={`w-full text-right p-4 rounded-2xl transition-all apple-btn-active border text-sm ${
                    isSelected
                      ? 'bg-[#ffffff] border-[#0066cc] text-[#1d1d1f] shadow-md'
                      : 'bg-[#fafafc] border-transparent hover:border-[#d2d2d7] text-[#555555]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[11px] font-bold bg-[#e5e5ea] text-[#1d1d1f] px-2 py-0.5 rounded-md flex items-center gap-1">
                      {c.platform === 'hyperos' ? <Flame className="w-3 h-3 text-[#ff6900]" /> : c.platform === 'ios' ? <Apple className="w-3 h-3 text-[#1d1d1f]" /> : <Smartphone className="w-3 h-3 text-[#3DDC84]" />}
                      <span>{c.brand}</span>
                    </span>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                      تطبيق عملي
                    </span>
                  </div>

                  <div className="font-bold text-[14px] text-[#1d1d1f] line-clamp-1 mb-1">
                    {c.device}
                  </div>
                  <div className="text-[12px] text-[#7a7a7a] font-bold line-clamp-2 leading-relaxed">
                    {c.problemTitle}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Diagnostic Breakdown */}
          <div className="lg:col-span-8 bg-[#ffffff] border border-[#e0e0e0] rounded-[22px] p-6 sm:p-8 space-y-6 shadow-sm">
            
            {/* Case Title Banner */}
            <div className="border-b border-[#e0e0e0] pb-4">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="text-[12px] font-bold text-[#0066cc] bg-[#0066cc]/10 px-2.5 py-0.5 rounded-full">
                  {currentCase.courseRef}
                </span>
                <span className="text-[12px] text-[#7a7a7a] font-bold">
                  الجهاز: {currentCase.device}
                </span>
              </div>
              <h3 className="text-[18px] sm:text-[20px] font-bold text-[#1d1d1f] leading-snug">
                {currentCase.problemTitle}
              </h3>
            </div>

            {/* Diagnostics Analysis Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[13px]">
              <div className="bg-[#fff9eb] border border-[#fde68a] p-3.5 rounded-[14px]">
                <div className="flex items-center gap-1.5 font-bold text-[#92400e] mb-1">
                  <ShieldAlert className="w-4 h-4" />
                  <span>الأعراض الظاهرة (Symptom):</span>
                </div>
                <p className="text-[#78350f] font-bold leading-relaxed">
                  {currentCase.symptom}
                </p>
              </div>

              <div className="bg-[#f0fdf4] border border-[#bbf7d0] p-3.5 rounded-[14px]">
                <div className="flex items-center gap-1.5 font-bold text-[#166534] mb-1">
                  <Cpu className="w-4 h-4" />
                  <span>السبب الجذري التقني (Root Cause):</span>
                </div>
                <p className="text-[#14532d] font-bold leading-relaxed">
                  {currentCase.rootCause}
                </p>
              </div>
            </div>

            {/* Tools Required */}
            <div>
              <div className="text-[12px] font-bold text-[#7a7a7a] mb-2">الأدوات والبرامج المستخدمة في الحل:</div>
              <div className="flex flex-wrap gap-2">
                {currentCase.requiredTools.map((tool, idx) => (
                  <span
                    key={idx}
                    className="bg-[#f5f5f7] border border-[#d2d2d7] text-[#1d1d1f] text-[12px] font-bold px-3 py-1 rounded-lg"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Step-by-Step Resolution */}
            <div className="space-y-3 pt-2">
              <div className="text-[13px] font-bold text-[#1d1d1f]">خطوات الحل الميداني:</div>
              <div className="space-y-2">
                {currentCase.steps.map((step, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-[13px] text-[#333333] font-bold bg-[#f8f9fa] p-3 rounded-xl border border-[#e9ecef]">
                    <span className="w-5 h-5 rounded-full bg-[#0066cc] text-white flex items-center justify-center text-[11px] font-bold shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA inside Case */}
            <div className="pt-4 border-t border-[#e0e0e0] flex items-center justify-between">
              <span className="text-[12px] text-[#7a7a7a] font-bold">
                تعلم هذا العطل بالتفصيل العملي في الدورة
              </span>
              <button
                onClick={() => onOpenCheckout('fundamentals')}
                className="bg-[#0066cc] hover:bg-[#0071e3] text-white text-[12px] font-bold px-4 py-2 rounded-full transition-all apple-btn-active flex items-center gap-1 shadow-xs"
              >
                <span>احجز مقعدك بالدورة</span>
                <ArrowLeft className="w-3 h-3" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
