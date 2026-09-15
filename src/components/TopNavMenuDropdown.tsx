import React, { useState, useRef, useEffect } from 'react';
import {
  Layers,
  ChevronDown,
  Sparkles,
  Smartphone,
  Cpu,
  ShieldCheck,
  Apple,
  Award,
  Zap,
  CheckCircle2,
  ArrowRight,
  BookOpen,
  Headphones,
  Wrench,
  Download,
  UserCheck,
  HelpCircle,
  FileText,
  Flame,
  FolderLock,
} from 'lucide-react';
import { CourseTier } from '../types';

interface TopNavMenuDropdownProps {
  onNavigate: (sectionId: string) => void;
  onOpenDownloads: () => void;
  onOpenStudentPortal?: () => void;
  onOpenSupportPortal?: () => void;
  onSelectTrack?: (trackId: CourseTier) => void;
}

export const TopNavMenuDropdown: React.FC<TopNavMenuDropdownProps> = ({
  onNavigate,
  onOpenDownloads,
  onOpenStudentPortal,
  onOpenSupportPortal,
  onSelectTrack,
}) => {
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

  const menuSections = [
    {
      id: 'course-details',
      title: 'تفاصيل ورسوم الدورات',
      desc: 'الدورة التأسيسية، الشاملة، فك الشبكات، قفل MDM، سيرفرات الفك، والآيكلاود',
      icon: Sparkles,
      color: 'from-blue-600 to-indigo-600',
      badge: '6 مسارات تخصصية',
      action: () => onNavigate('course-details'),
    },
    {
      id: 'icloud-unlock-course',
      title: 'دورة الآيكلاود وقفل الشاشة (Apple iOS & iPadOS)',
      desc: 'فك وباسكود الشاشة، أخطاء ريستور الآيتونز (110, 1..)، وفحص المالك الشرعي وحماية الفني',
      icon: Apple,
      color: 'from-zinc-900 to-[#ff375f]',
      badge: 'دورة معتمدة 🍏',
      action: () => {
        if (onSelectTrack) onSelectTrack('icloud-unlock');
        onNavigate('course-details');
      },
    },
    {
      id: 'mdm-unlock-course',
      title: 'دورة حذف قفل MDM (الحلول الثلاثية)',
      desc: 'المسار القانوني، التجاوز Bypass، والدائم غير الرسمي لأجهزة Apple & Android',
      icon: FolderLock,
      color: 'from-purple-600 to-pink-600',
      badge: 'دورة جديدة 🛡️',
      action: () => {
        if (onSelectTrack) onSelectTrack('mdm-unlock');
        onNavigate('course-details');
      },
    },
    {
      id: 'what-you-learn',
      title: 'محاور وخارطة التعلم (11 مهارة)',
      desc: 'المعايير الميدانية من قراءة المعالجات حتى فك الحمايات والبريك',
      icon: BookOpen,
      color: 'from-blue-500 to-cyan-500',
      badge: '6 مراحل متدرجة',
      action: () => onNavigate('what-you-learn'),
    },
    {
      id: 'diagnostic-lab',
      title: 'مختبر الأعطال العملية التفاعلي',
      desc: 'تشخيص الأعطال الحقيقية، مشاكل البوت، وتحديد الخلل في ثوانٍ',
      icon: Wrench,
      color: 'from-amber-500 to-orange-500',
      badge: 'محاكاة حية',
      action: () => onNavigate('diagnostic-lab'),
    },
    {
      id: 'my-apps-section',
      title: 'قسم تطبيقاتي البرمجية (yaz info system AN)',
      desc: 'تطبيق فحص وتفصيل أجهزة الأندرويد واكتشاف العتاد والنظام',
      icon: Smartphone,
      color: 'from-cyan-500 to-blue-600',
      badge: 'تطبيق رسمي ⚡',
      action: () => onNavigate('my-apps-section'),
    },
    {
      id: 'downloads-center',
      title: 'مركز التحميلات والتعريفات الرسمية',
      desc: 'تحميل Odin, Mi Flash, 3uTools, SP Flash, وتعريفات 9008 و MTK',
      icon: Download,
      color: 'from-emerald-500 to-teal-500',
      badge: 'روابط مباشرة',
      action: onOpenDownloads,
    },
    {
      id: 'tools-section',
      title: 'الأدوات والبرامج والبوكسات',
      desc: 'تجهيز ورشة الصيانة والبرامج المجانية والاحترافية المعتمدة',
      icon: Cpu,
      color: 'from-purple-500 to-pink-500',
      badge: 'شامل الأجهزة',
      action: () => onNavigate('tools-section'),
    },
    {
      id: 'tech-support-section',
      title: 'قسم الدعم الفني وتذاكر المساعدة',
      desc: 'فتح تذكرة دعم مباشر ومتابعة فورية مع المهندس يزن السلاق',
      icon: Headphones,
      color: 'from-blue-400 to-cyan-400',
      badge: '24/7 متاح',
      action: () => onNavigate('tech-support-section'),
    },
    {
      id: 'certificates-hub',
      title: 'بوابة فحص وتوثيق الشهادات (YSM)',
      desc: 'فحص صحة الشهادة برقم الاعتماد واستعراض نماذج الخريجين',
      icon: Award,
      color: 'from-amber-400 to-yellow-500',
      badge: 'اعتماد رسمي',
      action: () => onNavigate('certificates-hub'),
    },
    {
      id: 'student-portal',
      title: 'بوابة الطالب والامتحانات والمحاضرات',
      desc: 'سجل الحضور، الاختبار التقييمي النهائي، والفواتير والشهادات',
      icon: UserCheck,
      color: 'from-green-500 to-emerald-600',
      badge: 'حساب الطالب',
      action: () => {
        if (onOpenStudentPortal) onOpenStudentPortal();
      },
    },
    {
      id: 'instructor-profile',
      title: 'عن المحاضر والمدرب يزن السلاق',
      desc: 'الخبرة الميدانية، المؤهلات، وطريقة التدريس العملي المكثف',
      icon: ShieldCheck,
      color: 'from-slate-600 to-zinc-700',
      badge: 'مدرب معتمد',
      action: () => onNavigate('instructor-profile'),
    },
    {
      id: 'faq',
      title: 'الأسئلة الشائعة وتجهيز اللابتوب',
      desc: 'كل ما يهمك معرفته قبل الاشتراك ومتطلبات الدخول للمهنة',
      icon: HelpCircle,
      color: 'from-gray-500 to-slate-600',
      badge: 'إجابات فورية',
      action: () => onNavigate('faq'),
    },
  ];

  return (
    <div className="relative inline-block text-right" ref={dropdownRef}>
      
      {/* Trigger Button with animated glow & stair icon */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`group flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full text-xs font-bold transition-all border ${
          isOpen
            ? 'bg-[#0066cc] text-white border-[#0066cc] shadow-md ring-2 ring-[#0066cc]/30'
            : 'bg-white/10 hover:bg-white/15 text-gray-200 border-white/15 hover:border-white/25'
        }`}
      >
        <span className="flex items-center gap-1.5">
          <Layers className="w-3.5 h-3.5 text-[#2997ff] group-hover:scale-110 transition-transform" />
          <span className="font-extrabold tracking-wide">أقسام ومحاور المنصة</span>
        </span>
        
        <span className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.2 rounded-full bg-[#0066cc]/30 text-[#2997ff] text-[10px] font-black border border-[#0066cc]/40">
          فهرس شامل
        </span>

        <ChevronDown
          className={`w-3.5 h-3.5 text-gray-400 transition-transform duration-300 ${
            isOpen ? 'rotate-180 text-white' : ''
          }`}
        />
      </button>

      {/* Staircase Animated Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 top-full mt-2.5 w-[330px] sm:w-[420px] bg-[#161618]/98 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/15 p-3.5 sm:p-4 z-50 animate-in fade-in slide-in-from-top-3 duration-200 text-right text-white space-y-3">
          
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-white/10 px-1">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-xl bg-[#0066cc]/30 text-[#2997ff] flex items-center justify-center border border-[#0066cc]/30">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-black text-white">فهرس أقسام منصة تعليمنا</h4>
                <p className="text-[10px] text-gray-400">انتقال مباشر وسريع لجميع أقسام وأدوات المنصة</p>
              </div>
            </div>

            <span className="text-[10px] font-bold text-[#30d158] bg-[#30d158]/10 px-2 py-0.5 rounded-full border border-[#30d158]/20">
              10 أقسام
            </span>
          </div>

          {/* Cascading Staircase List */}
          <div className="space-y-1.5 max-h-[420px] overflow-y-auto pr-1 no-scrollbar">
            {menuSections.map((item, index) => {
              const Icon = item.icon;
              // Subtle staggered indent for staircase feeling
              const indent = `${(index % 4) * 4}px`;

              return (
                <div
                  key={item.id}
                  onClick={() => {
                    setIsOpen(false);
                    item.action();
                  }}
                  style={{ marginRight: indent }}
                  className="group relative p-2.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-[#2997ff]/40 transition-all cursor-pointer flex items-start gap-3 active:scale-98"
                >
                  {/* Icon */}
                  <div className="relative shrink-0">
                    <div className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br ${item.color} text-white flex items-center justify-center font-black shadow-md`}>
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Text Details */}
                  <div className="flex-1 min-w-0 text-right">
                    <div className="flex items-center justify-between gap-1 mb-0.5">
                      <span className="text-xs font-extrabold text-white truncate group-hover:text-[#2997ff] transition-colors">
                        {item.title}
                      </span>
                      <span className="text-[9px] font-black px-1.5 py-0.2 rounded bg-white/10 text-gray-300 shrink-0">
                        {item.badge}
                      </span>
                    </div>

                    <p className="text-[10.5px] sm:text-[11px] text-gray-400 line-clamp-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick Actions Footer */}
          <div className="pt-2 border-t border-white/10 px-1 flex items-center justify-between">
            <button
              onClick={() => {
                setIsOpen(false);
                onOpenDownloads();
              }}
              className="flex items-center gap-1 text-[11px] font-bold text-[#2997ff] hover:underline"
            >
              <Download className="w-3 h-3" />
              <span>تحميل الأدوات والتعريفات</span>
            </button>

            <button
              onClick={() => {
                setIsOpen(false);
                onNavigate('course-details');
              }}
              className="flex items-center gap-1 text-[11px] font-bold text-[#30d158] hover:underline"
            >
              <span>سجل في الدورة</span>
              <ArrowRight className="w-3 h-3 rotate-180" />
            </button>
          </div>

        </div>
      )}

    </div>
  );
};
