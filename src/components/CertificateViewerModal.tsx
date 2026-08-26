import React, { useState } from 'react';
import { CertificateRecord } from '../types';
import {
  X,
  Printer,
  ShieldCheck,
  QrCode,
  CheckCircle2,
  Award,
  Sparkles,
  GraduationCap,
  Copy,
  Check,
  Share2,
  MessageCircle,
  Download,
  Loader2,
} from 'lucide-react';
import { TemplateCertificateView, downloadCertificatePdf } from './TemplateCertificateView';
import { getCertTemplate } from './certTemplates';
import { certLayoutManager } from '../utils/certLayoutManager';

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
      await downloadCertificatePdf(
        'certificate-root',
        `شهادة-${certificate.studentName.replace(/\s+/g, '-')}-${certificate.certificateCode}.pdf`
      );
    } catch (err) {
      console.warn('Fallback printing PDF:', err);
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
    const text = `🎓 شهادة إتمام وتفوق معتمدة من منصة تعليمنا لتدريب صيانة سوفت وير الموبايل\n\nالمتدرب: ${certificate.studentName}\nالدورة: ${certificate.courseTitle}\n🌟 التقدير: ${certificate.grade || 'ممتاز مع مرتبة الشرف'}\n🔑 كود التوثيق: ${certificate.certificateCode}\n\n🔗 رابط التحقق من صحة الشهادة:\n${directCertUrl}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  const templateSrc = certificate.certificateImageUrl || getCertTemplate(certificate.courseId || 'comprehensive');

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 overflow-y-auto select-none font-['IBM_Plex_Sans_Arabic'] print:p-0 print:bg-white"
      dir="rtl"
    >
      <div className="bg-[#ffffff] text-[#1d1d1f] rounded-[24px] sm:rounded-[32px] max-w-[1020px] w-full border border-[#e0e0e0] shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 my-auto max-h-[96vh] flex flex-col print:max-w-none print:max-h-none print:border-none print:shadow-none print:rounded-none">
        
        {/* Modal Top Action Bar */}
        <div className="bg-[#18181b] border-b border-[#27272a] px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3 shrink-0 print:hidden text-white">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#c5a059]/20 border border-[#c5a059]/40 text-[#f7d070] flex items-center justify-center font-bold shrink-0">
              <Award className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-[14px] sm:text-[15px] font-bold text-white">
                  الشهادة الرسمية المعتمدة
                </h3>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full font-bold">
                  موثقة ومعتمدة ✓
                </span>
              </div>
              <div className="text-[11px] font-mono text-[#a1a1aa] font-bold">
                كود الاعتماد: <span className="text-[#f7d070]">{certificate.certificateCode}</span> • المعدل: <span className="text-emerald-400 font-bold">{certificate.percentageScore || 94}%</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
            <button
              onClick={handleCopyLink}
              className="bg-[#27272a] hover:bg-[#3f3f46] text-gray-200 text-[11.5px] font-bold px-3 py-1.5 rounded-full transition-all flex items-center gap-1 border border-zinc-700 active:scale-95 cursor-pointer"
              title="نسخ الرابط المباشر للشهادة"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-gray-400" />}
              <span>{copied ? 'تم النسخ' : 'نسخ الرابط'}</span>
            </button>

            <button
              onClick={handleWhatsAppShare}
              className="bg-[#25D366]/20 hover:bg-[#25D366]/30 text-[#25D366] border border-[#25D366]/40 text-[11.5px] font-bold px-3 py-1.5 rounded-full transition-all flex items-center gap-1 active:scale-95 cursor-pointer"
              title="مشاركة الشهادة عبر واتساب"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>مشاركة</span>
            </button>

            <button
              onClick={handleDownloadPdf}
              disabled={pdfGenerating}
              className="bg-gradient-to-r from-[#c5a059] to-[#d4af37] hover:from-[#d4af37] hover:to-[#e5c158] text-[#111111] text-[12px] font-black px-4 py-1.5 rounded-full transition-all flex items-center gap-1 shadow-md active:scale-95 cursor-pointer disabled:opacity-50"
              title="تحميل الشهادة PDF مجاناً بجودة عالية"
            >
              {pdfGenerating ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Download className="w-3.5 h-3.5 text-[#111111]" />}
              <span>{pdfGenerating ? 'جاري التوليد...' : 'تحميل PDF مجاني'}</span>
            </button>

            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-[#27272a] hover:bg-[#3f3f46] text-gray-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              aria-label="إغلاق"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Certificate Display Area */}
        <div className="p-3 sm:p-6 md:p-8 overflow-y-auto bg-[#0d111a] flex justify-center print:p-0 print:bg-white">
          <div className="w-full max-w-[920px] print:max-w-none relative">
            <TemplateCertificateView
              certificate={certificate}
              templateSrc={templateSrc}
            />
          </div>
        </div>

        {/* Modal Footer Verification Info */}
        <div className="bg-[#f8f9fa] border-t border-[#e9ecef] px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#555555] font-bold shrink-0 print:hidden">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>شهادة أصلية ومعتمدة مسجلة رسمياً تحت كود التوثيق ({certificate.certificateCode})</span>
          </div>
          <div className="text-[11px] text-[#777777]">
            مدرب الدورة: <strong className="text-[#1d1d1f]">{certificate.instructor || 'يزن السلاق'}</strong>
          </div>
        </div>

      </div>
    </div>
  );
};
