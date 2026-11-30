import { play as playSound } from './audio.ts';
import { Audience } from './audience.ts';
import { caption } from './captions.ts';
import { clampMood, endingFor } from './mood.ts';
import { isReducedMotion } from './motion.ts';
import { recordReview } from './reviews.ts';
import { Stage } from './stage.ts';
import { el, fillUrl, truncatePath } from './text.ts';
import type { Act, Choice, EndingId, Line, Outcome, PlayScript } from './types.ts';

export interface PlayContext {
  /** The lost URL this performance is about (untrusted text). */
  url: string;
  /** Labels for audience seats (past lost URLs). */
  seatLabels: string[];
  /** Real route the usher suggests at the curtain call. */
  suggestion: { path: string; label: string };
  /** Leave the play and return to the hallway. */
  onExit: () => void;
  onEnding?: (ending: EndingId) => void;
  /**
   * Move keyboard focus to the play heading when Act 1 opens (default true).
   * Pass false when the play starts without a user action, so focus isn't stolen.
   */
  focusOnStart?: boolean;
}

export interface PlayHandle {
  destroy(): void;
}

const SKIP_THRESHOLD_MS = 2000;
const KIND_LABEL: Record<Choice['kind'], string> = { prop: 'Hand a prop', cue: 'Call a cue', direction: 'Give a direction' };

/**
 * Mount a play into `host`. The engine owns the stage, captions, choices, mood,
 * reviews and endings; the script only supplies data.
 */
