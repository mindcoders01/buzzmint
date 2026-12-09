import { useEffect, useRef, useState } from 'react';

/**
 * Scroll karne par element neeche se fade-up hota hai (ek baar).
 * <Reveal delay={100} className="...">...</Reveal>
 */
export default function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag ref={ref} style={{ transitionDelay: shown ? `${delay}ms` : '0ms' }} className={`reveal ${shown ? 'reveal-in' : ''} ${className}`} {...rest}>
      {children}
    </Tag>
  );
}