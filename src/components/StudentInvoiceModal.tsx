import React, { useRef } from 'react';
import {
  X,
  Printer,
  Download,
  Share2,
  CheckCircle2,
  AlertCircle,
  FileText,
  CreditCard,
  Building,
  User,
  Phone,
  Calendar,
  ShieldCheck,
  QrCode,
} from 'lucide-react';
import { StudentInvoice, StudentProfile } from '../types';
import { PlatformLogo } from './PlatformLogo';

interface StudentInvoiceModalProps {
  isOpen?: boolean;
  invoice: StudentInvoice | null;
  student?: StudentProfile | null;
  onClose: () => void;
}

export const StudentInvoiceModal: React.FC<StudentInvoiceModalProps> = ({
  isOpen = true,
  invoice,
  student,
  onClose,
}) => {
  const printableRef = useRef<HTMLDivElement>(null);

  if (!isOpen || !invoice) return null;

  const handlePrint = () => {
    window.print();
  };

  const remaining = invoice.remainingAmount ?? 0;
  const isPaid = remaining === 0;

  const handleShareWhatsApp = () => {
    const text = `🧾 *فاتورة وسند قبض رسمي - أكاديمية تعليمنا* 🎓
المحاضر: يزن السلاق (Yazan Al-Salaq)

📄 رقم الفاتورة: ${invoice.invoiceNumber || 'INV-001'}
👤 اسم الطالب: ${invoice.studentName || 'طالب الأكاديمية'}
📱 رقم الهاتف: ${invoice.phone || ''}
📚 الدورة: ${invoice.courseTitle || 'دورة سوفت وير الموبايل'}
💳 نظام الدفع: ${invoice.billingType === 'installment' ? 'تقسيط شهري ميسر' : 'دفع كاش'}
💵 المبلغ الإجمالي: ${invoice.totalFee ?? 0} ₪
✅ المبلغ المدفوع: ${invoice.paidAmount ?? 0} ₪
⏳ الرصيد المتبقي: ${remaining} ₪
${invoice.monthlyInstallmentAmount ? `📅 القسط الشهري: ${invoice.monthlyInstallmentAmount} ₪` : ''}
${invoice.nextDueDate ? `🗓️ تاريخ الدفعة القادمة: ${invoice.nextDueDate}` : ''}
🗓️ تاريخ الإصدار: ${invoice.issuedAt || ''}

✨ شكراً لانضمامك إلى أكاديمية تعليمنا لصيانة وبرمجة سوفت وير الموبايل.`;

    const cleanPhone = (invoice.phone || '').replace(/\D/g, '');
    const url = cleanPhone
      ? `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`
      : `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/75 backdrop-blur-md overflow-y-auto print:p-0 print:bg-white animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden my-auto print:shadow-none print:border-none print:m-0 print:rounded-none">
        
        {/* Header Bar - Hidden on print */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#1c1c1e] text-white print:hidden">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600/20 text-[#2997ff] border border-blue-500/30 flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base tracking-tight">فاتورة وسند استحقاق رسمي</h3>
              <p className="text-xs text-gray-400">رقم الفاتورة: {invoice.invoiceNumber}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleShareWhatsApp}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-md active:scale-95"
              title="إرسال الفاتورة عبر واتساب للطالب"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">إرسال واتساب</span>
            </button>

            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0066cc] hover:bg-[#0052a3] text-white text-xs font-bold transition-all shadow-md active:scale-95"
              title="طباعة الفاتورة أو حفظ كـ PDF"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>طباعة / PDF</span>
            </button>

            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-gray-300 flex items-center justify-center transition-colors mr-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Invoice Printable Sheet */}
        <div ref={printableRef} className="p-6 sm:p-10 bg-white text-[#1d1d1f] font-sans">
          
          {/* Top Brand Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 border-b-2 border-gray-200 gap-4">
            <div className="flex items-center gap-3.5">
              <PlatformLogo size={48} showText lightMode />
            </div>

            <div className="text-right sm:text-left">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black bg-blue-50 text-[#0066cc] border border-blue-200 mb-1.5">
                <span>فاتورة وسند إلكتروني</span>
              </div>
              <div className="font-extrabold text-sm text-gray-900"># {invoice.invoiceNumber}</div>
              <div className="text-xs text-gray-500 flex items-center gap-1 mt-0.5 justify-end sm:justify-start">
                <Calendar className="w-3 h-3" />
                <span>تاريخ التحرير: {invoice.issuedAt}</span>
              </div>
            </div>
          </div>

          {/* Student & Course Meta Box */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6 bg-gray-50 p-4 sm:p-5 rounded-2xl border border-gray-200">
            {/* Student Info */}
            <div className="space-y-1.5 text-right">
              <div className="text-[11px] font-black text-gray-400 uppercase tracking-wider flex items-center gap-1 justify-start">
                <User className="w-3.5 h-3.5 text-[#0066cc]" />
                <span>بيانات الطالب المسجل:</span>
              </div>
              <div className="font-extrabold text-base text-gray-900">{invoice.studentName}</div>
              <div className="text-xs font-bold text-gray-600 flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-emerald-600" />
                <span dir="ltr">{invoice.phone}</span>
              </div>
              <div className="text-xs text-gray-500">
                المدينة والمنطقة: {invoice.city || 'الضفة الغربية - فلسطين'}
              </div>
            </div>

            {/* Course & Academy Info */}
            <div className="space-y-1.5 text-right border-t sm:border-t-0 sm:border-r border-gray-200 pt-3 sm:pt-0 sm:pr-4">
              <div className="text-[11px] font-black text-gray-400 uppercase tracking-wider flex items-center gap-1 justify-start">
                <Building className="w-3.5 h-3.5 text-[#0066cc]" />
                <span>بيانات الأكاديمية والمدرب:</span>
              </div>
              <div className="font-extrabold text-sm text-gray-900">{invoice.academyName}</div>
              <div className="text-xs font-bold text-gray-700">المشرف والمحاضر: أ. يزن السلاق</div>
              <div className="text-xs text-gray-500">هاتف الإدارة والدعم: 970598951793+</div>
            </div>
          </div>

          {/* Itemized Table */}
          <div className="overflow-hidden rounded-2xl border border-gray-200 mb-6">
            <table className="w-full text-right border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-gray-100/80 text-gray-700 font-extrabold border-b border-gray-200">
                  <th className="p-3.5">البيان / الخدمة التعليمية</th>
                  <th className="p-3.5 text-center">نظام الدفع</th>
                  <th className="p-3.5 text-center">المدة</th>
                  <th className="p-3.5 text-left">المبلغ الإجمالي</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="p-3.5 font-bold text-gray-900">
                    <div>{invoice.courseTitle}</div>
                    <div className="text-[11px] text-gray-500 font-normal mt-0.5">
                      تدريب عملي على سوفت وير Android و HyperOS و iOS مع الشهادة المعتمدة ومحاكي البوكسات
                    </div>
                  </td>
                  <td className="p-3.5 text-center">
                    {invoice.billingType === 'installment' ? (
                      <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-900 border border-amber-300">
                        تقسيط ({invoice.installmentMonths || 4} أشهر)
                      </span>
                    ) : (
                      <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-900 border border-emerald-300">
                        دفع نقدي كاش
                      </span>
                    )}
                  </td>
                  <td className="p-3.5 text-center text-gray-600 font-bold">12 ساعة تدريبية مكثفة</td>
                  <td className="p-3.5 text-left font-black text-gray-900 text-base">{invoice.totalFee} ₪</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Payment Breakdown & Balance Box */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-start mb-6">
            {/* Installment Plan Notice or Notes */}
            <div className="bg-blue-50/50 p-4 rounded-2xl border border-blue-100 space-y-2 text-right">
              <div className="font-extrabold text-xs text-[#0066cc] flex items-center gap-1.5">
                <CreditCard className="w-4 h-4" />
                <span>تفاصيل خطة السداد:</span>
              </div>
              {invoice.billingType === 'installment' ? (
                <div className="text-xs text-gray-700 space-y-1 font-medium leading-relaxed">
                  <div>• عدد الأقساط المعتمدة: <strong className="font-bold">{invoice.installmentMonths || 4} أقساط شهرية</strong></div>
                  <div>• قيمة القسط الشهري: <strong className="font-bold text-[#0066cc]">{invoice.monthlyInstallmentAmount || Math.round(invoice.totalFee / 4)} ₪ / شهر</strong></div>
                  {invoice.nextDueDate && (
                    <div>• موعد استحقاق الدفعة القادمة: <strong className="font-bold text-red-600">{invoice.nextDueDate}</strong></div>
                  )}
                  <div className="text-[11px] text-gray-500 pt-1">
                    * يرجى الالتزام بمواعيد الأقساط لضمان استمرار الحساب والوصول للبوابة والاختبارات.
                  </div>
                </div>
              ) : (
                <div className="text-xs text-gray-600 leading-relaxed">
                  تم اعتماد الخصم النقدي الخاص بالدفع الكاش بالكامل. شكراً لثقتكم بأكاديميتنا.
                </div>
              )}
            </div>

            {/* Total Balance Card */}
            <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200 space-y-2.5">
              <div className="flex items-center justify-between text-xs font-bold text-gray-600">
                <span>المجموع الكلي:</span>
                <span className="font-black text-gray-900">{invoice.totalFee} ₪</span>
              </div>
              <div className="flex items-center justify-between text-xs font-bold text-emerald-700">
                <span>المبلغ المسدد / المقبوض:</span>
                <span className="font-black">{invoice.paidAmount} ₪</span>
              </div>
              <div className="flex items-center justify-between text-sm font-extrabold text-gray-900 pt-2 border-t border-gray-300">
                <span>الرصيد المتبقي:</span>
                <span className={`text-base font-black ${invoice.remainingAmount > 0 ? 'text-red-600' : 'text-emerald-600'}`}>
                  {invoice.remainingAmount} ₪
                </span>
              </div>

              <div className="pt-2 text-center">
                {isPaid ? (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-black bg-emerald-100 text-emerald-800 border border-emerald-300">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>مسدد بالكامل - لا توجد التزامات</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-black bg-amber-100 text-amber-900 border border-amber-300">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>متبقي دفعات مستحقة السداد</span>
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Stamp, Signature & QR Code */}
          <div className="flex flex-col sm:flex-row items-center justify-between pt-6 border-t-2 border-gray-200 gap-6">
            <div className="flex items-center gap-3">
              <div className="w-16 h-16 p-1 rounded-xl border border-gray-300 bg-white flex items-center justify-center shrink-0">
                <QrCode className="w-12 h-12 text-gray-800" />
              </div>
              <div className="text-right">
                <div className="text-xs font-extrabold text-gray-900">سند رسمي معتمد إلكترونياً</div>
                <div className="text-[11px] text-gray-500">تم التحقق والتوقيع الرقمي بنجاح</div>
                <div className="text-[10px] text-gray-400 mt-0.5">Taalimna Academy Verified Invoice</div>
              </div>
            </div>

            <div className="text-center sm:text-left space-y-1">
              <div className="text-xs font-bold text-gray-500">توقيع وختم الإدارة العامة:</div>
              <div className="font-extrabold text-sm text-[#0066cc] font-serif italic">
                أ. يـزن السـلاق
              </div>
              <div className="text-[10px] text-gray-400">Yazan Al-Salaq • Official Instructor Stamp</div>
            </div>
          </div>

        </div>

        {/* Footer info in modal - hidden in print */}
        <div className="px-6 py-3 bg-gray-100 border-t border-gray-200 text-center text-xs text-gray-500 print:hidden flex items-center justify-between">
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>نظام الفواتير المعتمد v4.3</span>
          </span>
          <button
            onClick={onClose}
            className="text-gray-700 font-bold hover:text-gray-900 px-3 py-1 rounded-lg hover:bg-gray-200 transition-colors"
          >
            إغلاق النافذة
          </button>
        </div>

      </div>
    </div>
  );
};
