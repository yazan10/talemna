import React from 'react';
import { Check, X, ArrowLeft, Star, Smartphone, Apple } from 'lucide-react';
import { CourseTier, CurrencyCode } from '../types';
import { formatPrice } from './CurrencyConverter';

interface ComparisonMatrixProps {
  onOpenCheckout: (trackId: CourseTier) => void;
  currentCurrency: CurrencyCode;
}

export const CourseComparisonMatrix: React.FC<ComparisonMatrixProps> = ({
  onOpenCheckout,
  currentCurrency,
}) => {
  const begPrice = formatPrice(49, currentCurrency);
  const advPrice = formatPrice(89, currentCurrency);
  const compPrice = formatPrice(119, currentCurrency);

  const features = [
    {
      category: 'التأسيس والمفاهيم الأساسية',
      items: [
        { name: 'معمارية المعالجات (Qualcomm / MTK / Exynos / Unisoc / Apple)', beg: true, adv: false, comp: true },
        { name: 'حل تعارض وتثبيت جميع حزم التعريفات USB Drivers', beg: true, adv: false, comp: true },
        { name: 'أوضاع التشغيل (Download / Fastboot / Recovery / DFU / EDL)', beg: true, adv: false, comp: true },
        { name: 'أوامر ADB & Fastboot المتقدمة وقراءة بيانات الهاتف', beg: true, adv: false, comp: true },
      ]
    },
    {
      category: 'التفليش الرسمي وحل مشاكل البوتلوب',
      items: [
        { name: 'تفليش سامسونج الرسمي 4 ملفات (Odin 3.14)', beg: true, adv: false, comp: true },
        { name: 'تفليش هواتف شاومي وريدمي الرسمي (Mi Flash)', beg: true, adv: false, comp: true },
        { name: 'تفليش أجهزة آبل (iOS / iPhone / iPad) عبر 3uTools & iTunes', beg: true, adv: false, comp: true },
        { name: 'حل مشاكل التعليق على الشعار وإعادة التشغيل Bootloop', beg: true, adv: true, comp: true },
      ]
    },
    {
      category: 'البوكسات وتخطي الحمايات وإصلاح الشبكة',
      items: [
        { name: 'شرح شامل لبرنامج UnlockTool الرقمي', beg: false, adv: true, comp: true },
        { name: 'شرح بوكس Chimera Tool و EFT Pro و Pandora', beg: false, adv: true, comp: true },
        { name: 'تخطي حماية حساب جوجل (FRP) لأحدث حمايات 2026', beg: 'طرق مجانية فقط', adv: 'جميع الثغرات والبوكسات', comp: 'شامل كامل' },
        { name: 'نقاط التيست بوينت (Test Point) ووضع EDL 9008', beg: false, adv: true, comp: true },
        { name: 'إصلاح السيريال والبيسباند (IMEI Null / Baseband Unknown / QCN)', beg: false, adv: true, comp: true },
        { name: 'تخطي وإزالة حسابات شاومي Mi Account العنيدة', beg: false, adv: true, comp: true },
        { name: 'حمايات الشركات والتقسيط (MDM / Knox Guard / PayJoy)', beg: false, adv: true, comp: true },
      ]
    },
    {
      category: 'الملحقات والدعم الفني الحصري',
      items: [
        { name: 'قروب الدعم الفني VIP عبر واتساب للإجابة اليومية', beg: false, adv: false, comp: true },
        { name: 'سيرفر الأكاديمية الخاص لتحميل الفلاشات وملفات Dump النادرة', beg: false, adv: false, comp: true },
        { name: 'تحديثات مجانية دورية مستمرة مع كل إصدار جديد', beg: false, adv: false, comp: true },
        { name: 'شهادة إتمام تدريب معتمدة مع كود QR للتحقق', beg: false, adv: true, comp: true },
      ]
    }
  ];

  return (
    <section id="comparison" className="w-full bg-[#ffffff] py-16 md:py-24 border-b border-[#e0e0e0] select-none">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8">
        
        {/* Heading */}
        <div className="text-center max-w-[850px] mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-[#f5f5f7] border border-[#e0e0e0] text-[#0066cc] text-[13px] font-bold px-3.5 py-1 rounded-full mb-3">
            <span>مقارنة شفافة وشاملة</span>
          </div>
          <h2 className="text-[30px] sm:text-[40px] font-bold text-[#1d1d1f] tracking-tight mb-3">
            قارن بين المسارات التدريبية واختر الأنسب لطموحك
          </h2>
          <p className="text-[16px] sm:text-[18px] text-[#555555] font-bold leading-relaxed">
            جميع الدورات تقدم تطبيقات عملية دقيقة على أجهزة أندرويد و iOS حقيقية.
          </p>
        </div>

        {/* Comparison Table Container */}
        <div className="overflow-x-auto">
          <div className="min-w-[750px] bg-[#ffffff] border border-[#e0e0e0] rounded-[24px] overflow-hidden apple-product-shadow">
            
            {/* Table Header Row */}
            <div className="grid grid-cols-12 bg-[#f5f5f7] border-b border-[#e0e0e0] p-4 text-center items-center font-bold">
              <div className="col-span-5 text-right pr-4 text-[15px] text-[#1d1d1f]">
                المعايير والميزات البرمجية
              </div>

              <div className="col-span-2 p-2">
                <div className="text-[14px] text-[#1d1d1f]">دورة المبتدئين</div>
                <div className="text-[18px] text-[#0066cc] font-bold mt-0.5">{begPrice.formatted}</div>
              </div>

              <div className="col-span-2 p-2">
                <div className="text-[14px] text-[#1d1d1f]">الدورة المتقدمة</div>
                <div className="text-[18px] text-[#0066cc] font-bold mt-0.5">{advPrice.formatted}</div>
              </div>

              <div className="col-span-3 p-2 bg-[#1d1d1f] text-white rounded-[16px] shadow-sm">
                <div className="text-[11px] text-[#ff9f0a] font-bold flex items-center justify-center gap-1">
                  <Star className="w-3 h-3 fill-current" />
                  <span>الباقة الشاملة VIP</span>
                </div>
                <div className="text-[20px] text-white font-bold">{compPrice.formatted}</div>
              </div>
            </div>

            {/* Feature Categories & Rows */}
            <div className="divide-y divide-[#eeeeee]">
              {features.map((cat, catIdx) => (
                <React.Fragment key={catIdx}>
                  {/* Category Title */}
                  <div className="bg-[#fafafc] px-6 py-2.5 text-[13px] font-bold text-[#0066cc] border-t border-b border-[#e0e0e0]">
                    {cat.category}
                  </div>

                  {/* Rows */}
                  {cat.items.map((item, itemIdx) => (
                    <div
                      key={itemIdx}
                      className="grid grid-cols-12 p-3.5 text-center items-center text-[13px] hover:bg-[#f9f9fb] transition-colors"
                    >
                      <div className="col-span-5 text-right pr-4 font-bold text-[#333333]">
                        {item.name}
                      </div>

                      {/* Beginner Col */}
                      <div className="col-span-2 flex items-center justify-center">
                        {typeof item.beg === 'boolean' ? (
                          item.beg ? (
                            <Check className="w-5 h-5 text-emerald-600" />
                          ) : (
                            <X className="w-4 h-4 text-[#d2d2d7]" />
                          )
                        ) : (
                          <span className="text-[11px] font-bold text-[#7a7a7a]">{item.beg}</span>
                        )}
                      </div>

                      {/* Advanced Col */}
                      <div className="col-span-2 flex items-center justify-center">
                        {typeof item.adv === 'boolean' ? (
                          item.adv ? (
                            <Check className="w-5 h-5 text-emerald-600" />
                          ) : (
                            <X className="w-4 h-4 text-[#d2d2d7]" />
                          )
                        ) : (
                          <span className="text-[11px] font-bold text-[#0066cc]">{item.adv}</span>
                        )}
                      </div>

                      {/* Comprehensive Col */}
                      <div className="col-span-3 flex items-center justify-center bg-[#f0f7ff]/50 py-1 rounded-[10px]">
                        {typeof item.comp === 'boolean' ? (
                          item.comp ? (
                            <div className="w-6 h-6 rounded-full bg-[#0066cc] text-white flex items-center justify-center">
                              <Check className="w-4 h-4" />
                            </div>
                          ) : (
                            <X className="w-4 h-4 text-[#d2d2d7]" />
                          )
                        ) : (
                          <span className="text-[12px] font-bold text-[#0066cc]">{item.comp}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </React.Fragment>
              ))}
            </div>

            {/* Bottom Actions Row */}
            <div className="grid grid-cols-12 bg-[#f5f5f7] border-t border-[#e0e0e0] p-4 text-center items-center">
              <div className="col-span-5 text-right pr-4 font-bold text-[#7a7a7a] text-[13px]">
                احجز مقعدك وابدأ التعلم الآن:
              </div>

              <div className="col-span-2 px-2">
                <button
                  onClick={() => onOpenCheckout('beginner')}
                  className="w-full bg-[#ffffff] hover:bg-[#1d1d1f] hover:text-white text-[#1d1d1f] border border-[#d2d2d7] text-[12px] font-bold py-2 rounded-full transition-all apple-btn-active"
                >
                  حجز ({begPrice.formatted})
                </button>
              </div>

              <div className="col-span-2 px-2">
                <button
                  onClick={() => onOpenCheckout('advanced')}
                  className="w-full bg-[#ffffff] hover:bg-[#1d1d1f] hover:text-white text-[#1d1d1f] border border-[#d2d2d7] text-[12px] font-bold py-2 rounded-full transition-all apple-btn-active"
                >
                  حجز ({advPrice.formatted})
                </button>
              </div>

              <div className="col-span-3 px-2">
                <button
                  onClick={() => onOpenCheckout('comprehensive')}
                  className="w-full bg-[#0066cc] hover:bg-[#0071e3] text-white text-[13px] font-bold py-2 rounded-full transition-all apple-btn-active shadow-sm flex items-center justify-center gap-1"
                >
                  <span>شراء الباقة ({compPrice.formatted})</span>
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
