import { play as playSound } from '../engine/audio.ts';
import { caption } from '../engine/captions.ts';
import { isReducedMotion } from '../engine/motion.ts';
import { mountPlay, type PlayHandle } from '../engine/engine.ts';
import { allReviews } from '../engine/reviews.ts';
import { el, truncatePath } from '../engine/text.ts';
import type { Genre } from '../engine/types.ts';
import { createGhostSvg } from '../shared/ghost.ts';
import { svg } from '../shared/svg.ts';
import { startAmbient } from './ambient.ts';
import { assignDoors, GENRE_INFO, GENRES, type DoorInfo } from './doors.ts';
import { keyhole } from './keyholes.ts';
import { playIntro } from './intro.ts';
import { loneSeat, portrait, startIdleWatch } from './uncanny.ts';
import { ghostLightFound, markGhostLightFound, seatLabels, type Memory } from './memory.ts';
import { isPlayReady, loadPlay } from './registry.ts';
import type { Suggestion } from './suggest.ts';

interface HallwayOptions {
  host: HTMLElement;
  /** Full-viewport layer (below the house bar) for the intro sequence. */
  introHost: HTMLElement;
  path: string;
  memory: Memory;
  suggestion: Suggestion;
}

function usherLine(memory: Memory, s: Suggestion): string {
  const where = s.confident ? `You probably meant “${s.route.label}”.` : 'No idea what you meant. Try the home page.';
  if (memory.visits >= 3) return `Row Z, seat ${memory.visits}. Reserved for you, apparently. ${where} Again.`;
  if (memory.visits === 2) return `You again? Still not a page. ${where}`;
  return `Fine. ${where} Don’t tell anyone I helped. Or pick a door, I don’t care.`;
}

function buildDoor(door: DoorInfo, onOpen: (d: DoorInfo, btn: HTMLButtonElement) => void): HTMLElement {
  const ready = isPlayReady(door.genre);
  // The button's accessible name comes from its visible content (no aria-label),
  // so speech-input users can say exactly what they see.
  const shown = truncatePath(door.url, 28);
  const urlVisible = el('span', { className: 'marquee__url', text: shown });
  const urlFull = shown === door.url ? null : el('span', { className: 'visually-hidden', text: door.url });
  if (urlFull) urlVisible.setAttribute('aria-hidden', 'true');
  const marquee = el('span', { className: 'marquee' }, [
    el('span', { className: 'marquee__bulbs', attrs: { 'aria-hidden': 'true' } }),
    door.isVisitor ? el('span', { className: 'door__badge', text: 'Your page, in lights' }) : null,
    el('span', { className: 'visually-hidden', text: 'Enter ' }),
    el('span', { className: 'marquee__genre', text: door.label }),
    el('span', { className: 'visually-hidden', text: ': ' }),
    urlVisible,
    urlFull,
  ]);
  const btn = el('button', {
    className: `door door--${door.genre}${door.isVisitor ? ' door--visitor' : ''}${ready ? '' : ' door--rehearsal'}`,
    attrs: { type: 'button', 'data-genre': door.genre },
  }, [
    marquee,
    el('span', { className: 'door__frame', attrs: { 'aria-hidden': 'true' } }, [
      el('span', { className: 'door__inside' }),
      el('span', { className: 'door__leaf' }, [
        el('span', { className: 'door__panel' }),
        el('span', { className: 'door__keyhole' }, [keyhole(door.genre)]),
        el('span', { className: 'door__knob' }),
      ]),
      el('span', { className: 'door__spill' }),
    ]),
    el('span', { className: 'door__hint', text: ready ? GENRE_INFO[door.genre].hint : 'Rehearsal in progress' }),
  ]);
  btn.addEventListener('click', () => onOpen(door, btn));
  return el('li', { className: `doors__item${door.isVisitor ? ' doors__item--visitor' : ''}` }, [
    door.isVisitor ? el('span', { className: 'spotlight', attrs: { 'aria-hidden': 'true' } }, [el('span', { className: 'motes' })]) : null,
    btn,
  ]);
}

