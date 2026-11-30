import { SITE_ROUTES, type SiteRoute } from '../shared/routes.ts';

export function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      cur[j] = Math.min((prev[j] ?? 0) + 1, (cur[j - 1] ?? 0) + 1, (prev[j - 1] ?? 0) + cost);
    }
    prev = cur;
  }
  return prev[b.length] ?? Math.max(a.length, b.length);
}

function similarity(a: string, b: string): number {
  const max = Math.max(a.length, b.length);
  return max === 0 ? 1 : 1 - levenshtein(a, b) / max;
}

export function tokens(path: string): string[] {
  const lower = path.toLowerCase().replace(/\.(html?|php|aspx?)$/, '');
  const whole = lower.replace(/^\/+|\/+$/g, '');
  const parts = lower.split(/[/_.\-\s+]+/).filter(Boolean);
  return [...new Set([whole, ...whole.split('/'), ...parts].filter(Boolean))];
}

export interface Suggestion {
  route: SiteRoute;
  /** false = no close match; we fall back to the home page. */
  confident: boolean;
}

/** Fuzzy-match a lost path to a real route (token + Levenshtein). Only real routes are ever returned. */
export function suggestRoute(path: string): Suggestion {
  const home = SITE_ROUTES[0];
  if (!home) throw new Error('SITE_ROUTES is empty');
  let best: SiteRoute = home;
  let bestScore = 0;
  for (const token of tokens(path)) {
    for (const route of SITE_ROUTES) {
      for (const alias of route.aliases) {
        const score = similarity(token, alias);
        if (score > bestScore) {
          best = route;
          bestScore = score;
        }
      }
    }
  }
  return bestScore >= 0.6 ? { route: best, confident: true } : { route: home, confident: false };
}
