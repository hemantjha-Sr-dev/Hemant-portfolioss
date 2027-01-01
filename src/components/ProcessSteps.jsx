import { useState } from 'react';
import { PROCESS_STEPS } from '../../shared/services.js';
import { Icon } from './Icon.jsx';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver.js';
import '../styles/process.css';

const ICONS = ['phone', 'palette', 'code-xml', 'send', 'wrench'];

/** "How a project runs" as five panels: the current one opens wide. It moves on
 * by itself when the progress bar fills (paused on hover and keyboard focus),
 * until the visitor picks a step.
 * @param {{ reducedMotion?: boolean }} props */
export function ProcessSteps({ reducedMotion }) {
  const [ref, visible] = useIntersectionObserver({ reduced: reducedMotion, threshold: 0.3 });
  const [active, setActive] = useState(0);
  const [picked, setPicked] = useState(false);
  const auto = visible && !picked && !reducedMotion;

  return (
    <ol ref={ref} className={`pj${visible ? ' is-in' : ''}${auto ? ' is-auto' : ''}`}>
      {PROCESS_STEPS.map((step, i) => (
        <li key={step.title} className={`pj-panel${i === active ? ' is-active' : ''}`} style={{ '--i': i }}>
          <button
            type="button"
            className="pj-head"
            aria-expanded={i === active}
            aria-controls={`pj-${i}`}
            onClick={() => {
              setActive(i);
              setPicked(true);
            }}
          >
            <span className="pj-number" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <span className="pj-icon" aria-hidden="true">
              <Icon name={ICONS[i]} size={20} />
            </span>
            <span className="pj-title">{step.title}</span>
          </button>
          <div id={`pj-${i}`} className="pj-body">
            <div>
              <p>{step.text}</p>
              <p className="pj-get">
                <small>You get</small>
                {step.get}
              </p>
            </div>
          </div>
          {i === active && <span aria-hidden="true" className="pj-bar" onAnimationEnd={() => setActive((i + 1) % PROCESS_STEPS.length)} />}
        </li>
      ))}
    </ol>
  );
}
