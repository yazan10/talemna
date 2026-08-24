import React, { useState, useRef, useEffect } from 'react';
import {
  Layers,
  ChevronDown,
  Sparkles,
  Smartphone,
  Cpu,
  ShieldAlert,
  Apple,
  Award,
  Zap,
  CheckCircle2,
  ArrowRight,
  BookOpen,
} from 'lucide-react';

interface RoadmapDropdownProps {
  onSelectStep?: (stepId: string) => void;
}

export const RoadmapDropdown: React.FC<RoadmapDropdownProps> = ({ onSelectStep }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const steps = [
    {
      id: 'step-1',
      level: '1',
      title: 'الأساسيات والتعريفات وبنية أنظمة التشغيل',
      desc: 'فهم بروتوكولات Fastboot و EDL و ADB وتثبيت الدريفرات الرسمية',
      duration: 'ساعتان',
      icon: Cpu,
      color: 'from-blue-500 to-cyan-500',
      badge: 'المستوى الأساسي',
    },
    {
      id: 'step-2',
      level: '2',
      title: 'حمايات شاومي ونظام HyperOS',
      desc: 'فك البوتلودر، تخطي حسابات Mi Cloud، وحلول NV Data Corrupted',
      duration: 'ساعتان',
      icon: Smartphone,
      color: 'from-orange-500 to-amber-500',
      badge: 'المستوى المتوسط',
    },
    {
      id: 'step-3',
      level: '3',
      title: 'سامسونج والحمايات المتقدمة KG & Knox',
      desc: 'تجاوز حمايات Knox Guard و FRP وإصلاح البوت عبر Test Point',
      duration: '3 ساعات',
      icon: ShieldAlert,
      color: 'from-blue-600 to-indigo-600',
      badge: 'المستوى المتقدم',
    },
    {
      id: 'step-4',
      level: '4',
      title: 'سوفت وير آبل وتشخيص أعطال iOS',
      desc: 'أخطاء 4013، وضع DFU، تخطي MDM، وتحليل Panic Logs',
      duration: 'ساعتان',
      icon: Apple,
      color: 'from-purple-500 to-pink-500',
      badge: 'الأنظمة المغلقة',
    },
    {
      id: 'step-5',
      level: '5',
      title: 'العمل على البوكسات والأدوات الاحترافية',
      desc: 'محاكاة وتطبيق عملي على UnlockTool و DFT Pro و Pandora و Chimera',
      duration: 'ساعتان',
      icon: Zap,
      color: 'from-emerald-500 to-teal-500',
      badge: 'ورشة العمل الاحترافية',
    },
    {
      id: 'step-6',
      level: '6',
      title: 'الاختبار التقييمي النهائي والشهادة المعتمدة',
      desc: 'امتحان تفاعلي حقيقي بـ 10 أسئلة تشخيصية واستلام شهادة الاعتماد الرسمية',
      duration: 'ساعة واحدة',
      icon: Award,
      color: 'from-amber-500 to-yellow-500',
      badge: 'التخرج والاعتماد',
    },
  ];

  const handleStepClick = (stepId: string) => {
    setIsOpen(false);
    if (onSelectStep) {
      onSelectStep(stepId);
    } else {
      const el = document.getElementById('curriculum') || document.getElementById('courses');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="relative inline-block text-right" ref={dropdownRef}>
      
      {/* Trigger Button with animated glow & stair icon */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`group flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all border ${
          isOpen
            ? 'bg-blue-600 text-white border-blue-500 shadow-md ring-2 ring-blue-400/30'
            : 'bg-white/10 hover:bg-white/15 text-gray-200 border-white/15 hover:border-white/25'
        }`}
      >
        <span className="flex items-center gap-1.5">
          <Layers className="w-3.5 h-3.5 text-[#2997ff] group-hover:scale-110 transition-transform" />
          <span className="font-extrabold tracking-wide">خريطة التعلم (Roadmap)</span>
        </span>
        
        <span className="flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-blue-500/20 text-[#2997ff] text-[10px] font-black">
          6 مراحل
        </span>

        <ChevronDown
          className={`w-3.5 h-3.5 text-gray-400 transition-transform duration-300 ${
            isOpen ? 'rotate-180 text-white' : ''
          }`}
        />
      </button>

      {/* Staircase Animated Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 top-full mt-2.5 w-[330px] sm:w-[380px] bg-[#1c1c1e]/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/15 p-4 z-50 animate-in fade-in slide-in-from-top-3 duration-200 text-right text-white space-y-3">
          
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-white/10 px-1">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-xl bg-blue-600/30 text-[#2997ff] flex items-center justify-center border border-blue-500/30">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-black text-white">مسار التدرج خطوة بخطوة</h4>
                <p className="text-[10px] text-gray-400">من الصفر حتى التمكن واحتراف السوفت وير</p>
              </div>
            </div>

            <span className="text-[10px] font-bold text-gray-400 bg-white/5 px-2 py-0.5 rounded-full border border-white/10">
              12 ساعة
            </span>
          </div>

          {/* Staircase Steps List */}
          <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
            {steps.map((st, index) => {
              const Icon = st.icon;
              // Staircase indent calculation for visual tier / stair effect
              const stepIndent = `${index * 6}px`;

              return (
                <div
                  key={st.id}
                  onClick={() => handleStepClick(st.id)}
                  style={{ marginRight: stepIndent }}
                  className="group relative p-2.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-[#2997ff]/40 transition-all cursor-pointer flex items-start gap-3 active:scale-98"
                >
                  {/* Step Number & Icon */}
                  <div className="relative shrink-0">
                    <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${st.color} text-white flex items-center justify-center font-black shadow-md`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-[#1c1c1e] text-[10px] font-black text-[#2997ff] border border-blue-500/50 flex items-center justify-center">
                      {st.level}
                    </span>
                  </div>

                  {/* Step Text Info */}
                  <div className="flex-1 min-w-0 text-right">
                    <div className="flex items-center justify-between gap-1 mb-0.5">
                      <span className="text-xs font-extrabold text-white truncate group-hover:text-[#2997ff] transition-colors">
                        {st.title}
                      </span>
                      <span className="text-[9px] font-black px-1.5 py-0.2 rounded bg-white/10 text-gray-300 shrink-0">
                        {st.duration}
                      </span>
                    </div>

                    <p className="text-[11px] text-gray-400 line-clamp-1 leading-relaxed">
                      {st.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Call to Action */}
          <div className="pt-2 border-t border-white/10 px-1 flex items-center justify-between">
            <span className="text-[10px] text-gray-400 font-medium">
              تطبيق عملي 100% مع المدرب يزن السلاق
            </span>
            <button
              onClick={() => handleStepClick('curriculum')}
              className="flex items-center gap-1 text-[11px] font-bold text-[#2997ff] hover:underline"
            >
              <span>عرض المحاور كاملة</span>
              <ArrowRight className="w-3 h-3 rotate-180" />
            </button>
          </div>

        </div>
      )}

    </div>
  );
};
