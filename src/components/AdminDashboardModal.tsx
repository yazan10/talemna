import React, { useState, useEffect, useRef } from 'react';
import {
  Award,
  Users,
  MessageCircle,
  Star,
  Download,
  Upload,
  Trash2,
  CheckCircle2,
  Clock,
  PlusCircle,
  Eye,
  PhoneCall,
  Send,
  RefreshCw,
  LogOut,
  Sparkles,
  Search,
  Check,
  Smartphone,
  Save,
  AlertTriangle,
  ExternalLink,
  Key,
  Calendar,
  ShieldCheck,
  UserCheck,
  Edit3,
  XCircle,
  LifeBuoy,
  Tag,
  MapPin,
  Filter,
  DollarSign,
  UserPlus,
  Mail,
  FileSpreadsheet,
  CheckCheck,
  CreditCard,
  Building,
  GraduationCap,
  Layers,
  ArrowRight,
  Share2,
  Copy,
  ChevronLeft,
  ChevronRight,
  Play,
  StopCircle,
  Sliders,
  Newspaper,
  Wrench,
  ShieldAlert,
  Ban,
  AlertCircle,
  FileText,
  BarChart2,
  Activity,
  Layers3,
  Image as ImageIcon,
} from 'lucide-react';
import {
  CertificateRecord,
  CertificateRequest,
  Testimonial,
  ConsultationRequest,
  CustomCourseOrder,
  SupportTicket,
  AcademyStats,
  CourseTier,
  StudentProfile,
  StudentStatus,
  AttendanceRecord,
  AttendanceStatus,
  AttendanceSession,
  ClassSection,
  AcademyPost,
  StudentInvoice,
  CONTACT_INFO,
} from '../types';
import { localDb } from '../db/localDatabase';
import { COURSES } from '../data/coursesData';
import { AdminPostsManager } from './AdminPostsManager';
import { AdminSettingsManager } from './AdminSettingsManager';
import { AdminQuizzesManager } from './AdminQuizzesManager';
import { AdminSiteContentManager } from './AdminSiteContentManager';
import { AdminAnalyticsManager } from './AdminAnalyticsManager';
import { AdminCustomCoursesManager } from './AdminCustomCoursesManager';
import { StudentInvoiceModal } from './StudentInvoiceModal';
import { CertTemplatesManager } from './CertTemplatesManager';

interface AdminDashboardProps {
  isOpen: boolean;
  onClose: () => void;
  onViewCertificate?: (cert: CertificateRecord) => void;
  onDataChanged?: () => void;
}

type AdminTab =
  | 'students'
  | 'analytics'
  | 'custom_courses'
  | 'attendance_sessions'
  | 'quizzes'
  | 'site_content'
  | 'certificates'
  | 'cert_templates'
  | 'posts'
  | 'tickets'
  | 'consultations'
  | 'custom_orders'
  | 'reviews'
  | 'settings'
  | 'backup';

