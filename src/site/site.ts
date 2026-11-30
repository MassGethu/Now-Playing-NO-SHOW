import '../shared/base.css';
import '../shared/ghost.css';
import './site.css';
import { createGhostSvg, EXPRESSIONS, type Expression, type GhostOptions } from '../shared/ghost.ts';

/*
 * The lobby of the Ghost Light Theatre. Decorative ghosts are placed into
 * [data-ghost] slots. They rest (translucent, hollow-eyed) and only pull a face
 * while you hover or focus the nearest [data-wake] area: eerie at rest,
 * ridiculous when touched. All motion is CSS, so prefers-reduced-motion stops it.
 */
const ACCESSORIES = ['none', 'bowtie', 'cap', 'top-hat', 'monocle', 'chef-hat', 'wig', 'mask'] as const;
type Accessory = NonNullable<GhostOptions['accessory']>;
const TONES = ['bone', 'phosphor', 'dim'] as const;
type Tone = NonNullable<GhostOptions['tone']>;

const isExpression = (v: string | undefined): v is Expression => !!v && (EXPRESSIONS as readonly string[]).includes(v);
const isAccessory = (v: string | undefined): v is Accessory => !!v && (ACCESSORIES as readonly string[]).includes(v);
const isTone = (v: string | undefined): v is Tone => !!v && (TONES as readonly string[]).includes(v);

for (const slot of document.querySelectorAll<HTMLElement>('[data-ghost]')) {
  const { expr, acc, tone, size } = slot.dataset;
  const { svg, ghost } = createGhostSvg({
    expression: isExpression(expr) ? expr : 'smug',
    accessory: isAccessory(acc) ? acc : 'none',
    tone: isTone(tone) ? tone : 'bone',
    size: Number(size) || 90,
    rest: true,
  });
  svg.classList.add('ghost--drift');
  slot.append(svg);
  const area = slot.closest<HTMLElement>('[data-wake]') ?? slot;
  area.addEventListener('pointerenter', () => ghost.setAwake(true));
  area.addEventListener('pointerleave', () => ghost.setAwake(false));
  area.addEventListener('focusin', () => ghost.setAwake(true));
  area.addEventListener('focusout', () => ghost.setAwake(false));
}

// "Get lost →" goes somewhere different each visit. The HTML default (/ghost) works without JS.
const LOST = ['/ghost', '/about-usss', '/backstage/secret', '/deep/lost/page', '/tickets/row-z', '/understudy'];
const cta = document.getElementById('get-lost') as HTMLAnchorElement | null;
const hint = document.getElementById('get-lost-path');
if (cta) {
  const path = LOST[Math.floor(Math.random() * LOST.length)] ?? '/ghost';
  cta.href = path;
  if (hint) hint.textContent = path;
}
