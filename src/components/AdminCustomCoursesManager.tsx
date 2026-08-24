import React, { useState } from 'react';
import {
  Package,
  Plus,
  Edit3,
  Trash2,
  CheckCircle2,
  XCircle,
  Eye,
  EyeOff,
  Clock,
  CreditCard,
  Layers,
  MessageCircle,
  Check,
  X,
  Phone,
  Sparkles,
  Award,
} from 'lucide-react';
import { localDb } from '../db/localDatabase';
import { CustomCoursePackage, CustomCourseOrder } from '../types';

export const AdminCustomCoursesManager: React.FC = () => {
  const [packages, setPackages] = useState<CustomCoursePackage[]>(localDb.getCustomPackages());
  const [orders, setOrders] = useState<CustomCourseOrder[]>(localDb.getCustomOrders());
  
  // Modal / Form States
  const [isEditingPkg, setIsEditingPkg] = useState(false);
  const [selectedPkgId, setSelectedPkgId] = useState<string | null>(null);
  const [pkgTitle, setPkgTitle] = useState('');
  const [pkgTagline, setPkgTagline] = useState('');
  const [pkgAudience, setPkgAudience] = useState('');
  const [pkgDuration, setPkgDuration] = useState<number>(6);
  const [pkgCashPrice, setPkgCashPrice] = useState<number>(1200);
  const [pkgInstallmentPrice, setPkgInstallmentPrice] = useState<number>(1500);
  const [pkgInstallmentMonths, setPkgInstallmentMonths] = useState<number>(3);
  const [pkgModulesInput, setPkgModulesInput] = useState('');
  const [pkgIsPublished, setPkgIsPublished] = useState(true);

  const refreshData = () => {
    setPackages(localDb.getCustomPackages());
    setOrders(localDb.getCustomOrders());
  };

  const handleOpenAdd = () => {
    setSelectedPkgId(null);
    setPkgTitle('');
    setPkgTagline('');
    setPkgAudience('أصحاب الورش وفنيو الصيانة');
    setPkgDuration(6);
    setPkgCashPrice(1200);
    setPkgInstallmentPrice(1500);
    setPkgInstallmentMonths(3);
    setPkgModulesInput('تخطي حماية البوتلودر\nإصلاح السيريال والـ NV Data\nتفليش الرومات عبر وضع EDL و Fastboot');
    setPkgIsPublished(true);
    setIsEditingPkg(true);
  };

  const handleOpenEdit = (pkg: CustomCoursePackage) => {
    setSelectedPkgId(pkg.id);
    setPkgTitle(pkg.title);
    setPkgTagline(pkg.tagline);
    setPkgAudience(pkg.targetAudience);
    setPkgDuration(pkg.durationHours);
    setPkgCashPrice(pkg.priceCash);
    setPkgInstallmentPrice(pkg.priceInstallment);
    setPkgInstallmentMonths(pkg.installmentMonths);
    setPkgModulesInput(pkg.includedModules.join('\n'));
    setPkgIsPublished(pkg.isPublished);
    setIsEditingPkg(true);
  };

  const handleSavePackage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pkgTitle.trim()) return;

    const modules = pkgModulesInput
      .split('\n')
      .map((m) => m.trim())
      .filter((m) => m.length > 0);

    const newPkg: CustomCoursePackage = {
      id: selectedPkgId || `pkg-${Date.now()}`,
      title: pkgTitle.trim(),
      tagline: pkgTagline.trim(),
      targetAudience: pkgAudience.trim() || 'فنيو ومحلات الصيانة',
      durationHours: Number(pkgDuration) || 6,
      priceCash: Number(pkgCashPrice) || 1200,
      priceInstallment: Number(pkgInstallmentPrice) || 1500,
      installmentMonths: Number(pkgInstallmentMonths) || 3,
      includedModules: modules.length > 0 ? modules : ['تدريب عملي تطبيقي مكثف'],
      instructor: 'يزن السلاق',
      isPublished: pkgIsPublished,
      enrollmentCount: selectedPkgId ? packages.find((p) => p.id === selectedPkgId)?.enrollmentCount || 0 : 0,
      createdAt: new Date().toISOString().split('T')[0],
    };

    localDb.saveCustomPackage(newPkg);
    refreshData();
    setIsEditingPkg(false);
  };

  const handleDeletePackage = (id: string, title: string) => {
    if (window.confirm(`هل أنت متأكد من حذف الباقة المخصصة "${title}" نهائياً؟`)) {
      localDb.deleteCustomPackage(id);
      refreshData();
    }
  };

  const handleTogglePublish = (pkg: CustomCoursePackage) => {
    localDb.saveCustomPackage({
      ...pkg,
      isPublished: !pkg.isPublished,
    });
    refreshData();
  };

  const handleUpdateOrderStatus = (orderId: string, status: 'new' | 'reviewed') => {
    localDb.updateCustomOrderStatus(orderId, status);
    refreshData();
  };

  const handleDeleteOrder = (orderId: string) => {
    if (window.confirm('هل أنت متأكد من حذف هذا الطلب؟')) {
      localDb.deleteCustomOrder(orderId);
      refreshData();
    }
  };

  const handleWhatsAppClient = (order: CustomCourseOrder) => {
    const text = `مرحباً بك ${order.fullName || order.clientName || 'عزيزي العميل'} 🌹
معك المحاضر يزن السلاق بخصوص طلبك لدورة تدريبية مخصصة في صيانة وسوفت وير الموبايل.
يسعدنا تقديم العرض المناسب لورشتكم.`;
    const cleanPhone = order.phone.replace(/\D/g, '');
    window.open(`https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 rounded-3xl bg-gradient-to-r from-[#003d80] via-[#0052a3] to-[#0066cc] text-white shadow-xl">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
            <Package className="w-6 h-6 text-[#38bdf8]" />
          </div>
          <div>
            <h2 className="text-xl font-black tracking-tight">إدارة وبناء الدورات التدريبية المخصصة</h2>
            <p className="text-xs text-blue-100 mt-0.5">
              إضافة باقات تدريب مخصصة للمحلات والورش والتحكم بأسعار الكاش والتقسيط ومحاور التدريب
            </p>
          </div>
        </div>

        <button
          onClick={handleOpenAdd}
          className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white text-[#0066cc] text-xs font-black hover:bg-blue-50 transition-all shadow-md active:scale-95 self-end sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>إضافة باقة مخصصة جديدة</span>
        </button>
      </div>

      {/* Section 1: Published Custom Packages */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-black text-base text-gray-900 flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#0066cc]" />
            <span>باقات الدورات المخصصة المتاحة ({packages.length})</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className={`p-5 rounded-3xl border transition-all flex flex-col justify-between ${
                pkg.isPublished
                  ? 'bg-white border-gray-200 shadow-sm hover:border-[#0066cc]/40'
                  : 'bg-gray-50 border-gray-200/80 opacity-75'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <span className={`text-[10px] font-black px-2.5 py-0.5 rounded-full border ${
                    pkg.isPublished
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-gray-100 text-gray-600 border-gray-200'
                  }`}>
                    {pkg.isPublished ? 'معروضة بالموقع' : 'مسودة مخفية'}
                  </span>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleTogglePublish(pkg)}
                      className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-gray-900 transition-colors"
                      title={pkg.isPublished ? 'إخفاء من الموقع' : 'إظهار للطلاب بالموقع'}
                    >
                      {pkg.isPublished ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      onClick={() => handleOpenEdit(pkg)}
                      className="p-1.5 rounded-lg hover:bg-blue-50 text-[#0066cc] transition-colors"
                      title="تعديل الباقة"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDeletePackage(pkg.id, pkg.title)}
                      className="p-1.5 rounded-lg hover:bg-red-50 text-red-600 transition-colors"
                      title="حذف الباقة"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div>
                  <h4 className="font-extrabold text-sm text-gray-900 leading-snug">{pkg.title}</h4>
                  <p className="text-xs text-gray-500 mt-1 leading-relaxed">{pkg.tagline}</p>
                </div>

                {/* Modules list */}
                <div className="bg-gray-50/80 p-3 rounded-2xl border border-gray-100 space-y-1.5">
                  <div className="text-[11px] font-extrabold text-gray-700">المحاور المشمولة:</div>
                  <ul className="space-y-1">
                    {pkg.includedModules.slice(0, 3).map((m, i) => (
                      <li key={i} className="text-[11px] text-gray-600 flex items-center gap-1.5">
                        <Check className="w-3 h-3 text-[#0066cc] shrink-0" />
                        <span className="truncate">{m}</span>
                      </li>
                    ))}
                    {pkg.includedModules.length > 3 && (
                      <li className="text-[10px] text-gray-400 font-bold">
                        +{pkg.includedModules.length - 3} محاور أخرى...
                      </li>
                    )}
                  </ul>
                </div>
              </div>

              {/* Price Details */}
              <div className="pt-4 border-t border-gray-100 mt-4 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-gray-600">سعر الكاش:</span>
                  <span className="font-black text-emerald-700 text-sm">{pkg.priceCash} ₪</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-gray-600">سعر التقسيط:</span>
                  <span className="font-black text-[#0066cc] text-sm">
                    {pkg.priceInstallment} ₪ ({pkg.installmentMonths} أشهر)
                  </span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-gray-400 pt-1">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{pkg.durationHours} ساعات تدريبية</span>
                  </span>
                  <span>{pkg.targetAudience}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section 2: Custom Course Orders / Inquiries from Users */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-black text-base text-gray-900 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>طلبات واستفسارات الدورات المخصصة من العملاء ({orders.length})</span>
          </h3>
        </div>

        {orders.length === 0 ? (
          <div className="p-8 text-center bg-gray-50 rounded-3xl border border-gray-200 text-gray-500 text-xs">
            لا توجد طلبات دورات مخصصة جديدة حالياً.
          </div>
        ) : (
          <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
            <table className="w-full text-right border-collapse text-xs">
              <thead>
                <tr className="bg-gray-50 text-gray-700 font-extrabold border-b border-gray-200">
                  <th className="p-3.5">العميل / المحل</th>
                  <th className="p-3.5">الهاتف والمدينة</th>
                  <th className="p-3.5">المحاور المطلوبة</th>
                  <th className="p-3.5 text-center">العدد</th>
                  <th className="p-3.5 text-center">الحالة</th>
                  <th className="p-3.5 text-center">الإجراءات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {orders.map((ord) => (
                  <tr key={ord.id} className="hover:bg-gray-50/80 transition-colors">
                    <td className="p-3.5 font-bold text-gray-900">
                      <div>{ord.fullName || ord.clientName || 'عميل مخصص'}</div>
                      {ord.shopOrWorkshopName && (
                        <div className="text-[11px] text-gray-500">{ord.shopOrWorkshopName}</div>
                      )}
                    </td>
                    <td className="p-3.5">
                      <div className="font-bold text-gray-800" dir="ltr">{ord.phone}</div>
                      <div className="text-[11px] text-gray-500">{ord.city || ord.country || 'فلسطين'}</div>
                    </td>
                    <td className="p-3.5 max-w-xs">
                      <div className="text-gray-700 line-clamp-2">
                        {ord.selectedTopics?.join(', ') || ord.customTopics?.join(', ') || ord.notes || 'طلب محاور مخصصة'}
                      </div>
                    </td>
                    <td className="p-3.5 text-center font-bold text-gray-800">
                      {ord.traineesCount || ord.studentCount || 1} متدرب
                    </td>
                    <td className="p-3.5 text-center">
                      <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                        ord.status === 'reviewed'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-amber-50 text-amber-700 border border-amber-200'
                      }`}>
                        {ord.status === 'reviewed' ? 'تمت المراجعة والتواصل' : 'طلب جديد'}
                      </span>
                    </td>
                    <td className="p-3.5 text-center">
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          onClick={() => handleWhatsAppClient(ord)}
                          className="p-1.5 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-colors"
                          title="تواصل واتساب مباشر مع العميل"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleUpdateOrderStatus(ord.id, ord.status === 'reviewed' ? 'new' : 'reviewed')}
                          className="p-1.5 rounded-lg bg-blue-50 text-[#0066cc] hover:bg-blue-100 transition-colors"
                          title="تغيير حالة الطلب"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteOrder(ord.id)}
                          className="p-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
                          title="حذف الطلب"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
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

      {/* Edit / Add Modal */}
      {isEditingPkg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-gray-200 p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h3 className="font-extrabold text-base text-gray-900">
                {selectedPkgId ? 'تعديل الباقة المخصصة' : 'إضافة باقة دورة مخصصة جديدة'}
              </h3>
              <button onClick={() => setIsEditingPkg(false)} className="p-1 rounded-full hover:bg-gray-100 text-gray-500">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSavePackage} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">اسم الباقة التدريبية *</label>
                <input
                  type="text"
                  required
                  value={pkgTitle}
                  onChange={(e) => setPkgTitle(e.target.value)}
                  placeholder="مثال: باقة احتراف تخطي حمايات شاومي HyperOS"
                  className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs font-bold text-[#1d1d1f] focus:outline-none focus:border-[#0066cc]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">الوصف المختصر والشعار</label>
                <input
                  type="text"
                  value={pkgTagline}
                  onChange={(e) => setPkgTagline(e.target.value)}
                  placeholder="مثال: كورس مخصص لفك البوتلودر وحلول NV Data"
                  className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs font-bold text-[#1d1d1f] focus:outline-none focus:border-[#0066cc]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">الجمهور المستهدف</label>
                  <input
                    type="text"
                    value={pkgAudience}
                    onChange={(e) => setPkgAudience(e.target.value)}
                    placeholder="مثال: أصحاب الورش والمحلات"
                    className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs font-bold text-[#1d1d1f] focus:outline-none focus:border-[#0066cc]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">عدد الساعات التدريبية</label>
                  <input
                    type="number"
                    value={pkgDuration}
                    onChange={(e) => setPkgDuration(Number(e.target.value))}
                    className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs font-bold text-[#1d1d1f] focus:outline-none focus:border-[#0066cc]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 bg-blue-50/60 p-3 rounded-2xl border border-blue-100">
                <div>
                  <label className="block text-[11px] font-bold text-gray-700 mb-1">سعر الكاش (₪)</label>
                  <input
                    type="number"
                    value={pkgCashPrice}
                    onChange={(e) => setPkgCashPrice(Number(e.target.value))}
                    className="w-full bg-white border border-[#d2d2d7] rounded-xl px-2.5 py-1.5 text-xs font-bold text-[#1d1d1f]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-gray-700 mb-1">سعر التقسيط (₪)</label>
                  <input
                    type="number"
                    value={pkgInstallmentPrice}
                    onChange={(e) => setPkgInstallmentPrice(Number(e.target.value))}
                    className="w-full bg-white border border-[#d2d2d7] rounded-xl px-2.5 py-1.5 text-xs font-bold text-[#1d1d1f]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-gray-700 mb-1">أشهر التقسيط</label>
                  <select
                    value={pkgInstallmentMonths}
                    onChange={(e) => setPkgInstallmentMonths(Number(e.target.value))}
                    className="w-full bg-white border border-[#d2d2d7] rounded-xl px-2 py-1.5 text-xs font-bold text-[#1d1d1f]"
                  >
                    <option value={2}>شهرين</option>
                    <option value={3}>3 أشهر</option>
                    <option value={4}>4 أشهر</option>
                    <option value={5}>5 أشهر</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">المحاور المشمولة (كل سطر محور منفصل)</label>
                <textarea
                  rows={4}
                  value={pkgModulesInput}
                  onChange={(e) => setPkgModulesInput(e.target.value)}
                  placeholder="أدخل المحاور..."
                  className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl p-3 text-xs font-bold text-[#1d1d1f] focus:outline-none focus:border-[#0066cc]"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <label className="inline-flex items-center gap-2 cursor-pointer text-xs font-bold text-gray-800">
                  <input
                    type="checkbox"
                    checked={pkgIsPublished}
                    onChange={(e) => setPkgIsPublished(e.target.checked)}
                    className="rounded text-[#0066cc]"
                  />
                  <span>نشر الباقة وإتاحتها للزوار في الموقع</span>
                </label>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsEditingPkg(false)}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-gray-600 hover:bg-gray-100"
                  >
                    إلغاء
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-[#0066cc] text-white text-xs font-bold hover:bg-[#0052a3] shadow-md"
                  >
                    حفظ الباقة
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
