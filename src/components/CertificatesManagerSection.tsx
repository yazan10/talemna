import React, { useState } from 'react';
import { Award, Search, CheckCircle2, ShieldCheck, QrCode, ExternalLink, Printer, PlusCircle, Sparkles, User, Calendar, FileText, Check } from 'lucide-react';
import { CertificateRecord } from '../types';
import { localDb } from '../db/localDatabase';

interface CertificatesSectionProps {
  onOpenViewerWithCert: (cert: CertificateRecord) => void;
  onOpenGenerateModal: () => void;
}

export const CertificatesManagerSection: React.FC<CertificatesSectionProps> = ({
  onOpenViewerWithCert,
  onOpenGenerateModal,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResult, setSearchResult] = useState<CertificateRecord | null | undefined>(undefined);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      setSearchResult(undefined);
      return;
    }
    const found = localDb.findCertificateByCode(searchQuery.trim());
    setSearchResult(found || null);
  };

  const certificateSpecs = [
    'تحمل اسم الطالب رباعيًا مع الاعتماد الرسمي الموثق.',
    'تحمل رقم تسلسلي خاص (YSM-XXX) للتوثيق المعتمد عالمياً.',
    'تحمل توقيع المدرب يزن السلاق وختم المركز التدريبي المعتمد.',
    'تؤكد إتمام الطالب 12 ساعة تدريبية (6 محاضرات عملية مكثفة).',
    'تذكر الأنظمة التي تم التدريب عليها (Android، HyperOS، iOS).',
    'تمنح نسخة ورقية أصلية + نسخة PDF رقمية قابلة للطباعة بدقة عالية.',
    'صالحة للاستخدام في التقديم على وظائف فني صيانة وبرمجة هواتف.'
  ];

  return (
    <section
      id="certificates-hub"
      className="w-full bg-[#ffffff] py-16 md:py-20 border-b border-[#e0e0e0] select-none"
    >
      <div className="max-w-[1140px] mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-[850px] mx-auto mb-10">
          <div className="inline-flex items-center gap-2 bg-[#f5f5f7] border border-[#e0e0e0] text-[#0066cc] text-[13px] font-bold px-3.5 py-1 rounded-full mb-3">
            <Award className="w-3.5 h-3.5" />
            <span>نظام الشهادات والتوثيق الرسمي الرقمي</span>
          </div>
          <h2 className="scroll-reveal edge-blur-x text-[28px] sm:text-[36px] font-bold text-[#1d1d1f] tracking-tight mb-3">
            شهادة إتمام دورة أساسيات صيانة السوفت وير للموبايل
          </h2>
          <p className="text-[15px] sm:text-[17px] text-[#555555] font-bold leading-relaxed">
            شهادة مهنية معتمدة من منصة تعليمنا برقم تسلسلي خاص (YSM-XXX) وكود QR للتحقق المباشر من صحة الشهادة في أي وقت ومن أي مكان.
          </p>
        </div>

        {/* Certificate Features & Information Box */}
        <div className="bg-[#f8f9fa] border border-[#e9ecef] rounded-[28px] p-6 sm:p-8 mb-10">
          <h3 className="text-[18px] sm:text-[20px] font-bold text-[#1d1d1f] mb-4 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#30d158]" />
            <span>مواصفات ومعلومات الشهادة الممنوحة:</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {certificateSpecs.map((spec, idx) => (
              <div key={idx} className="flex items-start gap-2.5 bg-white p-3.5 rounded-xl border border-[#e5e5ea] text-right">
                <Check className="w-4 h-4 text-[#30d158] shrink-0 mt-0.5" />
                <span className="text-[13px] sm:text-[14px] text-[#1d1d1f] font-bold leading-relaxed">
                  {spec}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Certificate Verification & Search Widget */}
        <div className="bg-[#ffffff] border border-[#e0e0e0] rounded-[28px] p-6 sm:p-8 shadow-lg max-w-[850px] mx-auto">
          <div className="text-center mb-6">
            <h3 className="text-[18px] font-bold text-[#1d1d1f] mb-1">
              🔍 بوابة التحقق من صحة الشهادات الصادرة
            </h3>
            <p className="text-[13px] text-[#7a7a7a] font-bold">
              أدخل كود الشهادة (مثال: YSM-001 أو yaz-001) للتحقق الفوري من سجلات منصة تعليمنا
            </p>
          </div>

          {/* Search Form */}
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-2.5 mb-4">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#86868b] absolute right-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="أدخل كود الشهادة مثل YSM-001..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-full pr-11 pl-4 py-3 text-[14px] text-[#1d1d1f] placeholder:text-[#999999] focus:outline-none focus:border-[#0066cc] font-bold"
              />
            </div>
            <button
              type="submit"
              className="bg-[#0066cc] hover:bg-[#0071e3] text-white text-[14px] font-bold px-6 py-3 rounded-full transition-all apple-btn-active shrink-0 shadow-sm"
            >
              فحص الشهادة
            </button>
          </form>

          {/* Quick Code Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-bold text-[#7a7a7a]">
            <span>شهادات تجريبية سريعة للفحص:</span>
            {['YSM-001', 'YSM-002', 'YSM-003', 'yaz-001'].map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => {
                  setSearchQuery(code);
                  const found = localDb.findCertificateByCode(code);
                  setSearchResult(found || null);
                }}
                className="bg-[#f0f7ff] hover:bg-[#0066cc] hover:text-white border border-[#b3d7ff] px-3 py-1 rounded-full text-[#0066cc] transition-all font-mono font-bold"
              >
                {code}
              </button>
            ))}
          </div>

          {/* Search Results Display */}
          {searchResult !== undefined && (
            <div className="mt-6 pt-6 border-t border-[#e0e0e0] animate-in fade-in">
              {searchResult ? (
                <div className="bg-[#f0fdf4] border border-[#bbf7d0] rounded-[20px] p-5 shadow-xs space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#bbf7d0] pb-3">
                    <div className="flex items-center gap-2 text-emerald-700 font-bold text-[14px]">
                      <CheckCircle2 className="w-5 h-5" />
                      <span>شهادة موثقة وصحيحة 100% في سجلات منصة تعليمنا</span>
                    </div>
                    <span className="text-[12px] font-mono bg-white text-[#0066cc] border border-[#b3d7ff] px-3 py-0.5 rounded-full font-bold">
                      {searchResult.certificateCode}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-[13px]">
                    <div>
                      <div className="text-[11px] text-[#86868b] font-bold">اسم الخريج الرباعي:</div>
                      <div className="text-[15px] font-bold text-[#1d1d1f]">{searchResult.studentName}</div>
                      <div className="text-[11px] text-[#7a7a7a] font-bold">الدولة: {searchResult.studentCountry}</div>
                    </div>

                    <div>
                      <div className="text-[11px] text-[#86868b] font-bold">الدورة التدريبية:</div>
                      <div className="text-[13px] font-bold text-[#1d1d1f] leading-snug">دورة أساسيات صيانة السوفت وير للموبايل (Android - HyperOS - iOS)</div>
                      <div className="text-[11px] text-[#0066cc] font-bold">12 ساعة تدريبية (6 محاضرات)</div>
                    </div>

                    <div>
                      <div className="text-[11px] text-[#86868b] font-bold">التقدير وتاريخ الإصدار:</div>
                      <div className="text-[13px] font-bold text-[#0066cc]">{searchResult.grade}</div>
                      <div className="text-[11px] text-[#7a7a7a] font-bold">{searchResult.issueDate}</div>
                    </div>
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button
                      onClick={() => onOpenViewerWithCert(searchResult)}
                      className="bg-[#0066cc] hover:bg-[#0071e3] text-white text-[13px] font-bold px-4 py-2 rounded-xl transition-all apple-btn-active flex items-center gap-1.5 shadow-sm"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>عرض الشهادة كاملة والطباعة</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="bg-[#fff5f5] border border-[#fecaca] rounded-[18px] p-5 text-center text-[#e11d48]">
                  <div className="font-bold text-[14px] mb-1">لم يتم العثور على شهادة بهذا الرقم</div>
                  <div className="text-[12px] text-[#666666]">يرجى التأكد من كتابة الكود بشكل صحيح (مثال: YSM-001) أو التواصل مع إدارة المنصة.</div>
                </div>
              )}
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
