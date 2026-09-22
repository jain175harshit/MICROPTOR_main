/**
 * Generates 1200x630 OG images into public/og/.
 *
 * Run locally with `node scripts/generate-og.mjs` and COMMIT the output. It is
 * deliberately not part of `npm run build`: satori needs TTF fonts and the
 * generated PNGs never change between builds, so depending on font availability
 * in the host's build image buys nothing and can break a deploy.
 *
 * Re-run it when a page title changes or a page is added.
 */
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const OUT = 'public/og';
mkdirSync(OUT, { recursive: true });

// Fonts are fetched on demand rather than committed - satori needs TTF, the site
// ships woff2, and there is no reason to carry 600KB of duplicate font in git.
mkdirSync('.og-fonts', { recursive: true });

async function font(family, file) {
  const path = join('.og-fonts', file);
  if (existsSync(path)) return readFileSync(path);
  console.log(`  fetching ${file}...`);
  const css = await fetch(`https://fonts.googleapis.com/css2?family=${family}`, {
    headers: { 'User-Agent': 'Mozilla/4.0' },
  }).then((r) => r.text());
  const url = css.match(/https:\/\/[^)]*\.ttf/)?.[0];
  if (!url) throw new Error(`Could not resolve a TTF for ${family}`);
  const buf = Buffer.from(await fetch(url).then((r) => r.arrayBuffer()));
  writeFileSync(path, buf);
  return buf;
}

const display = await font('Inter+Tight:wght@700', 'inter-tight-700.ttf');
const body = await font('Inter:wght@400', 'inter-400.ttf');

const C = {
  canvas: '#0a0c0f',
  surface: '#11141a',
  line: '#242b35',
  ink: '#f4f7fa',
  ink2: '#b4bec9',
  accent: '#f59a3c',
};

const el = (type, props) => ({ type, props });
const text = (t, style) => el('div', { style, children: t });

function card({ eyebrow, title }) {
  return el('div', {
    style: {
      width: 1200, height: 630, display: 'flex', flexDirection: 'column',
      justifyContent: 'space-between', backgroundColor: C.canvas,
      padding: '64px 72px', fontFamily: 'Inter',
    },
    children: [
      // top bar: wordmark + accent rule
      el('div', {
        style: { display: 'flex', alignItems: 'center', gap: 20 },
        children: [
          el('div', { style: { width: 44, height: 6, backgroundColor: C.accent, borderRadius: 3 } }),
          text('MICROPTOR', {
            fontFamily: 'Inter Tight', fontSize: 30, fontWeight: 700,
            letterSpacing: 5, color: C.ink,
          }),
        ],
      }),

      // middle: eyebrow + title
      el('div', {
        style: { display: 'flex', flexDirection: 'column' },
        children: [
          eyebrow
            ? text(eyebrow.toUpperCase(), {
                fontSize: 21, letterSpacing: 3.5, color: C.accent, marginBottom: 22,
              })
            : text('', { display: 'none' }),
          text(title, {
            fontFamily: 'Inter Tight', fontWeight: 700,
            fontSize: title.length > 62 ? 56 : title.length > 40 ? 66 : 76,
            lineHeight: 1.1, letterSpacing: -1.6, color: C.ink,
          }),
        ],
      }),

      // bottom
      el('div', {
        style: {
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          borderTop: `1px solid ${C.line}`, paddingTop: 26, fontSize: 21, color: C.ink2,
        },
        children: [
          text('Thermal aerial observation', {}),
          text('microptor.com', { color: C.accent }),
        ],
      }),
    ],
  });
}

async function write(name, spec) {
  const svg = await satori(card(spec), {
    width: 1200,
    height: 630,
    fonts: [
      { name: 'Inter', data: body, weight: 400, style: 'normal' },
      { name: 'Inter Tight', data: display, weight: 700, style: 'normal' },
    ],
  });
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
  writeFileSync(join(OUT, `${name}.png`), png);
  console.log(`  ${name}.png  ${(png.length / 1024).toFixed(0)}KB`);
}

const PAGES = {
  default: { eyebrow: null, title: 'Thermal aerial observation for sites watched after dark' },
  home: { eyebrow: null, title: 'Thermal aerial observation for sites watched after dark' },
  heatviper: { eyebrow: 'Platform', title: 'HeatViper — thermal observation aircraft' },
  platforms: { eyebrow: 'Platforms', title: 'One aircraft in service, two in development' },
  solutions: { eyebrow: 'Solutions', title: 'Where seeing heat beats seeing light' },
  'solutions-industrial-inspection': { eyebrow: 'Solution', title: 'Thermal inspection for plants and solar farms' },
  'solutions-perimeter-security': { eyebrow: 'Solution', title: 'Night perimeter observation for large sites' },
  'solutions-emergency-response': { eyebrow: 'Solution', title: 'Thermal observation for fire and rescue' },
  technology: { eyebrow: 'Technology', title: 'How the aircraft works, and where footage ends up' },
  compliance: { eyebrow: 'Compliance', title: 'What DGCA drone rules actually require of you' },
  about: { eyebrow: 'About', title: 'An early-stage Indian thermal UAS company' },
  contact: { eyebrow: 'Contact', title: 'Tell us what you need to see' },
  careers: { eyebrow: 'Careers', title: 'Build thermal UAS systems in Surat' },
  'capability-brief': { eyebrow: 'Capability brief', title: 'The document you can forward to whoever signs off' },
  insights: { eyebrow: 'Insights', title: 'Explainers for people evaluating this properly' },
  privacy: { eyebrow: 'Legal', title: 'Privacy policy' },
  terms: { eyebrow: 'Legal', title: 'Terms of use' },
};

// One per insight post, titled from its frontmatter.
for (const f of readdirSync('src/content/insights').filter((f) => f.endsWith('.md'))) {
  const src = readFileSync(join('src/content/insights', f), 'utf8');
  const m = src.match(/^title:\s*['"]?(.+?)['"]?\s*$/m);
  if (m) PAGES[`insights-${f.replace(/\.md$/, '')}`] = { eyebrow: 'Insights', title: m[1] };
}

console.log(`Generating ${Object.keys(PAGES).length} OG images...`);
for (const [name, spec] of Object.entries(PAGES)) await write(name, spec);
console.log('Done. Commit public/og/.');
