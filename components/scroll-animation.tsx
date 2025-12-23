'use client';

import { useEffect, useRef, ReactNode } from 'react';

interface ScrollAnimationProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export default function ScrollAnimation({ children, className = '', delay = 0 }: ScrollAnimationProps) {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Element is entering viewport - fade in
            setTimeout(() => {
              element.style.opacity = '1';
              element.style.transform = 'perspective(1000px) rotateX(0deg) translateY(0) scale(1)';
            }, delay);
          } else {
            // Element is leaving viewport - fade out
            if (entry.boundingClientRect.top < 0) {
              // Scrolling up - element is above viewport
              element.style.opacity = '0';
              element.style.transform = 'perspective(1000px) rotateX(-10deg) translateY(-50px) scale(0.95)';
            } else {
              // Scrolling down - element is below viewport
              element.style.opacity = '0';
              element.style.transform = 'perspective(1000px) rotateX(10deg) translateY(50px) scale(0.95)';
            }
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '-50px',
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [delay]);

  return (
    <div
      ref={elementRef}
      className={className}
      style={{
        opacity: 0,
        transform: 'perspective(1000px) rotateX(10deg) translateY(50px) scale(0.95)',
        transition: 'opacity 0.6s ease-out, transform 0.6s ease-out',
      }}
    >
      {children}
    </div>
  );
}
