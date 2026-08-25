import React, { useState } from 'react';
import {
  Wrench,
  ShieldCheck,
  AlertTriangle,
  Save,
  Trash2,
  Bell,
  PhoneCall,
  CheckCircle2,
  RefreshCw,
  Sliders,
  ExternalLink,
} from 'lucide-react';
import { SystemSettings } from '../types';
import { localDb } from '../db/localDatabase';

interface AdminSettingsManagerProps {
  onDataChanged: () => void;
}

export const AdminSettingsManager: React.FC<AdminSettingsManagerProps> = ({
  onDataChanged,
}) => {
  const [settings, setSettings] = useState<SystemSettings>(() => localDb.getSettings());
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Form states with placeholders
  const [maintenanceMode, setMaintenanceMode] = useState(settings.maintenanceMode);
  const [maintenanceTitle, setMaintenanceTitle] = useState(settings.maintenanceTitle || '');
  const [maintenanceMessage, setMaintenanceMessage] = useState(settings.maintenanceMessage || '');
  const [expectedTime, setExpectedTime] = useState(settings.maintenanceExpectedEndTime || '');
  const [emergencyPhone, setEmergencyPhone] = useState(settings.emergencyContactPhone || '');
  const [tickerText, setTickerText] = useState(settings.announcementTicker || '');
  const [showTicker, setShowTicker] = useState(settings.showTicker ?? true);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = localDb.updateSettings({
      maintenanceMode,
      maintenanceTitle: maintenanceTitle.trim() || 'المنصة في وضع الصيانة والتطوير الدوري',
      maintenanceMessage: maintenanceMessage.trim() || 'نقوم حالياً بترقية أنظمة المنصة وتحديث السيرفرات لتقديم أفضل تجربة تدريبية. سنعود للعمل قريباً جداً.',
      maintenanceExpectedEndTime: expectedTime.trim() || undefined,
      emergencyContactPhone: emergencyPhone.trim() || '+970598951793',
      announcementTicker: tickerText.trim(),
      showTicker,
    });
    setSettings(updated);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
    onDataChanged();
  };

  const handleToggleMaintenanceDirect = () => {
    const newStatus = localDb.toggleMaintenanceMode();
    setMaintenanceMode(newStatus);
    setSettings((prev) => ({ ...prev, maintenanceMode: newStatus }));
    onDataChanged();
  };

  return (
    <div className="space-y-6">
      {/* Maintenance Mode Quick Toggle Banner */}
      <div
        className={`p-6 rounded-3xl border transition-all ${
          maintenanceMode
            ? 'bg-amber-50 border-amber-300 ring-2 ring-amber-400/30'
            : 'bg-emerald-50 border-emerald-300'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div
              className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                maintenanceMode ? 'bg-amber-500 text-white' : 'bg-emerald-600 text-white'
              }`}
            >
              <Wrench className={`w-6 h-6 ${maintenanceMode ? 'animate-spin' : ''}`} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-extrabold text-[#1d1d1f]">
                  وضع الصيانة (Maintenance Mode)
                </h3>
                <span
                  className={`text-xs px-2.5 py-0.5 rounded-full font-bold ${
                    maintenanceMode
                      ? 'bg-amber-200 text-amber-900 border border-amber-300'
                      : 'bg-emerald-200 text-emerald-900 border border-emerald-300'
                  }`}
                >
                  {maintenanceMode ? 'مفعل حالياً (الموقع مغلق للزوار)' : 'معطل (الموقع متاح للجميع)'}
                </span>
              </div>
              <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                {maintenanceMode
                  ? 'الزوار يرون حالياً صفحة الصيانة وأزرار التواصل. يمكنك كمسؤول تصفح الموقع والتحكم به بحرية.'
                  : 'الموقع يعمل بشكل طبيعي والزوار يمكنهم تصفح الدورات والتسجيل والوصول لجميع الخدمات.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleToggleMaintenanceDirect}
            className={`px-6 py-3 rounded-2xl font-extrabold text-xs sm:text-sm transition-all shadow-xs active:scale-95 whitespace-nowrap ${
              maintenanceMode
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                : 'bg-amber-600 hover:bg-amber-700 text-white'
            }`}
          >
            {maintenanceMode ? '✅ إيقاف الصيانة وفتح الموقع للزوار' : '⚠️ تفعيل وضع الصيانة فوراً'}
          </button>
        </div>
      </div>

      {/* Settings Form */}
      <form onSubmit={handleSaveSettings} className="bg-white rounded-3xl border border-[#e5e5ea] p-6 shadow-xs space-y-6">
        <div className="flex items-center justify-between border-b border-[#f0f0f2] pb-4">
          <h3 className="text-base font-bold text-[#1d1d1f] flex items-center gap-2">
            <Sliders className="w-5 h-5 text-[#0066cc]" />
            تخصيص رسائل الصيانة والشريط الإخباري
          </h3>
          {savedSuccess && (
            <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 animate-in fade-in">
              <CheckCircle2 className="w-4 h-4" />
              تم حفظ الإعدادات بنجاح
            </span>
          )}
        </div>

        {/* Maintenance Customization */}
        <div className="space-y-4">
          <h4 className="text-xs font-extrabold text-gray-800 uppercase tracking-wider">
            1. نصوص صفحة الصيانة:
          </h4>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">
              عنوان شاشة الصيانة
            </label>
            <input
              type="text"
              value={maintenanceTitle}
              onChange={(e) => setMaintenanceTitle(e.target.value)}
              placeholder="مثال: المنصة في وضع الصيانة والتطوير الدوري..."
              className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl px-3.5 py-2 text-xs sm:text-sm text-[#1d1d1f] focus:border-[#0066cc] focus:bg-white focus:outline-none placeholder:text-gray-400 font-bold"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">
              رسالة وشرح الصيانة للزوار
            </label>
            <textarea
              rows={3}
              value={maintenanceMessage}
              onChange={(e) => setMaintenanceMessage(e.target.value)}
              placeholder="مثال: نقوم حالياً بترقية السيرفرات وإضافة أحدث شروحات السوفت وير. سنعود للعمل قريباً..."
              className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl p-3 text-xs sm:text-sm text-[#1d1d1f] focus:border-[#0066cc] focus:bg-white focus:outline-none placeholder:text-gray-400 font-bold leading-relaxed"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                الوقت المتوقع للعودة (اختياري)
              </label>
              <input
                type="text"
                value={expectedTime}
                onChange={(e) => setExpectedTime(e.target.value)}
                placeholder="مثال: خلال ساعتين / الساعة 8:00 مساءً"
                className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl px-3.5 py-2 text-xs text-[#1d1d1f] focus:border-[#0066cc] focus:bg-white focus:outline-none placeholder:text-gray-400 font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                رقم التواصل للطوارئ والواتساب
              </label>
              <input
                type="text"
                value={emergencyPhone}
                onChange={(e) => setEmergencyPhone(e.target.value)}
                placeholder="مثال: +970598951793"
                className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl px-3.5 py-2 text-xs text-[#1d1d1f] focus:border-[#0066cc] focus:bg-white focus:outline-none placeholder:text-gray-400 font-bold"
              />
            </div>
          </div>
        </div>

        {/* Announcement Ticker Customization */}
        <div className="space-y-4 pt-4 border-t border-[#f0f0f2]">
          <h4 className="text-xs font-extrabold text-gray-800 uppercase tracking-wider flex items-center gap-2">
            <Bell className="w-4 h-4 text-[#0066cc]" />
            2. الشريط الإخباري المتحرك أعلى الموقع:
          </h4>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="tickerCheck"
              checked={showTicker}
              onChange={(e) => setShowTicker(e.target.checked)}
              className="w-4 h-4 rounded text-[#0066cc] focus:ring-0"
            />
            <label htmlFor="tickerCheck" className="text-xs font-bold text-gray-700 cursor-pointer">
              إظهار الشريط الإخباري المتحرك في أعلى الموقع
            </label>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">
              نص الإعلان في الشريط
            </label>
            <input
              type="text"
              value={tickerText}
              onChange={(e) => setTickerText(e.target.value)}
              placeholder="مثال: 📢 باب التسجيل مفتوح الآن في دورات صيانة سوفت وير الموبايل مع المحاضر يزن السلاق 🚀"
              className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl px-3.5 py-2 text-xs sm:text-sm text-[#1d1d1f] focus:border-[#0066cc] focus:bg-white focus:outline-none placeholder:text-gray-400 font-bold"
            />
          </div>
        </div>

        {/* Save Button */}
        <div className="pt-4 border-t border-[#f0f0f2] flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#0066cc] hover:bg-[#0052a3] text-white rounded-xl text-xs sm:text-sm font-bold shadow-xs active:scale-95 transition-all"
          >
            <Save className="w-4 h-4" />
            <span>حفظ كافة الإعدادات</span>
          </button>
        </div>
      </form>

      {/* Danger Zone / Data Cleanup & Reset */}
      <div className="bg-rose-50/60 rounded-3xl border border-rose-200 p-6 space-y-4">
        <div className="flex items-center gap-2 text-rose-800">
          <Trash2 className="w-5 h-5" />
          <h3 className="text-base font-bold">إدارة مسح البيانات والتنظيف الدوري</h3>
        </div>
        <p className="text-xs text-rose-700 leading-relaxed">
          أدوات خاصة لتنظيف البيانات القديمة أو تصفير سجلات الاختبار قبل إطلاق المنصة للجمهور. احرص على أخذ نسخة احتياطية من تبويب (النسخ الاحتياطي) قبل الحذف.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-2">
          {/* Zero Out Slate for Launch */}
          <button
            type="button"
            onClick={() => {
              if (window.confirm('🚀 هل تريد تصفير جميع الأقسام والأرقام وسجلات الطلاب والشهادات والتذاكر للبدء من الصفر النظيف للإطلاق؟')) {
                localDb.zeroAllAcademyData();
                onDataChanged();
                alert('✅ تم تصفير كافة الأقسام والأرقام والبيانات ومزامنة السيرفر السحابي بنجاح!');
                window.location.reload();
              }
            }}
            className="p-3.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-2xl text-xs font-bold text-right transition-all flex flex-col justify-between gap-1 shadow-md col-span-1 sm:col-span-2 lg:col-span-1"
          >
            <span className="font-extrabold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-200" />
              تصفير الأرقام للإطلاق (0)
            </span>
            <span className="text-[11px] text-emerald-100 font-normal">تفريغ كل البيانات لبداية حقيقية</span>
          </button>

          {/* Clean Attendance */}
          <button
            type="button"
            onClick={() => {
              if (window.confirm('هل تريد بالتأكيد مسح كافة سجلات الحضور القديمة؟')) {
                localDb.clearAttendanceRecords();
                onDataChanged();
                alert('تم مسح سجلات الحضور بنجاح.');
              }
            }}
            className="p-3.5 bg-white hover:bg-rose-100/50 border border-rose-200 rounded-2xl text-xs font-bold text-rose-800 text-right transition-all flex flex-col justify-between gap-1 shadow-xs"
          >
            <span className="font-extrabold flex items-center gap-1">
              <Trash2 className="w-3.5 h-3.5 text-rose-600" />
              مسح سجلات الحضور
            </span>
            <span className="text-[11px] text-gray-500 font-normal">تفريغ تأكيدات حضور المحاضرات</span>
          </button>

          {/* Clean Submissions */}
          <button
            type="button"
            onClick={() => {
              if (window.confirm('هل تريد مسح نتائج وإجابات الطلاب في بنك الأسئلة والاختبارات؟')) {
                localDb.clearExamSubmissions();
                onDataChanged();
                alert('تم مسح نتائج الاختبارات بنجاح.');
              }
            }}
            className="p-3.5 bg-white hover:bg-rose-100/50 border border-rose-200 rounded-2xl text-xs font-bold text-rose-800 text-right transition-all flex flex-col justify-between gap-1 shadow-xs"
          >
            <span className="font-extrabold flex items-center gap-1">
              <Trash2 className="w-3.5 h-3.5 text-rose-600" />
              مسح نتائج الاختبارات
            </span>
            <span className="text-[11px] text-gray-500 font-normal">تصفير درجات وإجابات الاختبارات</span>
          </button>

          {/* Clean Resolved Tickets */}
          <button
            type="button"
            onClick={() => {
              if (window.confirm('هل تريد مسح تذاكر الدعم الفني المنتهية والمغلقة فقط؟')) {
                localDb.clearResolvedTickets();
                onDataChanged();
                alert('تم تنظيف التذاكر المغلقة.');
              }
            }}
            className="p-3.5 bg-white hover:bg-rose-100/50 border border-rose-200 rounded-2xl text-xs font-bold text-rose-800 text-right transition-all flex flex-col justify-between gap-1 shadow-xs"
          >
            <span className="font-extrabold flex items-center gap-1">
              <Trash2 className="w-3.5 h-3.5 text-rose-600" />
              تنظيف تذاكر الدعم
            </span>
            <span className="text-[11px] text-gray-500 font-normal">حذف التذاكر المغلقة والمحلولة</span>
          </button>

          {/* Factory Reset */}
          <button
            type="button"
            onClick={() => {
              if (window.confirm('⚠️ تحذير: هل أنت متأكد تماماً من تصفير وإعادة ضبط المنصة إلى الحالة الأولية الأصلية؟ سيتم استعادة البيانات الافتراضية.')) {
                if (window.confirm('تأكيد نهائي: اضغط موافق لتنفيذ ضبط المصنع.')) {
                  localDb.factoryResetAll();
                  onDataChanged();
                  window.location.reload();
                }
              }
            }}
            className="p-3.5 bg-rose-600 hover:bg-rose-700 text-white rounded-2xl text-xs font-bold text-right transition-all flex flex-col justify-between gap-1 shadow-xs"
          >
            <span className="font-extrabold flex items-center gap-1">
              <AlertTriangle className="w-3.5 h-3.5" />
              إعادة ضبط المصنع
            </span>
            <span className="text-[11px] text-rose-100 font-normal">استعادة الإعدادات الأولية للأكاديمية</span>
          </button>
        </div>
      </div>
    </div>
  );
};
