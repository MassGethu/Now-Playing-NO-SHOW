import type { Genre } from '../engine/types.ts';
import { createGhost } from '../shared/ghost.ts';
import { svg } from '../shared/svg.ts';

/**
 * A looping glimpse of each play, seen through the door's keyhole. Hallway-owned
 * (plays stay pure data). Pure SVG; the loops are CSS animations in hallway.css,
 * so the global motion switch stops them.
 */
const INK = '#12090c';
const BONE = '#f1e6d6';
const WARM = '#ffd9a0';
const RED = '#ff5c61';
const WOOD = '#5c3424';
const DIM = '#b9ab9a';

function tinyGhost(x: number, y: number, scale: number, cls: string, accessory?: 'top-hat' | 'wig' | 'mask' | 'chef-hat'): SVGGElement {
  const g = svg('g', { transform: `translate(${x} ${y}) scale(${scale})` });
  const inner = svg('g', { class: cls });
  inner.append(createGhost({ expression: 'smug', accessory, rest: true }).el);
  g.append(inner);
  return g;
}

function scene(genre: Genre): SVGElement[] {
  switch (genre) {
    case 'musical':
      return [
        svg('polygon', { points: '16,0 24,0 34,60 6,60', fill: WARM, 'fill-opacity': 0.22, class: 'kh-spot' }),
        tinyGhost(9, 22, 0.22, 'kh-bob', 'top-hat'),
        svg('g', { class: 'kh-note' }, [svg('circle', { cx: 29, cy: 30, r: 2, fill: WARM }), svg('path', { d: 'M31 30 V22', stroke: WARM, 'stroke-width': 1.2 })]),
      ];
    case 'courtroom':
      return [
        svg('rect', { x: 4, y: 36, width: 32, height: 16, fill: WOOD }),
        tinyGhost(11, 14, 0.2, 'kh-bob', 'wig'),
        svg('g', { class: 'kh-gavel' }, [
          svg('rect', { x: 26, y: 28, width: 9, height: 5, rx: 1, fill: DIM }),
          svg('path', { d: 'M30 33 L30 42', stroke: DIM, 'stroke-width': 1.6 }),
        ]),
      ];
    case 'heist':
      return [
        svg('circle', { cx: 20, cy: 30, r: 13, fill: DIM }),
        svg('circle', { cx: 20, cy: 30, r: 9, fill: INK }),
        svg('g', { class: 'kh-dial' }, [svg('circle', { cx: 20, cy: 30, r: 5, fill: DIM }), svg('path', { d: 'M20 25 V28', stroke: INK, 'stroke-width': 1.5 })]),
        svg('path', { d: 'M0 14 L40 22 M0 44 L40 38', stroke: RED, 'stroke-width': 0.8, class: 'kh-laser' }),
      ];
    case 'cooking':
      return [
        svg('path', { d: 'M6 44 h28 l-3 6 h-22 z', fill: DIM }),
        svg('g', { class: 'kh-steam' }, [
          svg('circle', { cx: 15, cy: 38, r: 3, fill: BONE, 'fill-opacity': 0.7 }),
          svg('circle', { cx: 22, cy: 36, r: 2.5, fill: BONE, 'fill-opacity': 0.6 }),
          svg('circle', { cx: 27, cy: 39, r: 2, fill: BONE, 'fill-opacity': 0.5 }),
        ]),
        tinyGhost(13, 8, 0.18, 'kh-bob', 'chef-hat'),
      ];
  }
}

/** A keyhole-shaped window (40×56 units) showing a looping glimpse of the play. */
export function keyhole(genre: Genre): SVGSVGElement {
  const id = `kh-clip-${genre}`;
  const root = svg('svg', { viewBox: '0 0 40 56', class: `keyhole keyhole--${genre}`, 'aria-hidden': 'true', focusable: 'false' });
  const clip = svg('clipPath', { id }, [
    svg('circle', { cx: 20, cy: 18, r: 14 }),
    svg('polygon', { points: '12,26 28,26 34,54 6,54' }),
  ]);
  const content = svg('g', { 'clip-path': `url(#${id})` }, [svg('rect', { width: 40, height: 56, fill: INK }), ...scene(genre)]);
  const rim = svg('g', { fill: 'none', stroke: WARM, 'stroke-opacity': 0.55, 'stroke-width': 1.2 }, [
    svg('path', { d: 'M12 26 A14 14 0 1 1 28 26 L34 54 L6 54 Z' }),
  ]);
  root.append(svg('defs', {}, [clip]), content, rim);
  return root;
}
