import '../shared/base.css';
import '../shared/ghost.css';
import '../engine/play.css';
import './hallway.css';
import { initCaptions } from '../engine/captions.ts';
import { initControls } from '../engine/controls.ts';
import { initMotion } from '../engine/motion.ts';
import { readRequestedPath, truncatePath } from '../engine/text.ts';
import { mountHallway } from './hallway.ts';
import { recordVisit } from './memory.ts';
import { suggestRoute } from './suggest.ts';

const path = readRequestedPath(window.location.pathname);
const suggestion = suggestRoute(path);

initMotion();
initCaptions(document.getElementById('caption-bar') as HTMLElement);
initControls();

// The error panel is static HTML; we only fill in the untrusted path (as text).
const pathEl = document.getElementById('requested-path');
if (pathEl) {
  pathEl.textContent = truncatePath(path, 60);
  pathEl.title = path;
}
const fullPath = document.getElementById('requested-path-full');
if (fullPath) fullPath.textContent = path;

const suggestLink = document.getElementById('suggest-link') as HTMLAnchorElement | null;
const suggestText = document.getElementById('suggest-text');
if (suggestLink && suggestText) {
  suggestLink.href = suggestion.route.path;
  suggestLink.textContent = suggestion.route.label;
  suggestText.textContent = suggestion.confident ? 'Did you mean: ' : 'Try: ';
  suggestLink.parentElement?.removeAttribute('hidden');
}

// Keep --bar-h equal to the real house-bar height (it wraps on small screens),
// so the intro layer and sticky offsets always sit just below Home.
const bar = document.querySelector<HTMLElement>('.house-bar');
if (bar) {
  const setBar = () => document.documentElement.style.setProperty('--bar-h', `${bar.offsetHeight}px`);
  setBar();
  new ResizeObserver(setBar).observe(bar);
}

const memory = recordVisit(path);
const host = document.getElementById('hallway-host');
const introHost = document.getElementById('intro-host');
if (host && introHost) mountHallway({ host, introHost, path, memory, suggestion });
