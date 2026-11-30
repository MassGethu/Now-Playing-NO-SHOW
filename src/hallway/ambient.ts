import { play as playSound } from '../engine/audio.ts';
import { isReducedMotion, onMotionChange } from '../engine/motion.ts';
import { createGhostSvg } from '../shared/ghost.ts';

/**
 * Hallway life: every 12–18 s one small, uncanny event plays (Web Animations).
 * Purely decorative (aria-hidden), never blocks input, and never runs while
 * motion is off, the tab is hidden, the lights are out or a play is on.
 */
type Event = (layer: HTMLElement, scene: HTMLElement) => Animation[];

const ease = 'cubic-bezier(0.45, 0, 0.55, 1)';

function sneakingGhost(layer: HTMLElement, scene: HTMLElement): Animation[] {
  const { svg: g } = createGhostSvg({ expression: 'neutral', size: 34, rest: true });
  g.classList.add('ambient__sneak');
  layer.append(g);
  const w = scene.clientWidth;
  const leftToRight = Math.random() < 0.5;
  const from = leftToRight ? -40 : w + 10;
  const to = leftToRight ? w + 10 : -40;
  const flip = leftToRight ? 1 : -1;
  const a = g.animate(
    [
      { transform: `translate(${from}px, 0) scaleX(${flip})`, opacity: 0 },
      { transform: `translate(${from + (to - from) * 0.3}px, -6px) scaleX(${flip})`, opacity: 0.85, offset: 0.25 },
      { transform: `translate(${from + (to - from) * 0.55}px, 2px) scaleX(${flip})`, opacity: 0.85, offset: 0.5 },
      { transform: `translate(${from + (to - from) * 0.55}px, 2px) scaleX(${-flip})`, opacity: 0.85, offset: 0.56 },
      { transform: `translate(${from + (to - from) * 0.55}px, 2px) scaleX(${flip})`, opacity: 0.85, offset: 0.62 },
      { transform: `translate(${to}px, -4px) scaleX(${flip})`, opacity: 0 },
    ],
    { duration: 5200, easing: ease },
  );
  a.finished.then(() => g.remove(), () => g.remove());
  return [a];
}

function seatFolds(_layer: HTMLElement, scene: HTMLElement): Animation[] {
  const bottom = scene.querySelector<SVGElement>('[data-seat="bottom"]');
  if (!bottom) return [];
  playSound('creak');
  return [
    bottom.animate(
      [
        { transform: 'rotate(0deg)' },
        { transform: 'rotate(0deg)', offset: 0.1 },
        { transform: 'rotate(68deg)', offset: 0.3 },
        { transform: 'rotate(62deg)', offset: 0.36 },
        { transform: 'rotate(68deg)', offset: 0.75 },
        { transform: 'rotate(0deg)' },
      ],
      { duration: 5200, easing: ease },
    ),
  ];
}

function curtainBulges(): Animation[] {
  const bulges = Array.from(document.querySelectorAll<HTMLElement>('.theatre__bulge'));
  const b = bulges[Math.floor(Math.random() * bulges.length)];
  if (!b) return [];
  return [
    b.animate(
      [
        { transform: 'scale(0.2)', opacity: 0 },
        { transform: 'scale(1)', opacity: 1, offset: 0.35 },
        { transform: 'scale(1.08) translateY(6px)', opacity: 1, offset: 0.55 },
        { transform: 'scale(0.2)', opacity: 0 },
      ],
      { duration: 3200, easing: ease },
    ),
  ];
}

function creakingDoor(_layer: HTMLElement, scene: HTMLElement): Animation[] {
  const leaves = Array.from(scene.querySelectorAll<HTMLElement>('.door:not(:hover):not(:focus-visible) .door__leaf'));
  const leaf = leaves[Math.floor(Math.random() * leaves.length)];
  if (!leaf) return [];
  const spill = leaf.closest('.door')?.querySelector<HTMLElement>('.door__spill');
  playSound('creak');
  const anims = [
    leaf.animate(
      [
        { transform: 'perspective(500px) rotateY(0deg)' },
        { transform: 'perspective(500px) rotateY(-16deg)', offset: 0.55 },
        { transform: 'perspective(500px) rotateY(-16deg)', offset: 0.8 },
        { transform: 'perspective(500px) rotateY(1.5deg)', offset: 0.88 },
        { transform: 'perspective(500px) rotateY(-0.8deg)', offset: 0.94 },
        { transform: 'perspective(500px) rotateY(0deg)' },
      ],
      { duration: 2400, easing: ease },
    ),
  ];
  if (spill) anims.push(spill.animate([{ opacity: 0.5 }, { opacity: 1, offset: 0.6 }, { opacity: 0.5 }], { duration: 2400 }));
  return anims;
}

const EVENTS: Event[] = [sneakingGhost, creakingDoor, seatFolds, curtainBulges];

export function startAmbient(scene: HTMLElement): () => void {
  const layer = document.createElement('div');
  layer.className = 'ambient';
  layer.setAttribute('aria-hidden', 'true');
  scene.prepend(layer);
  let timer = 0;
  let last = -1;
  let running: Animation[] = [];

  const canRun = () =>
    !isReducedMotion() && document.visibilityState === 'visible' && scene.isConnected && document.documentElement.dataset.lights !== 'out';

  const schedule = () => {
    window.clearTimeout(timer);
    timer = window.setTimeout(tick, 12000 + Math.random() * 6000);
  };
  const tick = () => {
    if (canRun()) {
      let i = Math.floor(Math.random() * EVENTS.length);
      if (i === last) i = (i + 1) % EVENTS.length;
      last = i;
      running = EVENTS[i]?.(layer, scene) ?? [];
      // Now and then, from somewhere else in the building: faint applause. (Only if sound is on.)
      if (Math.random() < 0.2) playSound('distant-applause');
    }
    schedule();
  };
  const stopRunning = () => {
    for (const a of running) a.cancel();
    running = [];
    layer.replaceChildren();
  };
  const off = onMotionChange((reduced) => {
    if (reduced) stopRunning();
  });
  // First event comes sooner so a visitor who lingers sees one.
  timer = window.setTimeout(tick, 4000);

  return () => {
    window.clearTimeout(timer);
    stopRunning();
    off();
  };
}
