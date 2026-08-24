import React from 'react';
import { CurrencyCode, CURRENCIES } from '../types';
import { DollarSign } from 'lucide-react';

interface CurrencyConverterProps {
  currentCurrency: CurrencyCode;
  onSelectCurrency: (currency: CurrencyCode) => void;
  className?: string;
}

export const CurrencyConverter: React.FC<CurrencyConverterProps> = ({
  currentCurrency,
  onSelectCurrency,
  className = '',
}) => {
  return (
    <div className={`inline-flex items-center p-1 bg-[#1d1d1f] rounded-full border border-[#333333] shadow-sm ${className}`}>
      <span className="text-[11px] font-bold text-[#86868b] px-2 flex items-center gap-1">
        <DollarSign className="w-3 h-3 text-[#2997ff]" />
        <span>العملة:</span>
      </span>

      <div className="flex items-center gap-1">
        {(['ILS', 'USD', 'JOD'] as CurrencyCode[]).map((code) => {
          const isSelected = currentCurrency === code;
          const curr = CURRENCIES[code];
          return (
            <button
              key={code}
              onClick={() => onSelectCurrency(code)}
              className={`text-[12px] font-bold px-2.5 py-1 rounded-full transition-all apple-btn-active ${
                isSelected
                  ? 'bg-[#0066cc] text-white shadow-sm'
                  : 'text-[#a1a1a6] hover:text-white hover:bg-[#2a2a2c]'
              }`}
              title={curr.name}
            >
              {code === 'ILS' && 'شيكل (₪)'}
              {code === 'USD' && 'دولار ($)'}
              {code === 'JOD' && 'دينار (د.أ)'}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export function formatPrice(priceILS: number, currency: CurrencyCode): { formatted: string; raw: number; symbol: string; label: string } {
  const conf = CURRENCIES[currency] || CURRENCIES.ILS;
  // Convert from ILS
  const converted = Math.round(priceILS * (conf.rateAgainstILS || 1));
  
  if (currency === 'ILS') {
    return {
      formatted: `${converted} ₪`,
      raw: converted,
      symbol: '₪',
      label: 'شيكل إسرائيلي',
    };
  } else if (currency === 'USD') {
    return {
      formatted: `$${converted}`,
      raw: converted,
      symbol: '$',
      label: 'دولار أمريكي',
    };
  } else {
    return {
      formatted: `${converted} د.أ`,
      raw: converted,
      symbol: 'د.أ',
      label: 'دينار أردني',
    };
  }
}

export function formatSavings(originalILS: number, priceILS: number, currency: CurrencyCode): string {
  const diff = Math.max(0, originalILS - priceILS);
  const info = formatPrice(diff, currency);
  return `وفر ${info.formatted}`;
}

