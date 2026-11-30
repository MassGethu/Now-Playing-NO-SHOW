import { svg } from './svg.ts';

/** The one ghost design shared by the hallway and every play. Sheet-shaped, no limbs. */
export const EXPRESSIONS = ['neutral', 'smug', 'panicked', 'offended', 'fake-dead', 'asleep'] as const;
export type Expression = (typeof EXPRESSIONS)[number];

export interface GhostOptions {
  expression?: Expression;
  /** Optional costume accessory drawn on top of the sheet. */
  accessory?: 'none' | 'bowtie' | 'cap' | 'top-hat' | 'monocle' | 'chef-hat' | 'wig' | 'mask';
  /** Sheet colour token. Defaults to bone. */
  tone?: 'bone' | 'phosphor' | 'dim';
  title?: string;
  /**
   * Start "at rest": translucent sheet, faint phosphor glow, slow flicker and
   * hollow dark eyes. The cartoon face and accessory only appear while awake
   * (setAwake(true)), i.e. during reactions and gags. Default false.
   */
  rest?: boolean;
}

const TONE: Record<NonNullable<GhostOptions['tone']>, string> = {
  bone: 'var(--bone)',
  phosphor: 'var(--phosphor)',
  dim: 'var(--bone-dim)',
};

const SHEET =
  'M50 6 C24 6 12 28 12 52 L12 104 Q19 96 25 104 Q31 112 37 104 Q43 96 50 104 Q57 112 63 104 Q69 96 75 104 Q81 112 88 104 L88 52 C88 28 76 6 50 6 Z';

/** Faces are drawn in a 100x120 box, eyes around y=48, mouth around y=70. */
function face(expr: Expression): SVGElement[] {
  const ink = { fill: 'var(--ink-black)' };
  const stroke = { fill: 'none', stroke: 'var(--ink-black)', 'stroke-width': 4, 'stroke-linecap': 'round' };
  switch (expr) {
    case 'neutral':
      return [svg('ellipse', { cx: 37, cy: 48, rx: 6, ry: 8, ...ink }), svg('ellipse', { cx: 63, cy: 48, rx: 6, ry: 8, ...ink }), svg('ellipse', { cx: 50, cy: 72, rx: 7, ry: 5, ...ink })];
    case 'smug':
      return [
        svg('path', { d: 'M30 48 Q37 43 44 48', ...stroke }),
        svg('path', { d: 'M56 48 Q63 43 70 48', ...stroke }),
        svg('path', { d: 'M38 68 Q52 78 64 64', ...stroke }),
      ];
    case 'panicked':
      return [
        svg('circle', { cx: 36, cy: 46, r: 9, ...ink }), svg('circle', { cx: 64, cy: 46, r: 9, ...ink }),
        svg('circle', { cx: 38, cy: 44, r: 3, fill: 'var(--bone)' }), svg('circle', { cx: 66, cy: 44, r: 3, fill: 'var(--bone)' }),
        svg('ellipse', { cx: 50, cy: 76, rx: 9, ry: 12, ...ink }),
      ];
    case 'offended':
      return [
        svg('path', { d: 'M28 38 L44 44', ...stroke }), svg('path', { d: 'M72 38 L56 44', ...stroke }),
        svg('ellipse', { cx: 37, cy: 51, rx: 5, ry: 5, ...ink }), svg('ellipse', { cx: 63, cy: 51, rx: 5, ry: 5, ...ink }),
        svg('path', { d: 'M40 74 Q50 66 60 74', ...stroke }),
      ];
    case 'fake-dead':
      return [
        svg('path', { d: 'M31 42 L43 54 M43 42 L31 54', ...stroke }),
        svg('path', { d: 'M57 42 L69 54 M69 42 L57 54', ...stroke }),
        svg('path', { d: 'M40 72 L60 72', ...stroke }),
        svg('path', { d: 'M58 72 Q62 82 56 84', fill: 'none', stroke: 'var(--curtain-red)', 'stroke-width': 4, 'stroke-linecap': 'round' }),
      ];
    case 'asleep':
      return [
        svg('path', { d: 'M30 49 Q37 54 44 49', ...stroke }), svg('path', { d: 'M56 49 Q63 54 70 49', ...stroke }),
        svg('ellipse', { cx: 50, cy: 72, rx: 4, ry: 3, ...ink }),
      ];
  }
}

/** Hollow eyes for a ghost at rest: dark, slightly drooping sockets, no mouth. */
function hollow(): SVGElement[] {
  const socket = { fill: 'var(--ink-deep)' };
  return [
    svg('path', { d: 'M29 44 Q37 36 45 44 Q45 56 37 58 Q29 56 29 44 Z', ...socket }),
    svg('path', { d: 'M55 44 Q63 36 71 44 Q71 56 63 58 Q55 56 55 44 Z', ...socket }),
    svg('path', { d: 'M44 74 Q50 70 56 74', fill: 'none', stroke: 'var(--ink-deep)', 'stroke-width': 3, 'stroke-linecap': 'round', opacity: 0.6 }),
  ];
}

