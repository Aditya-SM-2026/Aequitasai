import { useEffect, useRef, useState } from 'react';

/**
 * Adds `.reveal` + `.is-visible` classes when the element enters the viewport.
 * Content is visible by default (`.reveal` only fades from CSS once JS confirms
 * IntersectionObserver support), so it never depends on this hook to render.
 */
export function useReveal({ threshold = 0.2, rootMargin = '0px 0px -80px 0px' } = {}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return { ref, isVisible };
}