function ghostLight(onToggle: (btn: HTMLButtonElement) => void): HTMLElement {
  const art = svg('svg', { viewBox: '0 0 60 160', class: 'ghost-light__art', 'aria-hidden': 'true' }, [
    svg('circle', { cx: 30, cy: 26, r: 26, class: 'ghost-light__halo' }),
    svg('path', { d: 'M18 14 Q30 -2 42 14 L42 36 L18 36 Z', class: 'ghost-light__cage' }),
    svg('circle', { cx: 30, cy: 24, r: 9, class: 'ghost-light__bulb' }),
    svg('rect', { x: 28, y: 36, width: 4, height: 100, class: 'ghost-light__pole' }),
    svg('path', { d: 'M12 156 L30 134 L48 156 Z', class: 'ghost-light__base' }),
  ]);
  // Deliberately understated: a focusable lamp, not an advertised feature.
  const btn = el('button', { className: 'ghost-light', attrs: { type: 'button', 'aria-label': 'Ghost light', 'aria-pressed': 'false' } }, [art]);
  btn.addEventListener('click', () => onToggle(btn));
  return btn;
}

function secretScene(): HTMLElement {
  const stage = svg('svg', { viewBox: '0 0 320 140', class: 'secret__svg', role: 'img', 'aria-label': 'Three glowing ghosts waltz slowly in the dark. One bows.' });
  ['a', 'b', 'c'].forEach((k, i) => {
    const { ghost } = createGhostSvg({ tone: 'phosphor', expression: i === 1 ? 'smug' : 'asleep', rest: true });
    const g = svg('g', { transform: `translate(${40 + i * 90} 10) scale(0.85)`, class: `secret__ghost secret__ghost--${k}` });
    g.append(ghost.el);
    stage.append(g);
  });
  return el('div', { className: 'secret', attrs: { hidden: '' } }, [
    el('p', { className: 'secret__title', text: 'Lights out. The real residents are on.' }),
    stage,
    el('p', { className: 'secret__text', text: 'No script, no audience, no missing page. Just the ghosts who actually live here, waltzing slowly where the actors stood. The smallest one bows to you, then pretends it didn’t.' }),
  ]);
}

function reviewsWall(): HTMLElement {
  const details = el('details', { className: 'reviews-wall' });
  const summary = el('summary');
  const list = el('ul', { className: 'reviews-wall__list' });
  const render = () => {
    const all = allReviews();
    const items = Object.entries(all).flatMap(([genre, rs]) => rs.map((r) => ({ genre: genre as Genre, r })));
    summary.textContent = `The Critic’s wall of Bad Reviews (${items.length})`;
    list.replaceChildren(
      ...(items.length
        ? items.map(({ genre, r }) => el('li', {}, [el('span', { className: 'reviews-wall__genre', text: GENRE_INFO[genre]?.label ?? genre }), el('span', { text: ` ${r}` })]))
        : [el('li', { text: 'Nothing yet. The Critic is sharpening a pencil.' })]),
    );
  };
  render();
  details.append(summary, list);
  details.addEventListener('toggle', render);
  return details;
}

function rehearsal(door: DoorInfo, onBack: () => void): HTMLElement {
  const art = svg('svg', { viewBox: '0 0 320 150', class: 'rehearsal__svg', role: 'img', 'aria-label': 'Through a small window: three ghosts rehearse. One holds the script upside down, one is asleep, one is arguing with a ladder.' });
  const faces = ['offended', 'asleep', 'panicked'] as const;
  faces.forEach((expression, i) => {
    const g = svg('g', { transform: `translate(${30 + i * 95} 12) scale(0.9)`, class: `rehearsal__ghost rehearsal__ghost--${i}` });
    g.append(createGhostSvg({ expression, accessory: i === 0 ? 'top-hat' : 'none' }).ghost.el);
    art.append(g);
  });
  art.append(svg('rect', { x: 34, y: 84, width: 40, height: 28, rx: 2, class: 'rehearsal__script', transform: 'rotate(180 54 98)' }));
  const back = el('button', { className: 'btn', text: 'Back to the hallway', attrs: { type: 'button' } });
  back.addEventListener('click', onBack);
  const heading = el('h2', { text: `Rehearsal in progress: ${door.label}`, attrs: { tabindex: '-1' } });
  return el('section', { className: 'rehearsal', attrs: { 'aria-label': 'Rehearsal in progress' } }, [
    heading,
    el('p', { text: `This show isn’t ready yet. Through the little window you can see the cast rehearsing “${door.url}”. It is going about as well as you would expect.` }),
    art,
    back,
  ]);
}

