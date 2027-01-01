import { useId, useState } from 'react';
import { Icon } from './Icon.jsx';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver.js';

const Bullets = ({ items }) => (
  <ul className="cs-bullets">
    {items.map((b) => (
      <li key={b}>
        <Icon name="check" size={14} />
        {b}
      </li>
    ))}
  </ul>
);

/** One collapsible part of the write-up. "My frontend contribution" starts open. */
function Section({ section }) {
  const [open, setOpen] = useState(section.h === 'My frontend contribution');
  const id = useId();
  return (
    <div className={`faq-item${open ? ' is-open' : ''}`}>
      <h3>
        <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
          {section.h}
          <span aria-hidden="true">
            <Icon name="chevron-down" size={16} />
          </span>
        </button>
      </h3>
      <div id={id} className="faq-answer">
        <div>
          <p>{section.p}</p>
          {section.bullets.length > 0 && <Bullets items={section.bullets} />}
        </div>
      </div>
    </div>
  );
}

/** One of the three parts of a case study. It animates in when scrolled to. */
function Block({ step, title, motion, children }) {
  const [ref, visible] = useIntersectionObserver();
  return (
    <section ref={ref} className={`cs-block cs-${motion}${visible ? ' is-in' : ''}`}>
      <h2 className="cs-step">
        <span aria-hidden="true">{step}</span>
        {title}
      </h2>
      <div className="cs-stack">{children}</div>
    </section>
  );
}

/** The case-study content shared by the overlay (CaseStudyModal) and the
 * standalone /projects/:id page (ProjectPage), in three parts: overview, how it
 * was built, then the outcome with the call to action.
 * @param {{ project: import('../data/types.js').Project, actions: import('react').ReactNode }} props */
export function CaseStudyBody({ project, actions }) {
  const outcome = project.sections.find((s) => s.h === 'Outcome');
  const details = project.sections.filter((s) => s !== outcome);
  return (
    <div className="cs-body">
      <Block step="01" title="Overview" motion="rise">
        <p className="cs-lead">{project.description}</p>

        {project.demoUrl && (
          <div className="cs-actions">
            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ minHeight: 44, paddingInline: 18, fontSize: '0.87rem' }}>
              View live demo
              <span className="sr-only"> of {project.name} (opens in a new tab)</span>
              <Icon name="arrow-up-right" size={16} />
            </a>
          </div>
        )}

        <dl className="cs-metrics">
          {project.metrics.map((m) => (
            <div key={m.label}>
              <dt>{m.label}</dt>
              <dd>{m.value}</dd>
            </div>
          ))}
        </dl>

        <div className="cs-role">
          <p>
            <strong>Role — </strong>
            {project.role}
          </p>
          <ul aria-label="Technologies">
            {project.tech.map((t) => (
              <li key={t} className="tag">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </Block>

      <Block step="02" title="How it was built" motion="slide">
        <div className="faq-list cs-details">
          {details.map((sec) => (
            <Section key={sec.h} section={sec} />
          ))}
        </div>
      </Block>

      <Block step="03" title={outcome ? 'Outcome' : 'Next step'} motion="zoom">
        {outcome && <p className="cs-outcome">{outcome.p}</p>}
        <div className="cs-cta">
          <p>Have a similar project?</p>
          <div className="cs-actions">{actions}</div>
        </div>
      </Block>
    </div>
  );
}
