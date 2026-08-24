import React, { useEffect, useRef, useState } from 'react';

interface ScrollTypingTextProps {
  text: string;
  className?: string;
  speedMs?: number;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span';
}

export const ScrollTypingText: React.FC<ScrollTypingTextProps> = ({
  text,
  className = '',
  speedMs = 28,
  as: Component = 'span',
}) => {
  const [displayedText, setDisplayedText] = useState('');
  const [hasStarted, setHasStarted] = useState(false);
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;

    let index = 0;
    const interval = setInterval(() => {
      index++;
      setDisplayedText(text.slice(0, index));
      if (index >= text.length) {
        clearInterval(interval);
      }
    }, speedMs);

    return () => clearInterval(interval);
  }, [hasStarted, text, speedMs]);

  // @ts-ignore
  return (
    <Component ref={containerRef} className={`${className} inline-block`}>
      {hasStarted ? displayedText : ''}
      {hasStarted && displayedText.length < text.length && (
        <span className="inline-block w-1.5 h-4 sm:h-5 bg-[#0066cc] animate-pulse mr-1 align-middle rounded-full" />
      )}
    </Component>
  );
};

interface ScrollFadeBlurProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

export const ScrollFadeBlur: React.FC<ScrollFadeBlurProps> = ({
  children,
  className = '',
  delayMs = 0,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = domRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={domRef}
      style={{
        transitionDelay: `${delayMs}ms`,
      }}
      className={`transition-all duration-700 ease-out ${
        isVisible
          ? 'opacity-100 blur-0 translate-y-0 scale-100'
          : 'opacity-0 blur-md translate-y-6 scale-[0.98]'
      } ${className}`}
    >
      {children}
    </div>
  );
};
