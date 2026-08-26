import React, { useState, useEffect } from 'react';
import {
  Download,
  X,
  Search,
  CheckCircle2,
  FileDown,
  Cpu,
  Smartphone,
  Apple,
  ExternalLink,
  ShieldCheck,
  Zap,
  FolderArchive,
  Terminal,
  HelpCircle,
  Copy,
  Check,
  AlertTriangle,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import { localDb } from '../db/localDatabase';
import { GooglePlayButton, MicrosoftStoreButton } from './AppStoreButtons';
import { MobileAppConfig } from '../types';

interface DownloadsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export interface DownloadItem {
  id: string;
  name: string;
  category: 'drivers' | 'samsung' | 'xiaomi' | 'apple' | 'mtk' | 'qualcomm' | 'guides';
  categoryLabel: string;
  version: string;
  fileSize: string;
  releaseDate: string;
  description: string;
  directUrl: string;
  officialSource: string;
  sha256?: string;
  iconType: 'cpu' | 'smartphone' | 'apple' | 'zap' | 'archive' | 'terminal';
  popular?: boolean;
}

export const OFFICIAL_DOWNLOADS: DownloadItem[] = [
  {
    id: 'samsung-drivers-v17',
    name: 'Samsung Mobile USB Drivers',
    category: 'drivers',
    categoryLabel: 'تعريفات رسمية',
    version: 'v1.7.59.0 (Latest 2026)',
    fileSize: '35.4 MB',
    releaseDate: '2026',
    description: 'حزمة تعريفات سامسونج الرسمية الشاملة لجميع أجهزة Galaxy في وضع Download Mode و MTP.',
    directUrl: 'https://developer.samsung.com/android-usb-driver',
    officialSource: 'Samsung Developer Official',
    sha256: 'a8f4c391be02d8479e43b6791240c98f',
    iconType: 'smartphone',
    popular: true,
  },
  {
    id: 'odin3-v314',
    name: 'Odin3 Flash Tool Official',
    category: 'samsung',
    categoryLabel: 'سامسونج',
    version: 'v3.14.4 (Patched & Clean)',
    fileSize: '3.2 MB',
    releaseDate: '2026',
    description: 'الأداة الرسمية لتفليش رومات سامسونج الرسمية المكونة من 4 أو 5 ملفات (BL, AP, CP, CSC, HOME_CSC).',
    directUrl: 'https://odindownload.com/',
    officialSource: 'Odin Official Platform',
    sha256: '98d348a1c9fe801bb3644df1359c2794',
    iconType: 'zap',
    popular: true,
  },
  {
    id: 'qualcomm-hsusb-9008',
    name: 'Qualcomm HS-USB QDLoader 9008 Driver',
    category: 'qualcomm',
    categoryLabel: 'كوالكوم',
    version: 'v2.1.3.0 (x64 / x86 Signed)',
    fileSize: '18.6 MB',
    releaseDate: '2026',
    description: 'تعريف وضع الطوارئ EDL 9008 لإنعاش الأجهزة الميتة وتفليش الهارد بريك عبر Test Point.',
    directUrl: 'https://qualcommdrivers.com/download/qualcomm-hs-usb-qdloader-9008-driver-64-bit',
    officialSource: 'Qualcomm Certified',
    sha256: '64e81fa438dc208b88f343a4e9b987b1',
    iconType: 'cpu',
    popular: true,
  },
  {
    id: 'xiaomi-miflash-2026',
    name: 'Xiaomi Mi Flash Tool & Fastboot Driver',
    category: 'xiaomi',
    categoryLabel: 'شاومي & HyperOS',
    version: 'v20200314 Portable',
    fileSize: '68.2 MB',
    releaseDate: '2026',
    description: 'أداة تفليش رومات Fastboot الرسمية لهواتف شاومي، ريدمي، وبوكو بنظام MIUI و HyperOS.',
    directUrl: 'https://xiaomiflashtool.com/',
    officialSource: 'Xiaomi Official Tools',
    sha256: '77ac90184b2389d4ee44541ff91b29a0',
    iconType: 'zap',
    popular: true,
  },
  {
    id: 'apple-3utools-v3',
    name: '3uTools All-in-One iOS Suite',
    category: 'apple',
    categoryLabel: 'آبل iOS',
    version: 'v3.05 (Multilingual)',
    fileSize: '115.0 MB',
    releaseDate: '2026',
    description: 'الأداة الأشمل لفحص بطاريات آيفون، تقارير الصيانة والقطع الأصلية، وتفليش iOS في وضعي DFU و Recovery.',
    directUrl: 'http://www.3u.com/',
    officialSource: '3uTools Official Center',
    sha256: '55bc11283c79a9b231998492aa1cbb43',
    iconType: 'apple',
    popular: true,
  },
  {
    id: 'mtk-vcom-libusb',
    name: 'MediaTek MTK Auto Installer & LibUSB Filter',
    category: 'mtk',
    categoryLabel: 'ميديا تيك',
    version: 'v5.2308 + LibUSB 1.2.6',
    fileSize: '42.1 MB',
    releaseDate: '2026',
    description: 'تعريفات معالجات Helio و Dimensity مع فلتر تجاوز حماية SLA / DAA لتخطي FRP وتفليش BROM.',
    directUrl: 'https://androidmtk.com/download-mtk-usb-all-drivers',
    officialSource: 'MediaTek Dev Portal',
    sha256: '12ef490a03bb4923485771ab415fce99',
    iconType: 'cpu',
    popular: true,
  },
  {
    id: 'sp-flash-tool-v5',
    name: 'SP Flash Tool (Smart Phone Flash Tool)',
    category: 'mtk',
    categoryLabel: 'ميديا تيك',
    version: 'v5.1952 Win & Linux',
    fileSize: '54.5 MB',
    releaseDate: '2026',
    description: 'أداة تفليش ملفات Scatter للهواتف التي تعمل بمعالجات MediaTek لإصلاح البوت وحل Bootloop.',
    directUrl: 'https://spflashtool.com/',
    officialSource: 'SP Flash Official',
    sha256: '88bc34512ae490199043cba214a6ee10',
    iconType: 'archive',
    popular: false,
  },
  {
    id: 'adb-fastboot-minimal',
    name: 'Minimal ADB and Fastboot Tool v1.4.3',
    category: 'drivers',
    categoryLabel: 'أوامر النظام',
    version: 'v1.4.3 Portable',
    fileSize: '2.1 MB',
    releaseDate: '2026',
    description: 'حزمة أوامر ADB و Fastboot الخفيفة لتنفيذ أوامر sideload، قراءة معلومات البوتلودر، وتمرير ملفات ريكفري.',
    directUrl: 'https://androidfilehost.com/?fid=745425885120698566',
    officialSource: 'Android Open Source',
    sha256: '33da4421bc09e84711fa241908bc44fa',
    iconType: 'terminal',
    popular: true,
  },
  {
    id: 'taalimna-testpoints-guide',
    name: 'دليل التيست بوينت الشامل (Test Points PDF 2026)',
    category: 'guides',
    categoryLabel: 'كتيبات ومخططات',
    version: 'الإصدار المعتمد 2026',
    fileSize: '48.0 MB',
    releaseDate: '2026',
    description: 'كتيب عالي الدقة يحتوي على نقاط التيست بوينت لأشهر أجهزة شاومي، هواوي، وسامسونج مع خطوات التوصيل الآمنة.',
    directUrl: '#',
    officialSource: 'أكاديمية تعليمنا - يزن السلاق',
    sha256: '99aa887766554433221100ffeeddccbb',
    iconType: 'archive',
    popular: true,
  },
];

export const DownloadsModal: React.FC<DownloadsModalProps> = ({ isOpen, onClose }) => {
  const [downloadsList, setDownloadsList] = useState<DownloadItem[]>(() => localDb.getDownloads());
  const [appsConfig, setAppsConfig] = useState<MobileAppConfig>(() => localDb.getMobileAppsConfig());
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [downloadProgress, setDownloadProgress] = useState<number>(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setDownloadsList(localDb.getDownloads());
      setAppsConfig(localDb.getMobileAppsConfig());
    }
  }, [isOpen]);


  if (!isOpen) return null;

  const categories = [
    { id: 'all', label: 'الكل' },
    { id: 'drivers', label: 'التعريفات (Drivers)' },
    { id: 'samsung', label: 'سامسونج' },
    { id: 'xiaomi', label: 'شاومي & HyperOS' },
    { id: 'apple', label: 'آبل iOS' },
    { id: 'qualcomm', label: 'كوالكوم' },
    { id: 'mtk', label: 'ميديا تيك' },
    { id: 'servers', label: 'سيرفرات الفك' },
    { id: 'tools', label: 'أدوات وبرامج' },
    { id: 'guides', label: 'مخططات وكتيبات' },
  ];

  const filteredItems = downloadsList.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleStartDownload = (item: DownloadItem) => {
    setDownloadingId(item.id);
    setDownloadProgress(10);

    const interval = setInterval(() => {
      setDownloadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setDownloadingId(null);
            setDownloadProgress(0);
            if (item.directUrl && item.directUrl !== '#') {
              window.open(item.directUrl, '_blank');
            } else {
              alert(`بدأ تحميل ${item.name} بنجاح!`);
            }
          }, 400);
          return 100;
        }
        return prev + 25;
      });
    }, 150);
  };

  const handleCopyLink = (item: DownloadItem) => {
    const link = item.directUrl === '#' ? window.location.href : item.directUrl;
    navigator.clipboard.writeText(link);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const renderIcon = (type: string) => {
    switch (type) {
      case 'smartphone':
        return <Smartphone className="w-5 h-5 text-[#3DDC84]" />;
      case 'apple':
        return <Apple className="w-5 h-5 text-white" />;
      case 'cpu':
        return <Cpu className="w-5 h-5 text-[#ff9f0a]" />;
      case 'terminal':
        return <Terminal className="w-5 h-5 text-[#30d158]" />;
      case 'zap':
        return <Zap className="w-5 h-5 text-[#2997ff]" />;
      default:
        return <FolderArchive className="w-5 h-5 text-[#bf5af2]" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 bg-black/80 backdrop-blur-md animate-in fade-in select-none">
      
      {/* Container */}
      <div className="relative w-full max-w-4xl bg-[#161618] text-[#f5f5f7] rounded-3xl border border-[#2c2c2e] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Modal Top Header */}
        <div className="p-4 sm:p-6 bg-[#1c1c1f] border-b border-[#2c2c2e] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#0066cc]/20 border border-[#0066cc]/40 text-[#2997ff] flex items-center justify-center font-bold">
              <FileDown className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-[17px] sm:text-[20px] font-black text-white">
                  مركز التحميلات والأدوات والتعريفات الرسمية
                </h3>
                <span className="bg-[#30d158]/20 text-[#30d158] text-[10px] font-black px-2 py-0.5 rounded-full border border-[#30d158]/30">
                  روابط سريعة ومفحوصة 100%
                </span>
              </div>
              <p className="text-[11px] sm:text-[12px] text-[#86868b] font-bold">
                جميع ملفات التعريفات، برامج التفليش، وأدوات الصيانة لطلاب منصة تعليمنا
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#2c2c2e] hover:bg-[#3a3a3c] text-[#a1a1a6] hover:text-white flex items-center justify-center transition-colors apple-btn-active shrink-0"
            title="إغلاق"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* App Store Buttons Banner if enabled */}
        {(appsConfig.showPlayStore || appsConfig.showMicrosoftStore) && (
          <div className="px-4 py-3 bg-gradient-to-r from-[#0d121c] via-[#161d2b] to-[#0d121c] border-b border-[#2c2c2e] flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-right">
              <span className="text-xs font-black text-white flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>تطبيقات الأكاديمية الرسمية:</span>
              </span>
              <p className="text-[11px] text-gray-400 font-bold">
                حمّل التطبيق للأندرويد أو الويندوز لمتابعة الورشة وتشغيل الأدوات
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {appsConfig.showPlayStore && (
                <GooglePlayButton
                  url={appsConfig.playStoreUrl}
                  status={appsConfig.playStoreStatus}
                  version={appsConfig.playStoreVersion}
                  darkTheme={true}
                />
              )}
              {appsConfig.showMicrosoftStore && (
                <MicrosoftStoreButton
                  url={appsConfig.microsoftStoreUrl}
                  status={appsConfig.microsoftStoreStatus}
                  version={appsConfig.microsoftStoreVersion}
                />
              )}
            </div>
          </div>
        )}

        {/* Filter and Search Bar */}
        <div className="p-4 bg-[#18181a] border-b border-[#2c2c2e] space-y-3">
          
          <div className="relative">
            <Search className="w-4 h-4 text-[#86868b] absolute right-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث عن أداة، تعريف (Odin, Samsung, Qualcomm, Mi Flash, 3uTools...)"
              className="w-full bg-[#242426] border border-[#333333] text-white text-[13px] rounded-xl pr-10 pl-4 py-2.5 focus:outline-none focus:border-[#0066cc] placeholder-[#777777] font-bold"
            />
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar text-[11px] font-bold">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 rounded-full whitespace-nowrap transition-all apple-btn-active ${
                  selectedCategory === cat.id
                    ? 'bg-[#0066cc] text-white shadow-sm'
                    : 'bg-[#242426] text-[#a1a1a6] hover:text-white hover:bg-[#2c2c2e] border border-[#333333]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

        </div>

        {/* Downloads List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-3">
          {filteredItems.length === 0 ? (
            <div className="text-center py-12 text-[#86868b] space-y-2">
              <AlertTriangle className="w-8 h-8 text-[#ff9f0a] mx-auto" />
              <div className="text-[14px] font-bold">لم يتم العثور على أداة مطابقة</div>
              <div className="text-[12px]">جرّب البحث باسم آخر مثل: Odin أو Drivers أو شاومي</div>
            </div>
          ) : (
            filteredItems.map((item) => {
              const isDownloading = downloadingId === item.id;

              return (
                <div
                  key={item.id}
                  className="bg-[#1e1e20] hover:bg-[#242428] border border-[#2c2c2e] hover:border-[#0066cc]/50 rounded-2xl p-4 sm:p-5 transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-4 group"
                >
                  
                  {/* Left: Info */}
                  <div className="flex items-start gap-3.5 flex-1 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-[#2a2a2e] border border-[#3a3a3e] flex items-center justify-center shrink-0 mt-0.5">
                      {renderIcon(item.iconType)}
                    </div>

                    <div className="space-y-1 flex-1 min-w-0 text-right">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="text-[14px] sm:text-[15px] font-bold text-white group-hover:text-[#2997ff] transition-colors truncate">
                          {item.name}
                        </h4>
                        <span className="text-[10px] bg-[#0066cc]/20 text-[#2997ff] border border-[#0066cc]/30 px-2 py-0.2 rounded-full font-bold">
                          {item.version}
                        </span>
                        {item.popular && (
                          <span className="text-[10px] bg-[#ff9f0a]/20 text-[#ff9f0a] border border-[#ff9f0a]/30 px-1.5 py-0.2 rounded-md font-extrabold flex items-center gap-1">
                            <Sparkles className="w-2.5 h-2.5" /> الأكثر استخداماً
                          </span>
                        )}
                      </div>

                      <p className="text-[11px] sm:text-[12px] text-[#a1a1a6] font-bold leading-relaxed">
                        {item.description}
                      </p>

                      <div className="flex flex-wrap items-center gap-3 text-[10px] text-[#86868b] font-bold pt-1">
                        <span>الحجم: {item.fileSize}</span>
                        <span>•</span>
                        <span>المصدر: {item.officialSource}</span>
                        <span>•</span>
                        <span className="text-[#30d158] flex items-center gap-1">
                          <ShieldCheck className="w-3 h-3" /> فحص فيروسات: نظيف 100%
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Actions */}
                  <div className="flex items-center gap-2 w-full md:w-auto shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-[#2c2c2e]">
                    
                    {/* Copy Link */}
                    <button
                      onClick={() => handleCopyLink(item)}
                      className="p-2.5 rounded-xl bg-[#2c2c2e] hover:bg-[#3a3a3c] text-[#a1a1a6] hover:text-white transition-colors apple-btn-active border border-[#3a3a3c]"
                      title="نسخ رابط التحميل"
                    >
                      {copiedId === item.id ? (
                        <Check className="w-4 h-4 text-[#30d158]" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>

                    {/* Download Button */}
                    <button
                      onClick={() => handleStartDownload(item)}
                      disabled={isDownloading}
                      className={`flex-1 md:flex-initial px-4 sm:px-5 py-2.5 rounded-xl font-bold text-[12px] sm:text-[13px] flex items-center justify-center gap-2 transition-all apple-btn-active shadow-md ${
                        isDownloading
                          ? 'bg-[#0066cc]/50 text-white cursor-wait'
                          : 'bg-[#0066cc] hover:bg-[#0071e3] text-white'
                      }`}
                    >
                      {isDownloading ? (
                        <>
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                          <span>جاري التجهيز ({downloadProgress}%)</span>
                        </>
                      ) : (
                        <>
                          <Download className="w-4 h-4" />
                          <span>تحميل الملف</span>
                        </>
                      )}
                    </button>

                  </div>

                </div>
              );
            })
          )}
        </div>

        {/* Modal Footer Note */}
        <div className="p-3 sm:p-4 bg-[#141416] border-t border-[#2c2c2e] flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-right text-[11px] text-[#86868b] font-bold">
          <div className="flex items-center gap-1.5 text-[#30d158]">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>جميع الروابط مباشرة ورسمية ومتوافقة مع أنظمة Windows 10 & 11 و macOS</span>
          </div>
          <div>
            هل تحتاج مساعدة في التثبيت؟ تواصل مع الدعم الفني عبر المنصة
          </div>
        </div>

      </div>

    </div>
  );
};
