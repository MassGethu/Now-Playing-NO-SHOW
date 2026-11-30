import { GENRES, type Genre } from '../engine/types.ts';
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

/** The visitor's path picks their genre by deterministic hash; the other doors keep their seeded lost URLs. */
export function genreForPath(path: string): Genre {
  return GENRES[hashString(path.toLowerCase()) % GENRES.length] ?? 'musical';
}

export function assignDoors(visitorPath: string): DoorInfo[] {
  const mine = genreForPath(visitorPath);
  return GENRES.map((genre) => ({
    genre,
    label: GENRE_INFO[genre].label,
    url: genre === mine ? visitorPath : GENRE_INFO[genre].defaultUrl,
    isVisitor: genre === mine,
  }));
}
