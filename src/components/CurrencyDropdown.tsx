import React, { useState, useRef, useEffect } from 'react';
import { CurrencyCode, CURRENCIES } from '../types';
import { ChevronDown, Check } from 'lucide-react';

interface CurrencyDropdownProps {
  currentCurrency: CurrencyCode;
  onSelectCurrency: (code: CurrencyCode) => void;
  theme?: 'dark' | 'light';
  compact?: boolean;
}

export const CurrencyDropdown: React.FC<CurrencyDropdownProps> = ({
  currentCurrency,
  onSelectCurrency,
  theme = 'dark',
  compact = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const activeConfig = CURRENCIES[currentCurrency];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block text-right z-[70]" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-label="تغيير العملة"
        className={`flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-full text-[11px] sm:text-[12px] font-bold transition-all border shrink-0 apple-btn-active ${
          theme === 'dark'
            ? 'bg-[#1c1c1e] hover:bg-[#2c2c2e] text-[#f5f5f7] border-[#38383a] hover:border-[#2997ff]'
            : 'bg-[#ffffff] hover:bg-[#f5f5f7] text-[#1d1d1f] border-[#d2d2d7] hover:border-[#0066cc] shadow-xs'
        }`}
      >
        <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#2997ff]/20 text-[#2997ff] flex items-center justify-center font-bold text-[10px] sm:text-[12px] leading-none shrink-0">
          {activeConfig.symbol}
        </span>
        <span className="whitespace-nowrap hidden sm:inline">{activeConfig.name}</span>
        <span className="whitespace-nowrap sm:hidden">{currentCurrency}</span>
        <ChevronDown
          className={`w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#86868b] transition-transform duration-200 shrink-0 ${
            isOpen ? 'rotate-180 text-[#2997ff]' : ''
          }`}
        />
      </button>

      {isOpen && (
        <div
          className={`absolute right-0 sm:right-auto sm:left-0 top-full mt-2 w-48 rounded-2xl border shadow-2xl z-[100] p-1.5 backdrop-blur-xl animate-in fade-in zoom-in-95 ${
            theme === 'dark'
              ? 'bg-[#1c1c1e]/98 border-[#38383a] text-white shadow-[0_20px_50px_rgba(0,0,0,0.8)]'
              : 'bg-[#ffffff]/98 border-[#d2d2d7] text-[#1d1d1f] shadow-[0_20px_50px_rgba(0,0,0,0.2)]'
          }`}
          style={{ minWidth: '175px' }}
        >
          <div className="text-[11px] font-bold text-[#86868b] px-3 py-1.5 border-b border-[#38383a]/30 mb-1 flex items-center justify-between">
            <span>اختر عملة العرض:</span>
            <span className="text-[10px] text-[#2997ff]">الأساسية (₪)</span>
          </div>

          {(['ILS', 'USD', 'JOD'] as CurrencyCode[]).map((code) => {
            const config = CURRENCIES[code];
            const isSelected = code === currentCurrency;
            return (
              <button
                key={code}
                type="button"
                onClick={() => {
                  onSelectCurrency(code);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-[12px] font-bold transition-all apple-btn-active my-0.5 ${
                  isSelected
                    ? 'bg-[#0066cc] text-white shadow-sm'
                    : theme === 'dark'
                    ? 'hover:bg-[#2c2c2e] text-[#cccccc]'
                    : 'hover:bg-[#f5f5f7] text-[#333333]'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[12px] font-bold shrink-0 ${
                    isSelected ? 'bg-white text-[#0066cc]' : 'bg-[#2c2c2e] text-[#f5f5f7]'
                  }`}>
                    {config.symbol}
                  </span>
                  <span className="whitespace-nowrap">{config.name}</span>
                </div>
                {isSelected && <Check className="w-4 h-4 shrink-0 text-white" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
