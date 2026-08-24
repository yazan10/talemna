import React, { useState } from 'react';
import { X, Award, CheckCircle2, ShieldCheck, Sparkles, Send } from 'lucide-react';
import { CourseTier, CertificateRecord } from '../types';
import { localDb } from '../db/localDatabase';
import { COURSES } from '../data/coursesData';

interface GenerateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCertificateCreated: (cert: CertificateRecord) => void;
}

export const GenerateCertificateModal: React.FC<GenerateModalProps> = ({
  isOpen,
  onClose,
  onCertificateCreated,
}) => {
  const [studentName, setStudentName] = useState('');
  const [courseId, setCourseId] = useState<CourseTier>('comprehensive');
  const [country, setCountry] = useState('فلسطين');
  const [phone, setPhone] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [createdCert, setCreatedCert] = useState<CertificateRecord | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim()) return;

    const courseObj = COURSES.find((c) => c.id === courseId);
    const courseTitle = courseObj ? courseObj.title : 'الدورة الشاملة في سوفت وير الموبايل';

    const cert = localDb.generateStudentCertificate({
      studentName: studentName.trim(),
      courseId,
      courseTitle,
      studentCountry: country.trim() || 'فلسطين',
    });

    setCreatedCert(cert);
    setIsSuccess(true);
    onCertificateCreated(cert);
  };

  const handleReset = () => {
    setIsSuccess(false);
    setCreatedCert(null);
    setStudentName('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 select-none">
      <div className="bg-[#ffffff] text-[#1d1d1f] rounded-[24px] max-w-[550px] w-full border border-[#e0e0e0] shadow-2xl overflow-hidden animate-in fade-in zoom-in-95">
        
        {/* Header */}
        <div className="bg-[#f5f5f7] border-b border-[#e0e0e0] px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-[#0066cc]" />
            <h3 className="text-[16px] font-bold text-[#1d1d1f]">
              طلب وإصدار شهادة إتمام معتمدة
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#ffffff] border border-[#d2d2d7] flex items-center justify-center text-[#7a7a7a] hover:text-[#1d1d1f]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {!isSuccess ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-[13px] text-[#555555] font-bold">
                أدخل بياناتك بدقة لإصدار شهادة معتمدة موثقة برمز QR وكود تسلسلي خاص بك:
              </p>

              {/* Student Name */}
              <div>
                <label className="block text-[12px] font-bold text-[#1d1d1f] mb-1">
                  الاسم الكامل (كما تريده في الشهادة) *
                </label>
                <input
                  type="text"
                  required
                  placeholder="مثال: يوسف أحمد عبد الرحمن"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl px-3.5 py-2.5 text-[14px] text-[#1d1d1f] focus:outline-none focus:border-[#0066cc] font-bold"
                />
              </div>

              {/* Course Selector */}
              <div>
                <label className="block text-[12px] font-bold text-[#1d1d1f] mb-1">
                  الدورة التي أتممتها *
                </label>
                <select
                  value={courseId}
                  onChange={(e) => setCourseId(e.target.value as CourseTier)}
                  className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl px-3.5 py-2.5 text-[13px] text-[#1d1d1f] focus:outline-none focus:border-[#0066cc] font-bold"
                >
                  <option value="comprehensive">الدورة الشاملة في سوفت وير الموبايل (Android & iOS)</option>
                  <option value="fundamentals">دورة أساسيات صيانة السوفت وير للموبايل</option>
                  <option value="network-unlock">دورة فك قفل شبكة شريحة SIM (iPhone و Android)</option>
                </select>
              </div>

              {/* Country & Phone Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[12px] font-bold text-[#1d1d1f] mb-1">
                    الدولة / المدينة
                  </label>
                  <input
                    type="text"
                    placeholder="مثال: فلسطين - نابلس"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl px-3.5 py-2.5 text-[13px] text-[#1d1d1f] focus:outline-none focus:border-[#0066cc] font-bold"
                  />
                </div>

                <div>
                  <label className="block text-[12px] font-bold text-[#1d1d1f] mb-1">
                    رقم الواتساب للتأكيد
                  </label>
                  <input
                    type="text"
                    placeholder="مثال: +970598..."
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl px-3.5 py-2.5 text-[13px] text-[#1d1d1f] focus:outline-none focus:border-[#0066cc] font-bold"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-[#0066cc] hover:bg-[#0071e3] text-white text-[14px] font-bold py-3 rounded-full transition-all apple-btn-active shadow-sm flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-[#ff9f0a]" />
                  <span>توليد وتوثيق الشهادة فوراً</span>
                </button>
              </div>
            </form>
          ) : (
            <div className="text-center py-4 space-y-4">
              <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div>
                <h4 className="text-[18px] font-bold text-[#1d1d1f]">
                  تم إصدار وتوثيق الشهادة بنجاح!
                </h4>
                <div className="text-[13px] font-mono text-[#0066cc] font-bold mt-1">
                  كود الشهادة: {createdCert?.certificateCode}
                </div>
                <p className="text-[12px] text-[#7a7a7a] font-bold mt-2">
                  تم حفظ بيانات الشهادة في قاعدة بيانات الموقع ويمكن الآن لأي شخص التحقق منها عبر كود الـ QR.
                </p>
              </div>

              <button
                onClick={handleReset}
                className="bg-[#1d1d1f] hover:bg-[#333333] text-white text-[13px] font-bold px-6 py-2.5 rounded-full transition-all"
              >
                معاينة الشهادة فوراً
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
