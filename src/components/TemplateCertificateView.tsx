import React, { useState, useEffect } from 'react';
import { CertificateRecord } from '../types';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { certLayoutManager, CertificateLayoutConfig } from '../utils/certLayoutManager';
import { InteractiveCertificateCanvas } from './InteractiveCertificateCanvas';

/**
 * TemplateCertificateView — عرض الشهادة فوق صورة القالب المرفوعة مع مواضع نصوص ديناميكية مخصصة.
 * يتم قراءة وتطبيق الإحداثيات والخطوط والألوان المحفوظة من محرر النصوص التفاعلي.
 */
export const TemplateCertificateView: React.FC<{
  certificate: CertificateRecord;
  templateSrc?: string;
  layout?: CertificateLayoutConfig;
}> = ({ certificate, templateSrc, layout: propLayout }) => {
  const [layout, setLayout] = useState<CertificateLayoutConfig>(() => {
    return propLayout || certLayoutManager.getLayout();
  });

  useEffect(() => {
    if (propLayout) {
      setLayout(propLayout);
    } else {
      const current = certLayoutManager.getLayout();
      setLayout(current);
    }

    const handleUpdate = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail?.layout) {
        setLayout(customEvent.detail.layout);
      }
    };

    window.addEventListener('yazan-cert-layout-updated', handleUpdate);
    return () => window.removeEventListener('yazan-cert-layout-updated', handleUpdate);
  }, [propLayout]);

  const activeBg = templateSrc || layout.templateBgUrl || '/certificate-template-blackgold.svg';

  return (
    <InteractiveCertificateCanvas
      certificate={certificate}
      templateBgUrl={activeBg}
      isEditable={false}
      layout={layout}
    />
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
    backgroundColor: '#0c1017',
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
