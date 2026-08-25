import React, { useState } from 'react';
import { Check, X, ArrowLeft, Star, Smartphone, Apple, ShieldCheck, Server, Signal } from 'lucide-react';
import { CourseTier, CurrencyCode } from '../types';
import { COURSES } from '../data/coursesData';
import { formatPrice } from './CurrencyConverter';

interface ComparisonMatrixProps {
  onOpenCheckout: (trackId: CourseTier) => void;
  currentCurrency: CurrencyCode;
}

export const CourseComparisonMatrix: React.FC<ComparisonMatrixProps> = ({
  onOpenCheckout,
  currentCurrency,
}) => {
  const fundCourse = COURSES.find(c => c.id === 'fundamentals') || COURSES[1];
  const compCourse = COURSES.find(c => c.id === 'comprehensive') || COURSES[0];
  const netCourse = COURSES.find(c => c.id === 'network-unlock');
  const mdmCourse = COURSES.find(c => c.id === 'mdm-unlock');
  const serverCourse = COURSES.find(c => c.id === 'server-unlock');

  const fundPrice = formatPrice(fundCourse.price, currentCurrency);
  const compPrice = formatPrice(compCourse.price, currentCurrency);
  const netPrice = formatPrice(netCourse?.price || 700, currentCurrency);
  const mdmPrice = formatPrice(mdmCourse?.price || 1300, currentCurrency);
  const serverPrice = formatPrice(serverCourse?.price || 280, currentCurrency);

  const features = [
    {
      category: '1. التأسيس والمفاهيم الأساسية',
      items: [
        { name: 'التفرقة القاطعة بين أعطال الهاردوير والسوفت وير', fund: true, comp: true, net: false, mdm: false, server: false },
        { name: 'تثبيت وحل تعارض تعريفات USB Drivers لجميع المعالجات', fund: true, comp: true, net: true, mdm: true, server: true },
        { name: 'أوضاع التشغيل (DFU, Recovery, Fastboot, Download, EDL)', fund: true, comp: true, net: true, mdm: true, server: true },
        { name: 'النسخ الاحتياطي وإدارة الذاكرة والتخزين', fund: true, comp: true, net: false, mdm: true, server: false },
      ]
    },
    {
      category: '2. التفليش الرسمي والإنعاش البرمجي',
      items: [
        { name: 'تفليش رسمي لـ 14+ براند (سامسونج، شاومي، آبل...)', fund: '3 براندات', comp: '14+ براند', net: false, mdm: false, server: false },
        { name: 'إنعاش الأجهزة الميتة كلياً (Hard Brick) بالتيست بوينت والفايرهاوس', fund: false, comp: true, net: false, mdm: false, server: false },
        { name: 'فك حظر البوت لودر Bootloader Unlocking الرسمي وغير الرسمي', fund: false, comp: true, net: false, mdm: true, server: true },
        { name: 'إصلاح السيريال ومشاكل البيسباند (IMEI Null / Baseband Unknown)', fund: false, comp: true, net: true, mdm: false, server: true },
      ]
    },
    {
      category: '3. فك الأقفال والحمايات المتقدمة',
      items: [
        { name: 'فك حماية حساب جوجل (FRP) لجميع الحمايات', fund: false, comp: true, net: false, mdm: false, server: true },
        { name: 'فك قفل الشبكة Carrier SIM Lock ورموز NCK/MCK', fund: false, comp: 'أساسيات', net: 'تخصص شامل', mdm: false, server: 'عبر السيرفر' },
        { name: 'حذف وتجاوز قفل إدارة الشركات (MDM) بالحلول الثلاثية', fund: false, comp: 'مسار التجاوز', net: false, mdm: 'الحلول الثلاثية الشاملة', server: 'عبر السيرفر' },
        { name: 'التعامل مع السيرفرات الرسمية والمسربة والأرصدة Tokens', fund: false, comp: 'نظرة عامة', net: true, mdm: true, server: 'تطبيق عملي 100%' },
      ]
    },
    {
      category: '4. الملحقات والدعم والشهادات',
      items: [
        { name: 'الساعات التدريبية والمحاضرات', fund: '12 ساعة (6 محاضرات)', comp: '45 ساعة (18 محاضرة)', net: '8 ساعات (4 أيام)', mdm: '15 ساعة (5 أيام)', server: '3 ساعات (يومان)' },
        { name: 'شهادة إتمام معتمدة بكود تسلسلي و QR للتحقق', fund: true, comp: true, net: true, mdm: true, server: 'بدون شهادة (عملي بحت)' },
        { name: 'المتابعة المباشرة مع المدرب يزن سلاق ومكتبة الفلاشات', fund: true, comp: true, net: true, mdm: true, server: true },
      ]
    }
  ];

  return (
    <section id="comparison" className="w-full bg-[#ffffff] py-12 md:py-20 border-b border-[#e0e0e0] select-none">
      <div className="max-w-[1320px] mx-auto px-3 sm:px-6 md:px-8">
        
        {/* Heading */}
        <div className="text-center max-w-[850px] mx-auto mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 bg-[#f5f5f7] border border-[#e0e0e0] text-[#0066cc] text-[12px] sm:text-[13px] font-bold px-3.5 py-1 rounded-full mb-3">
            <span>مقارنة شفافة وشاملة لجميع الدورات</span>
          </div>
          <h2 className="text-[26px] sm:text-[38px] font-bold text-[#1d1d1f] tracking-tight mb-2 sm:mb-3">
            قارن بين الدورات التدريبية الـ 5 واختر ما يناسبك
          </h2>
          <p className="text-[13px] sm:text-[16px] text-[#555555] font-bold leading-relaxed">
            جميع الدورات تقدم تدريباً عملياً وتطبيقياً حياً مع المحاضر يزن سلاق.
          </p>
        </div>

        {/* Comparison Table Container */}
        <div className="overflow-x-auto rounded-2xl sm:rounded-[24px] border border-[#e0e0e0] apple-product-shadow">
          <div className="min-w-[980px] bg-[#ffffff]">
            
            {/* Table Header Row */}
            <div className="grid grid-cols-12 bg-[#f5f5f7] border-b border-[#e0e0e0] p-3 sm:p-4 text-center items-center font-bold">
              <div className="col-span-3 text-right pr-3 text-[13px] sm:text-[14px] text-[#1d1d1f]">
                المعايير والميزات التدريبية
              </div>

              {/* Course 1: Fundamentals */}
              <div className="col-span-2 p-1.5 sm:p-2">
                <div className="text-[11.5px] sm:text-[12.5px] text-[#1d1d1f]">1. الأساسيات</div>
                <div className="text-[14px] sm:text-[16px] text-[#0066cc] font-extrabold mt-0.5">{fundPrice.formatted}</div>
                <div className="text-[9.5px] text-[#7a7a7a]">12 ساعة</div>
              </div>

              {/* Course 2: Comprehensive */}
              <div className="col-span-3 p-2 bg-[#1d1d1f] text-white rounded-[14px] shadow-sm">
                <div className="text-[10px] text-[#ff9f0a] font-bold flex items-center justify-center gap-1">
                  <Star className="w-3 h-3 fill-current" />
                  <span>2. الشاملة المتكاملة ⭐</span>
                </div>
                <div className="text-[16px] sm:text-[18px] text-[#30d158] font-extrabold mt-0.5">{compPrice.formatted}</div>
                <div className="text-[9.5px] text-[#d2d2d7]">45 ساعة • 14+ براند</div>
              </div>

              {/* Course 3: Network Unlock */}
              <div className="col-span-1 p-1 sm:p-1.5">
                <div className="text-[10.5px] sm:text-[11px] text-[#1d1d1f]">3. الشبكات</div>
                <div className="text-[12px] sm:text-[13.5px] text-[#0066cc] font-extrabold mt-0.5">{netPrice.formatted}</div>
                <div className="text-[9px] text-[#7a7a7a]">8 ساعات</div>
              </div>

              {/* Course 4: MDM Unlock */}
              <div className="col-span-1.5 p-1 sm:p-1.5">
                <div className="text-[10.5px] sm:text-[11px] text-[#1d1d1f]">4. قفل MDM</div>
                <div className="text-[12px] sm:text-[13.5px] text-[#7e22ce] font-extrabold mt-0.5">{mdmPrice.formatted}</div>
                <div className="text-[9px] text-[#7a7a7a]">15 ساعة</div>
              </div>

              {/* Course 5: Server Unlock */}
              <div className="col-span-1.5 p-1 sm:p-1.5">
                <div className="text-[10.5px] sm:text-[11px] text-[#1d1d1f]">5. السيرفرات</div>
                <div className="text-[12px] sm:text-[13.5px] text-[#0284c7] font-extrabold mt-0.5">{serverPrice.formatted}</div>
                <div className="text-[9px] text-[#7a7a7a]">يومان عملي</div>
              </div>
            </div>

            {/* Feature Categories & Rows */}
            <div className="divide-y divide-[#eeeeee]">
              {features.map((cat, catIdx) => (
                <React.Fragment key={catIdx}>
                  {/* Category Title */}
                  <div className="bg-[#fafafc] px-4 sm:px-6 py-2 text-[12px] sm:text-[12.5px] font-bold text-[#0066cc] border-t border-b border-[#e0e0e0] text-right">
                    {cat.category}
                  </div>

                  {/* Rows */}
                  {cat.items.map((item, itemIdx) => (
                    <div
                      key={itemIdx}
                      className="grid grid-cols-12 p-2.5 sm:p-3 text-center items-center text-[12px] sm:text-[12.5px] hover:bg-[#f9f9fb] transition-colors"
                    >
                      <div className="col-span-3 text-right pr-3 font-bold text-[#333333] leading-snug">
                        {item.name}
                      </div>

                      {/* Fundamentals */}
                      <div className="col-span-2 flex items-center justify-center">
                        {typeof item.fund === 'boolean' ? (
                          item.fund ? <Check className="w-4 h-4 text-emerald-600" /> : <X className="w-3.5 h-3.5 text-[#d2d2d7]" />
                        ) : (
                          <span className="text-[10.5px] font-bold text-[#555555]">{item.fund}</span>
                        )}
                      </div>

                      {/* Comprehensive */}
                      <div className="col-span-3 flex items-center justify-center bg-[#f0f7ff]/60 py-1 rounded-lg">
                        {typeof item.comp === 'boolean' ? (
                          item.comp ? (
                            <div className="w-5 h-5 rounded-full bg-[#0066cc] text-white flex items-center justify-center">
                              <Check className="w-3.5 h-3.5" />
                            </div>
                          ) : (
                            <X className="w-3.5 h-3.5 text-[#d2d2d7]" />
                          )
                        ) : (
                          <span className="text-[11px] font-bold text-[#0066cc]">{item.comp}</span>
                        )}
                      </div>

                      {/* Network */}
                      <div className="col-span-1 flex items-center justify-center">
                        {typeof item.net === 'boolean' ? (
                          item.net ? <Check className="w-4 h-4 text-emerald-600" /> : <X className="w-3.5 h-3.5 text-[#d2d2d7]" />
                        ) : (
                          <span className="text-[10px] font-bold text-[#0066cc]">{item.net}</span>
                        )}
                      </div>

                      {/* MDM */}
                      <div className="col-span-1.5 flex items-center justify-center">
                        {typeof item.mdm === 'boolean' ? (
                          item.mdm ? <Check className="w-4 h-4 text-[#7e22ce]" /> : <X className="w-3.5 h-3.5 text-[#d2d2d7]" />
                        ) : (
                          <span className="text-[10px] font-bold text-[#7e22ce]">{item.mdm}</span>
                        )}
                      </div>

                      {/* Server */}
                      <div className="col-span-1.5 flex items-center justify-center">
                        {typeof item.server === 'boolean' ? (
                          item.server ? <Check className="w-4 h-4 text-[#0284c7]" /> : <X className="w-3.5 h-3.5 text-[#d2d2d7]" />
                        ) : (
                          <span className="text-[10px] font-bold text-[#0284c7]">{item.server}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </React.Fragment>
              ))}
            </div>

            {/* Bottom Actions Row */}
            <div className="grid grid-cols-12 bg-[#f5f5f7] border-t border-[#e0e0e0] p-3 sm:p-4 text-center items-center gap-1.5">
              <div className="col-span-3 text-right pr-3 font-bold text-[#7a7a7a] text-[11.5px] sm:text-[12px]">
                احجز مقعدك الآن:
              </div>

              <div className="col-span-2 px-1">
                <button
                  onClick={() => onOpenCheckout('fundamentals')}
                  className="w-full bg-[#ffffff] hover:bg-[#0066cc] hover:text-white text-[#1d1d1f] border border-[#d2d2d7] text-[11px] font-bold py-1.5 px-2 rounded-full transition-all apple-btn-active"
                >
                  حجز الأساسيات
                </button>
              </div>

              <div className="col-span-3 px-1">
                <button
                  onClick={() => onOpenCheckout('comprehensive')}
                  className="w-full bg-[#0066cc] hover:bg-[#0071e3] text-white text-[11.5px] font-bold py-2 px-2.5 rounded-full transition-all apple-btn-active shadow-sm flex items-center justify-center gap-1"
                >
                  <span>شراء الشاملة ({compPrice.formatted})</span>
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="col-span-1 px-0.5">
                <button
                  onClick={() => onOpenCheckout('network-unlock')}
                  className="w-full bg-[#ffffff] hover:bg-[#0a2540] hover:text-white text-[#1d1d1f] border border-[#d2d2d7] text-[10px] font-bold py-1.5 rounded-full transition-all apple-btn-active"
                >
                  الشبكات
                </button>
              </div>

              <div className="col-span-1.5 px-0.5">
                <button
                  onClick={() => onOpenCheckout('mdm-unlock')}
                  className="w-full bg-[#ffffff] hover:bg-[#7e22ce] hover:text-white text-[#7e22ce] border border-[#a855f7]/50 text-[10px] font-bold py-1.5 rounded-full transition-all apple-btn-active"
                >
                  حجز MDM
                </button>
              </div>

              <div className="col-span-1.5 px-0.5">
                <button
                  onClick={() => onOpenCheckout('server-unlock')}
                  className="w-full bg-[#ffffff] hover:bg-[#0284c7] hover:text-white text-[#0284c7] border border-[#38bdf8]/50 text-[10px] font-bold py-1.5 rounded-full transition-all apple-btn-active"
                >
                  حجز السيرفرات
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
