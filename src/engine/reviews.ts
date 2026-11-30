import { isStringRecord, readJson, writeJson } from './storage.ts';

/** Bad Reviews: every failed gag the Critic has written up, grouped by genre. */
const KEY = 'reviews';

export function allReviews(): Record<string, string[]> {
  return readJson(KEY, {}, isStringRecord);
}

/** Returns true if the review is new. */
export function recordReview(genre: string, review: string): boolean {
  const all = allReviews();
  const list = all[genre] ?? [];
  if (list.includes(review)) return false;
  all[genre] = [...list, review];
  writeJson(KEY, all);
  return true;
}