export function mountHallway({ host, introHost, path, memory, suggestion }: HallwayOptions): void {
  const ready = GENRES.filter(isPlayReady);
  const doors = assignDoors(path, ready);
  const scene = el('div', { className: 'hallway__scene' });
  const view = el('div', { className: 'hallway__view' });
  let play: PlayHandle | null = null;
  let lastDoor: HTMLButtonElement | null = null;
  let stopAmbient: (() => void) | null = null;

  const usher = createGhostSvg({ expression: memory.visits >= 2 ? 'offended' : 'smug', accessory: 'cap', size: 88, rest: true });
  usher.svg.classList.add('ghost--drift', 'usher__ghost');
  const usherText = el('span', { text: usherLine(memory, suggestion) });
  const usherSays = el('p', { className: 'usher__line' }, [el('strong', { text: 'The Usher: ' }), usherText]);
  // The reaper's scythe: only shown while the usher is herding someone to a door (decorative).
  const scythe = svg('svg', { viewBox: '0 0 60 120', class: 'usher__scythe', 'aria-hidden': 'true' }, [
    svg('path', { d: 'M34 8 L30 116', class: 'usher__scythe-staff' }),
    svg('path', { d: 'M34 10 C18 4 4 10 0 26 C10 16 22 14 33 18 Z', class: 'usher__scythe-blade' }),
  ]);
  const usherLink = el('a', { className: 'usher__link', text: `Take me to ${suggestion.route.label}`, attrs: { href: suggestion.route.path } });

  const doorList = el('ul', { className: 'doors', attrs: { 'aria-label': 'Four doors, four shows' } }, doors.map((d) => buildDoor(d, open)));
  const secret = secretScene();

  const usherBox = el('div', { className: 'usher' }, [el('div', { className: 'usher__figure' }, [usher.svg, scythe]), el('div', { className: 'usher__bubble' }, [usherSays, usherLink])]);
  // Eerie at rest, ridiculous when touched: the usher only pulls a face when you engage.
  const wakeUsher = (on: boolean) => () => usher.ghost.setAwake(on);
  usherBox.addEventListener('pointerenter', wakeUsher(true));
  usherBox.addEventListener('pointerleave', wakeUsher(false));
  usherBox.addEventListener('focusin', wakeUsher(true));
  usherBox.addEventListener('focusout', wakeUsher(false));
  const painting = portrait();
  const opened = new Set<string>();

  scene.append(
    el('div', { className: 'hallway__fog', attrs: { 'aria-hidden': 'true' } }, [el('span'), el('span')]),
    painting.el,
    el('div', { className: 'hallway__gallery', attrs: { 'aria-hidden': 'true' } }),
    usherBox,
    doorList,
    el('div', { className: 'hallway__end' }, [loneSeat(), ghostLight(toggleLight), el('span', { className: 'exit-sign', attrs: { 'aria-hidden': 'true' }, text: 'EXIT' })]),
    el('div', { className: 'hallway__footlights', attrs: { 'aria-hidden': 'true' } }),
    secret,
  );
  view.append(scene, reviewsWall());
  host.append(view);
  stopAmbient = startAmbient(scene);
  startIdleWatch();

  // Every lost visitor gets pushed into their own show: the giant ghost-404
  // intro, the usher's shove, the fall down the pipe, then the theatre.
  // Skippable at any moment; with motion off it goes straight to the show.
  const mine = doors.find((d) => d.isVisitor);
  const mineBtn = scene.querySelector<HTMLButtonElement>(`.door[data-genre="${mine?.genre ?? ''}"]`);
  // Followed a link here? You were expecting a page, so you're getting a show:
  // the hallway holds for a beat, then the usher shoves you through your door.
  // Typed a lost address yourself? Then you choose: the pipe dumps you in the
  // hallway and the usher looms like a reaper until you pick a door.
  const cameByLink = document.referrer !== '';
  let shoveTimer = 0;
  if (mine && mineBtn && isPlayReady(mine.genre)) {
    // Warm the play's code during the intro so the hand-off never flashes an empty frame.
    if (cameByLink) void loadPlay(mine.genre).catch(() => null);
    document.documentElement.dataset.intro = 'on';
    playIntro({
      host: introHost,
      path,
      genreLabel: mine.label,
      mode: cameByLink ? 'push' : 'pick',
      onDone: () => {
        delete document.documentElement.dataset.intro;
        arrive();
        if (cameByLink) shoveInto(mine, mineBtn);
        else herd();
      },
    });
  }

  /** Fade the hallway up out of the dark after the intro irises out. */
  function arrive(): void {
    if (isReducedMotion()) return;
    scene.animate([{ opacity: 0, transform: 'scale(1.06)', filter: 'brightness(0.3)' }, { opacity: 1, transform: 'none', filter: 'none' }], { duration: 650, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' });
  }

  /** Link arrivals: a beat in the hallway, then the usher shoves you through your own door. */
  function shoveInto(door: DoorInfo, btn: HTMLButtonElement): void {
    if (isReducedMotion()) {
      void open(door, btn, false, false);
      return;
    }
    usherBox.classList.add('usher--reaper');
    btn.classList.add('door--chosen');
    usher.ghost.setAwake(true);
    usher.ghost.setExpression('smug');
    usherText.textContent = 'Oh no you don’t. Now you’re doomed. In you go.';
    caption(`The usher is waiting in the hallway and steers you to the door for ${door.label}.`, ['The Usher: Oh no you don’t. Now you’re doomed. In you go.']);
    const ur = usherBox.querySelector('.usher__figure')?.getBoundingClientRect();
    const br = btn.getBoundingClientRect();
    if (ur) {
      const dx = br.left + br.width / 2 - (ur.left + ur.width / 2);
      const dy = br.top + br.height * 0.4 - (ur.top + ur.height / 2);
      usherBox.querySelector('.usher__figure')?.animate(
        [
          { transform: 'none' },
          { transform: 'translate(-10px, -4px) rotate(-6deg) scale(1.05, 0.95)', offset: 0.35 },
          { transform: `translate(${dx * 0.7}px, ${dy * 0.7}px) rotate(10deg)`, offset: 0.8 },
          { transform: `translate(${dx * 0.62}px, ${dy * 0.62}px) rotate(4deg)` },
        ],
        { duration: 900, delay: 700, easing: 'cubic-bezier(0.45, 0, 0.55, 1)', fill: 'forwards' },
      );
    }
    shoveTimer = window.setTimeout(() => void open(door, btn, false, true), 1500);
  }

  /** Typed arrivals: stop in the hallway; the usher looms like a reaper and points at the doors. */
  function herd(): void {
    scene.classList.add('is-choosing');
    usherBox.classList.add('usher--reaper');
    usherText.textContent = 'Move along, little lost thing. Pick a door. Any door. They all end badly.';
    caption('The usher looms in front of the four doors like a reaper with a lantern, and points.', ['The Usher: Move along. Pick a door. Any door. They all end badly.']);
  }

  function showHallway(): void {
    for (const a of usherBox.querySelector('.usher__figure')?.getAnimations() ?? []) a.cancel();
    usher.ghost.setAwake(false);
    usherText.textContent = usherLine(memory, suggestion);
    play?.destroy();
    play = null;
    view.replaceChildren(scene, reviewsWall());
    stopAmbient?.();
    stopAmbient = startAmbient(scene);
    // A door you never opened is now ajar. Nobody will mention it.
    const unopened = Array.from(scene.querySelectorAll<HTMLElement>('.door')).filter((d) => !opened.has(d.dataset.genre ?? '') && !d.classList.contains('door--ajar'));
    unopened[Math.floor(Math.random() * unopened.length)]?.classList.add('door--ajar');
    caption('You are back in the hallway. The doors creak politely.');
    lastDoor?.focus();
    if (!isReducedMotion()) {
      // Pull back out of the dark, as if stepping out of the auditorium.
      scene.animate(
        [{ transform: 'scale(1.12)', opacity: 0, filter: 'brightness(0.2)' }, { transform: 'scale(1)', opacity: 1, filter: 'brightness(1)' }],
        { duration: 700, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
      );
    }
  }

  /** Walk through a door: it swings wide, light floods out, the hallway pushes in and goes dark. */
  async function walkThrough(btn: HTMLButtonElement): Promise<void> {
    if (isReducedMotion() || !scene.isConnected) return;
    const leaf = btn.querySelector<HTMLElement>('.door__leaf');
    const spill = btn.querySelector<HTMLElement>('.door__spill');
    const sr = scene.getBoundingClientRect();
    const br = btn.getBoundingClientRect();
    const ox = ((br.left + br.width / 2 - sr.left) / sr.width) * 100;
    const oy = ((br.top + br.height * 0.6 - sr.top) / sr.height) * 100;
    playSound('creak');
    const anims: Animation[] = [];
    if (leaf) anims.push(leaf.animate([{ transform: 'perspective(500px) rotateY(-34deg)' }, { transform: 'perspective(500px) rotateY(-96deg)' }], { duration: 450, easing: 'cubic-bezier(0.7, 0, 0.84, 0)', fill: 'forwards' }));
    if (spill) anims.push(spill.animate([{ opacity: 0.7, transform: 'scaleY(1)' }, { opacity: 1, transform: 'scaleY(3)' }], { duration: 450, fill: 'forwards' }));
    anims.push(
      scene.animate(
        [
          { transformOrigin: `${ox}% ${oy}%`, transform: 'scale(1)', filter: 'brightness(1)' },
          { transformOrigin: `${ox}% ${oy}%`, transform: 'scale(1.06)', filter: 'brightness(1.15)', offset: 0.45 },
          { transformOrigin: `${ox}% ${oy}%`, transform: 'scale(2.6)', filter: 'brightness(0)' },
        ],
        { duration: 820, easing: 'cubic-bezier(0.7, 0, 0.84, 0)' },
      ),
    );
    await Promise.all(anims.map((a) => a.finished.catch(() => undefined)));
    for (const a of anims) a.cancel();
  }

  async function open(door: DoorInfo, btn: HTMLButtonElement, byUser = true, walk = byUser): Promise<void> {
    window.clearTimeout(shoveTimer);
    scene.classList.remove('is-choosing');
    usherBox.classList.remove('usher--reaper');
    for (const d of scene.querySelectorAll('.door--chosen')) d.classList.remove('door--chosen');
    lastDoor = btn;
    opened.add(door.genre);
    btn.classList.remove('door--ajar');
    playSound('click');
    if (!isPlayReady(door.genre)) {
      stopAmbient?.();
      view.replaceChildren(rehearsal(door, showHallway));
      caption(`Rehearsal in progress for ${door.label}. Someone is holding the script upside down.`);
      view.querySelector<HTMLElement>('h2')?.focus();
      return;
    }
    btn.setAttribute('aria-busy', 'true');
    const [script] = await Promise.all([loadPlay(door.genre).catch(() => null), walk ? walkThrough(btn) : Promise.resolve()]);
    btn.removeAttribute('aria-busy');
    stopAmbient?.();
    if (!script) {
      view.replaceChildren(rehearsal(door, showHallway));
      return;
    }
    const playHost = el('div', { className: 'hallway__play' });
    view.replaceChildren(playHost);
    play = mountPlay(playHost, script, {
      url: door.url,
      seatLabels: seatLabels(memory),
      suggestion: { path: suggestion.route.path, label: suggestion.route.label },
      onExit: showHallway,
      focusOnStart: byUser,
    });
    if (byUser) playHost.scrollIntoView({ block: 'start' });
  }

  function toggleLight(btn: HTMLButtonElement): void {
    const out = document.documentElement.dataset.lights !== 'out';
    document.documentElement.dataset.lights = out ? 'out' : 'on';
    btn.setAttribute('aria-pressed', String(out));
    secret.hidden = !out;
    playSound(out ? 'chord' : 'click');
    if (out) {
      const first = !ghostLightFound();
      markGhostLightFound();
      caption(
        `The ghost light goes out. In the dark, the theatre’s real residents drift onto the empty stage and waltz, very slowly. ${first ? 'You found the secret show.' : 'They remember you.'} Press the ghost light again to switch it back on.`,
      );
    } else {
      caption('The ghost light flickers back on. The residents scatter, pretending nothing happened.');
    }
  }
}
