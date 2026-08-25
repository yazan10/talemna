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
} from 'lucide-react';
import { CertificateRecord, StudentProfile, CourseTier } from '../types';
import { localDb } from '../db/localDatabase';
import { COURSES } from '../data/coursesData';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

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
  const [studentName, setStudentName] = useState<string>('');
  const [studentId, setStudentId] = useState<string>('');
  const [courseId, setCourseId] = useState<string>('comprehensive');
  const [courseTitle, setCourseTitle] = useState<string>('الدورة التدريبية الشاملة في صيانة وبرمجة سوفت وير الموبايل');
  const [startDate, setStartDate] = useState<string>('');
  const [completionDate, setCompletionDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [grade, setGrade] = useState<string>('ممتاز مع مرتبة الشرف');
  const [percentageScore, setPercentageScore] = useState<number>(98);
  const [certificateCode, setCertificateCode] = useState<string>('YSM-101');
  const [country, setCountry] = useState<string>('فلسطين');
  const [trainingHours, setTrainingHours] = useState<number>(45);
  const [lecturesCount, setLecturesCount] = useState<number>(18);

  // Certificate Visual Designer Settings
  const [customBgImage, setCustomBgImage] = useState<string | null>(null);
  const [templateStyle, setTemplateStyle] = useState<'luxury_gold' | 'royal_navy' | 'modern_white' | 'custom_uploaded'>('luxury_gold');
  const [showQrCode, setShowQrCode] = useState<boolean>(true);
  const [showGoldSeal, setShowGoldSeal] = useState<boolean>(true);
  const [showSignature, setShowSignature] = useState<boolean>(true);
  const [customNotes, setCustomNotes] = useState<string>('معتمد رسمياً لممارسة مهنة صيانة وبرمجة سوفت وير الهواتف الذكية');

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

  // When a student is selected from dropdown or search, AUTO-FILL ALL FIELDS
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
    
    // Auto-generate or restore certificate code
    if (std.certificateCode) {
      setCertificateCode(std.certificateCode);
    } else {
      const match = std.studentId.match(/\d+/);
      const num = match ? match[0] : String(Math.floor(Math.random() * 800) + 100);
      setCertificateCode(`YSM-${num.padStart(3, '0')}`);
    }

    if (std.certificateImageUrl) {
      setCustomBgImage(std.certificateImageUrl);
      setTemplateStyle('custom_uploaded');
    }

    // Set hours based on course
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

  // When admin types student name, try to smart-match
  const handleNameChange = (name: string) => {
    setStudentName(name);
    if (!name.trim()) return;

    const matched = students.find(
      (s) => s.fullName.toLowerCase().includes(name.trim().toLowerCase())
    );

    if (matched && matched.studentId !== selectedStudentId) {
      // Auto fill non-destructively
      setStudentId(matched.studentId);
      if (matched.courseId) setCourseId(matched.courseId);
      if (matched.courseTitle) setCourseTitle(matched.courseTitle);
      if (matched.startDate || matched.enrolledDate) setStartDate(matched.startDate || matched.enrolledDate);
      if (matched.country) setCountry(matched.country);
      if (matched.grade) setGrade(matched.grade);
      if (matched.certificateCode) setCertificateCode(matched.certificateCode);
    } else if (!selectedStudentId) {
      // Generate code from name
      const nameHash = name
        .split(' ')
        .map((w) => w.charCodeAt(0))
        .reduce((acc, v) => acc + v, 0);
      setCertificateCode(`YSM-${String((nameHash % 900) + 100).padStart(3, '0')}`);
    }
  };

  // Course change handler
  const handleCourseChange = (id: string) => {
    setCourseId(id);
    const matched = COURSES.find((c) => c.id === id);
    if (matched) {
      setCourseTitle(matched.title);
      setTrainingHours(matched.durationHours || 45);
      setLecturesCount(matched.lecturesCount || 18);
    }
  };

  // Handle custom background image upload
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setCustomBgImage(event.target.result as string);
        setTemplateStyle('custom_uploaded');
      }
    };
    reader.readAsDataURL(file);
  };

  // Save & Publish directly to student profile and database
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
        snapshotDataUrl = canvas.toDataURL('image/png', 0.85);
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
    setSaveSuccessMessage(`تم بنجاح إصدار وتوثيق الشهادة (${savedCert.certificateCode}) وحفظها مباشرة في بروفايل الطالب! ✨`);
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

  // Copy Verification Link
  const handleCopyLink = (code: string) => {
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://yazansallaq.com';
    const link = `${origin}/?cert=${code}`;
    navigator.clipboard.writeText(link);
    setCopiedCertId(code);
    setTimeout(() => setCopiedCertId(null), 2500);
  };

  // WhatsApp Share
  const handleWhatsAppShare = (cert: CertificateRecord) => {
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://yazansallaq.com';
    const link = `${origin}/?cert=${cert.certificateCode}`;
    const text = `🎉 مبارك تخرجك من منصة تعليمنا لتدريب سوفت وير الموبايل! 🎓\n\n👤 اسم الخريج: ${cert.studentName}\n📚 الدورة التدريبية: ${cert.courseTitle}\n🌟 التقدير: ${cert.grade || 'ممتاز مع مرتبة الشرف'}\n🔑 كود التوثيق الرسمي: ${cert.certificateCode}\n\n🔗 رابط التحقق من الشهادة وتحميل النسخة الرسمية:\n${link}\n\nمع تحيات المحاضر والمدرب يزن السلاق 🚀`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  // Delete certificate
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

  const currentVerifyUrl = `${typeof window !== 'undefined' ? window.location.origin : 'https://yazansallaq.com'}/?cert=${certificateCode}`;
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(currentVerifyUrl)}`;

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

      {/* Main Studio Grid: Left Form (Auto-Fill), Right Live Certificate Designer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* LEFT COLUMN: Data Form & Student Picker (5 cols) */}
        <div className="lg:col-span-5 bg-white p-4 sm:p-5 rounded-2xl sm:rounded-3xl border border-[#e5e5ea] shadow-xs space-y-4">
          
          <div className="flex items-center justify-between border-b border-[#f0f0f2] pb-3">
            <h3 className="text-sm sm:text-base font-black text-[#1d1d1f] flex items-center gap-2">
              <Award className="w-5 h-5 text-[#0066cc]" />
              <span>إنشاء وتصدير شهادة جديدة مباشرة</span>
            </h3>
            <span className="text-[10px] font-mono font-bold bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full border border-blue-200">
              تعبئة ذكية وفورية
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

          {/* Interactive Editable Input Fields */}
          <div className="space-y-3">
            
            {/* Student Name */}
            <div>
              <label className="block text-[11px] font-bold text-gray-700 mb-1">
                اسم الطالب الخريج (رباعياً كما سيطبع في الشهادة) *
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
                  رقم/آيدي الطالب (Student ID)
                </label>
                <input
                  type="text"
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  placeholder="STD-001"
                  className="w-full bg-[#f9f9fb] border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs font-mono font-bold text-[#1d1d1f] focus:bg-white focus:border-[#0066cc] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-700 mb-1">
                  كود التوثيق الرسمي (Certificate Code)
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

            {/* Custom Course Title if needed */}
            <div>
              <label className="block text-[11px] font-bold text-gray-700 mb-1">
                عنوان ومسمى الدورة في الشهادة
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
                  تاريخ التخرج / الإصدار النهائي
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
                  الدولة والمدينة
                </label>
                <input
                  type="text"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  placeholder="فلسطين - نابلس"
                  className="w-full bg-[#f9f9fb] border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs font-bold text-[#1d1d1f] focus:bg-white focus:border-[#0066cc] focus:outline-none"
                />
              </div>
            </div>

            {/* Training Hours & Lectures */}
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-[11px] font-bold text-gray-700 mb-1">
                  عدد الساعات التدريبية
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

          {/* Action Buttons: Save to Profile & Exports */}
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
                <span>تصدير PDF</span>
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

        {/* RIGHT COLUMN: Live Visual Certificate Canvas & Image Upload (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          
          {/* Controls Bar for Designer */}
          <div className="bg-white p-3.5 rounded-2xl border border-[#e5e5ea] flex flex-wrap items-center justify-between gap-3 shadow-xs">
            <div className="flex items-center gap-2 flex-wrap">
              <label className="cursor-pointer">
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0066cc]/10 hover:bg-[#0066cc]/20 text-[#0066cc] rounded-xl text-xs font-bold transition-colors">
                  <Upload className="w-3.5 h-3.5" />
                  <span>رفع وتخصيص صورة الشهادة مباشرة</span>
                </span>
              </label>

              {customBgImage && (
                <button
                  onClick={() => {
                    setCustomBgImage(null);
                    setTemplateStyle('luxury_gold');
                  }}
                  className="text-[11px] text-rose-600 hover:text-rose-700 font-bold px-2 py-1"
                >
                  استعادة التصميم الملكي الافتراضي
                </button>
              )}
            </div>

            <div className="flex items-center gap-3 text-xs font-bold text-gray-600">
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showQrCode}
                  onChange={(e) => setShowQrCode(e.target.checked)}
                  className="rounded text-[#0066cc]"
                />
                <span>رمز QR</span>
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showGoldSeal}
                  onChange={(e) => setShowGoldSeal(e.target.checked)}
                  className="rounded text-[#0066cc]"
                />
                <span>الختم الرسمي</span>
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showSignature}
                  onChange={(e) => setShowSignature(e.target.checked)}
                  className="rounded text-[#0066cc]"
                />
                <span>توقيع المحاضر</span>
              </label>
            </div>
          </div>

          {/* LIVE CERTIFICATE VISUAL CANVAS (High-Res 16:9 aspect) */}
          <div className="bg-[#0b0e14] p-3 sm:p-5 rounded-2xl sm:rounded-3xl border border-white/10 shadow-2xl overflow-hidden">
            <div className="text-[11px] font-bold text-gray-400 mb-2 flex items-center justify-between">
              <span>معاينة حية وتفاعلية للشهادة (Live Visual Preview):</span>
              <span className="font-mono text-[#f7d070]">{certificateCode}</span>
            </div>

            <div
              ref={certPreviewRef}
              className="relative w-full aspect-[2000/1414] bg-[#0c1017] rounded-xl overflow-hidden border border-[#d4af37]/40 shadow-2xl text-white select-none"
              style={{
                backgroundImage: customBgImage
                  ? `url(${customBgImage})`
                  : 'radial-gradient(ellipse at center, #151d2a 0%, #0a0d14 100%)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              {/* If using luxury default frame */}
              {!customBgImage && (
                <>
                  {/* Outer Gold Luxury Borders */}
                  <div className="absolute inset-3 sm:inset-5 border-2 border-[#d4af37]/60 rounded-lg pointer-events-none" />
                  <div className="absolute inset-5 sm:inset-7 border border-[#d4af37]/30 rounded-md pointer-events-none" />

                  {/* Corner Ornaments */}
                  <div className="absolute top-4 right-4 sm:top-6 sm:right-6 w-8 h-8 border-t-2 border-r-2 border-[#f7d070]" />
                  <div className="absolute top-4 left-4 sm:top-6 sm:left-6 w-8 h-8 border-t-2 border-l-2 border-[#f7d070]" />
                  <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 w-8 h-8 border-b-2 border-r-2 border-[#f7d070]" />
                  <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 w-8 h-8 border-b-2 border-l-2 border-[#f7d070]" />
                </>
              )}

              {/* Dynamic Certificate Text Layer */}
              <div className="absolute inset-0 flex flex-col justify-between p-6 sm:p-10 lg:p-12 text-center z-10">
                
                {/* Header Zone */}
                <div className="space-y-1 sm:space-y-2">
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-[#f7d070] text-[10px] sm:text-xs tracking-widest font-black uppercase">
                      TALEMNA ACADEMY • MOBILE SOFTWARE ENGINEERING
                    </span>
                  </div>
                  <h1 className="text-base sm:text-2xl lg:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#ffe082] via-[#ffffff] to-[#ffe082]">
                    شهادة إتمام وتخرج معتمدة
                  </h1>
                  <p className="text-[9px] sm:text-xs text-gray-300 font-bold max-w-xl mx-auto">
                    تشهد إدارة منصة تعليمنا لتدريب صيانة سوفت وير الموبايل بأن المتدرب:
                  </p>
                </div>

                {/* Student Full Name Display (Large Signature Typography) */}
                <div className="py-1 sm:py-3">
                  <div className="text-lg sm:text-3xl lg:text-4xl font-black text-[#ffffff] tracking-wide drop-shadow-md">
                    {studentName || 'اسم الطالب الخريج'}
                  </div>
                  <div className="w-32 sm:w-64 h-0.5 bg-gradient-to-r from-transparent via-[#f7d070] to-transparent mx-auto mt-2" />
                </div>

                {/* Course Details Text */}
                <div className="space-y-1 sm:space-y-1.5 max-w-2xl mx-auto px-4">
                  <p className="text-[10px] sm:text-xs lg:text-sm text-gray-200 font-bold leading-relaxed">
                    قد أتم بنجاح متطلبات <span className="text-[#f7d070] font-black">{courseTitle}</span>
                  </p>
                  <p className="text-[9px] sm:text-[11px] text-gray-400 font-bold">
                    بواقع ({trainingHours}) ساعة تدريب وتطبيق عملي • بتقدير: <span className="text-emerald-400 font-black">{grade}</span>
                  </p>
                  {startDate && completionDate && (
                    <p className="text-[8px] sm:text-[10px] text-gray-400 font-mono">
                      الفترة التدريبية: من {startDate} إلى {completionDate} • {country}
                    </p>
                  )}
                </div>

                {/* Footer Zone: QR, Seal, Instructor Signature */}
                <div className="grid grid-cols-3 items-end pt-2 sm:pt-4 border-t border-[#d4af37]/20 text-right">
                  
                  {/* Right: QR Code & Serial */}
                  <div className="flex flex-col items-start justify-end gap-1">
                    {showQrCode && (
                      <div className="bg-white p-1 sm:p-1.5 rounded-lg shadow-md">
                        <img src={qrCodeUrl} alt="QR Code" className="w-10 h-10 sm:w-14 sm:h-14 lg:w-16 lg:h-16" />
                      </div>
                    )}
                    <span className="text-[8px] sm:text-[10px] font-mono font-bold text-[#f7d070]">
                      {certificateCode}
                    </span>
                    <span className="text-[7px] sm:text-[9px] text-gray-400 font-mono">
                      {completionDate}
                    </span>
                  </div>

                  {/* Center: Official Golden Seal */}
                  <div className="flex flex-col items-center justify-end">
                    {showGoldSeal && (
                      <div className="w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 rounded-full border-2 border-[#f7d070] bg-gradient-to-br from-[#d4af37] via-[#997a15] to-[#f7d070] flex flex-col items-center justify-center text-black shadow-lg">
                        <Award className="w-5 h-5 sm:w-7 sm:h-7 text-black" />
                        <span className="text-[6px] sm:text-[8px] font-black uppercase tracking-tighter">
                          معتمد وموثق
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Left: Instructor Signature */}
                  <div className="flex flex-col items-end justify-end space-y-0.5 text-left">
                    {showSignature && (
                      <div className="font-serif italic text-sm sm:text-lg lg:text-xl text-[#f7d070] font-black">
                        Yazan Al-Salaq
                      </div>
                    )}
                    <div className="text-[8px] sm:text-[11px] font-black text-white">
                      المحاضر: يزن السلاق
                    </div>
                    <div className="text-[7px] sm:text-[9px] text-gray-400">
                      مشرف برامج هندسة السوفت وير
                    </div>
                  </div>

                </div>

              </div>
            </div>
          </div>

        </div>

      </div>

      {/* ISSUED CERTIFICATES DATABASE TABLE */}
      <div className="bg-white rounded-2xl sm:rounded-3xl border border-[#e5e5ea] overflow-hidden shadow-xs space-y-0">
        
        {/* Table Header & Search */}
        <div className="p-4 sm:p-5 border-b border-[#f0f0f2] flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#fbfbfd]">
          <div>
            <h4 className="text-sm sm:text-base font-black text-[#1d1d1f] flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <span>سجل الشهادات المعتمدة الصادرة ({certificates.length})</span>
            </h4>
            <p className="text-[11px] text-gray-500 font-bold mt-0.5">
              كافة الشهادات الصادرة الموثقة في قاعدة البيانات المشتركة مع إمكانية التحقق الفوري.
            </p>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={tableSearch}
              onChange={(e) => setTableSearch(e.target.value)}
              placeholder="ابحث بالاسم أو كود الشهادة..."
              className="w-full bg-white border border-[#d2d2d7] rounded-xl pr-8 pl-3 py-1.5 text-xs font-bold text-[#1d1d1f] focus:outline-none focus:border-[#0066cc]"
            />
          </div>
        </div>

        {/* Table Records */}
        {filteredCerts.length === 0 ? (
          <div className="p-10 text-center text-gray-400">
            <Award className="w-10 h-10 text-gray-300 mx-auto mb-2" />
            <p className="text-xs font-bold text-gray-600">لا توجد شهادات مطابقة للبحث حالياً</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-right text-xs">
              <thead className="bg-[#f5f5f7] border-b border-[#e5e5ea] text-gray-600 font-black">
                <tr>
                  <th className="p-3.5">كود التوثيق</th>
                  <th className="p-3.5">اسم الخريج</th>
                  <th className="p-3.5">الدورة التدريبية</th>
                  <th className="p-3.5">التقدير</th>
                  <th className="p-3.5">تاريخ الإصدار</th>
                  <th className="p-3.5 text-center">الإجراءات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f0f0f2]">
                {filteredCerts.map((cert) => (
                  <tr key={cert.id} className="hover:bg-[#fbfbfd] transition-colors">
                    <td className="p-3.5 font-mono font-black text-[#0066cc]">
                      {cert.certificateCode}
                    </td>
                    <td className="p-3.5 font-black text-gray-900">{cert.studentName}</td>
                    <td className="p-3.5 text-gray-700 font-bold">{cert.courseTitle}</td>
                    <td className="p-3.5">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-amber-50 text-amber-800 border border-amber-200">
                        {cert.grade || 'ممتاز'}
                      </span>
                    </td>
                    <td className="p-3.5 font-mono text-gray-500">{cert.issueDate}</td>
                    <td className="p-3.5 text-center">
                      <div className="flex items-center justify-center gap-1.5">
                        {onViewCertificate && (
                          <button
                            onClick={() => onViewCertificate(cert)}
                            className="p-1.5 bg-[#0066cc]/10 hover:bg-[#0066cc]/20 text-[#0066cc] rounded-lg transition-colors cursor-pointer"
                            title="معاينة وطباعة الشهادة"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                        )}

                        <button
                          onClick={() => handleCopyLink(cert.certificateCode)}
                          className="p-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors cursor-pointer"
                          title="نسخ رابط التحقق المباشر"
                        >
                          {copiedCertId === cert.certificateCode ? (
                            <Check className="w-4 h-4 text-emerald-600" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </button>

                        <button
                          onClick={() => handleWhatsAppShare(cert)}
                          className="p-1.5 bg-[#25D366]/15 hover:bg-[#25D366]/25 text-[#25D366] rounded-lg transition-colors cursor-pointer"
                          title="إرسال الشهادة للطالب عبر واتساب"
                        >
                          <MessageCircle className="w-4 h-4" />
                        </button>

                        <button
                          onClick={() => handleDeleteCert(cert.id)}
                          className="p-1.5 hover:bg-rose-50 text-rose-600 rounded-lg transition-colors cursor-pointer"
                          title="حذف الشهادة"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
};
