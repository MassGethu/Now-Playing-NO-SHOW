import { GENRES, type Genre, type PlayScript } from '../engine/types.ts';

/**
 * Plays are discovered automatically: any /src/plays/<genre>/index.ts that
 * default-exports a PlayScript becomes playable. Each is a separate lazy chunk,
 * loaded only when its door is opened. Missing genres show "Rehearsal in progress".
 */
const modules = import.meta.glob<{ default: PlayScript }>('../plays/*/index.ts');

function loaderFor(genre: Genre): (() => Promise<{ default: PlayScript }>) | undefined {
  return modules[`../plays/${genre}/index.ts`];
}

export function isPlayReady(genre: Genre): boolean {
  return loaderFor(genre) !== undefined;
}

export async function loadPlay(genre: Genre): Promise<PlayScript | null> {
  const load = loaderFor(genre);
  if (!load) return null;
  const mod = await load();
  return mod.default;
}

export { GENRES };
