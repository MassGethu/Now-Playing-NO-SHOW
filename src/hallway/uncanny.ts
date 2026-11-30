import { isReducedMotion } from '../engine/motion.ts';
import { el } from '../engine/text.ts';
import { svg } from '../shared/svg.ts';

/**
 * Small uncanny details for the hallway. All decorative (aria-hidden), all
 * subtle, none block input, and anything that moves respects the motion switch.
 */

/** A portrait on the wall whose eyes follow the pointer and keyboard focus. */
export function portrait(): { el: HTMLElement; stop: () => void } {
  const pupils = [svg('circle', { cx: 40, cy: 46, r: 2.6, class: 'portrait__pupil' }), svg('circle', { cx: 60, cy: 46, r: 2.6, class: 'portrait__pupil' })];
  const art = svg('svg', { viewBox: '0 0 100 124', class: 'portrait__svg', 'aria-hidden': 'true' }, [
    svg('rect', { x: 2, y: 2, width: 96, height: 120, rx: 6, class: 'portrait__frame' }),
    svg('rect', { x: 12, y: 12, width: 76, height: 100, rx: 38, class: 'portrait__canvas' }),
    svg('path', { d: 'M50 22 C30 22 24 38 24 54 L24 100 L76 100 L76 54 C76 38 70 22 50 22 Z', class: 'portrait__sitter' }),
    svg('ellipse', { cx: 40, cy: 46, rx: 6, ry: 5, class: 'portrait__eye' }),
    svg('ellipse', { cx: 60, cy: 46, rx: 6, ry: 5, class: 'portrait__eye' }),
    ...pupils,
    svg('path', { d: 'M24 76 Q50 70 76 76 L76 100 L24 100 Z', class: 'portrait__collar' }),
  ]);
  const root = el('div', { className: 'portrait', attrs: { 'aria-hidden': 'true' } });
  root.append(art);

  let raf = 0;
  let target: { x: number; y: number } | null = null;
  const apply = () => {
    raf = 0;
    if (!target || isReducedMotion() || !root.isConnected) return;
    const r = art.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height * 0.37;
    const dx = target.x - cx;
    const dy = target.y - cy;
    const d = Math.hypot(dx, dy) || 1;
    const k = Math.min(1, d / 300) * 2.6;
    for (const p of pupils) p.setAttribute('transform', `translate(${((dx / d) * k).toFixed(2)} ${((dy / d) * k).toFixed(2)})`);
  };
  const look = (x: number, y: number) => {
    target = { x, y };
    if (!raf) raf = requestAnimationFrame(apply);
  };
  const onMove = (e: PointerEvent) => look(e.clientX, e.clientY);
  const onFocus = (e: FocusEvent) => {
    const t = e.target;
    if (!(t instanceof Element)) return;
    const r = t.getBoundingClientRect();
    look(r.left + r.width / 2, r.top + r.height / 2);
  };
  window.addEventListener('pointermove', onMove, { passive: true });
  document.addEventListener('focusin', onFocus);
  return {
    el: root,
    stop() {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('focusin', onFocus);
      cancelAnimationFrame(raf);
    },
  };
}

/** A lone theatre seat by the exit. Its seat folds down by itself (ambient event); during idle, something in it turns to look. */
export function loneSeat(): HTMLElement {
  const art = svg('svg', { viewBox: '0 0 80 90', class: 'lone-seat__svg', 'aria-hidden': 'true' }, [
    svg('path', { d: 'M14 10 Q40 2 66 10 L66 56 L14 56 Z', class: 'lone-seat__back' }),
    svg('g', { class: 'lone-seat__eyes' }, [svg('ellipse', { cx: 32, cy: 30, rx: 3, ry: 2.2 }), svg('ellipse', { cx: 48, cy: 30, rx: 3, ry: 2.2 })]),
    svg('rect', { x: 12, y: 54, width: 56, height: 8, rx: 3, class: 'lone-seat__bottom', 'data-seat': 'bottom' }),
    svg('path', { d: 'M18 62 V88 M62 62 V88', class: 'lone-seat__legs' }),
  ]);
  return el('div', { className: 'lone-seat', attrs: { 'aria-hidden': 'true' } }, [art]);
}

/**
 * After ~20 s without input the house lights dim and something in the seat turns
 * to look. Any input restores everything at once. The playbill is never dimmed.
 */
export function startIdleWatch(ms = 20000): () => void {
  const root = document.documentElement;
  let timer = 0;
  const wake = () => {
    if (root.dataset.idle) delete root.dataset.idle;
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      if (document.visibilityState === 'visible') root.dataset.idle = 'true';
    }, ms);
  };
  const events = ['pointermove', 'pointerdown', 'keydown', 'wheel', 'touchstart', 'focusin', 'scroll'] as const;
  for (const e of events) window.addEventListener(e, wake, { passive: true });
  wake();
  return () => {
    window.clearTimeout(timer);
    for (const e of events) window.removeEventListener(e, wake);
    delete root.dataset.idle;
  };
}

/**
 * The decorative playbill line quietly changes its mind, once:
 * "doesn't exist" → "never existed". The real <h1> never changes.
 */
export function shiftTagline(after = 14000): void {
  const word = document.getElementById('tagline-word');
  if (!word) return;
  window.setTimeout(() => {
    if (isReducedMotion()) {
      word.textContent = 'never existed';
      return;
    }
    const a = word.animate([{ opacity: 1 }, { opacity: 0.15 }, { opacity: 0.8 }, { opacity: 0 }], { duration: 700, easing: 'steps(4, end)' });
    void a.finished.then(() => {
      word.textContent = 'never existed';
      word.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 900, easing: 'ease-out' });
    }, () => undefined);
  }, after);
}
