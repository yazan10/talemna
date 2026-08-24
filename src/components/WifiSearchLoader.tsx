import React from 'react';

/**
 * WifiSearchLoader — أنيميشن البحث (Uiverse.io by mobinkakei)
 * ثلاث دوائر متحدة المركز تدور أثناء معالجة عملية البحث.
 * متجاوب مع جميع الأجهزة والشاشات.
 */
export const WifiSearchLoader: React.FC<{ label?: string }> = ({ label = 'جاري البحث' }) => (
  <div className="flex flex-col items-center justify-center py-10" role="status" aria-label={label}>
    <div id="wifi-loader">
      <svg className="circle-outer" viewBox="0 0 86 86">
        <circle className="back" cx="43" cy="43" r="40"></circle>
        <circle className="front" cx="43" cy="43" r="40"></circle>
        <circle className="new" cx="43" cy="43" r="40"></circle>
      </svg>
      <svg className="circle-middle" viewBox="0 0 60 60">
        <circle className="back" cx="30" cy="30" r="27"></circle>
        <circle className="front" cx="30" cy="30" r="27"></circle>
      </svg>
      <svg className="circle-inner" viewBox="0 0 34 34">
        <circle className="back" cx="17" cy="17" r="14"></circle>
        <circle className="front" cx="17" cy="17" r="14"></circle>
      </svg>
      <div className="text" data-text={label}></div>
    </div>
  </div>
);
