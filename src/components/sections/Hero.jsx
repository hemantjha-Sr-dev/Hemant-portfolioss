import { useEffect, useRef } from 'react';
import hero from '../../data/hero.json';
import { BrandIcon } from '../BrandIcon.jsx';
import { Icon } from '../Icon.jsx';
import { IntroVideo } from '../IntroVideo.jsx';
import { WhatsAppFab } from '../WhatsAppFab.jsx';
import { BOT_IMAGE, OPEN_CHAT_EVENT } from '../chat/openChat.js';
import '../../styles/hero.css';

// Bump when public/images/hero-cutout.webp is replaced, so caches refetch it.
const HERO_PHOTO_VERSION = 1;

const STACK = ['react', 'nextdotjs', 'typescript', 'nodedotjs', 'postgresql', 'aws'];

const STATS = [
  { value: '7', unit: 'yrs', label: 'In production' },
  { value: '6', unit: '', label: 'Industry sectors' },
  { value: '1', unit: '', label: 'Developer, start to finish' },
];

const [FIRST_NAME, ...LAST_NAME] = hero.name.split(' ');

export function Hero() {
  const ref = useRef(null);

  // --p runs from 0 to 1 as the hero scrolls away; hero.css moves the layers with it.
  useEffect(() => {
    const el = ref.current;
    let frame = 0;
    const update = () => {
      frame = 0;
      el.style.setProperty('--p', Math.min(1, Math.max(0, window.scrollY / el.offsetHeight)).toFixed(3));
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="home" ref={ref} aria-labelledby="hero-h" className="hx">
      <div className="hx-main">
        <div className="hx-copy">
          <p className="hx-hello">Hello, I’m</p>
          <p className="hx-name">
            {FIRST_NAME} <span>{LAST_NAME.join(' ')}</span>
          </p>
          <p className="hx-role">{hero.title}</p>
          <h1 id="hero-h" className="hx-title">
            Need a web app? I’ll build it, end to end.
          </h1>
          <p className="hx-summary">{hero.summary}</p>
          <div className="hx-actions">
            <a href="#contact" className="btn btn-primary">
              Start a project
              <Icon name="arrow-down-right" size={16} />
            </a>
            <a href="#projects" className="btn hx-secondary">
              See my work
              <Icon name="arrow-right" size={16} />
            </a>
          </div>
          <p className="hx-proof">{hero.proof}</p>
          <div className="hx-stack" aria-label="React, Next.js, TypeScript, Node.js, PostgreSQL and AWS" role="img">
            {STACK.map((slug) => (
              <span key={slug}>
                <BrandIcon slug={slug} size={18} />
              </span>
            ))}
          </div>
        </div>

        <div className="hx-visual">
          <span aria-hidden="true" className="hx-disc" />
          <span aria-hidden="true" className="hx-ring" />
          <img
            className="hx-photo"
            src={`/images/hero-cutout.webp?v=${HERO_PHOTO_VERSION}`}
            srcSet={`/images/hero-cutout-720.webp?v=${HERO_PHOTO_VERSION} 720w, /images/hero-cutout.webp?v=${HERO_PHOTO_VERSION} 882w`}
            sizes="(max-width: 900px) 94vw, 700px"
            alt={`${hero.name}, ${hero.title}`}
            width={882}
            height={890}
            fetchPriority="high"
          />
          <IntroVideo />
          {/* Phones only; the chat widget hides its floating buttons while these are on screen. */}
          <div className="hero-contact">
            <WhatsAppFab className="hero-contact-btn" size={22} />
            <button
              type="button"
              className="hero-contact-btn hero-contact-chat"
              aria-label="Open chat assistant"
              aria-haspopup="dialog"
              onClick={(e) => window.dispatchEvent(new CustomEvent(OPEN_CHAT_EVENT, { detail: e.currentTarget }))}
            >
              <img className="chat-bot" src={BOT_IMAGE} alt="" />
            </button>
          </div>
        </div>
      </div>

      <ul className="hx-stats">
        {STATS.map((stat) => (
          <li key={stat.label}>
            <strong>
              {stat.value}
              {stat.unit && <sup>{stat.unit}</sup>}
            </strong>
            <small>{stat.label}</small>
          </li>
        ))}
      </ul>
    </section>
  );
}
