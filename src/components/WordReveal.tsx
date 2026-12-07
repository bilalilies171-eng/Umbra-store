import { useEffect, useRef, useState } from 'react';

interface WordRevealProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'blockquote';
  className?: string;
  staggerMs?: number;
  delayBaseMs?: number;
  immediate?: boolean;
}

export function WordReveal({
  text,
  as: Tag = 'p',
  className = '',
  staggerMs = 42,
  delayBaseMs = 0,
  immediate = false
}: WordRevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(immediate);

  useEffect(() => {
    if (immediate) {
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -28px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate]);

  const words = text.split(' ');

  return (
    <Tag
      ref={ref as React.RefObject<never>}
      className={`${className} ${visible ? 'word-reveal-active' : ''}`}
    >
      {words.map((word, index) => (
        <span key={`${word}-${index}`}>
          <span
            className="word-reveal-item"
            style={{ animationDelay: `${delayBaseMs + index * staggerMs}ms` }}
          >
            {word}
          </span>
          {index < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  );
}
