/**
 * localStorage wrapper. Every call is guarded: private mode, blocked storage or
 * quota errors must never break the experience. On failure we fall back to an
 * in-memory map for the rest of the page view.
 */
const PREFIX = 'nps:';
const memory = new Map<string, string>();

function raw(): Storage | null {
  try {
    const s = window.localStorage;
    const probe = `${PREFIX}probe`;
    s.setItem(probe, '1');
    s.removeItem(probe);
    return s;
  } catch {
    return null;
  }
}

const backend = typeof window === 'undefined' ? null : raw();

export function readJson<T>(key: string, fallback: T, isValid: (v: unknown) => v is T): T {
  let text: string | null | undefined;
  try {
    text = backend ? backend.getItem(PREFIX + key) : memory.get(PREFIX + key);
  } catch {
    text = memory.get(PREFIX + key);
  }
  if (text == null) return fallback;
  try {
    const parsed: unknown = JSON.parse(text);
    return isValid(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

export function writeJson(key: string, value: unknown): void {
  const text = JSON.stringify(value);
  memory.set(PREFIX + key, text);
  try {
    backend?.setItem(PREFIX + key, text);
  } catch {
    // Storage full or blocked: the in-memory copy keeps this page view working.
  }
}

export const isNumber = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v);
export const isBoolean = (v: unknown): v is boolean => typeof v === 'boolean';
export const isStringArray = (v: unknown): v is string[] => Array.isArray(v) && v.every((x) => typeof x === 'string');
export const isStringRecord = (v: unknown): v is Record<string, string[]> =>
  typeof v === 'object' && v !== null && !Array.isArray(v) && Object.values(v).every(isStringArray);