function accessory(kind: NonNullable<GhostOptions['accessory']>): SVGElement[] {
  const red = 'var(--curtain-red)';
  const ink = 'var(--ink-black)';
  switch (kind) {
    case 'none': return [];
    case 'bowtie': return [svg('path', { d: 'M40 88 L50 93 L40 98 Z M60 88 L50 93 L60 98 Z', fill: red }), svg('circle', { cx: 50, cy: 93, r: 3, fill: red })];
    case 'cap': return [svg('path', { d: 'M24 26 Q50 4 76 26 L76 30 L24 30 Z', fill: red }), svg('rect', { x: 20, y: 28, width: 46, height: 5, rx: 2, fill: ink })];
    case 'top-hat': return [svg('rect', { x: 34, y: -16, width: 32, height: 28, rx: 2, fill: ink }), svg('rect', { x: 24, y: 10, width: 52, height: 6, rx: 3, fill: ink }), svg('rect', { x: 34, y: 2, width: 32, height: 5, fill: red })];
    case 'monocle': return [svg('circle', { cx: 63, cy: 48, r: 11, fill: 'none', stroke: 'var(--bulb-warm)', 'stroke-width': 2.5 }), svg('path', { d: 'M74 50 Q80 70 74 86', fill: 'none', stroke: 'var(--bulb-warm)', 'stroke-width': 1.5 })];
    case 'chef-hat': return [svg('path', { d: 'M30 20 Q24 2 40 4 Q50 -8 60 4 Q76 2 70 20 Z', fill: 'var(--bone)', stroke: ink, 'stroke-width': 2 }), svg('rect', { x: 32, y: 16, width: 36, height: 8, fill: 'var(--bone)', stroke: ink, 'stroke-width': 2 })];
    case 'wig': return [svg('path', { d: 'M18 40 Q14 8 50 6 Q86 8 82 40 Q78 22 66 20 Q60 30 50 18 Q40 30 34 20 Q22 22 18 40 Z', fill: 'var(--bone-dim)', stroke: ink, 'stroke-width': 2 })];
    case 'mask': return [svg('path', { d: 'M24 40 Q50 32 76 40 L74 56 Q62 60 52 52 L48 52 Q38 60 26 56 Z', fill: ink })];
  }
}

export interface GhostHandle {
  el: SVGGElement;
  setExpression(expr: Expression): void;
  readonly expression: Expression;
  /** Wake (cartoon face + accessory) or return to rest (hollow eyes). */
  setAwake(awake: boolean): void;
  readonly awake: boolean;
}

/**
 * Build a ghost as an SVG <g> in a 100x120 coordinate box.
 * Position it with a transform on a parent group, not on the returned element,
 * so animations (squash, drift) can use the element's own transform.
 */
export function createGhost(opts: GhostOptions = {}): GhostHandle {
  let current: Expression = opts.expression ?? 'neutral';
  const body = svg('g', { class: 'ghost__body' });
  const sheet = svg('path', { d: SHEET, fill: TONE[opts.tone ?? 'bone'], class: 'ghost__sheet' });
  const faceGroup = svg('g', { class: 'ghost__face' }, face(current));
  const hollowGroup = svg('g', { class: 'ghost__hollow' }, hollow());
  const accGroup = svg('g', { class: 'ghost__acc' }, accessory(opts.accessory ?? 'none'));
  body.append(sheet, hollowGroup, faceGroup, accGroup);
  let awake = !opts.rest;
  const el = svg('g', { class: awake ? 'ghost' : 'ghost ghost--rest', 'data-expression': current }, [body]);
  if (opts.title) {
    const t = svg('title');
    t.textContent = opts.title;
    el.prepend(t);
  }
  return {
    el,
    get expression() { return current; },
    get awake() { return awake; },
    setAwake(next) {
      awake = next;
      el.classList.toggle('ghost--rest', !next);
    },
    setExpression(expr) {
      if (expr === current) return;
      current = expr;
      faceGroup.replaceChildren(...face(expr));
      el.setAttribute('data-expression', expr);
    },
  };
}

/** A standalone <svg> ghost, e.g. for the hallway usher or a site page. */
export function createGhostSvg(opts: GhostOptions & { size?: number } = {}): { svg: SVGSVGElement; ghost: GhostHandle } {
  const ghost = createGhost(opts);
  const root = svg('svg', { viewBox: '0 -20 100 140', width: opts.size ?? 100, height: ((opts.size ?? 100) * 140) / 100, class: 'ghost-svg' });
  if (opts.title) {
    root.setAttribute('role', 'img');
    root.setAttribute('aria-label', opts.title);
  } else {
    root.setAttribute('aria-hidden', 'true');
  }
  root.append(ghost.el);
  return { svg: root, ghost };
}
