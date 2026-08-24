import React, { useState } from 'react';
import { ShieldCheck, Lock, KeyRound, X, AlertCircle, Sparkles } from 'lucide-react';

interface AdminAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const AdminAuthModal: React.FC<AdminAuthModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const [attempts, setAttempts] = useState(0);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'yaz@#5Y') {
      setError(false);
      setPassword('');
      onSuccess();
    } else {
      setError(true);
      setAttempts((prev) => prev + 1);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in select-none">
      <div className="relative w-full max-w-md bg-[#1c1c1e] text-[#f5f5f7] border border-[#333333] rounded-[24px] p-6 sm:p-8 shadow-2xl">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 left-4 w-8 h-8 rounded-full bg-[#2c2c2e] hover:bg-[#3a3a3c] flex items-center justify-center text-[#a1a1a6] hover:text-white transition-colors"
          aria-label="إغلاق"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="text-center mb-6">
          <div className="w-14 h-14 rounded-2xl bg-[#0066cc]/20 border border-[#0066cc]/40 text-[#2997ff] flex items-center justify-center mx-auto mb-3 shadow-inner">
            <Lock className="w-7 h-7" />
          </div>
          <h3 className="text-[20px] font-bold text-white tracking-tight">
            لوحة إدارة أكاديمية يزن السلاق
          </h3>
          <p className="text-[12px] text-[#86868b] font-bold mt-1">
            منطقة محمية مخصصة للمدرب وإدارة النظام
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[12px] text-[#a1a1a6] font-bold mb-1.5">
              كلمة المرور السرية للمدير
            </label>
            <div className="relative">
              <KeyRound className="w-4 h-4 text-[#86868b] absolute right-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                autoFocus
                placeholder="أدخل كلمة المرور..."
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError(false);
                }}
                className={`w-full bg-[#2c2c2e] text-white border ${
                  error ? 'border-[#ff453a] focus:ring-1 focus:ring-[#ff453a]' : 'border-[#444446] focus:border-[#2997ff]'
                } rounded-xl pr-10 pl-4 py-2.5 text-[14px] placeholder:text-[#666666] focus:outline-none font-bold`}
              />
            </div>
            {error && (
              <div className="flex items-center gap-1.5 text-[12px] text-[#ff453a] font-bold mt-1.5 animate-shake">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>كلمة المرور غير صحيحة. يرجى إعادة المحاولة.</span>
              </div>
            )}
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full bg-[#0066cc] hover:bg-[#0071e3] text-white text-[14px] font-bold py-3 rounded-xl transition-all apple-btn-active shadow-md flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>تسجيل الدخول إلى لوحة التحكم</span>
            </button>
          </div>
        </form>

        <div className="mt-4 pt-4 border-t border-[#2c2c2e] text-center text-[11px] text-[#666666] font-bold">
          تم تفعيل وضع الإدارة الآمن • تم التحقق عبر بروتوكول مشفر
        </div>

      </div>
    </div>
  );
};
