import React, { useState } from 'react';
import { SUPPORTED_BRANDS_CATALOG, BrandModelInfo } from '../data/coursesData';
import { PlatformCategory } from '../types';
import {
  Smartphone,
  Apple,
  Flame,
  Cpu,
  Layers,
  CheckCircle2,
  Wrench,
  Search,
  Zap,
  ShieldCheck,
  ChevronLeft
} from 'lucide-react';

interface SupportedDevicesShowcaseProps {
  onOpenCheckout: (courseId?: string) => void;
  selectedPlatform: PlatformCategory;
  onSelectPlatform: (p: PlatformCategory) => void;
}

export const SupportedDevicesShowcase: React.FC<SupportedDevicesShowcaseProps> = ({
  onOpenCheckout,
  selectedPlatform,
  onSelectPlatform
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeBrandIndex, setActiveBrandIndex] = useState<number | null>(null);

  const filteredBrands = SUPPORTED_BRANDS_CATALOG.filter(brand => {
    const matchesPlatform = selectedPlatform === 'all' || brand.category === selectedPlatform || (selectedPlatform === 'android' && brand.category !== 'ios');
    const matchesSearch =
      brand.brandName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      brand.brandArabic.includes(searchTerm) ||
      brand.popularModels.some(m => m.toLowerCase().includes(searchTerm.toLowerCase())) ||
      brand.cpuTypes.some(c => c.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesPlatform && matchesSearch;
  });

  const cpuArchitectures = [
    {
      name: 'Qualcomm Snapdragon',
      nameAr: 'كوالكوم سناب دراغون',
      desc: 'سلسلة 8 Gen 3 / 8 Gen 2 / 7+ / 6 / 4',
      badge: 'EDL Mode 9008 + Firehose Loader',
      color: '#e60012'
    },
    {
      name: 'MediaTek Dimensity & Helio',
      nameAr: 'ميدياتك ديمنسيتي وهيليو',
      desc: 'Dimensity 9300 / 8300 / Helio G99 / G85',
      badge: 'BROM Mode + Scatter Flash',
      color: '#0070ba'
    },
    {
      name: 'Apple Silicon (A & M Series)',
      nameAr: 'معالجات آبل السيليكونية',
      desc: 'A18 Pro / A17 Pro / A16 / A15 / M4 / M2',
      badge: 'DFU Mode + Panic Logs Engine',
      color: '#1d1d1f'
    },
    {
      name: 'Samsung Exynos',
      nameAr: 'سامسونج إكسينوس',
      desc: 'Exynos 2400 / 1480 / 1380 / 990',
      badge: 'Download Mode + Odin 4 Files',
      color: '#1428a0'
    },
    {
      name: 'Huawei Kirin',
      nameAr: 'هواوي كيرين',
      desc: 'Kirin 9000s / 9000 / 990 / 710',
      badge: 'USB COM 1.0 + HiSuite Recovery',
      color: '#cf0a2c'
    },
    {
      name: 'Unisoc / Spreadtrum',
      nameAr: 'يونيسوك سبريدترم',
      desc: 'Unisoc T606 / T616 / T612 / SC9863A',
      badge: 'SPD Diag + Upgrade Download Tool',
      color: '#00a389'
    }
  ];

  return (
    <section id="supported-devices" className="w-full bg-[#f5f5f7] py-14 px-4 sm:px-6 md:px-8 border-b border-[#e5e5ea] select-none">
      <div className="max-w-[1140px] mx-auto space-y-10">
        
        {/* Section Header */}
        <div className="text-center max-w-[840px] mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 bg-[#0066cc]/10 text-[#0066cc] border border-[#0066cc]/25 px-3 py-1 rounded-full text-[12px] font-bold">
            <Layers className="w-3.5 h-3.5" />
            <span>كتالوج الأجهزة والبراندات المشمولة في الدورة</span>
          </div>

          <h2 className="scroll-reveal edge-blur-x text-[26px] sm:text-[34px] font-bold text-[#1d1d1f] leading-tight">
            تغطية شاملة لجميع موديلات <span className="text-[#0066cc]">Android & iOS & HyperOS</span>
          </h2>
          
          <p className="text-[14px] sm:text-[16px] text-[#555555] font-bold leading-relaxed">
            تطبيق عملي مباشر على أكثر من 14 براند عالمي وأحدث المعالجات في السوق (كوالكوم، ميدياتك، أبل، إكسينوس، كيرين، ويونيسوك).
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-white p-4 rounded-2xl border border-[#e5e5ea] shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Platform Tabs */}
          <div className="flex items-center gap-1 bg-[#f5f5f7] p-1 rounded-xl w-full sm:w-auto border border-[#e5e5ea] overflow-x-auto">
            <button
              onClick={() => onSelectPlatform('all')}
              className={`px-3.5 py-1.5 rounded-lg text-[12px] font-bold transition-all whitespace-nowrap ${
                selectedPlatform === 'all'
                  ? 'bg-white text-[#1d1d1f] shadow-xs'
                  : 'text-[#666666] hover:text-[#1d1d1f]'
              }`}
            >
              جميع البراندات ({SUPPORTED_BRANDS_CATALOG.length})
            </button>
            <button
              onClick={() => onSelectPlatform('android')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-bold transition-all whitespace-nowrap ${
                selectedPlatform === 'android'
                  ? 'bg-[#3DDC84] text-[#003918] shadow-xs'
                  : 'text-[#666666] hover:text-[#1d1d1f]'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>Android</span>
            </button>
            <button
              onClick={() => onSelectPlatform('hyperos')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-bold transition-all whitespace-nowrap ${
                selectedPlatform === 'hyperos'
                  ? 'bg-[#ff6900] text-white shadow-xs'
                  : 'text-[#666666] hover:text-[#1d1d1f]'
              }`}
            >
              <Flame className="w-3.5 h-3.5" />
              <span>HyperOS</span>
            </button>
            <button
              onClick={() => onSelectPlatform('ios')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-bold transition-all whitespace-nowrap ${
                selectedPlatform === 'ios'
                  ? 'bg-[#1d1d1f] text-white shadow-xs'
                  : 'text-[#666666] hover:text-[#1d1d1f]'
              }`}
            >
              <Apple className="w-3.5 h-3.5" />
              <span>iOS & iPadOS</span>
            </button>
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-[#86868b] absolute right-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="ابحث عن براند أو موديل أو معالج..."
              className="w-full bg-[#f5f5f7] border border-[#e5e5ea] rounded-xl pr-9 pl-3 py-1.5 text-[13px] font-bold text-[#1d1d1f] placeholder:text-[#86868b] focus:outline-hidden focus:border-[#0066cc] focus:bg-white transition-all"
            />
          </div>

        </div>

        {/* Brands Display: Desktop Grid vs Mobile Compact Table */}
        
        {/* Desktop View (Grid Cards) - Unchanged */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredBrands.map((brand) => (
            <div
              key={brand.brandName}
              className="bg-white rounded-2xl border border-[#e5e5ea] p-5 shadow-xs hover:shadow-md transition-all space-y-4 flex flex-col justify-between"
            >
              <div>
                {/* Brand Header */}
                <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#f0f0f2]">
                  <div>
                    <span className="text-[11px] font-bold text-[#0066cc] block mb-0.5">
                      {brand.brandName}
                    </span>
                    <h3 className="text-[17px] font-bold text-[#1d1d1f]">
                      {brand.brandArabic}
                    </h3>
                  </div>
                  <span
                    className="px-2.5 py-0.5 rounded-full text-[11px] font-bold text-white uppercase tracking-wider shrink-0"
                    style={{ backgroundColor: brand.badgeColor }}
                  >
                    {brand.category}
                  </span>
                </div>

                {/* Popular Models List */}
                <div className="mt-3 space-y-1.5">
                  <span className="text-[11px] font-bold text-[#86868b] block">أبرز الموديلات المشمولة:</span>
                  <div className="space-y-1">
                    {brand.popularModels.map((model, mIdx) => (
                      <div key={mIdx} className="flex items-center gap-1.5 text-[12px] font-bold text-[#333333]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#30d158] shrink-0" />
                        <span className="truncate">{model}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Supported CPUs & Tools */}
                <div className="mt-3 pt-3 border-t border-[#f5f5f7] space-y-2">
                  <div className="text-[11px] font-bold text-[#555555]">
                    <span className="text-[#86868b]">المعالجات المدعومة: </span>
                    <span className="text-[#1d1d1f]">{brand.cpuTypes.join(' • ')}</span>
                  </div>

                  <div className="text-[11px] font-bold text-[#555555]">
                    <span className="text-[#86868b]">أدوات الفلاش: </span>
                    <span className="text-[#0066cc]">{brand.keyTools.join(' • ')}</span>
                  </div>
                </div>
              </div>

              {/* Special Features Footnote */}
              <div className="bg-[#f5f5f7] p-2.5 rounded-xl border border-[#e5e5ea] text-[11px] font-bold text-[#444444] flex items-start gap-1.5">
                <Zap className="w-3.5 h-3.5 text-[#ff9f0a] shrink-0 mt-0.5" />
                <span>{brand.specialFeatures}</span>
              </div>

            </div>
          ))}
        </div>

        {/* Mobile View: Clean Compact Structured Table (Eliminates Endless Scrolling) */}
        <div className="block md:hidden bg-white rounded-2xl border border-[#e5e5ea] shadow-sm overflow-hidden">
          <div className="p-3 bg-[#1c1c1e] text-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#2997ff]" />
              <span className="text-[12px] font-bold">جدول الأجهزة والبراندات ({filteredBrands.length} براند)</span>
            </div>
            <span className="text-[10px] bg-[#30d158]/20 text-[#30d158] px-2 py-0.5 rounded-full font-bold">
              عرض مدمج للجوال
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-right text-[11px] border-collapse min-w-[500px]">
              <thead>
                <tr className="bg-[#f5f5f7] text-[#555555] font-bold border-b border-[#e5e5ea]">
                  <th className="py-2.5 px-3">البراند والنظام</th>
                  <th className="py-2.5 px-3">أبرز الموديلات</th>
                  <th className="py-2.5 px-3">المعالجات والأدوات</th>
                  <th className="py-2.5 px-3">أوضاع الفلاش والإنعاش</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e5e5ea]">
                {filteredBrands.map((brand, idx) => (
                  <tr key={brand.brandName} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#fafafa]'}>
                    
                    {/* Brand & Category */}
                    <td className="py-2.5 px-3 align-top">
                      <div className="font-extrabold text-[#1d1d1f] text-[12px]">{brand.brandArabic}</div>
                      <div className="text-[10px] text-[#0066cc] font-bold">{brand.brandName}</div>
                      <span
                        className="inline-block mt-1 px-1.5 py-0.2 rounded text-[9px] font-bold text-white uppercase"
                        style={{ backgroundColor: brand.badgeColor }}
                      >
                        {brand.category}
                      </span>
                    </td>

                    {/* Models */}
                    <td className="py-2.5 px-3 align-top">
                      <div className="space-y-0.5">
                        {brand.popularModels.map((model, mIdx) => (
                          <div key={mIdx} className="text-[#333333] font-bold text-[10.5px] flex items-center gap-1">
                            <span className="text-[#30d158] font-bold">✓</span>
                            <span>{model}</span>
                          </div>
                        ))}
                      </div>
                    </td>

                    {/* CPUs & Tools */}
                    <td className="py-2.5 px-3 align-top">
                      <div className="text-[#555555] font-bold leading-tight mb-1">
                        <span className="text-[#86868b] text-[10px]">المعالج: </span>
                        <span className="text-[#1d1d1f]">{brand.cpuTypes.join(' • ')}</span>
                      </div>
                      <div className="text-[#0066cc] font-bold text-[10px]">
                        <span className="text-[#86868b]">الأداة: </span>
                        <span>{brand.keyTools.join(' • ')}</span>
                      </div>
                    </td>

                    {/* Modes & Features */}
                    <td className="py-2.5 px-3 align-top">
                      <div className="bg-[#f0f0f2] p-1.5 rounded-lg text-[#333333] font-bold text-[10px] leading-snug">
                        {brand.specialFeatures}
                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-2 bg-[#f8f9fa] border-t border-[#e5e5ea] text-center text-[10px] text-[#86868b] font-bold">
            اسحب الجدول أفقياً ⟵ لمشاهدة كافة التفاصيل والأدوات
          </div>
        </div>

        {/* 6 Core SoC Architectures Covered */}
        <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 border border-[#e5e5ea] shadow-xs space-y-4 sm:space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-4 pb-3 sm:pb-4 border-b border-[#f0f0f2]">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 bg-[#ff9f0a]/10 text-[#c27800] px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold">
                <Cpu className="w-3.5 h-3.5" />
                <span>معماريات المعالجات العالمية (SoC Architecture)</span>
              </div>
              <h3 className="text-[17px] sm:text-[20px] font-bold text-[#1d1d1f]">
                التعامل المباشر مع جميع المعالجات وطرق الفلاش
              </h3>
            </div>
            <span className="text-[11px] sm:text-[12px] text-[#86868b] font-bold">
              6 معماريات رئيسية مغطاة
            </span>
          </div>

          {/* Desktop Grid for SoC */}
          <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {cpuArchitectures.map((cpu, idx) => (
              <div key={idx} className="bg-[#fbfbfd] border border-[#e5e5ea] p-4 rounded-2xl space-y-2 hover:border-[#0066cc] transition-all">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-[14px] font-bold text-[#1d1d1f]">{cpu.nameAr}</h4>
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: cpu.color }} />
                </div>
                <div className="text-[12px] text-[#0066cc] font-bold">{cpu.name}</div>
                <p className="text-[11px] text-[#555555] font-bold">{cpu.desc}</p>
                <div className="bg-white px-2.5 py-1 rounded-lg border border-[#e5e5ea] text-[11px] font-bold text-[#1d1d1f] inline-block">
                  ⚡ {cpu.badge}
                </div>
              </div>
            ))}
          </div>

          {/* Mobile Compact SoC Table */}
          <div className="block sm:hidden overflow-hidden rounded-xl border border-[#e5e5ea]">
            <table className="w-full text-right text-[11px]">
              <thead>
                <tr className="bg-[#f5f5f7] text-[#555555] font-bold border-b border-[#e5e5ea]">
                  <th className="py-2 px-2.5">المعالج</th>
                  <th className="py-2 px-2.5">السلسلة</th>
                  <th className="py-2 px-2.5">وضع الفلاش</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e5e5ea]">
                {cpuArchitectures.map((cpu, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#fafafa]'}>
                    <td className="py-2 px-2.5 font-bold text-[#1d1d1f]">
                      <div className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: cpu.color }} />
                        <span>{cpu.nameAr}</span>
                      </div>
                      <span className="text-[9px] text-[#0066cc] block">{cpu.name}</span>
                    </td>
                    <td className="py-2 px-2.5 text-[#555555] font-bold text-[10px]">{cpu.desc}</td>
                    <td className="py-2 px-2.5 text-[#ff9f0a] font-bold text-[10px]">⚡ {cpu.badge}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick CTA Banner */}
        <div className="bg-gradient-to-r from-[#1d1d1f] to-[#2c2c2e] text-white p-6 sm:p-8 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center sm:text-right">
            <h3 className="text-[20px] sm:text-[22px] font-bold">
              جاهز لاحتراف صيانة برمجيات جميع هذه الأجهزة؟
            </h3>
            <p className="text-[13px] text-[#a1a1a6] font-bold">
              سجل الآن في الدورة التدريبية الشاملة (45 ساعة • 18 محاضرة) واحصل على المنهج الكامل وأدوات الفلاش مجاناً.
            </p>
          </div>

          <button
            onClick={() => onOpenCheckout('comprehensive')}
            className="bg-[#0066cc] hover:bg-[#0071e3] text-white text-[14px] font-bold px-6 py-3 rounded-full transition-all apple-btn-active shrink-0 flex items-center gap-2 shadow-lg"
          >
            <span>التسجيل في الدورة الشاملة</span>
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
