import React, { useState, useEffect } from 'react';
import {
  Smartphone,
  PlusCircle,
  Edit3,
  Trash2,
  Download,
  ExternalLink,
  CheckCircle2,
  XCircle,
  Copy,
  Check,
  Cpu,
  Activity,
  Layers,
  Sparkles,
  Zap,
  Save,
  RotateCcw,
  Eye,
  EyeOff,
  Link as LinkIcon
} from 'lucide-react';
import { CustomAppItem } from '../types';
import { localDb } from '../db/localDatabase';

interface AdminMyAppsManagerProps {
  onDataChanged?: () => void;
}

export const AdminMyAppsManager: React.FC<AdminMyAppsManagerProps> = ({ onDataChanged }) => {
  const [apps, setApps] = useState<CustomAppItem[]>(() => localDb.getCustomApps());
  const [editingApp, setEditingApp] = useState<CustomAppItem | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Form states
  const [formName, setFormName] = useState('');
  const [formArabicTitle, setFormArabicTitle] = useState('');
  const [formTagline, setFormTagline] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formDownloadUrl, setFormDownloadUrl] = useState('');
  const [formVersion, setFormVersion] = useState('1.0 APK');
  const [formFileSize, setFormFileSize] = useState('8.5 MB');
  const [formPlatform, setFormPlatform] = useState<'android' | 'windows' | 'all'>('android');
  const [formPackageName, setFormPackageName] = useState('com.yaz.infosystem.an');
  const [formTargetVersion, setFormTargetVersion] = useState('Android 5.0 - Android 15');
  const [formDeveloper, setFormDeveloper] = useState('المحاضر يزن السلاق');
  const [formBadge, setFormBadge] = useState('تطبيق رسمي معتمد ⚡');
  const [formFeaturesText, setFormFeaturesText] = useState('');
  const [formIsActive, setFormIsActive] = useState(true);
  const [formIsFeatured, setFormIsFeatured] = useState(true);

  const refreshList = () => {
    const fresh = localDb.getCustomApps();
    setApps(fresh);
    if (onDataChanged) onDataChanged();
  };

  const handleOpenAdd = () => {
    setEditingApp(null);
    setFormName('');
    setFormArabicTitle('');
    setFormTagline('تطبيق فحص وتفصيل كل جزء في اجهزة الاندرويد');
    setFormDescription('أداة متخصصة لفحص واكتشاف أدق تفاصيل ومواصفات أجهزة الأندرويد.');
    setFormDownloadUrl('https://www.mediafire.com/file/rbudlt4n916eyhs/yaz_info_system_AN_1.0.apk/file');
    setFormVersion('1.0 APK');
    setFormFileSize('8.5 MB');
    setFormPlatform('android');
    setFormPackageName('com.yaz.infosystem.an');
    setFormTargetVersion('Android 5.0 - Android 15');
    setFormDeveloper('المحاضر يزن السلاق');
    setFormBadge('تطبيق رسمي معتمد ⚡');
    setFormFeaturesText(
      'فحص مواصفات المعالج (CPU & SoC) والأنوية\nتفصيل معالج الرسوميات (GPU) ومكتبات OpenGL\nفحص صحة البطارية والحرارة والفولت\nقراءة أقسام النظام ونواة اللينكس\nالتحقق من حالة الروت وقفل البوتلودر\nاختبار الحساسات والشاشة والـ DPI'
    );
    setFormIsActive(true);
    setFormIsFeatured(true);
    setShowAddModal(true);
  };

  const handleOpenEdit = (app: CustomAppItem) => {
    setEditingApp(app);
    setFormName(app.name);
    setFormArabicTitle(app.arabicTitle || '');
    setFormTagline(app.tagline);
    setFormDescription(app.description);
    setFormDownloadUrl(app.downloadUrl);
    setFormVersion(app.version);
    setFormFileSize(app.fileSize || '8.5 MB');
    setFormPlatform((app.platform as any) || 'android');
    setFormPackageName(app.packageName || '');
    setFormTargetVersion(app.targetAndroidVersion || 'Android 5.0 - Android 15');
    setFormDeveloper(app.developer || 'المحاضر يزن السلاق');
    setFormBadge(app.badge || '');
    setFormFeaturesText(app.features ? app.features.join('\n') : '');
    setFormIsActive(app.isActive !== false);
    setFormIsFeatured(app.isFeatured !== false);
    setShowAddModal(true);
  };

  const handleSaveForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formDownloadUrl.trim()) {
      alert('يرجى كتابة اسم التطبيق ورابط التحميل.');
      return;
    }

    const featuresList = formFeaturesText
      .split('\n')
      .map((f) => f.trim())
      .filter((f) => f.length > 0);

    const appData = {
      name: formName.trim(),
      arabicTitle: formArabicTitle.trim() || undefined,
      tagline: formTagline.trim() || 'تطبيق فحص وتفصيل كل جزء في اجهزة الاندرويد',
      description: formDescription.trim(),
      downloadUrl: formDownloadUrl.trim(),
      version: formVersion.trim() || '1.0 APK',
      fileSize: formFileSize.trim() || '8.5 MB',
      platform: formPlatform,
      packageName: formPackageName.trim() || undefined,
      targetAndroidVersion: formTargetVersion.trim() || undefined,
      developer: formDeveloper.trim() || 'المحاضر يزن السلاق',
      badge: formBadge.trim() || undefined,
      features: featuresList.length > 0 ? featuresList : ['فحص عتاد ونظام الأندرويد الشامل'],
      isActive: formIsActive,
      isFeatured: formIsFeatured,
    };

    if (editingApp) {
      localDb.updateCustomApp(editingApp.id, appData);
    } else {
      localDb.addCustomApp(appData);
    }

    setShowAddModal(false);
    setEditingApp(null);
    refreshList();
  };

  const handleDeleteApp = (id: string, name: string) => {
    if (window.confirm(`هل أنت متأكد من حذف التطبيق "${name}" نهائياً من قسم تطبيقاتي؟`)) {
      localDb.deleteCustomApp(id);
      refreshList();
    }
  };

  const handleToggleActive = (app: CustomAppItem) => {
    localDb.updateCustomApp(app.id, { isActive: !app.isActive });
    refreshList();
  };

  const handleResetDefaults = () => {
    if (window.confirm('هل تريد إعادة تعيين قسم تطبيقاتي إلى التطبيق الافتراضي (yaz info system AN)؟')) {
      localDb.resetCustomAppsToDefaults();
      refreshList();
      alert('تمت استعادة الإعدادات والتطبيقات الافتراضية بنجاح.');
    }
  };

  const handleCopyLink = (url: string, id: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6" dir="rtl">
      
      {/* Top Banner & Action Header */}
      <div className="bg-white p-5 rounded-2xl border border-[#e5e5ea] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#0066cc]/10 text-[#0066cc] text-xs font-bold mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>إدارة قسم تطبيقاتي الحصرية | My Custom Apps</span>
          </div>
          <h2 className="text-base sm:text-lg font-bold text-[#1d1d1f] flex items-center gap-2">
            <Cpu className="w-5 h-5 text-[#0066cc]" />
            إدارة تطبيقات وأدوات المحاضر يزن السلاق (yaz info system AN)
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">
            تعديل وتحديث روابط التحميل المباشرة (MediaFire / Cloud)، المميزات، وفحوصات الهواتف المعروضة في المنصة.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={handleResetDefaults}
            className="px-3.5 py-2 rounded-xl border border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-700 text-xs font-bold flex items-center gap-1.5 transition-all"
            title="استعادة التطبيق الافتراضي"
          >
            <RotateCcw className="w-3.5 h-3.5 text-gray-500" />
            <span>استعادة الافتراضي</span>
          </button>

          <button
            onClick={handleOpenAdd}
            className="px-4 py-2 bg-[#0066cc] hover:bg-[#0052a3] text-white rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 shadow-xs transition-all active:scale-95"
          >
            <PlusCircle className="w-4 h-4" />
            <span>إضافة تطبيق جديد</span>
          </button>
        </div>
      </div>

      {/* Apps List Grid */}
      <div className="grid grid-cols-1 gap-4">
        {apps.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-[#e5e5ea]">
            <Cpu className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-sm font-bold text-gray-700">لا توجد تطبيقات مسجلة حالياً في هذا القسم</p>
            <button
              onClick={handleOpenAdd}
              className="mt-3 px-4 py-2 bg-[#0066cc] text-white rounded-xl text-xs font-bold inline-flex items-center gap-1.5"
            >
              <PlusCircle className="w-4 h-4" />
              <span>إضافة تطبيق الآن</span>
            </button>
          </div>
        ) : (
          apps.map((app) => (
            <div
              key={app.id}
              className={`bg-white rounded-2xl border p-5 shadow-xs flex flex-col md:flex-row items-start justify-between gap-5 transition-all ${
                app.isActive !== false ? 'border-[#e5e5ea]' : 'border-gray-200 bg-gray-50/70 opacity-70'
              }`}
            >
              {/* App Icon & Core Info */}
              <div className="flex items-start gap-4 flex-1">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#0066cc] to-[#38bdf8] flex items-center justify-center text-white shadow-md shrink-0">
                  <Cpu className="w-7 h-7" />
                </div>

                <div className="space-y-2 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-extrabold text-[#1d1d1f] flex items-center gap-1.5">
                      <span>{app.name}</span>
                      {app.arabicTitle && (
                        <span className="text-xs text-gray-500 font-normal">({app.arabicTitle})</span>
                      )}
                    </h3>

                    {app.badge && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-800 border border-blue-200">
                        {app.badge}
                      </span>
                    )}

                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        app.isActive !== false
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                          : 'bg-gray-100 text-gray-600 border border-gray-300'
                      }`}
                    >
                      {app.isActive !== false ? '🟢 معروض في المنصة' : '⚪ مخفي مؤقتاً'}
                    </span>
                  </div>

                  <p className="text-xs font-bold text-[#0066cc] bg-blue-50/70 px-2.5 py-1 rounded-lg inline-block">
                    {app.tagline}
                  </p>

                  <p className="text-xs text-gray-600 leading-relaxed max-w-2xl">
                    {app.description}
                  </p>

                  {/* Features badges preview */}
                  {app.features && app.features.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {app.features.slice(0, 4).map((f, i) => (
                        <span key={i} className="text-[10px] bg-gray-100 text-gray-700 px-2 py-0.5 rounded-md font-semibold border border-gray-200">
                          ✓ {f}
                        </span>
                      ))}
                      {app.features.length > 4 && (
                        <span className="text-[10px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded-md font-semibold">
                          +{app.features.length - 4} فحوصات إضافية
                        </span>
                      )}
                    </div>
                  )}

                  {/* Metadata and link */}
                  <div className="flex flex-wrap items-center gap-3 pt-2 text-[11px] text-gray-500 font-mono">
                    <span className="bg-gray-100 px-2 py-0.5 rounded">الإصدار: {app.version}</span>
                    <span className="bg-gray-100 px-2 py-0.5 rounded">الحجم: {app.fileSize || '8.5 MB'}</span>
                    <span className="bg-gray-100 px-2 py-0.5 rounded">التحميلات: {app.downloadsCount || 0}</span>
                    <span className="bg-gray-100 px-2 py-0.5 rounded">الأنظمة: {app.targetAndroidVersion || 'Android 5.0+'}</span>
                  </div>

                  {/* Download URL display */}
                  <div className="flex items-center gap-2 pt-1">
                    <span className="text-xs text-gray-500 font-bold shrink-0">رابط التحميل:</span>
                    <a
                      href={app.downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-blue-600 hover:text-blue-800 font-mono underline truncate max-w-md"
                      title="فتح الرابط في تبويبة جديدة"
                    >
                      {app.downloadUrl}
                    </a>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex md:flex-col items-center gap-2 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 md:border-r border-[#e5e5ea] md:pr-4 w-full md:w-auto justify-end">
                <a
                  href={app.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors"
                  title="تجربة التحميل المباشر"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>تحميل وتجربة</span>
                </a>

                <button
                  onClick={() => handleCopyLink(app.downloadUrl, app.id)}
                  className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors"
                  title="نسخ الرابط"
                >
                  {copiedId === app.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-600">تم النسخ</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>نسخ الرابط</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => handleToggleActive(app)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors ${
                    app.isActive !== false
                      ? 'bg-amber-50 hover:bg-amber-100 text-amber-700 border border-amber-200'
                      : 'bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200'
                  }`}
                  title={app.isActive !== false ? 'إخفاء التطبيق من المنصة' : 'إظهار التطبيق في المنصة'}
                >
                  {app.isActive !== false ? (
                    <>
                      <EyeOff className="w-3.5 h-3.5" />
                      <span>إخفاء</span>
                    </>
                  ) : (
                    <>
                      <Eye className="w-3.5 h-3.5" />
                      <span>إظهار</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => handleOpenEdit(app)}
                  className="px-3 py-1.5 bg-[#0066cc]/10 hover:bg-[#0066cc]/20 text-[#0066cc] rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors"
                  title="تعديل بيانات التطبيق"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>تعديل</span>
                </button>

                <button
                  onClick={() => handleDeleteApp(app.id, app.name)}
                  className="px-3 py-1.5 hover:bg-rose-50 text-rose-600 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors"
                  title="حذف التطبيق"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>حذف</span>
                </button>
              </div>

            </div>
          ))
        )}
      </div>

      {/* MODAL: ADD / EDIT CUSTOM APP */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-2xl rounded-3xl p-6 shadow-2xl border border-[#e5e5ea] animate-in fade-in max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-center justify-between pb-3 border-b border-[#e5e5ea] mb-4">
              <h3 className="text-base font-bold text-[#1d1d1f] flex items-center gap-2">
                <Cpu className="w-5 h-5 text-[#0066cc]" />
                {editingApp ? 'تعديل بيانات التطبيق البرمجي' : 'إضافة تطبيق برمجي جديد'}
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 flex items-center justify-center text-xs"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveForm} className="space-y-4">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">اسم التطبيق (App Name) *</label>
                  <input
                    type="text"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="مثال: yaz info system AN"
                    className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs font-bold text-[#1d1d1f] focus:bg-white focus:border-[#0066cc] focus:outline-none font-mono"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">العنوان العربي التعريفي</label>
                  <input
                    type="text"
                    value={formArabicTitle}
                    onChange={(e) => setFormArabicTitle(e.target.value)}
                    placeholder="مثال: أداة فحص وتفصيل أجهزة الأندرويد"
                    className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs font-bold text-[#1d1d1f] focus:bg-white focus:border-[#0066cc] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">الشعار والوصف المختصر (Tagline) *</label>
                <input
                  type="text"
                  value={formTagline}
                  onChange={(e) => setFormTagline(e.target.value)}
                  placeholder="مثال: تطبيق فحص وتفصيل كل جزء في اجهزة الاندرويد"
                  className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs font-bold text-[#1d1d1f] focus:bg-white focus:border-[#0066cc] focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">رابط التحميل المباشر (Download URL) *</label>
                <div className="relative">
                  <LinkIcon className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="url"
                    value={formDownloadUrl}
                    onChange={(e) => setFormDownloadUrl(e.target.value)}
                    placeholder="https://www.mediafire.com/file/..."
                    className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl pr-9 pl-3 py-2 text-xs font-bold font-mono text-[#0066cc] focus:bg-white focus:border-[#0066cc] focus:outline-none"
                    required
                  />
                </div>
                <p className="text-[10px] text-gray-400 mt-0.5">يفتح الرابط تلقائياً في تبويبة متصفح جديدة عند ضغط المستخدم على زر التحميل.</p>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">الوصف التفصيلي للتطبيق</label>
                <textarea
                  rows={2}
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  placeholder="أداة متقدمة واحترافية متخصصة لفحص واكتشاف أدق تفاصيل ومكونات أجهزة الأندرويد..."
                  className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl p-3 text-xs font-bold text-[#1d1d1f] focus:bg-white focus:border-[#0066cc] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">رقم الإصدار</label>
                  <input
                    type="text"
                    value={formVersion}
                    onChange={(e) => setFormVersion(e.target.value)}
                    placeholder="1.0 APK"
                    className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs font-bold font-mono text-[#1d1d1f]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">حجم الملف</label>
                  <input
                    type="text"
                    value={formFileSize}
                    onChange={(e) => setFormFileSize(e.target.value)}
                    placeholder="8.5 MB"
                    className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs font-bold font-mono text-[#1d1d1f]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">اسم الحزمة (Package)</label>
                  <input
                    type="text"
                    value={formPackageName}
                    onChange={(e) => setFormPackageName(e.target.value)}
                    placeholder="com.yaz.infosystem.an"
                    className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs font-bold font-mono text-[#1d1d1f]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">إصدارات الأندرويد المدعومة</label>
                  <input
                    type="text"
                    value={formTargetVersion}
                    onChange={(e) => setFormTargetVersion(e.target.value)}
                    placeholder="Android 5.0 - Android 15"
                    className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs font-bold text-[#1d1d1f]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">شارة التطبيق (Badge)</label>
                  <input
                    type="text"
                    value={formBadge}
                    onChange={(e) => setFormBadge(e.target.value)}
                    placeholder="تطبيق رسمي معتمد ⚡"
                    className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs font-bold text-[#1d1d1f]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  مميزات وفحوصات التطبيق (ميزة واحدة في كل سطر)
                </label>
                <textarea
                  rows={4}
                  value={formFeaturesText}
                  onChange={(e) => setFormFeaturesText(e.target.value)}
                  placeholder={'فحص مواصفات المعالج (CPU & SoC) والأنوية\nتفصيل معالج الرسوميات (GPU)\nفحص صحة البطارية والحرارة والفولت'}
                  className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl p-3 text-xs font-bold text-[#1d1d1f] focus:bg-white focus:border-[#0066cc] focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-6 pt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formIsActive}
                    onChange={(e) => setFormIsActive(e.target.checked)}
                    className="w-4 h-4 rounded text-[#0066cc]"
                  />
                  <span className="text-xs font-bold text-gray-800">إظهار التطبيق في المنصة (مفعل)</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formIsFeatured}
                    onChange={(e) => setFormIsFeatured(e.target.checked)}
                    className="w-4 h-4 rounded text-[#0066cc]"
                  />
                  <span className="text-xs font-bold text-gray-800">تمييز التطبيق كـ مميز (Featured)</span>
                </label>
              </div>

              <div className="flex items-center justify-end gap-2 pt-4 border-t border-[#e5e5ea]">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-xl text-xs font-bold"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#0066cc] hover:bg-[#0052a3] text-white rounded-xl text-xs font-bold flex items-center gap-1.5"
                >
                  <Save className="w-4 h-4" />
                  <span>{editingApp ? 'حفظ التعديلات' : 'إضافة التطبيق'}</span>
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
};
