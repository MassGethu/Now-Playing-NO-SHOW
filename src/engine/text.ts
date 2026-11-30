/**
 * Safe text helpers. The requested URL is untrusted: it only ever reaches the
 * DOM through textContent / setAttribute, never as markup.
 */
export const URL_TOKEN = '{url}';

/** Normalise location.pathname for display: decode safely, collapse slashes. */
export function readRequestedPath(pathname: string): string {
  let decoded = pathname;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    // Malformed escapes: show the raw path instead.
  }
  // Strip control characters; collapse runs of slashes.
  const cleaned = Array.from(decoded).filter((ch) => ch >= ' ' && ch !== '\u007f').join('').replace(/\/{2,}/g, '/');
  return cleaned || '/';
}

/** Shorten long paths for marquees; the full path stays available to screen readers. */
export function truncatePath(path: string, max = 32): string {
  if (path.length <= max) return path;
  const keep = max - 1;
  const head = Math.ceil(keep * 0.6);
  return `${path.slice(0, head)}…${path.slice(path.length - (keep - head))}`;
}

/** Replace {url} in authored text. The result is plain text for textContent. */
export function fillUrl(template: string, url: string): string {
  return template.split(URL_TOKEN).join(url);
}

/** Create an element whose content is set via textContent only. */
export function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  props: { className?: string; text?: string; attrs?: Record<string, string> } = {},
  children: (Node | null)[] = [],
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (props.className) node.className = props.className;
  if (props.text !== undefined) node.textContent = props.text;
  if (props.attrs) for (const [k, v] of Object.entries(props.attrs)) node.setAttribute(k, v);
  for (const c of children) if (c) node.append(c);
  return node;
}

/** Deterministic 32-bit FNV-1a hash. */
export function hashString(input: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}
