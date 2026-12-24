import { useEffect, useRef } from 'react';

/**
 * Attaches an IntersectionObserver that adds `.is-visible` once in view.
 *
 * Safety net: a timeout force-reveals the element after ~1200ms, so a
 * section can never stay invisible (opacity: 0) if the observer never
 * fires — e.g. in an embedded/file viewer, a throttled tab, or a browser
 * without IntersectionObserver. That failure mode reads as "scrolling
 * doesn't work", because the page moves but nothing appears.
 */
export function useReveal(options = {}) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const reveal = () => el.classList.add('is-visible');
    if (typeof IntersectionObserver === 'undefined') {
      reveal();
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -20px 0px', ...options },
    );
    observer.observe(el);
    // Hard fallback: never leave content hidden forever.
    const timer = window.setTimeout(() => {
      reveal();
      observer.disconnect();
    }, 1200);
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return ref;
}

/** Animated number that counts up when scrolled into view. */
export function useCountUp(target, duration = 1600) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    let raf;
    let timer;
    const finish = () => {
      el.textContent = String(target);
    };
    if (typeof IntersectionObserver === 'undefined') {
      finish();
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          observer.disconnect();
          window.clearTimeout(timer);
          const start = performance.now();
          const tick = (now) => {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.round(target * eased);
            if (p < 1) raf = requestAnimationFrame(tick);
          };
          raf = requestAnimationFrame(tick);
        });
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    // Fallback: never leave a stat stuck at 0 if the observer never fires.
    timer = window.setTimeout(() => {
      finish();
      observer.disconnect();
    }, 1500);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [target, duration]);
  return ref;
}