export const AdminDashboardModal: React.FC<AdminDashboardProps> = ({
  isOpen,
  onClose,
  onViewCertificate,
  onDataChanged,
}) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('students');
  const tabsScrollRef = useRef<HTMLDivElement>(null);

  // Selected Invoice Modal State
  const [selectedInvoice, setSelectedInvoice] = useState<StudentInvoice | null>(null);
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);

  // Reactive states
  const [stats, setStats] = useState<AcademyStats>(() => localDb.getStats());
  const [students, setStudents] = useState<StudentProfile[]>(() => localDb.getStudents());
  const [attendanceSessions, setAttendanceSessions] = useState<AttendanceSession[]>(() => localDb.getAttendanceSessions());
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>(() => localDb.getAttendanceRecords());
  const [certificates, setCertificates] = useState<CertificateRecord[]>(() => localDb.getCertificates());
  const [posts, setPosts] = useState<AcademyPost[]>(() => localDb.getPosts());
  const [reviews, setReviews] = useState<Testimonial[]>(() => localDb.getReviews());
  const [consultations, setConsultations] = useState<ConsultationRequest[]>(() => localDb.getConsultations());
  const [customOrders, setCustomOrders] = useState<CustomCourseOrder[]>(() => localDb.getCustomOrders());
  const [tickets, setTickets] = useState<SupportTicket[]>(() => localDb.getSupportTickets());

  // Search queries & Section filters
  const [studentSearch, setStudentSearch] = useState('');
  const [selectedSectionFilter, setSelectedSectionFilter] = useState<'all' | ClassSection>('all');
  const [studentStatusFilter, setStudentStatusFilter] = useState<'all' | StudentStatus>('all');
  const [studentCourseFilter, setStudentCourseFilter] = useState<'all' | CourseTier>('all');

  const [copiedStudentId, setCopiedStudentId] = useState<string | null>(null);
  const [copiedLinkSessionId, setCopiedLinkSessionId] = useState<string | null>(null);
  const [copiedCertId, setCopiedCertId] = useState<string | null>(null);

  // Modals & Sub-views
  const [showAddStudentModal, setShowAddStudentModal] = useState(false);
  const [showNewSessionModal, setShowNewSessionModal] = useState(false);
  const [selectedStudentForEdit, setSelectedStudentForEdit] = useState<StudentProfile | null>(null);
  const [selectedStudentForPassword, setSelectedStudentForPassword] = useState<StudentProfile | null>(null);
  const [newPasswordInput, setNewPasswordInput] = useState('');
  const [selectedStudentForView, setSelectedStudentForView] = useState<StudentProfile | null>(null);

  // New Student Form State - clean placeholders, no dummy defaults
  const [newStudentName, setNewStudentName] = useState('');
  const [newStudentPhone, setNewStudentPhone] = useState('');
  const [newStudentSection, setNewStudentSection] = useState<ClassSection>('أ');
  const [newStudentAge, setNewStudentAge] = useState('');
  const [newStudentCountry, setNewStudentCountry] = useState('فلسطين');
  const [newStudentCity, setNewStudentCity] = useState('');
  const [newStudentCourseTier, setNewStudentCourseTier] = useState<CourseTier>('comprehensive');
  const [newStudentStatus, setNewStudentStatus] = useState<StudentStatus>('started');
  const [newStudentBillingType, setNewStudentBillingType] = useState<'cash' | 'installment'>('cash');
  const [newStudentInstallmentMonths, setNewStudentInstallmentMonths] = useState<number>(4);
  const [newStudentNextDueDate, setNewStudentNextDueDate] = useState<string>('');
  const [newStudentTotalFee, setNewStudentTotalFee] = useState('3000');
  const [newStudentPaidAmount, setNewStudentPaidAmount] = useState('');
  const [newStudentPassword, setNewStudentPassword] = useState('');
  const [newStudentNotes, setNewStudentNotes] = useState('');

  // Edit Student Form State
  const [editStudentName, setEditStudentName] = useState('');
  const [editStudentPhone, setEditStudentPhone] = useState('');
  const [editStudentSection, setEditStudentSection] = useState<ClassSection>('أ');
  const [editStudentCity, setEditStudentCity] = useState('');
  const [editStudentStatus, setEditStudentStatus] = useState<StudentStatus>('started');
  const [editStudentBillingType, setEditStudentBillingType] = useState<'cash' | 'installment'>('cash');
  const [editStudentInstallmentMonths, setEditStudentInstallmentMonths] = useState<number>(4);
  const [editStudentNextDueDate, setEditStudentNextDueDate] = useState<string>('');
  const [editStudentTotalFee, setEditStudentTotalFee] = useState('');
  const [editStudentPaidAmount, setEditStudentPaidAmount] = useState('');
  const [editStudentNotes, setEditStudentNotes] = useState('');
  const [editStudentIsBanned, setEditStudentIsBanned] = useState(false);
  const [editStudentBanTitle, setEditStudentBanTitle] = useState('تنبيه إداري: تم تجميد وإيقاف عضوية الحساب');
  const [editStudentBanMessage, setEditStudentBanMessage] = useState('عليك تسديد الدفعات المتبقية خلال 4 ايام والا سيتم حظرك بشكل نهائي من المنصة و الدورة');

  // New Attendance Session Form State
  const now = new Date();
  const [sessionSection, setSessionSection] = useState<ClassSection>('أ');
  const [sessionCourseTier, setSessionCourseTier] = useState<CourseTier>('comprehensive');
  const [sessionNumber, setSessionNumber] = useState(1);
  const [sessionTitle, setSessionTitle] = useState('');
  const [sessionDate, setSessionDate] = useState(now.toISOString().split('T')[0]);
  const [sessionTime, setSessionTime] = useState(now.toTimeString().slice(0, 5));

  // Certificate Generator form
  const [certStudentName, setCertStudentName] = useState('');
  const [certCourseTier, setCertCourseTier] = useState<CourseTier>('comprehensive');
  const [certCountry, setCertCountry] = useState('فلسطين');
  const [certGrade, setCertGrade] = useState<'ممتاز مع مرتبة الشرف' | 'امتياز' | 'جيد جداً مرتفع'>('ممتاز مع مرتبة الشرف');
  const [certCustomCode, setCertCustomCode] = useState('');

  // Support ticket live reply
  const [selectedTicket, setSelectedTicket] = useState<SupportTicket | null>(null);
  const [adminReplyText, setAdminReplyText] = useState('');

  // Sync data
  const refreshAllData = () => {
    setStats(localDb.getStats());
    setStudents(localDb.getStudents());
    setAttendanceSessions(localDb.getAttendanceSessions());
    setAttendanceRecords(localDb.getAttendanceRecords());
    setCertificates(localDb.getCertificates());
    setPosts(localDb.getPosts());
    setReviews(localDb.getReviews());
    setConsultations(localDb.getConsultations());
    setCustomOrders(localDb.getCustomOrders());
    setTickets(localDb.getSupportTickets());
    if (onDataChanged) onDataChanged();
  };

  useEffect(() => {
    if (isOpen) {
      refreshAllData();
    }
  }, [isOpen]);

  // Tab scroll helper
  const scrollTabs = (direction: 'left' | 'right') => {
    if (tabsScrollRef.current) {
      const scrollAmount = direction === 'left' ? -200 : 200;
      tabsScrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  if (!isOpen) return null;

  // Add Student Handler
  const handleAddStudentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudentName.trim() || !newStudentPhone.trim()) return;

    const courseObj = COURSES.find((c) => c.id === newStudentCourseTier);
    const courseTitle = courseObj ? courseObj.title : 'الدورة التدريبية الشاملة';

    // Default fees derived from the actual COURSES data (cash / installment)
    const defaultFee =
      newStudentBillingType === 'installment'
        ? (courseObj?.installmentPrice ?? Math.round((courseObj?.price ?? 0) * 1.5))
        : (courseObj?.price ?? 0);

    const totalFeeNum = Number(newStudentTotalFee) || defaultFee;
    const paidAmountNum = Number(newStudentPaidAmount) || 0;
    const remainingNum = Math.max(0, totalFeeNum - paidAmountNum);
    const installmentMonthsCount = newStudentInstallmentMonths || 4;
    const monthlyAmount = newStudentBillingType === 'installment'
      ? Math.round(totalFeeNum / installmentMonthsCount)
      : undefined;

    const createdStudent = localDb.addStudent({
      fullName: newStudentName.trim(),
      phone: newStudentPhone.trim(),
      section: newStudentSection,
      age: newStudentAge.trim() || undefined,
      country: newStudentCountry.trim() || 'فلسطين',
      city: newStudentCity.trim() || undefined,
      courseId: newStudentCourseTier,
      courseTitle,
      status: newStudentStatus,
      billingType: newStudentBillingType,
      installmentMonths: newStudentBillingType === 'installment' ? installmentMonthsCount : undefined,
      monthlyInstallmentAmount: monthlyAmount,
      nextDueDate: newStudentBillingType === 'installment' ? (newStudentNextDueDate || undefined) : undefined,
      totalFee: totalFeeNum,
      paidAmount: paidAmountNum,
      remainingAmount: remainingNum,
      password: newStudentPassword.trim() || '123456',
      notes: newStudentNotes.trim() || undefined,
    });

    setShowAddStudentModal(false);
    resetNewStudentForm();
    refreshAllData();

    // Automatically generate and show official invoice for newly added student
    const invoice = localDb.generateInvoiceForStudent(createdStudent);
    setSelectedInvoice(invoice);
    setShowInvoiceModal(true);
  };

  const resetNewStudentForm = () => {
    setNewStudentName('');
    setNewStudentPhone('');
    setNewStudentSection('أ');
    setNewStudentAge('');
    setNewStudentCity('');
    setNewStudentCourseTier('comprehensive');
    setNewStudentBillingType('cash');
    setNewStudentInstallmentMonths(4);
    setNewStudentNextDueDate('');
    setNewStudentTotalFee('3000');
    setNewStudentPaidAmount('');
    setNewStudentPassword('');
    setNewStudentNotes('');
  };

  // Open Edit Student
  const handleOpenEditStudent = (student: StudentProfile) => {
    setSelectedStudentForEdit(student);
    setEditStudentName(student.fullName);
    setEditStudentPhone(student.phone);
    setEditStudentSection((student.section as ClassSection) || 'أ');
    setEditStudentCity(student.city || '');
    setEditStudentStatus(student.status);
    setEditStudentBillingType(student.billingType || 'cash');
    setEditStudentInstallmentMonths(student.installmentMonths || 4);
    setEditStudentNextDueDate(student.nextDueDate || '');
    setEditStudentTotalFee(String(student.totalFee || 0));
    setEditStudentPaidAmount(String(student.paidAmount || 0));
    setEditStudentNotes(student.notes || '');
    setEditStudentIsBanned(Boolean(student.isBanned || student.status === 'banned'));
    setEditStudentBanTitle(student.banTitle || 'تنبيه إداري: تم تجميد وإيقاف عضوية الحساب');
    setEditStudentBanMessage(student.banMessage || 'عليك تسديد الدفعات المتبقية خلال 4 ايام والا سيتم حظرك بشكل نهائي من المنصة و الدورة');
  };

  const handleSaveEditStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudentForEdit) return;

    const totalFeeNum = Number(editStudentTotalFee) || 0;
    const paidAmountNum = Number(editStudentPaidAmount) || 0;
    const remainingNum = Math.max(0, totalFeeNum - paidAmountNum);
    const installmentMonthsCount = editStudentInstallmentMonths || 4;
    const monthlyAmount = editStudentBillingType === 'installment'
      ? Math.round(totalFeeNum / installmentMonthsCount)
      : undefined;

    localDb.updateStudent(selectedStudentForEdit.studentId, {
      fullName: editStudentName.trim(),
      phone: editStudentPhone.trim(),
      section: editStudentSection,
      city: editStudentCity.trim() || undefined,
      status: editStudentIsBanned ? 'banned' : editStudentStatus,
      billingType: editStudentBillingType,
      installmentMonths: editStudentBillingType === 'installment' ? installmentMonthsCount : undefined,
      monthlyInstallmentAmount: monthlyAmount,
      nextDueDate: editStudentBillingType === 'installment' ? (editStudentNextDueDate || undefined) : undefined,
      totalFee: totalFeeNum,
      paidAmount: paidAmountNum,
      remainingAmount: remainingNum,
      notes: editStudentNotes.trim() || undefined,
      isBanned: editStudentIsBanned,
      banTitle: editStudentIsBanned ? editStudentBanTitle.trim() : undefined,
      banMessage: editStudentIsBanned ? editStudentBanMessage.trim() : undefined,
      bannedAt: editStudentIsBanned ? new Date().toISOString() : undefined,
    });

    setSelectedStudentForEdit(null);
    refreshAllData();
  };

  // Fast Ban Toggle Handler
  const handleQuickToggleBan = (student: StudentProfile) => {
    const isCurrentlyBanned = student.isBanned || student.status === 'banned';
    if (isCurrentlyBanned) {
      if (window.confirm(`هل أنت متأكد من فك الحظر عن الطالب "${student.fullName}" وإعادة تفعيل حسابه؟`)) {
        localDb.unbanStudent(student.studentId);
        refreshAllData();
      }
    } else {
      const defaultTitle = 'تنبيه إداري: تم تجميد وإيقاف عضوية الحساب';
      const defaultMsg = 'عليك تسديد الدفعات المتبقية خلال 4 ايام والا سيتم حظرك بشكل نهائي من المنصة و الدورة';
      const customMsg = window.prompt(`أدخل رسالة الحظر التي ستظهر للطالب (${student.fullName}):`, defaultMsg);
      if (customMsg !== null) {
        localDb.banStudent(student.studentId, {
          banTitle: defaultTitle,
          banMessage: customMsg.trim() || defaultMsg,
        });
        refreshAllData();
      }
    }
  };

  // Delete Student
  const handleDeleteStudent = (studentId: string, name: string) => {
    if (window.confirm(`هل أنت متأكد من حذف الطالب "${name}" وكافة سجلاته نهائياً؟`)) {
      localDb.deleteStudent(studentId);
      refreshAllData();
    }
  };

  // Change Student Password
  const handleSavePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudentForPassword || !newPasswordInput.trim()) return;

    localDb.changeStudentPassword(selectedStudentForPassword.studentId, newPasswordInput.trim());
    setSelectedStudentForPassword(null);
    setNewPasswordInput('');
    refreshAllData();
    alert('تم تغيير كلمة مرور الطالب بنجاح.');
  };

  // Create Attendance Session Handler
  const handleCreateSessionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const courseObj = COURSES.find((c) => c.id === sessionCourseTier);
    const courseTitle = courseObj ? courseObj.title : 'الدورة التدريبية الشاملة';

    const defaultTitle = sessionTitle.trim() || `المحاضرة ${sessionNumber}: ورشة السوفت وير والتطبيق العملي`;

    localDb.createAttendanceSession({
      sessionNumber,
      sessionTitle: defaultTitle,
      section: sessionSection,
      courseId: sessionCourseTier,
      courseTitle,
      date: sessionDate,
      time: sessionTime,
    });

    setShowNewSessionModal(false);
    setSessionTitle('');
    refreshAllData();
  };

  // Close / End Attendance Session
  const handleCloseSession = (sessionId: string) => {
    if (window.confirm('هل تريد إنهاء وإغلاق تسجيل الحضور لهذه الجلسة؟')) {
      localDb.closeAttendanceSession(sessionId);
      refreshAllData();
    }
  };

  // Delete Attendance Session
  const handleDeleteSession = (sessionId: string) => {
    if (window.confirm('هل أنت متأكد من حذف جلسة الحضور هذه؟')) {
      localDb.deleteAttendanceSession(sessionId);
      refreshAllData();
    }
  };

  // Share Credentials / WhatsApp Message
  const handleCopyShareMessage = (student: StudentProfile) => {
    const text = localDb.generateStudentShareText(student);
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedStudentId(student.studentId);
      setTimeout(() => setCopiedStudentId(null), 3000);
    }
  };

  const handleOpenWhatsAppShare = (student: StudentProfile) => {
    const text = localDb.generateStudentShareText(student);
    const cleanPhone = student.phone.replace(/\D/g, '');
    const url = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  // Copy Session Attendance Direct Link
  const handleCopySessionLink = (session: AttendanceSession) => {
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    const link = `${origin}?session=${session.id}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(link);
      setCopiedLinkSessionId(session.id);
      setTimeout(() => setCopiedLinkSessionId(null), 3000);
    }
  };

  // Share Session Link via WhatsApp
  const handleWhatsAppSessionLink = (session: AttendanceSession) => {
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    const link = `${origin}?session=${session.id}`;
    const text = `📢 رابط تأكيد حضور المحاضرة المباشرة:\n📚 ${session.sessionTitle}\n🏫 الشعبة: (${session.section})\n📅 التاريخ: ${session.date} | ⏰ الساعة: ${session.time}\n\n🔗 اضغط على الرابط وسجل حضورك الآن:\n${link}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  // Generate Certificate
  const handleGenerateCertSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!certStudentName.trim()) return;

    const courseObj = COURSES.find((c) => c.id === certCourseTier);
    const courseTitle = courseObj ? courseObj.title : 'الدورة التدريبية الشاملة';

    const cert = localDb.generateStudentCertificate({
      studentName: certStudentName.trim(),
      courseId: certCourseTier,
      courseTitle,
      studentCountry: certCountry.trim() || 'فلسطين',
      grade: certGrade,
      customCode: certCustomCode.trim() || undefined,
    });

    setCertStudentName('');
    setCertCustomCode('');
    refreshAllData();
    if (onViewCertificate) {
      onViewCertificate(cert);
    }
  };

  // Delete Certificate
  const handleDeleteCert = (id: string) => {
    if (window.confirm('هل أنت متأكد من حذف هذه الشهادة نهائياً؟')) {
      localDb.deleteCertificate(id);
      refreshAllData();
    }
  };

  // Copy Certificate Verification Link
  const handleCopyCertLink = (cert: CertificateRecord) => {
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    const link = `${origin}/?cert=${cert.certificateCode}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(link);
      setCopiedCertId(cert.id);
      setTimeout(() => setCopiedCertId(null), 3000);
    }
  };

  // WhatsApp Certificate Share
  const handleWhatsAppCertLink = (cert: CertificateRecord) => {
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    const link = `${origin}/?cert=${cert.certificateCode}`;
    const text = `🎓 شهادة تخرج واجتياز معتمدة:\n👤 الاسم: ${cert.studentName}\n📚 الدورة: ${cert.courseTitle}\n🏅 التقدير: ${cert.grade || 'امتياز'}\n🔢 رقم التحقق: ${cert.certificateCode}\n\n🔗 رابط التحقق من الشهادة وتحميلها بدقة عالية:\n${link}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  // Filtered Students
  const filteredStudents = students.filter((s) => {
    const matchesSearch =
      studentSearch === '' ||
      s.fullName.toLowerCase().includes(studentSearch.toLowerCase()) ||
      s.studentId.toLowerCase().includes(studentSearch.toLowerCase()) ||
      s.phone.includes(studentSearch);

    const matchesSection = selectedSectionFilter === 'all' || s.section === selectedSectionFilter;
    const matchesStatus = studentStatusFilter === 'all' || s.status === studentStatusFilter;
    const matchesCourse = studentCourseFilter === 'all' || s.courseId === studentCourseFilter;

    return matchesSearch && matchesSection && matchesStatus && matchesCourse;
  });

  const getSectionBadgeClass = (sec?: string) => {
    if (sec === 'أ') return 'bg-blue-100 text-blue-800 border-blue-200';
    if (sec === 'ب') return 'bg-emerald-100 text-emerald-800 border-emerald-200';
    if (sec === 'ج') return 'bg-purple-100 text-purple-800 border-purple-200';
    return 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const getStatusBadge = (status: StudentStatus, isBanned?: boolean) => {
    if (isBanned || status === 'banned') {
      return (
        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-black bg-red-100 text-red-800 border border-red-300 inline-flex items-center gap-1 animate-pulse">
          <ShieldAlert className="w-3 h-3 text-red-600 shrink-0" />
          <span>محظور / معلق</span>
        </span>
      );
    }
    switch (status) {
      case 'started':
        return <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800 border border-amber-200">بدأ التدريب</span>;
      case 'active':
        return <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-blue-100 text-blue-800 border border-blue-200">مستمر ونشط</span>;
      case 'completed':
        return <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-indigo-100 text-indigo-800 border border-indigo-200">أنهى الدورة</span>;
      case 'graduated':
        return <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">خريج معتمد</span>;
      case 'suspended':
        return <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-gray-100 text-gray-700 border border-gray-200">معلق</span>;
      default:
        return <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-gray-100 text-gray-700">قيد الانتظار</span>;
    }
  };

  const tabsConfig: { id: AdminTab; label: string; icon: any; count?: number }[] = [
    { id: 'students', label: 'الطلاب والشعبات', icon: Users, count: students.length },
    { id: 'analytics', label: 'تتبع السلوكيات والتحليلات', icon: BarChart2 },
    { id: 'custom_courses', label: 'إدارة الدورات المخصصة', icon: Layers3 },
    { id: 'attendance_sessions', label: 'حضور المحاضرات المباشرة', icon: Clock, count: attendanceSessions.length },
    { id: 'quizzes', label: 'الاختبارات وبنك الأسئلة', icon: FileSpreadsheet },
    { id: 'site_content', label: 'إدارة الموقع والمحتوى', icon: Sliders },
    { id: 'certificates', label: 'الشهادات المعتمدة', icon: Award, count: certificates.length },
    { id: 'cert_templates', label: 'قوالب الشهادات (تصميم)', icon: ImageIcon },
    { id: 'posts', label: 'البوستات ومجلة الأخبار', icon: Newspaper, count: posts.length },
    { id: 'tickets', label: 'تذاكر الدعم الفني', icon: LifeBuoy, count: tickets.filter((t) => t.status === 'open').length },
    { id: 'consultations', label: 'طلبات الاستشارة', icon: PhoneCall, count: consultations.filter((c) => c.status === 'pending').length },
    { id: 'custom_orders', label: 'طلبات الورش والمحلات', icon: Building, count: customOrders.filter((o) => o.status === 'new').length },
    { id: 'reviews', label: 'التقييمات والآراء', icon: Star, count: reviews.length },
    { id: 'settings', label: 'وضع الصيانة والإعدادات', icon: Wrench },
    { id: 'backup', label: 'النسخ الاحتياطي', icon: Download },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-[#f5f5f7] text-[#1d1d1f] flex flex-col font-['IBM_Plex_Sans_Arabic'] font-bold overflow-hidden" dir="rtl">
      {/* Top Navbar */}
      <header className="bg-white border-b border-[#e5e5ea] px-4 sm:px-6 py-3.5 flex items-center justify-between shadow-xs shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#0066cc] to-[#00a2ff] flex items-center justify-center text-white shadow-xs">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-base sm:text-lg font-extrabold text-[#1d1d1f] flex items-center gap-2">
              لوحة تحكم إدارة الأكاديمية
              <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full border border-emerald-200">
                المحاضر يزن السلاق
              </span>
            </h1>
            <p className="text-xs text-gray-500">
              إدارة كاملة للطلاب، الشعبات (أ - ب - ج)، الحضور الإلكتروني المباشر، والشهادات
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={refreshAllData}
            className="p-2 text-gray-600 hover:bg-gray-100 rounded-xl transition-colors"
            title="تحديث البيانات"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
          <button
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-gray-900 hover:bg-black text-white rounded-xl text-xs font-bold transition-all shadow-xs active:scale-95"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>خروج إلى الموقع</span>
          </button>
        </div>
      </header>

      {/* Tabs Navigation Bar with Scroll Arrows */}
      <div className="bg-white border-b border-[#e5e5ea] px-2 sm:px-4 py-2 flex items-center justify-between gap-2 shadow-xs shrink-0">
        <button
          onClick={() => scrollTabs('right')}
          className="p-1.5 rounded-lg text-gray-500 hover:text-gray-800 hover:bg-gray-100 border border-gray-200 shrink-0"
          title="تمرير لليمين"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        <div
          ref={tabsScrollRef}
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5 flex-1"
        >
          {tabsConfig.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all shrink-0 ${
                  isActive
                    ? 'bg-[#0066cc] text-white shadow-xs'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                {tab.count !== undefined && tab.count > 0 && (
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                      isActive ? 'bg-white/20 text-white' : 'bg-gray-200 text-gray-700'
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <button
          onClick={() => scrollTabs('left')}
          className="p-1.5 rounded-lg text-gray-500 hover:text-gray-800 hover:bg-gray-100 border border-gray-200 shrink-0"
          title="تمرير لليسار"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
      </div>

      {/* Main Dashboard Content Area */}
      <main className="flex-1 overflow-y-auto p-4 sm:p-6 bg-[#f5f5f7]">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* TAB 1: STUDENTS */}
          {activeTab === 'students' && (
            <div className="space-y-6">
              {/* Top Controls & Stats */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 sm:p-5 rounded-2xl border border-[#e5e5ea] shadow-xs">
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-[#1d1d1f] flex items-center gap-2">
                    <Users className="w-5 h-5 text-[#0066cc]" />
                    إدارة الطلاب المسجلين وشعب التدريب (أ - ب - ج)
                  </h2>
                  <p className="text-xs text-gray-500 mt-0.5">
                    إجمالي الطلاب: <strong className="text-gray-900">{students.length}</strong> طالب مسجل
                  </p>
                </div>

                <button
                  onClick={() => {
                    resetNewStudentForm();
                    setShowAddStudentModal(true);
                  }}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#0066cc] hover:bg-[#0052a3] text-white rounded-xl text-xs sm:text-sm font-bold shadow-xs active:scale-95 transition-all"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>تسجيل طالب جديد</span>
                </button>
              </div>

              {/* Filters & Search */}
              <div className="bg-white p-4 rounded-2xl border border-[#e5e5ea] flex flex-wrap gap-3 items-center justify-between shadow-xs">
                <div className="relative flex-1 min-w-[240px]">
                  <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    value={studentSearch}
                    onChange={(e) => setStudentSearch(e.target.value)}
                    placeholder="ابحث بالاسم، رقم الهاتف، أو كود الطالب..."
                    className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl pr-9 pl-4 py-2 text-xs sm:text-sm text-[#1d1d1f] focus:border-[#0066cc] focus:bg-white focus:outline-none placeholder:text-gray-400 font-bold"
                  />
                </div>

                {/* Section filter */}
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-bold text-gray-600">الشعبة:</span>
                  {(['all', 'أ', 'ب', 'ج'] as const).map((sec) => (
                    <button
                      key={sec}
                      onClick={() => setSelectedSectionFilter(sec)}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                        selectedSectionFilter === sec
                          ? 'bg-[#0066cc] text-white'
                          : 'bg-[#f5f5f7] text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {sec === 'all' ? 'جميع الشعب' : `شعبة (${sec})`}
                    </button>
                  ))}
                </div>
              </div>

              {/* Students Table */}
              <div className="bg-white rounded-2xl border border-[#e5e5ea] overflow-hidden shadow-xs">
                {filteredStudents.length === 0 ? (
                  <div className="p-12 text-center text-gray-500">
                    <Users className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                    <p className="text-sm font-bold text-gray-700">لا يوجد طلاب مسجلون يطابقون البحث</p>
                    <p className="text-xs text-gray-400 mt-1">اضغط على زر "تسجيل طالب جديد" لإضافة أول طالب في المنصة.</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-right text-xs">
                      <thead className="bg-[#f9f9fb] border-b border-[#e5e5ea] text-gray-600 font-extrabold">
                        <tr>
                          <th className="p-3.5">الكود</th>
                          <th className="p-3.5">اسم الطالب</th>
                          <th className="p-3.5">الهاتف</th>
                          <th className="p-3.5">الشعبة</th>
                          <th className="p-3.5">الدورة</th>
                          <th className="p-3.5">الرسوم والمدفوع</th>
                          <th className="p-3.5">كلمة المرور</th>
                          <th className="p-3.5">الحالة</th>
                          <th className="p-3.5 text-center">الإجراءات والمشاركة</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#f0f0f2]">
                        {filteredStudents.map((student) => {
                          const remaining = Math.max(0, (student.totalFee || 0) - (student.paidAmount || 0));
                          return (
                            <tr key={student.studentId} className="hover:bg-[#fbfbfd] transition-colors">
                              <td className="p-3.5 font-mono font-bold text-[#0066cc]">
                                {student.studentId}
                              </td>
                              <td className="p-3.5">
                                <div className="font-extrabold text-[#1d1d1f]">{student.fullName}</div>
                                <div className="text-[10px] text-gray-400">{student.country} {student.city ? `• ${student.city}` : ''}</div>
                              </td>
                              <td className="p-3.5 font-mono text-gray-700" dir="ltr">
                                {student.phone}
                              </td>
                              <td className="p-3.5">
                                <span className={`px-2.5 py-0.5 rounded-md font-bold text-xs border ${getSectionBadgeClass(student.section)}`}>
                                  شعبة ({student.section || 'أ'})
                                </span>
                              </td>
                              <td className="p-3.5 text-gray-800 font-semibold max-w-[160px] truncate">
                                {student.courseTitle}
                              </td>
                              <td className="p-3.5">
                                <div className="flex items-center gap-1.5">
                                  <span className="font-bold text-emerald-700">المدفوع: {student.paidAmount || 0} ₪</span>
                                  {student.billingType === 'installment' ? (
                                    <span className="text-[10px] bg-amber-100 text-amber-800 font-black px-1.5 py-0.2 rounded">تقسيط</span>
                                  ) : (
                                    <span className="text-[10px] bg-gray-100 text-gray-600 font-bold px-1.5 py-0.2 rounded">كاش</span>
                                  )}
                                </div>
                                {remaining > 0 ? (
                                  <div className="text-[10px] text-rose-600 font-bold">المتبقي: {remaining} ₪ {student.monthlyInstallmentAmount ? `(القسط: ${student.monthlyInstallmentAmount} ₪)` : ''}</div>
                                ) : (
                                  <div className="text-[10px] text-emerald-600 font-bold">مسدد بالكامل ✓</div>
                                )}
                              </td>
                              <td className="p-3.5">
                                <button
                                  onClick={() => {
                                    setSelectedStudentForPassword(student);
                                    setNewPasswordInput(student.password);
                                  }}
                                  className="inline-flex items-center gap-1 font-mono text-xs bg-gray-100 hover:bg-gray-200 px-2 py-1 rounded-md text-gray-800 border border-gray-300"
                                  title="تغيير كلمة المرور"
                                >
                                  <Key className="w-3 h-3 text-[#0066cc]" />
                                  <span>{student.password}</span>
                                </button>
                              </td>
                              <td className="p-3.5">
                                {getStatusBadge(student.status, student.isBanned)}
                              </td>
                              <td className="p-3.5">
                                <div className="flex items-center justify-center gap-1.5">
                                  {/* Ban / Unban Toggle Button */}
                                  <button
                                    onClick={() => handleQuickToggleBan(student)}
                                    className={`p-1.5 rounded-lg transition-colors ${
                                      student.isBanned || student.status === 'banned'
                                        ? 'bg-red-600 hover:bg-red-700 text-white animate-pulse'
                                        : 'hover:bg-red-50 text-gray-400 hover:text-red-600'
                                    }`}
                                    title={student.isBanned ? 'فك الحظر عن الطالب' : 'حظر وتجميد حساب الطالب (لعدم السداد)'}
                                  >
                                    <Ban className="w-4 h-4" />
                                  </button>

                                  {/* View / Print Official Invoice */}
                                  <button
                                    onClick={() => {
                                      const inv = localDb.generateInvoiceForStudent(student);
                                      setSelectedInvoice(inv);
                                      setShowInvoiceModal(true);
                                    }}
                                    className="p-1.5 bg-blue-50 hover:bg-blue-100 text-[#0066cc] rounded-lg transition-colors"
                                    title="استعراض وطباعة الفاتورة وسند القبض"
                                  >
                                    <FileText className="w-4 h-4" />
                                  </button>

                                  {/* Delete Invoice */}
                                  {localDb.getInvoiceByStudentId(student.studentId) && (
                                    <button
                                      onClick={() => {
                                        const inv = localDb.getInvoiceByStudentId(student.studentId);
                                        if (inv && window.confirm(`حذف فاتورة الطالب \"${student.fullName}\" (${inv.invoiceNumber}) نهائياً؟`)) {
                                          localDb.deleteInvoice(inv.invoiceNumber);
                                          refreshAllData();
                                        }
                                      }}
                                      className="p-1.5 hover:bg-rose-50 text-rose-500 rounded-lg transition-colors"
                                      title="حذف الفاتورة نهائياً"
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </button>
                                  )}

                                  {/* WhatsApp Share */}
                                  <button
                                    onClick={() => handleOpenWhatsAppShare(student)}
                                    className="p-1.5 bg-[#25D366]/10 hover:bg-[#25D366]/20 text-[#25D366] rounded-lg transition-colors"
                                    title="إرسال بيانات الدخول عبر واتساب"
                                  >
                                    <MessageCircle className="w-4 h-4" />
                                  </button>

                                  {/* Copy Share Text */}
                                  <button
                                    onClick={() => handleCopyShareMessage(student)}
                                    className="p-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
                                    title="نسخ نص التهنئة وبيانات الدخول"
                                  >
                                    {copiedStudentId === student.studentId ? (
                                      <Check className="w-4 h-4 text-emerald-600" />
                                    ) : (
                                      <Copy className="w-4 h-4" />
                                    )}
                                  </button>

                                  {/* Edit Student */}
                                  <button
                                    onClick={() => handleOpenEditStudent(student)}
                                    className="p-1.5 hover:bg-blue-50 text-[#0066cc] rounded-lg transition-colors"
                                    title="تعديل بيانات الطالب والدفعات والحظر"
                                  >
                                    <Edit3 className="w-4 h-4" />
                                  </button>

                                  {/* Delete Student */}
                                  <button
                                    onClick={() => handleDeleteStudent(student.studentId, student.fullName)}
                                    className="p-1.5 hover:bg-rose-50 text-rose-600 rounded-lg transition-colors"
                                    title="حذف الطالب نهائياً"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB: ANALYTICS & PLATFORM TRACKING */}
          {activeTab === 'analytics' && (
            <AdminAnalyticsManager />
          )}

          {/* TAB: CUSTOM COURSES MANAGEMENT */}
          {activeTab === 'custom_courses' && (
            <AdminCustomCoursesManager />
          )}

          {/* TAB 2: ATTENDANCE SESSIONS */}
          {activeTab === 'attendance_sessions' && (
            <div className="space-y-6">
              {/* Header & Create Session */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 sm:p-5 rounded-2xl border border-[#e5e5ea] shadow-xs">
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-[#1d1d1f] flex items-center gap-2">
                    <Clock className="w-5 h-5 text-[#0066cc]" />
                    جلسات الحضور المباشر ورابط الحضور التفاعلي
                  </h2>
                  <p className="text-xs text-gray-500 mt-0.5">
                    بدء جلسة جديدة للشعبة (أ / ب / ج)، نسخ الرابط، وتأكيد الحضور الإلكتروني للطلاب بالوقت والتاريخ
                  </p>
                </div>

                <button
                  onClick={() => setShowNewSessionModal(true)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#0066cc] hover:bg-[#0052a3] text-white rounded-xl text-xs sm:text-sm font-bold shadow-xs active:scale-95 transition-all"
                >
                  <Play className="w-4 h-4" />
                  <span>بدء جلسة حضور جديدة</span>
                </button>
              </div>

              {/* Sessions Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {attendanceSessions.length === 0 ? (
                  <div className="col-span-full bg-white rounded-2xl p-12 text-center border border-[#e5e5ea]">
                    <Clock className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                    <p className="text-sm font-bold text-gray-700">لا توجد جلسات حضور مسجلة حالياً</p>
                    <p className="text-xs text-gray-400 mt-1">اضغط على "بدء جلسة حضور جديدة" لإنشاء رابط حضور مباشر لطلاب الشعبة.</p>
                  </div>
                ) : (
                  attendanceSessions.map((session) => {
                    const isActive = session.status === 'active';
                    return (
                      <div
                        key={session.id}
                        className={`bg-white rounded-2xl border p-5 flex flex-col justify-between transition-all ${
                          isActive ? 'border-emerald-300 ring-2 ring-emerald-500/10 shadow-xs' : 'border-[#e5e5ea] opacity-90'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <span className={`px-2.5 py-0.5 rounded-md font-bold text-xs border ${getSectionBadgeClass(session.section)}`}>
                              شعبة ({session.section})
                            </span>
                            <span
                              className={`text-[11px] px-2 py-0.5 rounded-full font-bold ${
                                isActive ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-100 text-gray-600'
                              }`}
                            >
                              {isActive ? '🟢 جلسة نشطة' : '🔴 مغلقة ومكتملة'}
                            </span>
                          </div>

                          <h3 className="text-base font-extrabold text-[#1d1d1f] mb-1 leading-snug">
                            {session.sessionTitle}
                          </h3>
                          <p className="text-xs text-gray-500 mb-3">{session.courseTitle}</p>

                          <div className="bg-[#f5f5f7] p-3 rounded-xl space-y-1.5 text-xs text-gray-700 mb-4 font-semibold">
                            <div className="flex items-center justify-between">
                              <span>📅 التاريخ:</span>
                              <span className="font-mono text-gray-900">{session.date}</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span>⏰ وقت البدء:</span>
                              <span className="font-mono text-gray-900">{session.time}</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span>👥 عدد الحضور المسجل:</span>
                              <strong className="text-emerald-700">{session.attendees?.length || 0} طالب</strong>
                            </div>
                          </div>

                          {/* Attendee list preview */}
                          {session.attendees && session.attendees.length > 0 && (
                            <div className="mb-4">
                              <p className="text-[11px] font-bold text-gray-600 mb-1.5">الطلاب المؤكدين:</p>
                              <div className="max-h-24 overflow-y-auto space-y-1 bg-white p-2 rounded-lg border border-gray-200 text-[11px]">
                                {session.attendees.map((att, idx) => (
                                  <div key={idx} className="flex items-center justify-between text-gray-700">
                                    <span>✓ {att.studentName}</span>
                                    <span className="flex items-center gap-1.5">
                                      <span className="text-[10px] text-gray-400 font-mono">{att.confirmedAt.split(' ')[1] || ''}</span>
                                      <button
                                        onClick={() => {
                                          if (window.confirm(`حذف سجل حضور \"${att.studentName}\" من هذه الجلسة؟`)) {
                                            const rec = localDb.getAttendanceRecords().find(
                                              (r) => r.sessionNumber === session.sessionNumber && r.studentId === att.studentId
                                            );
                                            if (rec) {
                                              localDb.deleteAttendanceRecord(rec.id);
                                              refreshAllData();
                                            }
                                          }
                                        }}
                                        className="text-rose-400 hover:text-rose-600 font-bold px-1"
                                        title="حذف سجل الحضور"
                                      >
                                        ✕
                                      </button>
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Actions */}
                        <div className="pt-3 border-t border-[#f0f0f2] space-y-2">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleCopySessionLink(session)}
                              className="flex-1 py-2 bg-[#0066cc]/10 hover:bg-[#0066cc]/20 text-[#0066cc] rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5"
                            >
                              {copiedLinkSessionId === session.id ? (
                                <>
                                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                                  <span className="text-emerald-600">تم نسخ الرابط!</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5" />
                                  <span>نسخ رابط الحضور</span>
                                </>
                              )}
                            </button>

                            <button
                              onClick={() => handleWhatsAppSessionLink(session)}
                              className="p-2 bg-[#25D366]/10 hover:bg-[#25D366]/20 text-[#25D366] rounded-xl transition-colors"
                              title="إرسال الرابط للجروب"
                            >
                              <MessageCircle className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="flex items-center justify-between gap-2 pt-1">
                            {isActive && (
                              <button
                                onClick={() => handleCloseSession(session.id)}
                                className="text-xs text-amber-700 hover:text-amber-900 font-bold flex items-center gap-1"
                              >
                                <StopCircle className="w-3.5 h-3.5" />
                                <span>إنهاء الجلسة</span>
                              </button>
                            )}

                            <button
                              onClick={() => handleDeleteSession(session.id)}
                              className="text-xs text-rose-600 hover:text-rose-800 font-bold flex items-center gap-1 mr-auto"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>حذف</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          )}

          {/* TAB 3: CERTIFICATES */}
          {activeTab === 'cert_templates' && (
            <div className="space-y-4">
              <h2 className="text-lg font-black text-[#1d1d1f]">إدارة قوالب الشهادات</h2>
              <CertTemplatesManager />
            </div>
          )}

          {activeTab === 'certificates' && (
            <div className="space-y-6">
              {/* Header & Issue Cert Form */}
              <div className="bg-white p-5 sm:p-6 rounded-2xl border border-[#e5e5ea] shadow-xs">
                <h2 className="text-base sm:text-lg font-bold text-[#1d1d1f] flex items-center gap-2 mb-4">
                  <Award className="w-5 h-5 text-[#0066cc]" />
                  إصدار وتوليد شهادة تخرج معتمدة جديدة
                </h2>

                <form onSubmit={handleGenerateCertSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">اسم الطالب للخريج *</label>
                    <input
                      type="text"
                      value={certStudentName}
                      onChange={(e) => setCertStudentName(e.target.value)}
                      placeholder="اكتب اسم الطالب رباعياً..."
                      className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs font-bold text-[#1d1d1f] focus:border-[#0066cc] focus:bg-white focus:outline-none placeholder:text-gray-400"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">المسار التدريبي</label>
                    <select
                      value={certCourseTier}
                      onChange={(e) => setCertCourseTier(e.target.value as CourseTier)}
                      className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs font-bold text-[#1d1d1f] focus:border-[#0066cc] focus:bg-white focus:outline-none"
                    >
                      {COURSES.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">التقدير والدرجة</label>
                    <select
                      value={certGrade}
                      onChange={(e) => setCertGrade(e.target.value as any)}
                      className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs font-bold text-[#1d1d1f] focus:border-[#0066cc] focus:bg-white focus:outline-none"
                    >
                      <option value="ممتاز مع مرتبة الشرف">ممتاز مع مرتبة الشرف</option>
                      <option value="امتياز">امتياز</option>
                      <option value="جيد جداً مرتفع">جيد جداً مرتفع</option>
                    </select>
                  </div>

                  <div className="flex items-end">
                    <button
                      type="submit"
                      className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs"
                    >
                      + توليد الشهادة الرسمية
                    </button>
                  </div>
                </form>
              </div>

              {/* Certificates List */}
              <div className="bg-white rounded-2xl border border-[#e5e5ea] overflow-hidden shadow-xs">
                {certificates.length === 0 ? (
                  <div className="p-12 text-center text-gray-500">
                    <Award className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                    <p className="text-sm font-bold text-gray-700">لا توجد شهادات معتمدة صادرة حالياً</p>
                    <p className="text-xs text-gray-400 mt-1">قم بتوليد أول شهادة رسمية عبر النموذج أعلاه.</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-right text-xs">
                      <thead className="bg-[#f9f9fb] border-b border-[#e5e5ea] text-gray-600 font-extrabold">
                        <tr>
                          <th className="p-3.5">رقم الشهادة</th>
                          <th className="p-3.5">اسم الخريج</th>
                          <th className="p-3.5">الدورة التدريبية</th>
                          <th className="p-3.5">التقدير</th>
                          <th className="p-3.5">تاريخ الإصدار</th>
                          <th className="p-3.5 text-center">الإجراءات</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#f0f0f2]">
                        {certificates.map((cert) => (
                          <tr key={cert.id} className="hover:bg-[#fbfbfd] transition-colors">
                            <td className="p-3.5 font-mono font-bold text-[#0066cc]">
                              {cert.certificateCode}
                            </td>
                            <td className="p-3.5 font-bold text-gray-900">{cert.studentName}</td>
                            <td className="p-3.5 text-gray-700">{cert.courseTitle}</td>
                            <td className="p-3.5">
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-200">
                                {cert.grade || 'ممتاز'}
                              </span>
                            </td>
                            <td className="p-3.5 font-mono text-gray-500">{cert.issueDate}</td>
                            <td className="p-3.5 text-center">
                              <div className="flex items-center justify-center gap-1.5">
                                {onViewCertificate && (
                                  <button
                                    onClick={() => onViewCertificate(cert)}
                                    className="p-1.5 bg-[#0066cc]/10 hover:bg-[#0066cc]/20 text-[#0066cc] rounded-lg transition-colors"
                                    title="معاينة وطباعة الشهادة"
                                  >
                                    <Eye className="w-4 h-4" />
                                  </button>
                                )}

                                {/* Copy Cert Verification Link */}
                                <button
                                  onClick={() => handleCopyCertLink(cert)}
                                  className="p-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
                                  title="نسخ رابط التحقق المباشر من الشهادة"
                                >
                                  {copiedCertId === cert.id ? (
                                    <Check className="w-4 h-4 text-emerald-600" />
                                  ) : (
                                    <Copy className="w-4 h-4" />
                                  )}
                                </button>

                                {/* WhatsApp Share */}
                                <button
                                  onClick={() => handleWhatsAppCertLink(cert)}
                                  className="p-1.5 bg-[#25D366]/10 hover:bg-[#25D366]/20 text-[#25D366] rounded-lg transition-colors"
                                  title="إرسال رابط الشهادة للطالب عبر واتساب"
                                >
                                  <MessageCircle className="w-4 h-4" />
                                </button>

                                {/* Delete Cert */}
                                <button
                                  onClick={() => handleDeleteCert(cert.id)}
                                  className="p-1.5 hover:bg-rose-50 text-rose-600 rounded-lg transition-colors"
                                  title="حذف الشهادة نهائياً"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 4: POSTS & ANNOUNCEMENTS */}
          {activeTab === 'posts' && (
            <AdminPostsManager posts={posts} onDataChanged={refreshAllData} />
          )}

          {/* TAB 5: SUPPORT TICKETS */}
          {activeTab === 'tickets' && (
            <div className="space-y-6">
              <div className="bg-white p-5 rounded-2xl border border-[#e5e5ea] shadow-xs">
                <h2 className="text-base sm:text-lg font-bold text-[#1d1d1f] flex items-center gap-2 mb-1">
                  <LifeBuoy className="w-5 h-5 text-[#0066cc]" />
                  تذاكر الدعم الفني والمحادثات المباشرة
                </h2>
                <p className="text-xs text-gray-500">
                  متابعة طلبات المساعدة الفنية، فك الحمايات، والتفعيل
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {tickets.length === 0 ? (
                  <div className="col-span-full bg-white rounded-2xl p-12 text-center border border-[#e5e5ea]">
                    <LifeBuoy className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                    <p className="text-sm font-bold text-gray-700">لا توجد تذاكر دعم فني حالياً</p>
                  </div>
                ) : (
                  tickets.map((t) => (
                    <div key={t.id} className="bg-white rounded-2xl border border-[#e5e5ea] p-5 shadow-xs flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-mono text-xs font-bold text-[#0066cc]">{t.ticketNumber}</span>
                          <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-amber-100 text-amber-800">
                            {t.status === 'open' ? 'مفتوحة' : t.status === 'resolved' ? 'تم الحل' : 'قيد المتابعة'}
                          </span>
                        </div>
                        <h4 className="text-sm font-bold text-gray-900 mb-1">{t.subject}</h4>
                        <p className="text-xs text-gray-600 mb-3">👤 {t.userFullName} ({t.userPhone})</p>

                        <div className="bg-[#f5f5f7] p-3 rounded-xl space-y-2 max-h-36 overflow-y-auto mb-4">
                          {t.messages?.map((m) => (
                            <div key={m.id} className={`text-xs p-2 rounded-lg ${m.sender === 'admin' ? 'bg-[#0066cc]/10 text-right' : 'bg-white text-right'}`}>
                              <span className="font-bold text-[10px] text-gray-500 block mb-0.5">{m.senderName}:</span>
                              <span className="text-gray-800">{m.message}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-3 border-t border-[#f0f0f2] flex items-center justify-between">
                        <button
                          onClick={() => {
                            localDb.updateTicketStatus(t.id, 'resolved');
                            refreshAllData();
                          }}
                          className="text-xs text-emerald-700 hover:text-emerald-900 font-bold"
                        >
                          ✓ تم الحل وإغلاق التذكرة
                        </button>

                        <button
                          onClick={() => {
                            if (window.confirm('حذف التذكرة نهائياً؟')) {
                              localDb.deleteTicket(t.id);
                              refreshAllData();
                            }
                          }}
                          className="text-xs text-rose-600 hover:text-rose-800 font-bold"
                        >
                          حذف
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB 6: CONSULTATIONS */}
          {activeTab === 'consultations' && (
            <div className="space-y-6">
              <div className="bg-white p-5 rounded-2xl border border-[#e5e5ea] shadow-xs">
                <h2 className="text-base sm:text-lg font-bold text-[#1d1d1f] flex items-center gap-2">
                  <PhoneCall className="w-5 h-5 text-[#0066cc]" />
                  طلبات الاستشارات الفنية وحجز المواعيد
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {consultations.length === 0 ? (
                  <div className="col-span-full bg-white rounded-2xl p-12 text-center border border-[#e5e5ea]">
                    <PhoneCall className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                    <p className="text-sm font-bold text-gray-700">لا توجد طلبات استشارة جديدة</p>
                  </div>
                ) : (
                  consultations.map((c) => (
                    <div key={c.id} className="bg-white rounded-2xl border border-[#e5e5ea] p-5 shadow-xs flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-bold text-[#0066cc]">{c.fullName}</span>
                          <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${c.status === 'contacted' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                            {c.status === 'contacted' ? 'تم التواصل' : 'طلب جديد'}
                          </span>
                        </div>
                        <p className="text-xs font-mono text-gray-600 mb-1" dir="ltr">{c.phone}</p>
                        <p className="text-xs text-gray-500 mb-2">📍 {c.country} {c.city ? `• ${c.city}` : ''}</p>
                        {c.details && <p className="text-xs text-gray-700 bg-gray-50 p-2.5 rounded-xl mb-3 leading-relaxed">{c.details}</p>}
                      </div>

                      <div className="pt-3 border-t border-[#f0f0f2] flex items-center justify-between">
                        <button
                          onClick={() => {
                            localDb.updateConsultationStatus(c.id, c.status === 'contacted' ? 'pending' : 'contacted');
                            refreshAllData();
                          }}
                          className="text-xs text-blue-600 hover:text-blue-800 font-bold"
                        >
                          {c.status === 'contacted' ? 'إعادة كطلب جديد' : 'تحديد كـ "تم التواصل"'}
                        </button>
                        <button
                          onClick={() => {
                            if (window.confirm('حذف هذا الطلب؟')) {
                              localDb.deleteConsultation(c.id);
                              refreshAllData();
                            }
                          }}
                          className="text-xs text-rose-600 hover:text-rose-800 font-bold"
                        >
                          حذف
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB 7: CUSTOM ORDERS */}
          {activeTab === 'custom_orders' && (
            <div className="space-y-6">
              <div className="bg-white p-5 rounded-2xl border border-[#e5e5ea] shadow-xs">
                <h2 className="text-base sm:text-lg font-bold text-[#1d1d1f] flex items-center gap-2">
                  <Building className="w-5 h-5 text-[#0066cc]" />
                  طلبات تدريب الورش والمحلات الخاصة
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {customOrders.length === 0 ? (
                  <div className="col-span-full bg-white rounded-2xl p-12 text-center border border-[#e5e5ea]">
                    <Building className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                    <p className="text-sm font-bold text-gray-700">لا توجد طلبات تدريب مخصصة حالياً</p>
                  </div>
                ) : (
                  customOrders.map((o) => (
                    <div key={o.id} className="bg-white rounded-2xl border border-[#e5e5ea] p-5 shadow-xs flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-bold text-gray-900">{o.shopOrWorkshopName || o.fullName}</span>
                          <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-blue-100 text-blue-800">
                            {o.status === 'reviewed' ? 'تمت المراجعة' : 'طلب جديد'}
                          </span>
                        </div>
                        <p className="text-xs text-gray-600 font-mono mb-1" dir="ltr">{o.phone}</p>
                        <p className="text-xs text-gray-500 mb-2">📍 {o.country} • عدد المتدربين: {o.studentCount || o.traineesCount || 1}</p>
                        {o.notes && <p className="text-xs text-gray-700 bg-gray-50 p-2.5 rounded-xl mb-3">{o.notes}</p>}
                      </div>

                      <div className="pt-3 border-t border-[#f0f0f2] flex items-center justify-between">
                        <button
                          onClick={() => {
                            localDb.updateCustomOrderStatus(o.id, o.status === 'reviewed' ? 'new' : 'reviewed');
                            refreshAllData();
                          }}
                          className="text-xs text-blue-600 hover:text-blue-800 font-bold"
                        >
                          {o.status === 'reviewed' ? 'إعادة كـ جديد' : 'تحديد كـ "تمت المراجعة"'}
                        </button>
                        <button
                          onClick={() => {
                            if (window.confirm('حذف هذا الطلب؟')) {
                              localDb.deleteCustomOrder(o.id);
                              refreshAllData();
                            }
                          }}
                          className="text-xs text-rose-600 hover:text-rose-800 font-bold"
                        >
                          حذف
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB 8: REVIEWS */}
          {activeTab === 'reviews' && (
            <div className="space-y-6">
              <div className="bg-white p-5 rounded-2xl border border-[#e5e5ea] shadow-xs">
                <h2 className="text-base sm:text-lg font-bold text-[#1d1d1f] flex items-center gap-2">
                  <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
                  تقييمات وآراء الطلاب
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {reviews.length === 0 ? (
                  <div className="col-span-full bg-white rounded-2xl p-12 text-center border border-[#e5e5ea]">
                    <Star className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                    <p className="text-sm font-bold text-gray-700">لا توجد تقييمات مسجلة حالياً</p>
                  </div>
                ) : (
                  reviews.map((r) => (
                    <div key={r.id} className="bg-white rounded-2xl border border-[#e5e5ea] p-5 shadow-xs flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-bold text-sm text-gray-900">{r.name}</span>
                          <span className="text-xs text-amber-500 font-bold">★ {r.rating}</span>
                        </div>
                        <p className="text-xs text-gray-600 leading-relaxed mb-3">"{r.comment}"</p>
                        <p className="text-[10px] text-gray-400">📍 {r.location || r.country || 'فلسطين'} • {r.date}</p>
                      </div>

                      <div className="pt-3 border-t border-[#f0f0f2] flex items-center justify-between">
                        <button
                          onClick={() => {
                            localDb.toggleReviewVerification(r.id);
                            refreshAllData();
                          }}
                          className="text-xs text-emerald-700 hover:text-emerald-900 font-bold"
                        >
                          {r.verified ? 'معتمد وموثق ✓' : 'توثيق التقييم'}
                        </button>
                        <button
                          onClick={() => {
                            if (window.confirm('حذف هذا التقييم؟')) {
                              localDb.deleteReview(r.id);
                              refreshAllData();
                            }
                          }}
                          className="text-xs text-rose-600 hover:text-rose-800 font-bold"
                        >
                          حذف
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB: QUIZZES & EXAMS */}
          {activeTab === 'quizzes' && (
            <AdminQuizzesManager />
          )}

          {/* TAB: SITE CONTENT & DYNAMIC MANAGEMENT */}
          {activeTab === 'site_content' && (
            <AdminSiteContentManager />
          )}

          {/* TAB: SETTINGS & MAINTENANCE */}
          {activeTab === 'settings' && (
            <AdminSettingsManager onDataChanged={refreshAllData} />
          )}

          {/* TAB 10: BACKUP & EXPORT */}
          {activeTab === 'backup' && (
            <div className="bg-white rounded-3xl border border-[#e5e5ea] p-6 shadow-xs space-y-6">
              <div>
                <h2 className="text-base sm:text-lg font-bold text-[#1d1d1f] flex items-center gap-2">
                  <Download className="w-5 h-5 text-[#0066cc]" />
                  النسخ الاحتياطي واستعادة البيانات
                </h2>
                <p className="text-xs text-gray-500 mt-1">
                  تصدير نسخة احتياطية كاملة بصيغة JSON وحفظها بأمان، أو استرجاع بيانات سابقة
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  onClick={() => {
                    const json = localDb.exportFullDatabaseJSON();
                    const blob = new Blob([json], { type: 'application/json' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = `yazan_academy_backup_${new Date().toISOString().split('T')[0]}.json`;
                    a.click();
                  }}
                  className="p-5 rounded-2xl bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-900 flex flex-col items-center justify-center gap-2 font-bold text-sm transition-all"
                >
                  <Download className="w-6 h-6 text-[#0066cc]" />
                  <span>تصدير نسخة احتياطية (JSON)</span>
                  <span className="text-xs font-normal text-blue-700">تحميل كافة الطلاب والشهادات والجلسات</span>
                </button>

                <label className="p-5 rounded-2xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-900 flex flex-col items-center justify-center gap-2 font-bold text-sm transition-all cursor-pointer">
                  <Upload className="w-6 h-6 text-emerald-700" />
                  <span>استيراد نسخة احتياطية</span>
                  <span className="text-xs font-normal text-emerald-700">رفع ملف JSON لاستعادة البيانات</span>
                  <input
                    type="file"
                    accept=".json"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      const reader = new FileReader();
                      reader.onload = (event) => {
                        const content = event.target?.result as string;
                        if (content) {
                          const success = localDb.importDatabaseJSON(content);
                          if (success) {
                            alert('تم استيراد النسخة الاحتياطية بنجاح!');
                            refreshAllData();
                          } else {
                            alert('فشل استيراد الملف، تأكد من صحة ملف الـ JSON');
                          }
                        }
                      };
                      reader.readAsText(file);
                    }}
                  />
                </label>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* MODAL: ADD STUDENT (Clean placeholders, no hardcoded values) */}
      {showAddStudentModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-xl rounded-3xl p-6 shadow-2xl border border-[#e5e5ea] animate-in fade-in max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-[#e5e5ea] mb-4">
              <h3 className="text-base font-bold text-[#1d1d1f] flex items-center gap-2">
                <UserPlus className="w-5 h-5 text-[#0066cc]" />
                تسجيل طالب جديد في الشعبة
              </h3>
              <button
                onClick={() => setShowAddStudentModal(false)}
                className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 flex items-center justify-center"
              >
                <XCircle className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddStudentSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">اسم الطالب الرباعي *</label>
                  <input
                    type="text"
                    value={newStudentName}
                    onChange={(e) => setNewStudentName(e.target.value)}
                    placeholder="مثال: يزن أحمد السلاق..."
                    className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs font-bold text-[#1d1d1f] focus:border-[#0066cc] focus:bg-white focus:outline-none placeholder:text-gray-400"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">رقم الهاتف / الواتساب *</label>
                  <input
                    type="tel"
                    value={newStudentPhone}
                    onChange={(e) => setNewStudentPhone(e.target.value)}
                    placeholder="مثال: 0598951793 أو +970..."
                    className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs font-bold text-[#1d1d1f] focus:border-[#0066cc] focus:bg-white focus:outline-none placeholder:text-gray-400"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">الشعبة التدريبية</label>
                  <select
                    value={newStudentSection}
                    onChange={(e) => setNewStudentSection(e.target.value as ClassSection)}
                    className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs font-bold text-[#1d1d1f] focus:border-[#0066cc] focus:bg-white focus:outline-none"
                  >
                    <option value="أ">شعبة (أ)</option>
                    <option value="ب">شعبة (ب)</option>
                    <option value="ج">شعبة (ج)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">الدورة التدريبية</label>
                  <select
                    value={newStudentCourseTier}
                    onChange={(e) => {
                      const tier = e.target.value as CourseTier;
                      setNewStudentCourseTier(tier);
                      // automatically update standard price according to selection
                      if (newStudentBillingType === 'installment') {
                        setNewStudentTotalFee(tier === 'fundamentals' ? '900' : '3800');
                      } else {
                        setNewStudentTotalFee(tier === 'fundamentals' ? '600' : '3000');
                      }
                    }}
                    className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs font-bold text-[#1d1d1f] focus:border-[#0066cc] focus:bg-white focus:outline-none"
                  >
                    {COURSES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">حالة التدريب</label>
                  <select
                    value={newStudentStatus}
                    onChange={(e) => setNewStudentStatus(e.target.value as StudentStatus)}
                    className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs font-bold text-[#1d1d1f] focus:border-[#0066cc] focus:bg-white focus:outline-none"
                  >
                    <option value="started">بدأ التدريب</option>
                    <option value="active">نشط ومستمر</option>
                    <option value="completed">أنهى الدورة</option>
                    <option value="graduated">خريج معتمد</option>
                    <option value="banned">محظور / معلق</option>
                  </select>
                </div>
              </div>

              {/* Billing / Installment Type Selection */}
              <div className="bg-blue-50/60 border border-blue-200/80 p-3.5 rounded-2xl space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-[#0066cc] flex items-center gap-1.5">
                    <CreditCard className="w-4 h-4" />
                    <span>نظام السداد والرسوم</span>
                  </span>
                  <div className="flex items-center gap-2">
                    <label className="inline-flex items-center gap-1 text-xs font-bold text-gray-700 cursor-pointer">
                      <input
                        type="radio"
                        name="newBillingType"
                        value="cash"
                        checked={newStudentBillingType === 'cash'}
                        onChange={() => {
                          setNewStudentBillingType('cash');
                          setNewStudentTotalFee(newStudentCourseTier === 'fundamentals' ? '600' : '3000');
                        }}
                        className="text-[#0066cc]"
                      />
                      <span>كاش ({newStudentCourseTier === 'fundamentals' ? '600 ₪' : '3000 ₪'})</span>
                    </label>

                    <label className="inline-flex items-center gap-1 text-xs font-bold text-gray-700 cursor-pointer">
                      <input
                        type="radio"
                        name="newBillingType"
                        value="installment"
                        checked={newStudentBillingType === 'installment'}
                        onChange={() => {
                          setNewStudentBillingType('installment');
                          setNewStudentTotalFee(newStudentCourseTier === 'fundamentals' ? '900' : '3800');
                        }}
                        className="text-[#0066cc]"
                      />
                      <span>تقسيط ({newStudentCourseTier === 'fundamentals' ? '900 ₪' : '3800 ₪'})</span>
                    </label>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-700 mb-1">الرسوم الإجمالية المعتمدة (₪) *</label>
                    <input
                      type="number"
                      value={newStudentTotalFee}
                      onChange={(e) => setNewStudentTotalFee(e.target.value)}
                      placeholder="3000 أو 3800"
                      className="w-full bg-white border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs font-bold text-[#1d1d1f] focus:border-[#0066cc] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-gray-700 mb-1">الدفعة الأولى / المدفوع حالياً (₪)</label>
                    <input
                      type="number"
                      value={newStudentPaidAmount}
                      onChange={(e) => setNewStudentPaidAmount(e.target.value)}
                      placeholder="مثال: 500 أو 1000"
                      className="w-full bg-white border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs font-bold text-[#1d1d1f] focus:border-[#0066cc] focus:outline-none"
                    />
                  </div>
                </div>

                {newStudentBillingType === 'installment' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-blue-200/50">
                    <div>
                      <label className="block text-[11px] font-bold text-gray-700 mb-1">عدد أشهر التقسيط</label>
                      <select
                        value={newStudentInstallmentMonths}
                        onChange={(e) => setNewStudentInstallmentMonths(Number(e.target.value))}
                        className="w-full bg-white border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs font-bold text-[#1d1d1f]"
                      >
                        <option value={2}>شهرين (دفعتين)</option>
                        <option value={3}>3 أشهر (3 دفعات)</option>
                        <option value={4}>4 أشهر (4 دفعات - افتراضي)</option>
                        <option value={5}>5 أشهر (5 دفعات)</option>
                        <option value={6}>6 أشهر (6 دفعات)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-gray-700 mb-1">موعد استحقاق الدفعة القادمة</label>
                      <input
                        type="date"
                        value={newStudentNextDueDate}
                        onChange={(e) => setNewStudentNextDueDate(e.target.value)}
                        className="w-full bg-white border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs font-bold text-[#1d1d1f]"
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">كلمة مرور بوابة الطالب</label>
                  <input
                    type="text"
                    value={newStudentPassword}
                    onChange={(e) => setNewStudentPassword(e.target.value)}
                    placeholder="افتراضي: 123456 أو كلمة مخصصة"
                    className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs font-bold text-[#1d1d1f] focus:border-[#0066cc] focus:bg-white focus:outline-none placeholder:text-gray-400 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">المدينة / المنطقة (اختياري)</label>
                  <input
                    type="text"
                    value={newStudentCity}
                    onChange={(e) => setNewStudentCity(e.target.value)}
                    placeholder="مثال: رام الله / نابلس / غزة..."
                    className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs font-bold text-[#1d1d1f] focus:border-[#0066cc] focus:bg-white focus:outline-none placeholder:text-gray-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">ملاحظات إضافية (اختياري)</label>
                <textarea
                  rows={2}
                  value={newStudentNotes}
                  onChange={(e) => setNewStudentNotes(e.target.value)}
                  placeholder="أي ملاحظات خاصة بالطالب أو مواعيد الدفع..."
                  className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl p-2.5 text-xs font-bold text-[#1d1d1f] focus:border-[#0066cc] focus:bg-white focus:outline-none placeholder:text-gray-400"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-4 border-t border-[#e5e5ea]">
                <button
                  type="button"
                  onClick={() => setShowAddStudentModal(false)}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-xs font-bold transition-colors"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#0066cc] hover:bg-[#0052a3] text-white rounded-xl text-xs font-bold transition-all shadow-xs"
                >
                  حفظ وتسجيل الطالب
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: EDIT STUDENT */}
      {selectedStudentForEdit && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-3xl p-6 shadow-2xl border border-[#e5e5ea] animate-in fade-in">
            <div className="flex items-center justify-between pb-3 border-b border-[#e5e5ea] mb-4">
              <h3 className="text-base font-bold text-[#1d1d1f] flex items-center gap-2">
                <Edit3 className="w-5 h-5 text-[#0066cc]" />
                تعديل بيانات الطالب ({selectedStudentForEdit.studentId})
              </h3>
              <button
                onClick={() => setSelectedStudentForEdit(null)}
                className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 flex items-center justify-center"
              >
                <XCircle className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveEditStudent} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">اسم الطالب</label>
                <input
                  type="text"
                  value={editStudentName}
                  onChange={(e) => setEditStudentName(e.target.value)}
                  placeholder="اسم الطالب..."
                  className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs font-bold text-[#1d1d1f]"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">رقم الهاتف</label>
                  <input
                    type="tel"
                    value={editStudentPhone}
                    onChange={(e) => setEditStudentPhone(e.target.value)}
                    placeholder="رقم الهاتف..."
                    className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs font-bold text-[#1d1d1f]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">الشعبة</label>
                  <select
                    value={editStudentSection}
                    onChange={(e) => setEditStudentSection(e.target.value as ClassSection)}
                    className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs font-bold text-[#1d1d1f]"
                  >
                    <option value="أ">شعبة (أ)</option>
                    <option value="ب">شعبة (ب)</option>
                    <option value="ج">شعبة (ج)</option>
                  </select>
                </div>
              </div>

              {/* Financial & Billing Details */}
              <div className="bg-blue-50/60 border border-blue-200/80 p-3 rounded-2xl space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-[#0066cc] flex items-center gap-1">
                    <CreditCard className="w-3.5 h-3.5" />
                    <span>نظام السداد والرسوم</span>
                  </span>
                  <div className="flex items-center gap-2">
                    <label className="inline-flex items-center gap-1 text-xs font-bold text-gray-700 cursor-pointer">
                      <input
                        type="radio"
                        name="editBillingType"
                        value="cash"
                        checked={editStudentBillingType === 'cash'}
                        onChange={() => setEditStudentBillingType('cash')}
                        className="text-[#0066cc]"
                      />
                      <span>كاش</span>
                    </label>

                    <label className="inline-flex items-center gap-1 text-xs font-bold text-gray-700 cursor-pointer">
                      <input
                        type="radio"
                        name="editBillingType"
                        value="installment"
                        checked={editStudentBillingType === 'installment'}
                        onChange={() => setEditStudentBillingType('installment')}
                        className="text-[#0066cc]"
                      />
                      <span>تقسيط</span>
                    </label>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-700 mb-1">الرسوم الإجمالية (₪)</label>
                    <input
                      type="number"
                      value={editStudentTotalFee}
                      onChange={(e) => setEditStudentTotalFee(e.target.value)}
                      placeholder="الرسوم..."
                      className="w-full bg-white border border-[#d2d2d7] rounded-xl px-3 py-1.5 text-xs font-bold text-[#1d1d1f]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-gray-700 mb-1">المدفوع حالياً (₪)</label>
                    <input
                      type="number"
                      value={editStudentPaidAmount}
                      onChange={(e) => setEditStudentPaidAmount(e.target.value)}
                      placeholder="المدفوع..."
                      className="w-full bg-white border border-[#d2d2d7] rounded-xl px-3 py-1.5 text-xs font-bold text-[#1d1d1f]"
                    />
                  </div>
                </div>

                {editStudentBillingType === 'installment' && (
                  <div className="grid grid-cols-2 gap-3 pt-2 border-t border-blue-200/50">
                    <div>
                      <label className="block text-[11px] font-bold text-gray-700 mb-1">أشهر التقسيط</label>
                      <select
                        value={editStudentInstallmentMonths}
                        onChange={(e) => setEditStudentInstallmentMonths(Number(e.target.value))}
                        className="w-full bg-white border border-[#d2d2d7] rounded-xl px-3 py-1.5 text-xs font-bold text-[#1d1d1f]"
                      >
                        <option value={2}>شهرين</option>
                        <option value={3}>3 أشهر</option>
                        <option value={4}>4 أشهر</option>
                        <option value={5}>5 أشهر</option>
                        <option value={6}>6 أشهر</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-gray-700 mb-1">تاريخ الدفعة القادمة</label>
                      <input
                        type="date"
                        value={editStudentNextDueDate}
                        onChange={(e) => setEditStudentNextDueDate(e.target.value)}
                        className="w-full bg-white border border-[#d2d2d7] rounded-xl px-3 py-1.5 text-xs font-bold text-[#1d1d1f]"
                      />
                    </div>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">حالة الطالب التدريبية</label>
                <select
                  value={editStudentStatus}
                  onChange={(e) => setEditStudentStatus(e.target.value as StudentStatus)}
                  className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs font-bold text-[#1d1d1f]"
                >
                  <option value="started">بدأ التدريب</option>
                  <option value="active">نشط ومستمر</option>
                  <option value="completed">أنهى الدورة</option>
                  <option value="graduated">خريج معتمد</option>
                  <option value="banned">محظور / معلق الحساب</option>
                </select>
              </div>

              {/* BAN / SUSPENSION CONTROLS BLOCK */}
              <div className={`p-3.5 rounded-2xl border transition-all ${
                editStudentIsBanned
                  ? 'bg-red-50/80 border-red-300 ring-2 ring-red-500/20'
                  : 'bg-gray-50 border-gray-200'
              }`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ShieldAlert className={`w-4 h-4 ${editStudentIsBanned ? 'text-red-600' : 'text-gray-400'}`} />
                    <span className={`text-xs font-black ${editStudentIsBanned ? 'text-red-700' : 'text-gray-700'}`}>
                      تجميد وإيقاف عضوية الحساب (حظر لعدم السداد)
                    </span>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={editStudentIsBanned}
                      onChange={(e) => setEditStudentIsBanned(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-10 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-red-600"></div>
                  </label>
                </div>

                {editStudentIsBanned && (
                  <div className="mt-3 space-y-2.5 pt-2.5 border-t border-red-200 animate-in fade-in">
                    <div>
                      <label className="block text-[11px] font-bold text-red-900 mb-1">
                        عنوان إشعار الحظر للطالب:
                      </label>
                      <input
                        type="text"
                        value={editStudentBanTitle}
                        onChange={(e) => setEditStudentBanTitle(e.target.value)}
                        placeholder="تنبيه إداري: تم تجميد وإيقاف عضوية الحساب..."
                        className="w-full bg-white border border-red-300 rounded-xl px-3 py-1.5 text-xs font-bold text-red-950 focus:border-red-600 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-red-900 mb-1">
                        نص رسالة الحظر والمهلة المحددة:
                      </label>
                      <textarea
                        rows={2}
                        value={editStudentBanMessage}
                        onChange={(e) => setEditStudentBanMessage(e.target.value)}
                        placeholder="عليك تسديد الدفعات المتبقية خلال 4 ايام والا سيتم حظرك بشكل نهائي..."
                        className="w-full bg-white border border-red-300 rounded-xl p-2 text-xs font-bold text-red-950 focus:border-red-600 focus:outline-none leading-relaxed"
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#e5e5ea]">
                <button
                  type="button"
                  onClick={() => setSelectedStudentForEdit(null)}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-xl text-xs font-bold"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#0066cc] text-white rounded-xl text-xs font-bold"
                >
                  حفظ التعديلات
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: CHANGE STUDENT PASSWORD */}
      {selectedStudentForPassword && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-sm rounded-3xl p-6 shadow-2xl border border-[#e5e5ea] animate-in fade-in">
            <div className="flex items-center justify-between pb-3 border-b border-[#e5e5ea] mb-3">
              <h3 className="text-sm font-bold text-[#1d1d1f] flex items-center gap-1.5">
                <Key className="w-4 h-4 text-[#0066cc]" />
                تغيير كلمة مرور الطالب
              </h3>
              <button
                onClick={() => setSelectedStudentForPassword(null)}
                className="w-7 h-7 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center text-xs"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-gray-500 mb-3">
              الطالب: <strong className="text-gray-900">{selectedStudentForPassword.fullName}</strong>
            </p>

            <form onSubmit={handleSavePasswordChange} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">كلمة المرور الجديدة</label>
                <input
                  type="text"
                  value={newPasswordInput}
                  onChange={(e) => setNewPasswordInput(e.target.value)}
                  placeholder="أدخل كلمة المرور الجديدة..."
                  className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs font-bold font-mono text-[#1d1d1f]"
                  required
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedStudentForPassword(null)}
                  className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-xs font-bold"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-[#0066cc] text-white rounded-lg text-xs font-bold"
                >
                  حفظ
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: CREATE ATTENDANCE SESSION */}
      {showNewSessionModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-3xl p-6 shadow-2xl border border-[#e5e5ea] animate-in fade-in">
            <div className="flex items-center justify-between pb-3 border-b border-[#e5e5ea] mb-4">
              <h3 className="text-base font-bold text-[#1d1d1f] flex items-center gap-2">
                <Play className="w-5 h-5 text-emerald-600" />
                بدء جلسة حضور لمحاضرة مباشرة
              </h3>
              <button
                onClick={() => setShowNewSessionModal(false)}
                className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 flex items-center justify-center"
              >
                <XCircle className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateSessionSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">الشعبة المستهدفة *</label>
                  <select
                    value={sessionSection}
                    onChange={(e) => setSessionSection(e.target.value as ClassSection)}
                    className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs font-bold text-[#1d1d1f]"
                  >
                    <option value="أ">شعبة (أ)</option>
                    <option value="ب">شعبة (ب)</option>
                    <option value="ج">شعبة (ج)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">رقم المحاضرة</label>
                  <select
                    value={sessionNumber}
                    onChange={(e) => setSessionNumber(Number(e.target.value))}
                    className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs font-bold text-[#1d1d1f]"
                  >
                    {Array.from({ length: 18 }, (_, i) => (
                      <option key={i + 1} value={i + 1}>
                        المحاضرة {i + 1}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">عنوان موضوع المحاضرة</label>
                <input
                  type="text"
                  value={sessionTitle}
                  onChange={(e) => setSessionTitle(e.target.value)}
                  placeholder={`مثال: المحاضرة ${sessionNumber}: تفليش وتخطي حمايات أجهزة شاومي وسامسونج...`}
                  className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs font-bold text-[#1d1d1f] placeholder:text-gray-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">تاريخ الجلسة</label>
                  <input
                    type="date"
                    value={sessionDate}
                    onChange={(e) => setSessionDate(e.target.value)}
                    className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs font-bold text-[#1d1d1f]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">ساعة البدء</label>
                  <input
                    type="time"
                    value={sessionTime}
                    onChange={(e) => setSessionTime(e.target.value)}
                    className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl px-3 py-2 text-xs font-bold text-[#1d1d1f]"
                    required
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#e5e5ea]">
                <button
                  type="button"
                  onClick={() => setShowNewSessionModal(false)}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-xl text-xs font-bold"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold"
                >
                  بدء الجلسة وتوليد الرابط
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: STUDENT INVOICE */}
      <StudentInvoiceModal
        isOpen={showInvoiceModal}
        invoice={selectedInvoice}
        onClose={() => {
          setShowInvoiceModal(false);
          setSelectedInvoice(null);
        }}
      />
    </div>
  );
};
