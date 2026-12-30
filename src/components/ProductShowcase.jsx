import { useEffect, useRef, useState } from 'react';
import { SERVICES } from '../../shared/services.js';
import { Icon } from './Icon.jsx';
import '../styles/showcase.css';

const PRODUCTS = SERVICES.filter((s) => s.visible !== false);

// Each frame takes its screenshot's own shape, so nothing is cut off.
const RATIOS = { expense: '1400 / 760', food: '1400 / 850' };

function Shot({ s, hidden }) {
  return (
    <span className={`pv-shot${s.inactive ? ' is-inactive' : ''}`} style={{ aspectRatio: RATIOS[s.id] }}>
      <img
        src={s.cardImage ?? s.image}
        alt={hidden ? '' : (s.cardImageAlt ?? '')}
        width="720"
        height="480"
        loading="lazy"
        decoding="async"
        onError={(e) => {
          // The project screenshot is missing: use the standard card image.
          if (s.cardImage && !e.currentTarget.src.endsWith(s.image)) e.currentTarget.src = s.image;
        }}
      />
      {s.demo && <span className="service-stamp">Active</span>}
      {s.inactive && <span className="service-stamp is-off">Inactive</span>}
    </span>
  );
}

/** The products, one screenful each. On wide screens the screenshot stays put
 * and changes with the product being read. */
export function ProductShowcase() {
  const list = useRef(null);
  const [current, setCurrent] = useState(0);

  // The product crossing the middle of the screen is the current one.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        if (hit) setCurrent(Number(hit.target.dataset.index));
      },
      { rootMargin: '-50% 0px -50% 0px' }
    );
    [...list.current.children].forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="pv">
      <ul ref={list} className="pv-list">
        {PRODUCTS.map((s, i) => (
          <li key={s.id} data-index={i} className={`pv-item${i === current ? ' is-current' : ''}${s.inactive ? ' is-inactive' : ''}`}>
            <Shot s={s} />
            <p className="pv-category">
              <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              {s.category}
            </p>
            <h3>{s.title}</h3>
            <p className="pv-desc">{s.description}</p>
            {s.tech && (
              <ul className="pv-tech" aria-label="Built with">
                {s.tech.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            )}
            {s.demo && (
              <a href={s.demo.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary pv-link">
                {s.demo.label}
                <span className="sr-only"> of {s.title} (opens in a new tab)</span>
                <Icon name="arrow-up-right" size={16} />
              </a>
            )}
          </li>
        ))}
      </ul>

      {/* Desktop picture of the current product; the list above carries the text and links. */}
      <div className="pv-stage" aria-hidden="true">
        <div className="pv-frame">
          {PRODUCTS.map((s, i) => (
            <div key={s.id} className={`pv-slide${i === current ? ' is-current' : ''}`}>
              <Shot s={s} hidden />
            </div>
          ))}
          <p className="pv-count">
            {current + 1} / {PRODUCTS.length}
          </p>
        </div>
      </div>
    </div>
  );
}
