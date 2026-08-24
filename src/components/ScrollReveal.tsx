import React, { useEffect, useRef } from 'react';

/**
 * useScrollReveal — يفعّل أنيميشن الظهور لكل عنصر يحمل class="scroll-reveal"
 * داخل الحاوية عند دخوله الشاشة (مرة واحدة). يستخدم MutationObserver
 * ليلتقط العناصر التي تُضاف لاحقاً.
 */
export function useScrollReveal<T extends HTMLElement = HTMLDivElement>() {
  const containerRef = useRef<T | null>(null);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    const observeAll = () => {
      root.querySelectorAll('.scroll-reveal:not(.is-visible)').forEach((el) => {
        observer.observe(el);
      });
    };

    observeAll();
    // Watch for dynamically-added sections
    const mutation = new MutationObserver(observeAll);
    mutation.observe(root, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutation.disconnect();
    };
  }, []);

  return containerRef;
}

/**
 * SectionTitle — عنوان قسم مع جوانب ضبابية متلاشية وأنيميشن ظهور عند التمرير.
 */
export const SectionTitle: React.FC<{
  text: string;
  subtitle?: string;
  className?: string;
}> = ({ text, subtitle, className = '' }) => (
  <div className={`text-center mb-6 sm:mb-10 px-4 ${className}`}>
    <h2 className="scroll-reveal edge-blur-x text-[20px] sm:text-[30px] md:text-[36px] font-extrabold tracking-tight leading-tight inline-block">
      {text}
    </h2>
    {subtitle && (
      <p
        className="scroll-reveal edge-blur-soft text-[12px] sm:text-[15px] font-bold mt-2 leading-relaxed max-w-2xl mx-auto"
        data-delay="1"
      >
        {subtitle}
      </p>
    )}
  </div>
);
