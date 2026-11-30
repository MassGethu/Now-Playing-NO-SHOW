import './intro.css';
import { play as playSound } from '../engine/audio.ts';
import { caption } from '../engine/captions.ts';
import { isReducedMotion, onMotionChange } from '../engine/motion.ts';
import { el, truncatePath } from '../engine/text.ts';
import { createGhost, type GhostHandle } from '../shared/ghost.ts';
import { svg } from '../shared/svg.ts';

/**
 * The 404 intro: a giant 404 whose fours are ghosts rises out of the fog, the
 * usher shoves you through a trapdoor, you slide down a winding velvet pipe
 * (down, left, right, down) and shoot out into a theatre seat. ~10 s.
 *
 * Decorative layers are aria-hidden; every beat is also a caption (the
 * screen-reader / reduced-motion equivalent). A Skip button and Escape end it
 * at any time. The house bar (Home) stays above it: the intro sits at z-index 30,
 * below the sticky bar (50) and the caption bar (40).
 */
export interface IntroOptions {
  /** Container to render into (the intro itself is position: fixed below the house bar). */
  host: HTMLElement;
  /** The lost path (untrusted text: textContent only). */
  path: string;
  /** e.g. "A Courtroom Drama": the show they are being pushed into. */
  genreLabel: string;
  /**
   * 'push': they followed a link here, so they are headed for their show.
   * 'pick': they typed a lost address, so they land in the hallway to choose a door.
   */
  mode?: 'push' | 'pick';
  /** Called exactly once when the sequence ends or is skipped. */
  onDone: () => void;
}

let uid = 0;

/** A sheet-ghost shaped like the numeral 4, drawn in a 300×420 box. Wavy hems, hollow eyes. */
const FOUR_D = [
  'M180 20 L250 20 L250 250 Q262 244 276 250 Q292 256 292 272 L292 300 Q292 320 272 320 L250 320',
  'L250 386 Q237 406 223 388 Q210 406 197 388 Q184 406 170 388 L170 320',
  'Q150 336 130 320 Q110 336 90 320 Q70 336 50 320 Q22 320 22 298 Q22 286 30 274 L180 20 Z',
  'M170 252 L170 116 L94 252 Z',
].join(' ');

function ghostFour(): SVGGElement {
  return svg('g', { class: 'intro-four__body' }, [
    svg('path', { d: FOUR_D, 'fill-rule': 'evenodd', class: 'intro-four__sheet' }),
    svg('path', { d: 'M180 64 Q191 54 202 64 Q202 98 191 102 Q180 98 180 64 Z', class: 'intro-four__eye' }),
    svg('path', { d: 'M219 64 Q230 54 241 64 Q241 98 230 102 Q219 98 219 64 Z', class: 'intro-four__eye' }),
    svg('ellipse', { cx: 211, cy: 146, rx: 7, ry: 11, class: 'intro-four__eye intro-four__mouth' }),
  ]);
}

function gradientStop(offset: string, color: string, opacity: number): SVGStopElement {
  const s = svg('stop', { offset });
  s.style.setProperty('stop-color', color);
  s.style.setProperty('stop-opacity', String(opacity));
  return s;
}

/** The 0: the ghost light's halo, a slow portal ring with the bulb hanging inside. */
function haloZero(gradId: string): SVGGElement {
  return svg('g', { class: 'intro-zero' }, [
    svg('circle', { cx: 500, cy: 215, r: 168, fill: `url(#${gradId})` }),
    svg('circle', { cx: 500, cy: 215, r: 138, class: 'intro-zero__ring' }),
    svg('circle', { cx: 500, cy: 215, r: 108, class: 'intro-zero__portal' }),
    svg('path', { d: 'M500 120 L500 186', class: 'intro-zero__wire' }),
    svg('path', { d: 'M486 190 Q500 170 514 190 L514 222 L486 222 Z', class: 'intro-zero__cage' }),
    svg('circle', { cx: 500, cy: 206, r: 11, class: 'intro-zero__bulb' }),
  ]);
}

