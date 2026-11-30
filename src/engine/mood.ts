import type { EndingId } from './types.ts';

/** Audience mood: 0 (riot) – 100 (rapture). The ending is decided by the final value. */
export const MOOD_MIN = 0;
export const MOOD_MAX = 100;
export const OVATION_AT = 65;
export const RIOT_BELOW = 30;

export function clampMood(v: number): number {
  return Math.max(MOOD_MIN, Math.min(MOOD_MAX, v));
}

/** Loved it → ovation. Hated it → riot. Somewhere in between → they quietly leave. */
export function endingFor(mood: number): EndingId {
  if (mood >= OVATION_AT) return 'ovation';
  if (mood < RIOT_BELOW) return 'riot';
  return 'empty';
}

export function moodWord(mood: number): string {
  if (mood >= 80) return 'rapturous';
  if (mood >= OVATION_AT) return 'warm';
  if (mood >= 45) return 'restless';
  if (mood >= RIOT_BELOW) return 'drifting off';
  if (mood >= 15) return 'hostile';
  return 'armed with tomatoes';
}

/** Seats still occupied, out of `total`, for the diegetic meter. */
export function seatsFilled(mood: number, total: number): number {
  // Always at least the Critic; a neutral house is mostly full.
  return Math.max(1, Math.min(total, Math.round((clampMood(mood) / MOOD_MAX) * total * 1.25)));
}
