import React, { useState } from 'react';
import { X, Star, CheckCircle2, MessageSquarePlus, User, MapPin } from 'lucide-react';
import { Testimonial } from '../types';
import { localDb } from '../db/localDatabase';

interface AddReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onReviewAdded: (newReview: Testimonial) => void;
}

export const AddReviewModal: React.FC<AddReviewModalProps> = ({
  isOpen,
  onClose,
  onReviewAdded,
}) => {
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [role, setRole] = useState('فني صيانة سوفت وير');
  const [courseTaken, setCourseTaken] = useState('الدورة الشاملة المتكاملة (Android & iOS)');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [shopName, setShopName] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;

    const newRev = localDb.addReview({
      name: name.trim(),
      location: location.trim() || 'فلسطين',
      role: role.trim(),
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
      rating,
      courseTaken,
      comment: comment.trim(),
      shopName: shopName.trim() || undefined,
    });

    onReviewAdded(newRev);
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setName('');
    setLocation('');
    setComment('');
    setShopName('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 select-none">
      <div className="bg-[#ffffff] text-[#1d1d1f] rounded-[24px] max-w-[550px] w-full border border-[#e0e0e0] shadow-2xl overflow-hidden animate-in fade-in zoom-in-95">
        
        {/* Header */}
        <div className="bg-[#f5f5f7] border-b border-[#e0e0e0] px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MessageSquarePlus className="w-5 h-5 text-[#0066cc]" />
            <h3 className="text-[16px] font-bold text-[#1d1d1f]">
              أضف تقييمك وتجربتك مع الأكاديمية
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#ffffff] border border-[#d2d2d7] flex items-center justify-center text-[#7a7a7a] hover:text-[#1d1d1f]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Star Rating Picker */}
              <div>
                <label className="block text-[12px] font-bold text-[#1d1d1f] mb-1.5">
                  تقييمك للدورة والمحاضر:
                </label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="p-1 text-2xl transition-transform hover:scale-110"
                    >
                      <Star
                        className={`w-7 h-7 ${
                          star <= rating
                            ? 'text-[#ff9f0a] fill-[#ff9f0a]'
                            : 'text-[#d2d2d7]'
                        }`}
                      />
                    </button>
                  ))}
                  <span className="text-[13px] font-bold text-[#0066cc] mr-2">
                    {rating} من 5 نجوم
                  </span>
                </div>
              </div>

              {/* Name & City */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[12px] font-bold text-[#1d1d1f] mb-1">
                    الاسم الكريم *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="مثال: يوسف خالد"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl px-3.5 py-2.5 text-[13px] text-[#1d1d1f] focus:outline-none focus:border-[#0066cc] font-bold"
                  />
                </div>

                <div>
                  <label className="block text-[12px] font-bold text-[#1d1d1f] mb-1">
                    المدينة والدولة *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="مثال: الخليل، فلسطين"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl px-3.5 py-2.5 text-[13px] text-[#1d1d1f] focus:outline-none focus:border-[#0066cc] font-bold"
                  />
                </div>
              </div>

              {/* Course & Shop */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[12px] font-bold text-[#1d1d1f] mb-1">
                    الدورة التدريبية
                  </label>
                  <select
                    value={courseTaken}
                    onChange={(e) => setCourseTaken(e.target.value)}
                    className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl px-3 py-2.5 text-[12px] text-[#1d1d1f] focus:outline-none focus:border-[#0066cc] font-bold"
                  >
                    <option value="الدورة الشاملة المتكاملة (Android & iOS)">الدورة الشاملة (Android & iOS)</option>
                    <option value="الدورة المتقدمة في البوكسات">الدورة المتقدمة في البوكسات</option>
                    <option value="دورة المبتدئين في السوفت وير">دورة المبتدئين في السوفت وير</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[12px] font-bold text-[#1d1d1f] mb-1">
                    اسم المحل / المركز (اختياري)
                  </label>
                  <input
                    type="text"
                    placeholder="مثال: ورشة التميز للصيانة"
                    value={shopName}
                    onChange={(e) => setShopName(e.target.value)}
                    className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl px-3.5 py-2.5 text-[13px] text-[#1d1d1f] focus:outline-none focus:border-[#0066cc] font-bold"
                  />
                </div>
              </div>

              {/* Comment */}
              <div>
                <label className="block text-[12px] font-bold text-[#1d1d1f] mb-1">
                  رأيك وتجربتك العملية مع الدورة والأستاذ يزن السلاق *
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder="كيف ساعدتك الدورة في زيادة كفاءتك، إصلاح الأجهزة المعقدة، ومضاعفة أرباح محلك؟"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="w-full bg-[#f5f5f7] border border-[#d2d2d7] rounded-xl p-3 text-[13px] text-[#1d1d1f] focus:outline-none focus:border-[#0066cc] font-bold resize-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-[#0066cc] hover:bg-[#0071e3] text-white text-[14px] font-bold py-3 rounded-full transition-all apple-btn-active shadow-sm"
                >
                  نشر التقييم في الموقع
                </button>
              </div>
            </form>
          ) : (
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-9 h-9" />
              </div>

              <div>
                <h4 className="text-[20px] font-bold text-[#1d1d1f]">
                  شكراً لك! تم نشر تقييمك بنجاح
                </h4>
                <p className="text-[13px] text-[#555555] font-bold mt-2">
                  تم حفظ التقييم في قاعدة بيانات الموقع وسيظهر فوراً في قسم آراء الخريجين.
                </p>
              </div>

              <button
                onClick={handleReset}
                className="bg-[#1d1d1f] hover:bg-[#333333] text-white text-[13px] font-bold px-6 py-2.5 rounded-full transition-all"
              >
                إغلاق
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
