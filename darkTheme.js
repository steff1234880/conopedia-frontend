// Dark mode for pages whose colours are written straight into their classes (bg-white, text-[#0f172a]...).
// For every light surface, dark text or light border in the CSS, this adds a dark twin right after the
// original, active only while <html> has the "dark" class. New pages are covered automatically.

const SURFACES = ['background', 'background-color', '--tw-gradient-from', '--tw-gradient-via', '--tw-gradient-to', '--tw-ring-offset-color'];
const TEXT = ['color', 'fill', 'stroke'];
const isLine = (prop) => /^(border|outline)(-[a-z-]+)?-color$|^--tw-ring-color$/.test(prop);

const COLOR = /#[0-9a-f]{3,8}\b|oklch\([^()]*\)/gi;
const toLinear = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const clamp = (n, min, max) => Math.min(max, Math.max(min, n));

function parse(color) {
  if (color.startsWith('oklch')) {
    const [l, c, h, a = '1'] = color.slice(6, -1).split(/[\s/]+/);
    const num = (v) => (v.endsWith('%') ? parseFloat(v) / 100 : parseFloat(v) || 0);
    return { l: num(l), c: num(c), h: num(h), a: num(a) };
  }
  let hex = color.slice(1);
  if (hex.length < 6) hex = [...hex].map((x) => x + x).join('');
  const [r, g, b, a = 1] = hex.match(/../g).map((x) => parseInt(x, 16) / 255);
  const [R, G, B] = [r, g, b].map(toLinear);
  const L = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B);
  const M = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B);
  const S = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
  const A = 1.9779984951 * L - 2.428592205 * M + 0.4505937099 * S;
  const bb = 0.0259040371 * L + 0.7827717662 * M - 0.808675766 * S;
  return {
    l: 0.2104542553 * L + 0.793617785 * M - 0.0040720468 * S,
    c: Math.hypot(A, bb),
    h: ((Math.atan2(bb, A) * 180) / Math.PI + 360) % 360,
    a,
  };
}

const format = (l, c, h, a) => `oklch(${l.toFixed(3)} ${c.toFixed(3)} ${h.toFixed(1)}${a < 1 ? ` / ${a.toFixed(3)}` : ''})`;

function darken(color, prop, mixAlpha) {
  const { l, c, h, a } = parse(color);
  const alpha = a * mixAlpha;
  const hue = c < 0.004 ? 257 : h;

  if (SURFACES.includes(prop)) {
    // Brand colours, dark panels and faint white glass on top of them already suit dark mode.
    if (l < 0.8 || alpha < 0.35) return null;
    if (l > 0.998) return format(0.225, 0.024, 257, a); // white cards
    if (l > 0.965 && c < 0.012) return format(0.175, 0.02, 257, a); // page backgrounds
    return format(clamp(0.27 + (0.965 - l) * 0.7, 0.26, 0.38), c < 0.02 ? 0.03 : clamp(c * 1.1, 0.04, 0.07), hue, a);
  }
  if (TEXT.includes(prop)) {
    if (l >= 0.74) return null;
    return c < 0.06
      ? format(l < 0.35 ? 0.95 : l < 0.5 ? 0.84 : 0.74, 0.018, 257, a)
      : format(Math.max(0.76, l), Math.min(c, 0.13), hue, a);
  }
  if (l < 0.8 || alpha < 0.35) return null;
  return format(c < 0.03 ? 0.31 : 0.4, clamp(c * 1.2, 0.022, 0.07), hue, a);
}

export default function darkTheme() {
  return {
    postcssPlugin: 'canopedia-dark-theme',
    Once(root, { Rule }) {
      const palette = {};
      root.walkDecls(/^--color-/, (decl) => {
        palette[decl.prop] = decl.value;
      });

      const darkValue = (prop, original) => {
        if (/url\(/.test(original)) return null;
        const value = original.replace(/var\((--color-[\w-]+)\)/g, (match, name) => palette[name] ?? match);
        const mix = value.match(/color-mix\(.*?([\d.]+)%\s*,\s*transparent/);
        let changed = false;
        const next = value.replace(COLOR, (color) => {
          const dark = darken(color, prop, mix ? mix[1] / 100 : 1);
          if (dark) changed = true;
          return dark ?? color;
        });
        return changed ? next : null;
      };

      const work = [];
      root.walkDecls((decl) => {
        if (!SURFACES.includes(decl.prop) && !TEXT.includes(decl.prop) && !isLine(decl.prop)) return;
        const value = darkValue(decl.prop, decl.value);
        if (value) work.push([decl, value]);
      });

      for (const [decl, value] of work) {
        const parent = decl.parent;
        const dark = decl.clone({ value });
        if (parent.type === 'rule' && parent.selector.includes('::')) {
          // "&" cannot stand for a pseudo-element, so repeat the whole selector instead of nesting.
          const selector = parent.selectors.map((s) => `:where(html.dark) ${s}`).join(', ');
          parent.after(new Rule({ selector, nodes: [dark], source: parent.source }));
        } else {
          decl.after(new Rule({ selector: ':where(html.dark) &', nodes: [dark], source: decl.source }));
        }
      }
    },
  };
}
