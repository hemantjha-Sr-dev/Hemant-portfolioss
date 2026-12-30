import site from '../data/site.json';
import '../styles/logo.css';

const FIRST = 'hemant';

/** The logo is the name itself: a heavy first name, a lighter surname and a blue ".dev". */
export function Logo() {
  return (
    <span className="wordmark">
      <b>{FIRST}</b>
      {site.logoInitials.slice(FIRST.length)}
      <i>{site.logoTag}</i>
    </span>
  );
}
