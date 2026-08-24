import React from 'react';
import { CertificateRecord } from '../types';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

/**
 * TemplateCertificateView — عرض الشهادة فوق صورة القالب المرفوعة لكل دورة.
 * النصوص موضوعة بمواضع نسبية ثابتة مضبوطة مسبقاً (بدون أداة تصميم).
 */

export const TemplateCertificateView: React.FC<{
  certificate: CertificateRecord;
  templateSrc: string;
}> = ({ certificate, templateSrc }) => {
  const percentage = certificate.percentageScore || 94;
  const hours = certificate.totalHours || certificate.trainingHours || 45;
  const lectures = certificate.totalLectures || certificate.lecturesCount || 18;

  const pos = (y: number, widthPct = 70): React.CSSProperties => ({
    position: 'absolute',
    left: '50%',
    top: `${y}%`,
    transform: 'translateX(-50%)',
    width: `${widthPct}%`,
  });

  return (
    <div
      className="relative w-full select-none"
      style={{ aspectRatio: '2000 / 1414', containerType: 'inline-size' }}
      dir="rtl"
    >
      {/* Template image */}
      <img
        src={templateSrc}
        alt="قالب الشهادة الرسمية"
        className="absolute inset-0 w-full h-full object-cover rounded-lg"
      />

      <div className="absolute inset-0" style={{ fontSize: '1cqw' }}>
        {/* Student name — the most prominent spot */}
        <div style={pos(44, 70)} className="text-center">
          <h1
            className="font-black text-[#0f172a] leading-tight inline-block relative"
            style={{ fontSize: '5.4em' }}
          >
            {certificate.studentName}
            <span className="absolute -bottom-[0.15em] left-0 right-0 h-[0.06em] bg-gradient-to-r from-transparent via-[#d4af37] to-transparent" />
          </h1>
        </div>

        {/* Course title */}
        <div style={pos(56, 62)} className="text-center">
          <h2 className="font-black text-[#0a2540] leading-snug" style={{ fontSize: '2.1em' }}>
            {certificate.courseTitle}
          </h2>
        </div>

        {/* Hours & completion */}
        <div style={pos(65.5, 58)} className="text-center">
          <p className="text-[#475569] font-bold leading-relaxed" style={{ fontSize: '1.35em' }}>
            بواقع{' '}
            <strong className="text-[#0f172a]">
              {hours} ساعة تدريبية معتمدة ({lectures} محاضرة عملية)
            </strong>{' '}
            واجتاز الاختبار النهائي بنجاح.
          </p>
        </div>

        {/* Percentage + grade pill */}
        <div style={pos(74, 40)} className="flex justify-center">
          <div
            className="inline-flex items-center gap-3 bg-[#0c1322]/95 text-white rounded-full border border-[#d4af37]/70 shadow-md px-4 py-0.5 whitespace-nowrap"
            style={{ fontSize: '1.5em' }}
          >
            <span className="font-bold text-amber-300">
              المعدل: <strong className="text-white font-mono">{percentage}%</strong>
            </span>
            <span className="w-[0.35em] h-[0.35em] rounded-full bg-[#d4af37]" />
            <span className="font-bold text-emerald-400">التقدير: {certificate.grade}</span>
          </div>
        </div>

        {/* Issue date */}
        <div style={pos(84, 18)} className="text-center">
          <p className="text-[#64748b] font-bold whitespace-nowrap" style={{ fontSize: '1.1em' }}>
            تاريخ الإصدار
          </p>
          <p
            className="text-[#0f172a] font-black font-mono whitespace-nowrap"
            style={{ fontSize: '1.45em' }}
          >
            {certificate.issueDate}
          </p>
        </div>

        {/* QR code block */}
        <div
          style={{
            position: 'absolute',
            left: '16%',
            top: '76%',
            transform: 'translateX(-50%)',
            width: '10cqw',
          }}
          className="flex flex-col items-center"
        >
          <div className="bg-white border border-[#d4af37] p-1 rounded-md shadow-sm w-full box-border">
            {certificate.credentialQr && (
              <img
                src={certificate.credentialQr}
                alt="QR تحقق"
                className="w-full h-auto object-contain block"
              />
            )}
          </div>
        </div>

        {/* Certificate code under QR */}
        <div style={pos(90, 16)} className="text-center">
          <span
            className="inline-block font-mono font-black text-[#0c1322] bg-amber-50/95 border border-[#d4af37]/50 rounded px-1.5 whitespace-nowrap"
            style={{ fontSize: '1.05em' }}
          >
            {certificate.certificateCode}
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * downloadCertificatePdf — توليد ملف PDF مجاني عالي الجودة من بطاقة الشهادة.
 */
export async function downloadCertificatePdf(
  elementId: string,
  fileName: string
): Promise<void> {
  const el = document.getElementById(elementId);
  if (!el) throw new Error('certificate element not found');

  const img = el.querySelector('img');
  if (img && !(img as HTMLImageElement).complete) {
    await new Promise<void>((resolve) => {
      const onDone = () => resolve();
      img.addEventListener('load', onDone, { once: true });
      img.addEventListener('error', onDone, { once: true });
      setTimeout(resolve, 3000);
    });
  }

  const canvas = await html2canvas(el, {
    scale: 3,
    useCORS: true,
    allowTaint: true,
    backgroundColor: '#ffffff',
    logging: false,
  });

  const pdf = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
  const pageW = pdf.internal.pageSize.getWidth();
  const pageH = pdf.internal.pageSize.getHeight();
  const ratio = canvas.width / canvas.height;

  let w = pageW - 10;
  let h = w / ratio;
  if (h > pageH - 10) {
    h = pageH - 10;
    w = h * ratio;
  }

  pdf.addImage(canvas.toDataURL('image/jpeg', 0.95), 'JPEG', (pageW - w) / 2, (pageH - h) / 2, w, h);
  pdf.save(fileName);
}
