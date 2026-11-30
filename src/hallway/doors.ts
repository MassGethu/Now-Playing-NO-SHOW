import { GENRES, type Genre } from '../engine/types.ts';

export { GENRES };
import { hashString } from '../engine/text.ts';

export interface DoorInfo {
  genre: Genre;
  label: string;
  /** The lost URL in lights on this door's marquee. */
  url: string;
  isVisitor: boolean;
}

export const GENRE_INFO: Record<Genre, { label: string; defaultUrl: string; hint: string }> = {
  musical: { label: 'A Musical', defaultUrl: '/the-sound-of-404', hint: 'Muffled singing. Badly.' },
  courtroom: { label: 'A Courtroom Drama', defaultUrl: '/terms-and-conditions-v2-FINAL', hint: 'A gavel, banging off-beat.' },
  heist: { label: 'A Heist', defaultUrl: '/vault/old-password', hint: 'A safe dial, clicking nervously.' },
  cooking: { label: 'A Cooking Show', defaultUrl: '/recipes/grandmas-cookies', hint: 'Something sizzling. Something burning.' },
};

/**
 * The visitor's path picks their genre by deterministic hash over the plays that
 * are actually finished, so their own door always opens a real show. Unbuilt
 * genres keep their seeded lost URL and stay "Rehearsal in progress".
 */
export function genreForPath(path: string, ready: readonly Genre[]): Genre {
  const pool = ready.length ? ready : GENRES;
  return pool[hashString(path.toLowerCase()) % pool.length] ?? 'musical';
}

export function assignDoors(visitorPath: string, ready: readonly Genre[]): DoorInfo[] {
  const mine = genreForPath(visitorPath, ready);
  return GENRES.map((genre) => ({
    genre,
    label: GENRE_INFO[genre].label,
    url: genre === mine ? visitorPath : GENRE_INFO[genre].defaultUrl,
    isVisitor: genre === mine,
  }));
}
