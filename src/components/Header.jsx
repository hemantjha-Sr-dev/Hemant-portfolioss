import { useLayoutEffect, useRef, useState } from 'react';
import nav from '../data/nav.json';
import { Icon } from './Icon.jsx';
import { Logo } from './Logo.jsx';
import { useReducedMotion } from '../hooks/useReducedMotion.js';
import { useModal } from '../hooks/useModal.js';
import { NAV_SUPPRESS_MS } from '../constants/config.js';
import '../styles/header.css';

/**
 * @param {{
 *   active: string, onNavigate: (id: string, suppressMs: number) => void,
 *   onOpenA11yPanel: () => void, panelOpen: boolean,
 * }} props
 */
export function Header({ active, onNavigate, onOpenA11yPanel, panelOpen }) {
  // On a standalone page (e.g. /projects/:id -- see ProjectPage.jsx), nav
  // links point to "/#about" etc, a real cross-page navigation back to the
  // homepage's scroll position, instead of "#about", which on any page
  // other than "/" would just rewrite the URL's hash without scrolling
  // anywhere (no element with that id exists on this page).
  const onStandalonePage = typeof window !== 'undefined' && window.location.pathname !== '/';
  const [menuOpen, setMenuOpen] = useState(false);
  const reducedMotion = useReducedMotion(typeof document !== 'undefined' && document.documentElement.dataset.motion === 'off');
  // /services has its own "services" section, so that link stays on the page.
  const onServicesPage = typeof window !== 'undefined' && /^\/services\/?$/.test(window.location.pathname);
  const hrefFor = (href) => (!onStandalonePage || (onServicesPage && href === '#services') ? href : `/${href}`);
  const mobileNavRef = useModal(menuOpen);

  // The dark pill behind the current link slides to it (--x and --w, header.css).
  const listRef = useRef(null);
  useLayoutEffect(() => {
    const list = listRef.current;
    const place = () => {
      const link = list.querySelector('[aria-current="true"]');
      list.style.setProperty('--x', `${link?.offsetLeft ?? 0}px`);
      list.style.setProperty('--w', `${link?.offsetWidth ?? 0}px`);
    };
    place();
    // Again when fonts load or the window changes the link widths.
    const observer = new ResizeObserver(place);
    observer.observe(list);
    return () => observer.disconnect();
  }, [active]);
  const handleNavClick = (e, href) => {
    if (onStandalonePage) {
      setMenuOpen(false);
      return; // Let the browser follow the real "/#id" href -- a normal cross-page navigation.
    }
    const id = href.slice(1);
    if (menuOpen) {
      e.preventDefault();
      history.pushState(null, '', '#' + id);
      setMenuOpen(false);
      onNavigate(id, NAV_SUPPRESS_MS);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
        });
      });
    } else {
      onNavigate(id, NAV_SUPPRESS_MS);
    }
  };

  return (
    <header className="site-header" style={{ position: 'sticky', top: 0, zIndex: 60, padding: '0 20px' }}>
      <div
        className="header-bar"
        style={{ maxWidth: 1140, margin: '0 auto', display: 'flex', alignItems: 'center', gap: 16, padding: '14px 0' }}
      >
        <a
          href={onStandalonePage ? '/#home' : '#home'}
          onClick={(e) => handleNavClick(e, '#home')}
          className="header-logo"
          style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', color: 'var(--text)', marginRight: 'auto', lineHeight: 1.3 }}
        >
          <Logo />
        </a>

        <nav className="desk-only" aria-label="Primary" style={{ marginRight: 'auto' }}>
          <ul ref={listRef} className="nav-list">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={hrefFor(item.href)}
                  onClick={(e) => handleNavClick(e, item.href)}
                  aria-current={active === item.href.slice(1) ? 'true' : undefined}
                  className="nav-link"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <a className="header-status desk-flex" href={hrefFor('#contact')} onClick={(e) => handleNavClick(e, '#contact')}>
            <span aria-hidden="true" className="header-status-dot" />
            Available for work
            <Icon name="arrow-down-right" size={14} />
          </a>
          <div className="header-tools">
          <button
            type="button"
            aria-expanded={panelOpen}
            aria-controls="a11y-panel"
            aria-label="Accessibility settings"
            title="Accessibility settings"
            onClick={onOpenA11yPanel}
            className="icon-btn"
          >
            <Icon name="accessibility" size={20} />
          </button>
          </div>
          <button
            className={`mob-only icon-btn hamburger-btn${menuOpen ? ' is-open' : ''}`}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span aria-hidden="true" className="hamburger-lines">
              <span className="hamburger-line" />
              <span className="hamburger-line" />
              <span className="hamburger-line" />
            </span>
          </button>
        </div>
      </div>

      <nav
        ref={mobileNavRef}
        className="mob-only"
        id="mobile-nav"
        aria-label="Primary mobile"
        hidden={!menuOpen}
        style={{ maxWidth: 1180, margin: '8px auto 0', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, boxShadow: 'var(--shadow-md)' }}
      >
        <ul style={{ padding: 8, display: 'grid' }}>
          {nav.map((item, i) => (
            <li key={item.href} style={{ borderTop: i === 0 ? 'none' : '1px solid var(--border)' }}>
              <a
                href={hrefFor(item.href)}
                onClick={(e) => handleNavClick(e, item.href)}
                aria-current={active === item.href.slice(1) ? 'true' : undefined}
                className="mobile-nav-link"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        {/* Phones: text size lives here, to keep the header bar light. */}
        <div className="menu-tools">
          <button
            type="button"
            aria-expanded={panelOpen}
            aria-controls="a11y-panel"
            className="menu-tool"
            onClick={() => {
              setMenuOpen(false);
              onOpenA11yPanel();
            }}
          >
            <Icon name="accessibility" size={20} />
            Accessibility
          </button>
        </div>
      </nav>
    </header>
  );
}
