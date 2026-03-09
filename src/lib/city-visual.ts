import type { CSSProperties } from "react";

const palettes = [
  ["#102030", "#1f4d5f", "#d7c4ac"],
  ["#1d2b38", "#6c8aa6", "#d4a373"],
  ["#16212c", "#365b73", "#e6d5b8"],
  ["#1b2631", "#4e6e81", "#d8b48a"],
  ["#17212b", "#3d566e", "#caa574"],
  ["#13222c", "#6e7f8e", "#d9c2a3"],
];

function hashValue(input: string) {
  let hash = 0;

  for (let index = 0; index < input.length; index += 1) {
    hash = (hash * 33 + input.charCodeAt(index)) >>> 0;
  }

  return hash;
}

export function buildCityFallbackVisual(seed: string): CSSProperties {
  const hash = hashValue(seed);
  const palette = palettes[hash % palettes.length];
  const [base, accent, glow] = palette;
  const angle = 120 + (hash % 55);
  const glowLeft = 16 + (hash % 24);
  const glowTop = 14 + ((hash >> 3) % 20);
  const glowRight = 72 + ((hash >> 5) % 16);
  const glowBottom = 20 + ((hash >> 7) % 18);

  return {
    backgroundColor: base,
    backgroundImage: [
      `radial-gradient(circle at ${glowLeft}% ${glowTop}%, ${glow}66 0%, transparent 32%)`,
      `radial-gradient(circle at ${glowRight}% ${glowBottom}%, ${accent}55 0%, transparent 30%)`,
      `linear-gradient(${angle}deg, ${base} 0%, ${accent} 52%, ${base} 100%)`,
    ].join(", "),
  };
}