export function mountPlay(host: HTMLElement, script: PlayScript, ctx: PlayContext): PlayHandle {
  const url = ctx.url;
  const t = (s: string) => fillUrl(s, url);
  let mood = clampMood(script.moodStart);
  let actIndex = 0;
  let busy = false;
  const clicks = new Map<string, number>();
  const newReviews: string[] = [];

  const stage = new Stage(script);
  const audience = new Audience(ctx.seatLabels);

  const marquee = el('p', { className: 'play__marquee', attrs: { 'aria-hidden': 'true' } }, [
    el('span', { className: 'play__marquee-label', text: `Tonight · ${script.genreLabel}` }),
    el('span', { className: 'play__marquee-url', text: truncatePath(url, 40) }),
  ]);
  const heading = el('h2', { className: 'play__title', attrs: { tabindex: '-1' }, text: `${script.genreLabel}: ${url}` });
  const actLabel = el('p', { className: 'play__act' });
  const stageBox = el('div', { className: 'stage' }, [stage.svg]);
  const dialogue = el('div', { className: 'play__dialogue' });
  const choicesBox = el('div', { className: 'play__choices', attrs: { role: 'group', 'aria-label': 'Stage manager choices' } });
  const skipBtn = el('button', { className: 'btn play__skip', text: 'Skip animation', attrs: { type: 'button', hidden: '' } });
  const exitBtn = el('button', { className: 'btn play__exit', text: 'Back to the hallway', attrs: { type: 'button' } });
  const panel = el('div', { className: 'play__panel' }, [dialogue, choicesBox]);
  const decor = (className: string) => el('div', { className, attrs: { 'aria-hidden': 'true' } });

  // The house curtain: two velvet panels that close between acts and part again.
  const mainLeft = decor('proscenium__main proscenium__main--left');
  const mainRight = decor('proscenium__main proscenium__main--right');
  const curtainCard = el('div', { className: 'proscenium__card', attrs: { 'aria-hidden': 'true' } });
  let curtainAnims: Animation[] = [];

  // A real house: proscenium arch framing the set, the audience in front of it,
  // and the stage manager's prompt desk at the side.
  const proscenium = el('div', { className: 'proscenium' }, [
    decor('proscenium__arch'),
    el('div', { className: 'proscenium__opening' }, [
      stageBox,
      decor('proscenium__valance'),
      decor('proscenium__drape proscenium__drape--left'),
      decor('proscenium__drape proscenium__drape--right'),
      mainLeft,
      mainRight,
      curtainCard,
    ]),
    decor('proscenium__apron'),
  ]);
  const desk = el('aside', { className: 'play__desk', attrs: { 'aria-label': 'Prompt desk' } }, [
    el('p', { className: 'play__desk-head', attrs: { 'aria-hidden': 'true' } }, [el('span', { className: 'play__cue-light' }), el('span', { text: 'Prompt corner · Stage manager' })]),
    audience.meta,
    panel,
    el('div', { className: 'play__foot' }, [exitBtn]),
  ]);

  const root = el('section', { className: `play play--${script.genre}`, attrs: { 'aria-labelledby': 'play-title' } }, [
    el('div', { className: 'play__frame' }, [
      el('div', { className: 'play__house' }, [
        el('header', { className: 'play__head' }, [marquee, heading, actLabel]),
        el('div', { className: 'play__theatre' }, [proscenium, skipBtn, audience.root]),
      ]),
      desk,
    ]),
  ]);
  heading.id = 'play-title';
  host.replaceChildren(root);
  audience.update(mood);

  skipBtn.addEventListener('click', () => {
    stage.skip();
    for (const a of curtainAnims) a.finish();
  });

  const theatre = root.querySelector<HTMLElement>('.play__theatre');

  /** Close the house curtain, show an act card, part it again (≈2 s). Instant with motion off. */
  async function houseCurtain(label: string, startClosed = false): Promise<void> {
    if (isReducedMotion()) return;
    curtainCard.textContent = label;
    const ease = 'cubic-bezier(0.65, 0, 0.35, 1)';
    const shut = [{ transform: 'translateX(0)' }];
    const run = async (anims: Animation[]) => {
      curtainAnims = anims;
      await Promise.all(anims.map((a) => a.finished.catch(() => undefined)));
    };
    // Act I starts with the curtain already down; later acts close it first.
    const close = startClosed ? 1 : 650;
    await run([
      mainLeft.animate([{ transform: 'translateX(-101%)' }, ...shut], { duration: close, easing: ease, fill: 'forwards' }),
      mainRight.animate([{ transform: 'translateX(101%)' }, ...shut], { duration: close, easing: ease, fill: 'forwards' }),
    ]);
    await run([curtainCard.animate([{ opacity: 0, transform: 'scale(0.9)' }, { opacity: 1, transform: 'scale(1)', offset: 0.35 }, { opacity: 1, transform: 'scale(1)', offset: 0.75 }, { opacity: 0, transform: 'scale(1.04)' }], { duration: 900, easing: 'ease-out' })]);
    playSound('creak');
    await run([
      mainLeft.animate([...shut, { transform: 'translateX(-101%)' }], { duration: 850, easing: ease, fill: 'forwards' }),
      mainRight.animate([...shut, { transform: 'translateX(101%)' }], { duration: 850, easing: ease, fill: 'forwards' }),
    ]);
    curtainAnims = [];
  }

  /** The curtain call: a big, ending-specific finale over the house. Decorative; captions carry the meaning. */
  function curtainCall(id: EndingId): void {
    if (isReducedMotion() || !theatre) return;
    const layer = el('div', { className: `callfx callfx--${id}`, attrs: { 'aria-hidden': 'true' } });
    theatre.append(layer);
    const anims: Animation[] = [];
    const h = theatre.clientHeight;
    const n = id === 'empty' ? 1 : 34;
    for (let k = 0; k < n; k++) {
      const p = el('span', { className: 'callfx__bit' });
      layer.append(p);
      const x = 4 + Math.random() * 92;
      const drift = (Math.random() - 0.5) * 120;
      const delay = Math.random() * 1400;
      p.style.left = `${x}%`;
      if (id === 'ovation') {
        p.textContent = k % 5 === 0 ? 'BRAVO' : '';
        if (k % 5 === 0) p.classList.add('callfx__word');
        anims.push(p.animate([{ transform: 'translate(0, -40px) rotate(0)', opacity: 0 }, { opacity: 1, offset: 0.1 }, { transform: `translate(${drift}px, ${h * 1.05}px) rotate(${Math.random() * 720}deg)`, opacity: 0.9 }], { duration: 2600 + Math.random() * 1200, delay, easing: 'cubic-bezier(0.3, 0, 0.7, 1)', fill: 'forwards' }));
      } else if (id === 'riot') {
        p.style.top = '100%';
        anims.push(p.animate([{ transform: 'translate(0, 0) scale(1)', opacity: 1 }, { transform: `translate(${drift}px, -${h * 0.7}px) scale(0.8)`, offset: 0.55 }, { transform: `translate(${drift * 1.3}px, -${h * 0.48}px) scale(1.8, 0.5)`, opacity: 0.9 }], { duration: 1300, delay: delay * 1.6, easing: 'cubic-bezier(0.2, 0.6, 0.4, 1)', fill: 'forwards' }));
      } else {
        p.textContent = 'z';
        p.classList.add('callfx__word');
        p.style.left = '50%';
        anims.push(p.animate([{ transform: 'translate(0, 0)', opacity: 0 }, { opacity: 1, offset: 0.2 }, { transform: `translate(30px, -${h * 0.6}px)`, opacity: 0 }], { duration: 3800, iterations: 2, easing: 'ease-out' }));
      }
    }
    if (id === 'ovation') {
      anims.push(mainLeft.animate([{ transform: 'translateX(-101%)' }, { transform: 'translateX(0)', offset: 0.4 }, { transform: 'translateX(0)', offset: 0.6 }, { transform: 'translateX(-101%)' }], { duration: 2400, delay: 2200, easing: 'ease-in-out' }));
      anims.push(mainRight.animate([{ transform: 'translateX(101%)' }, { transform: 'translateX(0)', offset: 0.4 }, { transform: 'translateX(0)', offset: 0.6 }, { transform: 'translateX(101%)' }], { duration: 2400, delay: 2200, easing: 'ease-in-out' }));
      audience.react('applause');
    }
    void Promise.all(anims.map((a) => a.finished.catch(() => undefined))).then(() => window.setTimeout(() => layer.remove(), 1500));
  }
  exitBtn.addEventListener('click', () => ctx.onExit());

  function renderLines(lines: Line[]): string[] {
    const spoken = lines.map((l) => `${speakerName(l.speaker)}: ${t(l.text)}`);
    dialogue.replaceChildren(
      ...lines.map((l) =>
        el('p', { className: `line line--${l.speaker}` }, [el('strong', { className: 'line__speaker', text: speakerName(l.speaker) }), el('span', { text: ` ${t(l.text)}` })]),
      ),
    );
    return spoken;
  }

  function speakerName(id: string): string {
    if (id === 'critic') return 'The Critic';
    if (id === 'usher') return 'The Usher';
    return script.cast[id]?.name ?? id;
  }

  async function perform(key: string | undefined): Promise<void> {
    const anim = key ? script.animations[key] : undefined;
    if (!anim) return;
    const long = Stage.duration(anim) > SKIP_THRESHOLD_MS && !isReducedMotion();
    skipBtn.hidden = !long;
    root.classList.add('is-performing');
    await stage.perform(key);
    root.classList.remove('is-performing');
    if (long && document.activeElement === skipBtn) skipBtn.blur();
    skipBtn.hidden = true;
  }

  function renderChoices(act: Act, focusId?: string): void {
    choicesBox.replaceChildren(
      ...act.choices.map((c) => {
        const n = clicks.get(c.id) ?? 0;
        const btn = el('button', { className: `choice choice--${c.kind}${c.advances ? ' choice--advance' : ''}`, attrs: { type: 'button', 'data-choice': c.id } }, [
          el('span', { className: 'choice__kind', text: KIND_LABEL[c.kind] }),
          el('span', { className: 'choice__label', text: t(c.label) }),
          c.advances ? el('span', { className: 'choice__note', text: 'Moves the show on' }) : n > 0 ? el('span', { className: 'choice__note', text: `Tried ${n}×` }) : null,
        ]);
        btn.addEventListener('click', () => void choose(act, c));
        return btn;
      }),
    );
    const focus = focusId ? choicesBox.querySelector<HTMLElement>(`[data-choice="${focusId}"]`) : null;
    focus?.focus();
  }

  async function startAct(i: number): Promise<void> {
    actIndex = i;
    const act = script.acts[i];
    if (!act) return;
    actLabel.textContent = `Act ${i + 1} of 3 · ${t(act.title)}`;
    if (!isReducedMotion() && typeof actLabel.animate === 'function') {
      actLabel.animate([{ transform: 'perspective(400px) rotateX(90deg)' }, { transform: 'perspective(400px) rotateX(-12deg)', offset: 0.7 }, { transform: 'none' }], { duration: 560, easing: 'ease-out' });
    }
    const spoken = renderLines(act.lines);
    caption(t(act.setting), spoken);
    choicesBox.replaceChildren();
    busy = true;
    await houseCurtain(`Act ${['I', 'II', 'III'][i] ?? i + 1}`, i === 0);
    await perform(act.animation);
    busy = false;
    renderChoices(act);
    // Deal the new act's cue cards in (decorative; CSS ignores it with motion off).
    choicesBox.classList.add('is-dealing');
    window.setTimeout(() => choicesBox.classList.remove('is-dealing'), 700);
    if (i > 0 || ctx.focusOnStart !== false) heading.focus({ preventScroll: true });
  }

  async function choose(act: Act, choice: Choice): Promise<void> {
    if (busy) return;
    busy = true;
    playSound('click');
    const n = (clicks.get(choice.id) ?? 0) + 1;
    clicks.set(choice.id, n);
    const outcome: Outcome = choice.advances ? choice.outcomes[0] : (choice.outcomes[Math.min(n, choice.outcomes.length) - 1] ?? choice.outcomes[0]);

    choicesBox.querySelectorAll('button').forEach((b) => b.setAttribute('aria-disabled', 'true'));
    const spoken = renderLines(outcome.lines ?? []);
    caption(t(outcome.caption), spoken);
    await perform(outcome.animation);

    mood = clampMood(mood + outcome.mood);
    audience.react(outcome.audience);
    audience.update(mood);
    if (outcome.review && recordReview(script.genre, t(outcome.review))) newReviews.push(t(outcome.review));
    busy = false;

    if (choice.advances) {
      if (actIndex < 2) await startAct(actIndex + 1);
      else await finale();
    } else {
      renderChoices(act, choice.id);
    }
  }

  async function finale(): Promise<void> {
    const id = endingFor(mood);
    const ending = script.endings[id];
    actLabel.textContent = `Curtain · ${ending.title}`;
    choicesBox.replaceChildren();
    const spoken = renderLines(ending.lines);
    caption(t(ending.caption), spoken);
    busy = true;
    await perform(ending.animation);
    busy = false;
    audience.react(ending.audience);
    curtainCall(id);
    ctx.onEnding?.(id);

    const usher = el('p', { className: 'line line--usher' }, [
      el('strong', { className: 'line__speaker', text: 'The Usher' }),
      el('span', { text: ' Fine. The page you wanted still isn’t here. You probably meant ' }),
      el('a', { text: ctx.suggestion.label, attrs: { href: ctx.suggestion.path } }),
      el('span', { text: '. Don’t tell anyone I helped.' }),
    ]);
    const reviews = newReviews.length
      ? el('div', { className: 'play__reviews' }, [
          el('h3', { text: `The Critic wrote ${newReviews.length} new Bad Review${newReviews.length === 1 ? '' : 's'}` }),
          el('ul', {}, newReviews.map((r) => el('li', { text: r }))),
        ])
      : null;
    const replay = el('button', { className: 'btn btn--accent', text: 'Perform it again', attrs: { type: 'button' } });
    replay.addEventListener('click', () => {
      handle.destroy();
      Object.assign(handle, mountPlay(host, script, ctx));
    });
    const back = el('button', { className: 'btn', text: 'Back to the hallway', attrs: { type: 'button' } });
    back.addEventListener('click', () => ctx.onExit());
    const endHeading = el('h3', { className: 'play__ending', text: ending.title, attrs: { tabindex: '-1' } });
    const card = el('div', { className: 'play__curtain' }, [endHeading, usher, reviews, el('div', { className: 'play__actions' }, [replay, back])]);
    panel.append(card);
    endHeading.focus();
    if (!isReducedMotion() && typeof card.animate === 'function') {
      // Peak-end: the verdict drops in like a sign on a rope, then the reviews are pinned up one by one.
      // Transform only, so contrast and focus are unaffected.
      card.style.transformOrigin = '50% 0';
      card.animate(
        [{ transform: 'translateY(-46px) rotate(-3deg)' }, { transform: 'translateY(6px) rotate(1.5deg)', offset: 0.55 }, { transform: 'translateY(-2px) rotate(-0.6deg)', offset: 0.8 }, { transform: 'none' }],
        { duration: 820, easing: 'ease-out' },
      );
      endHeading.animate([{ transform: 'scale(1.35)' }, { transform: 'scale(0.96)', offset: 0.6 }, { transform: 'none' }], { duration: 620, delay: 260, easing: 'ease-out', fill: 'backwards' });
      card.querySelectorAll<HTMLElement>('.play__reviews li').forEach((li, i) => {
        li.animate([{ transform: 'translateX(-14px) rotate(-2deg)' }, { transform: 'none' }], { duration: 380, delay: 520 + Math.min(i, 6) * 60, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'backwards' });
      });
    }
  }

  const handle: PlayHandle = {
    destroy() {
      stage.skip();
      root.remove();
    },
  };
  void startAct(0);
  return handle;
}
