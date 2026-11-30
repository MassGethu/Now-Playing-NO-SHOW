import { createGhost, type Expression, type GhostHandle } from '../shared/ghost.ts';
import { svg } from '../shared/svg.ts';
import { play as playSound } from './audio.ts';
import { moodWord, seatsFilled } from './mood.ts';
import { isReducedMotion } from './motion.ts';
import type { AudienceReaction } from './types.ts';
import { el } from './text.ts';

/**
 * The house, seen from behind: three rows of velvet seats in perspective, with
 * ghost spectators peeking over the seat backs. They are the diegetic mood
 * meter (empty seats = walkouts) and the loudest critics in the building.
 * Eerie at rest (translucent, hollow-eyed, faint glow); ridiculous when they
 * react. A text readout and role="meter" element mirror the mood for screen
 * readers; the engine may place `meta` wherever it likes (e.g. the prompt desk).
 */

const VIEW_W = 1000;
const VIEW_H = 250;

interface RowSpec {
  count: number;
  y: number;
  scale: number;
  depth: 'back' | 'mid' | 'front';
}

const ROWS: RowSpec[] = [
  { count: 10, y: 52, scale: 0.62, depth: 'back' },
  { count: 9, y: 110, scale: 0.8, depth: 'mid' },
  { count: 8, y: 172, scale: 1, depth: 'front' },
];

interface Seat {
  holder: SVGGElement;
  bob: SVGGElement;
  ghost: GhostHandle;
  x: number;
  y: number;
  scale: number;
  critic: boolean;
}

const FACE: Record<AudienceReaction, Expression> = {
  applause: 'smug',
  laugh: 'smug',
  gasp: 'panicked',
  boo: 'offended',
  tomatoes: 'offended',
  walkout: 'asleep',
  silence: 'asleep',
};

/** Deterministic shuffle so empty seats are scattered, not a block. */
function fillOrder(n: number): number[] {
  const order = Array.from({ length: n }, (_, i) => i);
  let seed = 404;
  for (let i = n - 1; i > 0; i--) {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    const j = seed % (i + 1);
    [order[i], order[j]] = [order[j] ?? 0, order[i] ?? 0];
  }
  return order;
}

export class Audience {
  readonly root: HTMLElement;
  /** Readout + meter. Lives in `root` until the engine moves it (e.g. to the prompt desk). */
  readonly meta: HTMLElement;
  private readonly house: SVGSVGElement;
  private readonly marks: SVGGElement;
  private readonly seats: Seat[] = [];
  private readonly order: number[];
  private readonly readout: HTMLElement;
  private readonly meter: HTMLElement;
  private restTimer = 0;

