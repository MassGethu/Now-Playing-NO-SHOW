import { createGhost, type GhostHandle } from '../shared/ghost.ts';
import { svg } from '../shared/svg.ts';
import { play as playSound } from './audio.ts';
import { moodWord, seatsFilled } from './mood.ts';
import { isReducedMotion } from './motion.ts';
import type { AudienceReaction } from './types.ts';
import { el } from './text.ts';

const SEATS = 8;

/**
 * The diegetic mood meter: a row of ghost spectators. Empty seats = walkouts,
 * brightness = enthusiasm. A text readout mirrors it for screen readers.
 */
export class Audience {
  readonly root: HTMLElement;
  private readonly ghosts: GhostHandle[] = [];
  private readonly seatsSvg: SVGSVGElement;
  private readonly readout: HTMLElement;
  private readonly meter: HTMLElement;

  constructor(seatLabels: string[]) {
    this.seatsSvg = svg('svg', { viewBox: `0 0 ${SEATS * 60} 86`, class: 'audience__svg', 'aria-hidden': 'true', preserveAspectRatio: 'xMidYMax meet' });
    for (let i = 0; i < SEATS; i++) {
      const x = i * 60;
      const seat = svg('g', { transform: `translate(${x} 0)` });
      seat.append(svg('rect', { x: 6, y: 52, width: 48, height: 34, rx: 6, class: 'audience__seat' }));
      const holder = svg('g', { transform: 'translate(10 8) scale(0.4)', class: 'audience__ghost' });
      const g = createGhost({ expression: i === SEATS - 1 ? 'smug' : 'neutral', accessory: i === SEATS - 1 ? 'monocle' : 'none', tone: 'dim' });
      holder.append(g.el);
      seat.append(holder);
      const label = seatLabels[i];
      if (label) {
        const t = svg('title');
        t.textContent = `Seat reserved for ${label}`;
        seat.prepend(t);
      }
      this.ghosts.push(g);
      this.seatsSvg.append(seat);
    }
    this.meter = el('div', { className: 'audience__bar', attrs: { role: 'meter', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-label': 'Audience mood' } }, [el('span', { className: 'audience__fill' })]);
    this.readout = el('p', { className: 'audience__readout' });
    this.root = el('div', { className: 'audience' }, [this.seatsSvg, el('div', { className: 'audience__meta' }, [this.readout, this.meter])]);
  }

  /** The last seat holds the Critic, who writes the Bad Reviews. */
  get critic(): GhostHandle | undefined {
    return this.ghosts[SEATS - 1];
  }

  update(mood: number): void {
    const filled = seatsFilled(mood, SEATS);
    this.ghosts.forEach((g, i) => {
      // The Critic (last seat) never leaves: someone has to write the review.
      const seated = i === SEATS - 1 || i < filled - 1 || filled === SEATS;
      g.el.parentElement?.classList.toggle('is-empty', !seated);
    });
    this.root.style.setProperty('--mood', String(mood / 100));
    const word = moodWord(mood);
    this.readout.textContent = `Audience: ${word}. ${filled} of ${SEATS} seats filled.`;
    this.meter.setAttribute('aria-valuenow', String(Math.round(mood)));
    this.meter.setAttribute('aria-valuetext', word);
    (this.meter.firstElementChild as HTMLElement).style.inlineSize = `${mood}%`;
  }

  react(reaction: AudienceReaction | undefined): void {
    if (!reaction) return;
    const sounds: Partial<Record<AudienceReaction, Parameters<typeof playSound>[0]>> = {
      applause: 'applause', laugh: 'laugh', gasp: 'gasp', boo: 'boo', tomatoes: 'boo', walkout: 'thud',
    };
    const s = sounds[reaction];
    if (s) playSound(s);
    const faces = { applause: 'smug', laugh: 'smug', gasp: 'panicked', boo: 'offended', tomatoes: 'offended', walkout: 'asleep', silence: 'asleep' } as const;
    for (const g of this.ghosts.slice(0, -1)) g.setExpression(faces[reaction]);
    this.root.dataset.reaction = reaction;
    if (isReducedMotion()) return;
    const bodies = this.seatsSvg.querySelectorAll('.audience__ghost:not(.is-empty) .ghost__body');
    bodies.forEach((b, i) => {
      const kf: Record<AudienceReaction, Keyframe[]> = {
        applause: [{ transform: 'translateY(0)' }, { transform: 'translateY(-10px) scale(1.05, 0.95)' }, { transform: 'translateY(0)' }],
        laugh: [{ transform: 'rotate(0)' }, { transform: 'rotate(-6deg)' }, { transform: 'rotate(6deg)' }, { transform: 'rotate(0)' }],
        gasp: [{ transform: 'scale(1)' }, { transform: 'scale(0.9, 1.15)' }, { transform: 'scale(1)' }],
        boo: [{ transform: 'translateX(0)' }, { transform: 'translateX(-4px)' }, { transform: 'translateX(4px)' }, { transform: 'translateX(0)' }],
        tomatoes: [{ transform: 'translateY(0)' }, { transform: 'translateY(-16px) rotate(-8deg)' }, { transform: 'translateY(0)' }],
        walkout: [{ transform: 'translateX(0)' }, { transform: 'translateX(6px)' }, { transform: 'translateX(0)' }],
        silence: [{ transform: 'scale(1)' }, { transform: 'scale(1, 0.96)' }, { transform: 'scale(1)' }],
      };
      b.animate(kf[reaction], { duration: 600, delay: i * 50, iterations: reaction === 'applause' ? 2 : 1, easing: 'ease-in-out' });
    });
  }
}
