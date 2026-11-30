import { isBoolean, readJson, writeJson } from './storage.ts';

/**
 * Motion preference = OS prefers-reduced-motion, overridable by the on-page
 * toggle. Reflected on <html data-motion="on|off"> so CSS can react too.
 */
const query = typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
const listeners = new Set<(reduced: boolean) => void>();

function stored(): boolean | null {
  return readJson<boolean | null>('motion-reduced', null, (v): v is boolean | null => v === null || isBoolean(v));
}

export function isReducedMotion(): boolean {
  return stored() ?? query?.matches ?? false;
}

function apply(): void {
  const reduced = isReducedMotion();
  document.documentElement.dataset.motion = reduced ? 'off' : 'on';
  for (const fn of listeners) fn(reduced);
}

export function setReducedMotion(reduced: boolean): void {
  writeJson('motion-reduced', reduced);
  apply();
}

export function onMotionChange(fn: (reduced: boolean) => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function initMotion(): void {
  query?.addEventListener('change', apply);
  apply();
}