  constructor(seatLabels: string[]) {
    this.house = svg('svg', { viewBox: `0 0 ${VIEW_W} ${VIEW_H}`, class: 'audience__svg', 'aria-hidden': 'true', preserveAspectRatio: 'xMidYMax meet' });
    this.house.append(
      svg('rect', { x: 0, y: 0, width: VIEW_W, height: VIEW_H, class: 'audience__floor' }),
      svg('path', { d: `M${VIEW_W / 2 - 18} 0 L${VIEW_W / 2 - 70} ${VIEW_H} L${VIEW_W / 2 + 70} ${VIEW_H} L${VIEW_W / 2 + 18} 0 Z`, class: 'audience__aisle' }),
    );

    let labelIndex = 0;
    for (const row of ROWS) {
      const g = svg('g', { class: `audience__row audience__row--${row.depth}` });
      const seatW = 96 * row.scale;
      const gap = 10 * row.scale;
      const aisle = 46 * row.scale;
      const half = Math.ceil(row.count / 2);
      const total = row.count * seatW + (row.count - 1) * gap + aisle;
      const x0 = (VIEW_W - total) / 2;
      for (let i = 0; i < row.count; i++) {
        const x = x0 + i * (seatW + gap) + (i >= half ? aisle : 0);
        const critic = row.depth === 'front' && i === half; // front row, right of the aisle
        const seat = this.buildSeat(x, row.y, row.scale, critic, seatLabels[labelIndex++]);
        g.append(seat.holder);
        this.seats.push(seat);
      }
      this.house.append(g);
    }
    this.marks = svg('g', { class: 'audience__marks' });
    this.house.append(this.marks);

    const criticIndex = this.seats.findIndex((s) => s.critic);
    this.order = [criticIndex, ...fillOrder(this.seats.length).filter((i) => i !== criticIndex)];

    this.meter = el('div', { className: 'audience__bar', attrs: { role: 'meter', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-label': 'Audience mood' } }, [el('span', { className: 'audience__fill' })]);
    this.readout = el('p', { className: 'audience__readout' });
    this.meta = el('div', { className: 'audience__meta' }, [this.readout, this.meter]);
    this.root = el('div', { className: 'audience' }, [this.house, this.meta]);
    requestAnimationFrame(() => requestAnimationFrame(() => this.root.classList.add('is-open')));
  }

  private buildSeat(x: number, y: number, scale: number, critic: boolean, label: string | undefined): Seat {
    const holder = svg('g', { class: `audience__seat${critic ? ' audience__seat--critic' : ''}`, transform: `translate(${x.toFixed(1)} ${y}) scale(${scale})` });
    if (label) {
      const t = svg('title');
      t.textContent = `Seat reserved for ${label}`;
      holder.append(t);
    }
    // Ghost first so the seat back covers its lower half: we see them from behind the row.
    const bob = svg('g', { class: 'audience__bob' });
    const ghostPos = svg('g', { transform: 'translate(6 -58) scale(0.84)' });
    const ghost = createGhost({ expression: critic ? 'smug' : 'neutral', accessory: critic ? 'monocle' : 'none', rest: true, tone: critic ? 'bone' : 'dim' });
    ghostPos.append(ghost.el);
    if (critic) {
      ghostPos.append(
        svg('g', { class: 'audience__critic-eyes' }, [
          svg('circle', { cx: 37, cy: 49, r: 3.2 }),
          svg('circle', { cx: 63, cy: 49, r: 3.2 }),
          svg('circle', { cx: 63, cy: 48, r: 11, class: 'audience__monocle' }),
        ]),
      );
    }
    bob.append(ghostPos);
    holder.append(
      bob,
      svg('path', { d: 'M4 30 Q4 18 16 18 L80 18 Q92 18 92 30 L92 80 L4 80 Z', class: 'audience__back' }),
      svg('path', { d: 'M10 26 Q48 20 86 26', class: 'audience__piping' }),
      svg('rect', { x: 0, y: 72, width: 96, height: 10, rx: 3, class: 'audience__arm' }),
    );
    return { holder, bob, ghost, x, y, scale, critic };
  }

  private lastMood: number | null = null;

  update(mood: number): void {
    const moved = this.lastMood !== null && Math.round(mood) !== Math.round(this.lastMood);
    const rising = this.lastMood !== null && mood > this.lastMood;
    this.lastMood = mood;
    const filled = seatsFilled(mood, this.seats.length);
    const seated = new Set(this.order.slice(0, filled));
    this.seats.forEach((s, i) => s.holder.classList.toggle('is-empty', !seated.has(i)));
    this.root.style.setProperty('--mood', String(mood / 100));
    const word = moodWord(mood);
    this.readout.textContent = `Audience: ${word}. ${filled} of ${this.seats.length} seats still haunted.`;
    this.meter.setAttribute('aria-valuenow', String(Math.round(mood)));
    this.meter.setAttribute('aria-valuetext', word);
    (this.meter.firstElementChild as HTMLElement).style.inlineSize = `${mood}%`;
    if (moved && !isReducedMotion() && typeof this.meter.animate === 'function') {
      // The needle jumps: a quick swell plus a nudge in the direction the house moved.
      this.meter.animate(
        [{ transform: 'none', filter: 'none' }, { transform: `scaleY(1.9) translateX(${rising ? 3 : -3}px)`, filter: 'brightness(1.7)' }, { transform: 'none', filter: 'none' }],
        { duration: 520, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
      );
    }
  }

  private present(): Seat[] {
    return this.seats.filter((s) => !s.holder.classList.contains('is-empty'));
  }

  /** Wake the spectators with a face, then let them sink back to rest. */
  private wake(seats: Seat[], expression: Expression, holdMs: number): void {
    window.clearTimeout(this.restTimer);
    for (const s of seats) {
      s.ghost.setExpression(s.critic && expression === 'smug' ? 'smug' : expression);
      s.ghost.setAwake(true);
    }
    this.restTimer = window.setTimeout(() => {
      for (const s of this.seats) s.ghost.setAwake(false);
      delete this.root.dataset.reaction;
    }, holdMs);
  }

  /** A word or symbol popping out of the crowd: "HA", "BOO", "!", "z", clap sparkles. */
  private mark(seat: Seat, text: string, cls: string, delay: number, rise = 46): void {
    const node = svg('text', { x: (seat.x + 48 * seat.scale).toFixed(1), y: (seat.y - 30 * seat.scale).toFixed(1), class: `audience__mark ${cls}`, 'text-anchor': 'middle', 'font-size': (26 * seat.scale + 8).toFixed(1) });
    node.textContent = text;
    this.marks.append(node);
    const a = node.animate(
      [
        { transform: 'translateY(0) scale(0.4)', opacity: 0 },
        { transform: `translateY(${-rise * 0.4}px) scale(1.15)`, opacity: 1, offset: 0.25 },
        { transform: `translateY(${-rise}px) scale(1)`, opacity: 0 },
      ],
      { duration: 1100, delay, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'both' },
    );
    a.finished.then(() => node.remove(), () => node.remove());
  }

  /** Tomatoes arc from the seats up onto the stage, then splat. */
  private throwTomatoes(throwers: Seat[], max = 6): void {
    const theatre = this.root.closest('.play__theatre');
    const stage = theatre?.querySelector('.stage');
    const houseBox = this.house.getBoundingClientRect();
    const stageBox = stage?.getBoundingClientRect();
    if (!stageBox || houseBox.width === 0) return;
    const overlay = el('div', { className: 'audience__overlay', attrs: { 'aria-hidden': 'true' } });
    this.root.append(overlay);
    const rootBox = this.root.getBoundingClientRect();
    const k = houseBox.width / VIEW_W;
    throwers.slice(0, max).forEach((s, i) => {
      const fromX = houseBox.left - rootBox.left + (s.x + 48 * s.scale) * k;
      const fromY = houseBox.top - rootBox.top + (s.y + 10) * k;
      const toX = stageBox.left - rootBox.left + stageBox.width * (0.25 + 0.5 * ((i * 37) % 100) / 100);
      const toY = stageBox.top - rootBox.top + stageBox.height * (0.55 + ((i * 13) % 20) / 100);
      const tomato = el('span', { className: 'audience__tomato' });
      tomato.style.left = `${fromX}px`;
      tomato.style.top = `${fromY}px`;
      overlay.append(tomato);
      const dx = toX - fromX;
      const dy = toY - fromY;
      const peak = Math.min(dy, 0) - 80;
      const fly = tomato.animate(
        [
          { transform: 'translate(-50%, -50%) translate(0, 0) scale(0.6) rotate(0deg)' },
          { transform: `translate(-50%, -50%) translate(${dx * 0.5}px, ${peak}px) scale(1) rotate(200deg)`, offset: 0.5 },
          { transform: `translate(-50%, -50%) translate(${dx}px, ${dy}px) scale(0.9) rotate(380deg)`, offset: 0.92 },
          { transform: `translate(-50%, -50%) translate(${dx}px, ${dy}px) scale(1.9, 0.45)`, offset: 1 },
        ],
        { duration: 900, delay: i * 140, easing: 'cubic-bezier(0.3, 0, 0.6, 1)', fill: 'both' },
      );
      fly.finished.then(
        () => {
          tomato.remove();
          if (stage instanceof HTMLElement && stage.isConnected) {
            const hx = toX + rootBox.left - stageBox.left;
            const hy = toY + rootBox.top - stageBox.top;
            this.splat(stage, (hx / stageBox.width) * 100, (hy / stageBox.height) * 100, i);
          }
        },
        () => tomato.remove(),
      );
    });
    window.setTimeout(() => overlay.remove(), 4000);
  }

  /**
   * A tomato lands on the stage: it squashes, the boards shudder, it drips, then
   * fades. Splats live in their own layer above the set, so the cast's own
   * animations are never touched (decorative, aria-hidden).
   */
  private splat(stage: HTMLElement, xPct: number, yPct: number, i: number): void {
    const existing = stage.querySelectorAll('.stage__splat');
    if (existing.length >= 10) existing[0]?.remove();
    const blob = el('span', { className: 'stage__splat', attrs: { 'aria-hidden': 'true' } });
    blob.style.left = `${Math.max(4, Math.min(96, xPct)).toFixed(1)}%`;
    blob.style.top = `${Math.max(8, Math.min(92, yPct)).toFixed(1)}%`;
    blob.style.rotate = `${(i * 67) % 360}deg`;
    stage.append(blob);
    blob.animate(
      [{ transform: 'translate(-50%, -50%) scale(0.2)' }, { transform: 'translate(-50%, -50%) scale(1.3, 0.75)', offset: 0.45 }, { transform: 'translate(-50%, -50%) scale(1)' }],
      { duration: 280, easing: 'ease-out' },
    );
    stage.animate([{ translate: '0 0' }, { translate: '3px -2px' }, { translate: '-3px 1px' }, { translate: '0 0' }], { duration: 180, easing: 'linear' });
    blob
      .animate([{ opacity: 1 }, { opacity: 0 }], { duration: 1400, delay: 6000, fill: 'forwards' })
      .finished.then(() => blob.remove(), () => blob.remove());
  }

  react(reaction: AudienceReaction | undefined): void {
    if (!reaction) return;
    const sounds: Partial<Record<AudienceReaction, Parameters<typeof playSound>[0]>> = {
      applause: 'applause', laugh: 'laugh', gasp: 'gasp', boo: 'boo', tomatoes: 'boo', walkout: 'creak',
    };
    const s = sounds[reaction];
    if (s) playSound(s);
    this.root.dataset.reaction = reaction;
    const present = this.present();
    const reduced = isReducedMotion();
    this.wake(present, FACE[reaction], reduced ? 3200 : 2200);
    if (reduced) return;

    const bounce = (seat: Seat, kf: Keyframe[], opts: KeyframeAnimationOptions) => seat.bob.animate(kf, { easing: 'ease-in-out', ...opts });

    present.forEach((seat, i) => {
      const delay = (i % 9) * 40;
      switch (reaction) {
        case 'applause':
          bounce(seat, [{ transform: 'translateY(0)' }, { transform: 'translateY(-12px) scale(1.04, 0.96)' }, { transform: 'translateY(0)' }], { duration: 300, delay, iterations: 4 });
          if (i % 3 === 0) this.mark(seat, '✦', 'audience__mark--clap', delay + 120, 40);
          break;
        case 'laugh':
          bounce(seat, [{ transform: 'rotate(0)' }, { transform: 'rotate(-7deg)' }, { transform: 'rotate(7deg)' }, { transform: 'rotate(0)' }], { duration: 420, delay, iterations: 3 });
          if (i % 3 === 1) this.mark(seat, 'HA', 'audience__mark--laugh', delay + 80);
          break;
        case 'gasp':
          bounce(seat, [{ transform: 'scale(1, 1) translateY(0)' }, { transform: 'scale(0.86, 1.3) translateY(-10px)' }, { transform: 'scale(1, 1) translateY(0)' }], { duration: 900, delay: delay / 2 });
          if (i % 4 === 0) this.mark(seat, '!', 'audience__mark--gasp', delay / 2 + 100, 40);
          break;
        case 'boo':
          // Raging: they stand up out of their seats and shake with fury.
          bounce(seat, [{ transform: 'translateY(0) rotate(0)' }, { transform: 'translateY(-14px) rotate(-9deg)' }, { transform: 'translateY(-15px) rotate(9deg)' }, { transform: 'translateY(-12px) rotate(-7deg)' }, { transform: 'translateY(0) rotate(0)' }], { duration: 640, delay, iterations: 2 });
          if (i % 3 === 0) this.mark(seat, ['BOO', '#@!%', '!!'][(i / 3) % 3] ?? 'BOO', 'audience__mark--boo', delay + 60, 52);
          break;
        case 'tomatoes':
          bounce(seat, [{ transform: 'translateY(0) rotate(0)' }, { transform: 'translateY(-14px) rotate(-9deg)' }, { transform: 'translateY(-15px) rotate(9deg)' }, { transform: 'translateY(-12px) rotate(-7deg)' }, { transform: 'translateY(0) rotate(0)' }], { duration: 640, delay, iterations: 2 });
          if (i % 4 === 0) this.mark(seat, ['BOO', '#@!%', 'OFF!'][(i / 4) % 3] ?? 'BOO', 'audience__mark--boo', delay + 60, 52);
          break;
        case 'walkout':
          break;
        case 'silence':
          bounce(seat, [{ transform: 'scaleY(1)' }, { transform: 'scaleY(0.94) translateY(3px)' }, { transform: 'scaleY(1)' }], { duration: 1600, delay });
          break;
      }
    });

    if (reaction === 'tomatoes') this.throwTomatoes(present.filter((p) => !p.critic));
    // A boo is never just a boo: the angriest few let fly at the stage.
    if (reaction === 'boo') this.throwTomatoes(present.filter((p, i) => !p.critic && i % 4 === 1), 3);
    if (reaction === 'silence') {
      const sleeper = present.find((p) => !p.critic);
      if (sleeper) {
        sleeper.ghost.setExpression('asleep');
        for (let z = 0; z < 3; z++) this.mark(sleeper, 'z', 'audience__mark--sleep', z * 450, 50);
      }
    }
    if (reaction === 'walkout') {
      // A few float up out of their seats and drift away before the meter catches up.
      present.filter((p) => !p.critic).slice(-3).forEach((seat, i) => {
        seat.bob.animate(
          [
            { transform: 'translate(0, 0)', opacity: 1 },
            { transform: `translate(${i % 2 ? 30 : -30}px, -60px)`, opacity: 0.8, offset: 0.5 },
            { transform: `translate(${i % 2 ? 90 : -90}px, -120px)`, opacity: 0 },
          ],
          { duration: 1800, delay: i * 220, easing: 'ease-in' },
        );
      });
    }
  }
}
