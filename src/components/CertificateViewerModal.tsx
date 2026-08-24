import React, { useState } from 'react';
import { CertificateRecord, CONTACT_INFO } from '../types';
import { TemplateCertificateView, downloadCertificatePdf } from './TemplateCertificateView';
import { getCertTemplate } from './certTemplates';
import { X, Printer, ShieldCheck, QrCode, CheckCircle2, Award, Sparkles, GraduationCap, Copy, Check, Share2, MessageCircle, Truck, Download, Loader2 } from 'lucide-react';

interface CertificateViewerModalProps {
  certificate: CertificateRecord | null;
  isOpen: boolean;
  onClose: () => void;
}

export const CertificateViewerModal: React.FC<CertificateViewerModalProps> = ({
  certificate,
  isOpen,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);
  const [pdfGenerating, setPdfGenerating] = useState(false);

  if (!isOpen || !certificate) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPdf = async () => {
    if (pdfGenerating || !certificate) return;
    setPdfGenerating(true);
    try {
      // Give the template image a moment if it just mounted
      await new Promise((r) => setTimeout(r, 300));
      if (isComprehensive) {
        await downloadCertificatePdf(
          'template-certificate-root',
          `شهادة-${certificate.certificateCode}-${certificate.studentName}.pdf`
        );
      } else {
        window.print();
      }
    } catch {
      window.print();
    } finally {
      setPdfGenerating(false);
    }
  };

  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://yazansallaq.com';
  const directCertUrl = `${origin}/?cert=${certificate.certificateCode}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(directCertUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleWhatsAppShare = () => {
    const text = `🎓 شهادة إتمام وتفوق معتمدة من منصة تعليمنا لتدريب صيانة سوفت وير الموبايل\nالمتدرب: ${certificate.studentName}\nالدورة: ${certificate.courseTitle}\nالمعدل المئوي: ${certificate.percentageScore ? `${certificate.percentageScore}%` : 'ناجح باقتدار'}\nالتقدير: ${certificate.grade}\n\n🔗 رابط التحقق من صحة الشهادة:\n${directCertUrl}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  const isComprehensive = certificate.trackId === 'comprehensive' || certificate.courseId === 'comprehensive' || certificate.certificateCode.includes('CMP') || certificate.courseTitle.includes('الشاملة');
  const hours = certificate.totalHours || (isComprehensive ? 45 : 12);
  const lectures = certificate.totalLectures || (isComprehensive ? 18 : 6);
  const percentage = certificate.percentageScore || 94;

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 overflow-y-auto select-none font-['IBM_Plex_Sans_Arabic'] print:p-0 print:bg-white print:static" dir="rtl">
      <div className="bg-[#ffffff] text-[#1d1d1f] rounded-[24px] sm:rounded-[32px] max-w-[960px] w-full border border-[#e0e0e0] shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 my-auto max-h-[96vh] flex flex-col print:max-w-none print:max-h-none print:border-none print:shadow-none print:rounded-none">
        
        {/* Modal Top Action Bar (Hidden on Print) */}
        <div className="bg-[#18181b] border-b border-[#27272a] px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3 shrink-0 print:hidden text-white">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#c5a059]/20 border border-[#c5a059]/40 text-[#f7d070] flex items-center justify-center font-bold shrink-0">
              <Award className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-[14px] sm:text-[15px] font-bold text-white">
                  الشهادة الرسمية المعتمدة {isComprehensive ? '(الدورة الشاملة)' : ''}
                </h3>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full font-bold">
                  موثقة ومعتمدة ✓
                </span>
              </div>
              <div className="text-[11px] font-mono text-[#a1a1aa] font-bold">
                كود الاعتماد: <span className="text-[#f7d070]">{certificate.certificateCode}</span> • المعدل: <span className="text-emerald-400 font-bold">{percentage}%</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
            <button
              onClick={handleCopyLink}
              className="bg-[#27272a] hover:bg-[#3f3f46] text-gray-200 text-[11.5px] font-bold px-3 py-1.5 rounded-full transition-all flex items-center gap-1 border border-zinc-700 active:scale-95"
              title="نسخ الرابط المباشر للشهادة"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-gray-400" />}
              <span>{copied ? 'تم النسخ' : 'نسخ الرابط'}</span>
            </button>

            <button
              onClick={handleWhatsAppShare}
              className="bg-[#25D366]/20 hover:bg-[#25D366]/30 text-[#25D366] border border-[#25D366]/40 text-[11.5px] font-bold px-3 py-1.5 rounded-full transition-all flex items-center gap-1 active:scale-95"
              title="مشاركة الشهادة عبر واتساب"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>مشاركة</span>
            </button>

            <button
              onClick={handleDownloadPdf}
              disabled={pdfGenerating}
              className="bg-gradient-to-r from-[#c5a059] to-[#d4af37] hover:from-[#d4af37] hover:to-[#e5c158] text-[#111111] text-[12px] font-black px-4 py-1.5 rounded-full transition-all flex items-center gap-1.5 shadow-md active:scale-95 disabled:opacity-60"
              title="تحميل الشهادة PDF مجاناً بجودة عالية"
            >
              {pdfGenerating ? (
                <Loader2 className="w-3.5 h-3.5 text-[#111111] animate-spin" />
              ) : (
                <Download className="w-3.5 h-3.5 text-[#111111]" />
              )}
              <span>{pdfGenerating ? 'جاري التوليد...' : 'تحميل PDF مجاني'}</span>
            </button>

            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-[#27272a] hover:bg-[#3f3f46] text-gray-400 hover:text-white flex items-center justify-center transition-colors"
              aria-label="إغلاق"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Certificate Display Area */}
        <div className="p-2 sm:p-6 md:p-8 overflow-y-auto bg-[#0d111a] flex justify-center print:p-0 print:bg-white">

          {isComprehensive || getCertTemplate(certificate.trackId || certificate.courseId) ? (
            /* ===== Custom uploaded template for this course ===== */
            <div id="template-certificate-root" className="w-full max-w-[900px] print:max-w-none">
              <TemplateCertificateView
                certificate={certificate}
                templateSrc={getCertTemplate(certificate.trackId || certificate.courseId)!}
              />
            </div>
          ) : (
          <div
            id="printable-certificate"
            className="w-full max-w-[860px] aspect-[1.414/1] bg-[#ffffff] text-[#0a0f1d] rounded-[8px] sm:rounded-[12px] shadow-2xl relative overflow-hidden flex flex-col justify-between p-6 sm:p-10 md:p-12 print:shadow-none print:rounded-none print:w-full print:max-w-none print:m-0"
            style={{
              backgroundImage: `
                radial-gradient(circle at 50% 50%, rgba(240, 243, 248, 0.8) 0%, rgba(255, 255, 255, 1) 100%),
                linear-gradient(135deg, rgba(200, 160, 80, 0.03) 25%, transparent 25%),
                linear-gradient(225deg, rgba(200, 160, 80, 0.03) 25%, transparent 25%),
                linear-gradient(45deg, rgba(200, 160, 80, 0.03) 25%, transparent 25%),
                linear-gradient(315deg, rgba(200, 160, 80, 0.03) 25%, transparent 25%)
              `,
              backgroundPosition: '0 0, 20px 0, 20px -20px, 0px 20px, 0px 0px',
              backgroundSize: '100% 100%, 40px 40px, 40px 40px, 40px 40px, 40px 40px',
            }}
          >

            {/* ====== 1. GEOMETRIC CORNER ACCENTS (Dark Navy & Bevel Gold) ====== */}
            
            {/* Top-Left Polygonal Corner */}
            <div className="absolute top-0 left-0 w-[140px] sm:w-[190px] md:w-[230px] h-[100px] sm:h-[130px] md:h-[160px] pointer-events-none z-10">
              <svg viewBox="0 0 240 160" className="w-full h-full">
                {/* Dark Navy Base */}
                <polygon points="0,0 240,0 170,45 80,45 0,160" fill="#0c1322" />
                <polygon points="0,0 180,0 120,40 0,140" fill="#131c2e" />
                {/* Gold Bevels */}
                <polygon points="170,45 240,0 220,0 160,40" fill="#d4af37" />
                <polygon points="80,45 170,45 160,40 75,40" fill="#f3d078" />
                <polygon points="0,160 80,45 75,40 0,140" fill="#aa802c" />
                <polygon points="15,10 75,10 65,25 5,25" fill="#f7d98d" opacity="0.9" />
              </svg>
            </div>

            {/* Top-Right Polygonal Corner */}
            <div className="absolute top-0 right-0 w-[140px] sm:w-[190px] md:w-[230px] h-[100px] sm:h-[130px] md:h-[160px] pointer-events-none z-10">
              <svg viewBox="0 0 240 160" className="w-full h-full">
                {/* Dark Navy Base */}
                <polygon points="240,0 0,0 70,45 160,45 240,160" fill="#0c1322" />
                <polygon points="240,0 60,0 120,40 240,140" fill="#131c2e" />
                {/* Gold Bevels */}
                <polygon points="70,45 0,0 20,0 80,40" fill="#d4af37" />
                <polygon points="160,45 70,45 80,40 165,40" fill="#f3d078" />
                <polygon points="240,160 160,45 165,40 240,140" fill="#aa802c" />
                <polygon points="225,10 165,10 175,25 235,25" fill="#f7d98d" opacity="0.9" />
              </svg>
            </div>

            {/* Bottom-Left Polygonal Corner */}
            <div className="absolute bottom-0 left-0 w-[140px] sm:w-[190px] md:w-[230px] h-[100px] sm:h-[130px] md:h-[160px] pointer-events-none z-10">
              <svg viewBox="0 0 240 160" className="w-full h-full">
                {/* Dark Navy Base */}
                <polygon points="0,160 240,160 170,115 80,115 0,0" fill="#0c1322" />
                <polygon points="0,160 180,160 120,120 0,20" fill="#131c2e" />
                {/* Gold Bevels */}
                <polygon points="170,115 240,160 220,160 160,120" fill="#d4af37" />
                <polygon points="80,115 170,115 160,120 75,120" fill="#f3d078" />
                <polygon points="0,0 80,115 75,120 0,20" fill="#aa802c" />
              </svg>
            </div>

            {/* Bottom-Right Polygonal Corner */}
            <div className="absolute bottom-0 right-0 w-[140px] sm:w-[190px] md:w-[230px] h-[100px] sm:h-[130px] md:h-[160px] pointer-events-none z-10">
              <svg viewBox="0 0 240 160" className="w-full h-full">
                {/* Dark Navy Base */}
                <polygon points="240,160 0,160 70,115 160,115 240,0" fill="#0c1322" />
                <polygon points="240,160 60,160 120,120 240,20" fill="#131c2e" />
                {/* Gold Bevels */}
                <polygon points="70,115 0,160 20,160 80,120" fill="#d4af37" />
                <polygon points="160,115 70,115 80,120 165,120" fill="#f3d078" />
                <polygon points="240,0 160,115 165,120 240,20" fill="#aa802c" />
              </svg>
            </div>

            {/* Subtle Perimeter Border */}
            <div className="absolute inset-2 sm:inset-3 border border-[#d4af37]/30 pointer-events-none z-0" />
            <div className="absolute inset-3 sm:inset-4 border border-[#0c1322]/15 pointer-events-none z-0" />

            {/* ====== 2. TOP-LEFT MEDALLION WITH RIBBON ====== */}
            <div className="absolute top-5 sm:top-7 left-6 sm:left-10 z-20 flex flex-col items-center">
              {/* Outer Silver / Gold Round Medallion */}
              <div className="relative w-14 h-14 sm:w-18 sm:h-18 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-[#ffffff] via-[#e2e8f0] to-[#94a3b8] p-1 shadow-xl flex items-center justify-center border-2 border-[#d4af37]">
                {/* Inner Gold Concentric Seal */}
                <div className="w-full h-full rounded-full bg-gradient-to-br from-[#f6d365] via-[#d4af37] to-[#8a6417] p-1 flex items-center justify-center shadow-inner">
                  <div className="w-full h-full rounded-full border border-white/60 flex flex-col items-center justify-center text-[#2a1b02] text-center p-0.5">
                    <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#ffffff] fill-white animate-pulse" />
                    <span className="text-[7px] sm:text-[8.5px] font-black uppercase tracking-wider text-[#1a1202]">
                      TAALIMNA
                    </span>
                    <span className="text-[6px] sm:text-[7px] font-bold text-white/90">
                      معتمدة 100%
                    </span>
                  </div>
                </div>
              </div>

              {/* Hanging White/Gold Ribbon Tails */}
              <div className="flex justify-center gap-1.5 -mt-2">
                <div className="w-3 sm:w-4 h-7 sm:h-9 bg-gradient-to-b from-[#ffffff] to-[#e2e8f0] border-x border-b border-[#d4af37] clip-ribbon shadow-md" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 80%, 0 100%)' }} />
                <div className="w-3 sm:w-4 h-7 sm:h-9 bg-gradient-to-b from-[#ffffff] to-[#e2e8f0] border-x border-b border-[#d4af37] clip-ribbon shadow-md" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 80%, 0 100%)' }} />
              </div>
            </div>

            {/* ====== 3. TOP-CENTER GOLD RIBBON BANNER ====== */}
            <div className="relative z-20 flex flex-col items-center text-center mt-1 sm:mt-2">
              
              {/* 3D Folded Gold Ribbon Header */}
              <div className="relative inline-flex items-center justify-center px-8 sm:px-14 py-2 sm:py-2.5 shadow-lg max-w-[90%]">
                {/* Left Swallowtail Notch */}
                <div
                  className="absolute -left-4 sm:-left-6 top-1 bottom-1 w-6 sm:w-8 bg-gradient-to-r from-[#947020] to-[#b88e2c] -z-10 shadow-md"
                  style={{ clipPath: 'polygon(100% 0, 0 50%, 100% 100%, 80% 50%)' }}
                />
                {/* Right Swallowtail Notch */}
                <div
                  className="absolute -right-4 sm:-right-6 top-1 bottom-1 w-6 sm:w-8 bg-gradient-to-l from-[#947020] to-[#b88e2c] -z-10 shadow-md"
                  style={{ clipPath: 'polygon(0 0, 100% 50%, 0 100%, 20% 50%)' }}
                />
                
                {/* Center Golden Banner Body */}
                <div className="bg-gradient-to-r from-[#b3892d] via-[#e5c158] to-[#b3892d] text-[#120d02] border-y border-[#fce289] px-6 sm:px-10 py-1.5 sm:py-2 shadow-md rounded-xs">
                  <h2 className="text-[13px] sm:text-[16px] md:text-[18px] font-black tracking-wide text-[#1c1404] uppercase font-sans">
                    شهادة إتمام وتفوق معتمدة
                  </h2>
                </div>
              </div>

              {/* Sub-Header English / Platform */}
              <div className="text-[9px] sm:text-[10.5px] font-bold text-[#64748b] tracking-widest uppercase mt-2">
                TAALIMNA ACADEMY FOR MOBILE SOFTWARE & FIRMWARE ENGINEERING
              </div>
            </div>

            {/* ====== 4. MAIN CERTIFICATE CONTENT & RECIPIENT ====== */}
            <div className="relative z-20 text-center my-3 sm:my-5 space-y-2 sm:space-y-3">
              
              <p className="text-[12px] sm:text-[14px] text-[#475569] font-bold">
                تشهد إدارة منصة تعليمنا والمدرب المعتمد بأن المتدرب:
              </p>

              {/* Student 4-Part Full Name */}
              <div className="relative inline-block my-1 sm:my-2">
                <h1 className="text-[22px] sm:text-[30px] md:text-[36px] font-black text-[#0f172a] tracking-tight leading-tight px-6 py-1">
                  {certificate.studentName}
                </h1>
                {/* Elegant Underline Accent */}
                <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent mx-auto mt-0.5" />
              </div>

              <p className="text-[11px] sm:text-[13px] text-[#475569] font-bold">
                قد أتم بنجاح واقتدار متطلبات البرنامج التدريبي المهني المكثف:
              </p>

              {/* Course Title Badge */}
              <div className="max-w-[620px] mx-auto bg-gradient-to-r from-slate-50 via-amber-50/40 to-slate-50 border border-[#d4af37]/40 rounded-xl py-2 sm:py-2.5 px-4 shadow-2xs">
                <h3 className="text-[14px] sm:text-[17px] md:text-[19px] font-black text-[#0f172a]">
                  {certificate.courseTitle}
                </h3>
                <span className="block text-[11px] sm:text-[12px] text-[#b8860b] font-bold mt-0.5">
                  (Android • HyperOS • iOS & All SoC Processors - EDL & TestPoint)
                </span>
              </div>

              {/* Central Golden Flourish Divider */}
              <div className="flex items-center justify-center gap-3 max-w-[380px] mx-auto py-1 sm:py-1.5 opacity-80">
                <div className="h-px bg-gradient-to-r from-transparent via-[#d4af37] to-[#d4af37] flex-1" />
                <span className="text-[#b8860b] text-[14px]">✦ 🙞 🙜 ✦</span>
                <div className="h-px bg-gradient-to-l from-transparent via-[#d4af37] to-[#d4af37] flex-1" />
              </div>

              {/* Course Hours & System Coverage Details */}
              <p className="text-[11px] sm:text-[12.5px] text-[#334155] font-bold max-w-[640px] mx-auto leading-relaxed">
                بواقع <strong className="text-[#0f172a] font-black">{hours} ساعة تدريبية معتمدة ({lectures} محاضرة عملية)</strong> شملت التطبيق العملي على تفليش وتخطي حمايات FRP و KG Lock وحلول أعطال البوت والموت المفاجئ، واجتاز الاختبار النهائي والتقييم العملي.
              </p>

              {/* Student Percentage Score & Verbal Grade Pill */}
              <div className="inline-flex items-center gap-2 sm:gap-3 bg-[#0c1322] text-white py-1 sm:py-1.5 px-4 sm:px-6 rounded-full border border-[#d4af37]/60 shadow-md">
                <span className="text-[11px] sm:text-[12.5px] font-bold text-amber-300">
                  المعدل المئوي: <strong className="text-white font-mono text-[13px] sm:text-[14px]">{percentage}%</strong>
                </span>
                <span className="w-1 h-1 rounded-full bg-[#d4af37]" />
                <span className="text-[11px] sm:text-[12.5px] font-bold text-emerald-400">
                  التقدير: {certificate.grade}
                </span>
              </div>

            </div>

            {/* ====== 5. FOOTER: SIGNATURE, QR CODE & DATE ====== */}
            <div className="relative z-20 grid grid-cols-3 gap-2 sm:gap-4 items-end pt-3 sm:pt-4 border-t border-[#d4af37]/40 text-center">
              
              {/* Instructor Official Signature */}
              <div className="flex flex-col items-center">
                <span className="text-[10px] sm:text-[11px] text-[#64748b] font-bold">
                  المدرب والمحاضر المعتمد
                </span>
                {/* Handwritten Calligraphy Style Signature */}
                <div className="my-0.5 sm:my-1 flex flex-col items-center">
                  <span className="text-[15px] sm:text-[18px] font-black text-[#0f172a] font-serif tracking-tight">
                    يزن سلاق
                  </span>
                  <div className="w-24 sm:w-32 h-0.5 bg-[#0f172a] mt-0.5" />
                  <span className="text-[12px] sm:text-[14px] text-[#0f172a] italic font-mono font-bold tracking-wide -mt-0.5">
                    yazansalaq
                  </span>
                </div>
                <span className="text-[9px] sm:text-[10px] text-emerald-700 font-bold">
                  الاعتماد والتوقيع الرسمي ✓
                </span>
              </div>

              {/* QR Code & Official Verification Code */}
              <div className="flex flex-col items-center justify-center">
                <div className="w-14 h-14 sm:w-16 sm:h-16 md:w-18 md:h-18 bg-white border border-[#d4af37] p-1 rounded-lg shadow-xs flex items-center justify-center">
                  {certificate.credentialQr ? (
                    <img
                      src={certificate.credentialQr}
                      alt="QR Verification"
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <QrCode className="w-10 h-10 text-[#0c1322]" />
                  )}
                </div>
                <span className="text-[9px] sm:text-[10px] font-mono font-black text-[#0c1322] mt-1 bg-amber-50 px-2 py-0.5 rounded border border-[#d4af37]/40">
                  {certificate.certificateCode}
                </span>
                <span className="text-[8px] sm:text-[9px] text-[#64748b] font-bold mt-0.5">
                  فحص وتوثيق فوري عبر QR
                </span>
              </div>

              {/* Issue Date & Country */}
              <div className="flex flex-col items-center">
                <span className="text-[10px] sm:text-[11px] text-[#64748b] font-bold">
                  تاريخ الإصدار والاعتماد
                </span>
                <span className="text-[12px] sm:text-[14px] font-black text-[#0f172a] font-mono mt-1">
                  {certificate.issueDate}
                </span>
                <span className="text-[10px] sm:text-[11px] text-[#475569] font-bold mt-0.5">
                  الدولة: {certificate.studentCountry || 'فلسطين'}
                </span>
                <span className="text-[8.5px] sm:text-[9.5px] text-[#b8860b] font-bold mt-0.5">
                  {certificate.deliveryType === 'printed_hardcopy' ? 'شهادة ورقية مطبوعة فاخرة' : 'نسخة رقمية PDF أصلية'}
                </span>
              </div>

            </div>

          </div>

          )}

        </div>

        {/* Modal Bottom Details Banner */}
        <div className="bg-[#18181b] border-t border-[#27272a] px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-2 text-[12px] text-gray-300 print:hidden shrink-0">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>
              هذه الشهادة رسمية ومعتمدة صادرة عن منصة تعليمنا لتدريب صيانة سوفت وير الموبايل.
            </span>
          </div>
          <div className="flex items-center gap-3 text-[11px] text-gray-400 font-mono">
            <span>رقم السجل: {certificate.certificateCode}</span>
            <span>المعدل المئوي: {percentage}%</span>
          </div>
        </div>

      </div>
    </div>
  );
};
