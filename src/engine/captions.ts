import { isReducedMotion } from './motion.ts';
import { el } from './text.ts';

/**
 * Stage-direction captions. One polite live region for the whole page, created
 * at startup (empty) so assistive tech registers it before anything is said.
 * A visible caption bar mirrors the latest stage direction for sighted users.
 */
let live: HTMLElement | null = null;
let visible: HTMLElement | null = null;

export function initCaptions(visibleBar: HTMLElement): void {
  visible = visibleBar;
  live = el('div', { className: 'visually-hidden', attrs: { 'aria-live': 'polite', 'aria-atomic': 'true', id: 'stage-live' } });
  document.body.append(live);
}

/** Format text as a stage direction: [The curtain falls.] */
export function stageDirection(text: string): string {
  const t = text.trim();
  return t.startsWith('[') ? t : `[${t}]`;
}

/**
 * Show a stage direction and announce it (plus any spoken lines) politely.
 * All text goes through textContent.
 */
export function caption(direction: string, spoken: string[] = []): void {
  const dir = stageDirection(direction);
  if (visible) {
    visible.textContent = dir;
    // Decorative: the new direction is "written" across the bar. Clip only, so contrast is untouched.
    if (!isReducedMotion() && typeof visible.animate === 'function') {
      visible.animate([{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 560, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' });
    }
  }
  if (live) {
    const message = [dir, ...spoken].join(' ');
    // Clear then set on the next frame so repeated identical captions are re-announced.
    live.textContent = '';
    window.setTimeout(() => {
      if (live) live.textContent = message;
    }, 60);
  }
}
