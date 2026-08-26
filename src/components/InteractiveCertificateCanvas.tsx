import React, { useState, useRef, useEffect, useCallback } from 'react';
import { CertificateRecord } from '../types';
import {
  CertTextElement,
  CertificateLayoutConfig,
  certLayoutManager,
  DEFAULT_BLACKGOLD_LAYOUT,
} from '../utils/certLayoutManager';
import {
  Move,
  Type,
  Maximize2,
  Minimize2,
  Eye,
  EyeOff,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Bold,
  RotateCcw,
  Plus,
  Trash2,
  Sparkles,
  Check,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

interface InteractiveCertificateCanvasProps {
  certificate: CertificateRecord;
  templateBgUrl?: string;
  isEditable?: boolean; // If true, enables drag-and-drop text positioning
  selectedElementId?: string | null;
  onSelectElement?: (elementId: string | null) => void;
  layout?: CertificateLayoutConfig;
  onLayoutChange?: (newLayout: CertificateLayoutConfig) => void;
  containerRef?: React.RefObject<HTMLDivElement | null>;
}

export const InteractiveCertificateCanvas: React.FC<InteractiveCertificateCanvasProps> = ({
  certificate,
  templateBgUrl = '/certificate-template-blackgold.svg',
  isEditable = false,
  selectedElementId: externalSelectedId,
  onSelectElement: externalOnSelect,
  layout: externalLayout,
  onLayoutChange,
  containerRef: externalContainerRef,
}) => {
  const localContainerRef = useRef<HTMLDivElement>(null);
  const containerRef = externalContainerRef || localContainerRef;

  const [layout, setLayout] = useState<CertificateLayoutConfig>(() => {
    return externalLayout || certLayoutManager.getLayout();
  });

  const [internalSelectedId, setInternalSelectedId] = useState<string | null>('studentName');
  const selectedElementId = externalSelectedId !== undefined ? externalSelectedId : internalSelectedId;

  const setSelectedElementId = (id: string | null) => {
    if (externalOnSelect) {
      externalOnSelect(id);
    } else {
      setInternalSelectedId(id);
    }
  };

  // Dragging state
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragStartPos, setDragStartPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [elementStartPos, setElementStartPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const activeDragElementIdRef = useRef<string | null>(null);

  // Sync with external layout or storage
  useEffect(() => {
    if (externalLayout) {
      setLayout(externalLayout);
    } else {
      const current = certLayoutManager.getLayout();
      setLayout(current);
    }

    const handleLayoutUpdate = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail?.layout) {
        setLayout(customEvent.detail.layout);
      }
    };

    window.addEventListener('yazan-cert-layout-updated', handleLayoutUpdate);
    return () => window.removeEventListener('yazan-cert-layout-updated', handleLayoutUpdate);
  }, [externalLayout]);

  const updateElement = useCallback(
    (id: string, updates: Partial<CertTextElement>) => {
      setLayout((prev) => {
        const nextElements = prev.elements.map((el) =>
          el.id === id ? { ...el, ...updates } : el
        );
        const nextLayout = { ...prev, elements: nextElements };
        if (onLayoutChange) {
          onLayoutChange(nextLayout);
        }
        certLayoutManager.saveLayout(nextLayout);
        return nextLayout;
      });
    },
    [onLayoutChange]
  );

  // Handle pointer down to start dragging an element
  const handlePointerDown = (e: React.PointerEvent, elementId: string) => {
    if (!isEditable) return;
    e.stopPropagation();
    setSelectedElementId(elementId);
    activeDragElementIdRef.current = elementId;

    const el = layout.elements.find((item) => item.id === elementId);
    if (!el) return;

    setIsDragging(true);
    setDragStartPos({ x: e.clientX, y: e.clientY });
    setElementStartPos({ x: el.x, y: el.y });

    // Capture pointer
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging || !activeDragElementIdRef.current || !containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const deltaX = e.clientX - dragStartPos.x;
    const deltaY = e.clientY - dragStartPos.y;

    const deltaXPct = (deltaX / rect.width) * 100;
    const deltaYPct = (deltaY / rect.height) * 100;

    let newX = Math.round((elementStartPos.x + deltaXPct) * 10) / 10;
    let newY = Math.round((elementStartPos.y + deltaYPct) * 10) / 10;

    // Constrain within 2% to 98%
    newX = Math.max(2, Math.min(98, newX));
    newY = Math.max(2, Math.min(98, newY));

    updateElement(activeDragElementIdRef.current, { x: newX, y: newY });
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (isDragging) {
      setIsDragging(false);
      activeDragElementIdRef.current = null;
      try {
        (e.target as HTMLElement).releasePointerCapture(e.pointerId);
      } catch {}
    }
  };

  // Render individual element content based on certificate data
  const renderElementContent = (element: CertTextElement) => {
    const percentage = certificate.percentageScore || 98;
    const hours = certificate.trainingHours || certificate.totalHours || 45;
    const lectures = certificate.lecturesCount || certificate.totalLectures || 18;

    switch (element.id) {
      case 'ribbonHeader':
        return (
          <span className="inline-block tracking-wider drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]">
            {element.customText || 'شهادة إتمام وتخرج معتمدة'}
          </span>
        );

      case 'subHeader':
        return (
          <p className="font-bold leading-relaxed">
            {element.customText || 'تشهد إدارة منصة تعليمنا لتدريب صيانة وبرمجة سوفت وير الموبايل بأن المتدرب:'}
          </p>
        );

      case 'studentName':
        return (
          <div className="relative inline-block px-4">
            <h1
              className="font-black leading-tight tracking-wide drop-shadow-xs"
              style={{
                fontFamily:
                  element.fontFamily === 'cairo'
                    ? "'Cairo', 'IBM Plex Sans Arabic', sans-serif"
                    : 'inherit',
              }}
            >
              {certificate.studentName || 'اسم الطالب الخريج'}
            </h1>
            <div className="absolute -bottom-1 left-2 right-2 h-[2px] bg-gradient-to-r from-transparent via-[#d4af37] to-transparent" />
          </div>
        );

      case 'courseTitle':
        return (
          <h2 className="font-black leading-snug">
            {element.customText || certificate.courseTitle || 'الدورة التدريبية الشاملة في سوفت وير الموبايل'}
          </h2>
        );

      case 'completionDetails':
        return (
          <p className="font-bold leading-relaxed">
            {element.customText || (
              <>
                بواقع{' '}
                <strong className="text-[#0f172a]">
                  {hours} ساعة تدريبية معتمدة ({lectures} محاضرة عملية)
                </strong>{' '}
                واجتاز الاختبار النهائي بنجاح.
              </>
            )}
          </p>
        );

      case 'gradePill':
        return (
          <div className="inline-flex items-center gap-3 bg-[#0c1322]/95 text-white rounded-full border border-[#d4af37]/80 shadow-md px-4 py-1 whitespace-nowrap">
            <span className="font-bold text-amber-300">
              المعدل: <strong className="text-white font-mono">{percentage}%</strong>
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37]" />
            <span className="font-bold text-emerald-400">
              التقدير: {certificate.grade || 'ممتاز مع مرتبة الشرف'}
            </span>
          </div>
        );

      case 'issueDate':
        return (
          <div className="text-center leading-tight">
            <span className="block text-[0.8em] text-[#64748b] font-bold">تاريخ الإصدار</span>
            <span className="font-mono font-black">{certificate.issueDate || '2026-08-26'}</span>
          </div>
        );

      case 'qrCode':
        return (
          <div className="flex flex-col items-center">
            <div className="bg-white p-1 rounded-md border border-[#d4af37]/60 shadow-sm w-full box-border">
              {certificate.credentialQr ? (
                <img
                  src={certificate.credentialQr}
                  alt="QR Code"
                  className="w-full h-auto object-contain block"
                />
              ) : (
                <div className="w-12 h-12 bg-white flex items-center justify-center p-0.5">
                  <img
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${encodeURIComponent(
                      `https://yazansallaq.com/?cert=${certificate.certificateCode || 'YSM-101'}`
                    )}`}
                    alt="QR"
                    className="w-full h-full object-contain"
                  />
                </div>
              )}
            </div>
          </div>
        );

      case 'certCode':
        return (
          <div className="text-center">
            <span className="inline-block font-mono font-black text-[#0c1322] bg-amber-50/95 border border-[#d4af37]/60 rounded px-1.5 py-0.5 whitespace-nowrap shadow-xs">
              {certificate.certificateCode || 'YSM-101'}
            </span>
          </div>
        );

      case 'instructorSignature':
        return (
          <div className="text-center flex flex-col items-center justify-center">
            {/* The signature graphic is embedded in template, or text label */}
            <span className="text-[0.85em] text-[#64748b] font-bold">اعتماد وتوقيع المحاضر</span>
            <span className="font-black text-[#0f172a] text-[1.1em]">يزن السلاق</span>
          </div>
        );

      default:
        // Custom user-added text element
        return (
          <div className="font-bold">
            {element.customText || 'نص مخصص جديد'}
          </div>
        );
    }
  };

  return (
    <div
      ref={containerRef}
      id="certificate-root"
      className="relative w-full aspect-[2000/1414] select-none rounded-xl overflow-hidden shadow-2xl border border-[#d4af37]/40 bg-[#090d14]"
      style={{ containerType: 'inline-size' }}
      dir="rtl"
      onPointerMove={isEditable ? handlePointerMove : undefined}
      onPointerUp={isEditable ? handlePointerUp : undefined}
      onClick={() => isEditable && setSelectedElementId(null)}
    >
      {/* Background Template Graphic */}
      <img
        src={templateBgUrl || layout.templateBgUrl || '/certificate-template-blackgold.svg'}
        alt="قالب الشهادة الرسمية"
        className="absolute inset-0 w-full h-full object-contain pointer-events-none"
        crossOrigin="anonymous"
      />

      {/* Interactive Text Elements Layer */}
      <div className="absolute inset-0" style={{ fontSize: '1cqw' }}>
        {layout.elements
          .filter((el) => el.visible)
          .map((element) => {
            const isSelected = isEditable && selectedElementId === element.id;

            return (
              <div
                key={element.id}
                id={`cert-el-${element.id}`}
                className={`absolute transition-shadow duration-150 ${
                  isEditable ? 'cursor-grab active:cursor-grabbing hover:ring-1 hover:ring-blue-400/60 rounded' : ''
                } ${
                  isSelected
                    ? 'ring-2 ring-amber-400 bg-amber-400/10 shadow-lg z-30'
                    : 'z-10'
                }`}
                style={{
                  left: `${element.x}%`,
                  top: `${element.y}%`,
                  transform: 'translate(-50%, -50%)',
                  width: element.maxWidthPct ? `${element.maxWidthPct}%` : 'auto',
                  fontSize: `${element.fontSize}em`,
                  color: element.color,
                  fontWeight:
                    element.fontWeight === 'black'
                      ? 900
                      : element.fontWeight === 'bold'
                      ? 700
                      : 400,
                  textAlign: element.textAlign,
                  touchAction: 'none',
                }}
                onPointerDown={(e) => handlePointerDown(e, element.id)}
                onClick={(e) => {
                  if (isEditable) {
                    e.stopPropagation();
                    setSelectedElementId(element.id);
                  }
                }}
              >
                {/* Selection Tooltip / Coordinates Badge */}
                {isSelected && isEditable && (
                  <div
                    className="absolute -top-6 left-1/2 -translate-x-1/2 bg-[#0c1017] text-amber-300 border border-amber-400/70 text-[9px] font-mono font-bold px-1.5 py-0.5 rounded shadow-md pointer-events-none whitespace-nowrap z-40 flex items-center gap-1"
                    style={{ fontSize: '0.75em' }}
                  >
                    <Move className="w-2.5 h-2.5" />
                    <span>
                      {element.label} (X: {element.x}%, Y: {element.y}%)
                    </span>
                  </div>
                )}

                {/* Actual Text & Visual Node */}
                {renderElementContent(element)}
              </div>
            );
          })}
      </div>
    </div>
  );
};
