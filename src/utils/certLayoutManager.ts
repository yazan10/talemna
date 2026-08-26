/**
 * Certificate Layout & Typography Configuration Manager
 * Enables full drag-and-drop, positioning, styling, and customization of all text elements
 * on the certificate template (especially the Black Gold Modern Luxury template).
 */

export interface CertTextElement {
  id: string;
  label: string; // Arabic name in the editor
  x: number; // Horizontal position % (0 - 100)
  y: number; // Vertical position % (0 - 100)
  fontSize: number; // Size in rem/em scale (e.g. 1.0 to 5.0)
  color: string; // Hex color code
  fontWeight: 'normal' | 'bold' | 'black';
  fontFamily: 'cairo' | 'ibm-plex' | 'amiri' | 'scheherazade' | 'mono';
  textAlign: 'center' | 'right' | 'left';
  visible: boolean;
  maxWidthPct?: number; // Maximum width % before wrapping
  customText?: string; // Optional custom override text
  isCustom?: boolean; // If added by admin as custom box
  letterSpacing?: string;
  shadow?: boolean;
}

export interface CertificateLayoutConfig {
  templateId: 'blackgold' | 'luxury_gold' | 'custom_uploaded' | string;
  templateName: string;
  templateBgUrl: string;
  aspectRatio: string; // '2000/1414'
  elements: CertTextElement[];
  updatedAt: string;
}

const STORAGE_KEY_PREFIX = 'yazan_academy_cert_layout_';

// Default layout tuned specifically for the Black Gold Modern Certificate template
export const DEFAULT_BLACKGOLD_LAYOUT: CertificateLayoutConfig = {
  templateId: 'blackgold',
  templateName: 'القالب الملكي الذهبي والأسود الحديث (Black & Gold Modern)',
  templateBgUrl: '/certificate-template-blackgold.svg',
  aspectRatio: '2000/1414',
  updatedAt: new Date().toISOString(),
  elements: [
    {
      id: 'ribbonHeader',
      label: 'شريط العنوان الذهبي العلوي',
      x: 50,
      y: 34,
      fontSize: 2.1,
      color: '#ffffff',
      fontWeight: 'black',
      fontFamily: 'cairo',
      textAlign: 'center',
      visible: true,
      maxWidthPct: 40,
      shadow: true,
      customText: 'شهادة إتمام وتخرج معتمدة',
    },
    {
      id: 'subHeader',
      label: 'نص التقديم والتشهيد',
      x: 50,
      y: 43,
      fontSize: 1.15,
      color: '#475569',
      fontWeight: 'bold',
      fontFamily: 'cairo',
      textAlign: 'center',
      visible: true,
      maxWidthPct: 70,
      customText: 'تشهد إدارة منصة تعليمنا لتدريب صيانة وبرمجة سوفت وير الموبايل بأن المتدرب:',
    },
    {
      id: 'studentName',
      label: 'اسم الطالب الخريج (الرئيسي)',
      x: 50,
      y: 53.5,
      fontSize: 3.8,
      color: '#0f172a',
      fontWeight: 'black',
      fontFamily: 'cairo',
      textAlign: 'center',
      visible: true,
      maxWidthPct: 80,
      shadow: false,
    },
    {
      id: 'courseTitle',
      label: 'مسمى الدورة والمسار التدريبي',
      x: 50,
      y: 64,
      fontSize: 1.9,
      color: '#0a2540',
      fontWeight: 'black',
      fontFamily: 'cairo',
      textAlign: 'center',
      visible: true,
      maxWidthPct: 75,
    },
    {
      id: 'completionDetails',
      label: 'تفاصيل الساعات والمحاضرات',
      x: 50,
      y: 72,
      fontSize: 1.2,
      color: '#334155',
      fontWeight: 'bold',
      fontFamily: 'cairo',
      textAlign: 'center',
      visible: true,
      maxWidthPct: 70,
    },
    {
      id: 'gradePill',
      label: 'شريط المعدل والتقدير النهائي',
      x: 50,
      y: 80,
      fontSize: 1.35,
      color: '#ffffff',
      fontWeight: 'bold',
      fontFamily: 'cairo',
      textAlign: 'center',
      visible: true,
      maxWidthPct: 50,
    },
    {
      id: 'issueDate',
      label: 'تاريخ الإصدار والاعتماد',
      x: 82,
      y: 87,
      fontSize: 1.2,
      color: '#0f172a',
      fontWeight: 'black',
      fontFamily: 'mono',
      textAlign: 'center',
      visible: true,
      maxWidthPct: 25,
    },
    {
      id: 'qrCode',
      label: 'رمز الاستجابة السريعة QR',
      x: 18,
      y: 78,
      fontSize: 1.0,
      color: '#0f172a',
      fontWeight: 'normal',
      fontFamily: 'cairo',
      textAlign: 'center',
      visible: true,
      maxWidthPct: 15,
    },
    {
      id: 'certCode',
      label: 'كود التوثيق التسلسلي (YSM-XXX)',
      x: 18,
      y: 91,
      fontSize: 1.15,
      color: '#0f172a',
      fontWeight: 'black',
      fontFamily: 'mono',
      textAlign: 'center',
      visible: true,
      maxWidthPct: 20,
    },
    {
      id: 'instructorSignature',
      label: 'توقيع واعتماد المدرب يزن السلاق',
      x: 50,
      y: 88,
      fontSize: 1.25,
      color: '#0f172a',
      fontWeight: 'black',
      fontFamily: 'cairo',
      textAlign: 'center',
      visible: true,
      maxWidthPct: 30,
    },
  ],
};

