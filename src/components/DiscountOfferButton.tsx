import React from 'react';

interface DiscountOfferButtonProps {
  topText?: string;
  bottomText?: string;
  buttonText?: string;
  onClick?: () => void;
  className?: string;
  color?: string; // CSS color string e.g. '#d8ff7c' or '#ffd60a'
}

export const DiscountOfferButton: React.FC<DiscountOfferButtonProps> = ({
  topText = 'ينتهي العرض خلال...',
  bottomText = '...8 ساعات متبقية',
  buttonText = 'احصل على الخصم',
  onClick,
  className = '',
  color,
}) => {
  const customStyle = color ? ({ '--btn-color': color } as React.CSSProperties) : undefined;

  return (
    <div
      className={`btn-container ${className}`}
      style={customStyle}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick?.();
        }
      }}
    >
      <div className="btn-drawer transition-top">{topText}</div>
      <div className="btn-drawer transition-bottom">{bottomText}</div>

      <button className="btn" type="button" tabIndex={-1}>
        <span className="btn-text">{buttonText}</span>
      </button>

      <svg
        className="btn-corner"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="-1 1 32 32"
      >
        <path
          d="M32,32C14.355,32,0,17.645,0,0h.985c0,17.102,13.913,31.015,31.015,31.015v.985Z"
        />
      </svg>
      <svg
        className="btn-corner"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="-1 1 32 32"
      >
        <path
          d="M32,32C14.355,32,0,17.645,0,0h.985c0,17.102,13.913,31.015,31.015,31.015v.985Z"
        />
      </svg>
      <svg
        className="btn-corner"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="-1 1 32 32"
      >
        <path
          d="M32,32C14.355,32,0,17.645,0,0h.985c0,17.102,13.913,31.015,31.015,31.015v.985Z"
        />
      </svg>
      <svg
        className="btn-corner"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="-1 1 32 32"
      >
        <path
          d="M32,32C14.355,32,0,17.645,0,0h.985c0,17.102,13.913,31.015,31.015,31.015v.985Z"
        />
      </svg>
    </div>
  );
};
