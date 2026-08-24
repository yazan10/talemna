import React, { useState } from 'react';
import {
  Headphones,
  MessageSquare,
  PhoneCall,
  Send,
  CheckCircle2,
  Clock,
  Sparkles,
  ShieldCheck,
  LifeBuoy,
  HelpCircle,
  ChevronDown,
  MonitorCheck,
  Search,
} from 'lucide-react';
import { localDb } from '../db/localDatabase';

export const TechnicalSupportSection: React.FC = () => {
  const [ticketName, setTicketName] = useState('');
  const [ticketPhone, setTicketPhone] = useState('');
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketCategory, setTicketCategory] = useState<'device_error' | 'account' | 'course_inquiry' | 'other'>('device_error');
  const [ticketMessage, setTicketMessage] = useState('');
  const [createdTicketNum, setCreatedTicketNum] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // FAQ Accordion state
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'كيف يمكنني الحصول على دعم فني مباشر لحل مشكلة جهاز عالق بالبوت؟',
      a: 'يمكنك فتح تذكرة دعم فني هنا أو التواصل المباشر عبر زر واتساب الخاص بالمدرب يزن السلاق. يتوفر دعم مكتبي وعن بعد عبر AnyDesk لطلاب الأكاديمية.',
    },
    {
      q: 'ما هي مواعيد الدعم الفني والاستشارات؟',
      a: 'الدعم الفني متاح يومياً من الساعة 9:00 صباحاً حتى 10:00 مساءً بتوقيت القدس، مع استجابة فورية للحالات الطارئة ومشاكل السوفت وير المستعصية.',
    },
    {
      q: 'هل يشمل الدعم الفني المساعدة في تفعيل البوكسات وتنزيل الرومات؟',
      a: 'نعم، يشمل الدعم توفير روابط رومات المصنع الرسمية، ملفات البوت، وتوجيه الطلاب خطوة بخطوة أثناء تفليش الهواتف.',
    },
    {
      q: 'كيف أتابع حالة الدفعة أو تجميد الحساب في بوابة الطالب؟',
      a: 'يمكنك الدخول إلى بوابة الطالب برقم هاتفك أو اسمك لمراجعة كشف الحساب وسندات القبض ومواعيد الأقساط الشهرية المسجلة.',
    },
  ];

  const handleSubmitTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketName || !ticketPhone || !ticketMessage) return;

    setIsSubmitting(true);
    setTimeout(() => {
      const ticket = localDb.createSupportTicket({
        userFullName: ticketName,
        userPhone: ticketPhone,
        country: 'فلسطين',
        activationChannel: 'whatsapp',
        subject: ticketSubject || 'استفسار دعم فني من الصفحة الرئيسية',
        category: ticketCategory,
        priority: 'medium',
        initialMessage: ticketMessage,
      });

      localDb.logAnalyticsEvent('فتح تذكرة دعم فني', `تذكرة برقم ${ticket.ticketNumber}`, ticketName);
      setCreatedTicketNum(ticket.ticketNumber);
      setIsSubmitting(false);
      setTicketSubject('');
      setTicketMessage('');
    }, 400);
  };

  const handleOpenWhatsApp = () => {
    const text = `مرحباً أستاذ يزن السلاق 🌹
أحتاج إلى دعم فني واستشارة بخصوص دورات وصيانة سوفت وير الموبايل.`;
    window.open(`https://wa.me/970598951793?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section id="tech-support-section" className="py-16 sm:py-24 bg-gradient-to-b from-[#f5f5f7] to-[#e8e8ed] relative overflow-hidden">
      
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/4 -right-20 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -left-20 w-80 h-80 bg-purple-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100 text-[#0066cc] text-xs font-black border border-blue-200">
            <Headphones className="w-3.5 h-3.5" />
            <span>مركز الدعم الفني والإرشاد المباشر</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-black text-[#1d1d1f] tracking-tight">
            نحن بجانبك في كل عطل وتحدٍّ تقني
          </h2>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-medium">
            تواصل مباشرة مع المحاضر يزن السلاق وفريق الدعم الفني المخصص، للحصول على حلول سريعة لأعطال الهواتف المستعصية واستفسارات التسجيل.
          </p>
        </div>

        {/* 3 Support Channel Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          
          {/* Card 1: Direct WhatsApp */}
          <div className="p-6 rounded-3xl bg-white border border-gray-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100">
                <MessageSquare className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-black text-gray-900">محادثة واتساب مباشرة</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                تواصل صوتي أو نصي مباشر مع الأستاذ يزن السلاق لحل المشاكل التقنية المستعجلة أثناء العمل بالورشة.
              </p>
            </div>

            <button
              onClick={handleOpenWhatsApp}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-all shadow-md active:scale-98"
            >
              <MessageSquare className="w-4 h-4" />
              <span>محادثة واتساب فورية</span>
            </button>
          </div>

          {/* Card 2: Remote AnyDesk Support */}
          <div className="p-6 rounded-3xl bg-white border border-gray-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#0066cc] flex items-center justify-center border border-blue-100">
                <MonitorCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-black text-gray-900">دعم التحكم عن بعد (AnyDesk)</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                مساعدة حية على حاسوبك وبرامج السوفت وير لحل أخطاء التفليش وتخطي الحمايات المعقدة خطوة بخطوة.
              </p>
            </div>

            <a
              href="tel:+970598951793"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-[#0066cc] hover:bg-[#0052a3] text-white font-bold text-xs transition-all shadow-md active:scale-98"
            >
              <PhoneCall className="w-4 h-4" />
              <span>حجز جلسة تحكم مباشر</span>
            </a>
          </div>

          {/* Card 3: Direct Call */}
          <div className="p-6 rounded-3xl bg-white border border-gray-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center border border-purple-100">
                <LifeBuoy className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-black text-gray-900">الاتصال الهاتفي السريع</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                استشارات هاتفية مباشرة مع المشرف العام بخصوص مواعيد الدورات والتقسيط والاعتمادات.
              </p>
            </div>

            <a
              href="tel:+970598951793"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs transition-all shadow-md active:scale-98"
            >
              <PhoneCall className="w-4 h-4" />
              <span dir="ltr">0598-951-793</span>
            </a>
          </div>

        </div>

        {/* Interactive Ticket Form & FAQ Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Support Ticket Submission Form (7 cols) */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-gray-200 shadow-sm space-y-5">
            <div className="flex items-center gap-2.5 border-b border-gray-100 pb-3">
              <Send className="w-5 h-5 text-[#0066cc]" />
              <div>
                <h3 className="font-black text-base text-gray-900">فتح تذكرة دعم فني ومتابعة عطل</h3>
                <p className="text-xs text-gray-500">سيصل طلبك مباشرة للمدرب مع إمكانية تتبع الرد برقم التذكرة</p>
              </div>
            </div>

            {createdTicketNum ? (
              <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3 animate-in zoom-in-95">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="font-extrabold text-base text-emerald-900">تم فتح تذكرة الدعم الفني بنجاح!</h4>
                <p className="text-xs text-emerald-800 leading-relaxed">
                  رقم تذكرتك الرسمي هو: <strong className="font-black text-emerald-950 font-mono text-sm">{createdTicketNum}</strong>
                </p>
                <p className="text-xs text-gray-600">
                  سيتواصل معك الأستاذ يزن السلاق عبر واتساب أو الهاتف في أقرب وقت.
                </p>

                <button
                  onClick={() => setCreatedTicketNum(null)}
                  className="px-4 py-2 rounded-xl bg-emerald-700 text-white text-xs font-bold hover:bg-emerald-800 transition-colors"
                >
                  فتح تذكرة جديدة
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmitTicket} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">الاسم الكامل *</label>
                    <input
                      type="text"
                      required
                      value={ticketName}
                      onChange={(e) => setTicketName(e.target.value)}
                      placeholder="مثال: أحمد محمود"
                      className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl px-3.5 py-2.5 text-xs font-bold text-[#1d1d1f] focus:outline-none focus:border-[#0066cc]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">رقم الهاتف / واتساب *</label>
                    <input
                      type="tel"
                      required
                      value={ticketPhone}
                      onChange={(e) => setTicketPhone(e.target.value)}
                      placeholder="مثال: 0598951793"
                      className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl px-3.5 py-2.5 text-xs font-bold text-[#1d1d1f] focus:outline-none focus:border-[#0066cc]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">نوع المشكلة / الاستفسار</label>
                    <select
                      value={ticketCategory}
                      onChange={(e) => setTicketCategory(e.target.value as any)}
                      className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl px-3.5 py-2.5 text-xs font-bold text-[#1d1d1f] focus:outline-none focus:border-[#0066cc]"
                    >
                      <option value="device_error">عطل سوفت وير / تفليش جهاز</option>
                      <option value="account">استفسار بخصوص الحساب أو الأقساط</option>
                      <option value="course_inquiry">استفسار عن محاور الدورات والشهادات</option>
                      <option value="other">أمر آخر</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">موضوع التذكرة</label>
                    <input
                      type="text"
                      value={ticketSubject}
                      onChange={(e) => setTicketSubject(e.target.value)}
                      placeholder="مثال: مشكلة خطأ 4013 في آيفون 12"
                      className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl px-3.5 py-2.5 text-xs font-bold text-[#1d1d1f] focus:outline-none focus:border-[#0066cc]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">تفاصيل المشكلة والخطوات التي قمت بها *</label>
                  <textarea
                    required
                    rows={3}
                    value={ticketMessage}
                    onChange={(e) => setTicketMessage(e.target.value)}
                    placeholder="اكتب موديل الجهاز ورمز الخطأ بالتفصيل..."
                    className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl p-3.5 text-xs font-bold text-[#1d1d1f] focus:outline-none focus:border-[#0066cc]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-[#0066cc] hover:bg-[#0052a3] text-white font-extrabold text-xs transition-all shadow-md active:scale-98 disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isSubmitting ? 'جاري إرسال التذكرة...' : 'إرسال تذكرة الدعم الفني'}</span>
                </button>
              </form>
            )}
          </div>

          {/* Quick FAQ Accordion (5 cols) */}
          <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-gray-200 shadow-sm space-y-4">
            <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
              <HelpCircle className="w-5 h-5 text-amber-500" />
              <h3 className="font-black text-base text-gray-900">الأسئلة الشائعة حول الدعم</h3>
            </div>

            <div className="space-y-2.5">
              {faqs.map((faq, i) => {
                const isOpen = openFaqIndex === i;
                return (
                  <div
                    key={i}
                    className="border border-gray-100 rounded-2xl overflow-hidden transition-all"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : i)}
                      className="w-full text-right p-3.5 text-xs font-black text-gray-900 bg-gray-50/70 hover:bg-gray-100/80 flex items-center justify-between gap-2 transition-colors"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-gray-400 transition-transform duration-200 shrink-0 ${
                          isOpen ? 'rotate-180 text-[#0066cc]' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="p-3.5 text-xs text-gray-600 bg-white leading-relaxed border-t border-gray-100 font-medium">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="p-3.5 rounded-2xl bg-blue-50/70 border border-blue-100 text-center">
              <p className="text-[11px] text-blue-900 font-bold">
                لم تجد إجابة لسؤالك؟ اتصل مباشرة على <strong className="font-extrabold" dir="ltr">+970 598 951 793</strong>
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
