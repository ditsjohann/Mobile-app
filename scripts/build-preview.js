/**
 * Packs the web export (dist/) into ONE self-contained HTML file:
 * JS inlined, the fonts the app actually loads embedded as data URIs.
 * Used to share a phone-friendly preview link. Run: npx expo export -p web && node scripts/build-preview.js <out.html>
 */
const fs = require('fs');
const path = require('path');

const dist = path.join(__dirname, '..', 'dist');
const out = process.argv[2] || path.join(dist, 'preview.html');
const html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script src="([^"]+)"/g)].map((m) => m[1]);
const KEEP = /(Ionicons|BigShouldersDisplay_800ExtraBold|BigShouldersDisplay_900Black|Inter_400Regular|Inter_500Medium|Inter_600SemiBold|Inter_700Bold|JetBrainsMono_500Medium|JetBrainsMono_700Bold)\.[0-9a-f]+\.ttf$/;

const inlined = scripts.map((src) => {
  let js = fs.readFileSync(path.join(dist, src), 'utf8');
  const MIME = { ttf: 'font/ttf', wav: 'audio/wav', png: 'image/png' };
  js = js.replace(/"(\/assets\/[^"]+\.(ttf|wav|png))"/g, (m, url, ext) => {
    if (ext === 'ttf' && !KEEP.test(url)) return m;
    const file = path.join(dist, url);
    if (!fs.existsSync(file)) return m;
    const data = fs.readFileSync(file).toString('base64');
    return JSON.stringify(`data:${MIME[ext]};base64,${data}`);
  });
  return `<script>${js.replace(/<\/script/gi, '<\\/script')}</script>`;
});

const page = `<title>Daily Spark</title>
<style>
  :root { --bg: #FBF8F3; }
  @media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { --bg: #0F0E0C; color-scheme: dark } }
  :root[data-theme="dark"] { --bg: #0F0E0C; color-scheme: dark }
  html, body { height: 100%; }
  body { overflow: hidden; background: var(--bg); }
  #root { display: flex; height: 100%; flex: 1; }
</style>
<div id="root"></div>
<script>
  // Expo Router reads the URL path; start the preview on the Today tab wherever it is hosted.
  try { if (location.pathname !== '/') history.replaceState(null, '', '/'); } catch (e) {}
</script>
${inlined.join('\n')}
`;
fs.writeFileSync(out, page);
console.log(`${out}: ${(page.length / 1e6).toFixed(2)} MB`);
