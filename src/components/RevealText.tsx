import React, { useEffect, useRef, useState } from 'react';

/**
 * RevealText — أنيميشن ظهور النصوص عند أول عرض:
 * تلاشي + ضبابي (blur) ينقشع، مع خيار الكتابة الذاتية حرفاً بحرف.
 * يعمل مرة واحدة عند دخول العنصر الشاشة — متجاوب مع جميع الأجهزة.
 */

interface RevealTextProps {
  as?: 'span' | 'h1' | 'h2' | 'h3' | 'p' | 'div';
  text: string;
  /** 'blur' = تلاشي وضباب فقط • 'typing' = كتابة ذاتية بعد الانكشاف */
  mode?: 'blur' | 'typing';
  className?: string;
  style?: React.CSSProperties;
  /** مهلة قبل بدء الأنيميشن (ms) */
  delay?: number;
  /** سرعة الكتابة بالمللي ثانية لكل حرف */
  typingSpeed?: number;
}

export const RevealText: React.FC<RevealTextProps> = ({
  as: Tag = 'span',
  text,
  mode = 'blur',
  className = '',
  style,
  delay = 0,
  typingSpeed = 28,
}) => {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [typedCount, setTypedCount] = useState(mode === 'typing' ? 0 : text.length);

  // Reveal on first intersection
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), delay);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  // Typewriter effect after reveal
  useEffect(() => {
    if (!visible || mode !== 'typing') return;
    let i = 0;
    const timer = setInterval(() => {
      i += 1;
      setTypedCount(i);
      if (i >= text.length) clearInterval(timer);
    }, typingSpeed);
    return () => clearInterval(timer);
  }, [visible, mode, text, typingSpeed]);

  return (
    <Tag
      ref={ref as any}
      className={`reveal-text ${visible ? 'reveal-visible' : ''} ${className}`}
      style={style}
    >
      {mode === 'typing' ? (
        <>
          {text.slice(0, typedCount)}
          {visible && typedCount < text.length && (
            <span className="reveal-caret" aria-hidden="true" />
          )}
        </>
      ) : (
        text
      )}
    </Tag>
  );
};
