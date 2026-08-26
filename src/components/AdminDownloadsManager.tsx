import React, { useState, useEffect } from 'react';
import {
  Download,
  Plus,
  Edit3,
  Trash2,
  ExternalLink,
  Search,
  CheckCircle2,
  Sparkles,
  Smartphone,
  Cpu,
  Apple,
  Zap,
  FolderArchive,
  Terminal,
  Server,
  RefreshCw,
  HardDrive,
  Eye,
  Star,
  Copy,
  Check,
  Save,
  X,
  Layers,
} from 'lucide-react';
import { DownloadItem, DownloadCategory } from '../types';
import { localDb } from '../db/localDatabase';

interface AdminDownloadsManagerProps {
  onDataChanged?: () => void;
}

export const AdminDownloadsManager: React.FC<AdminDownloadsManagerProps> = ({ onDataChanged }) => {
  const [downloads, setDownloads] = useState<DownloadItem[]>(() => localDb.getDownloads());
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('all');
  const [isEditing, setIsEditing] = useState(false);
  const [selectedDownloadId, setSelectedDownloadId] = useState<string | null>(null);

  // Form states
  const [itemName, setItemName] = useState('');
  const [itemCategory, setItemCategory] = useState<string>('drivers');
  const [itemCategoryLabel, setItemCategoryLabel] = useState('تعريفات رسمية');
  const [itemVersion, setItemVersion] = useState('v1.0 (2026)');
  const [itemFileSize, setItemFileSize] = useState('25.0 MB');
  const [itemReleaseDate, setItemReleaseDate] = useState('2026');
  const [itemDescription, setItemDescription] = useState('');
  const [itemDirectUrl, setItemDirectUrl] = useState('');
  const [itemOfficialSource, setItemOfficialSource] = useState('الموقع الرسمي المعتمد');
  const [itemSha256, setItemSha256] = useState('');
  const [itemIconType, setItemIconType] = useState<DownloadItem['iconType']>('smartphone');
  const [itemPopular, setItemPopular] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const refreshList = () => {
    setDownloads(localDb.getDownloads());
    if (onDataChanged) onDataChanged();
  };

  const categories = [
    { id: 'all', label: 'الكل' },
    { id: 'drivers', label: 'التعريفات (Drivers)' },
    { id: 'samsung', label: 'سامسونج' },
    { id: 'xiaomi', label: 'شاومي & HyperOS' },
    { id: 'apple', label: 'آبل iOS' },
    { id: 'qualcomm', label: 'كوالكوم' },
    { id: 'mtk', label: 'ميديا تيك' },
    { id: 'servers', label: 'سيرفرات الفك & Tokens' },
    { id: 'tools', label: 'أدوات السوفت وير' },
    { id: 'guides', label: 'مخططات وكتيبات' },
  ];

  const handleOpenAdd = () => {
    setSelectedDownloadId(null);
    setItemName('');
    setItemCategory('drivers');
    setItemCategoryLabel('تعريفات رسمية');
    setItemVersion('v1.0 (Latest 2026)');
    setItemFileSize('35 MB');
    setItemReleaseDate('2026');
    setItemDescription('');
    setItemDirectUrl('');
    setItemOfficialSource('المصدر الرسمي المعتمد');
    setItemSha256('');
    setItemIconType('smartphone');
    setItemPopular(false);
    setIsEditing(true);
  };

  const handleOpenEdit = (item: DownloadItem) => {
    setSelectedDownloadId(item.id);
    setItemName(item.name);
    setItemCategory(item.category);
    setItemCategoryLabel(item.categoryLabel);
    setItemVersion(item.version);
    setItemFileSize(item.fileSize);
    setItemReleaseDate(item.releaseDate);
    setItemDescription(item.description);
    setItemDirectUrl(item.directUrl);
    setItemOfficialSource(item.officialSource);
    setItemSha256(item.sha256 || '');
    setItemIconType(item.iconType || 'smartphone');
    setItemPopular(item.popular || false);
    setIsEditing(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!itemName.trim() || !itemDirectUrl.trim()) {
      alert('يرجى كتابة اسم الأداة ورابط التحميل المباشر.');
      return;
    }

    const catLabel =
      categories.find((c) => c.id === itemCategory)?.label.replace(/\s*\(.*?\)/, '') || itemCategoryLabel;

    const downloadObj: DownloadItem = {
      id: selectedDownloadId || `download-${Date.now()}`,
      name: itemName.trim(),
      category: itemCategory,
      categoryLabel: catLabel,
      version: itemVersion.trim() || '2026',
      fileSize: itemFileSize.trim() || 'غير محدد',
      releaseDate: itemReleaseDate.trim() || '2026',
      description: itemDescription.trim() || 'أداة معتمدة لصيانة وبرمجة سوفت وير الهواتف.',
      directUrl: itemDirectUrl.trim(),
      officialSource: itemOfficialSource.trim() || 'رابط مباشر معتمد',
      sha256: itemSha256.trim() || undefined,
      iconType: itemIconType,
      popular: itemPopular,
      downloadsCount: selectedDownloadId
        ? downloads.find((d) => d.id === selectedDownloadId)?.downloadsCount || 0
        : 0,
    };

    localDb.saveDownload(downloadObj);
    setIsEditing(false);
    refreshList();
  };

  const handleDelete = (id: string, name: string) => {
    if (window.confirm(`هل أنت متأكد من حذف (${name}) من مركز التحميلات؟`)) {
      localDb.deleteDownload(id);
      refreshList();
    }
  };

  const handleCopyLink = (url: string, id: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2500);
    }
  };

  const filteredDownloads = downloads.filter((item) => {
    const matchesSearch =
      searchQuery === '' ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.version.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategoryFilter === 'all' || item.category === selectedCategoryFilter;

    return matchesSearch && matchesCategory;
  });

  const getCategoryIcon = (iconType: string) => {
    switch (iconType) {
      case 'apple':
        return <Apple className="w-5 h-5 text-gray-800" />;
      case 'cpu':
        return <Cpu className="w-5 h-5 text-purple-600" />;
      case 'zap':
        return <Zap className="w-5 h-5 text-amber-500" />;
      case 'archive':
        return <FolderArchive className="w-5 h-5 text-emerald-600" />;
      case 'terminal':
        return <Terminal className="w-5 h-5 text-blue-600" />;
      case 'server':
        return <Server className="w-5 h-5 text-indigo-600" />;
      default:
        return <Smartphone className="w-5 h-5 text-blue-600" />;
    }
  };

  return (
    <div className="space-y-6 select-none font-['IBM_Plex_Sans_Arabic']" dir="rtl">
      {/* Top Banner & Action Header */}
      <div className="bg-white p-5 rounded-2xl border border-[#e5e5ea] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-500 flex items-center justify-center text-white shadow-xs">
              <Download className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-black text-[#1d1d1f] flex items-center gap-2">
                إدارة مركز تحميل الأدوات والتعريفات والسيرفرات
                <span className="text-[11px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full border border-emerald-200">
                  {downloads.length} أداة وملف
                </span>
              </h2>
              <p className="text-xs text-gray-500 font-bold">
                إضافة وتعديل وحذف روابط الأدوات الرسمية (Odin, Mi Flash, 3uTools, SP Flash, Drivers) لطلاب الأكاديمية
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={handleOpenAdd}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs sm:text-sm font-black shadow-xs transition-all active:scale-95 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>إضافة أداة / تعريف جديد</span>
        </button>
      </div>

      {/* Search & Categories Bar */}
      <div className="bg-white p-4 rounded-2xl border border-[#e5e5ea] shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
          <div className="relative flex-1 w-full">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث عن أداة، تعريف، معالج (Qualcomm, MTK, Odin, 3uTools)..."
              className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl pr-9 pl-4 py-2.5 text-xs sm:text-sm text-[#1d1d1f] font-bold focus:border-emerald-500 focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {/* Categories Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategoryFilter(cat.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedCategoryFilter === cat.id
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-[#f5f5f7] text-gray-700 hover:bg-gray-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Tools */}
      {filteredDownloads.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#e5e5ea] p-12 text-center text-gray-500 shadow-xs">
          <Download className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <h3 className="text-base font-bold text-gray-800 mb-1">لا توجد أدوات مطابقة</h3>
          <p className="text-xs text-gray-400">جرب البحث بكلمات أخرى أو أضف أدوات جديدة للمركز.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredDownloads.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-[#e5e5ea] p-4 sm:p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between relative group"
            >
              <div>
                {/* Top Row: Icon + Badges + Actions */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-gray-100 border border-gray-200 flex items-center justify-center shrink-0">
                      {getCategoryIcon(item.iconType)}
                    </div>
                    <div>
                      <h4 className="font-extrabold text-sm text-[#1d1d1f] line-clamp-1">
                        {item.name}
                      </h4>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.2 rounded-md">
                          {item.categoryLabel}
                        </span>
                        <span className="text-[10px] text-gray-400 font-mono font-bold">
                          {item.version}
                        </span>
                      </div>
                    </div>
                  </div>

                  {item.popular && (
                    <span className="text-[10px] bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded-full flex items-center gap-1 shrink-0 border border-amber-200">
                      <Star className="w-3 h-3 fill-current" />
                      شائع
                    </span>
                  )}
                </div>

                {/* Description */}
                <p className="text-xs text-gray-600 font-bold leading-relaxed mb-4 line-clamp-2">
                  {item.description}
                </p>

                {/* Meta details */}
                <div className="bg-[#f9f9fb] rounded-xl p-2.5 border border-gray-200/70 grid grid-cols-2 gap-2 text-[11px] text-gray-600 font-bold mb-4">
                  <div>
                    <span className="text-gray-400">الحجم:</span> {item.fileSize}
                  </div>
                  <div>
                    <span className="text-gray-400">المصدر:</span> {item.officialSource}
                  </div>
                  {item.downloadsCount !== undefined && (
                    <div className="col-span-2 text-emerald-700 flex items-center gap-1">
                      <Download className="w-3 h-3" />
                      <span>{item.downloadsCount} عملية تحميل سابقة</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleOpenEdit(item)}
                    className="p-1.5 rounded-lg text-blue-600 hover:bg-blue-50 transition-colors"
                    title="تعديل الأداة"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(item.id, item.name)}
                    className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 transition-colors"
                    title="حذف الأداة"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleCopyLink(item.directUrl, item.id)}
                    className="p-1.5 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
                    title="نسخ رابط التحميل"
                  >
                    {copiedId === item.id ? (
                      <Check className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                <a
                  href={item.directUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-bold border border-emerald-200 transition-colors"
                >
                  <span>فتح الرابط</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Tool Modal */}
      {isEditing && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-xl w-full border border-gray-200 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95">
            <div className="bg-gradient-to-l from-emerald-600 to-teal-600 text-white px-6 py-4 flex items-center justify-between">
              <h3 className="font-black text-base flex items-center gap-2">
                <Download className="w-5 h-5" />
                {selectedDownloadId ? 'تعديل بيانات الأداة' : 'إضافة أداة / تعريف لمركز التحميلات'}
              </h3>
              <button
                onClick={() => setIsEditing(false)}
                className="p-1 text-white/80 hover:text-white rounded-lg hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
              <div>
                <label className="block text-xs font-black text-gray-700 mb-1">
                  اسم الأداة أو التعريف *
                </label>
                <input
                  type="text"
                  required
                  value={itemName}
                  onChange={(e) => setItemName(e.target.value)}
                  placeholder="مثال: Odin3 v3.14 Official Flasher"
                  className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-bold text-gray-900 focus:bg-white focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-black text-gray-700 mb-1">القسم / الفئة</label>
                  <select
                    value={itemCategory}
                    onChange={(e) => setItemCategory(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3 py-2 text-xs font-bold text-gray-900 focus:bg-white focus:border-emerald-500 focus:outline-none"
                  >
                    <option value="drivers">التعريفات (Drivers)</option>
                    <option value="samsung">سامسونج (Samsung)</option>
                    <option value="xiaomi">شاومي & HyperOS</option>
                    <option value="apple">آبل iOS</option>
                    <option value="qualcomm">كوالكوم (EDL 9008)</option>
                    <option value="mtk">ميديا تيك (BROM)</option>
                    <option value="servers">سيرفرات الفك & Tokens</option>
                    <option value="tools">أدوات وبرامج عامة</option>
                    <option value="guides">مخططات وكتيبات</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-black text-gray-700 mb-1">نوع الأيقونة</label>
                  <select
                    value={itemIconType}
                    onChange={(e) => setItemIconType(e.target.value as any)}
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3 py-2 text-xs font-bold text-gray-900 focus:bg-white focus:border-emerald-500 focus:outline-none"
                  >
                    <option value="smartphone">هاتف ذكي (Smartphone)</option>
                    <option value="cpu">معالج (CPU)</option>
                    <option value="zap">فلاش وبرق (Zap)</option>
                    <option value="apple">شعار آبل (Apple)</option>
                    <option value="terminal">طرفية وأوامر (Terminal)</option>
                    <option value="archive">أرشيف وملف (Archive)</option>
                    <option value="server">سيرفر وشبكات (Server)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-black text-gray-700 mb-1">رقم الإصدار</label>
                  <input
                    type="text"
                    value={itemVersion}
                    onChange={(e) => setItemVersion(e.target.value)}
                    placeholder="v3.14.4"
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3 py-2 text-xs font-bold text-gray-900 focus:bg-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black text-gray-700 mb-1">حجم الملف</label>
                  <input
                    type="text"
                    value={itemFileSize}
                    onChange={(e) => setItemFileSize(e.target.value)}
                    placeholder="35.4 MB"
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3 py-2 text-xs font-bold text-gray-900 focus:bg-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black text-gray-700 mb-1">سنة الإصدار</label>
                  <input
                    type="text"
                    value={itemReleaseDate}
                    onChange={(e) => setItemReleaseDate(e.target.value)}
                    placeholder="2026"
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3 py-2 text-xs font-bold text-gray-900 focus:bg-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-black text-gray-700 mb-1">
                  رابط التحميل المباشر / الموقع الرسمي *
                </label>
                <input
                  type="url"
                  required
                  value={itemDirectUrl}
                  onChange={(e) => setItemDirectUrl(e.target.value)}
                  placeholder="https://example.com/download.zip"
                  className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-bold font-mono text-gray-900 focus:bg-white focus:border-emerald-500 focus:outline-none"
                  dir="ltr"
                />
              </div>

              <div>
                <label className="block text-xs font-black text-gray-700 mb-1">اسم المصدر الرسمي</label>
                <input
                  type="text"
                  value={itemOfficialSource}
                  onChange={(e) => setItemOfficialSource(e.target.value)}
                  placeholder="مثال: Samsung Developer Official"
                  className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3 py-2 text-xs font-bold text-gray-900 focus:bg-white focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-black text-gray-700 mb-1">وصف الأداة ومجال استخدامها</label>
                <textarea
                  rows={3}
                  value={itemDescription}
                  onChange={(e) => setItemDescription(e.target.value)}
                  placeholder="شرح مبسط لكيفية استخدام الأداة وما تحله من مشاكل..."
                  className="w-full bg-gray-50 border border-gray-300 rounded-xl p-3 text-xs font-bold text-gray-900 focus:bg-white focus:border-emerald-500 focus:outline-none leading-relaxed"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="popularCheck"
                  checked={itemPopular}
                  onChange={(e) => setItemPopular(e.target.checked)}
                  className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 border-gray-300"
                />
                <label htmlFor="popularCheck" className="text-xs font-black text-gray-700 cursor-pointer">
                  تمييز كأداة شائعة وأساسية (تظهر بشارة نجمة)
                </label>
              </div>

              <div className="pt-4 border-t border-gray-200 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-xs font-bold transition-all"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-black transition-all shadow-xs"
                >
                  حفظ الأداة في المركز
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
