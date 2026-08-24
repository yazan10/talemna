import React, { useState, useEffect } from 'react';
import {
  Activity,
  Users,
  Eye,
  Smartphone,
  Monitor,
  Tablet,
  MapPin,
  TrendingUp,
  CreditCard,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Clock,
  Sparkles,
  BarChart3,
  PieChart,
  Filter,
  Flame,
  ArrowUpRight,
  ShieldCheck,
  MousePointerClick,
} from 'lucide-react';
import { localDb } from '../db/localDatabase';
import { PlatformAnalytics } from '../types';

export const AdminAnalyticsManager: React.FC = () => {
  const [analytics, setAnalytics] = useState<PlatformAnalytics>(localDb.getAnalyticsSummary());
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'students' | 'payments' | 'visits'>('all');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setAnalytics(localDb.getAnalyticsSummary());
      setIsRefreshing(false);
    }, 400);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setAnalytics(localDb.getAnalyticsSummary());
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  const filteredEvents = analytics.eventLog.filter((e) => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'students') return e.eventType.includes('طالب') || e.eventType.includes('حضور');
    if (selectedFilter === 'payments') return e.eventType.includes('فاتورة') || e.eventType.includes('دفع') || e.eventType.includes('تقسيط');
    if (selectedFilter === 'visits') return e.eventType.includes('زيارة') || e.eventType.includes('محاكي');
    return true;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 rounded-3xl bg-gradient-to-r from-[#003d80] via-[#0052a3] to-[#0066cc] text-white shadow-xl">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
            <Activity className="w-6 h-6 text-[#38bdf8] animate-pulse" />
          </div>
          <div>
            <h2 className="text-xl font-black tracking-tight">تحليل وتتبع سلوكيات المنصة الشامل</h2>
            <p className="text-xs text-blue-100 mt-0.5">
              مراقبة حركة الزوار، معدلات التحويل، التفاعل مع المحاكي، وإحصائيات السداد المالي اللحظية
            </p>
          </div>
        </div>

        <button
          onClick={handleRefresh}
          disabled={isRefreshing}
          className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold transition-all border border-white/20 backdrop-blur-md self-end sm:self-auto"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
          <span>تحديث التحليلات اللحظية</span>
        </button>
      </div>

      {/* Primary Metrics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        
        <div className="p-4 rounded-2xl bg-white border border-gray-200/80 shadow-sm flex flex-col justify-between hover:border-blue-300 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gray-500">إجمالي الزوار الفريدين</span>
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-[#0066cc] flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-black text-gray-900 tracking-tight">{analytics.totalVisitors.toLocaleString('ar-EG')}</div>
            <div className="text-[11px] font-bold text-emerald-600 flex items-center gap-1 mt-1">
              <ArrowUpRight className="w-3 h-3" />
              <span>+{analytics.todayVisitors} زائر اليوم (نشاط مرتفع)</span>
            </div>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-gray-200/80 shadow-sm flex flex-col justify-between hover:border-blue-300 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gray-500">مشاهدات وتصفح الصفحات</span>
            <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <Eye className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-black text-gray-900 tracking-tight">{analytics.pageViews.toLocaleString('ar-EG')}</div>
            <div className="text-[11px] font-bold text-gray-500 mt-1">
              متوسط 3.8 صفحة لكل زائر
            </div>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-gray-200/80 shadow-sm flex flex-col justify-between hover:border-blue-300 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gray-500">المحصل الفعلي (كاش + أقساط)</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <CreditCard className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-black text-emerald-700 tracking-tight">{analytics.revenueSummary.cashCollected.toLocaleString('ar-EG')} ₪</div>
            <div className="text-[11px] font-bold text-gray-500 mt-1">
              من إجمالي الرسوم {analytics.revenueSummary.totalRevenue.toLocaleString('ar-EG')} ₪
            </div>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-gray-200/80 shadow-sm flex flex-col justify-between hover:border-blue-300 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gray-500">الأقساط المستحقة القادمة</span>
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-black text-amber-700 tracking-tight">{analytics.revenueSummary.installmentsRemaining.toLocaleString('ar-EG')} ₪</div>
            <div className="text-[11px] font-bold text-gray-500 mt-1">
              {analytics.revenueSummary.overdueDebts > 0 ? (
                <span className="text-red-600 font-bold">منها {analytics.revenueSummary.overdueDebts} ₪ متأخرة</span>
              ) : (
                <span className="text-emerald-600 font-bold">جميع الأقساط منتظمة ومجدولة</span>
              )}
            </div>
          </div>
        </div>

      </div>

      {/* Middle Section: Conversion Funnel & Device/Location Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Conversion Funnel (7 cols) */}
        <div className="lg:col-span-7 bg-white p-5 rounded-3xl border border-gray-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-[#0066cc]" />
              <h3 className="font-extrabold text-sm text-gray-900">مسار التحويل وسلوك الزوار (Conversion Funnel)</h3>
            </div>
            <span className="text-[11px] font-bold bg-blue-50 text-[#0066cc] px-2 py-0.5 rounded-full">
              نسبة التحويل الكلية: {analytics.funnelSteps[4]?.conversion || 12}%
            </span>
          </div>

          <div className="space-y-3.5">
            {analytics.funnelSteps.map((step, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-gray-800 flex items-center gap-1.5">
                    <span className="w-4 h-4 rounded-full bg-gray-100 text-gray-700 text-[10px] flex items-center justify-center font-black">
                      {idx + 1}
                    </span>
                    <span>{step.step}</span>
                  </span>
                  <div className="flex items-center gap-2 font-bold">
                    <span className="text-gray-500">{step.count} زائر</span>
                    <span className="text-[#0066cc] font-black">{step.conversion}%</span>
                  </div>
                </div>

                <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#0066cc] to-[#38bdf8] rounded-full transition-all duration-700"
                    style={{ width: `${Math.max(6, step.conversion)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Action Click Heatmap Breakdown */}
          <div className="pt-4 border-t border-gray-100">
            <h4 className="text-xs font-black text-gray-700 mb-2.5 flex items-center gap-1.5">
              <MousePointerClick className="w-3.5 h-3.5 text-purple-600" />
              <span>أكثر الأزرار والخدمات تفاعلاً ونقراً في الموقع:</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {analytics.actionClicks.map((act, i) => (
                <div key={i} className="flex items-center justify-between p-2.5 rounded-xl bg-gray-50 text-xs border border-gray-100">
                  <span className="font-bold text-gray-700">{act.action}</span>
                  <span className="font-black text-[#0066cc] bg-white px-2 py-0.5 rounded-lg border border-gray-200 shadow-2xs">
                    {act.count} نقرة
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Devices & Geographic Distribution (5 cols) */}
        <div className="lg:col-span-5 space-y-5">
          
          {/* Device Breakdown */}
          <div className="bg-white p-5 rounded-3xl border border-gray-200 shadow-sm space-y-3">
            <div className="flex items-center justify-between border-b border-gray-100 pb-2">
              <div className="flex items-center gap-2">
                <PieChart className="w-4 h-4 text-emerald-600" />
                <h3 className="font-extrabold text-sm text-gray-900">أنواع الأجهزة المستخدمة</h3>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center pt-1">
              <div className="p-3 rounded-2xl bg-blue-50/60 border border-blue-100">
                <Smartphone className="w-5 h-5 mx-auto text-[#0066cc] mb-1" />
                <div className="text-base font-black text-gray-900">{analytics.deviceBreakdown.mobile}%</div>
                <div className="text-[10px] font-bold text-gray-500">هواتف ذكية</div>
              </div>

              <div className="p-3 rounded-2xl bg-purple-50/60 border border-purple-100">
                <Monitor className="w-5 h-5 mx-auto text-purple-600 mb-1" />
                <div className="text-base font-black text-gray-900">{analytics.deviceBreakdown.desktop}%</div>
                <div className="text-[10px] font-bold text-gray-500">أجهزة كمبيوتر</div>
              </div>

              <div className="p-3 rounded-2xl bg-amber-50/60 border border-amber-100">
                <Tablet className="w-5 h-5 mx-auto text-amber-600 mb-1" />
                <div className="text-base font-black text-gray-900">{analytics.deviceBreakdown.tablet}%</div>
                <div className="text-[10px] font-bold text-gray-500">أجهزة لوحية</div>
              </div>
            </div>
          </div>

          {/* Top Geographic Locations */}
          <div className="bg-white p-5 rounded-3xl border border-gray-200 shadow-sm space-y-3">
            <div className="flex items-center justify-between border-b border-gray-100 pb-2">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-red-500" />
                <h3 className="font-extrabold text-sm text-gray-900">التوزيع الجغرافي للزوار والطلاب</h3>
              </div>
            </div>

            <div className="space-y-2 pt-1">
              {analytics.topLocations.map((loc, idx) => (
                <div key={idx} className="flex items-center justify-between text-xs p-2 rounded-xl hover:bg-gray-50 transition-colors">
                  <span className="font-bold text-gray-800">{loc.name}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-500">{loc.count} زيارة</span>
                    <span className="font-black text-[#0066cc] bg-blue-50 px-2 py-0.5 rounded-md">
                      {loc.percentage}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* Live Real-time Activity Log */}
      <div className="bg-white p-5 rounded-3xl border border-gray-200 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-gray-100 pb-3">
          <div className="flex items-center gap-2">
            <Flame className="w-4 h-4 text-amber-500" />
            <h3 className="font-extrabold text-sm text-gray-900">سجل الأحداث والتفاعلات الحية المباشرة</h3>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setSelectedFilter('all')}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-colors ${
                selectedFilter === 'all' ? 'bg-[#0066cc] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              الكل
            </button>
            <button
              onClick={() => setSelectedFilter('students')}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-colors ${
                selectedFilter === 'students' ? 'bg-[#0066cc] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              الطلاب والحضور
            </button>
            <button
              onClick={() => setSelectedFilter('payments')}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-colors ${
                selectedFilter === 'payments' ? 'bg-[#0066cc] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              الفواتير والأقساط
            </button>
          </div>
        </div>

        <div className="divide-y divide-gray-100 max-h-72 overflow-y-auto">
          {filteredEvents.map((ev, i) => (
            <div key={ev.id || i} className="py-2.5 flex items-center justify-between text-xs hover:bg-gray-50/80 px-2 rounded-xl transition-colors">
              <div className="flex items-center gap-2.5">
                <div className="w-2 h-2 rounded-full bg-[#0066cc] shrink-0" />
                <div>
                  <span className="font-extrabold text-gray-900">{ev.eventType}</span>
                  <p className="text-gray-500 text-[11px] mt-0.5">{ev.details}</p>
                </div>
              </div>

              <div className="text-left shrink-0">
                <div className="text-[10px] text-gray-400 font-medium">
                  {new Date(ev.timestamp).toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })}
                </div>
                {ev.location && (
                  <div className="text-[10px] font-bold text-gray-600">{ev.location}</div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
