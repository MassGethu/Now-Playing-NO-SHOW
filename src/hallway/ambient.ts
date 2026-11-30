import { isReducedMotion, onMotionChange } from '../engine/motion.ts';
import { createGhostSvg } from '../shared/ghost.ts';
import { svg } from '../shared/svg.ts';

/**
 * Hallway life: every 8–10 s one small ambient event plays (Web Animations).
 * Purely decorative (aria-hidden), never blocks input, and never runs while
 * motion is off, the tab is hidden, the lights are out or a play is on.
 */
type Event = (layer: HTMLElement, scene: HTMLElement) => Animation[];

const ease = 'cubic-bezier(0.45, 0, 0.55, 1)';

function sneakingGhost(layer: HTMLElement, scene: HTMLElement): Animation[] {
  const { svg: g } = createGhostSvg({ expression: 'panicked', size: 34 });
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

function ladderStagehand(layer: HTMLElement, scene: HTMLElement): Animation[] {
  // A skeleton on the fly gallery, walking left while facing right, carrying a ladder sideways.
  const art = svg('svg', { viewBox: '0 0 150 60', class: 'ambient__ladder', 'aria-hidden': 'true' }, [
    svg('g', { stroke: '#5c3424', 'stroke-width': 3, fill: 'none' }, [
      svg('path', { d: 'M4 18 H120 M4 30 H120' }),
      svg('path', { d: 'M14 18 V30 M34 18 V30 M54 18 V30 M74 18 V30 M94 18 V30 M114 18 V30' }),
    ]),
    svg('circle', { cx: 132, cy: 10, r: 7, fill: '#f1e6d6' }),
    svg('circle', { cx: 135, cy: 9, r: 1.8, fill: '#12090c' }),
    svg('path', { d: 'M132 17 V38 M132 24 L120 26 M132 38 L126 54 M132 38 L138 54', stroke: '#f1e6d6', 'stroke-width': 2.5, 'stroke-linecap': 'round', fill: 'none' }),
  ]);
  layer.append(art);
  const w = scene.clientWidth;
  const a = art.animate(
    [
      { transform: `translateX(${w + 20}px)` },
      { transform: `translateX(${w * 0.5}px) translateY(-2px)`, offset: 0.45 },
      { transform: `translateX(${w * 0.5 - 6}px) rotate(-3deg)`, offset: 0.5 },
      { transform: `translateX(${w * 0.5}px)`, offset: 0.55 },
      { transform: 'translateX(-170px)' },
    ],
    { duration: 6400, easing: 'linear' },
  );
  a.finished.then(() => art.remove(), () => art.remove());
  return [a];
}

function creakingDoor(_layer: HTMLElement, scene: HTMLElement): Animation[] {
  const leaves = Array.from(scene.querySelectorAll<HTMLElement>('.door:not(:hover):not(:focus-visible) .door__leaf'));
  const leaf = leaves[Math.floor(Math.random() * leaves.length)];
  if (!leaf) return [];
  const spill = leaf.closest('.door')?.querySelector<HTMLElement>('.door__spill');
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

const EVENTS: Event[] = [sneakingGhost, ladderStagehand, creakingDoor];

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
    timer = window.setTimeout(tick, 8000 + Math.random() * 2000);
  };
  const tick = () => {
    if (canRun()) {
      let i = Math.floor(Math.random() * EVENTS.length);
      if (i === last) i = (i + 1) % EVENTS.length;
      last = i;
      running = EVENTS[i]?.(layer, scene) ?? [];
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
