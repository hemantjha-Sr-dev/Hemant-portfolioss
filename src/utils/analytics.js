// Google Analytics 4 with the standard gtag.js snippet. Click events are read from
// links, so components need no tracking code; the contact form calls trackEvent. Only fixed labels are sent,
// never link addresses, names typed by visitors, emails or phone numbers.
import { GA_ID } from '../../shared/constants.js';
import site from '../data/site.json';
import projects from '../data/projects.json';

const LIVE_HOST = 'www.hemantjhadev.in';
let enabled = false;

// gtag.js expects the arguments object itself, not an array.
function gtag() {
  window.dataLayer.push(arguments);
}

/** Does nothing unless GA was started (live site only). Pass fixed labels only. */
export function trackEvent(name, params) {
  if (enabled) gtag('event', name, params);
}

const CONTACT = [
  ['mailto:', 'email'],
  ['tel:', 'phone'],
  [site.whatsappUrl, 'whatsapp'],
];

const SOCIAL = [
  [site.linkedinUrl, 'linkedin'],
  [site.githubUrl, 'github'],
  [site.instagramUrl, 'instagram'],
];

/** A case-study link, or a live demo link (matched by the demo's host). */
function projectName(link) {
  // Read the written href: while a case study is open, "#contact" also resolves to /projects/:id.
  const id = link.getAttribute('href').match(/^\/projects\/([^/?#]+)/)?.[1];
  const project = projects.items.find((p) => p.id === id || (p.demoUrl && new URL(p.demoUrl).host === link.host));
  return project?.name;
}

function eventFor(link) {
  const href = link.getAttribute('href') ?? '';
  const method = CONTACT.find(([start]) => href.startsWith(start))?.[1];
  if (method) return ['contact_click', { method }];
  const platform = SOCIAL.find(([start]) => href.startsWith(start))?.[1];
  if (platform) return ['social_click', { platform }];
  const name = projectName(link);
  if (name) return ['project_click', { project_name: name }];
  return null;
}

export function initAnalytics() {
  if (window.location.hostname !== LIVE_HOST) return;

  window.dataLayer = window.dataLayer || [];
  enabled = true;
  gtag('js', new Date());
  gtag('config', GA_ID);

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);

  // Capture phase: runs even when a component cancels the click to open an overlay.
  document.addEventListener(
    'click',
    (e) => {
      const link = e.target.closest?.('a[href]');
      const event = link && eventFor(link);
      if (event) trackEvent(...event);
    },
    true
  );
}
