import { isNumber, isStringArray, readJson, writeJson } from '../engine/storage.ts';

/** Visit memory: how many times the visitor has been lost here, and where. */
export interface Memory {
  visits: number;
  pastUrls: string[];
}

const SEEDED_SEATS = ['/home-old', '/blog/2009/hello-world', '/cart?empty=true', '/careers/ghostwriter', '/wp-admin', '/index2.html', '/about-usss'];

export function recordVisit(path: string): Memory {
  const visits = readJson('visits', 0, isNumber) + 1;
  const past = readJson('past-urls', [], isStringArray).filter((p) => p !== path);
  const pastUrls = [path, ...past].slice(0, 7);
  writeJson('visits', visits);
  writeJson('past-urls', pastUrls);
  return { visits, pastUrls };
}

/** Seats for the audience of the lost: the visitor's past URLs first, then seeded ones. */
export function seatLabels(memory: Memory): string[] {
  return [...memory.pastUrls, ...SEEDED_SEATS].slice(0, 7);
}

export function ghostLightFound(): boolean {
  return readJson('ghost-light', false, (v): v is boolean => typeof v === 'boolean');
}

export function markGhostLightFound(): void {
  writeJson('ghost-light', true);
}
