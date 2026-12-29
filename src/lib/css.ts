import type { CSSProperties } from "react";

/**
 * Turns the inline `style="…"` strings used in the page designs into React
 * style objects, so markup can be copied from the design files unchanged.
 * Results are cached, and the design's literal font names are mapped onto the
 * fonts loaded by next/font.
 */
const cache = new Map<string, CSSProperties>();

const FONT_NAMES: Array<[RegExp, string]> = [
  [/(['"])Cormorant Garamond\1/g, "var(--font-cormorant)"],
  [/(['"])EB Garamond\1/g, "var(--font-eb)"],
];

const camel = (property: string) =>
  property.startsWith("--")
    ? property
    : property
        .replace(/^-ms-/, "ms-")
        .replace(/^-(\w)/, (_, c: string) => c.toUpperCase())
        .replace(/-([a-z])/g, (_, c: string) => c.toUpperCase());

function split(input: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let quote = "";
  let current = "";
  for (const ch of input) {
    if (quote) {
      if (ch === quote) quote = "";
    } else if (ch === '"' || ch === "'") {
      quote = ch;
    } else if (ch === "(") {
      depth++;
    } else if (ch === ")") {
      depth--;
    } else if (ch === ";" && depth === 0) {
      parts.push(current);
      current = "";
      continue;
    }
    current += ch;
  }
  if (current.trim()) parts.push(current);
  return parts;
}

export function css(input: string): CSSProperties {
  const hit = cache.get(input);
  if (hit) return hit;

  const style: Record<string, string> = {};
  for (const declaration of split(input)) {
    const colon = declaration.indexOf(":");
    if (colon < 0) continue;
    const property = declaration.slice(0, colon).trim();
    let value = declaration.slice(colon + 1).trim();
    if (!property || !value) continue;
    for (const [pattern, replacement] of FONT_NAMES) value = value.replace(pattern, replacement);
    style[camel(property)] = value;
  }

  cache.set(input, style as CSSProperties);
  return style as CSSProperties;
}
