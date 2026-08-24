import { CourseTier } from '../types';

/**
 * إدارة قوالب شهادات الدورات — كل دورة لها صورة قالب مخصصة
 * يرفعها الأدمن وتُخزن في localStorage (base64) مع مواضع نصوص ثابتة مضبوطة.
 */

const TEMPLATES_KEY = 'yazan_academy_cert_templates_v1';

export type CertTemplateMap = Partial<Record<CourseTier | string, string>>;

export const CERT_TEMPLATE_LABELS: Record<string, string> = {
  comprehensive: 'الدورة الشاملة',
  fundamentals: 'دورة الأساسيات',
  'network-unlock': 'فك قفل الشبكات',
};

export function getCertTemplates(): CertTemplateMap {
  try {
    const raw = localStorage.getItem(TEMPLATES_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  // القالب الافتراضي للدورة الشاملة
  return { comprehensive: '/certificate-template-comprehensive.png' };
}

export function getCertTemplate(courseId: string): string | undefined {
  return getCertTemplates()[courseId];
}

export function saveCertTemplate(courseId: string, dataUrl: string): void {
  const all = getCertTemplates();
  all[courseId] = dataUrl;
  try {
    localStorage.setItem(TEMPLATES_KEY, JSON.stringify(all));
  } catch {
    // Quota exceeded — try compressing further
    alert('مساحة التخزين ممتلئة. استخدم صورة بحجم أصغر (أقل من 1 ميغابايت).');
  }
}

export function removeCertTemplate(courseId: string): void {
  const all = getCertTemplates();
  delete all[courseId];
  localStorage.setItem(TEMPLATES_KEY, JSON.stringify(all));
}

/** قراءة ملف صورة وتحويله base64 مع ضغط لعرض 1600px */
export function fileToCompressedDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxW = 1600;
        const scale = Math.min(1, maxW / img.width);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext('2d')!.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.85));
      };
      img.onerror = reject;
      img.src = reader.result as string;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
