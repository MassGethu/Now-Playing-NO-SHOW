import '../shared/base.css';
import '../shared/ghost.css';
import './site.css';
import { createGhostSvg } from '../shared/ghost.ts';

// Decorative ghost on the real pages; purely presentational.
const slot = document.querySelector<HTMLElement>('[data-ghost-slot]');
if (slot) {
  const { svg } = createGhostSvg({ expression: 'smug', accessory: 'top-hat', size: 96 });
  svg.classList.add('ghost--drift');
  slot.append(svg);
}
