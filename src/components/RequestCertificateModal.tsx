import React, { useState } from 'react';
import { X, Award, CheckCircle2, ShieldCheck, Sparkles, FileText, Truck, MapPin, Phone, User, Send, MessageCircle, AlertCircle, ArrowRight } from 'lucide-react';
import { CertificateRequest, CourseTier, StudentProfile } from '../types';
import { localDb } from '../db/localDatabase';

interface RequestCertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  student: StudentProfile;
  percentageScore: number;
  grade: string;
  courseTitle?: string;
  courseId?: CourseTier | string;
  onRequestSubmitted?: (req: CertificateRequest) => void;
}

export const RequestCertificateModal: React.FC<RequestCertificateModalProps> = ({
  isOpen,
  onClose,
  student,
  percentageScore,
  grade,
  courseTitle = 'الدورة التدريبية الشاملة في صيانة وبرمجة سوفت وير الموبايل',
  courseId = 'comprehensive',
  onRequestSubmitted,
}) => {
  const [deliveryType, setDeliveryType] = useState<'digital_pdf' | 'printed_hardcopy'>('digital_pdf');
  const [fullName, setFullName] = useState(student.fullName || '');
  const [phone, setPhone] = useState(student.phone || '');
  const [country, setCountry] = useState(student.country || 'فلسطين');
  const [city, setCity] = useState(student.city || '');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRequest, setSubmittedRequest] = useState<CertificateRequest | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim()) {
      alert('يرجى كتابة الاسم الرباعي ورقم الهاتف للتواصل.');
      return;
    }

    if (deliveryType === 'printed_hardcopy' && (!city.trim() || !address.trim())) {
      alert('يرجى تحديد المدينة وعنوان التوصيل التفصيلي لاستلام الشهادة المطبوعة.');
      return;
    }

    setIsSubmitting(true);

    try {
      const newRequest = localDb.createCertificateRequest({
        studentId: student.studentId || student.id,
        studentName: fullName.trim(),
        studentPhone: phone.trim(),
        studentCountry: country.trim() || 'فلسطين',
        studentCity: city.trim(),
        courseId,
        courseTitle,
        percentageScore,
        grade,
        deliveryType,
        deliveryAddress: deliveryType === 'printed_hardcopy' ? address.trim() : undefined,
        deliveryCity: deliveryType === 'printed_hardcopy' ? city.trim() : undefined,
        deliveryNotes: notes.trim() || undefined,
      });

      setSubmittedRequest(newRequest);
      if (onRequestSubmitted) {
        onRequestSubmitted(newRequest);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsAppNotify = () => {
    if (!submittedRequest) return;
    const typeLabel = submittedRequest.deliveryType === 'printed_hardcopy' ? 'شهادة ورقية مطبوعة أصلية (120 ₪ واصلة)' : 'شهادة رقمية PDF (مجاناً)';
    const text = `السلام عليكم أستاذ يزن السلاق 🎓\nأنا الطالب: ${submittedRequest.studentName}\nلقد أتممت الاختبار النهائي بنجاح بمعدل: ${submittedRequest.percentageScore}% (${submittedRequest.grade}).\nوقمت بتقديم طلب استصدار شهادة:\n📌 نوع الطلب: ${typeLabel}\n📱 رقم هاتفي: ${submittedRequest.studentPhone}\n${submittedRequest.deliveryCity ? `📍 المدينة: ${submittedRequest.deliveryCity} - ${submittedRequest.deliveryAddress}` : ''}\n\nيرجى تأكيد واعتماد الشهادة الرسمية في النظام. شكراً جزيلاً!`;
    window.open(`https://wa.me/970598951793?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 overflow-y-auto select-none font-['IBM_Plex_Sans_Arabic']" dir="rtl">
      <div className="bg-[#ffffff] text-[#1d1d1f] rounded-[24px] sm:rounded-[32px] max-w-[620px] w-full border border-[#e0e0e0] shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 my-auto max-h-[96vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-[#0c1322] to-[#1a253c] text-white px-5 sm:px-6 py-4 flex items-center justify-between shrink-0 border-b border-[#2a364f]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#d4af37]/20 border border-[#d4af37]/50 text-[#f7d070] flex items-center justify-center font-bold">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-[16px] sm:text-[17px] font-bold text-white flex items-center gap-2">
                طلب اعتماد واستصدار الشهادة
                <Sparkles className="w-4 h-4 text-[#f7d070]" />
              </h2>
              <p className="text-[12px] text-gray-300">
                المعدل المحقق: <span className="text-emerald-400 font-bold font-mono">{percentageScore}%</span> • {grade}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-gray-300 hover:text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
          {submittedRequest ? (
            /* Success & Submitted State */
            <div className="text-center py-4 space-y-4 animate-in fade-in">
              <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 border-2 border-emerald-200 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-9 h-9" />
              </div>

              <div className="space-y-1">
                <h3 className="text-[20px] font-black text-[#1d1d1f]">
                  تم تقديم طلب الشهادة بنجاح!
                </h3>
                <p className="text-[13px] text-[#666666] max-w-[460px] mx-auto">
                  تم تسجيل طلبك وحفظ نتيجتك ({submittedRequest.percentageScore}%). الطلب الآن بانتظار التأكيد والاعتماد الرسمي من المهندس يزن السلاق.
                </p>
              </div>

              {/* Request Details Box */}
              <div className="bg-[#f8fafc] border border-slate-200 rounded-2xl p-4 text-right space-y-2.5 text-[13px]">
                <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                  <span className="text-gray-500 font-bold">اسم الطالب:</span>
                  <span className="font-bold text-gray-900">{submittedRequest.studentName}</span>
                </div>
                <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                  <span className="text-gray-500 font-bold">نوع الشهادة:</span>
                  <span className="font-bold text-[#0c1322]">
                    {submittedRequest.deliveryType === 'printed_hardcopy' ? (
                      <span className="text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                        شهادة ورقية مطبوعة فاخرة (120 ₪ واصلة)
                      </span>
                    ) : (
                      <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                        ملف PDF رقمي رسمي (مجاناً)
                      </span>
                    )}
                  </span>
                </div>
                <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                  <span className="text-gray-500 font-bold">المعدل المئوي المطبوع:</span>
                  <span className="font-mono font-bold text-emerald-600">{submittedRequest.percentageScore}%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-500 font-bold">حالة الطلب:</span>
                  <span className="bg-amber-100 text-amber-800 border border-amber-300 font-bold text-[11px] px-2.5 py-0.5 rounded-full">
                    قيد مراجعة وتأكيد الأدمن ⏳
                  </span>
                </div>
              </div>

              {/* Quick WhatsApp Alert Button */}
              <div className="pt-2 space-y-2">
                <button
                  onClick={handleWhatsAppNotify}
                  className="w-full bg-[#25D366] hover:bg-[#20ba59] text-white font-bold py-3 px-5 rounded-2xl transition-all shadow-md flex items-center justify-center gap-2 text-[14px] active:scale-98"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>تأكيد الطلب فوري عبر واتساب المحاضر يزن السلاق</span>
                </button>

                <button
                  onClick={onClose}
                  className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-2.5 px-4 rounded-2xl transition-all text-[13px]"
                >
                  إغلاق والعودة للبوابة
                </button>
              </div>
            </div>
          ) : (
            /* Certificate Request Form */
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Type Selection Tabs (PDF Free vs Printed 120 ILS) */}
              <div>
                <label className="block text-[13px] font-bold text-gray-800 mb-2">
                  اختر نوع وصيغة الشهادة المطلوبة:
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  
                  {/* Option 1: PDF Free */}
                  <div
                    onClick={() => setDeliveryType('digital_pdf')}
                    className={`cursor-pointer rounded-2xl p-4 border-2 transition-all flex flex-col justify-between relative ${
                      deliveryType === 'digital_pdf'
                        ? 'border-emerald-600 bg-emerald-50/50 shadow-sm'
                        : 'border-gray-200 bg-gray-50/70 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                        <FileText className="w-5 h-5" />
                      </div>
                      <span className="text-[12px] font-black bg-emerald-600 text-white px-2.5 py-0.5 rounded-full">
                        مجاناً 100%
                      </span>
                    </div>

                    <div className="mt-3">
                      <h4 className="text-[14px] font-bold text-gray-900">
                        ملف PDF رقمي عالي الدقة
                      </h4>
                      <p className="text-[11.5px] text-gray-600 mt-1 leading-relaxed">
                        شهادة إلكترونية رسمية معتمدة برمز QR وكود توثيق دائم قابلة للتحميل والطباعة فوراً.
                      </p>
                    </div>

                    <div className="mt-3 pt-2 border-t border-emerald-200/60 text-[11px] text-emerald-800 font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>تصدير فوري بدون أي رسوم</span>
                    </div>
                  </div>

                  {/* Option 2: Luxury Printed Hardcopy 120 ILS */}
                  <div
                    onClick={() => setDeliveryType('printed_hardcopy')}
                    className={`cursor-pointer rounded-2xl p-4 border-2 transition-all flex flex-col justify-between relative ${
                      deliveryType === 'printed_hardcopy'
                        ? 'border-[#c5a059] bg-amber-50/60 shadow-sm'
                        : 'border-gray-200 bg-gray-50/70 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
                        <Truck className="w-5 h-5" />
                      </div>
                      <span className="text-[12px] font-black bg-amber-600 text-white px-2.5 py-0.5 rounded-full">
                        120 ₪ واصلة
                      </span>
                    </div>

                    <div className="mt-3">
                      <h4 className="text-[14px] font-bold text-gray-900">
                        شهادة ورقية مطبوعة فاخرة
                      </h4>
                      <p className="text-[11.5px] text-gray-600 mt-1 leading-relaxed">
                        طباعة أصلية فاخرة مذهبة على ورق كوشيه مقوى مع الختم المائي الرسمي وتوصيل لباب المنزل.
                      </p>
                    </div>

                    <div className="mt-3 pt-2 border-t border-amber-200 text-[11px] text-amber-900 font-bold flex items-center gap-1">
                      <Truck className="w-3.5 h-3.5 text-amber-700" />
                      <span>شاملة التوصيل لكافة المحافظات</span>
                    </div>
                  </div>

                </div>
              </div>

              {/* Student Name */}
              <div>
                <label className="block text-[12.5px] font-bold text-gray-700 mb-1">
                  الاسم الكامل رباعياً (كما سيطبع على الشهادة): *
                </label>
                <div className="relative">
                  <User className="absolute right-3 top-3 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="مثال: يزن أحمد محمد السلاق"
                    className="w-full pr-9 pl-3 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-[13.5px] focus:bg-white focus:border-[#0c1322] focus:ring-1 focus:ring-[#0c1322] transition-all font-bold"
                  />
                </div>
              </div>

              {/* Phone & Country */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[12.5px] font-bold text-gray-700 mb-1">
                    رقم الهاتف / واتساب: *
                  </label>
                  <div className="relative">
                    <Phone className="absolute right-3 top-3 w-4 h-4 text-gray-400" />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="059XXXXXXX"
                      className="w-full pr-9 pl-3 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-[13.5px] font-mono focus:bg-white focus:border-[#0c1322] focus:ring-1 focus:ring-[#0c1322] transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[12.5px] font-bold text-gray-700 mb-1">
                    الدولة:
                  </label>
                  <input
                    type="text"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    placeholder="فلسطين"
                    className="w-full px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-[13.5px] focus:bg-white focus:border-[#0c1322] focus:ring-1 focus:ring-[#0c1322] transition-all"
                  />
                </div>
              </div>

              {/* Additional Fields for Hardcopy Delivery */}
              {deliveryType === 'printed_hardcopy' && (
                <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-4 space-y-3 animate-in fade-in">
                  <div className="flex items-center gap-2 text-amber-900 font-bold text-[13px]">
                    <MapPin className="w-4 h-4 text-amber-700" />
                    <span>بيانات التوصيل للعنوان (رسوم 120 ₪ واصلة):</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[12px] font-bold text-gray-700 mb-1">
                        المدينة / المحافظة: *
                      </label>
                      <input
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="مثال: نابلس / رام الله / الخليل / غزة"
                        className="w-full px-3 py-2 bg-white border border-amber-300 rounded-xl text-[13px] focus:border-[#0c1322] transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-[12px] font-bold text-gray-700 mb-1">
                        العنوان التفصيلي (الشارع / المعلم القريب): *
                      </label>
                      <input
                        type="text"
                        required
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="مثال: شارع الإرسال - عمارة النور - ط 2"
                        className="w-full px-3 py-2 bg-white border border-amber-300 rounded-xl text-[13px] focus:border-[#0c1322] transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[12px] font-bold text-gray-700 mb-1">
                      ملاحظات للمندوب أو الإدارة (اختياري):
                    </label>
                    <input
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="أي تعليمات خاصة بالاستلام أو الهاتف البديل"
                      className="w-full px-3 py-2 bg-white border border-amber-200 rounded-xl text-[12.5px]"
                    />
                  </div>
                </div>
              )}

              {/* Policy & Approval Notice */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex items-start gap-2.5 text-[11.5px] text-gray-600">
                <AlertCircle className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <span>
                  <strong>آلية الاعتماد:</strong> بعد تقديم الطلب، يتم مراجعة نتيجتك ({percentageScore}%) من قبل إدارة المنصة وتأكيد الشهادة رسمياً وإصدار كود التحقق.
                </span>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 text-[13px] font-bold text-gray-600 hover:text-gray-800 transition-colors"
                >
                  إلغاء
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-[#0c1322] hover:bg-[#1a253c] text-[#f7d070] font-black px-6 py-2.5 rounded-xl transition-all shadow-md flex items-center gap-2 text-[13.5px] active:scale-98 disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>
                    {deliveryType === 'printed_hardcopy' ? 'تأكيد طلب الشهادة المطبوعة (120 ₪)' : 'إرسال طلب الشهادة الرقمية (مجاناً)'}
                  </span>
                </button>
              </div>

            </form>
          )}
        </div>

      </div>
    </div>
  );
};
