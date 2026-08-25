import React, { useState, useEffect } from 'react';
import {
  UserCheck,
  Lock,
  LogOut,
  Calendar,
  Award,
  CheckCircle2,
  XCircle,
  Clock,
  AlertCircle,
  MessageCircle,
  ExternalLink,
  ShieldCheck,
  ShieldAlert,
  BookOpen,
  Sparkles,
  RefreshCw,
  X,
  Phone,
  Layers,
  FileCheck,
  Check,
  FileSpreadsheet,
  Play,
  Truck,
  FileText,
} from 'lucide-react';
import { StudentProfile, StudentAttendanceSummary, AttendanceSession, CourseExam, ExamSubmission, CertificateRequest, CONTACT_INFO } from '../types';
import { localDb } from '../db/localDatabase';
import { QuizExamModal } from './QuizExamModal';
import { RequestCertificateModal } from './RequestCertificateModal';

interface StudentPortalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onViewCertificate?: (certCode: string) => void;
  onOpenSupport?: () => void;
  initialStudentId?: string;
  initialSessionId?: string;
}

export const StudentPortalModal: React.FC<StudentPortalModalProps> = ({
  isOpen,
  onClose,
  onViewCertificate,
  onOpenSupport,
  initialStudentId,
  initialSessionId,
}) => {
  const [identifierInput, setIdentifierInput] = useState(initialStudentId || '');
  const [passwordInput, setPasswordInput] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [loggedInStudent, setLoggedInStudent] = useState<StudentProfile | null>(null);
  const [attendanceData, setAttendanceData] = useState<StudentAttendanceSummary | null>(null);
  const [activeSessions, setActiveSessions] = useState<AttendanceSession[]>([]);

  // Exams states
  const [availableExams, setAvailableExams] = useState<CourseExam[]>([]);
  const [studentSubmissions, setStudentSubmissions] = useState<ExamSubmission[]>([]);
  const [selectedExamToTake, setSelectedExamToTake] = useState<CourseExam | null>(null);
  const [studentCertRequest, setStudentCertRequest] = useState<CertificateRequest | null>(null);
  const [showRequestCertModal, setShowRequestCertModal] = useState(false);

  // Load active sessions and student session
  useEffect(() => {
    if (isOpen) {
      const allSessions = localDb.getAttendanceSessions();
      setActiveSessions(allSessions.filter((s) => s.status === 'active'));

      const savedSession = localStorage.getItem('yazan_student_session');
      if (savedSession) {
        try {
          const parsed = JSON.parse(savedSession);
          const currentStudent = localDb.getStudentById(parsed.studentId);
          if (currentStudent) {
            setLoggedInStudent(currentStudent);
            loadAttendance(currentStudent.studentId);
            loadExams(currentStudent);
            loadCertRequest(currentStudent.studentId);
          }
        } catch {
          // ignore
        }
      }
    }
  }, [isOpen]);

  const loadAttendance = (id: string) => {
    const summary = localDb.getStudentAttendance(id);
    setAttendanceData(summary);
    const allSessions = localDb.getAttendanceSessions();
    setActiveSessions(allSessions.filter((s) => s.status === 'active'));
  };

  const loadExams = (student: StudentProfile) => {
    const allExams = localDb.getExams().filter((e) => e.isOpen && (e.courseId === student.courseId || e.courseId === 'all'));
    setAvailableExams(allExams);
    const subs = localDb.getStudentSubmissions(student.studentId);
    setStudentSubmissions(subs);
  };

  const loadCertRequest = (studentId: string) => {
    const req = localDb.getStudentCertificateRequest(studentId);
    setStudentCertRequest(req || null);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    if (!identifierInput.trim() || !passwordInput.trim()) {
      setErrorMessage('يرجى إدخال اسمك المسجل أو رقم هاتفك وكلمة المرور.');
      return;
    }

    const loginRes = localDb.verifyStudentLogin(identifierInput, passwordInput);
    if (!loginRes.student) {
      setErrorMessage(loginRes.error || 'بيانات الدخول غير صحيحة. يرجى التأكد من كتابة اسمك أو رقم هاتفك وكلمة المرور كما تم تزويدك بها من الإدارة.');
      return;
    }

    const student = loginRes.student;
    setLoggedInStudent(student);
    localStorage.setItem('yazan_student_session', JSON.stringify({ studentId: student.studentId }));
    
    // Only load data if not banned
    if (!student.isBanned && student.status !== 'banned') {
      loadAttendance(student.studentId);
      loadExams(student);
      loadCertRequest(student.studentId);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('yazan_student_session');
    setLoggedInStudent(null);
    setAttendanceData(null);
    setStudentCertRequest(null);
    setPasswordInput('');
    setErrorMessage('');
    setSuccessMessage('');
  };

  // Direct Attendance Confirmation from Portal
  const handleConfirmAttendance = (sessionId: string) => {
    if (!loggedInStudent) return;
    const res = localDb.confirmAttendanceForStudent(sessionId, loggedInStudent.fullName, loggedInStudent.password);
    if (res.success) {
      setSuccessMessage(res.message);
      loadAttendance(loggedInStudent.studentId);
      setTimeout(() => setSuccessMessage(''), 5000);
    } else {
      setErrorMessage(res.message);
      setTimeout(() => setErrorMessage(''), 5000);
    }
  };

  // Check if exam is locked due to 1-week fail cooldown
  const getExamRetakeLockInfo = (submission?: ExamSubmission) => {
    if (!submission || submission.passed) return { isLocked: false };
    if (!submission.retakeAllowedAt) return { isLocked: false };

    const unlockTime = new Date(submission.retakeAllowedAt).getTime();
    const now = Date.now();

    if (now < unlockTime) {
      const diffMs = unlockTime - now;
      const daysLeft = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
      const unlockDateStr = new Date(unlockTime).toLocaleDateString('ar-EG', { weekday: 'long', month: 'short', day: 'numeric' });
      return {
        isLocked: true,
        daysLeft,
        unlockDateStr,
      };
    }

    return { isLocked: false };
  };

  const highestPassedSubmission = studentSubmissions.find((s) => s.passed);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-in fade-in overflow-y-auto font-['IBM_Plex_Sans_Arabic']">
      <div className="relative w-full max-w-2xl bg-[#1c1c1e] text-white rounded-3xl border border-[#38383a] shadow-2xl overflow-hidden my-4">
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-[#2c2c2e] bg-[#242426]">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#0066cc]/25 text-[#2997ff] flex items-center justify-center font-bold shrink-0 border border-[#0066cc]/40">
              <UserCheck className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="font-bold text-[15px] sm:text-[17px] text-white flex items-center gap-2 truncate">
                بوابة الطالب وسجل المحاضرات
              </h3>
              <p className="text-[11px] sm:text-[12px] text-[#86868b] font-bold truncate">
                أكاديمية تعليمنا • المحاضر يزن السلاق
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#2c2c2e] hover:bg-[#3a3a3c] text-[#a1a1a6] hover:text-white flex items-center justify-center transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 max-h-[82vh] overflow-y-auto">
          {!loggedInStudent ? (
            /* Login Form */
            <div className="py-2">
              <div className="text-center max-w-md mx-auto mb-6">
                <div className="w-14 h-14 rounded-2xl bg-[#0066cc]/20 text-[#2997ff] flex items-center justify-center mx-auto mb-3 shadow-inner border border-[#0066cc]/30">
                  <Lock className="w-7 h-7" />
                </div>
                <h4 className="text-[19px] font-bold text-white mb-1.5">
                  تسجيل الدخول إلى حسابك التدريبي
                </h4>
                <p className="text-[13px] text-[#a1a1a6] leading-relaxed">
                  أدخل اسمك الكامل أو رقم هاتفك المسجل لدى الأكاديمية مع كلمة المرور الخاصة بك.
                </p>
              </div>

              <form onSubmit={handleLogin} className="max-w-md mx-auto space-y-8 pt-3">
                {errorMessage && (
                  <div className="p-3.5 bg-red-500/15 border border-red-500/30 rounded-xl text-red-300 text-[13px] font-bold flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* Identifier — 3D neo-brutalist style */}
                <div className="nb-input-container" dir="rtl">
                  <div className="nb-shadow-input"></div>
                  <span className="nb-tag">الاسم أو رقم الهاتف</span>
                  <button
                    type="button"
                    className="nb-button-shadow"
                    tabIndex={-1}
                    aria-hidden="true"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#000000" width="20px" height="20px">
                      <path d="M0 0h24v24H0z" fill="none"></path>
                      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"></path>
                    </svg>
                  </button>
                  <input
                    type="text"
                    value={identifierInput}
                    onChange={(e) => setIdentifierInput(e.target.value)}
                    placeholder="مثال: أحمد محمود أو 0598951793"
                    className="nb-input-search"
                    required
                  />
                </div>

                {/* Password — same 3D style */}
                <div className="nb-input-container" dir="rtl">
                  <div className="nb-shadow-input"></div>
                  <span className="nb-tag">كلمة المرور</span>
                  <button
                    type="button"
                    className="nb-button-shadow"
                    tabIndex={-1}
                    aria-hidden="true"
                  >
                    <Lock className="w-5 h-5 text-black" strokeWidth={2.5} />
                  </button>
                  <input
                    type="password"
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="أدخل كلمة المرور"
                    className="nb-input-search"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#e9b50b] hover:bg-[#f5c318] text-black border-[3px] border-black text-[14px] font-black py-3.5 transition-all shadow-[6px_6px_0_0_#000] hover:shadow-[3px_3px_0_0_#000] hover:translate-x-[3px] hover:translate-y-[3px] active:shadow-none active:translate-x-[6px] active:translate-y-[6px] flex items-center justify-center gap-2 mt-2"
                >
                  <UserCheck className="w-4 h-4" strokeWidth={2.5} />
                  <span>دخول إلى بوابة الطالب وتأكيد الحضور</span>
                </button>

                <div className="bg-[#242426] p-3.5 rounded-xl border border-[#38383a] text-center">
                  <p className="text-[12px] text-[#86868b] font-bold">
                    لم تستلم بيانات حسابك أو نسيت كلمة المرور؟
                  </p>
                  <a
                    href={CONTACT_INFO.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#25D366] text-[12px] font-bold mt-1 hover:underline"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>طلب بيانات الحساب من المحاضر يزن السلاق عبر واتساب</span>
                  </a>
                </div>
              </form>
            </div>
          ) : (
            /* Logged In Student View */
            <div className="space-y-6">
              
              {/* BANNED / SUSPENDED ACCOUNT BLOCK */}
              {(loggedInStudent.isBanned || loggedInStudent.status === 'banned') ? (
                <div className="bg-red-950/40 border-2 border-red-500/50 rounded-3xl p-6 sm:p-8 text-center space-y-5 animate-in zoom-in-95">
                  <div className="w-16 h-16 rounded-3xl bg-red-600/20 border border-red-500/40 text-red-400 flex items-center justify-center mx-auto shadow-lg shadow-red-950/50">
                    <ShieldAlert className="w-8 h-8 animate-pulse" />
                  </div>

                  <div className="space-y-2">
                    <span className="px-3 py-1 rounded-full text-xs font-black bg-red-500/20 text-red-300 border border-red-500/30 inline-block">
                      {loggedInStudent.banTitle || 'تنبيه إداري: تم تجميد وإيقاف عضوية الحساب'}
                    </span>
                    <h4 className="text-xl sm:text-2xl font-black text-white">
                      عضوية الحساب معلقة وموقوفة مؤقتاً
                    </h4>
                    <p className="text-sm sm:text-base text-red-200 font-bold max-w-lg mx-auto leading-relaxed bg-black/40 p-4 rounded-2xl border border-red-500/30">
                      "{loggedInStudent.banMessage || 'عليك تسديد الدفعات المتبقية خلال 4 ايام والا سيتم حظرك بشكل نهائي من المنصة و الدورة'}"
                    </p>
                  </div>

                  {/* Financial Due details if installment */}
                  <div className="bg-[#18181b] border border-red-500/20 rounded-2xl p-4 max-w-md mx-auto grid grid-cols-2 gap-3 text-right">
                    <div>
                      <span className="text-[11px] text-gray-400 font-bold block">إجمالي الرسوم:</span>
                      <span className="text-sm font-bold text-white">{loggedInStudent.totalFee || 0} ₪</span>
                    </div>
                    <div>
                      <span className="text-[11px] text-rose-400 font-bold block">المبلغ المستحق المتبقي:</span>
                      <span className="text-sm font-black text-rose-400">{loggedInStudent.remainingAmount || 0} ₪</span>
                    </div>
                    {loggedInStudent.billingType === 'installment' && (
                      <div className="col-span-2 pt-2 border-t border-zinc-800 flex justify-between text-xs font-bold text-amber-300">
                        <span>نظام السداد: تقسيط ميسر</span>
                        <span>القسط الشهري: {loggedInStudent.monthlyInstallmentAmount || '—'} ₪</span>
                      </div>
                    )}
                  </div>

                  {/* Appeal & Payment Action */}
                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a
                      href={`https://wa.me/970598951793?text=${encodeURIComponent(
                        `مرحباً أستاذ يزن، أنا الطالب (${loggedInStudent.fullName}) كود (${loggedInStudent.studentId}). أود تسوية الدفعة المالية المتبقية (${loggedInStudent.remainingAmount || 0} ₪) لفك الحظر وتفعيل حسابي في دورة ${loggedInStudent.courseTitle}.`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full sm:w-auto bg-[#25D366] hover:bg-[#20ba59] text-white px-6 py-3.5 rounded-2xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/40 transition-all active:scale-95"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" />
                      <span>تسوية الدفعة وفك الحظر عبر واتساب</span>
                    </a>
                    
                    <button
                      onClick={handleLogout}
                      className="w-full sm:w-auto px-5 py-3.5 rounded-2xl bg-zinc-800 hover:bg-zinc-700 text-gray-300 text-xs font-bold transition-all"
                    >
                      تسجيل الخروج
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {/* Messages */}
                  {successMessage && (
                    <div className="p-3.5 bg-emerald-500/20 border border-emerald-500/40 rounded-xl text-emerald-300 text-[13px] font-bold flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
                      <span>{successMessage}</span>
                    </div>
                  )}

                  {errorMessage && (
                    <div className="p-3.5 bg-red-500/20 border border-red-500/40 rounded-xl text-red-300 text-[13px] font-bold flex items-center gap-2.5">
                      <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  {/* Profile Card */}
                  <div className="bg-[#242426] p-4 sm:p-5 rounded-2xl border border-[#38383a] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="w-12 h-12 rounded-2xl bg-[#0066cc] text-white font-bold flex items-center justify-center text-[19px] shadow-sm">
                        {loggedInStudent.fullName.slice(0, 1)}
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="font-bold text-[17px] text-white">
                            {loggedInStudent.fullName}
                          </h4>
                          <span className="bg-[#0066cc]/25 border border-[#0066cc]/40 text-[#2997ff] text-[12px] font-bold px-2.5 py-0.5 rounded-full">
                            الشعبة: شعبة ({loggedInStudent.section || 'أ'})
                          </span>
                          {loggedInStudent.billingType === 'installment' ? (
                            <span className="bg-amber-500/20 border border-amber-500/30 text-amber-300 text-[11px] font-bold px-2.5 py-0.5 rounded-md">
                              نظام التقسيط
                            </span>
                          ) : (
                            <span className="bg-emerald-500/20 text-emerald-400 text-[11px] font-bold px-2 py-0.5 rounded-md">
                              سداد كاش
                            </span>
                          )}
                        </div>
                        <p className="text-[12px] text-[#a1a1a6] font-bold mt-1">
                          {loggedInStudent.courseTitle}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={handleLogout}
                      className="flex items-center justify-center gap-1.5 px-3.5 py-2 bg-[#2c2c2e] hover:bg-[#3a3a3c] text-[#ff453a] rounded-xl text-[12px] font-bold transition-colors shrink-0"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>تسجيل الخروج</span>
                    </button>
                  </div>

                  {/* Active Attendance Session Banner */}
                  {activeSessions.filter(
                    (s) => !loggedInStudent.section || s.section === loggedInStudent.section
                  ).length > 0 && (
                    <div className="bg-gradient-to-r from-[#0066cc]/20 via-[#0066cc]/10 to-transparent p-4 sm:p-5 rounded-2xl border border-[#0066cc]/40">
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <div className="flex items-center gap-2">
                          <span className="flex h-3 w-3 relative">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                          </span>
                          <span className="text-[14px] font-bold text-white">
                            جلسة حضور مباشرة مفتوحة الآن! ⏱️
                          </span>
                        </div>
                        <span className="text-[11px] font-bold bg-[#0066cc] text-white px-2.5 py-0.5 rounded-full">
                          مباشر
                        </span>
                      </div>

                      {activeSessions
                        .filter((s) => !loggedInStudent.section || s.section === loggedInStudent.section)
                        .map((session) => {
                          const alreadyConfirmed =
                            session.attendeeStudentIds?.includes(loggedInStudent.studentId) ||
                            session.attendeeStudentIds?.includes(loggedInStudent.id);

                          return (
                            <div
                              key={session.id}
                              className="bg-[#1c1c1e] p-3.5 sm:p-4 rounded-xl border border-[#38383a] flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-2"
                            >
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="text-[13px] font-bold text-white">
                                    {session.sessionTitle} (المحاضرة #{session.sessionNumber})
                                  </span>
                                  <span className="text-[11px] font-bold bg-[#2c2c2e] text-[#2997ff] px-2 py-0.5 rounded-md">
                                    الشعبة ({session.section})
                                  </span>
                                </div>
                                <div className="flex items-center gap-3 text-[11px] text-[#86868b] font-bold mt-1">
                                  <span>📅 التاريخ: {session.date}</span>
                                  <span>⏰ الوقت: {session.time}</span>
                                </div>
                              </div>

                              {alreadyConfirmed ? (
                                <div className="flex items-center gap-1.5 text-emerald-400 text-[12px] font-bold bg-emerald-500/15 px-3 py-2 rounded-xl border border-emerald-500/30 shrink-0">
                                  <CheckCircle2 className="w-4 h-4" />
                                  <span>تم تأكيد حضورك بنجاح ✅</span>
                                </div>
                              ) : (
                                <button
                                  onClick={() => handleConfirmAttendance(session.id)}
                                  className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white text-[13px] font-bold px-4 py-2.5 rounded-xl shadow-lg transition-all shrink-0"
                                >
                                  <Check className="w-4 h-4" />
                                  <span>تأكيد حضوري الآن ⏱️</span>
                                </button>
                              )}
                            </div>
                          );
                        })}
                    </div>
                  )}

                  {/* Attendance Statistics */}
                  {attendanceData && (
                    <div className="bg-[#242426] p-4 sm:p-5 rounded-2xl border border-[#38383a]">
                      <div className="flex items-center justify-between mb-4">
                        <h5 className="font-bold text-[14px] text-white flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-[#2997ff]" />
                          <span>سجل الحضور والالتزام بالمحاضرات</span>
                        </h5>
                        <span className="text-[12px] font-bold text-emerald-400 bg-emerald-500/15 px-2.5 py-1 rounded-full border border-emerald-500/30">
                          نسبة الالتزام: {attendanceData.attendanceRate}%
                        </span>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 mb-4">
                        <div className="bg-[#1c1c1e] p-3 rounded-xl border border-[#333] text-center">
                          <div className="text-[18px] font-bold text-white">
                            {attendanceData.totalSessions}
                          </div>
                          <div className="text-[11px] text-[#86868b] font-bold mt-0.5">
                            إجمالي المحاضرات
                          </div>
                        </div>
                        <div className="bg-[#1c1c1e] p-3 rounded-xl border border-[#333] text-center">
                          <div className="text-[18px] font-bold text-emerald-400">
                            {attendanceData.attendedSessions}
                          </div>
                          <div className="text-[11px] text-[#86868b] font-bold mt-0.5">
                            حضور مؤكد
                          </div>
                        </div>
                        <div className="bg-[#1c1c1e] p-3 rounded-xl border border-[#333] text-center">
                          <div className="text-[18px] font-bold text-[#ff9f0a]">
                            {attendanceData.lateSessions}
                          </div>
                          <div className="text-[11px] text-[#86868b] font-bold mt-0.5">
                            تأخير
                          </div>
                        </div>
                        <div className="bg-[#1c1c1e] p-3 rounded-xl border border-[#333] text-center">
                          <div className="text-[18px] font-bold text-red-400">
                            {attendanceData.absentSessions}
                          </div>
                          <div className="text-[11px] text-[#86868b] font-bold mt-0.5">
                            غياب
                          </div>
                        </div>
                      </div>

                      {attendanceData.records && attendanceData.records.length > 0 ? (
                        <div className="space-y-2">
                          {attendanceData.records.map((rec) => (
                            <div
                              key={rec.id}
                              className="bg-[#1c1c1e] p-3 rounded-xl border border-[#333] flex items-center justify-between gap-3 text-[12px]"
                            >
                              <div className="min-w-0">
                                <div className="font-bold text-white truncate">
                                  محاضرة {rec.sessionNumber}: {rec.sessionTitle}
                                </div>
                                <div className="text-[11px] text-[#86868b] font-bold mt-0.5">
                                  {rec.date} {rec.time ? `• ${rec.time}` : ''} {rec.section ? `• الشعبة (${rec.section})` : ''}
                                </div>
                              </div>

                              <div className="shrink-0">
                                {rec.status === 'present' && (
                                  <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded-md text-[11px] font-bold flex items-center gap-1">
                                    <CheckCircle2 className="w-3 h-3" />
                                    <span>حاضر</span>
                                  </span>
                                )}
                                {rec.status === 'late' && (
                                  <span className="bg-[#ff9f0a]/20 text-[#ff9f0a] border border-[#ff9f0a]/30 px-2 py-0.5 rounded-md text-[11px] font-bold flex items-center gap-1">
                                    <Clock className="w-3 h-3" />
                                    <span>متأخر</span>
                                  </span>
                                )}
                                {rec.status === 'absent' && (
                                  <span className="bg-red-500/20 text-red-400 border border-red-500/30 px-2 py-0.5 rounded-md text-[11px] font-bold flex items-center gap-1">
                                    <XCircle className="w-3 h-3" />
                                    <span>غائب</span>
                                  </span>
                                )}
                                {rec.status === 'excused' && (
                                  <span className="bg-blue-500/20 text-blue-400 border border-blue-500/30 px-2 py-0.5 rounded-md text-[11px] font-bold flex items-center gap-1">
                                    <span>معذور</span>
                                  </span>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-center text-[12px] text-[#86868b] font-bold py-2">
                          لا توجد سجلات حضور مسجلة حتى الآن. سيتم تسجيل حضورك تلقائياً عند تأكيد كل محاضرة.
                        </p>
                      )}
                    </div>
                  )}

                  {/* Exams & Final Quizzes Section */}
                  {availableExams.length > 0 && (
                    <div className="bg-[#242426] p-4 sm:p-5 rounded-2xl border border-[#38383a] space-y-3">
                      <div className="flex items-center justify-between">
                        <h5 className="font-bold text-[14px] text-white flex items-center gap-2">
                          <FileSpreadsheet className="w-4 h-4 text-[#2997ff]" />
                          <span>الاختبارات وبنك الأسئلة النهائي للدورة</span>
                        </h5>
                        <span className="text-[11px] text-gray-400 font-mono">
                          {availableExams.length} اختبار متاح
                        </span>
                      </div>

                      <div className="space-y-2.5">
                        {availableExams.map((ex) => {
                          const submission = studentSubmissions.find((s) => s.examId === ex.id);
                          const lockInfo = getExamRetakeLockInfo(submission);

                          return (
                            <div
                              key={ex.id}
                              className="bg-[#1c1c1e] p-3.5 rounded-xl border border-[#333] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                            >
                              <div className="space-y-1">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span className="text-xs font-black text-white">{ex.title}</span>
                                  {submission && (
                                    <span
                                      className={`text-[10px] px-2 py-0.5 rounded-full font-mono font-bold ${
                                        submission.passed
                                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                                          : 'bg-red-500/20 text-red-400 border border-red-500/40'
                                      }`}
                                    >
                                      {submission.passed ? `ناجح (${submission.percentage}%)` : `راسب (${submission.percentage}%)`}
                                    </span>
                                  )}
                                  {lockInfo.isLocked && (
                                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold flex items-center gap-1">
                                      <Lock className="w-2.5 h-2.5" />
                                      <span>إعادة الاختبار بعد {lockInfo.daysLeft} أيام ({lockInfo.unlockDateStr})</span>
                                    </span>
                                  )}
                                </div>
                                <p className="text-[11px] text-gray-400 font-bold">
                                  {ex.questions.length} سؤال • مدة الاختبار: {ex.durationMinutes} دقيقة • درجة النجاح: {ex.passingPercentage}%
                                </p>
                              </div>

                              <button
                                type="button"
                                disabled={lockInfo.isLocked}
                                onClick={() => setSelectedExamToTake(ex)}
                                className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-md shrink-0 ${
                                  lockInfo.isLocked
                                    ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed border border-zinc-700'
                                    : submission
                                    ? 'bg-white/10 hover:bg-white/15 text-gray-200'
                                    : 'bg-[#0066cc] hover:bg-[#0052a3] text-white shadow-blue-500/20'
                                }`}
                              >
                                {lockInfo.isLocked ? (
                                  <>
                                    <Lock className="w-3.5 h-3.5" />
                                    <span>مغلق للإعادة (بعد {lockInfo.daysLeft} أيام)</span>
                                  </>
                                ) : (
                                  <>
                                    <Play className="w-3.5 h-3.5 fill-current" />
                                    <span>{submission ? 'إعادة تقديم الاختبار' : 'بدء الاختبار الآن'}</span>
                                  </>
                                )}
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Financial & Certificate Info */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Financial status with Installment info */}
                    <div className="bg-[#242426] p-4 rounded-2xl border border-[#38383a] flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <h5 className="font-bold text-[13px] text-white flex items-center gap-2">
                            <FileCheck className="w-4 h-4 text-[#2997ff]" />
                            <span>حالة الرسوم والاشتراك</span>
                          </h5>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                            loggedInStudent.billingType === 'installment' ? 'bg-amber-500/20 text-amber-300' : 'bg-emerald-500/20 text-emerald-400'
                          }`}>
                            {loggedInStudent.billingType === 'installment' ? 'تقسيط شهري' : 'سداد كاش'}
                          </span>
                        </div>

                        <div className="space-y-1.5 text-[12px]">
                          <div className="flex justify-between text-[#86868b] font-bold">
                            <span>إجمالي الرسوم:</span>
                            <span className="text-white font-mono">{loggedInStudent.totalFee || 0} ₪</span>
                          </div>
                          <div className="flex justify-between text-[#86868b] font-bold">
                            <span>المبلغ المدفوع:</span>
                            <span className="text-emerald-400 font-mono">{loggedInStudent.paidAmount || 0} ₪</span>
                          </div>
                          <div className="flex justify-between text-[#86868b] font-bold pt-1 border-t border-[#333]">
                            <span>المتبقي:</span>
                            <span className={loggedInStudent.remainingAmount ? 'text-[#ff9f0a] font-mono' : 'text-emerald-400'}>
                              {loggedInStudent.remainingAmount || 0} ₪
                            </span>
                          </div>

                          {loggedInStudent.billingType === 'installment' && (
                            <div className="bg-[#18181a] p-2.5 rounded-xl border border-[#333] mt-2 text-[11px] space-y-1 text-gray-300">
                              <div className="flex justify-between">
                                <span>عدد الدفعات:</span>
                                <span className="font-bold text-white">{loggedInStudent.installmentMonths || 4} أشهر</span>
                              </div>
                              {loggedInStudent.monthlyInstallmentAmount && (
                                <div className="flex justify-between">
                                  <span>القسط الشهري:</span>
                                  <span className="font-bold text-amber-300">{loggedInStudent.monthlyInstallmentAmount} ₪ / شهر</span>
                                </div>
                              )}
                              {loggedInStudent.nextDueDate && (
                                <div className="flex justify-between text-amber-400 font-bold">
                                  <span>موعد الدفعة القادمة:</span>
                                  <span>{loggedInStudent.nextDueDate}</span>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      </div>

                      {loggedInStudent.remainingAmount && loggedInStudent.remainingAmount > 0 ? (
                        <a
                          href={`https://wa.me/970598951793?text=${encodeURIComponent(
                            `مرحباً أستاذ يزن، أنا الطالب (${loggedInStudent.fullName})، أود دفع قسط من الرسوم المتبقية (${loggedInStudent.remainingAmount} ₪).`
                          )}`}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-3 w-full bg-[#25D366]/20 hover:bg-[#25D366]/30 text-[#25D366] border border-[#25D366]/40 text-[11px] font-bold py-1.5 rounded-xl transition-colors flex items-center justify-center gap-1.5"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>إرسال إشعار سداد قسط عبر واتساب</span>
                        </a>
                      ) : null}
                    </div>

                    {/* Certificate Status & Actions */}
                    <div className="bg-[#242426] p-4 rounded-2xl border border-[#38383a] flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <h5 className="font-bold text-[13px] text-white flex items-center gap-2">
                            <Award className="w-4 h-4 text-[#d4af37]" />
                            <span>الشهادة المعتمدة</span>
                          </h5>
                          {loggedInStudent.certificateCode ? (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                              معتمدة وموثقة ✓
                            </span>
                          ) : studentCertRequest ? (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 border border-amber-500/30">
                              قيد التأكيد والاعتماد ⏳
                            </span>
                          ) : null}
                        </div>

                        {loggedInStudent.certificateCode ? (
                          <div className="space-y-2 text-[11.5px] text-[#86868b] font-bold">
                            <p>
                              كود التوثيق الرسمي: <span className="text-[#f7d070] font-mono">{loggedInStudent.certificateCode}</span>
                            </p>
                            {loggedInStudent.grade && (
                              <p className="text-emerald-400">التقدير: {loggedInStudent.grade}</p>
                            )}
                            {loggedInStudent.certificateImageUrl && (
                              <div className="rounded-xl overflow-hidden border border-[#d4af37]/40 shadow-sm aspect-[16/10] bg-black/40 mt-1.5">
                                <img
                                  src={loggedInStudent.certificateImageUrl}
                                  alt="شهادة التخرج"
                                  className="w-full h-full object-cover"
                                />
                              </div>
                            )}
                          </div>
                        ) : studentCertRequest ? (
                          <div className="space-y-1.5 text-[11.5px] bg-[#18181a] p-2.5 rounded-xl border border-amber-500/20">
                            <p className="text-amber-200 font-bold">
                              تم تقديم طلب الشهادة بنجاح ({studentCertRequest.deliveryType === 'printed_hardcopy' ? 'ورقية مطبوعة 120 ₪ واصلة' : 'رقمية PDF مجانية'}).
                            </p>
                            <p className="text-gray-400 text-[10.5px]">
                              الطلب الآن بانتظار التأكيد والاعتماد الرسمي من المهندس يزن السلاق.
                            </p>
                          </div>
                        ) : highestPassedSubmission ? (
                          <div className="space-y-1 text-[11.5px] text-emerald-300 font-bold">
                            <p>
                              🎉 مبارك اجتياز الاختبار النهائي بنجاح بمعدل ({highestPassedSubmission.percentage}%)!
                            </p>
                            <p className="text-gray-400 text-[10.5px]">
                              يمكنك الآن تقديم طلب الشهادة (PDF مجاناً أو مطبوعة فاخرة 120 ₪).
                            </p>
                          </div>
                        ) : (
                          <p className="text-[11px] text-[#86868b] font-bold">
                            يتم إتاحة طلب واستصدار الشهادة فور اجتياز الاختبار النهائي للدورة بدرجة النجاح المطلوبة.
                          </p>
                        )}
                      </div>

                      {loggedInStudent.certificateCode && onViewCertificate ? (
                        <button
                          onClick={() => onViewCertificate(loggedInStudent.certificateCode!)}
                          className="mt-3 w-full bg-gradient-to-r from-[#c5a059] to-[#d4af37] hover:from-[#d4af37] hover:to-[#e5c158] text-[#111111] text-[12px] font-black py-2 rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5 active:scale-98"
                        >
                          <Award className="w-4 h-4 text-[#111111]" />
                          <span>عرض وطباعة الشهادة المعتمدة</span>
                        </button>
                      ) : studentCertRequest ? (
                        <a
                          href={`https://wa.me/970598951793?text=${encodeURIComponent(
                            `السلام عليكم أستاذ يزن، أنا الطالب (${loggedInStudent.fullName})، قدمت طلب اعتماد شهادة (${studentCertRequest.deliveryType === 'printed_hardcopy' ? 'مطبوعة' : 'PDF'}) بعد اجتياز الامتحان بمعدل ${studentCertRequest.percentageScore}%. أرجو تأكيد واعتماد الشهادة. شكراً!`
                          )}`}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-3 w-full bg-[#25D366]/20 hover:bg-[#25D366]/30 text-[#25D366] border border-[#25D366]/40 text-[11px] font-bold py-2 rounded-xl transition-colors flex items-center justify-center gap-1.5"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>متابعة وتأكيد الاعتماد عبر واتساب</span>
                        </a>
                      ) : highestPassedSubmission ? (
                        <button
                          onClick={() => setShowRequestCertModal(true)}
                          className="mt-3 w-full bg-gradient-to-r from-[#d4af37] to-[#f7d070] text-[#111111] text-[12px] font-black py-2 rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5 active:scale-98"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-[#111111]" />
                          <span>طلب الشهادة (PDF مجاناً / مطبوعة 120 ₪)</span>
                        </button>
                      ) : null}
                    </div>
                  </div>
                </>
              )}

            </div>
          )}
        </div>

      </div>

      {/* Interactive Quiz Exam Modal */}
      {selectedExamToTake && loggedInStudent && (
        <QuizExamModal
          isOpen={!!selectedExamToTake}
          onClose={() => setSelectedExamToTake(null)}
          exam={selectedExamToTake}
          student={loggedInStudent}
          onExamCompleted={() => {
            loadExams(loggedInStudent);
            loadCertRequest(loggedInStudent.studentId);
          }}
        />
      )}

      {/* Request Certificate Modal */}
      {loggedInStudent && highestPassedSubmission && (
        <RequestCertificateModal
          isOpen={showRequestCertModal}
          onClose={() => setShowRequestCertModal(false)}
          student={loggedInStudent}
          percentageScore={highestPassedSubmission.percentage}
          grade={highestPassedSubmission.percentage >= 90 ? 'ممتاز مع مرتبة الشرف' : highestPassedSubmission.percentage >= 80 ? 'امتياز' : 'جيد جداً مرتفع'}
          courseTitle={loggedInStudent.courseTitle}
          courseId={loggedInStudent.courseId}
          onRequestSubmitted={(newReq) => {
            setStudentCertRequest(newReq);
            setShowRequestCertModal(false);
          }}
        />
      )}
    </div>
  );
};
