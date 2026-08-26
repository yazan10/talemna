import React, { useState, useEffect, useRef } from 'react';
import {
  Award,
  Upload,
  Download,
  FileText,
  CheckCircle2,
  Share2,
  Trash2,
  Eye,
  Copy,
  Check,
  MessageCircle,
  Sparkles,
  User,
  Calendar,
  Layers,
  Search,
  RefreshCw,
  Image as ImageIcon,
  ShieldCheck,
  ExternalLink,
  QrCode,
  Sliders,
  Printer,
  Move,
  Type,
  Palette,
  RotateCcw,
} from 'lucide-react';
import { CertificateRecord, StudentProfile, CourseTier } from '../types';
import { localDb } from '../db/localDatabase';
import { COURSES } from '../data/coursesData';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import {
  certLayoutManager,
  CertificateLayoutConfig,
  CertTextElement,
  CERT_TEMPLATE_PRESETS,
  DEFAULT_BLACKGOLD_LAYOUT,
} from '../utils/certLayoutManager';
import { InteractiveCertificateCanvas } from './InteractiveCertificateCanvas';
import { CertificateTextInspector } from './CertificateTextInspector';

interface AdminCertificateStudioProps {
  onViewCertificate?: (cert: CertificateRecord) => void;
}

export const AdminCertificateStudio: React.FC<AdminCertificateStudioProps> = ({
  onViewCertificate,
}) => {
  const [students, setStudents] = useState<StudentProfile[]>([]);
  const [certificates, setCertificates] = useState<CertificateRecord[]>([]);
  const [selectedStudentId, setSelectedStudentId] = useState<string>('');
  const [studentSearchQuery, setStudentSearchQuery] = useState<string>('');

  // Editable Form Fields (Auto-filled on student selection/typing)
  const [studentName, setStudentName] = useState<string>('يزن وسام عبد الرحيم السلاق');
  const [studentId, setStudentId] = useState<string>('STD-101');
  const [courseId, setCourseId] = useState<string>('comprehensive');
  const [courseTitle, setCourseTitle] = useState<string>('الدورة التدريبية الشاملة في سوفت وير الموبايل');
  const [startDate, setStartDate] = useState<string>('2026-08-01');
  const [completionDate, setCompletionDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [grade, setGrade] = useState<string>('ممتاز مع مرتبة الشرف');
  const [percentageScore, setPercentageScore] = useState<number>(98);
  const [certificateCode, setCertificateCode] = useState<string>('YSM-101');
  const [country, setCountry] = useState<string>('فلسطين');
  const [trainingHours, setTrainingHours] = useState<number>(45);
  const [lecturesCount, setLecturesCount] = useState<number>(18);

  // Template & Layout State
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>('blackgold');
  const [customBgImage, setCustomBgImage] = useState<string | null>(null);
  const [layout, setLayout] = useState<CertificateLayoutConfig>(() => certLayoutManager.getLayout('blackgold'));
  const [selectedElementId, setSelectedElementId] = useState<string | null>('studentName');
  const [editorMode, setEditorMode] = useState<'move' | 'preview'>('move');

  // UI state
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [saveSuccessMessage, setSaveSuccessMessage] = useState<string>('');
  const [copiedCertId, setCopiedCertId] = useState<string | null>(null);
  const [tableSearch, setTableSearch] = useState<string>('');

  const certPreviewRef = useRef<HTMLDivElement>(null);

  // Load initial data
  const loadData = () => {
    const allStudents = localDb.getStudents();
    const allCerts = localDb.getCertificates();
    setStudents(allStudents);
    setCertificates(allCerts);
  };

  useEffect(() => {
    loadData();

    const handleCloudUpdate = () => {
      loadData();
    };

    window.addEventListener('yazan-cloud-db-updated', handleCloudUpdate);
    return () => window.removeEventListener('yazan-cloud-db-updated', handleCloudUpdate);
  }, []);

  // Sync layout when template changes
  const handleTemplateChange = (templateId: string) => {
    setSelectedTemplateId(templateId);
    const newLayout = certLayoutManager.getLayout(templateId);
    setLayout(newLayout);
    if (templateId === 'blackgold') {
      setCustomBgImage(null);
    }
  };

  // When a student is selected from dropdown, AUTO-FILL ALL FIELDS
  const handleSelectStudent = (std: StudentProfile) => {
    setSelectedStudentId(std.studentId);
    setStudentName(std.fullName);
    setStudentId(std.studentId);
    setCourseId(std.courseId || 'comprehensive');
    setCourseTitle(std.courseTitle || 'الدورة التدريبية الشاملة في سوفت وير الموبايل');
    setStartDate(std.startDate || std.enrolledDate || '2026-08-01');
    setCompletionDate(std.graduationDate || std.completionDate || new Date().toISOString().split('T')[0]);
    setGrade(std.grade || 'ممتاز مع مرتبة الشرف');
    setCountry(std.country || 'فلسطين');

    if (std.percentageScore) {
      setPercentageScore(std.percentageScore);
    }

    if (std.certificateCode) {
      setCertificateCode(std.certificateCode);
    } else {
      const match = std.studentId.match(/\d+/);
      const num = match ? match[0] : String(Math.floor(Math.random() * 800) + 100);
      setCertificateCode(`YSM-${num.padStart(3, '0')}`);
    }

    if (std.courseId === 'network-unlock') {
      setTrainingHours(8);
      setLecturesCount(4);
    } else if (std.courseId === 'beginner' || std.courseId === 'fundamentals') {
      setTrainingHours(12);
      setLecturesCount(6);
    } else {
      setTrainingHours(45);
      setLecturesCount(18);
    }
  };

  // Name smart change
  const handleNameChange = (name: string) => {
    setStudentName(name);
    if (!name.trim()) return;

    const matched = students.find(
      (s) => s.fullName.toLowerCase().includes(name.trim().toLowerCase())
    );

    if (matched && matched.studentId !== selectedStudentId) {
      setStudentId(matched.studentId);
      if (matched.courseId) setCourseId(matched.courseId);
      if (matched.courseTitle) setCourseTitle(matched.courseTitle);
      if (matched.grade) setGrade(matched.grade);
      if (matched.certificateCode) setCertificateCode(matched.certificateCode);
    }
  };

  const handleCourseChange = (id: string) => {
    setCourseId(id);
    const matched = COURSES.find((c) => c.id === id);
    if (matched) {
      setCourseTitle(matched.title);
      setTrainingHours(matched.durationHours || 45);
      setLecturesCount(matched.lecturesCount || 18);
    }
  };

  // Custom template image upload
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        const bg = event.target.result as string;
        setCustomBgImage(bg);
        setSelectedTemplateId('custom_uploaded');
        setLayout((prev) => ({ ...prev, templateBgUrl: bg, templateId: 'custom_uploaded' }));
      }
    };
    reader.readAsDataURL(file);
  };

  // Update a single text element
  const handleUpdateElement = (id: string, updates: Partial<CertTextElement>) => {
    setLayout((prev) => {
      const nextElements = prev.elements.map((el) =>
        el.id === id ? { ...el, ...updates } : el
      );
      const next = { ...prev, elements: nextElements };
      certLayoutManager.saveLayout(next);
      return next;
    });
  };

  // Add custom text element
  const handleAddCustomElement = () => {
    const newId = `custom_${Date.now()}`;
    const newElement: CertTextElement = {
      id: newId,
      label: 'نص إضافي مخصص',
      x: 50,
      y: 60,
      fontSize: 1.3,
      color: '#0f172a',
      fontWeight: 'bold',
      fontFamily: 'cairo',
      textAlign: 'center',
      visible: true,
      customText: 'نص إضافي مخصص',
      isCustom: true,
    };

    setLayout((prev) => {
      const next = { ...prev, elements: [...prev.elements, newElement] };
      certLayoutManager.saveLayout(next);
      return next;
    });
    setSelectedElementId(newId);
  };

  // Delete custom text element
  const handleDeleteCustomElement = (id: string) => {
    setLayout((prev) => {
      const next = {
        ...prev,
        elements: prev.elements.filter((el) => el.id !== id),
      };
      certLayoutManager.saveLayout(next);
      return next;
    });
    setSelectedElementId(null);
  };

  // Reset layout to optimal defaults
  const handleResetLayout = () => {
    if (window.confirm('هل تريد استعادة مواضع ونصوص القالب النموذجية الافتراضية؟')) {
      const reset = certLayoutManager.resetLayout(selectedTemplateId);
      setLayout(reset);
    }
  };

  // Save layout explicitly
  const handleSaveLayout = () => {
    certLayoutManager.saveLayout(layout);
  };

  // Active current cert record
  const currentCertRecord: CertificateRecord = {
    id: `cert_${certificateCode.replace(/[^a-zA-Z0-9]/g, '_')}`,
    certificateCode: certificateCode.trim(),
    studentId: studentId.trim() || certificateCode.trim(),
    studentName: studentName.trim(),
    courseId,
    courseTitle,
    issueDate: completionDate || new Date().toISOString().split('T')[0],
    startDate,
    completionDate,
    grade,
    percentageScore,
    studentCountry: country,
    trainingHours,
    lecturesCount,
    instructor: 'يزن السلاق',
    systemsCovered: 'Android - HyperOS - iOS',
    credentialQr: `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(
      `${typeof window !== 'undefined' ? window.location.origin : 'https://yazansallaq.com'}/?cert=${certificateCode}`
    )}`,
  };

  // Save & Publish directly to database and student profile
  const handleSaveAndPublish = async () => {
    if (!studentName.trim()) {
      alert('يرجى كتابة اسم الطالب لإصدار الشهادة');
      return;
    }

    setIsExporting(true);

    let snapshotDataUrl: string | undefined = customBgImage || undefined;

    // Capture visual snapshot if needed
    if (certPreviewRef.current) {
      try {
        const canvas = await html2canvas(certPreviewRef.current, {
          scale: 2,
          useCORS: true,
          allowTaint: true,
          backgroundColor: '#0c1017',
        });
        snapshotDataUrl = canvas.toDataURL('image/png', 0.9);
      } catch (err) {
        console.warn('Canvas snapshot capture:', err);
      }
    }

    const savedCert = localDb.generateAndAttachStudentCertificate({
      studentId: studentId || certificateCode,
      studentName: studentName.trim(),
      courseId,
      courseTitle,
      startDate: startDate || '2026-08-01',
      completionDate: completionDate || new Date().toISOString().split('T')[0],
      issueDate: completionDate || new Date().toISOString().split('T')[0],
      grade,
      percentageScore,
      customCode: certificateCode.trim(),
      studentCountry: country.trim(),
      certificateImageUrl: snapshotDataUrl,
      trainingHours,
      lecturesCount,
    });

    loadData();
    setIsExporting(false);
    setSaveSuccessMessage(
      `تم بنجاح إصدار وتوثيق الشهادة (${savedCert.certificateCode}) وحفظها مباشرة في بروفايل الطالب! ✨`
    );
    setTimeout(() => setSaveSuccessMessage(''), 6000);
  };

  // Export High-Res PDF
  const handleExportPDF = async () => {
    if (!certPreviewRef.current) return;
    setIsExporting(true);
    try {
      const canvas = await html2canvas(certPreviewRef.current, {
        scale: 3,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#0c1017',
      });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a4',
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`شهادة-تخرج-${studentName.trim().replace(/\s+/g, '-')}-${certificateCode}.pdf`);
    } catch (error) {
      alert('حدث خطأ أثناء تصدير ملف الـ PDF. يرجى المحاولة مرة أخرى.');
    } finally {
      setIsExporting(false);
    }
  };

  // Export High-Res PNG
  const handleExportPNG = async () => {
    if (!certPreviewRef.current) return;
    setIsExporting(true);
    try {
      const canvas = await html2canvas(certPreviewRef.current, {
        scale: 3,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#0c1017',
      });
      const link = document.createElement('a');
      link.download = `شهادة-${studentName.trim().replace(/\s+/g, '-')}-${certificateCode}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (error) {
      alert('حدث خطأ أثناء تصدير الصورة.');
    } finally {
      setIsExporting(false);
    }
  };

  const handleCopyLink = (code: string) => {
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://yazansallaq.com';
    const link = `${origin}/?cert=${code}`;
    navigator.clipboard.writeText(link);
    setCopiedCertId(code);
    setTimeout(() => setCopiedCertId(null), 2500);
  };

  const handleWhatsAppShare = (cert: CertificateRecord) => {
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://yazansallaq.com';
    const link = `${origin}/?cert=${cert.certificateCode}`;
    const text = `🎉 مبارك تخرجك من منصة تعليمنا لتدريب سوفت وير الموبايل! 🎓\n\n👤 اسم الخريج: ${cert.studentName}\n📚 الدورة التدريبية: ${cert.courseTitle}\n🌟 التقدير: ${cert.grade || 'ممتاز مع مرتبة الشرف'}\n🔑 كود التوثيق الرسمي: ${cert.certificateCode}\n\n🔗 رابط التحقق من الشهادة وتحميل النسخة الرسمية:\n${link}\n\nمع تحيات المحاضر والمدرب يزن السلاق 🚀`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  const handleDeleteCert = (id: string) => {
    if (!window.confirm('هل أنت متأكد من حذف هذه الشهادة نهائياً؟')) return;
    localDb.deleteCertificate(id);
    loadData();
  };

  const filteredCerts = certificates.filter(
    (c) =>
      c.studentName.toLowerCase().includes(tableSearch.toLowerCase()) ||
      c.certificateCode.toLowerCase().includes(tableSearch.toLowerCase()) ||
      c.courseTitle.toLowerCase().includes(tableSearch.toLowerCase())
  );

  return (
    <div className="space-y-6" dir="rtl">
      
      {/* Toast Notification */}
      {saveSuccessMessage && (
        <div className="bg-emerald-600 text-white px-4 py-3 rounded-2xl shadow-lg flex items-center justify-between animate-in fade-in slide-in-from-top-2">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-black">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>{saveSuccessMessage}</span>
          </div>
          <button
            onClick={() => setSaveSuccessMessage('')}
            className="text-white/80 hover:text-white text-xs font-bold px-2 py-1"
          >
            إغلاق
          </button>
        </div>
      )}

      {/* Main Studio Grid: Left Form (Data Entry), Right Live Canvas + Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* LEFT COLUMN: Data Form & Student Picker (4 cols) */}
        <div className="lg:col-span-4 bg-white p-4 sm:p-5 rounded-2xl sm:rounded-3xl border border-[#e5e5ea] shadow-xs space-y-4">
          
          <div className="flex items-center justify-between border-b border-[#f0f0f2] pb-3">
            <h3 className="text-sm sm:text-base font-black text-[#1d1d1f] flex items-center gap-2">
              <Award className="w-5 h-5 text-[#0066cc]" />
              <span>بيانات الشهادة والخريج</span>
            </h3>
            <span className="text-[10px] font-mono font-bold bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full border border-blue-200">
              تعبئة ذكية
            </span>
          </div>

          {/* Student Quick Selector Dropdown */}
          <div className="bg-[#f5f5f7] p-3 rounded-xl border border-[#e5e5ea] space-y-2">
            <label className="block text-[11px] font-black text-gray-700">
              اختر طالباً مسجلاً لتعبئة كافة بياناته فوراً:
            </label>
            <div className="relative">
              <select
                value={selectedStudentId}
                onChange={(e) => {
                  const found = students.find((s) => s.studentId === e.target.value);
                  if (found) handleSelectStudent(found);
                }}
                className="w-full bg-white border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs font-bold text-[#1d1d1f] focus:border-[#0066cc] focus:outline-none"
              >
                <option value="">-- اختر طالباً من قائمة الطلاب المسجلين ({students.length}) --</option>
                {students.map((s) => (
                  <option key={s.studentId} value={s.studentId}>
                    {s.fullName} ({s.studentId}) - {s.courseTitle.slice(0, 30)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Input Fields */}
          <div className="space-y-3">
            
            {/* Student Name */}
            <div>
              <label className="block text-[11px] font-bold text-gray-700 mb-1">
                اسم الطالب الخريج (رباعياً) *
              </label>
              <input
                type="text"
                value={studentName}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="اكتب اسم الطالب رباعياً..."
                className="w-full bg-[#f9f9fb] border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs font-bold text-[#1d1d1f] focus:bg-white focus:border-[#0066cc] focus:outline-none"
                required
              />
            </div>

            {/* Student ID & Certificate Code */}
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-[11px] font-bold text-gray-700 mb-1">
                  رقم/آيدي الطالب
                </label>
                <input
                  type="text"
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  placeholder="STD-101"
                  className="w-full bg-[#f9f9fb] border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs font-mono font-bold text-[#1d1d1f] focus:bg-white focus:border-[#0066cc] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-700 mb-1">
                  كود التوثيق (Code)
                </label>
                <input
                  type="text"
                  value={certificateCode}
                  onChange={(e) => setCertificateCode(e.target.value)}
                  placeholder="YSM-101"
                  className="w-full bg-[#f9f9fb] border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs font-mono font-bold text-[#0066cc] focus:bg-white focus:border-[#0066cc] focus:outline-none"
                />
              </div>
            </div>

            {/* Course Selector */}
            <div>
              <label className="block text-[11px] font-bold text-gray-700 mb-1">
                المسار التدريبي والدورة
              </label>
              <select
                value={courseId}
                onChange={(e) => handleCourseChange(e.target.value)}
                className="w-full bg-[#f9f9fb] border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs font-bold text-[#1d1d1f] focus:bg-white focus:border-[#0066cc] focus:outline-none"
              >
                {COURSES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title} ({c.durationHours} ساعة)
                  </option>
                ))}
              </select>
            </div>

            {/* Custom Course Title */}
            <div>
              <label className="block text-[11px] font-bold text-gray-700 mb-1">
                مسمى الدورة في الشهادة
              </label>
              <input
                type="text"
                value={courseTitle}
                onChange={(e) => setCourseTitle(e.target.value)}
                className="w-full bg-[#f9f9fb] border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs font-bold text-[#1d1d1f] focus:bg-white focus:border-[#0066cc] focus:outline-none"
              />
            </div>

            {/* Start Date & Completion Date */}
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-[11px] font-bold text-gray-700 mb-1">
                  تاريخ بداية التدريب
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full bg-[#f9f9fb] border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs font-mono font-bold text-[#1d1d1f] focus:bg-white focus:border-[#0066cc] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-700 mb-1">
                  تاريخ التخرج / الإصدار
                </label>
                <input
                  type="date"
                  value={completionDate}
                  onChange={(e) => setCompletionDate(e.target.value)}
                  className="w-full bg-[#f9f9fb] border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs font-mono font-bold text-[#1d1d1f] focus:bg-white focus:border-[#0066cc] focus:outline-none"
                />
              </div>
            </div>

            {/* Grade & Percentage */}
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-[11px] font-bold text-gray-700 mb-1">
                  التقدير والدرجة
                </label>
                <select
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
                  className="w-full bg-[#f9f9fb] border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs font-bold text-[#1d1d1f] focus:bg-white focus:border-[#0066cc] focus:outline-none"
                >
                  <option value="ممتاز مع مرتبة الشرف">ممتاز مع مرتبة الشرف</option>
                  <option value="امتياز">امتياز</option>
                  <option value="جيد جداً مرتفع">جيد جداً مرتفع</option>
                  <option value="جيد جداً">جيد جداً</option>
                  <option value="اجتياز بتفوق">اجتياز بتفوق</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-700 mb-1">
                  المعدل المئوي (%)
                </label>
                <input
                  type="number"
                  min="50"
                  max="100"
                  value={percentageScore}
                  onChange={(e) => setPercentageScore(Number(e.target.value))}
                  className="w-full bg-[#f9f9fb] border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs font-mono font-bold text-emerald-600 focus:bg-white focus:border-[#0066cc] focus:outline-none"
                />
              </div>
            </div>

            {/* Training Hours & Lectures */}
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-[11px] font-bold text-gray-700 mb-1">
                  عدد الساعات المعتمدة
                </label>
                <input
                  type="number"
                  value={trainingHours}
                  onChange={(e) => setTrainingHours(Number(e.target.value))}
                  className="w-full bg-[#f9f9fb] border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs font-mono font-bold text-[#1d1d1f] focus:bg-white focus:border-[#0066cc] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-700 mb-1">
                  عدد المحاضرات العملية
                </label>
                <input
                  type="number"
                  value={lecturesCount}
                  onChange={(e) => setLecturesCount(Number(e.target.value))}
                  className="w-full bg-[#f9f9fb] border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs font-mono font-bold text-[#1d1d1f] focus:bg-white focus:border-[#0066cc] focus:outline-none"
                />
              </div>
            </div>

          </div>

          {/* Action Buttons: Save & Publish */}
          <div className="pt-3 border-t border-[#f0f0f2] space-y-2">
            <button
              onClick={handleSaveAndPublish}
              disabled={isExporting || !studentName.trim()}
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white rounded-xl text-xs sm:text-sm font-black transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>حفظ وإصدار ونشر في بروفايل الطالب مباشرة ✓</span>
            </button>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={handleExportPDF}
                disabled={isExporting}
                className="py-2.5 bg-[#0066cc] hover:bg-[#0052a3] text-white rounded-xl text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>تصدير PDF عالي الدقة</span>
              </button>

              <button
                onClick={handleExportPNG}
                disabled={isExporting}
                className="py-2.5 bg-gray-900 hover:bg-black text-white rounded-xl text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <ImageIcon className="w-3.5 h-3.5" />
                <span>تحميل كصورة PNG</span>
              </button>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Interactive Live Canvas + Text Inspector (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          
          {/* Top Bar: Template Selector & Mode Switcher */}
          <div className="bg-white p-3.5 rounded-2xl border border-[#e5e5ea] flex flex-wrap items-center justify-between gap-3 shadow-xs">
            
            {/* Template Selector Dropdown */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-black text-gray-700">قالب الشهادة:</span>
              <select
                value={selectedTemplateId}
                onChange={(e) => handleTemplateChange(e.target.value)}
                className="bg-[#f5f5f7] border border-[#d2d2d7] text-xs font-bold text-[#1d1d1f] rounded-xl px-3 py-1.5 focus:outline-none focus:border-[#0066cc]"
              >
                <option value="blackgold">🌟 القالب الملكي الذهبي والأسود الحديث (Black & Gold Modern)</option>
                <option value="custom_uploaded">📤 رفع قالب خارجي مخصص (PNG/JPG)</option>
              </select>

              <label className="cursor-pointer">
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/svg+xml"
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0066cc]/10 hover:bg-[#0066cc]/20 text-[#0066cc] rounded-xl text-xs font-bold transition-colors">
                  <Upload className="w-3.5 h-3.5" />
                  <span>رفع صورة قالب جديدة</span>
                </span>
              </label>
            </div>

            {/* Mode Switcher */}
            <div className="flex items-center bg-[#f5f5f7] p-1 rounded-xl border border-[#e5e5ea]">
              <button
                onClick={() => setEditorMode('move')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                  editorMode === 'move'
                    ? 'bg-amber-500 text-black shadow-xs font-black'
                    : 'text-gray-600 hover:text-black'
                }`}
              >
                <Move className="w-3.5 h-3.5" />
                <span>تحريك وتعديل النصوص</span>
              </button>
              <button
                onClick={() => {
                  setEditorMode('preview');
                  setSelectedElementId(null);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                  editorMode === 'preview'
                    ? 'bg-[#0066cc] text-white shadow-xs font-black'
                    : 'text-gray-600 hover:text-black'
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                <span>المعاينة النهائية</span>
              </button>
            </div>

          </div>

          {/* Interactive Live Certificate Preview Box */}
          <div className="bg-[#0b0e14] p-3 sm:p-4 rounded-2xl sm:rounded-3xl border border-white/10 shadow-2xl overflow-hidden space-y-2">
            
            <div className="text-[11px] font-bold text-gray-400 flex items-center justify-between px-1">
              <div className="flex items-center gap-1.5 text-amber-300">
                <Sparkles className="w-3.5 h-3.5" />
                <span>
                  {editorMode === 'move'
                    ? '✨ وضع تحريك النصوص بالسحب والإفلات المباشر (Drag & Drop)'
                    : '👁️ وضع المعاينة الصافية'}
                </span>
              </div>
              <span className="font-mono text-amber-400 text-xs">{certificateCode}</span>
            </div>

            {/* Canvas Component */}
            <InteractiveCertificateCanvas
              containerRef={certPreviewRef}
              certificate={currentCertRecord}
              templateBgUrl={customBgImage || layout.templateBgUrl}
              isEditable={editorMode === 'move'}
              selectedElementId={selectedElementId}
              onSelectElement={setSelectedElementId}
              layout={layout}
              onLayoutChange={setLayout}
            />

          </div>

          {/* Text Inspector & Coordinate Controller (Shown in Move Mode) */}
          {editorMode === 'move' && (
            <CertificateTextInspector
              layout={layout}
              selectedElementId={selectedElementId}
              onSelectElement={setSelectedElementId}
              onUpdateElement={handleUpdateElement}
              onAddCustomElement={handleAddCustomElement}
              onDeleteCustomElement={handleDeleteCustomElement}
              onResetLayout={handleResetLayout}
              onSaveLayout={handleSaveLayout}
            />
          )}

        </div>

      </div>

      {/* CERTIFICATES ARCHIVE TABLE */}
      <div className="bg-white p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-[#e5e5ea] shadow-xs space-y-4">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#f0f0f2] pb-4">
          <div>
            <h3 className="text-base font-black text-[#1d1d1f] flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <span>سجل الشهادات الصادرة والاعتمادات الرسمية ({certificates.length})</span>
            </h3>
            <p className="text-xs text-gray-500 font-bold">
              جميع الشهادات الصادرة عبر المنصة موثقة رقمياً ومتاحة للتحقق عبر رمز QR
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="بحث بالاسم أو الكود أو الدورة..."
              value={tableSearch}
              onChange={(e) => setTableSearch(e.target.value)}
              className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl pr-9 pl-3 py-2 text-xs font-bold text-[#1d1d1f] focus:outline-none focus:border-[#0066cc]"
            />
          </div>
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs">
            <thead>
              <tr className="bg-[#f5f5f7] text-gray-600 font-black border-b border-[#e5e5ea]">
                <th className="py-3 px-3">كود الشهادة</th>
                <th className="py-3 px-3">اسم الخريج</th>
                <th className="py-3 px-3">الدورة التدريبية</th>
                <th className="py-3 px-3">التقدير / المعدل</th>
                <th className="py-3 px-3">تاريخ الإصدار</th>
                <th className="py-3 px-3 text-center">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f0f0f2]">
              {filteredCerts.length > 0 ? (
                filteredCerts.map((cert) => (
                  <tr key={cert.id} className="hover:bg-[#fbfbfd] transition-colors">
                    <td className="py-3 px-3 font-mono font-bold text-[#0066cc]">
                      {cert.certificateCode}
                    </td>
                    <td className="py-3 px-3 font-black text-[#1d1d1f]">
                      {cert.studentName}
                    </td>
                    <td className="py-3 px-3 text-gray-600 font-bold">
                      {cert.courseTitle}
                    </td>
                    <td className="py-3 px-3">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-black bg-emerald-50 text-emerald-700 border border-emerald-200">
                        {cert.percentageScore ? `${cert.percentageScore}% - ` : ''}
                        {cert.grade || 'ممتاز مع مرتبة الشرف'}
                      </span>
                    </td>
                    <td className="py-3 px-3 font-mono text-gray-500">
                      {cert.issueDate || cert.completionDate || '2026-08-26'}
                    </td>
                    <td className="py-3 px-3">
                      <div className="flex items-center justify-center gap-1.5">
                        {onViewCertificate && (
                          <button
                            onClick={() => onViewCertificate(cert)}
                            className="p-1.5 hover:bg-blue-50 text-[#0066cc] rounded-lg transition-colors"
                            title="عرض ومعاينة الشهادة"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                        )}

                        <button
                          onClick={() => handleCopyLink(cert.certificateCode)}
                          className="p-1.5 hover:bg-amber-50 text-amber-600 rounded-lg transition-colors"
                          title="نسخ رابط التحقق"
                        >
                          {copiedCertId === cert.certificateCode ? (
                            <Check className="w-4 h-4 text-emerald-600" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </button>

                        <button
                          onClick={() => handleWhatsAppShare(cert)}
                          className="p-1.5 hover:bg-emerald-50 text-emerald-600 rounded-lg transition-colors"
                          title="مشاركة عبر واتساب"
                        >
                          <MessageCircle className="w-4 h-4" />
                        </button>

                        <button
                          onClick={() => handleDeleteCert(cert.id)}
                          className="p-1.5 hover:bg-rose-50 text-rose-600 rounded-lg transition-colors"
                          title="حذف الشهادة"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-gray-400 font-bold">
                    لا توجد شهادات مطابقة لبحثك
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </div>

    </div>
  );
};
