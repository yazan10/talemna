import React from 'react';
import { Users, GraduationCap, Wrench, Star, ShieldCheck } from 'lucide-react';
import { localDb } from '../db/localDatabase';

export const StatsCounterSection: React.FC = () => {
  const stats = localDb.getStats();

  return (
    <section className="w-full bg-[#111112] text-white py-10 md:py-14 border-b border-[#2c2c2e] select-none relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[200px] bg-[#0066cc]/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[1140px] mx-auto px-4 md:px-8 relative z-10">
        
        {/* Banner Tag */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-[#242426]">
          <div className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span className="text-[13px] font-bold text-[#e0e0e0]">
              بيانات ومؤشرات التدريب المباشر لمنصة تعليمنا
            </span>
          </div>

          <div className="flex items-center gap-2 text-[12px] text-[#2997ff] bg-[#0066cc]/15 px-3 py-1 rounded-full border border-[#0066cc]/30">
            <ShieldCheck className="w-3.5 h-3.5 text-[#2997ff]" />
            <span>تدريب عملي على أجهزة حقيقية • 12 ساعة تدريبية</span>
          </div>
        </div>

        {/* 4 Large Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          
          {/* Stat 1: Registered Students */}
          <div className="bg-[#1c1c1e] border border-[#333333] rounded-[22px] p-4 sm:p-5 transition-all hover:border-[#0066cc] group">
            <div className="w-9 h-9 rounded-xl bg-[#0066cc]/20 text-[#2997ff] flex items-center justify-center mb-2.5 group-hover:scale-110 transition-transform">
              <Users className="w-4 h-4" />
            </div>
            <div className="text-[26px] sm:text-[32px] font-bold text-white tracking-tight">
              +{stats.enrolledStudents.toLocaleString()}
            </div>
            <div className="text-[13px] font-bold text-[#e0e0e0] mt-0.5">
              متدرباً ملتحقاً
            </div>
            <p className="text-[11px] text-[#86868b] font-bold mt-1 leading-snug">
              بدأوا رحلتهم في عالم السوفت وير
            </p>
          </div>

          {/* Stat 2: Graduated Students */}
          <div className="bg-[#1c1c1e] border border-[#333333] rounded-[22px] p-4 sm:p-5 transition-all hover:border-[#30d158] group">
            <div className="w-9 h-9 rounded-xl bg-[#30d158]/20 text-[#30d158] flex items-center justify-center mb-2.5 group-hover:scale-110 transition-transform">
              <GraduationCap className="w-4 h-4" />
            </div>
            <div className="text-[26px] sm:text-[32px] font-bold text-[#30d158] tracking-tight">
              +{stats.graduatedStudents.toLocaleString()}
            </div>
            <div className="text-[13px] font-bold text-[#e0e0e0] mt-0.5">
              خريج معتمد
            </div>
            <p className="text-[11px] text-[#86868b] font-bold mt-1 leading-snug">
              أتموا 12 ساعة تدريبية وحصلوا على الشهادة
            </p>
          </div>

          {/* Stat 3: Repaired Devices */}
          <div className="bg-[#1c1c1e] border border-[#333333] rounded-[22px] p-4 sm:p-5 transition-all hover:border-[#ff9f0a] group">
            <div className="w-9 h-9 rounded-xl bg-[#ff9f0a]/20 text-[#ff9f0a] flex items-center justify-center mb-2.5 group-hover:scale-110 transition-transform">
              <Wrench className="w-4 h-4" />
            </div>
            <div className="text-[26px] sm:text-[32px] font-bold text-[#ff9f0a] tracking-tight">
              +80%
            </div>
            <div className="text-[13px] font-bold text-[#e0e0e0] mt-0.5">
              نسبة حل أعطال السوق
            </div>
            <p className="text-[11px] text-[#86868b] font-bold mt-1 leading-snug">
              حل مشاكل التعليق، الامتلاء، والباك أب
            </p>
          </div>

          {/* Stat 4: Rating */}
          <div className="bg-[#1c1c1e] border border-[#333333] rounded-[22px] p-4 sm:p-5 transition-all hover:border-[#bf5af2] group">
            <div className="w-9 h-9 rounded-xl bg-[#bf5af2]/20 text-[#bf5af2] flex items-center justify-center mb-2.5 group-hover:scale-110 transition-transform">
              <Star className="w-4 h-4 fill-current" />
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-[26px] sm:text-[32px] font-bold text-white tracking-tight">
                4.9
              </span>
              <span className="text-[13px] text-[#ff9f0a] font-bold">/ 5.0</span>
            </div>
            <div className="text-[13px] font-bold text-[#e0e0e0] mt-0.5">
              تقييم رضا المتدربين
            </div>
            <p className="text-[11px] text-[#86868b] font-bold mt-1 leading-snug">
              مبني على تقييمات الطلاب وتطبيقهم العملي
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};
