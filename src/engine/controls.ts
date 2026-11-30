import { isSoundOn, onSoundChange, setSound } from './audio.ts';
import { isReducedMotion, onMotionChange, setReducedMotion } from './motion.ts';

/**
 * Wire the persistent house controls that live in the page header:
 * <button data-control="sound"> and <button data-control="motion">.
 * Both are real toggle buttons (aria-pressed) and keep their visible text in sync.
 */
export function initControls(root: ParentNode = document): void {
  const sound = root.querySelector<HTMLButtonElement>('[data-control="sound"]');
  const motion = root.querySelector<HTMLButtonElement>('[data-control="motion"]');

  if (sound) {
    const render = (on: boolean) => {
      sound.setAttribute('aria-pressed', String(on));
      sound.textContent = on ? 'Sound: on' : 'Sound: off';
    };
    render(isSoundOn());
    onSoundChange(render);
    sound.addEventListener('click', () => setSound(!isSoundOn()));
  }

  if (motion) {
    const render = (reduced: boolean) => {
      motion.setAttribute('aria-pressed', String(!reduced));
      motion.textContent = reduced ? 'Motion: off' : 'Motion: on';
    };
    render(isReducedMotion());
    onMotionChange(render);
    motion.addEventListener('click', () => setReducedMotion(!isReducedMotion()));
  }
}
