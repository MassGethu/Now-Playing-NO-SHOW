import { createGhost, type GhostHandle } from '../shared/ghost.ts';
import { parseTrustedSvg } from '../shared/svg.ts';
import { play as playSound } from './audio.ts';
import { isReducedMotion } from './motion.ts';
import type { PlayScript, StageAnimation } from './types.ts';

/**
 * Renders a play's set and runs its named animations with the Web Animations
 * API. With reduced motion every animation is jumped to its final frame, so the
 * visitor sees a still "after" picture next to the caption.
 */
export class Stage {
  readonly svg: SVGSVGElement;
  readonly ghosts = new Map<string, GhostHandle>();
  private running: Animation[] = [];
  private timers: number[] = [];
  private pendingFaces: (() => void)[] = [];
  private finishCurrent: (() => void) | null = null;
  private restTimer = 0;

  constructor(private readonly script: PlayScript) {
    this.svg = parseTrustedSvg(script.set.markup, script.set.viewBox);
    this.svg.setAttribute('class', 'stage__svg');
    this.svg.setAttribute('role', 'img');
    this.svg.setAttribute('aria-label', script.set.description);
    this.svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
    for (const [id, member] of Object.entries(script.cast)) {
      const slot = this.svg.querySelector(`[data-slot="${id}"]`);
      if (!slot) continue;
      // Cast rests (hollow-eyed, translucent) until a gag wakes them.
      const ghost = createGhost({ expression: member.expression, accessory: member.accessory, tone: member.tone, rest: true });
      ghost.el.dataset.ghost = id;
      slot.append(ghost.el);
      this.ghosts.set(id, ghost);
    }
  }

  private target(name: string): Element | null {
    if (name.startsWith('ghost:')) {
      return this.ghosts.get(name.slice(6))?.el.querySelector('.ghost__body') ?? null;
    }
    return this.svg.querySelector(`[data-part="${name}"]`);
  }

  /** Total running time of an animation in ms. */
  static duration(anim: StageAnimation): number {
    let max = 0;
    for (const s of anim.steps) max = Math.max(max, (s.delay ?? 0) + s.duration * (s.iterations ?? 1));
    for (const e of anim.expressions ?? []) max = Math.max(max, e.at);
    return max;
  }

  /** Run a named animation. Resolves when it finishes or is skipped. */
  perform(key: string | undefined): Promise<void> {
    if (!key) return Promise.resolve();
    const anim = this.script.animations[key];
    if (!anim) return Promise.resolve();
    this.skip();
    window.clearTimeout(this.restTimer);
    for (const g of this.ghosts.values()) g.setAwake(true);
    if (anim.sound) playSound(anim.sound);

    for (const step of anim.steps) {
      const node = this.target(step.target);
      if (!node) continue;
      const a = node.animate(step.keyframes, {
        duration: step.duration,
        delay: step.delay ?? 0,
        easing: step.easing ?? 'cubic-bezier(0.22, 1, 0.36, 1)',
        iterations: step.iterations ?? 1,
        fill: 'both',
      });
      this.running.push(a);
    }
    for (const cue of [...(anim.expressions ?? [])].sort((a, b) => a.at - b.at)) {
      const apply = () => this.ghosts.get(cue.ghost)?.setExpression(cue.expression);
      this.pendingFaces.push(apply);
      this.timers.push(window.setTimeout(apply, cue.at));
    }

    const total = Stage.duration(anim);
    return new Promise<void>((resolve) => {
      const done = () => {
        this.finishCurrent = null;
        // Hold the punchline face a beat, then sink back to rest.
        this.restTimer = window.setTimeout(() => {
          for (const g of this.ghosts.values()) g.setAwake(false);
        }, isReducedMotion() ? 4000 : 1600);
        resolve();
      };
      this.finishCurrent = done;
      if (isReducedMotion()) {
        this.skip();
        return;
      }
      this.timers.push(window.setTimeout(() => this.skip(), total + 30));
    });
  }

  /** Jump everything running to its final frame. */
  skip(): void {
    for (const t of this.timers) window.clearTimeout(t);
    this.timers = [];
    for (const a of this.running) {
      try {
        a.finish();
      } catch {
        // Infinite or detached animations cannot finish; cancel instead.
        a.cancel();
      }
    }
    this.running = [];
    for (const f of this.pendingFaces) f();
    this.pendingFaces = [];
    this.finishCurrent?.();
  }
}
