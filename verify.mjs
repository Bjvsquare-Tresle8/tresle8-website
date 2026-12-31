/* The release includes only the public marketing experience. Node 18+ and its built-ins suffice. */
import { readFileSync, statSync, readdirSync } from 'node:fs';
import { join, resolve, dirname, relative, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { strict as assert } from 'node:assert';
import { runInNewContext } from 'node:vm';
import { spawnSync } from 'node:child_process';

const root = dirname(fileURLToPath(import.meta.url));
const dir = resolve(process.argv[2] || join(root, 'public'));
const load = name => readFileSync(join(dir, name));
const asset = name => assert(statSync(join(dir, name)).size > 0, 'Missing ' + name);
const text = name => load(name).toString('utf8');

function entries(folder) {
  return readdirSync(folder, { withFileTypes: true }).flatMap(f =>
    f.isDirectory() ? entries(join(folder, f.name)) : [relative(dir, join(folder, f.name)).replaceAll('\\', '/')]
  );
}

const allPublicFiles = entries(dir).sort();
assert.equal(allPublicFiles.length, 69, 'Expected 69 published files in public/, found ' + allPublicFiles.length);

// Deterministic LF line endings across all text assets in public/
const textExts = new Set(['.html', '.css', '.js', '.mjs', '.json', '.vtt', '.xml', '.txt']);
const allTextContent = [];
for (const name of allPublicFiles) {
  if (textExts.has(extname(name).toLowerCase())) {
    const raw = load(name);
    assert(!raw.includes(13), 'CR (\\r) byte found in ' + name + ' — enforce LF line endings');
    allTextContent.push(raw.toString('utf8'));
  }
}
const combinedText = allTextContent.join('\n');

const html = text('index.html');
const css = text('styles/main.css') + text('styles/workspace.css');
const js = text('scripts/main.js') + text('scripts/workspace.js');

// HTML ID uniqueness and internal/external links
const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]);
assert.equal(ids.length, new Set(ids).size, 'Duplicate ID');

