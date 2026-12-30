import { useEffect } from 'react';

// What slides in, and from where. Data attributes survive React re-renders.
const TARGETS = [
  ['#skills .stack-layer', 'up'],
  ['#experience .jobs > li', 'side'],
  ['#education .timeline > li', 'up'],
  ['#contact .contact-card-info', 'left'],
  ['#contact .contact-card-form', 'right'],
  ['.site-footer-cta', 'up'],
];

/**
 * Slides cards in as they are scrolled to, one after another.
 *
 * @param {boolean} reducedMotion
 */
export function useReveal(reducedMotion) {
  useEffect(() => {
    if (reducedMotion || !('IntersectionObserver' in window)) return undefined;
    const timers = [];
    const elements = [];
    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((e) => e.isIntersecting)
          .forEach(({ target }, i) => {
            observer.unobserve(target);
            target.style.setProperty('--d', `${i * 0.1}s`);
            target.dataset.rv = 'in';
            // Afterwards, hover effects must not wait for the stagger delay.
            timers.push(setTimeout(() => target.style.removeProperty('--d'), 1200));
          });
      },
      { rootMargin: '0px 0px -10% 0px' }
    );

    TARGETS.forEach(([selector, from]) => {
      document.querySelectorAll(selector).forEach((el, i) => {
        el.dataset.rv = from === 'side' ? (i % 2 ? 'right' : 'left') : from;
        elements.push(el);
        observer.observe(el);
      });
    });

    return () => {
      observer.disconnect();
      timers.forEach(clearTimeout);
      elements.forEach((el) => {
        delete el.dataset.rv;
        el.style.removeProperty('--d');
      });
    };
  }, [reducedMotion]);
}
