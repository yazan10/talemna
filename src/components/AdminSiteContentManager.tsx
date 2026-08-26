import React, { useState, useEffect } from 'react';
import {
  Settings,
  Layers,
  Video,
  Link,
  Sparkles,
  Plus,
  Trash2,
  Save,
  CheckCircle2,
  Upload,
  Youtube,
  Globe,
  ShieldAlert,
  ShieldCheck,
  ToggleLeft,
  ToggleRight,
  HelpCircle,
  ExternalLink,
  Smartphone,
  Monitor,
  Percent,
  Tag,
  Clock,
} from 'lucide-react';
import { HeroVideoConfig, DynamicCustomLink, DynamicSiteFeature, MobileAppConfig } from '../types';
import { localDb } from '../db/localDatabase';
import { GooglePlayButton, MicrosoftStoreButton } from './AppStoreButtons';
import { DiscountOfferButton } from './DiscountOfferButton';

export const AdminSiteContentManager: React.FC = () => {
  const [sections, setSections] = useState<string[]>([]);
  const [newSectionName, setNewSectionName] = useState('');
  
  // Hero Video State
  const [videoConfig, setVideoConfig] = useState<HeroVideoConfig>({
    enabled: true,
    title: 'مقدمة وشرح محاور دورات سوفت وير الموبايل',
    subtitle: 'شرح تطبيقي مع المدرب يزن السلاق يوضح كيفية تشخيص أعطال السوفت وير والتطبيق العملي على الأنظمة الحديثة',
    sourceType: 'upload',
    videoData: '',
    youtubeUrl: '',
    posterImage: '',
    showInHero: true,
  });

  // Apps & Offers Config State
  const [appsConfig, setAppsConfig] = useState<MobileAppConfig>(() => localDb.getMobileAppsConfig());

  // Dynamic Links
  const [dynamicLinks, setDynamicLinks] = useState<DynamicCustomLink[]>([]);
  const [linkTitle, setLinkTitle] = useState('');
  const [linkUrl, setLinkUrl] = useState('');
  const [linkCategory, setLinkCategory] = useState<'telegram' | 'whatsapp' | 'cloud' | 'youtube' | 'tool' | 'other'>('whatsapp');
  const [linkDesc, setLinkDesc] = useState('');

  // Dynamic Features
  const [dynamicFeatures, setDynamicFeatures] = useState<DynamicSiteFeature[]>([]);
  const [featTitle, setFeatTitle] = useState('');
  const [featSubtitle, setFeatSubtitle] = useState('');
  const [featDesc, setFeatDesc] = useState('');
  const [featBadge, setFeatBadge] = useState('');

  // Security Settings
  const [antiInspectEnabled, setAntiInspectEnabled] = useState(true);
  const [securityShieldEnabled, setSecurityShieldEnabled] = useState(true);

  const [activeSubTab, setActiveSubTab] = useState<'video' | 'apps' | 'sections' | 'links' | 'security'>('apps');
  const [saveMessage, setSaveMessage] = useState('');

  const loadData = () => {
    const settings = localDb.getSettings();
    setSections(localDb.getSections());
    setVideoConfig(localDb.getHeroVideo());
    setAppsConfig(localDb.getMobileAppsConfig());
    setDynamicLinks(localDb.getDynamicLinks());
    setDynamicFeatures(localDb.getDynamicFeatures());
    setAntiInspectEnabled(settings.antiInspectEnabled ?? true);
    setSecurityShieldEnabled(settings.securityShieldEnabled ?? true);
  };

  useEffect(() => {
    loadData();
  }, []);

  const triggerSaveNotification = (msg: string) => {
    setSaveMessage(msg);
    setTimeout(() => setSaveMessage(''), 3000);
  };

  // Section Handlers
  const handleAddSection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSectionName.trim()) return;
    const updated = localDb.addSection(newSectionName);
    setSections(updated);
    setNewSectionName('');
    triggerSaveNotification('تمت إضافة الشعبة الدراسية بنجاح.');
  };

  const handleDeleteSection = (sec: string) => {
    if (sections.length <= 1) {
      alert('يجب الإبقاء على شعبة واحدة على الأقل.');
      return;
    }
    if (window.confirm(`هل أنت متأكد من حذف ${sec}؟`)) {
      const updated = localDb.deleteSection(sec);
      setSections(updated);
      triggerSaveNotification('تم حذف الشعبة بنجاح.');
    }
  };

  // Apps & Offers Save Handler
  const handleSaveAppsConfig = (e: React.FormEvent) => {
    e.preventDefault();
    localDb.updateMobileAppsConfig(appsConfig);
    triggerSaveNotification('تم حفظ وتحديث إعدادات تطبيقات المنصة وزر الخصم بنجاح.');
  };


  // Video Handlers
  const handleVideoFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check size limit for client storage
    if (file.size > 80 * 1024 * 1024) {
      alert('حجم ملف الفيديو كبير جداً للتخزين المحلي (الحد الأقصى 80 ميغابايت). ننصح باستخدام رابط يوتيوب أو رابط مباشر للملفات الكبيرة.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64Data = event.target?.result as string;
      setVideoConfig((prev) => ({
        ...prev,
        sourceType: 'upload',
        videoData: base64Data,
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleSaveVideoConfig = (e: React.FormEvent) => {
    e.preventDefault();
    localDb.updateHeroVideo(videoConfig);
    triggerSaveNotification('تم حفظ إعدادات الفيديو وتحديث الصفحة الرئيسية بنجاح.');
  };

  // Dynamic Links Handlers
  const handleAddLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!linkTitle.trim() || !linkUrl.trim()) return;

    const newLink: DynamicCustomLink = {
      id: `link-${Date.now()}`,
      title: linkTitle.trim(),
      url: linkUrl.trim(),
      description: linkDesc.trim(),
      category: linkCategory,
      isPublic: true,
    };

    localDb.saveDynamicLink(newLink);
    setDynamicLinks(localDb.getDynamicLinks());
    setLinkTitle('');
    setLinkUrl('');
    setLinkDesc('');
    triggerSaveNotification('تمت إضافة الرابط بنجاح.');
  };

  const handleDeleteLink = (linkId: string) => {
    localDb.deleteDynamicLink(linkId);
    setDynamicLinks(localDb.getDynamicLinks());
    triggerSaveNotification('تم حذف الرابط بنجاح.');
  };

  // Dynamic Features Handlers
  const handleAddFeature = (e: React.FormEvent) => {
    e.preventDefault();
    if (!featTitle.trim() || !featDesc.trim()) return;

    const newFeat: DynamicSiteFeature = {
      id: `feat-${Date.now()}`,
      title: featTitle.trim(),
      subtitle: featSubtitle.trim(),
      description: featDesc.trim(),
      badge: featBadge.trim() || 'جديد',
      active: true,
    };

    localDb.saveDynamicFeature(newFeat);
    setDynamicFeatures(localDb.getDynamicFeatures());
    setFeatTitle('');
    setFeatSubtitle('');
    setFeatDesc('');
    setFeatBadge('');
    triggerSaveNotification('تمت إضافة الميزة بنجاح.');
  };

  const handleDeleteFeature = (featId: string) => {
    localDb.deleteDynamicFeature(featId);
    setDynamicFeatures(localDb.getDynamicFeatures());
    triggerSaveNotification('تم حذف الميزة بنجاح.');
  };

  // Security Toggle Handlers
  const handleSaveSecurity = () => {
    localDb.updateSettings({
      antiInspectEnabled,
      securityShieldEnabled,
    });
    triggerSaveNotification('تم حفظ وتحديث إعدادات الحماية والأمان بنجاح.');
  };

  return (
    <div className="space-y-6 font-['IBM_Plex_Sans_Arabic'] font-bold text-right" dir="rtl">
      {/* Header */}
      <div className="bg-[#141a29] p-5 rounded-2xl border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-white flex items-center gap-2">
            <Settings className="w-6 h-6 text-[#0066cc]" />
            <span>إدارة محتوى الموقع والخيارات الديناميكية</span>
          </h2>
          <p className="text-xs text-gray-400 font-bold mt-1">
            التحكم الشامل في عناصر المنصة (الفيديو التعريفي، الشعب الدراسية، الروابط، والميزات) بدون الحاجة لأي تعديل برمجي.
          </p>
        </div>

        {/* Sub-tabs Navigation */}
        <div className="flex flex-wrap items-center gap-1.5 bg-[#0f1420] p-1.5 rounded-xl border border-white/5">
          <button
            onClick={() => setActiveSubTab('apps')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeSubTab === 'apps' ? 'bg-[#0066cc] text-white shadow' : 'text-gray-400 hover:text-white'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>تطبيقات المنصة وأزرار التحميل ({appsConfig.showPlayStore || appsConfig.showMicrosoftStore ? 'مفعل' : 'معطل'})</span>
          </button>

          <button
            onClick={() => setActiveSubTab('video')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeSubTab === 'video' ? 'bg-[#0066cc] text-white shadow' : 'text-gray-400 hover:text-white'
            }`}
          >
            <Video className="w-3.5 h-3.5" />
            <span>فيديو الواجهة</span>
          </button>

          <button
            onClick={() => setActiveSubTab('sections')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeSubTab === 'sections' ? 'bg-[#0066cc] text-white shadow' : 'text-gray-400 hover:text-white'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>الشعب الدراسية ({sections.length})</span>
          </button>

          <button
            onClick={() => setActiveSubTab('links')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeSubTab === 'links' ? 'bg-[#0066cc] text-white shadow' : 'text-gray-400 hover:text-white'
            }`}
          >
            <Link className="w-3.5 h-3.5" />
            <span>الروابط والمجتمعات</span>
          </button>

          <button
            onClick={() => setActiveSubTab('security')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeSubTab === 'security' ? 'bg-red-600 text-white shadow' : 'text-gray-400 hover:text-white'
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>حماية السورس كود</span>
          </button>
        </div>
      </div>

      {saveMessage && (
        <div className="bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 p-3.5 rounded-xl text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{saveMessage}</span>
        </div>
      )}

      {/* Tab: Apps & Store Buttons Manager */}
      {activeSubTab === 'apps' && (
        <form onSubmit={handleSaveAppsConfig} className="bg-[#111622] p-6 rounded-2xl border border-white/10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-4 gap-2">
            <div>
              <h3 className="text-base font-black text-white flex items-center gap-2">
                <Smartphone className="w-5 h-5 text-[#0066cc]" />
                <span>إدارة تطبيقات المنصة (Google Play & Microsoft Store) وعروض الخصم</span>
              </h3>
              <p className="text-xs text-gray-400 font-bold mt-1">
                تحكم في ظهور أزرار تحميل تطبيق الأندرويد وبرنامج الويندوز مع إمكانية تبديل الحالة بنقرة واحدة بين (قيد العمل 🛠️) و (تم الإطلاق 🚀).
              </p>
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 bg-[#0066cc] hover:bg-[#0052a3] text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-[#0066cc]/20 transition-all self-start sm:self-auto"
            >
              <Save className="w-4 h-4" />
              <span>حفظ جميع التغييرات</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* 1. Android Google Play Settings */}
            <div className="p-5 rounded-2xl bg-[#161d2d] border border-white/10 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-[#0066cc]/20 text-[#0066cc] flex items-center justify-center font-bold">
                    <Smartphone className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-white">زر تطبيق الأندرويد (Google Play)</h4>
                    <span className="text-[10px] text-gray-400 font-bold">تصميم تفاعلي من Uiverse</span>
                  </div>
                </div>

                {/* Show/Hide Toggle */}
                <label className="flex items-center gap-2 cursor-pointer text-xs font-bold">
                  <input
                    type="checkbox"
                    checked={appsConfig.showPlayStore}
                    onChange={(e) => setAppsConfig({ ...appsConfig, showPlayStore: e.target.checked })}
                    className="w-4 h-4 accent-[#0066cc] rounded"
                  />
                  <span className={appsConfig.showPlayStore ? 'text-emerald-400' : 'text-gray-400'}>
                    {appsConfig.showPlayStore ? 'مُفعّل وظاهر' : 'مخفي'}
                  </span>
                </label>
              </div>

              {/* Status Switcher (In development vs Released) */}
              <div className="p-3.5 rounded-xl bg-black/30 border border-white/5 space-y-2">
                <label className="block text-xs font-bold text-gray-300">
                  حالة الزر والتطبيق (انقر للتبديل الفوري):
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setAppsConfig({ ...appsConfig, playStoreStatus: 'in_development' })}
                    className={`py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                      appsConfig.playStoreStatus === 'in_development'
                        ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/20 ring-2 ring-amber-400'
                        : 'bg-white/5 text-gray-400 hover:text-white'
                    }`}
                  >
                    <Clock className="w-3.5 h-3.5" />
                    <span>قيد العمل 🛠️</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setAppsConfig({ ...appsConfig, playStoreStatus: 'released' })}
                    className={`py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                      appsConfig.playStoreStatus === 'released'
                        ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20 ring-2 ring-emerald-400'
                        : 'bg-white/5 text-gray-400 hover:text-white'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>تم الإطلاق 🚀</span>
                  </button>
                </div>
              </div>

              {/* URL & Version */}
              <div className="space-y-3">
                <div>
                  <label className="block text-[11px] font-bold text-gray-300 mb-1">
                    رابط التطبيق على متجر Google Play أو رابط APK:
                  </label>
                  <input
                    type="url"
                    value={appsConfig.playStoreUrl}
                    onChange={(e) => setAppsConfig({ ...appsConfig, playStoreUrl: e.target.value })}
                    placeholder="https://play.google.com/store/apps/details?id=..."
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#0066cc]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-300 mb-1">
                    رقم الإصدار (يظهر أسفل الزر):
                  </label>
                  <input
                    type="text"
                    value={appsConfig.playStoreVersion || ''}
                    onChange={(e) => setAppsConfig({ ...appsConfig, playStoreVersion: e.target.value })}
                    placeholder="v2.4.0 (2026)"
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#0066cc]"
                  />
                </div>
              </div>

              {/* Live Preview */}
              <div className="pt-2 border-t border-white/10">
                <span className="block text-[10px] text-gray-400 font-bold mb-2">معاينة الزر المباشرة:</span>
                <div className="p-3 bg-black/50 rounded-xl flex items-center justify-center">
                  <GooglePlayButton
                    url={appsConfig.playStoreUrl}
                    status={appsConfig.playStoreStatus}
                    version={appsConfig.playStoreVersion}
                    darkTheme={true}
                  />
                </div>
              </div>
            </div>

            {/* 2. Windows Microsoft Store Settings */}
            <div className="p-5 rounded-2xl bg-[#161d2d] border border-white/10 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold">
                    <Monitor className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-white">زر برنامج الويندوز (Microsoft Store)</h4>
                    <span className="text-[10px] text-gray-400 font-bold">تصميم Brutalist أزرار مايكروسوفت</span>
                  </div>
                </div>

                {/* Show/Hide Toggle */}
                <label className="flex items-center gap-2 cursor-pointer text-xs font-bold">
                  <input
                    type="checkbox"
                    checked={appsConfig.showMicrosoftStore}
                    onChange={(e) => setAppsConfig({ ...appsConfig, showMicrosoftStore: e.target.checked })}
                    className="w-4 h-4 accent-cyan-500 rounded"
                  />
                  <span className={appsConfig.showMicrosoftStore ? 'text-cyan-400' : 'text-gray-400'}>
                    {appsConfig.showMicrosoftStore ? 'مُفعّل وظاهر' : 'مخفي'}
                  </span>
                </label>
              </div>

              {/* Status Switcher (In development vs Released) */}
              <div className="p-3.5 rounded-xl bg-black/30 border border-white/5 space-y-2">
                <label className="block text-xs font-bold text-gray-300">
                  حالة البرنامج وزر الويندوز (انقر للتبديل الفوري):
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setAppsConfig({ ...appsConfig, microsoftStoreStatus: 'in_development' })}
                    className={`py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                      appsConfig.microsoftStoreStatus === 'in_development'
                        ? 'bg-cyan-500 text-black shadow-lg shadow-cyan-500/20 ring-2 ring-cyan-400'
                        : 'bg-white/5 text-gray-400 hover:text-white'
                    }`}
                  >
                    <Clock className="w-3.5 h-3.5" />
                    <span>قيد العمل 🛠️</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setAppsConfig({ ...appsConfig, microsoftStoreStatus: 'released' })}
                    className={`py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                      appsConfig.microsoftStoreStatus === 'released'
                        ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20 ring-2 ring-emerald-400'
                        : 'bg-white/5 text-gray-400 hover:text-white'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>تم الإطلاق 🚀</span>
                  </button>
                </div>
              </div>

              {/* URL & Version */}
              <div className="space-y-3">
                <div>
                  <label className="block text-[11px] font-bold text-gray-300 mb-1">
                    رابط المتجر أو التحميل المباشر لنظام Windows:
                  </label>
                  <input
                    type="url"
                    value={appsConfig.microsoftStoreUrl}
                    onChange={(e) => setAppsConfig({ ...appsConfig, microsoftStoreUrl: e.target.value })}
                    placeholder="https://apps.microsoft.com/detail/..."
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-300 mb-1">
                    رقم الإصدار (يظهر أسفل الزر):
                  </label>
                  <input
                    type="text"
                    value={appsConfig.microsoftStoreVersion || ''}
                    onChange={(e) => setAppsConfig({ ...appsConfig, microsoftStoreVersion: e.target.value })}
                    placeholder="v1.8.2 Windows x64"
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              {/* Live Preview */}
              <div className="pt-2 border-t border-white/10">
                <span className="block text-[10px] text-gray-400 font-bold mb-2">معاينة الزر المباشرة:</span>
                <div className="p-3 bg-black/50 rounded-xl flex items-center justify-center">
                  <MicrosoftStoreButton
                    url={appsConfig.microsoftStoreUrl}
                    status={appsConfig.microsoftStoreStatus}
                    version={appsConfig.microsoftStoreVersion}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 3. Discount Drawer Offer Settings */}
          <div className="p-5 rounded-2xl bg-[#161d2d] border border-white/10 space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-lime-500/20 text-lime-400 flex items-center justify-center font-bold">
                  <Percent className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-black text-white">زر درج الخصم التفاعلي مع العداد التنازلي (Uiverse Drawer Button)</h4>
                  <span className="text-[10px] text-gray-400 font-bold">زر جذاب يفتح درجين متحركين عند التمرير بالماوس</span>
                </div>
              </div>

              <label className="flex items-center gap-2 cursor-pointer text-xs font-bold">
                <input
                  type="checkbox"
                  checked={appsConfig.offerDrawerEnabled}
                  onChange={(e) => setAppsConfig({ ...appsConfig, offerDrawerEnabled: e.target.checked })}
                  className="w-4 h-4 accent-lime-400 rounded"
                />
                <span className={appsConfig.offerDrawerEnabled ? 'text-lime-400' : 'text-gray-400'}>
                  {appsConfig.offerDrawerEnabled ? 'مُفعّل' : 'معطل'}
                </span>
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-[11px] font-bold text-gray-300 mb-1">
                  نص الزر الرئيسي:
                </label>
                <input
                  type="text"
                  value={appsConfig.offerText}
                  onChange={(e) => setAppsConfig({ ...appsConfig, offerText: e.target.value })}
                  placeholder="احصل على خصم 25%"
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-lime-400"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-300 mb-1">
                  نص الدرج العلوي (Top Drawer):
                </label>
                <input
                  type="text"
                  value={appsConfig.offerTopDrawerText}
                  onChange={(e) => setAppsConfig({ ...appsConfig, offerTopDrawerText: e.target.value })}
                  placeholder="ينتهي العرض خلال..."
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-lime-400"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-300 mb-1">
                  نص الدرج السفلي (Bottom Drawer):
                </label>
                <input
                  type="text"
                  value={appsConfig.offerBottomDrawerText}
                  onChange={(e) => setAppsConfig({ ...appsConfig, offerBottomDrawerText: e.target.value })}
                  placeholder="...8 ساعات متبقية"
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-lime-400"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-300 mb-1">
                  كود الخصم (Coupon Code):
                </label>
                <input
                  type="text"
                  value={appsConfig.offerCouponCode}
                  onChange={(e) => setAppsConfig({ ...appsConfig, offerCouponCode: e.target.value })}
                  placeholder="YAZAN2026"
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white uppercase placeholder-gray-500 focus:outline-none focus:border-lime-400"
                />
              </div>
            </div>

            {/* Preview of Offer Button */}
            <div className="pt-3 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <span className="block text-xs font-bold text-white">معاينة تأثير الزر عند تمرير الماوس فوقه (Hover):</span>
                <span className="text-[11px] text-gray-400">مرر الفأرة فوق الزر لمشاهدة حركة الأدراج العلوية والسفلية.</span>
              </div>
              <div className="py-4 px-8 bg-black/50 rounded-xl flex items-center justify-center">
                <DiscountOfferButton
                  topText={appsConfig.offerTopDrawerText}
                  bottomText={appsConfig.offerBottomDrawerText}
                  buttonText={appsConfig.offerText}
                  onClick={() => alert(`كوبون الخصم: ${appsConfig.offerCouponCode}`)}
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="px-6 py-2.5 bg-[#0066cc] hover:bg-[#0052a3] text-white text-xs font-bold rounded-xl shadow-lg shadow-[#0066cc]/20 flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              <span>حفظ التعديلات</span>
            </button>
          </div>
        </form>
      )}

      {/* Tab 1: Video Manager */}
      {activeSubTab === 'video' && (
        <form onSubmit={handleSaveVideoConfig} className="bg-[#111622] p-6 rounded-2xl border border-white/10 space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <h3 className="text-base font-black text-white flex items-center gap-2">
              <Video className="w-5 h-5 text-[#0066cc]" />
              <span>إعدادات الفيديو التعريفي ومحاور الدورة (الصفحة الرئيسية)</span>
            </h3>
            <label className="flex items-center gap-2 cursor-pointer text-xs text-gray-300">
              <input
                type="checkbox"
                checked={videoConfig.enabled && videoConfig.showInHero}
                onChange={(e) => setVideoConfig({ ...videoConfig, enabled: e.target.checked, showInHero: e.target.checked })}
                className="w-4 h-4 accent-[#0066cc] rounded"
              />
              <span>إظهار قسم الفيديو في أول الصفحة الرئيسية</span>
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs text-gray-400 font-bold mb-1.5">عنوان قسم الفيديو</label>
              <input
                type="text"
                value={videoConfig.title || ''}
                onChange={(e) => setVideoConfig({ ...videoConfig, title: e.target.value })}
                placeholder="مثال: مقدمة وشرح محاور دورات سوفت وير الموبايل"
                className="w-full bg-[#182032] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder:text-gray-600 focus:outline-none focus:border-[#0066cc]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs text-gray-400 font-bold mb-1.5">الوصف التوضيحي</label>
              <textarea
                value={videoConfig.subtitle || ''}
                onChange={(e) => setVideoConfig({ ...videoConfig, subtitle: e.target.value })}
                rows={2}
                placeholder="اكتب وصفاً مختصراً عما يشاهده المتدرب في هذا الفيديو..."
                className="w-full bg-[#182032] border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white placeholder:text-gray-600 focus:outline-none focus:border-[#0066cc]"
              />
            </div>

            <div>
              <label className="block text-xs text-gray-400 font-bold mb-1.5">طريقة إضافة الفيديو</label>
              <select
                value={videoConfig.sourceType}
                onChange={(e) => setVideoConfig({ ...videoConfig, sourceType: e.target.value as any })}
                className="w-full bg-[#182032] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#0066cc]"
              >
                <option value="upload">رفع فيديو من الجهاز مباشرة (MP4 / WebM)</option>
                <option value="youtube">رابط يوتيوب (YouTube Video / Embed)</option>
                <option value="url">رابط فيديو مباشر خارجي (Direct URL)</option>
              </select>
            </div>

            {videoConfig.sourceType === 'youtube' && (
              <div>
                <label className="block text-xs text-gray-400 font-bold mb-1.5">رابط يوتيوب</label>
                <input
                  type="text"
                  value={videoConfig.youtubeUrl || ''}
                  onChange={(e) => setVideoConfig({ ...videoConfig, youtubeUrl: e.target.value })}
                  placeholder="https://youtu.be/... أو https://youtube.com/watch?v=..."
                  className="w-full bg-[#182032] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder:text-gray-600 focus:outline-none focus:border-[#0066cc]"
                />
              </div>
            )}

            {videoConfig.sourceType === 'upload' && (
              <div>
                <label className="block text-xs text-gray-400 font-bold mb-1.5">اختر ملف الفيديو من جهازك</label>
                <div className="flex items-center gap-2">
                  <input
                    type="file"
                    accept="video/mp4,video/webm,video/ogg"
                    onChange={handleVideoFileUpload}
                    className="w-full text-xs text-gray-400 file:mr-0 file:ml-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-[#0066cc] file:text-white hover:file:bg-[#0052a3] cursor-pointer bg-[#182032] p-1.5 rounded-xl border border-white/10"
                  />
                  {videoConfig.videoData && (
                    <button
                      type="button"
                      onClick={() => setVideoConfig({ ...videoConfig, videoData: '' })}
                      className="px-2.5 py-2 bg-red-600/20 text-red-400 hover:bg-red-600/30 rounded-xl text-xs"
                      title="حذف الفيديو المرفوع"
                    >
                      حذف
                    </button>
                  )}
                </div>
              </div>
            )}

            {videoConfig.sourceType === 'url' && (
              <div>
                <label className="block text-xs text-gray-400 font-bold mb-1.5">رابط ملف الفيديو المباشر</label>
                <input
                  type="text"
                  value={videoConfig.videoData || ''}
                  onChange={(e) => setVideoConfig({ ...videoConfig, videoData: e.target.value })}
                  placeholder="https://example.com/video.mp4"
                  className="w-full bg-[#182032] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder:text-gray-600 focus:outline-none focus:border-[#0066cc]"
                />
              </div>
            )}
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
            <button
              type="submit"
              className="px-6 py-2.5 bg-[#0066cc] hover:bg-[#0052a3] text-white text-xs font-bold rounded-xl shadow-lg shadow-blue-500/20 flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              <span>حفظ وتحديث الفيديو</span>
            </button>
          </div>
        </form>
      )}

      {/* Tab 2: Dynamic Class Sections */}
      {activeSubTab === 'sections' && (
        <div className="bg-[#111622] p-6 rounded-2xl border border-white/10 space-y-6">
          <div className="border-b border-white/10 pb-4">
            <h3 className="text-base font-black text-white flex items-center gap-2">
              <Layers className="w-5 h-5 text-[#0066cc]" />
              <span>إدارة الشعب الدراسية ديناميكياً</span>
            </h3>
            <p className="text-xs text-gray-400 font-bold mt-1">
              أضف أي شعبة جديدة ترغب بها (مثل شعبة د، شعبة المسائية، شعبة VIP، شعبة السبت) وستظهر تلقائياً في قوائم تسجيل الطلاب وتأكيد الحضور الإلكتروني.
            </p>
          </div>

          {/* Add Section Form */}
          <form onSubmit={handleAddSection} className="flex flex-col sm:flex-row items-center gap-3">
            <input
              type="text"
              value={newSectionName}
              onChange={(e) => setNewSectionName(e.target.value)}
              placeholder="اكتب اسم الشعبة الجديدة (مثال: شعبة د، أو شعبة VIP)..."
              className="flex-1 bg-[#182032] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder:text-gray-600 focus:outline-none focus:border-[#0066cc]"
            />
            <button
              type="submit"
              className="w-full sm:w-auto px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 shadow-lg shadow-emerald-500/20"
            >
              <Plus className="w-4 h-4" />
              <span>إضافة شعبة جديدة</span>
            </button>
          </form>

          {/* Current Sections List */}
          <div className="space-y-3 pt-2">
            <h4 className="text-xs text-gray-400 font-bold">الشعب الدراسية النشطة حالياً:</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {sections.map((sec) => (
                <div
                  key={sec}
                  className="p-4 rounded-xl bg-[#182032] border border-white/10 flex items-center justify-between group hover:border-[#0066cc] transition-all"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-lg bg-[#0066cc]/20 border border-[#0066cc]/40 text-[#4da6ff] flex items-center justify-center text-xs font-black">
                      {sec.charAt(0)}
                    </span>
                    <span className="text-xs font-black text-white">{sec}</span>
                  </div>

                  <button
                    onClick={() => handleDeleteSection(sec)}
                    className="text-red-400 hover:text-red-300 p-1.5 rounded-lg hover:bg-white/5 opacity-80 group-hover:opacity-100 transition-all"
                    title="حذف هذه الشعبة"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Dynamic Links */}
      {activeSubTab === 'links' && (
        <div className="bg-[#111622] p-6 rounded-2xl border border-white/10 space-y-6">
          <div className="border-b border-white/10 pb-4">
            <h3 className="text-base font-black text-white flex items-center gap-2">
              <Link className="w-5 h-5 text-[#0066cc]" />
              <span>إدارة الروابط الخارجية ومجتمعات المتدربين</span>
            </h3>
            <p className="text-xs text-gray-400 font-bold mt-1">
              إضافة روابط خارجية مهمة مثل مجموعات التيليجرام، قنوات الواتساب، مجلدات السحابة لتحميل الرومات، وسيرفرات الدعم.
            </p>
          </div>

          {/* Add Link Form */}
          <form onSubmit={handleAddLink} className="p-4 rounded-xl bg-[#141b2c] border border-blue-500/20 space-y-3">
            <h4 className="text-xs font-black text-blue-400 flex items-center gap-1.5">
              <Plus className="w-3.5 h-3.5" />
              <span>إضافة رابط جديد</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <input
                  type="text"
                  value={linkTitle}
                  onChange={(e) => setLinkTitle(e.target.value)}
                  placeholder="عنوان الرابط (مثال: مجلد رومات شاومي السريع)..."
                  className="w-full bg-[#1b243b] border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder:text-gray-500 focus:outline-none focus:border-[#0066cc]"
                  required
                />
              </div>

              <div>
                <input
                  type="url"
                  value={linkUrl}
                  onChange={(e) => setLinkUrl(e.target.value)}
                  placeholder="الرابط (https://...)..."
                  className="w-full bg-[#1b243b] border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder:text-gray-500 focus:outline-none focus:border-[#0066cc]"
                  required
                />
              </div>

              <div>
                <select
                  value={linkCategory}
                  onChange={(e) => setLinkCategory(e.target.value as any)}
                  className="w-full bg-[#1b243b] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                >
                  <option value="whatsapp">واتساب (WhatsApp)</option>
                  <option value="telegram">تيليجرام (Telegram)</option>
                  <option value="cloud">سحابة تخزين (Cloud Drive)</option>
                  <option value="youtube">يوتيوب (YouTube)</option>
                  <option value="tool">أداة سوفت وير (Software Tool)</option>
                  <option value="other">رابط عام (Other)</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <input
                  type="text"
                  value={linkDesc}
                  onChange={(e) => setLinkDesc(e.target.value)}
                  placeholder="وصف مختصر للرابط والفائدة منه..."
                  className="w-full bg-[#1b243b] border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder:text-gray-500 focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end">
                <button
                  type="submit"
                  className="w-full px-4 py-2 bg-[#0066cc] hover:bg-[#0052a3] text-white text-xs font-bold rounded-xl transition-all"
                >
                  + إضافة الرابط
                </button>
              </div>
            </div>
          </form>

          {/* Links List */}
          <div className="space-y-3">
            {dynamicLinks.map((link) => (
              <div
                key={link.id}
                className="p-4 rounded-xl bg-[#182032] border border-white/10 flex items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black text-white">{link.title}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-white/10 text-gray-300 font-mono">
                      {link.category}
                    </span>
                  </div>
                  {link.description && <p className="text-[11px] text-gray-400 font-bold">{link.description}</p>}
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[11px] text-blue-400 hover:underline flex items-center gap-1 font-mono"
                  >
                    <span>{link.url}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                <button
                  onClick={() => handleDeleteLink(link.id)}
                  className="text-red-400 hover:text-red-300 p-1.5 rounded-lg hover:bg-white/5"
                  title="حذف الرابط"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: Security Shield Settings */}
      {activeSubTab === 'security' && (
        <div className="bg-[#111622] p-6 rounded-2xl border border-white/10 space-y-6">
          <div className="border-b border-white/10 pb-4">
            <h3 className="text-base font-black text-white flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-red-500" />
              <span>جدار الحماية السيبراني وردع محاولات كشف السورس كود</span>
            </h3>
            <p className="text-xs text-gray-400 font-bold mt-1">
              نظام أمني متقدم لمنع النقر بالزر الأيمن، حظر اختصارات الفحص (F12, Inspect, Ctrl+U)، وعرض شاشة القفل والردع التلقائي عند رصد أي محاولة عبث.
            </p>
          </div>

          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-[#182032] border border-white/10 flex items-center justify-between">
              <div>
                <h4 className="text-xs font-black text-white">منع النقر بالزر الأيمن واختصارات فحص الكود (F12 / Ctrl+Shift+I)</h4>
                <p className="text-[11px] text-gray-400 mt-0.5">
                  حظر النقر بالزر الأيمن ومنع عرض السورس كود المصدري للمتصفح لحماية حقوق الملكية الفكرية للمنصة.
                </p>
              </div>
              <input
                type="checkbox"
                checked={antiInspectEnabled}
                onChange={(e) => setAntiInspectEnabled(e.target.checked)}
                className="w-5 h-5 accent-red-600 rounded cursor-pointer"
              />
            </div>

            <div className="p-4 rounded-xl bg-[#182032] border border-white/10 flex items-center justify-between">
              <div>
                <h4 className="text-xs font-black text-white">تفعيل شاشة الردع والقفل الأمني (Cyber Threat Lockdown)</h4>
                <p className="text-[11px] text-gray-400 mt-0.5">
                  تجميد جلسة المهاجم فوراً وإظهار الإنذار الأحمر الترهيبي وتسجيل بصمة جهازه عند محاولة الاختراق أو حقن الأكواد الخبيثة.
                </p>
              </div>
              <input
                type="checkbox"
                checked={securityShieldEnabled}
                onChange={(e) => setSecurityShieldEnabled(e.target.checked)}
                className="w-5 h-5 accent-red-600 rounded cursor-pointer"
              />
            </div>

            <div className="p-4 rounded-xl bg-red-950/30 border border-red-500/20 text-xs text-red-300 space-y-1">
              <p className="font-black text-red-400">🛡️ ملاحظة أمنية للمشرف يزن السلاق:</p>
              <p className="text-[11px] leading-relaxed">
                في حال قمت بتجربة فحص الكود بنفسك وظهرت لك شاشة القفل، يمكنك استخدام كلمة المرور السرية الخاصة بالإدارة (<code>yaz@#5Y</code>) لفك القفل فوراً.
              </p>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={handleSaveSecurity}
                className="px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-xl shadow-lg shadow-red-600/20 flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                <span>حفظ إعدادات الحماية</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