/** "You": a tiny phosphor ghost clutching a ticket stub that says YOU. Origin = centre. */
function makeYou(height: number): { g: SVGGElement; ghost: GhostHandle } {
  const k = height / 120;
  const ghost = createGhost({ tone: 'phosphor', expression: 'neutral' });
  const body = svg('g', { transform: `translate(${-50 * k} ${-height / 2}) scale(${k})` }, [ghost.el]);
  const tw = height * 0.78;
  const th = height * 0.34;
  const ticket = svg('g', { transform: `translate(0 ${height * 0.18}) rotate(-8)`, class: 'intro-ticket' }, [
    svg('rect', { x: -tw / 2, y: -th / 2, width: tw, height: th, rx: th * 0.14, class: 'intro-ticket__stub' }),
    svg('circle', { cx: -tw / 2, cy: 0, r: th * 0.2, class: 'intro-ticket__notch' }),
    svg('circle', { cx: tw / 2, cy: 0, r: th * 0.2, class: 'intro-ticket__notch' }),
    svg('line', { x1: tw * 0.22, y1: -th * 0.4, x2: tw * 0.22, y2: th * 0.4, class: 'intro-ticket__perf' }),
  ]);
  const label = svg('text', { x: -tw * 0.08, y: th * 0.2, 'text-anchor': 'middle', 'font-size': th * 0.58, class: 'intro-ticket__text' });
  label.textContent = 'YOU';
  ticket.append(label);
  return { g: svg('g', { class: 'intro-you' }, [body, ticket]), ghost };
}

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
const r1 = (v: number) => Math.round(v * 10) / 10;

