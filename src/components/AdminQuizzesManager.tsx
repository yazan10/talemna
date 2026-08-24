import React, { useState, useEffect } from 'react';
import {
  FileText,
  Plus,
  Trash2,
  Edit2,
  CheckCircle2,
  XCircle,
  Clock,
  Award,
  Users,
  Eye,
  ToggleLeft,
  ToggleRight,
  HelpCircle,
  Save,
  X,
  AlertCircle,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Share2,
  MessageCircle,
  Link,
  ExternalLink,
} from 'lucide-react';
import { CourseExam, QuizQuestion, ExamSubmission } from '../types';
import { localDb } from '../db/localDatabase';

export const AdminQuizzesManager: React.FC = () => {
  const [exams, setExams] = useState<CourseExam[]>([]);
  const [submissions, setSubmissions] = useState<ExamSubmission[]>([]);
  const [activeTab, setActiveTab] = useState<'exams' | 'submissions'>('exams');
  
  // Editor State
  const [isEditing, setIsEditing] = useState(false);
  const [editingExamId, setEditingExamId] = useState<string | null>(null);
  const [copiedExamId, setCopiedExamId] = useState<string | null>(null);
  
  // Form State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [courseId, setCourseId] = useState('comprehensive');
  const [courseTitle, setCourseTitle] = useState('الدورة التدريبية الشاملة (Android - HyperOS - iOS)');
  const [durationMinutes, setDurationMinutes] = useState(30);
  const [passingPercentage, setPassingPercentage] = useState(70);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  
  // Temporary question draft
  const [qText, setQText] = useState('');
  const [qOptions, setQOptions] = useState<string[]>(['', '', '', '']);
  const [qCorrect, setQCorrect] = useState<number>(0);
  const [qExplanation, setQExplanation] = useState('');
  const [qPoints, setQPoints] = useState(20);

  // Selected Submission Detail
  const [selectedSubmission, setSelectedSubmission] = useState<ExamSubmission | null>(null);
  const [successMessage, setSuccessMessage] = useState('');

  const loadData = () => {
    setExams(localDb.getExams());
    setSubmissions(localDb.getExamSubmissions());
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleStartNewExam = () => {
    setEditingExamId(null);
    setTitle('');
    setDescription('');
    setCourseId('comprehensive');
    setCourseTitle('الدورة التدريبية الشاملة (Android - HyperOS - iOS)');
    setDurationMinutes(30);
    setPassingPercentage(70);
    setQuestions([]);
    setIsEditing(true);
  };

  const handleEditExam = (exam: CourseExam) => {
    setEditingExamId(exam.id);
    setTitle(exam.title);
    setDescription(exam.description);
    setCourseId(exam.courseId);
    setCourseTitle(exam.courseTitle);
    setDurationMinutes(exam.durationMinutes);
    setPassingPercentage(exam.passingPercentage);
    setQuestions([...exam.questions]);
    setIsEditing(true);
  };

  const handleAddQuestionToDraft = () => {
    if (!qText.trim()) return;
    const validOptions = qOptions.filter((opt) => opt.trim().length > 0);
    if (validOptions.length < 2) return;

    const newQuestion: QuizQuestion = {
      id: `q-${Date.now()}`,
      question: qText.trim(),
      options: validOptions,
      correctAnswerIndex: Math.min(qCorrect, validOptions.length - 1),
      explanation: qExplanation.trim(),
      points: qPoints,
    };

    setQuestions([...questions, newQuestion]);
    setQText('');
    setQOptions(['', '', '', '']);
    setQCorrect(0);
    setQExplanation('');
    setQPoints(20);
  };

  const handleRemoveQuestion = (qId: string) => {
    setQuestions(questions.filter((q) => q.id !== qId));
  };

  const handleSaveExam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || questions.length === 0) {
      alert('يرجى كتابة عنوان الاختبار وإضافة سؤال واحد على الأقل.');
      return;
    }

    const examData: CourseExam = {
      id: editingExamId || `exam-${Date.now()}`,
      title: title.trim(),
      description: description.trim(),
      courseId,
      courseTitle,
      durationMinutes,
      passingPercentage,
      questions,
      isOpen: true,
      createdAt: new Date().toISOString().split('T')[0],
      rewardGrade: passingPercentage >= 90 ? 'ممتاز مع مرتبة الشرف' : 'امتياز',
    };

    localDb.saveExam(examData);
    loadData();
    setIsEditing(false);
    setSuccessMessage('تم حفظ الاختبار وتحديث بنك الأسئلة بنجاح.');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleDeleteExam = (examId: string, examTitle: string) => {
    if (window.confirm(`هل أنت متأكد من حذف الاختبار "${examTitle}" وكافة أسئلته نهائياً؟`)) {
      localDb.deleteExam(examId);
      loadData();
      setSuccessMessage('تم حذف الاختبار بنجاح.');
      setTimeout(() => setSuccessMessage(''), 3000);
    }
  };

  const handleToggleExam = (examId: string) => {
    localDb.toggleExamStatus(examId);
    loadData();
  };

  const handleDeleteSubmission = (subId: string, studentName: string) => {
    if (window.confirm(`هل أنت متأكد من حذف نتيجة الطالب "${studentName}"؟`)) {
      localDb.deleteSubmission(subId);
      loadData();
      if (selectedSubmission?.id === subId) setSelectedSubmission(null);
      setSuccessMessage('تم حذف النتيجة بنجاح.');
      setTimeout(() => setSuccessMessage(''), 3000);
    }
  };

  const handleCopyExamLink = (exam: CourseExam) => {
    const baseUrl = typeof window !== 'undefined' ? window.location.origin : '';
    const examUrl = `${baseUrl}/?exam=${exam.id}`;
    navigator.clipboard.writeText(examUrl);
    setCopiedExamId(exam.id);
    setTimeout(() => setCopiedExamId(null), 2500);
  };

  const handleWhatsAppExamLink = (exam: CourseExam) => {
    const baseUrl = typeof window !== 'undefined' ? window.location.origin : '';
    const examUrl = `${baseUrl}/?exam=${exam.id}`;
    const text = encodeURIComponent(
      `📝 رابط الاختبار النهائي وبنك الأسئلة:\n\n*${exam.title}*\n${exam.courseTitle}\n\n⏱️ المدة: ${exam.durationMinutes} دقيقة | نسبة النجاح: ${exam.passingPercentage}%\n\n🔗 رابط تقديم الاختبار المباشر:\n${examUrl}`
    );
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  return (
    <div className="space-y-6 font-['IBM_Plex_Sans_Arabic'] font-bold text-right" dir="rtl">
      {/* Header & Stats */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#141a29] p-5 rounded-2xl border border-white/10">
        <div>
          <h2 className="text-xl font-black text-white flex items-center gap-2">
            <FileText className="w-6 h-6 text-[#0066cc]" />
            <span>نظام الاختبارات النهائية وبنك الأسئلة</span>
          </h2>
          <p className="text-xs text-gray-400 font-bold mt-1">
            إعداد وتقييم اختبارات نهاية الدورات، فحص إجابات الطلاب، وتحديد درجات النجاح والشهادات.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('exams')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'exams'
                ? 'bg-[#0066cc] text-white shadow-lg shadow-blue-500/20'
                : 'bg-white/5 text-gray-400 hover:text-white'
            }`}
          >
            قائمة الاختبارات ({exams.length})
          </button>
          <button
            onClick={() => setActiveTab('submissions')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'submissions'
                ? 'bg-[#0066cc] text-white shadow-lg shadow-blue-500/20'
                : 'bg-white/5 text-gray-400 hover:text-white'
            }`}
          >
            نتائج وإجابات الطلاب ({submissions.length})
          </button>
          {!isEditing && activeTab === 'exams' && (
            <button
              onClick={handleStartNewExam}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-lg transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>إنشاء اختبار جديد</span>
            </button>
          )}
        </div>
      </div>

      {successMessage && (
        <div className="bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 p-3.5 rounded-xl text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      {/* Main Content Area */}
      {isEditing ? (
        // Exam & Questions Editor Form
        <form onSubmit={handleSaveExam} className="bg-[#111622] p-6 rounded-2xl border border-white/10 space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <h3 className="text-base font-black text-white">
              {editingExamId ? 'تعديل الاختبار وبنك الأسئلة' : 'إنشاء اختبار نهائي جديد'}
            </h3>
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="text-gray-400 hover:text-white p-1 rounded-lg hover:bg-white/5"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-gray-400 font-bold mb-1.5">عنوان الاختبار</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="مثال: الاختبار النهائي الشامل لصيانة وبرمجة سوفت وير الموبايل"
                className="w-full bg-[#182032] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder:text-gray-600 focus:outline-none focus:border-[#0066cc]"
                required
              />
            </div>

            <div>
              <label className="block text-xs text-gray-400 font-bold mb-1.5">المسار / الدورة التابعة</label>
              <select
                value={courseId}
                onChange={(e) => {
                  setCourseId(e.target.value);
                  if (e.target.value === 'comprehensive') setCourseTitle('الدورة التدريبية الشاملة (Android - HyperOS - iOS)');
                  else if (e.target.value === 'fundamentals') setCourseTitle('دورة أساسيات وتأسيس سوفت وير الموبايل');
                  else setCourseTitle('دورة مخصصة');
                }}
                className="w-full bg-[#182032] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#0066cc]"
              >
                <option value="comprehensive">الدورة التدريبية الشاملة (Android - HyperOS - iOS)</option>
                <option value="fundamentals">دورة أساسيات وتأسيس سوفت وير الموبايل</option>
                <option value="custom">دورة خاصة ومسار متقدم</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs text-gray-400 font-bold mb-1.5">وصف الاختبار والتعليمات</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={2}
                placeholder="اكتب تعليمات الاختبار للمتدربين مثل مدة الاختبار، درجة النجاح المطلوبة..."
                className="w-full bg-[#182032] border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white placeholder:text-gray-600 focus:outline-none focus:border-[#0066cc]"
              />
            </div>

            <div>
              <label className="block text-xs text-gray-400 font-bold mb-1.5">مدة الاختبار (بالدقائق)</label>
              <input
                type="number"
                min={5}
                max={180}
                value={durationMinutes}
                onChange={(e) => setDurationMinutes(Number(e.target.value))}
                className="w-full bg-[#182032] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#0066cc]"
              />
            </div>

            <div>
              <label className="block text-xs text-gray-400 font-bold mb-1.5">نسبة النجاح المطلوبة (%)</label>
              <input
                type="number"
                min={50}
                max={100}
                value={passingPercentage}
                onChange={(e) => setPassingPercentage(Number(e.target.value))}
                className="w-full bg-[#182032] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#0066cc]"
              />
            </div>
          </div>

          {/* Current Questions List */}
          <div className="space-y-4 pt-4 border-t border-white/10">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-black text-white flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-amber-400" />
                <span>الأسئلة المضافة حالياً ({questions.length})</span>
              </h4>
              <span className="text-xs text-gray-400 font-bold">
                إجمالي الدرجات: {questions.reduce((acc, q) => acc + q.points, 0)} نقطة
              </span>
            </div>

            {questions.length === 0 ? (
              <div className="p-6 rounded-xl border border-dashed border-white/10 text-center text-xs text-gray-500">
                لم تقم بإضافة أي سؤال بعد. استخدم النموذج أدناه لإضافة الأسئلة.
              </div>
            ) : (
              <div className="space-y-3">
                {questions.map((q, idx) => (
                  <div key={q.id} className="p-4 rounded-xl bg-[#182032] border border-white/10 relative">
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-2 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="w-6 h-6 rounded-lg bg-[#0066cc] text-white text-xs flex items-center justify-center font-bold">
                            {idx + 1}
                          </span>
                          <p className="text-xs font-black text-white">{q.question}</p>
                          <span className="text-[10px] px-2 py-0.5 rounded bg-white/10 text-amber-300 font-mono">
                            {q.points} درجة
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-1 pr-8">
                          {q.options.map((opt, oIdx) => (
                            <div
                              key={oIdx}
                              className={`p-2 rounded-lg text-[11px] font-bold flex items-center gap-2 ${
                                oIdx === q.correctAnswerIndex
                                  ? 'bg-emerald-500/15 border border-emerald-500/40 text-emerald-300'
                                  : 'bg-white/5 text-gray-300'
                              }`}
                            >
                              {oIdx === q.correctAnswerIndex ? (
                                <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                              ) : (
                                <span className="w-3.5 h-3.5 rounded-full border border-gray-600 inline-block shrink-0" />
                              )}
                              <span>{opt}</span>
                            </div>
                          ))}
                        </div>

                        {q.explanation && (
                          <p className="text-[11px] text-gray-400 pr-8 font-bold">
                            💡 <span className="text-gray-300">الشرح:</span> {q.explanation}
                          </p>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => handleRemoveQuestion(q.id)}
                        className="text-red-400 hover:text-red-300 p-1 rounded-lg hover:bg-white/5"
                        title="حذف السؤال"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Add New Question Box */}
            <div className="p-4 rounded-xl bg-[#141b2c] border border-blue-500/20 space-y-3">
              <h5 className="text-xs font-black text-blue-400 flex items-center gap-1.5">
                <Plus className="w-3.5 h-3.5" />
                <span>إضافة سؤال جديد إلى بنك الأسئلة</span>
              </h5>

              <div>
                <input
                  type="text"
                  value={qText}
                  onChange={(e) => setQText(e.target.value)}
                  placeholder="نص السؤال (مثال: ما هو منفذ التفليش المستخدم لمعالجات MediaTek؟)..."
                  className="w-full bg-[#1b243b] border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder:text-gray-500 focus:outline-none focus:border-[#0066cc]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {qOptions.map((opt, oIdx) => (
                  <div key={oIdx} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="correctOption"
                      checked={qCorrect === oIdx}
                      onChange={() => setQCorrect(oIdx)}
                      className="accent-emerald-500 w-4 h-4 cursor-pointer"
                      title="حدد هذا الخيار كإجابة صحيحة"
                    />
                    <input
                      type="text"
                      value={opt}
                      onChange={(e) => {
                        const next = [...qOptions];
                        next[oIdx] = e.target.value;
                        setQOptions(next);
                      }}
                      placeholder={`الخيار ${oIdx + 1}${oIdx === qCorrect ? ' (الإجابة الصحيحة)' : ''}`}
                      className={`flex-1 bg-[#1b243b] border rounded-xl px-3 py-1.5 text-xs text-white placeholder:text-gray-600 focus:outline-none ${
                        oIdx === qCorrect ? 'border-emerald-500/50 text-emerald-300' : 'border-white/10'
                      }`}
                    />
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
                <div className="sm:col-span-2">
                  <input
                    type="text"
                    value={qExplanation}
                    onChange={(e) => setQExplanation(e.target.value)}
                    placeholder="شرح توضيحي للإجابة الصحيحة (يظهر للطالب بعد التصحيح)..."
                    className="w-full bg-[#1b243b] border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white placeholder:text-gray-500 focus:outline-none"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min={1}
                    max={100}
                    value={qPoints}
                    onChange={(e) => setQPoints(Number(e.target.value))}
                    placeholder="الدرجات"
                    className="w-24 bg-[#1b243b] border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleAddQuestionToDraft}
                    className="flex-1 px-3 py-1.5 bg-[#0066cc] hover:bg-[#0052a3] text-white text-xs font-bold rounded-xl transition-all"
                  >
                    + إضافة السؤال
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 text-xs font-bold"
            >
              إلغاء
            </button>
            <button
              type="submit"
              className="px-6 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-lg shadow-emerald-500/20"
            >
              حفظ الاختبار وتفعيله
            </button>
          </div>
        </form>
      ) : activeTab === 'exams' ? (
        // Exams List View
        <div className="space-y-4">
          {exams.length === 0 ? (
            <div className="bg-[#111622] p-12 rounded-2xl border border-white/10 text-center space-y-3">
              <FileText className="w-10 h-10 text-gray-600 mx-auto" />
              <p className="text-sm text-gray-400 font-bold">لا يوجد اختبارات منشأة حالياً.</p>
              <button
                onClick={handleStartNewExam}
                className="px-4 py-2 bg-[#0066cc] text-white text-xs font-bold rounded-xl"
              >
                إنشاء أول اختبار الآن
              </button>
            </div>
          ) : (
            exams.map((exam) => (
              <div
                key={exam.id}
                className="bg-[#111622] p-5 rounded-2xl border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-white/20 transition-all"
              >
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        exam.isOpen ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30' : 'bg-red-500/15 text-red-400'
                      }`}
                    >
                      {exam.isOpen ? 'متاح للتقديم' : 'مغلق حالياً'}
                    </span>
                    <span className="text-xs text-gray-400 font-mono">{exam.courseTitle}</span>
                  </div>

                  <h3 className="text-base font-black text-white">{exam.title}</h3>
                  <p className="text-xs text-gray-400 font-bold line-clamp-1">{exam.description}</p>

                  <div className="flex items-center gap-4 text-xs text-gray-400 pt-1">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-blue-400" />
                      {exam.durationMinutes} دقيقة
                    </span>
                    <span className="flex items-center gap-1">
                      <HelpCircle className="w-3.5 h-3.5 text-amber-400" />
                      {exam.questions.length} سؤال
                    </span>
                    <span className="flex items-center gap-1">
                      <Award className="w-3.5 h-3.5 text-emerald-400" />
                      نسبة النجاح: {exam.passingPercentage}%
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 self-end sm:self-center">
                  {/* Copy Direct Exam Link */}
                  <button
                    onClick={() => handleCopyExamLink(exam)}
                    className="p-2 rounded-xl bg-[#0066cc]/15 hover:bg-[#0066cc]/25 text-[#4da6ff] text-xs font-bold flex items-center gap-1.5 transition-all"
                    title="نسخ رابط الاختبار المباشر"
                  >
                    {copiedExamId === exam.id ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-400" />
                        <span className="text-[11px] text-emerald-400">تم النسخ!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span className="text-[11px] hidden sm:inline">نسخ الرابط</span>
                      </>
                    )}
                  </button>

                  {/* WhatsApp Share */}
                  <button
                    onClick={() => handleWhatsAppExamLink(exam)}
                    className="p-2 rounded-xl bg-[#25D366]/15 hover:bg-[#25D366]/25 text-[#25D366] text-xs font-bold transition-all"
                    title="مشاركة رابط الاختبار عبر واتساب"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </button>

                  {/* Toggle Active */}
                  <button
                    onClick={() => handleToggleExam(exam.id)}
                    className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 text-xs font-bold flex items-center gap-1"
                    title={exam.isOpen ? 'إغلاق الاختبار مؤقتاً' : 'فتح الاختبار للطلاب'}
                  >
                    {exam.isOpen ? <ToggleRight className="w-5 h-5 text-emerald-400" /> : <ToggleLeft className="w-5 h-5 text-gray-500" />}
                  </button>

                  {/* Edit Exam */}
                  <button
                    onClick={() => handleEditExam(exam)}
                    className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-blue-400"
                    title="تعديل الأسئلة"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>

                  {/* Delete Exam */}
                  <button
                    onClick={() => handleDeleteExam(exam.id, exam.title)}
                    className="p-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400"
                    title="حذف الاختبار نهائياً"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      ) : (
        // Submissions List View
        <div className="space-y-4">
          {submissions.length === 0 ? (
            <div className="bg-[#111622] p-12 rounded-2xl border border-white/10 text-center space-y-3">
              <Users className="w-10 h-10 text-gray-600 mx-auto" />
              <p className="text-sm text-gray-400 font-bold">لم يقم أي طالب بتقديم الاختبار بعد.</p>
            </div>
          ) : (
            <div className="bg-[#111622] rounded-2xl border border-white/10 overflow-x-auto">
              <table className="w-full text-right text-xs">
                <thead className="bg-[#161c2b] text-gray-400 border-b border-white/10 font-bold">
                  <tr>
                    <th className="p-3.5">اسم الطالب</th>
                    <th className="p-3.5">رقم القيد</th>
                    <th className="p-3.5">الاختبار</th>
                    <th className="p-3.5">النتيجة والدرجة</th>
                    <th className="p-3.5">الحالة</th>
                    <th className="p-3.5">تاريخ التقديم</th>
                    <th className="p-3.5 text-center">إجراءات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-bold">
                  {submissions.map((sub) => (
                    <tr key={sub.id} className="hover:bg-white/5">
                      <td className="p-3.5 text-white font-black">{sub.studentName}</td>
                      <td className="p-3.5 text-gray-400 font-mono">{sub.studentId}</td>
                      <td className="p-3.5 text-gray-300">{sub.examTitle}</td>
                      <td className="p-3.5 text-white font-mono">
                        {sub.score} / {sub.totalPoints} ({sub.percentage}%)
                      </td>
                      <td className="p-3.5">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            sub.passed ? 'bg-emerald-500/15 text-emerald-400' : 'bg-red-500/15 text-red-400'
                          }`}
                        >
                          {sub.passed ? 'ناجح ومؤهل للشهادة' : 'راسب'}
                        </span>
                      </td>
                      <td className="p-3.5 text-gray-400 font-mono text-[11px]">
                        {new Date(sub.submittedAt).toLocaleDateString('ar-EG')}
                      </td>
                      <td className="p-3.5 text-center">
                        <button
                          onClick={() => handleDeleteSubmission(sub.id, sub.studentName)}
                          className="p-1.5 text-red-400 hover:text-red-300 rounded-lg hover:bg-white/5"
                          title="حذف النتيجة"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
