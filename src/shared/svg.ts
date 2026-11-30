const SVG_NS = 'http://www.w3.org/2000/svg';

type Attrs = Record<string, string | number>;

/** Create an SVG element with attributes. Never takes markup strings. */
export function svg<K extends keyof SVGElementTagNameMap>(tag: K, attrs: Attrs = {}, children: SVGElement[] = []): SVGElementTagNameMap[K] {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    const value = String(v);
    // CSS custom properties only resolve in style, not in presentation attributes.
    if ((k === 'fill' || k === 'stroke') && value.includes('var(')) el.style.setProperty(k, value);
    else el.setAttribute(k, value);
  }
  for (const c of children) el.append(c);
  return el;
}

/**
 * Parse an AUTHORED, constant SVG fragment (a play's set) into nodes.
 * Never pass visitor-controlled text here; use textContent for that.
 */
export function parseTrustedSvg(markup: string, viewBox: string): SVGSVGElement {
  const doc = new DOMParser().parseFromString(
    `<svg xmlns="${SVG_NS}" viewBox="${viewBox}">${markup}</svg>`,
    'image/svg+xml',
  );
  const err = doc.querySelector('parsererror');
  if (err) throw new Error(`Set markup failed to parse: ${err.textContent ?? ''}`);
  return document.importNode(doc.documentElement, true) as unknown as SVGSVGElement;
}