export function playIntro(opts: IntroOptions): { skip(): void } {
  const { host, path, genreLabel, onDone } = opts;
  const pick = opts.mode === 'pick';
  let done = false;

  if (isReducedMotion()) {
    caption(
      pick
        ? 'The usher pushes you through a trapdoor; you slide down a velvet pipe and land in the hallway, facing four doors.'
        : `The usher pushes you through a trapdoor; you slide down a velvet pipe and land outside the door to ${genreLabel}.`,
    );
    const t = window.setTimeout(() => {
      if (done) return;
      done = true;
      onDone();
    }, 0);
    return {
      skip() {
        if (done) return;
        window.clearTimeout(t);
        done = true;
        onDone();
      },
    };
  }

  const timers: number[] = [];
  const anims: Animation[] = [];
  let raf = 0;
  let landed = false;
  const at = (ms: number, fn: () => void) => timers.push(window.setTimeout(fn, ms));
  const animate = (node: Element, kf: Keyframe[], o: KeyframeAnimationOptions) => {
    const a = node.animate(kf, { fill: 'both', ...o });
    anims.push(a);
    return a;
  };

  // ---------- Root + layers ----------
  const root = el('div', { className: 'intro' });
  const hallLayer = el('div', { className: 'intro__layer intro__hall', attrs: { 'aria-hidden': 'true' } });
  const pipeLayer = el('div', { className: 'intro__layer intro__pipe', attrs: { 'aria-hidden': 'true' } });
  const skipBtn = el('button', { className: 'intro__skip', text: 'Skip intro', attrs: { type: 'button' } });
  root.append(hallLayer, pipeLayer, skipBtn);
  host.append(root);

  const W = Math.max(320, root.clientWidth);
  const H = Math.max(420, root.clientHeight);
  const portrait = H > W;

  // ---------- Hallway layout (viewBox = CSS pixels, so HTML overlays line up) ----------
  const bigW = Math.min(W * 0.92, H * (portrait ? 1.2 : 0.86), 1150);
  const s404 = bigW / 1000;
  const bigH = 420 * s404;
  const x404 = (W - bigW) / 2;
  const y404 = H * (portrait ? 0.07 : 0.05);
  const floorY = H * (portrait ? 0.8 : 0.83);
  const uh = clamp(H * 0.17, 72, 150);
  const us = uh / 120;
  const youH = uh * 0.6;
  const youX = W * (portrait ? 0.7 : 0.58);
  const ux = youX - Math.max(uh * 1.05, W * (portrait ? 0.3 : 0.12));
  const td = uh * 0.95;

  const gradId = `intro-halo-${++uid}`;
  const clipId = `intro-floorclip-${uid}`;
  const hall = svg('svg', { viewBox: `0 0 ${r1(W)} ${r1(H)}`, class: 'intro__svg', preserveAspectRatio: 'xMidYMid meet' });
  const defs = svg('defs', {}, [
    svg('radialGradient', { id: gradId }, [
      gradientStop('0', 'var(--bulb-warm)', 0.5),
      gradientStop('0.55', 'var(--bulb-warm)', 0.12),
      gradientStop('1', 'var(--bulb-warm)', 0),
    ]),
    svg('clipPath', { id: clipId, clipPathUnits: 'userSpaceOnUse' }, [svg('rect', { x: -50, y: -50, width: W + 100, height: floorY + 54 })]),
  ]);

  const fourA = svg('g', { class: 'intro-four intro-four--a' }, [ghostFour()]);
  const fourB = svg('g', { transform: 'translate(700 0)' }, [svg('g', { class: 'intro-four intro-four--b' }, [ghostFour()])]);
  const sign404 = svg('g', { class: 'intro-404' }, [fourA, haloZero(gradId), fourB]);
  const placed404 = svg('g', { transform: `translate(${r1(x404)} ${r1(y404)}) scale(${s404.toFixed(4)})` }, [sign404]);

  const floor = svg('g', { class: 'intro-floor' }, [
    svg('rect', { x: 0, y: floorY, width: W, height: H - floorY, class: 'intro-floor__boards' }),
    svg('line', { x1: 0, y1: floorY, x2: W, y2: floorY, class: 'intro-floor__edge' }),
    svg('rect', { x: youX - td / 2, y: floorY - 1, width: td, height: 12, class: 'intro-trap__hole' }),
  ]);
  const leafL = svg('rect', { x: youX - td / 2, y: floorY - 3, width: td / 2, height: 7, class: 'intro-trap__leaf intro-trap__leaf--l' });
  const leafR = svg('rect', { x: youX, y: floorY - 3, width: td / 2, height: 7, class: 'intro-trap__leaf intro-trap__leaf--r' });

  const usherGhost = createGhost({ accessory: 'cap', rest: true, expression: 'neutral' });
  const usherMove = svg('g', { class: 'intro-usher' }, [usherGhost.el]);
  const usher = svg('g', { transform: `translate(${r1(ux - 50 * us)} ${r1(floorY - uh)}) scale(${us.toFixed(4)})` }, [usherMove]);

  const hallYou = makeYou(youH);
  const youMove = svg('g', { class: 'intro-you-move' }, [hallYou.g]);
  const youWrap = svg('g', { 'clip-path': `url(#${clipId})` }, [svg('g', { transform: `translate(${r1(youX)} ${r1(floorY - youH / 2)})` }, [youMove])]);

  hall.append(defs, placed404, floor, youWrap, leafL, leafR, usher);

  const fogHigh = el('div', { className: 'intro__fog intro__fog--high' });
  fogHigh.style.top = `${r1(y404 + bigH * 0.55)}px`;
  fogHigh.style.height = `${r1(bigH * 0.75)}px`;
  const fogLow = el('div', { className: 'intro__fog intro__fog--low' });
  const title = el('div', { className: 'intro__title' }, [
    el('p', { className: 'intro__headline', text: 'This page doesn’t exist.' }),
    el('p', { className: 'intro__path', text: truncatePath(path, 48) }),
  ]);
  title.style.top = `${r1(y404 + bigH + H * 0.015)}px`;
  const bubble = el('p', { className: 'intro__bubble' });
  bubble.style.left = `${r1(clamp(ux - uh * 0.35, 8, W - 240))}px`;
  bubble.style.bottom = `${r1(H - (floorY - uh * 1.04))}px`;
  hallLayer.append(hall, fogHigh, fogLow, title, bubble);

  // ---------- Pipe world (tall canvas; a camera pans down it) ----------
  const WH = H * 2.75;
  const base = WH - H; // top of the final (theatre) screen
  const cx = W / 2;
  const m = W * (portrait ? 0.2 : 0.16);
  const P = clamp(Math.min(W, H) * 0.12, 44, 104);
  const mouthY = base + H * 0.3;
  const d = [
    `M${r1(cx)} ${r1(-P * 2)}`,
    `L${r1(cx)} ${r1(H * 0.36)}`,
    `C${r1(cx)} ${r1(H * 0.62)} ${r1(m)} ${r1(H * 0.48)} ${r1(m)} ${r1(H * 0.8)}`,
    `L${r1(m)} ${r1(H * 1.0)}`,
    `C${r1(m)} ${r1(H * 1.28)} ${r1(W - m)} ${r1(H * 1.1)} ${r1(W - m)} ${r1(H * 1.42)}`,
    `L${r1(W - m)} ${r1(H * 1.56)}`,
    `C${r1(W - m)} ${r1(H * 1.84)} ${r1(cx)} ${r1(H * 1.7)} ${r1(cx)} ${r1(H * 1.98)}`,
    `L${r1(cx)} ${r1(mouthY)}`,
  ].join(' ');

  const pipeSvg = svg('svg', { viewBox: `0 0 ${r1(W)} ${r1(H)}`, class: 'intro__svg', preserveAspectRatio: 'xMidYMid meet' });
  const world = svg('g', { class: 'intro-world' });

  // Theatre at the bottom of the world: proscenium, velvet curtain, apron, seats.
  const archX = W * 0.05;
  const archW = W * 0.9;
  const archTop = base + H * 0.1;
  const apronY = base + H * 0.6;
  const theatre = svg('g', { class: 'intro-theatre' }, [
    svg('rect', { x: 0, y: base - H * 0.2, width: W, height: H * 1.2, class: 'intro-theatre__wall' }),
  ]);
  const stripes = Math.ceil(archW / 26);
  for (let i = 0; i < stripes; i++) {
    theatre.append(svg('rect', { x: r1(archX + i * 26), y: r1(archTop), width: 27, height: r1(apronY - archTop), class: i % 2 ? 'intro-curtain__fold' : 'intro-curtain__velvet' }));
  }
  theatre.append(
    svg('rect', { x: archX, y: archTop, width: archW, height: H * 0.06, class: 'intro-curtain__valance' }),
    svg('line', { x1: archX, y1: apronY - 4, x2: archX + archW, y2: apronY - 4, class: 'intro-curtain__fringe' }),
    svg('rect', { x: archX, y: archTop, width: archW, height: apronY - archTop, class: 'intro-arch' }),
    svg('rect', { x: 0, y: apronY, width: W, height: H * 0.05, class: 'intro-apron' }),
    svg('ellipse', { cx, cy: apronY - 2, rx: W * 0.22, ry: H * 0.03, class: 'intro-spot' }),
  );
  const seatW = clamp(W / 15, 26, 58);
  const seatH = H * 0.07;
  const rows = [0.7, 0.79, 0.88, 0.97].map((f) => base + H * f);
  const eyes: SVGGElement[] = [];
  rows.forEach((ry, r) => {
    const count = Math.ceil(W / seatW) + 1;
    for (let i = 0; i < count; i++) {
      const sx = i * seatW - (r % 2) * seatW * 0.5;
      theatre.append(svg('rect', { x: r1(sx + seatW * 0.08), y: r1(ry), width: r1(seatW * 0.84), height: r1(seatH), rx: r1(seatW * 0.22), class: `intro-seat intro-seat--r${r}` }));
      if (r > 0 && (i * 7 + r * 3) % 5 === 0) {
        const pair = svg('g', { class: 'intro-eyes', style: `--d:${(i % 6) * 90 + r * 60}ms` }, [
          svg('ellipse', { cx: r1(sx + seatW * 0.36), cy: r1(ry + seatH * 0.34), rx: 2.6, ry: 1.9 }),
          svg('ellipse', { cx: r1(sx + seatW * 0.64), cy: r1(ry + seatH * 0.34), rx: 2.6, ry: 1.9 }),
        ]);
        eyes.push(pair);
        theatre.append(pair);
      }
    }
  });
  const seatTarget = { x: cx, y: rows[0]! + seatH * 0.15 };

  // The pipe itself: velvet tube, brass collars, a dark cut-away channel.
  const pipePath = svg('path', { d, class: 'intro-pipe__channel', style: `stroke-width:${r1(P * 0.62)}px` });
  const pipe = svg('g', { class: 'intro-pipe' }, [
    svg('path', { d, class: 'intro-pipe__velvet', style: `stroke-width:${r1(P)}px` }),
    svg('path', { d, class: 'intro-pipe__bands', style: `stroke-width:${r1(P * 1.12)}px;stroke-dasharray:${r1(P * 0.14)} ${r1(P * 1.7)}` }),
    pipePath,
    svg('ellipse', { cx, cy: mouthY, rx: P * 0.72, ry: P * 0.22, class: 'intro-pipe__mouth' }),
  ]);

  world.append(theatre, pipe);
  pipeSvg.append(world);
  pipeLayer.append(pipeSvg);

  const len = pipePath.getTotalLength();
  const fs = clamp(W / 70, 11, 17);
  const signs: [number, string][] = [
    [0.14, 'STAGE DOOR ↓'],
    [0.43, 'NO LOITERING'],
    [0.7, 'MIND THE GAP (THERE IS ONLY GAP)'],
  ];
  for (const [f, text] of signs) {
    const p = pipePath.getPointAtLength(len * f);
    const w = text.length * fs * 0.66 + 18;
    const right = p.x < W / 2;
    const sx = clamp(right ? p.x + P * 0.75 : p.x - P * 0.75 - w, 6, W - w - 6);
    const t = svg('text', { x: r1(sx + w / 2), y: r1(p.y + fs * 0.35), 'text-anchor': 'middle', 'font-size': r1(fs), class: 'intro-sign__text' });
    t.textContent = text;
    pipe.append(
      svg('g', { class: 'intro-sign' }, [
        svg('line', { x1: r1(right ? sx : sx + w), y1: r1(p.y), x2: r1(p.x), y2: r1(p.y), class: 'intro-sign__arm' }),
        svg('rect', { x: r1(sx), y: r1(p.y - fs), width: r1(w), height: r1(fs * 2), rx: 3, class: 'intro-sign__plate' }),
        t,
      ]),
    );
  }

  const trail = Array.from({ length: 7 }, (_, i) => svg('circle', { r: r1(P * 0.2 * (1 - i / 9)), class: 'intro-trail', style: `opacity:${(0.32 * (1 - i / 7)).toFixed(2)}` }));
  for (const c of trail) world.append(c);
  const pipeYou = makeYou(P * 0.78);
  pipeYou.ghost.setExpression('panicked');
  pipeYou.g.setAttribute('transform', `translate(${r1(cx)} ${r1(-P * 3)})`);
  for (const c of trail) c.setAttribute('cx', String(r1(-P * 4)));
  world.append(pipeYou.g);

  const marquee = el('div', { className: 'intro__marquee' }, [
    el('span', { className: 'intro__marquee-small', text: pick ? 'Now playing' : 'Your show' }),
    el('span', { className: 'intro__marquee-big', text: pick ? 'Pick a door' : genreLabel }),
  ]);
  pipeLayer.append(marquee);

  // ---------- Finish / skip ----------
  const keyHandler = (e: KeyboardEvent) => {
    if (e.key === 'Escape') skip();
  };
  window.addEventListener('keydown', keyHandler);
  const offMotion = onMotionChange((reduced) => {
    if (reduced) skip();
  });
  skipBtn.addEventListener('click', () => skip());

  function finish(): void {
    if (done) return;
    done = true;
    for (const t of timers) window.clearTimeout(t);
    cancelAnimationFrame(raf);
    for (const a of anims) a.cancel();
    window.removeEventListener('keydown', keyHandler);
    offMotion();
    root.remove();
    onDone();
  }

  function skip(): void {
    if (done) return;
    if (!landed) caption(pick ? 'You skip the fall and land in the hallway, facing four doors.' : `You skip the fall. Your show: ${genreLabel}.`);
    finish();
  }

  // ---------- Beat 1: the 404 rises out of the fog (0–1.5 s) ----------
  caption('The hallway is dark. Out of the fog rises a giant 404, and both fours are ghosts.');
  animate(hallLayer, [{ opacity: 0 }, { opacity: 1 }], { duration: 400, easing: 'ease-out' }); // scenery fades in; Skip stays fully opaque
  animate(sign404, [{ transform: 'translateY(260px)', opacity: 0 }, { transform: 'translateY(40px)', opacity: 0.85, offset: 0.7 }, { transform: 'translateY(0)', opacity: 1 }], {
    duration: 1500,
    delay: 150,
    easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
  });
  animate(title, [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 500, delay: 1300, easing: 'ease-out' });
  animate(youMove, [{ opacity: 0 }, { opacity: 1 }], { duration: 500, delay: 900 });

  // ---------- Beat 2: the usher drifts in (1.0–2.2 s) ----------
  const enterFrom = -(ux + uh) / us;
  animate(usherMove, [
    { transform: `translateX(${r1(enterFrom)}px) translateY(0)`, opacity: 0 },
    { transform: `translateX(${r1(enterFrom * 0.3)}px) translateY(-6px)`, opacity: 1, offset: 0.6 },
    { transform: 'translateX(0) translateY(0)', opacity: 1 },
  ], { duration: 1300, delay: 1000, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });

  at(2200, () => {
    const line = pick ? 'Lost? Don’t stand there. Down you go.' : 'Lost? Don’t stand there. Your show’s starting.';
    bubble.textContent = line;
    bubble.classList.add('is-on');
    caption('The usher drifts over to you.', [`The Usher: ${line}`]);
  });

  // ---------- Beat 3: the push (3.5–4.8 s) ----------
  at(3500, () => {
    bubble.textContent = 'In you go.';
    usherGhost.setAwake(true);
    usherGhost.setExpression('smug');
    caption('The usher pushes you. A trapdoor opens. You fall.', ['The Usher: In you go.']);
  });
  animate(usherMove, [
    { transform: 'translateX(0) rotate(0) scale(1, 1)' },
    { transform: 'translateX(-26px) rotate(-7deg) scale(1.06, 0.94)', offset: 0.55 },
    { transform: 'translateX(64px) rotate(9deg) scale(0.96, 1.05)', offset: 0.72 },
    { transform: 'translateX(18px) rotate(0) scale(1, 1)' },
  ], { duration: 1200, delay: 3500, easing: 'cubic-bezier(0.45, 0, 0.55, 1)', fill: 'forwards' });
  at(3880, () => {
    playSound('gasp');
    hallYou.ghost.setExpression('panicked');
  });
  animate(hall, [
    { transform: 'translate(0, 0)' }, { transform: 'translate(-5px, 2px)' }, { transform: 'translate(4px, -3px)' }, { transform: 'translate(-2px, 1px)' }, { transform: 'translate(0, 0)' },
  ], { duration: 260, delay: 3900, easing: 'linear', fill: 'none' });
  at(3950, () => playSound('creak'));
  animate(leafL, [{ transform: 'rotate(0deg)' }, { transform: 'rotate(84deg)' }], { duration: 380, delay: 3950, easing: 'cubic-bezier(0.5, 1.6, 0.4, 1)' });
  animate(leafR, [{ transform: 'rotate(0deg)' }, { transform: 'rotate(-84deg)' }], { duration: 380, delay: 3950, easing: 'cubic-bezier(0.5, 1.6, 0.4, 1)' });
  animate(youMove, [
    { transform: 'translate(0, 0) rotate(0)', opacity: 1 },
    { transform: `translate(${r1(uh * 0.12)}px, 0) rotate(14deg)`, opacity: 1, offset: 0.18 },
    { transform: 'translate(0, 0) rotate(-12deg)', opacity: 1, offset: 0.36 },
    { transform: 'translate(0, -6px) rotate(8deg)', opacity: 1, offset: 0.5 },
    { transform: `translate(0, ${r1(youH * 1.6)}px) rotate(28deg)`, opacity: 1 },
  ], { duration: 820, delay: 3900, easing: 'cubic-bezier(0.7, 0, 0.84, 0)', fill: 'forwards' });

  // ---------- Beat 4: down the pipe (4.8–7.9 s) ----------
  const PIPE_START = 4800;
  const TRANSITION = 520;
  const PIPE_MS = 2700;
  const SLIDE_MS = 1050;
  at(PIPE_START, () => {
    pipeLayer.classList.add('is-live');
    animate(hallLayer, [{ transform: 'translateY(0)' }, { transform: `translateY(${-H}px)` }], { duration: TRANSITION, easing: 'cubic-bezier(0.7, 0, 0.84, 0)' });
    animate(pipeLayer, [{ transform: `translateY(${H}px)` }, { transform: 'translateY(0)' }], { duration: TRANSITION, easing: 'cubic-bezier(0.7, 0, 0.84, 0)' });
    caption('You fall into a velvet pipe: down, left, right, and down again. The signs are not helpful.');
    const t0 = performance.now();
    const history: { x: number; y: number }[] = [];
    let cam = 0;

    const place = (x: number, y: number, angle: number) => {
      pipeYou.g.setAttribute('transform', `translate(${r1(x)} ${r1(y)}) rotate(${r1(angle)})`);
      history.unshift({ x, y });
      history.length = Math.min(history.length, 24);
      trail.forEach((c, i) => {
        const h = history[Math.min(history.length - 1, (i + 1) * 3)];
        if (!h) return;
        c.setAttribute('cx', String(r1(h.x)));
        c.setAttribute('cy', String(r1(h.y)));
      });
      const target = clamp(y - H * 0.45, 0, WH - H);
      cam += (target - cam) * 0.22;
      world.style.transform = `translate(0px, ${r1(-cam)}px)`;
    };

    const mouth = pipePath.getPointAtLength(len);
    const landA = { x: cx + W * 0.14, y: apronY - P * 0.39 };

    const frame = (now: number) => {
      const t = (now - t0) / PIPE_MS;
      if (t < 1) {
        const p = 0.32 * t * t + 0.68 * t;
        const L = p * len;
        const a = pipePath.getPointAtLength(L);
        const b = pipePath.getPointAtLength(Math.min(len, L + 3));
        const ang = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI - 90;
        place(a.x, a.y, ang * 0.7 + Math.sin(now / 90) * 6);
        raf = requestAnimationFrame(frame);
        return;
      }
      const u = (now - t0 - PIPE_MS) / SLIDE_MS;
      if (u < 1) {
        // Shoot out of the mouth, bounce on the apron, hop into the front-row seat.
        if (u < 0.55) {
          const v = u / 0.55;
          const x = mouth.x + (landA.x - mouth.x) * v;
          const y = mouth.y + (landA.y - mouth.y) * v - Math.sin(v * Math.PI) * H * 0.16;
          place(x, y, v * 340);
        } else {
          const v = (u - 0.55) / 0.45;
          const x = landA.x + (seatTarget.x - landA.x) * v;
          const y = landA.y + (seatTarget.y - landA.y) * v - Math.sin(v * Math.PI) * H * 0.08;
          place(x, y, 340 + v * 20);
        }
        raf = requestAnimationFrame(frame);
        return;
      }
      place(seatTarget.x, seatTarget.y, 0);
      land();
    };
    raf = requestAnimationFrame(frame);
  });

  // ---------- Beat 5: the landing, the marquee, the iris (≈8.9–10.2 s) ----------
  function land(): void {
    if (landed || done) return;
    landed = true;
    playSound('thud');
    pipeYou.ghost.setExpression('smug');
    animate(pipeYou.g.firstElementChild as Element, [{ transform: 'scale(1, 1)' }, { transform: 'scale(1.18, 0.78)' }, { transform: 'scale(1, 1)' }], { duration: 320, easing: 'ease-out', fill: 'none' });
    for (const c of trail) c.remove();
    pipeLayer.classList.add('is-landed');
    marquee.classList.add('is-lit');
    caption(pick ? 'You shoot out of the pipe and land in a velvet seat in the hallway. Four doors. No hints.' : `You shoot out of the pipe and land in a velvet seat. Your show: ${genreLabel}.`);
    at(250, () => playSound('applause'));
    at(1000, () => root.classList.add('intro--iris'));
    at(1720, finish);
  }

  return { skip };
}
