export interface Rgb {
  r: number;
  g: number;
  b: number;
}

export interface Hsl {
  h: number;
  s: number;
  l: number;
}

export function rgbToHsl({ r, g, b }: Rgb): Hsl {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === rn) h = (gn - bn) / d + (gn < bn ? 6 : 0);
    else if (max === gn) h = (bn - rn) / d + 2;
    else h = (rn - gn) / d + 4;
    h /= 6;
  }
  return { h: h * 360, s: s * 100, l: l * 100 };
}

export function hslToRgb({ h, s, l }: Hsl): Rgb {
  const hh = ((h % 360) + 360) % 360;
  const ss = Math.max(0, Math.min(100, s)) / 100;
  const ll = Math.max(0, Math.min(100, l)) / 100;
  if (ss === 0) {
    const v = Math.round(ll * 255);
    return { r: v, g: v, b: v };
  }
  const hue2rgb = (p: number, q: number, t: number) => {
    let tt = t;
    if (tt < 0) tt += 1;
    if (tt > 1) tt -= 1;
    if (tt < 1 / 6) return p + (q - p) * 6 * tt;
    if (tt < 1 / 2) return q;
    if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
    return p;
  };
  const q = ll < 0.5 ? ll * (1 + ss) : ll + ss - ll * ss;
  const p = 2 * ll - q;
  const hk = hh / 360;
  return {
    r: Math.round(hue2rgb(p, q, hk + 1 / 3) * 255),
    g: Math.round(hue2rgb(p, q, hk) * 255),
    b: Math.round(hue2rgb(p, q, hk - 1 / 3) * 255),
  };
}

export function toHex({ r, g, b }: Rgb): string {
  return (
    "#" +
    [r, g, b]
      .map((n) => Math.round(Math.max(0, Math.min(255, n))).toString(16).padStart(2, "0"))
      .join("")
  );
}

export function shadeSteps(base: Hsl, steps: number, toward: "tint" | "shade"): string[] {
  const out: string[] = [];
  for (let i = 1; i <= steps; i++) {
    const t = i / (steps + 1);
    const l =
      toward === "tint"
        ? base.l + (100 - base.l) * t
        : base.l * (1 - t);
    out.push(toHex(hslToRgb({ ...base, l })));
  }
  return out;
}

export function harmony(base: Hsl, offsets: number[]): string[] {
  return offsets.map((off) => toHex(hslToRgb({ ...base, h: base.h + off })));
}

export function buildPalettes(base: Hsl) {
  return {
    tints: shadeSteps(base, 5, "tint"),
    shades: shadeSteps(base, 5, "shade"),
    complementary: harmony(base, [0, 180]),
    analogous: harmony(base, [-30, 0, 30]),
    triad: harmony(base, [0, 120, 240]),
  };
}
