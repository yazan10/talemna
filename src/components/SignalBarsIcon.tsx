import React from 'react';

/**
 * SignalBarsIcon — أيقونة أعمدة الإشارة المتحركة (Uiverse.io by Nawsome)
 * الأيقونة الخاصة بدورة فك قفل شبكات SIM.
 * signal-bars-sm = نسخة مصغرة للبطاقات المدمجة.
 */
export const SignalBarsIcon: React.FC<{ small?: boolean; className?: string }> = ({
  small = false,
  className = '',
}) => (
  <div
    className={`signal-bars-icon ${small ? 'signal-bars-sm' : ''} ${className}`}
    role="img"
    aria-label="أيقونة إشارة الشبكة"
  >
    <div className="signal-bar"></div>
    <div className="signal-bar"></div>
    <div className="signal-bar"></div>
    <div className="signal-bar"></div>
    <div className="signal-bar"></div>
    <div className="signal-ball"></div>
  </div>
);