export const CERT_TEMPLATE_PRESETS = [
  {
    id: 'blackgold',
    name: 'القالب الملكي الذهبي والأسود الحديث (Black & Gold Modern)',
    bgUrl: '/certificate-template-blackgold.svg',
    description: 'التصميم الذهبي الأسود الفاخر مع الأشرطة الهندسية والوسام الملكي وخاتم التوثيق',
  },
  {
    id: 'luxury_gold',
    name: 'القالب الملكي المظلم بالزخارف الذهبية (Dark Royal Gold)',
    bgUrl: '',
    description: 'خلفية سوداء داكنة مع إطار ذهبي باروك ورقم التوثيق الرقمي',
  },
  {
    id: 'custom_uploaded',
    name: 'قالب مخصص مرفوع من الجهاز (Custom Template)',
    bgUrl: '',
    description: 'ارفع أي صورة قالب شهادة من حاسوبك وتحكم بكافة مواضع وألوان النصوص فوقها',
  },
];

export const certLayoutManager = {
  /** Get saved layout or default for a given template */
  getLayout(templateId: string = 'blackgold'): CertificateLayoutConfig {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_PREFIX + templateId);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.elements)) {
          // Merge with default elements in case new fields were added
          const defaultEls = DEFAULT_BLACKGOLD_LAYOUT.elements;
          const mergedElements = defaultEls.map((defEl) => {
            const existing = parsed.elements.find((e: CertTextElement) => e.id === defEl.id);
            return existing ? { ...defEl, ...existing } : defEl;
          });

          // Add any custom user-added elements
          const customElements = parsed.elements.filter((e: CertTextElement) => e.isCustom);
          return {
            ...DEFAULT_BLACKGOLD_LAYOUT,
            ...parsed,
            elements: [...mergedElements, ...customElements],
          };
        }
      }
    } catch (err) {
      console.warn('Error reading certificate layout:', err);
    }
    return JSON.parse(JSON.stringify(DEFAULT_BLACKGOLD_LAYOUT));
  },

  /** Save customized layout */
  saveLayout(layout: CertificateLayoutConfig): void {
    try {
      const updated: CertificateLayoutConfig = {
        ...layout,
        updatedAt: new Date().toISOString(),
      };
      localStorage.setItem(STORAGE_KEY_PREFIX + (layout.templateId || 'blackgold'), JSON.stringify(updated));
      localStorage.setItem('yazan_active_cert_template_id', layout.templateId || 'blackgold');
      
      // Dispatch custom event for real-time reactivity
      window.dispatchEvent(
        new CustomEvent('yazan-cert-layout-updated', {
          detail: { templateId: layout.templateId, layout: updated },
        })
      );
    } catch (err) {
      console.error('Error saving certificate layout:', err);
    }
  },

  /** Reset layout to default optimal positions */
  resetLayout(templateId: string = 'blackgold'): CertificateLayoutConfig {
    const defaultCopy = JSON.parse(JSON.stringify(DEFAULT_BLACKGOLD_LAYOUT));
    defaultCopy.templateId = templateId;
    this.saveLayout(defaultCopy);
    return defaultCopy;
  },

  /** Get active template ID */
  getActiveTemplateId(): string {
    return localStorage.getItem('yazan_active_cert_template_id') || 'blackgold';
  },

  /** Set active template ID */
  setActiveTemplateId(templateId: string): void {
    localStorage.setItem('yazan_active_cert_template_id', templateId);
    window.dispatchEvent(
      new CustomEvent('yazan-cert-layout-updated', {
        detail: { templateId },
      })
    );
  },
};
