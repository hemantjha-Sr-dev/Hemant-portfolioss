import { useEffect, useRef } from 'react';

// Smaller screens keep the normal layout; phones already swipe sideways.
const CAN_PIN = '(min-width: 900px) and (min-height: 640px)';

/**
 * Holds the block on screen and moves its row of `.project-card`s sideways as
 * the page scrolls. Off when motion is reduced.
 *
 * @param {boolean} reducedMotion
 */
export function useSideScroll(reducedMotion) {
  const ref = useRef(null);

  useEffect(() => {
    if (reducedMotion) return undefined;
    const track = ref.current;
    const row = track.querySelector('.projects-grid');
    const cards = [...row.children];
    const media = window.matchMedia(CAN_PIN);
    let distance = 0;
    let frame = 0;

    const move = () => {
      frame = 0;
      if (!distance) return;
      const p = Math.min(1, Math.max(0, -track.getBoundingClientRect().top / distance));
      row.style.transform = `translateX(${-p * distance}px)`;
      track.style.setProperty('--p', p.toFixed(3));
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(move);
    };
    const measure = () => {
      track.classList.toggle('is-side', media.matches);
      distance = media.matches ? Math.max(0, row.scrollWidth - row.clientWidth) : 0;
      track.style.height = distance ? `${window.innerHeight + distance}px` : '';
      if (!distance) row.style.transform = '';
      move();
    };
    // Keyboard users: bring the focused card into view.
    const onFocus = (e) => {
      const i = cards.indexOf(e.target.closest('.project-card'));
      if (!distance || i < 0 || !e.target.matches(':focus-visible')) return;
      const top = window.scrollY + track.getBoundingClientRect().top;
      window.scrollTo({ top: top + (distance * i) / (cards.length - 1), behavior: 'instant' });
    };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measure);
    document.fonts?.ready.then(measure);
    row.addEventListener('focusin', onFocus);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measure);
      row.removeEventListener('focusin', onFocus);
      cancelAnimationFrame(frame);
      track.classList.remove('is-side');
      track.style.height = '';
      row.style.transform = '';
    };
  }, [reducedMotion]);

  return ref;
}