// Zero empty src="" on <img> tags
assert(!/<img\b[^>]*\bsrc\s*=\s*["']\s*["']/i.test(html), 'Empty src="" found on <img> tag in index.html');

// Validate all href/src attributes (canonical link may point to https://tresle8.com/, all other https: must be app.tresle8.com)
for (const match of html.matchAll(/<(\w+)\b[^>]*?\b(?:src|href)="([^"]+)"/gi)) {
  const tag = match[1].toLowerCase();
  const uri = match[2];
  if (uri.startsWith('#')) {
    assert(ids.includes(uri.slice(1)), 'Broken fragment link: ' + uri);
  } else if (uri.startsWith('https:')) {
    const host = new URL(uri).hostname;
    if (tag === 'link') {
      assert.equal(host, 'tresle8.com', 'Unexpected external <link> host: ' + uri);
    } else {
      assert.equal(host, 'app.tresle8.com', 'External link must target app.tresle8.com: ' + uri);
    }
  } else {
    asset(uri);
  }
}

// Explicitly verify all <a href="https://..."> anchor tags target ONLY app.tresle8.com
const externalAnchors = [...html.matchAll(/<a\b[^>]*?\bhref="(https:[^"]+)"/gi)].map(m => m[1]);
assert(externalAnchors.length >= 6, 'Expected external app.tresle8.com anchor links');
for (const uri of externalAnchors) {
  assert.equal(new URL(uri).hostname, 'app.tresle8.com', 'Anchor must target app.tresle8.com: ' + uri);
}
for (const requiredUrl of [
  'https://app.tresle8.com/',
  'https://app.tresle8.com/#/book/agri-pilot-demo',
  'https://app.tresle8.com/#/legal/terms',
  'https://app.tresle8.com/#/legal/privacy',
  'https://app.tresle8.com/#/legal/refunds',
]) {
  assert(externalAnchors.includes(requiredUrl), 'Missing required app.tresle8.com link: ' + requiredUrl);
}

// CSS asset references and balanced braces
for (const [, uri] of css.matchAll(/url\(['"]?([^'")]+)['"]?\)/g)) asset('styles/' + uri);
assert.equal(css.split('{').length, css.split('}').length, 'Unbalanced CSS braces');

// Page structure: 6 views, 1 H1, 4 #isolation security accordions, #plans-dialog
assert.equal((html.match(/<section /g) || []).length, 6, 'Expected 6 section views');
assert.equal((html.match(/<h1 /g) || []).length, 1, 'Expected exactly 1 H1');
assert(
  html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').includes('Building systems that leverage the best parts of AI for your business.'),
  'Missing hero headline'
);
assert(!html.includes('<script>'), 'Inline executable <script> tag is disallowed');

const isolationSection = html.slice(html.indexOf('<section id="isolation"'), html.indexOf('<section id="founders"'));
assert.equal((isolationSection.match(/<details\b/g) || []).length, 4, 'Expected 4 security accordions in #isolation');
assert(ids.includes('plans-dialog'), 'Missing #plans-dialog');
assert(ids.includes('open-plans'), 'Missing #open-plans trigger');

// SEO, Open Graph, Twitter Card, Canonical, JSON-LD, og-card.png (1200x630), robots.txt, sitemap.xml
assert(html.includes('<link rel="canonical" href="https://tresle8.com/">'), 'Missing canonical link');
for (const metaCheck of [
  'property="og:type" content="website"',
  'property="og:site_name" content="TRESLE8"',
  'property="og:title"',
  'property="og:description"',
  'property="og:url" content="https://tresle8.com/"',
  'property="og:image" content="https://tresle8.com/assets/brand/og-card.png"',
  'property="og:image:width" content="1200"',
  'property="og:image:height" content="630"',
  'name="twitter:card" content="summary_large_image"',
  'name="twitter:title"',
  'name="twitter:description"',
  'name="twitter:image" content="https://tresle8.com/assets/brand/og-card.png"',
]) {
  assert(html.includes(metaCheck), 'Missing SEO meta tag: ' + metaCheck);
}

asset('assets/brand/og-card.png');
const ogCard = load('assets/brand/og-card.png');
assert.equal(ogCard.readUInt32BE(16), 1200, 'og-card.png width must be 1200');
assert.equal(ogCard.readUInt32BE(20), 630, 'og-card.png height must be 630');

const ldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
assert(ldMatch, 'Missing JSON-LD script block');
const ldJson = JSON.parse(ldMatch[1]);
assert.equal(ldJson['@context'], 'https://schema.org', 'Invalid JSON-LD @context');
assert(Array.isArray(ldJson['@graph']), 'Expected JSON-LD @graph array');
const orgNode = ldJson['@graph'].find(n => n['@type'] === 'Organization');
const appNode = ldJson['@graph'].find(n => n['@type'] === 'SoftwareApplication');
assert(orgNode && orgNode.name === 'TRESLE8 (PTY) LTD', 'Missing Organization JSON-LD node');
assert(appNode && appNode.name === 'TRESLE8', 'Missing SoftwareApplication JSON-LD node');

const robotsTxt = text('robots.txt');
assert(/User-agent:\s*\*/i.test(robotsTxt) && /Allow:\s*\//i.test(robotsTxt), 'Invalid robots.txt rules');
assert(robotsTxt.includes('Sitemap: https://tresle8.com/sitemap.xml'), 'robots.txt missing sitemap URL');

const sitemapXml = text('sitemap.xml');
assert(sitemapXml.startsWith('<?xml ') && sitemapXml.includes('<loc>https://tresle8.com/</loc>'), 'Invalid sitemap.xml');

// Zero leaked emails or banned demo/dev strings across all text assets in public/
assert(!/mailto:|[\w.+-]+@[\w.-]+\.[a-z]{2,}/i.test(combinedText), 'Email address detected in published text assets');
assert(
  !/SignalCraft|Northfield|Apex Components|PROXY:\s*VITE DEV|Missing or insufficient permissions|Good morning,\s*Misha|gemini-3\.5-flash-lite/i.test(
    combinedText
  ),
  'Banned demo/dev/personal string detected in published text assets'
);
assert(!/calculator|follow-up cost|approve it|[0-9] 000 signature/i.test(html + js), 'Legacy disallowed copy detected');

// Films & valid WebVTT cues
for (const name of ['opening', 'evidence']) {
  for (const ext of ['mp4', 'webm', 'vtt']) asset('assets/films/' + name + '.' + ext);
  const vtt = text('assets/films/' + name + '.vtt');
  assert(vtt.startsWith('WEBVTT'), name + '.vtt must start with WEBVTT');
  const cues = vtt.match(/\d{2}:\d{2}:\d{2}\.\d{3}\s+-->\s+\d{2}:\d{2}:\d{2}\.\d{3}/g) || [];
  assert(cues.length >= (name === 'opening' ? 6 : 4), name + '.vtt has too few WebVTT cues: ' + cues.length);
}

// JS syntax checks
for (const name of ['main', 'sculpture', 'modules-data', 'workspace']) {
  const check = spawnSync(process.execPath, ['--check', join(dir, 'scripts/' + name + '.js')]);
  assert.equal(check.status, 0, check.stderr.toString());
}

// Module catalog & 20 product screenshots
const win = {};
runInNewContext(text('scripts/modules-data.js'), { window: win });
const screens = win.TRESLE8_SCREENS;
const modules = screens.filter(m => m.category !== 'Platform');
assert.equal(screens.length, 20);
assert.equal(modules.length, 18);
assert.equal(new Set(screens.map(m => m.id)).size, 20);
for (const s of screens) {
  asset(s.screenshot);
  const image = load(s.screenshot);
  assert.equal(image.readUInt32BE(16), 1024, s.screenshot + ' width must be 1024');
  assert.equal(image.readUInt32BE(20), s.id === 'core-hub' ? 640 : 837, s.screenshot + ' unexpected height');
}
for (const [, id] of html.matchAll(/data-screen="([^"]+)"/g)) assert(screens.find(m => m.id === id), 'Unknown data-screen: ' + id);
for (const [group, n] of Object.entries({ all: 18, operations: 8, workforce: 5, governance: 5, growth: 4, 'bundle-a': 5 })) {
  assert.equal(modules.filter(m => m.filterGroups.includes(group)).length, n, 'Unexpected filter count for ' + group);
}

const workspace = text('scripts/workspace.js');
for (const name of [
  'machine',
  'play-demo',
  'platform-screen',
  'screen-scroll',
  'screen-nav',
  'os-expand',
  'fit-screen',
  'all-apps',
  'module-picker',
  'tour-cursor',
  'picker-list',
  'search-modules',
  'group-modules',
]) {
  assert(ids.includes(name), 'Missing workspace element ID: ' + name);
}
assert(html.indexOf('scripts/workspace.js') < html.indexOf('scripts/main.js'));
assert(!/\bfetch\s*\(|XMLHttpRequest|localStorage|sessionStorage|sendBeacon/.test(workspace));
assert(!/launchpad|osbar|id="windows"|product\.html|preview-shot|Sample data/.test(html + workspace));
assert(!/personal-ops\.png/.test(html + css + js + text('scripts/modules-data.js')));
for (const name of ['studio', 'evidence', 'claim', 'signature', 'namib']) asset('assets/motion/' + name + '.webp');

// Metallic icons (20 x 256x256)
const main = text('scripts/main.js');
const markup = main.match(/const metallic = (\{[\s\S]+?\n  \});/);
assert(markup, 'Missing platform icon map');
const names = JSON.parse(markup[1]);
assert.equal(new Set(Object.values(names)).size, 20);
assert.deepEqual(Object.keys(names).sort(), Array.from(screens, m => m.id).sort());
for (const m of screens) {
  const icon = 'assets/metallic/' + names[m.id] + '.png';
  asset(icon);
  assert.equal(load(icon).readUInt32BE(16), 256);
  assert.equal(load(icon).readUInt32BE(20), 256);
}
for (const [, id] of html.matchAll(/data-module="([^"]+)"/g)) assert(names[id], 'Unknown data-module: ' + id);

const scope = { window: {} };
runInNewContext(workspace, scope);
assert.equal(typeof scope.window.mountWorkspace, 'function');

// Check each destination and its image-relative position without a browser or network.
const extract = (src, first, last) => src.slice(src.indexOf(first), src.indexOf(last, src.indexOf(first)));
const context = {
  byId: new Map(screens.map(m => [m.id, m])),
  document: {
    createElement() {
      return {
        dataset: {},
        style: {},
        classList: { add(v) { this.name = v; } },
        setAttribute() {},
        addEventListener(name, fn) { this.click = fn; },
      };
    },
  },
};
const helpers =
  extract(main, 'const railIDs =', 'const changes =') +
  extract(main, 'function mapScreen(', 'function inspect(') +
  extract(workspace, 'const route =', 'function stop(') +
  ';({mapScreen,railIDs,route})';
const { mapScreen, railIDs, route } = runInNewContext(helpers, context);
assert.equal(railIDs.length, 17);
assert.equal(railIDs[7], 'compliance-management-system');
assert.equal(railIDs[10], 'operational-resilience');
const all = {};
for (const s of screens) {
  let target;
  const links = [];
  const container = { replaceChildren() { links.length = 0; }, append(key) { links.push(key); } };
  mapScreen(s, container, id => { target = id; }, () => { target = 'picker'; });
  const isHome = s.id === 'core-hub';
  const rail = links.filter(a => a.classList.name === 'rail-key');
  assert.equal(rail.length, isHome ? 15 : 17);
  assert.deepEqual(rail.map(k => k.dataset.open), Array.from(isHome ? railIDs.slice(1, 16) : railIDs));
  all[s.id] = new Set();
  for (const l of links) {
    const [x, y, w, h] = Array.from(l.style.cssText.matchAll(/:([\d.]+)%/g), m => Number(m[1]));
    assert(w > 0 && h > 0 && x + w <= 100 && y + h <= 100, 'Invalid bounds ' + s.id);
    target = undefined;
    l.click();
    assert.equal(target, l.dataset.open || 'picker');
    if (target !== 'picker') assert(context.byId.has(target), target);
    all[s.id].add(target);
  }
}
for (let i = 1; i < route.length; i++) assert(all[route[i - 1]].has(route[i]), 'Missing tour link to ' + route[i]);
assert(all['core-hub'].has('personal-ops'));
assert(all.marketplace.has('tresle8-live'));
console.log('Validated 20 product screen layouts, matching dashboard icons, sidebar shortcuts, tour route and cleaned public screenshots.');

// 3D WebGL emblem geometry
const mod = { exports: {} };
runInNewContext(text('scripts/sculpture.js'), { module: mod });
const mesh = mod.exports.shape();
assert.equal(mesh.groups.length, 9);
assert.equal(mesh.groups[8].name, 'Surround');
assert(mesh.data.every(Number.isFinite));
assert(mesh.faces.every(index => index < mesh.data.length / 9));
assert.equal(mesh.faces.length % 3, 0);
console.log('Checked 6 views, 4 security accordions, plans dialog, SEO/JSON-LD/OG card, interactive workspace, 18 modules, 2 system screens, 6 filters, 2 captioned films, 8 pieces and the outer ring.');

// SHA-256 ledger verification
const ledger = JSON.parse(readFileSync(join(root, 'verified-files.json'), 'utf8'));
assert.deepEqual(allPublicFiles, Object.keys(ledger).sort(), 'Missing or unexpected files in public folder');
for (const [name, digest] of Object.entries(ledger)) {
  assert.equal(createHash('sha256').update(load(name)).digest('hex'), digest, 'Checksum mismatch: ' + name);
}
console.log('All ' + Object.keys(ledger).length + ' marketing files match the release.');
