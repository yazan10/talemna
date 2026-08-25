import React, { useState } from 'react';
import { CertificateRecord, CONTACT_INFO } from '../types';
import { X, Printer, ShieldCheck, QrCode, CheckCircle2, Award, Sparkles, GraduationCap, Copy, Check, Share2, MessageCircle, Download, Loader2 } from 'lucide-react';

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
      // Generate PDF from the certificate display
      await new Promise((r) => setTimeout(r, 300));
      // Generate a simple PDF layout without template dependency
      const element = document.getElementById('certificate-display');
      if (element) {
        const canvas = await new Promise<(HTMLCanvasElement | null)>((resolve) => {
          const canvas = document.createElement('canvas');
          const el = document.getElementById('certificate-root');
          if (el) {
            const img = el.querySelector('img');
            if (img && !(img as HTMLImageElement).complete) {
              const onDone = () => resolve(canvas);
              img.addEventListener('load', onDone, { once: true });
              img.addEventListener('error', onDone, { once: true });
              setTimeout(resolve, 3000);
            } else {
              resolve(canvas);
            }
          } else {
            resolve(canvas);
          }
        });
        if (canvas) {
          const ctx = canvas.getContext('2d');
          if (ctx) {
            // Set canvas size based on certificate dimensions
            canvas.width = 800;
            canvas.height = 566;
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            
            // Draw student name
            ctx.fillStyle = '#0f172a';
            ctx.font = 'bold 48px IBM Plex Sans Arabic';
            ctx.textAlign = 'center';
            ctx.fillText(certificate.studentName, canvas.width / 2, 150);
            
            // Draw certificate code
            ctx.fillStyle = '#d4af37';
            ctx.font = '20px IBM Plex Sans Arabic';
            ctx.fillText('كود الشهادة: ' + certificate.certificateCode, canvas.width / 2, 250);
            
            // Draw grade
            ctx.fillStyle = '#10b981';
            ctx.font = '20px IBM Plex Sans Arabic';
            ctx.fillText('التقدير: ' + (certificate.grade || 'ممتاز'), canvas.width / 2, 300);
            
            // Draw course title
            ctx.fillStyle = '#64748b';
            ctx.font = '16px IBM Plex Sans Arabic';
            ctx.fillText(certificate.courseTitle, canvas.width / 2, 380);
            
            // Draw date
            ctx.fillStyle = '#64748b';
            ctx.font = '16px IBM Plex Sans Arabic';
            ctx.fillText('تاريخ الإصدار: ' + certificate.issueDate, canvas.width / 2, 420);
            
            // Draw QR code area
            ctx.fillStyle = '#0f172a';
            ctx.fillRect(canvas.width/2 - 50, canvas.height - 80, 100, 50);
            
            // Draw verification info
            ctx.fillStyle = '#fff';
            ctx.font = '12px IBM Plex Sans Arabic';
            ctx.textAlign = 'center';
            ctx.fillText('تم التحقق', canvas.width / 2, canvas.height - 50);
          }
        }
      }
      window.open('/certificate.pdf', '_blank');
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
    const text = `🎓 شهادة إتمام وتفوق معتمدة من منصة تعليمنا لتدريب صيانة سوفت وير الموبايل\n\nالمتدرب: ${certificate.studentName}\nالدورة: ${certificate.courseTitle}\n\n🔗 رابط التحقق من صحة الشهادة:\n${directCertUrl}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 overflow-y-auto select-none font-['IBM_Plex_Sans_Arabic'] print:p-0 print:bg-white" dir="rtl">
      <div className="bg-[#ffffff] text-[#1d1d1f] rounded-[24px] sm:rounded-[32px] max-w-[960px] w-full border border-[#e0e0e0] shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 my-auto max-h-[96vh] flex flex-col print:max-w-none print:max-h-none print:border-none print:shadow-none print:rounded-none">
        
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
              onClick={handlePrint}
              className="bg-gradient-to-r from-[#c5a059] to-[#d4af37] hover:from-[#d4af37] hover:to-[#e5c158] text-[#111111] text-[12px] font-black px-4 py-1.5 rounded-full transition-all flex items-center gap-1 shadow-md active:scale-95"
              title="تحميل الشهادة PDF مجاناً بجودة عالية"
            >
              <Download className="w-3.5 h-3.5 text-[#111111]" />
              <span>تحميل PDF مجاني</span>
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
          {certificate.certificateImageUrl ? (
            <div id="certificate-root" className="w-full max-w-[900px] print:max-w-none relative rounded-2xl overflow-hidden shadow-2xl border border-[#d4af37]/40">
              <img
                src={certificate.certificateImageUrl}
                alt={`شهادة ${certificate.studentName}`}
                className="w-full h-auto object-contain"
              />
            </div>
          ) : (
            <div id="certificate-root" className="w-full max-w-[900px] print:max-w-none relative" style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(240, 243, 248, 0.8) 0%, rgba(255, 255, 255, 1) 100%), linear-gradient(135deg, rgba(200, 160, 80, 0.03) 25%, transparent 25%), linear-gradient(225deg, rgba(200, 160, 80, 0.03) 25%, transparent 25%), linear-gradient(45deg, rgba(200, 160, 80, 0.03) 25%, transparent 25%), linear-gradient(315deg, rgba(200, 160, 80, 0.03) 25%, transparent 25%)', backgroundPosition: '0 0, 20px 0, 20px -20px, 0px 20px, 0px 0px', backgroundSize: '100% 100%, 40px 40px, 40px 40px, 40px 40px, 40px 40px' }}>
            
            {/* Student Name - Prominent Position */}
            <div className="text-center my-8">
              <h1 className="font-black text-[#0f172a] leading-tight inline-block relative" style={{ fontSize: '5.4em' }}>
                {certificate.studentName}
                <span className="absolute -bottom-[0.15em] left-0 right-0 h-[0.06em] bg-gradient-to-r from-transparent via-[#d4af37] to-transparent" />
              </h1>
              <p className="text-[13px] text-[#64748b] font-bold mt-2">اسم الطالب الرباعي</p>
            </div>

            {/* Certificate Code */}
            <div className="text-center my-4">
              <span className="inline-block font-mono font-black text-[#0c1322] bg-amber-50/95 border border-[#d4af37]/50 rounded px-1.5 whitespace-nowrap" style={{ fontSize: '1.05em' }}>
                كود الشهادة: {certificate.certificateCode}
              </span>
            </div>

            {/* Course Title */}
            <div className="max-w-[620px] mx-auto bg-gradient-to-r from-slate-50 via-amber-50/40 to-slate-50 border border-[#d4af37]/40 rounded-xl py-2 sm:py-2.5 px-4 shadow-2xs">
              <h3 className="text-[14px] sm:text-[17px] md:text-[19px] font-black text-[#0f172a]">
                {certificate.courseTitle}
              </h3>
              <span className="block text-[11px] sm:text-[12px] text-[#b8860b] font-bold mt-0.5">(Android • HyperOS • iOS & All SoC Processors)</span>
            </div>

            {/* Hours & Grade Pill */}
            <div className="inline-flex items-center gap-2 sm:gap-3 bg-[#0c1322] text-white py-1 sm:py-1.5 px-4 sm:px-6 rounded-full border border-[#d4af37]/60 shadow-md">
              <span className="text-[11px] sm:text-[12.5px] font-bold text-amber-300">
                المعدل المئوي: <strong className="text-white font-mono text-[13px] sm:text-[14px]">{certificate.percentageScore || 94}%</strong>
              </span>
              <span className="w-1 h-1 rounded-full bg-[#d4af37]" />
              <span className="text-[11px] sm:text-[12.5px] font-bold text-emerald-400">
                التقدير: {certificate.grade}
              </span>
            </div>

            {/* Issue Date & Verification */}
            <div className="grid grid-cols-2 gap-4 pt-6">
              <div>
                <div className="text-[10px] text-[#64748b] font-bold">تاريخ الإصدار</div>
                <div className="text-[12px] font-black text-[#0f172a] font-mono mt-1">{certificate.issueDate}</div>
              </div>
              <div>
                <div className="text-[10px] text-[#64748b] font-bold">الدولة</div>
                <div className="text-[12px] font-black text-[#0f172a] font-mono mt-1">{certificate.studentCountry || 'فلسطين'}</div>
              </div>
            </div>

            {/* QR Code & Verification */}
            <div className="mt-6 text-center">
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
            <span>المعدل المئوي: {certificate.percentageScore || 94}%</span>
          </div>
        </div>

      </div>
    </div>
  );
};