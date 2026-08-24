import React, { useState } from 'react';
import { localDb } from '../db/localDatabase';
import { SupportTicket, CONTACT_INFO } from '../types';
import { LocationSelector } from './LocationSelector';
import { 
  Headphones, 
  Send, 
  MessageCircle, 
  Instagram, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  Search, 
  PlusCircle, 
  ShieldCheck,
  ChevronRight,
  User,
  Phone,
  Tag,
  LifeBuoy
} from 'lucide-react';

interface SupportPortalModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTicketNumber?: string;
}

export const SupportPortalModal: React.FC<SupportPortalModalProps> = ({
  isOpen,
  onClose,
  initialTicketNumber,
}) => {
  const [activeTab, setActiveTab] = useState<'create' | 'track' | 'direct'>('create');
  
  // Track ticket state
  const [searchTicketQuery, setSearchTicketQuery] = useState(initialTicketNumber || '');
  const [activeTicket, setActiveTicket] = useState<SupportTicket | null>(null);
  const [replyMessage, setReplyMessage] = useState('');
  const [replySentSuccess, setReplySentSuccess] = useState(false);

  // New ticket form
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [studentId, setStudentId] = useState('');
  const [country, setCountry] = useState('فلسطين');
  const [city, setCity] = useState('نابلس');
  const [villageOrArea, setVillageOrArea] = useState('رفيديا');
  const [category, setCategory] = useState<SupportTicket['category']>('activation');
  const [priority, setPriority] = useState<SupportTicket['priority']>('high');
  const [activationChannel, setActivationChannel] = useState<'whatsapp' | 'instagram'>('whatsapp');
  const [subject, setSubject] = useState('');
  const [details, setDetails] = useState('');
  const [createdTicketResult, setCreatedTicketResult] = useState<SupportTicket | null>(null);

  if (!isOpen) return null;

  const handleSearchTicket = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!searchTicketQuery.trim()) return;
    const found = localDb.getTicketById(searchTicketQuery);
    if (found) {
      setActiveTicket(found);
    } else {
      setActiveTicket(null);
      alert('لم يتم العثور على تذكرة بهذا الرقم. يرجى التأكد من كتابة الرقم مثل (TIK-8921)');
    }
  };

  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !details.trim()) {
      alert('يرجى تعبئة الاسم ورقم الهاتف وتفاصيل التذكرة.');
      return;
    }

    const newTicket = localDb.createSupportTicket({
      userFullName: fullName.trim(),
      userPhone: phone.trim(),
      userEmail: email.trim() || undefined,
      studentId: studentId.trim() || undefined,
      country,
      city,
      villageOrArea,
      category,
      priority,
      activationChannel,
      preferredContact: activationChannel,
      subject: subject.trim() || `طلب دعم: ${category === 'activation' ? 'تفعيل وسداد' : 'استفسار فني'}`,
      initialMessage: details.trim(),
    });

    setCreatedTicketResult(newTicket);
    setActiveTicket(newTicket);
  };

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyMessage.trim() || !activeTicket) return;

    const updated = localDb.addMessageToTicket(
      activeTicket.id,
      'user',
      activeTicket.userFullName,
      replyMessage.trim()
    );

    if (updated) {
      setActiveTicket(updated);
      setReplyMessage('');
      setReplySentSuccess(true);
      setTimeout(() => setReplySentSuccess(false), 3000);
    }
  };

  const handleWhatsAppInstant = (ticket?: SupportTicket) => {
    const t = ticket || activeTicket || createdTicketResult;
    const msg = t 
      ? `مرحباً أستاذ يزن، بخصوص تذكرة الدعم الفني (${t.ticketNumber}):\nالاسم: ${t.userFullName}\nالمحافظة: ${t.country} - ${t.city} - ${t.villageOrArea}\nالموضوع: ${t.subject}\nالتفاصيل: ${t.messages[0]?.message || ''}`
      : `مرحباً، أحتاج إلى دعم فني وتفعيل فوري عبر الواتساب.`;
    window.open(`${CONTACT_INFO.whatsappUrl}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const handleInstagramInstant = (ticket?: SupportTicket) => {
    window.open(CONTACT_INFO.instagramUrl, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#000000]/80 backdrop-blur-md overflow-y-auto select-none flex flex-col justify-start">
      {/* Full Page Header */}
      <div className="w-full bg-[#1c1c1e] text-white border-b border-[#2c2c2e] sticky top-0 z-20 shadow-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-linear-to-tr from-[#0066cc] to-[#2997ff] flex items-center justify-center shadow-md">
              <LifeBuoy className="w-5 h-5 text-white animate-spin-slow" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-[17px] sm:text-[19px] font-bold text-white tracking-tight">
                  مركز الدعم الفني وتفعيل الاشتراكات الرسمي
                </h2>
                <span className="text-[11px] bg-[#30d158]/20 text-[#30d158] border border-[#30d158]/40 px-2.5 py-0.5 rounded-full font-bold">
                  سريع ومباشر 24/7
                </span>
              </div>
              <p className="text-[12px] text-[#a1a1a6] font-bold">
                قنوات التفعيل والسداد الفوري عبر الواتساب والإنستغرام بإشراف المدرب يزن السلاق
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-full bg-[#2c2c2e] hover:bg-[#3a3a3c] text-[#f5f5f7] text-[13px] font-bold border border-[#48484a] transition-all apple-btn-active flex items-center gap-1.5"
          >
            <span>العودة للمنصة الرئيسية</span>
            <ChevronRight className="w-4 h-4 rotate-180" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center gap-2 pt-1 pb-3 overflow-x-auto">
          <button
            onClick={() => setActiveTab('create')}
            className={`px-4 py-2 rounded-xl text-[13px] font-bold transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'create'
                ? 'bg-[#0066cc] text-white shadow-sm'
                : 'bg-[#2c2c2e]/60 text-[#a1a1a6] hover:text-white'
            }`}
          >
            <PlusCircle className="w-4 h-4" />
            <span>فتح تذكرة دعم أو تفعيل جديدة</span>
          </button>

          <button
            onClick={() => setActiveTab('track')}
            className={`px-4 py-2 rounded-xl text-[13px] font-bold transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'track'
                ? 'bg-[#0066cc] text-white shadow-sm'
                : 'bg-[#2c2c2e]/60 text-[#a1a1a6] hover:text-white'
            }`}
          >
            <Search className="w-4 h-4" />
            <span>متابعة حالة تذكرة سابقة</span>
          </button>

          <button
            onClick={() => setActiveTab('direct')}
            className={`px-4 py-2 rounded-xl text-[13px] font-bold transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'direct'
                ? 'bg-[#30d158] text-[#000000] shadow-sm'
                : 'bg-[#2c2c2e]/60 text-[#a1a1a6] hover:text-white'
            }`}
          >
            <MessageCircle className="w-4 h-4" />
            <span>التواصل المباشر (واتساب & إنستغرام)</span>
          </button>
        </div>
      </div>

      {/* Main Full-Page Content */}
      <div className="max-w-6xl mx-auto w-full p-4 sm:p-6 lg:p-8 flex-1">
        
        {/* TAB 1: Create New Support / Activation Ticket */}
        {activeTab === 'create' && !createdTicketResult && (
          <div className="bg-[#ffffff] text-[#1d1d1f] rounded-[28px] border border-[#e5e5ea] p-6 sm:p-8 shadow-2xl max-w-4xl mx-auto animate-in fade-in zoom-in-95">
            
            {/* Top Quick Notice */}
            <div className="bg-linear-to-r from-[#25D366]/10 to-[#E1306C]/10 border border-[#25D366]/30 p-4 rounded-2xl mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#25D366] text-white flex items-center justify-center shadow-sm shrink-0">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-[14px] font-bold text-[#1d1d1f]">
                    طرق السداد والتفعيل المعتمدة حصرياً
                  </h4>
                  <p className="text-[12px] text-[#555555] font-bold">
                    يتم السداد وتفعيل حسابات المنصة وإرسال سيرفرات الرومات والشهادات عبر واتساب وإنستغرام فقط لضمان الأمان والتواصل المباشر.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => handleWhatsAppInstant()}
                  className="flex-1 sm:flex-initial bg-[#25D366] hover:bg-[#20bd5a] text-white text-[12px] font-bold px-3 py-2 rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>واتساب مباشر</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleInstagramInstant()}
                  className="flex-1 sm:flex-initial bg-[#E1306C] hover:bg-[#c9265f] text-white text-[12px] font-bold px-3 py-2 rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <Instagram className="w-4 h-4" />
                  <span>إنستغرام</span>
                </button>
              </div>
            </div>

            <form onSubmit={handleCreateTicket} className="space-y-6">
              
              {/* Section 1: User Info */}
              <div>
                <h3 className="text-[15px] font-bold text-[#1d1d1f] mb-3 flex items-center gap-2">
                  <User className="w-4 h-4 text-[#0066cc]" />
                  <span>1. بيانات المستخدم والمتدرب</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-[#555555] mb-1">الاسم الكامل *</label>
                    <input
                      type="text"
                      required
                      placeholder="الاسم الثلاثي"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full bg-[#fafafc] border border-[#d2d2d7] rounded-[12px] px-3.5 py-2.5 text-[13px] text-[#1d1d1f] font-bold focus:outline-none focus:border-[#0066cc]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#555555] mb-1">رقم الهاتف / الواتساب *</label>
                    <input
                      type="tel"
                      required
                      placeholder="رقم الواتساب مع المقدمة الدولية"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-[#fafafc] border border-[#d2d2d7] rounded-[12px] px-3.5 py-2.5 text-[13px] text-[#1d1d1f] font-bold focus:outline-none focus:border-[#0066cc] dir-ltr text-right"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#555555] mb-1">كود الطالب (إن وجد)</label>
                    <input
                      type="text"
                      placeholder="مثال: yaz-001"
                      value={studentId}
                      onChange={(e) => setStudentId(e.target.value)}
                      className="w-full bg-[#fafafc] border border-[#d2d2d7] rounded-[12px] px-3.5 py-2.5 text-[13px] text-[#1d1d1f] font-bold focus:outline-none focus:border-[#0066cc] dir-ltr text-right"
                    />
                  </div>
                </div>
              </div>

              {/* Section 2: Detailed Location Hierarchy (Country -> City -> Village) */}
              <div>
                <h3 className="text-[15px] font-bold text-[#1d1d1f] mb-3">
                  2. موقع المتدرب وتفاصيل العنوان (الدولة، المدينة، القرية أو الحي)
                </h3>
                <LocationSelector
                  country={country}
                  city={city}
                  villageOrArea={villageOrArea}
                  onChangeCountry={setCountry}
                  onChangeCity={setCity}
                  onChangeVillageOrArea={setVillageOrArea}
                />
              </div>

              {/* Section 3: Ticket Category & Activation Channel */}
              <div>
                <h3 className="text-[15px] font-bold text-[#1d1d1f] mb-3 flex items-center gap-2">
                  <Tag className="w-4 h-4 text-[#0066cc]" />
                  <span>3. تصنيف الطلب وقناة السداد والتفعيل المفضلة</span>
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  {/* Category */}
                  <div>
                    <label className="block text-[11px] font-bold text-[#555555] mb-1">نوع الاستفسار / الطلب</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value as any)}
                      className="w-full bg-[#fafafc] border border-[#d2d2d7] rounded-[12px] px-3.5 py-2.5 text-[13px] text-[#1d1d1f] font-bold focus:outline-none focus:border-[#0066cc]"
                    >
                      <option value="activation">💳 طلب سداد وتفعيل اشتراك فوري</option>
                      <option value="technical_issue">🔧 استفسار تقني وحل مشكلة هاتف</option>
                      <option value="dongle_driver">⚡ تعريفات البوكسات والدونغل والدرايفرات</option>
                      <option value="certificate">🎓 استخراج وتوثيق شهادة معتمدة</option>
                      <option value="payment_inquiry">💰 استفسار عن رسوم الدورات والتحويل</option>
                      <option value="general">💬 استفسار عام مع المدرب يزن السلاق</option>
                    </select>
                  </div>

                  {/* Activation Channel */}
                  <div>
                    <label className="block text-[11px] font-bold text-[#555555] mb-1">قناة التفعيل والسداد المعتمدة</label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setActivationChannel('whatsapp')}
                        className={`p-2.5 rounded-xl border text-center font-bold text-[12px] flex items-center justify-center gap-1.5 transition-all ${
                          activationChannel === 'whatsapp'
                            ? 'border-[#25D366] bg-[#25D366]/10 text-[#128C7E] shadow-xs'
                            : 'border-[#d2d2d7] bg-[#fafafc] text-[#555555]'
                        }`}
                      >
                        <MessageCircle className="w-4 h-4 text-[#25D366]" />
                        <span>عبر الواتساب</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setActivationChannel('instagram')}
                        className={`p-2.5 rounded-xl border text-center font-bold text-[12px] flex items-center justify-center gap-1.5 transition-all ${
                          activationChannel === 'instagram'
                            ? 'border-[#E1306C] bg-[#E1306C]/10 text-[#C13584] shadow-xs'
                            : 'border-[#d2d2d7] bg-[#fafafc] text-[#555555]'
                        }`}
                      >
                        <Instagram className="w-4 h-4 text-[#E1306C]" />
                        <span>عبر الإنستغرام</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Priority */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-[#555555] mb-1">مستوى الأهمية</label>
                    <select
                      value={priority}
                      onChange={(e) => setPriority(e.target.value as any)}
                      className="w-full bg-[#fafafc] border border-[#d2d2d7] rounded-[12px] px-3.5 py-2.5 text-[13px] text-[#1d1d1f] font-bold focus:outline-none focus:border-[#0066cc]"
                    >
                      <option value="urgent">🔴 عاجل جداً (سداد وتفعيل فوري)</option>
                      <option value="high">🟠 أولوية مرتفعة</option>
                      <option value="medium">🟡 متوسطة</option>
                      <option value="low">🟢 عادية</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-[#555555] mb-1">عنوان الموضوع *</label>
                    <input
                      type="text"
                      placeholder="ملخص الطلب في كلمات بسيطة"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full bg-[#fafafc] border border-[#d2d2d7] rounded-[12px] px-3.5 py-2.5 text-[13px] text-[#1d1d1f] font-bold focus:outline-none focus:border-[#0066cc]"
                    />
                  </div>
                </div>
              </div>

              {/* Section 4: Details */}
              <div>
                <label className="block text-[11px] font-bold text-[#555555] mb-1">تفاصيل الرسالة أو المشكلة *</label>
                <textarea
                  required
                  rows={4}
                  placeholder="اكتب تفاصيل طلب التفعيل، نوع الهاتف، العطل، أو أي استفسار تود الحصول على دعم بشأنه..."
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  className="w-full bg-[#fafafc] border border-[#d2d2d7] rounded-[14px] p-3.5 text-[13px] text-[#1d1d1f] font-bold focus:outline-none focus:border-[#0066cc]"
                />
              </div>

              {/* Submit Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="text-[12px] text-[#7a7a7a] font-bold flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-[#30d158]" />
                  <span>تتم مراجعة التذاكر مباشرة والرد فوراً</span>
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto bg-[#0066cc] hover:bg-[#0055b3] text-white text-[14px] font-bold px-8 py-3 rounded-full transition-all apple-btn-active shadow-md flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>إرسال التذكرة وتوليد رقم المتابعة</span>
                </button>
              </div>

            </form>

          </div>
        )}

        {/* Successfully Created Ticket State */}
        {activeTab === 'create' && createdTicketResult && (
          <div className="bg-[#ffffff] text-[#1d1d1f] rounded-[28px] border border-[#e5e5ea] p-6 sm:p-10 shadow-2xl max-w-3xl mx-auto text-center animate-in fade-in zoom-in-95 space-y-6">
            
            <div className="w-16 h-16 rounded-full bg-[#30d158]/20 text-[#30d158] flex items-center justify-center mx-auto shadow-sm">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <span className="text-[12px] font-mono bg-[#f0f7ff] text-[#0066cc] border border-[#bae0ff] px-3 py-1 rounded-full font-bold">
                رقم التذكرة: {createdTicketResult.ticketNumber}
              </span>
              <h3 className="text-[22px] font-bold text-[#1d1d1f] mt-3">
                تم إنشاء تذكرة الدعم الفني بنجاح!
              </h3>
              <p className="text-[13px] text-[#555555] font-bold max-w-lg mx-auto mt-1">
                شكراً لك يا {createdTicketResult.userFullName}. تم تسجيل طلبك وعنوانك ({createdTicketResult.country} - {createdTicketResult.city} - {createdTicketResult.villageOrArea}) وسيتم التواصل معك مباشرة.
              </p>
            </div>

            {/* Instant Action via WhatsApp or Instagram */}
            <div className="bg-[#fafafc] border border-[#e0e0e0] p-6 rounded-2xl max-w-xl mx-auto space-y-4">
              <h4 className="text-[14px] font-bold text-[#1d1d1f]">
                للتفعيل الفوري والسداد دون أي انتظار:
              </h4>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleWhatsAppInstant(createdTicketResult)}
                  className="bg-[#25D366] hover:bg-[#20bd5a] text-white p-3 rounded-xl font-bold text-[13px] flex items-center justify-center gap-2 transition-all apple-btn-active shadow-sm"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>تفعيل فوري عبر الواتساب</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleInstagramInstant(createdTicketResult)}
                  className="bg-[#E1306C] hover:bg-[#c9265f] text-white p-3 rounded-xl font-bold text-[13px] flex items-center justify-center gap-2 transition-all apple-btn-active shadow-sm"
                >
                  <Instagram className="w-5 h-5" />
                  <span>تواصل عبر الإنستغرام</span>
                </button>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setCreatedTicketResult(null);
                  setActiveTab('track');
                }}
                className="bg-[#1c1c1e] text-white hover:bg-[#2c2c2e] px-6 py-2.5 rounded-full text-[13px] font-bold transition-all"
              >
                متابعة سجل المحادثة مع الدعم
              </button>

              <button
                type="button"
                onClick={() => {
                  setCreatedTicketResult(null);
                  setSubject('');
                  setDetails('');
                }}
                className="border border-[#d2d2d7] text-[#555555] hover:text-[#1d1d1f] px-6 py-2.5 rounded-full text-[13px] font-bold transition-all"
              >
                فتح تذكرة أخرى
              </button>
            </div>

          </div>
        )}

        {/* TAB 2: Track Support Ticket & Live Chat */}
        {activeTab === 'track' && (
          <div className="max-w-4xl mx-auto space-y-6">
            
            {/* Search Box */}
            <div className="bg-[#ffffff] rounded-[24px] border border-[#e5e5ea] p-5 shadow-lg">
              <form onSubmit={handleSearchTicket} className="flex flex-col sm:flex-row items-center gap-3">
                <div className="relative flex-1 w-full">
                  <Search className="w-5 h-5 text-[#7a7a7a] absolute right-4 top-3.5" />
                  <input
                    type="text"
                    placeholder="أدخل رقم التذكرة للمتابعة (مثال: TIK-8921 أو TIK-8922)"
                    value={searchTicketQuery}
                    onChange={(e) => setSearchTicketQuery(e.target.value)}
                    className="w-full bg-[#fafafc] border border-[#d2d2d7] rounded-full pr-12 pl-4 py-3 text-[14px] text-[#1d1d1f] font-bold focus:outline-none focus:border-[#0066cc]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full sm:w-auto bg-[#0066cc] hover:bg-[#0055b3] text-white text-[14px] font-bold px-6 py-3 rounded-full transition-all apple-btn-active shrink-0"
                >
                  فحص ومتابعة التذكرة
                </button>
              </form>
            </div>

            {/* Ticket Details & Chat Log */}
            {activeTicket ? (
              <div className="bg-[#ffffff] rounded-[28px] border border-[#e5e5ea] shadow-2xl overflow-hidden animate-in fade-in zoom-in-95">
                
                {/* Ticket Top Meta */}
                <div className="bg-[#f5f5f7] border-b border-[#e5e5ea] p-6 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[12px] font-mono bg-[#0066cc] text-white px-3 py-0.5 rounded-full font-bold">
                        {activeTicket.ticketNumber}
                      </span>
                      <span className={`text-[11px] font-bold px-3 py-0.5 rounded-full border ${
                        activeTicket.status === 'resolved'
                          ? 'bg-[#30d158]/10 text-[#30d158] border-[#30d158]/30'
                          : activeTicket.status === 'in_progress'
                          ? 'bg-[#ff9f0a]/10 text-[#ff9f0a] border-[#ff9f0a]/30'
                          : 'bg-[#0066cc]/10 text-[#0066cc] border-[#0066cc]/30'
                      }`}>
                        {activeTicket.status === 'resolved' && '✅ تم الحل والرد'}
                        {activeTicket.status === 'in_progress' && '⏳ قيد المتابعة من المدرب'}
                        {activeTicket.status === 'open' && '📩 تذكرة مفتوحة وجديدة'}
                        {activeTicket.status === 'closed' && '🔒 مغلقة'}
                      </span>
                    </div>
                    <h3 className="text-[18px] font-bold text-[#1d1d1f]">{activeTicket.subject}</h3>
                    <p className="text-[12px] text-[#555555] font-bold mt-0.5">
                      صاحب التذكرة: {activeTicket.userFullName} | الموقع: {activeTicket.country} - {activeTicket.city} ({activeTicket.villageOrArea})
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleWhatsAppInstant(activeTicket)}
                      className="bg-[#25D366] hover:bg-[#20bd5a] text-white px-4 py-2 rounded-full text-[12px] font-bold transition-all flex items-center gap-1.5 shadow-sm"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>متابعة واتساب</span>
                    </button>
                  </div>
                </div>

                {/* Messages Chat Stream */}
                <div className="p-6 space-y-4 max-h-[420px] overflow-y-auto bg-[#fafafc]">
                  {activeTicket.messages.map((msg) => {
                    const isAdmin = msg.sender === 'admin';
                    return (
                      <div
                        key={msg.id}
                        className={`flex flex-col ${isAdmin ? 'items-start' : 'items-end'}`}
                      >
                        <div className="text-[11px] font-bold text-[#7a7a7a] mb-1 flex items-center gap-1.5">
                          <span>{msg.senderName}</span>
                          <span>•</span>
                          <span dir="ltr">{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        </div>

                        <div
                          className={`max-w-[85%] sm:max-w-[75%] p-4 rounded-2xl text-[13px] font-bold leading-relaxed shadow-xs ${
                            isAdmin
                              ? 'bg-[#1c1c1e] text-white rounded-tr-xs'
                              : 'bg-[#0066cc] text-white rounded-tl-xs'
                          }`}
                        >
                          {msg.message}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Reply Box */}
                <div className="p-4 sm:p-6 bg-[#ffffff] border-t border-[#e5e5ea]">
                  {replySentSuccess && (
                    <div className="mb-3 bg-[#f0fdf4] text-[#166534] border border-[#bbf7d0] px-4 py-2 rounded-xl text-[12px] font-bold flex items-center gap-1.5 animate-in fade-in">
                      <CheckCircle2 className="w-4 h-4 text-[#16a34a]" />
                      <span>تم إرسال ردك بنجاح وسيتلقاه المدرب يزن فوراً.</span>
                    </div>
                  )}

                  <form onSubmit={handleSendReply} className="flex items-center gap-2">
                    <input
                      type="text"
                      placeholder="اكتب ردك أو استفسارك الإضافي هنا..."
                      value={replyMessage}
                      onChange={(e) => setReplyMessage(e.target.value)}
                      className="flex-1 bg-[#fafafc] border border-[#d2d2d7] rounded-full px-4 py-2.5 text-[13px] text-[#1d1d1f] font-bold focus:outline-none focus:border-[#0066cc]"
                    />
                    <button
                      type="submit"
                      className="bg-[#0066cc] hover:bg-[#0055b3] text-white px-5 py-2.5 rounded-full text-[13px] font-bold transition-all apple-btn-active flex items-center gap-1.5 shrink-0"
                    >
                      <Send className="w-4 h-4" />
                      <span>إرسال رد</span>
                    </button>
                  </form>
                </div>

              </div>
            ) : (
              <div className="bg-[#ffffff] rounded-[28px] border border-[#e5e5ea] p-10 text-center text-[#7a7a7a] space-y-3">
                <LifeBuoy className="w-12 h-12 text-[#d2d2d7] mx-auto" />
                <h4 className="text-[16px] font-bold text-[#1d1d1f]">لم يتم تحديد تذكرة بعد</h4>
                <p className="text-[12px] max-w-md mx-auto">
                  أدخل رقم التذكرة الخاص بك في الحقل أعلاه لمتابعة ردود المدرب وفريق الدعم الفني، أو اختر تذكرة تجريبية مثل <span className="font-mono text-[#0066cc] cursor-pointer" onClick={() => { setSearchTicketQuery('TIK-8921'); setActiveTicket(localDb.getTicketById('TIK-8921') || null); }}>TIK-8921</span>.
                </p>
              </div>
            )}

          </div>
        )}

        {/* TAB 3: Direct Official WhatsApp & Instagram Channels */}
        {activeTab === 'direct' && (
          <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in zoom-in-95">
            
            <div className="bg-[#ffffff] rounded-[28px] border border-[#e5e5ea] p-6 sm:p-8 shadow-2xl space-y-6">
              
              <div className="text-center max-w-2xl mx-auto">
                <h3 className="text-[22px] font-bold text-[#1d1d1f]">
                  طرق التواصل المباشر والسداد والتفعيل الفوري
                </h3>
                <p className="text-[13px] text-[#555555] font-bold mt-1">
                  تفعيل الحسابات يتم حصرياً عبر قنوات المدرب يزن السلاق الرسمية لضمان الأمان وخدمة المتدربين على مدار الساعة.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                
                {/* Channel 1: WhatsApp */}
                <div className="bg-linear-to-b from-[#eefbf3] to-[#ffffff] border-2 border-[#25D366] p-6 rounded-[24px] flex flex-col justify-between space-y-5 shadow-sm">
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-[#25D366] text-white flex items-center justify-center shadow-md mb-3">
                      <MessageCircle className="w-7 h-7" />
                    </div>
                    <span className="text-[11px] bg-[#25D366]/20 text-[#128C7E] px-2.5 py-0.5 rounded-full font-bold">
                      الأسرع للتفعيل الفوري ⭐
                    </span>
                    <h4 className="text-[18px] font-bold text-[#1d1d1f] mt-2">
                      واتساب المدرب يزن السلاق الرسمي
                    </h4>
                    <p className="text-[12px] text-[#555555] font-bold mt-1">
                      إرسال إيصال السداد، استلام بيانات تسجيل الدخول، تفعيل سيرفر الفلاشات، وإضافتك فوراً لقروب الدعم VIP.
                    </p>
                    <div className="mt-3 bg-[#ffffff] p-3 rounded-xl border border-[#bbf7d0] text-[13px] font-mono font-bold text-[#128C7E] dir-ltr text-center">
                      {CONTACT_INFO.whatsappDisplay}
                    </div>
                  </div>

                  <button
                    onClick={() => handleWhatsAppInstant()}
                    className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-[14px] py-3 rounded-full transition-all apple-btn-active shadow-md flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>مراسلة عبر الواتساب الآن</span>
                  </button>
                </div>

                {/* Channel 2: Instagram */}
                <div className="bg-linear-to-b from-[#fdf2f6] to-[#ffffff] border-2 border-[#E1306C] p-6 rounded-[24px] flex flex-col justify-between space-y-5 shadow-sm">
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-linear-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white flex items-center justify-center shadow-md mb-3">
                      <Instagram className="w-7 h-7" />
                    </div>
                    <span className="text-[11px] bg-[#E1306C]/20 text-[#C13584] px-2.5 py-0.5 rounded-full font-bold">
                      الحساب الرسمي الموثق
                    </span>
                    <h4 className="text-[18px] font-bold text-[#1d1d1f] mt-2">
                      إنستغرام الأكاديمية
                    </h4>
                    <p className="text-[12px] text-[#555555] font-bold mt-1">
                      متابعة أحدث شروحات التيست بوينت والأعطال اليومية، وتأكيد الحجوزات والتواصل المباشر عبر الدايركت.
                    </p>
                    <div className="mt-3 bg-[#ffffff] p-3 rounded-xl border border-[#fbcfe8] text-[13px] font-mono font-bold text-[#C13584] dir-ltr text-center">
                      @{CONTACT_INFO.instagram}
                    </div>
                  </div>

                  <button
                    onClick={() => handleInstagramInstant()}
                    className="w-full bg-[#E1306C] hover:bg-[#c9265f] text-white font-bold text-[14px] py-3 rounded-full transition-all apple-btn-active shadow-md flex items-center justify-center gap-2"
                  >
                    <Instagram className="w-5 h-5" />
                    <span>فتح حساب الإنستغرام</span>
                  </button>
                </div>

              </div>

            </div>

          </div>
        )}

      </div>

    </div>
  );
};
