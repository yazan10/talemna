import React from 'react';
import { PlatformCategory } from '../types';
import { Smartphone, Apple, Layers } from 'lucide-react';

interface PlatformFilterProps {
  currentPlatform: PlatformCategory;
  onSelectPlatform: (platform: PlatformCategory) => void;
  className?: string;
  theme?: 'dark' | 'light';
}

export const PlatformFilter: React.FC<PlatformFilterProps> = ({
  currentPlatform,
  onSelectPlatform,
  className = '',
  theme = 'light',
}) => {
  const isDark = theme === 'dark';

  const filterOptions: { id: PlatformCategory; label: string; icon: React.ReactNode }[] = [
    {
      id: 'all',
      label: 'الكل (Android & iOS)',
      icon: <Layers className="w-4 h-4" />,
    },
    {
      id: 'android',
      label: 'أندرويد (Android)',
      icon: <Smartphone className="w-4 h-4 text-[#3DDC84]" />,
    },
    {
      id: 'ios',
      label: 'آبل (iOS / iPhone)',
      icon: <Apple className="w-4 h-4 text-[#999999]" />,
    },
  ];

  return (
    <div
      className={`inline-flex items-center p-1.5 rounded-full border transition-all ${
        isDark
          ? 'bg-[#1d1d1f] border-[#333333]'
          : 'bg-[#f5f5f7] border-[#d2d2d7]'
      } ${className}`}
    >
      {filterOptions.map((opt) => {
        const isSelected = currentPlatform === opt.id;
        return (
          <button
            key={opt.id}
            onClick={() => onSelectPlatform(opt.id)}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-bold transition-all apple-btn-active ${
              isSelected
                ? 'bg-[#0066cc] text-white shadow-sm'
                : isDark
                ? 'text-[#a1a1a6] hover:text-white hover:bg-[#272729]'
                : 'text-[#555555] hover:text-[#1d1d1f] hover:bg-[#ffffff]'
            }`}
          >
            {opt.icon}
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
};
