import React, { useState, useEffect } from 'react';
import {
  X,
  Clock,
  CheckCircle2,
  XCircle,
  Award,
  AlertCircle,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  RotateCcw,
  Check,
  FileCheck,
  Calendar,
  Send,
} from 'lucide-react';
import { CourseExam, ExamSubmission, StudentProfile } from '../types';
import { localDb } from '../db/localDatabase';
import { RequestCertificateModal } from './RequestCertificateModal';

interface QuizExamModalProps {
  isOpen: boolean;
  onClose: () => void;
  exam: CourseExam;
  student: StudentProfile;
  onExamCompleted?: (submission: ExamSubmission) => void;
}

export const QuizExamModal: React.FC<QuizExamModalProps> = ({
  isOpen,
  onClose,
  exam,
  student,
  onExamCompleted,
}) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [timeLeft, setTimeLeft] = useState(exam.durationMinutes * 60);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<ExamSubmission | null>(null);
  const [showRequestCertModal, setShowRequestCertModal] = useState(false);

  // Timer countdown
  useEffect(() => {
    if (!isOpen || isSubmitted) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isOpen, isSubmitted]);

  if (!isOpen) return null;

  const currentQ = exam.questions[currentQuestionIndex];
  const answeredCount = Object.keys(answers).length;
  const isLastQuestion = currentQuestionIndex === exam.questions.length - 1;

  const handleSelectOption = (optionIndex: number) => {
    if (isSubmitted) return;
    setAnswers({
      ...answers,
      [currentQ.id]: optionIndex,
    });
  };

  const handleSubmit = () => {
    if (isSubmitted) return;

    let score = 0;
    const totalPoints = exam.questions.reduce((sum, q) => sum + q.points, 0);

    exam.questions.forEach((q) => {
      if (answers[q.id] === q.correctAnswerIndex) {
        score += q.points;
      }
    });

    const percentage = Math.round((score / totalPoints) * 100);
    const passed = percentage >= exam.passingPercentage;

    const submissionData = localDb.submitExam({
      examId: exam.id,
      examTitle: exam.title,
      studentId: student.studentId,
      studentName: student.fullName,
      courseId: student.courseId,
      section: student.section,
      answers,
      score,
      totalPoints,
      percentage,
      passed,
    });

    setSubmissionResult(submissionData);
    setIsSubmitted(true);

    if (onExamCompleted) {
      onExamCompleted(submissionData);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getRetakeDateString = (isoDate?: string) => {
    if (!isoDate) {
      const d = new Date(Date.now() + 7 * 86400000);
      return d.toLocaleDateString('ar-EG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    }
    return new Date(isoDate).toLocaleDateString('ar-EG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  };

  const grade = (submissionResult?.percentage || 0) >= 90
    ? 'ممتاز مع مرتبة الشرف'
    : (submissionResult?.percentage || 0) >= 80
    ? 'امتياز'
    : 'جيد جداً مرتفع';

  return (
    <>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-sm overflow-y-auto font-['IBM_Plex_Sans_Arabic'] font-bold" dir="rtl">
        <div className="relative w-full max-w-3xl bg-[#0f1420] border border-white/10 rounded-3xl shadow-2xl overflow-hidden my-6 max-h-[95vh] flex flex-col">
          
          {/* Header */}
          <div className="flex items-center justify-between p-4 sm:p-6 bg-[#161c2b] border-b border-white/10 shrink-0">
            <div className="space-y-1">
              <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-[#0066cc]/20 text-[#4da6ff] border border-[#0066cc]/40 font-mono">
                {exam.courseTitle}
              </span>
              <h2 className="text-sm sm:text-base font-black text-white">{exam.title}</h2>
            </div>

            <div className="flex items-center gap-3">
              {!isSubmitted && (
                <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono text-xs font-bold border ${
                  timeLeft < 300 ? 'bg-red-500/20 text-red-400 border-red-500/40 animate-pulse' : 'bg-white/5 text-gray-300 border-white/10'
                }`}>
                  <Clock className="w-3.5 h-3.5" />
                  <span>{formatTime(timeLeft)}</span>
                </div>
              )}
              <button
                onClick={onClose}
                className="p-1.5 text-gray-400 hover:text-white rounded-xl hover:bg-white/5 transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Modal Body */}
          <div className="p-4 sm:p-7 space-y-6 overflow-y-auto">
            {!isSubmitted ? (
              <>
                {/* Progress Bar & Question Counter */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-gray-400 font-bold">
                    <span>
                      السؤال <strong className="text-white">{currentQuestionIndex + 1}</strong> من {exam.questions.length}
                    </span>
                    <span>تمت الإجابة على ({answeredCount} من {exam.questions.length})</span>
                  </div>
                  <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#0066cc] to-blue-400 transition-all duration-300"
                      style={{ width: `${((currentQuestionIndex + 1) / exam.questions.length) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Question Card */}
                {currentQ && (
                  <div className="p-4 sm:p-6 rounded-2xl bg-[#141a29] border border-white/10 space-y-5">
                    <div className="flex items-start gap-3">
                      <span className="w-8 h-8 rounded-xl bg-[#0066cc] text-white flex items-center justify-center text-sm font-black shrink-0 shadow-md">
                        {currentQuestionIndex + 1}
                      </span>
                      <h3 className="text-sm sm:text-base font-black text-white leading-relaxed pt-1">
                        {currentQ.question}
                      </h3>
                    </div>

                    {/* Options List */}
                    <div className="space-y-2.5 pt-2">
                      {currentQ.options.map((option, idx) => {
                        const isSelected = answers[currentQ.id] === idx;
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => handleSelectOption(idx)}
                            className={`w-full text-right p-3.5 sm:p-4 rounded-xl border text-xs sm:text-sm font-bold flex items-center gap-3 transition-all ${
                              isSelected
                                ? 'bg-[#0066cc]/15 border-[#0066cc] text-white shadow-md'
                                : 'bg-white/5 border-white/5 text-gray-300 hover:bg-white/10 hover:border-white/10'
                            }`}
                          >
                            <span
                              className={`w-5 h-5 rounded-full border flex items-center justify-center text-xs shrink-0 transition-all ${
                                isSelected ? 'border-[#0066cc] bg-[#0066cc] text-white' : 'border-gray-500'
                              }`}
                            >
                              {isSelected ? <Check className="w-3 h-3 stroke-[3]" /> : String.fromCharCode(65 + idx)}
                            </span>
                            <span className="flex-1">{option}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Navigation & Submit Buttons */}
                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => setCurrentQuestionIndex((prev) => Math.max(0, prev - 1))}
                    disabled={currentQuestionIndex === 0}
                    className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 text-xs font-bold disabled:opacity-40 disabled:pointer-events-none flex items-center gap-1.5"
                  >
                    <ChevronRight className="w-4 h-4" />
                    <span>السابق</span>
                  </button>

                  <div className="flex items-center gap-2">
                    {!isLastQuestion ? (
                      <button
                        type="button"
                        onClick={() => setCurrentQuestionIndex((prev) => Math.min(exam.questions.length - 1, prev + 1))}
                        className="px-5 py-2.5 rounded-xl bg-[#0066cc] hover:bg-[#0052a3] text-white text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-blue-500/20"
                      >
                        <span>التالي</span>
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={handleSubmit}
                        className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-emerald-500/20"
                      >
                        <FileCheck className="w-4 h-4" />
                        <span>تسليم الاختبار النهائي</span>
                      </button>
                    )}
                  </div>
                </div>
              </>
            ) : (
              // Results Screen
              <div className="space-y-6 text-center">
                {submissionResult?.passed ? (
                  <div className="space-y-3">
                    <div className="w-20 h-20 rounded-full bg-emerald-500/20 border-2 border-emerald-500 text-emerald-400 flex items-center justify-center mx-auto shadow-[0_0_40px_rgba(16,185,129,0.3)]">
                      <Award className="w-10 h-10" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-black text-white">
                      🎉 مبارك! لقد اجتزت الاختبار النهائي بنجاح
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-300 max-w-md mx-auto font-bold">
                      تهانينا للطالب <strong>{student.fullName}</strong>، حققت علامة النجاح المطلوبة بمعدل مئوي <span className="text-emerald-400 font-bold font-mono">{submissionResult?.percentage}%</span> ({grade}). يمكنك الآن طلب اعتماد واستصدار الشهادة الرسمية!
                    </p>

                    {/* Request Certificate CTA */}
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => setShowRequestCertModal(true)}
                        className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-[#d4af37] via-[#f7d070] to-[#d4af37] hover:from-[#e5c158] hover:to-[#fce289] text-[#120d02] font-black text-sm rounded-2xl shadow-xl flex items-center justify-center gap-2 mx-auto transition-all active:scale-98"
                      >
                        <Sparkles className="w-4 h-4" />
                        <span>طلب الشهادة المعتمدة (PDF مجاناً / مطبوعة 120 ₪)</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="w-20 h-20 rounded-full bg-red-500/20 border-2 border-red-500 text-red-400 flex items-center justify-center mx-auto">
                      <XCircle className="w-10 h-10" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-black text-white">لم تجتز درجة النجاح المطلوبة</h3>
                    
                    {/* Failed Student Notice with 1-Week Policy */}
                    <div className="bg-red-950/40 border border-red-500/40 rounded-2xl p-4 max-w-md mx-auto space-y-2 text-right">
                      <div className="flex items-center gap-2 text-red-300 text-xs font-bold">
                        <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                        <span>سياسة إعادة الامتحان للطلاب:</span>
                      </div>
                      <p className="text-xs text-gray-300 leading-relaxed font-normal">
                        درجة النجاح المطلوبة هي <strong>{exam.passingPercentage}%</strong>، ومعدلك الحالي هو <strong className="text-red-400">{submissionResult?.percentage}%</strong>. يحق لك إعادة الاختبار بعد مرور <strong>أسبوع كامل (7 أيام)</strong> من تاريخ الرسوب لتثبيت ومراجعة المادة التدريبية.
                      </p>
                      <div className="bg-black/40 border border-red-500/20 rounded-xl p-2.5 flex items-center gap-2 text-amber-300 text-xs font-bold">
                        <Calendar className="w-4 h-4 text-amber-400 shrink-0" />
                        <span>موعد إعادة الاختبار المتاح: {getRetakeDateString(submissionResult?.retakeAllowedAt)}</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Score Metric Card */}
                <div className="bg-[#141a29] border border-white/10 p-5 rounded-2xl max-w-sm mx-auto flex items-center justify-around font-mono text-center">
                  <div>
                    <span className="text-[11px] text-gray-400 block font-sans font-bold">الدرجة المحصلة</span>
                    <span className="text-xl font-black text-white">
                      {submissionResult?.score} / {submissionResult?.totalPoints}
                    </span>
                  </div>
                  <div className="h-8 w-px bg-white/10" />
                  <div>
                    <span className="text-[11px] text-gray-400 block font-sans font-bold">المعدل المئوي</span>
                    <span className={`text-xl font-black ${submissionResult?.passed ? 'text-emerald-400' : 'text-red-400'}`}>
                      {submissionResult?.percentage}%
                    </span>
                  </div>
                </div>

                {/* Detailed Question Review */}
                <div className="space-y-3 text-right pt-4 border-t border-white/10">
                  <h4 className="text-xs font-black text-gray-300">مراجعة الإجابات وشروحات المدرب:</h4>
                  <div className="space-y-3 max-h-60 overflow-y-auto p-1">
                    {exam.questions.map((q, idx) => {
                      const studentAns = answers[q.id];
                      const isCorrect = studentAns === q.correctAnswerIndex;
                      return (
                        <div
                          key={q.id}
                          className={`p-3.5 rounded-xl border text-xs font-bold space-y-1.5 ${
                            isCorrect ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200' : 'bg-red-500/10 border-red-500/30 text-red-200'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            {isCorrect ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                            ) : (
                              <XCircle className="w-4 h-4 text-red-400 shrink-0" />
                            )}
                            <span className="font-black text-white">{idx + 1}. {q.question}</span>
                          </div>
                          <p className="text-[11px] pr-6 text-gray-300">
                            الإجابة الصحيحة: <span className="text-emerald-400 font-black">{q.options[q.correctAnswerIndex]}</span>
                          </p>
                          {q.explanation && (
                            <p className="text-[11px] pr-6 text-gray-400">💡 {q.explanation}</p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-6 py-2.5 bg-white/10 hover:bg-white/20 text-gray-300 text-xs font-bold rounded-xl transition-all"
                  >
                    إغلاق نافذة الاختبار
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Request Certificate Modal */}
      {submissionResult && submissionResult.passed && (
        <RequestCertificateModal
          isOpen={showRequestCertModal}
          onClose={() => setShowRequestCertModal(false)}
          student={student}
          percentageScore={submissionResult.percentage}
          grade={grade}
          courseTitle={exam.courseTitle}
          courseId={exam.courseId}
        />
      )}
    </>
  );
};
