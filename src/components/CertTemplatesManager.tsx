import React, { useState } from 'react';
import { COURSES } from '../data/coursesData';
import {
  getCertTemplates,
  saveCertTemplate,
  removeCertTemplate,
  fileToCompressedDataUrl,
  CERT_TEMPLATE_LABELS,
} from './certTemplates';
import { Upload, Trash2, Image as ImageIcon, CheckCircle2 } from 'lucide-react';

/**
 * CertTemplatesManager — إدارة قوالب شهادات الدورات (داخل لوحة الأدمن).
 * لكل دورة: ارفع صورة القالب المصمم (مع توقيعك) وستُخزن وتُستخدم لكل
 * شهادات تلك الدورة تلقائياً — الاسم والتاريخ والQR يُركبون فوقها.
 */
export const CertTemplatesManager: React.FC = () => {
  const [templates, setTemplates] = useState(() => getCertTemplates());
  const [savedFlash, setSavedFlash] = useState<string | null>(null);

  const handleUpload = async (courseId: string, file: File) => {
    try {
      const dataUrl = await fileToCompressedDataUrl(file);
      saveCertTemplate(courseId, dataUrl);
      setTemplates(getCertTemplates());
      setSavedFlash(courseId);
      setTimeout(() => setSavedFlash(null), 2500);
    } catch {
      alert('فشل قراءة الصورة. جرّب صيغة PNG أو JPG.');
    }
  };

  const handleRemove = (courseId: string) => {
    if (!window.confirm(`حذف قالب شهادة \"${CERT_TEMPLATE_LABELS[courseId] || courseId}\"؟ ستعود الشهادات للتصميم الافتراضي.`)) return;
    removeCertTemplate(courseId);
    setTemplates(getCertTemplates());
  };

  return (
    <div className="space-y-4" dir="rtl">
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 text-[12px] text-blue-900 font-bold leading-relaxed">
        💡 ارفع تصميم الشهادة كصورة (PNG/JPG) مع ترك فراغات لـ: اسم الطالب في الوسط، ومساحة أسفل
        يسار/يمين للـ QR والتاريخ. سيتم كتابة بيانات كل متخرج فوق القالب تلقائياً عند توليد الشهادة.
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {COURSES.map((course) => {
          const tpl = templates[course.id];
          const isDefault = course.id === 'comprehensive' && !localStorage.getItem('yazan_academy_cert_templates_v1')?.includes(course.id);
          return (
            <div key={course.id} className="bg-white border border-gray-200 rounded-2xl p-4 flex flex-col gap-3">
              <h3 className="text-sm font-black text-[#1d1d1f] leading-snug">
                {CERT_TEMPLATE_LABELS[course.id] || course.title.slice(0, 40)}
              </h3>

              {/* Preview */}
              <div className="relative w-full aspect-[2000/1414] bg-gray-100 rounded-lg overflow-hidden border border-gray-200">
                {tpl ? (
                  <img src={tpl} alt="قالب الشهادة" className="w-full h-full object-cover" />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400 gap-1.5">
                    <ImageIcon className="w-8 h-8" />
                    <span className="text-[11px] font-bold">لا يوجد قالب مرفوع</span>
                    <span className="text-[10px]">سيُستخدم التصميم النصي الاحتياطي</span>
                  </div>
                )}
                {savedFlash === course.id && (
                  <div className="absolute inset-0 bg-emerald-600/80 flex items-center justify-center">
                    <span className="flex items-center gap-1.5 text-white font-black text-sm">
                      <CheckCircle2 className="w-5 h-5" /> تم الحفظ ✓
                    </span>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 mt-auto">
                <label className="flex-1 cursor-pointer">
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) handleUpload(course.id, f);
                      e.currentTarget.value = '';
                    }}
                  />
                  <span className="flex items-center justify-center gap-1.5 w-full py-2 rounded-xl bg-gradient-to-r from-[#275EFE] to-[#0066cc] hover:brightness-110 text-white text-xs font-black transition-all active:scale-95">
                    <Upload className="w-3.5 h-3.5" />
                    {tpl ? 'استبدال القالب' : 'رفع القالب'}
                  </span>
                </label>

                {tpl && !isDefault && (
                  <button
                    onClick={() => handleRemove(course.id)}
                    className="p-2 hover:bg-rose-50 text-rose-500 rounded-xl transition-colors"
                    title="حذف القالب"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
