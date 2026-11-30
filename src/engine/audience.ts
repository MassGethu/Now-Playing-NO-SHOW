import { svg } from '../shared/svg.ts';
import { play as playSound } from './audio.ts';
import { moodWord, seatsFilled } from './mood.ts';
import { isReducedMotion } from './motion.ts';
import type { AudienceReaction } from './types.ts';
import { el } from './text.ts';

const SEATS = 8;

/**
 * The diegetic mood meter: a row of seats under dust sheets. The spectators are
 * only pairs of faint eyes in the dark; they open one by one when the play
 * starts and close as people "leave". A text readout + meter mirror it for
 * screen readers. The last seat holds the Critic (warm eyes, a monocle glint).
 */
export class Audience {
  readonly root: HTMLElement;
  private readonly eyes: SVGGElement[] = [];
  private readonly seatsSvg: SVGSVGElement;
  private readonly readout: HTMLElement;
  private readonly meter: HTMLElement;

  constructor(seatLabels: string[]) {
    this.seatsSvg = svg('svg', { viewBox: `0 0 ${SEATS * 60} 86`, class: 'audience__svg', 'aria-hidden': 'true', preserveAspectRatio: 'xMidYMax meet' });
    for (let i = 0; i < SEATS; i++) {
      const critic = i === SEATS - 1;
      const seat = svg('g', { transform: `translate(${i * 60} 0)`, class: 'audience__seat-group' });
      seat.append(
        svg('path', { d: 'M8 86 L8 52 Q10 36 30 34 Q50 36 52 52 L52 86 Z', class: 'audience__sheet' }),
        svg('path', { d: 'M18 40 Q22 62 16 86 M40 39 Q36 64 44 86', class: 'audience__fold' }),
      );
      const pair = svg('g', { class: `audience__eyes${critic ? ' audience__eyes--critic' : ''}`, style: `--i:${i}` }, [
        svg('ellipse', { cx: 22, cy: 22, rx: 3.4, ry: 2.4 }),
        svg('ellipse', { cx: 38, cy: 22, rx: 3.4, ry: 2.4 }),
      ]);
      if (critic) pair.append(svg('circle', { cx: 38, cy: 22, r: 6, class: 'audience__monocle' }));
      seat.append(pair);
      const label = seatLabels[i];
      if (label) {
        const t = svg('title');
        t.textContent = `Seat reserved for ${label}`;
        seat.prepend(t);
      }
      this.eyes.push(pair);
      this.seatsSvg.append(seat);
    }
    this.meter = el('div', { className: 'audience__bar', attrs: { role: 'meter', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-label': 'Audience mood' } }, [el('span', { className: 'audience__fill' })]);
    this.readout = el('p', { className: 'audience__readout' });
    this.root = el('div', { className: 'audience' }, [this.seatsSvg, el('div', { className: 'audience__meta' }, [this.readout, this.meter])]);
    // Eyes open one by one once the play is on screen.
    requestAnimationFrame(() => requestAnimationFrame(() => this.root.classList.add('is-open')));
  }

  update(mood: number): void {
    const filled = seatsFilled(mood, SEATS);
    this.eyes.forEach((g, i) => {
      // The Critic never leaves: someone has to write the review.
      const seated = i === SEATS - 1 || i < filled - 1 || filled === SEATS;
      g.classList.toggle('is-gone', !seated);
    });
    this.root.style.setProperty('--mood', String(mood / 100));
    const word = moodWord(mood);
    this.readout.textContent = `Audience: ${word}. ${filled} of ${SEATS} pairs of eyes still watching.`;
    this.meter.setAttribute('aria-valuenow', String(Math.round(mood)));
    this.meter.setAttribute('aria-valuetext', word);
    (this.meter.firstElementChild as HTMLElement).style.inlineSize = `${mood}%`;
  }

  react(reaction: AudienceReaction | undefined): void {
    if (!reaction) return;
    const sounds: Partial<Record<AudienceReaction, Parameters<typeof playSound>[0]>> = {
      applause: 'applause', laugh: 'laugh', gasp: 'gasp', boo: 'boo', tomatoes: 'boo', walkout: 'creak',
    };
    const s = sounds[reaction];
    if (s) playSound(s);
    this.root.dataset.reaction = reaction;
    if (isReducedMotion()) return;
    const kf: Record<AudienceReaction, Keyframe[]> = {
      applause: [{ transform: 'scaleY(1)' }, { transform: 'scaleY(0.35) translateY(-2px)' }, { transform: 'scaleY(1)' }],
      laugh: [{ transform: 'translateY(0)' }, { transform: 'translateY(-3px) scaleY(0.4)' }, { transform: 'translateY(0) scaleY(0.5)' }, { transform: 'translateY(0)' }],
      gasp: [{ transform: 'scale(1)' }, { transform: 'scale(1.5)' }, { transform: 'scale(1)' }],
      boo: [{ transform: 'scaleY(1) rotate(0)' }, { transform: 'scaleY(0.45) rotate(-6deg)' }, { transform: 'scaleY(0.45) rotate(6deg)' }, { transform: 'scaleY(1)' }],
      tomatoes: [{ transform: 'translateY(0)' }, { transform: 'translateY(-6px) scaleY(0.5)' }, { transform: 'translateY(0)' }],
      walkout: [{ transform: 'scaleY(1)' }, { transform: 'scaleY(0.05)' }, { transform: 'scaleY(1)' }],
      silence: [{ transform: 'scaleY(1)' }, { transform: 'scaleY(0.1)', offset: 0.5 }, { transform: 'scaleY(1)' }],
    };
    this.eyes.forEach((g, i) => {
      if (g.classList.contains('is-gone')) return;
      g.animate(kf[reaction], { duration: reaction === 'silence' ? 900 : 520, delay: i * 45, iterations: reaction === 'applause' ? 2 : 1, easing: 'ease-in-out', composite: 'add' });
    });
  }
}
