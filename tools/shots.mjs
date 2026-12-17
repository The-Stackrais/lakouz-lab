// Full-page screenshots via headless Chrome + DevTools protocol (no npm deps; Node 22+).
//   node tools/shots.mjs                -> review screenshots into ./screenshots
//   node tools/shots.mjs og             -> renders src/assets/img/og-image.png
//   node tools/shots.mjs logo           -> logo.webp/png, favicon.png, apple-touch-icon.png from brand/logo-source.png
//   node tools/shots.mjs custom <path> <width> <out.png>
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync, mkdtempSync, readFileSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { serve } from './serve.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const CHROME = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
].find((p) => p && existsSync(p));
if (!CHROME) throw new Error('Chrome/Edge not found: set CHROME_PATH');

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function launch() {
  const port = 9300 + Math.floor(Math.random() * 500);
  const profile = mkdtempSync(join(tmpdir(), 'lakouz-chrome-'));
  const proc = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, '--hide-scrollbars', '--no-first-run', '--no-default-browser-check', 'about:blank'], { stdio: 'ignore' });
  let target;
  for (let i = 0; i < 50 && !target; i++) {
    await sleep(200);
    try { target = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === 'page'); } catch {}
  }
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener('open', r, { once: true }));
  let id = 0;
  const pending = new Map();
  const listeners = [];
  ws.addEventListener('message', (e) => {
    const m = JSON.parse(e.data);
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
    else listeners.forEach((fn) => fn(m));
  });
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const n = ++id;
    pending.set(n, (m) => (m.error ? reject(new Error(`${method}: ${m.error.message}`)) : resolve(m.result)));
    ws.send(JSON.stringify({ id: n, method, params }));
  });
  const waitEvent = (name, timeout = 20000) => new Promise((resolve) => {
    const t = setTimeout(resolve, timeout);
    listeners.push((m) => { if (m.method === name) { clearTimeout(t); resolve(m); } });
  });
  await send('Page.enable');
  await send('Runtime.enable');
  return { send, waitEvent, close: () => { ws.close(); proc.kill(); } };
}

async function shoot(cdp, pageUrl, width, out, { mobile = false, height = 900, fullPage = true, dpr = 1, scrollY = 0 } = {}) {
  const { send, waitEvent } = cdp;
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: dpr, mobile });
  // reduced motion: no scroll-reveal or transitions, so captures show the settled design
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: process.env.SHOT_MOTION ? 'no-preference' : 'reduce' }] });
  const loaded = waitEvent('Page.loadEventFired');
  await send('Page.navigate', { url: pageUrl });
  await loaded;
  await send('Runtime.evaluate', { expression: 'document.fonts.ready.then(() => true)', awaitPromise: true });
  if (fullPage) {
    // scroll through the page so lazy content (map iframe) starts loading
    await send('Runtime.evaluate', { expression: `(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } scrollTo(0, 0); })()`, awaitPromise: true });
    await sleep(2500);
    const { cssContentSize } = await send('Page.getLayoutMetrics');
    const h = Math.ceil(cssContentSize.height);
    await send('Emulation.setDeviceMetricsOverride', { width, height: h, deviceScaleFactor: dpr, mobile });
    await sleep(600);
  } else {
    if (scrollY) await send('Runtime.evaluate', { expression: `scrollTo({ top: ${scrollY}, behavior: "instant" })` });
    if (process.env.SHOT_EVAL) await send('Runtime.evaluate', { expression: process.env.SHOT_EVAL });
    await sleep(scrollY ? 2500 : 800);
    if (process.env.SHOT_PRINT) console.log((await send('Runtime.evaluate', { expression: process.env.SHOT_PRINT, returnByValue: true })).result.value);
  }
  const { data } = await send('Page.captureScreenshot', { format: 'png' });
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, Buffer.from(data, 'base64'));
  console.log('saved', out);
}

// node tools/shots.mjs logo: brand/logo-source.png (logo on white) -> src/assets/img/
//   logo.png (240px wide, trimmed, transparent outside the mark; a 480px copy goes to brand/ for the OG image), favicon.png (64px) and apple-touch-icon.png (180px, white).
// The mark's white centre is kept: only pixels outside the shape's convex hull become transparent,
// with the antialiased rim un-blended from white so it sits cleanly on any background.
async function makeLogo({ send }) {
  const src = 'data:image/png;base64,' + readFileSync(join(root, 'brand/logo-source.png')).toString('base64');
  const fn = async (src) => {
    const img = new Image(); img.src = src; await img.decode();
    const W = img.naturalWidth, H = img.naturalHeight;
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const cx = cv.getContext('2d'); cx.drawImage(img, 0, 0);
    const id = cx.getImageData(0, 0, W, H), d = id.data;
    const ink = (x, y) => { const i = (y * W + x) * 4; return Math.min(d[i], d[i + 1], d[i + 2]) < 215; };
    const pts = [];
    for (let y = 0; y < H; y++) {
      let l = -1, r = -1;
      for (let x = 0; x < W; x++) if (ink(x, y)) { if (l < 0) l = x; r = x; }
      if (l >= 0) pts.push([l - 1, y - 1], [l - 1, y + 2], [r + 2, y - 1], [r + 2, y + 2]);
    }
    pts.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    const lo = [], hi = [];
    for (const p of pts) { while (lo.length > 1 && cross(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
    for (const p of [...pts].reverse()) { while (hi.length > 1 && cross(hi[hi.length - 2], hi[hi.length - 1], p) <= 0) hi.pop(); hi.push(p); }
    const hull = lo.slice(0, -1).concat(hi.slice(0, -1));
    const inside = new Uint8Array(W * H);
    let x0 = W, x1 = 0, y0 = H, y1 = 0;
    for (let y = 0; y < H; y++) {
      const yy = y + 0.5; let a = Infinity, b = -Infinity;
      for (let k = 0; k < hull.length; k++) {
        const p = hull[k], q = hull[(k + 1) % hull.length];
        if ((p[1] <= yy && q[1] > yy) || (q[1] <= yy && p[1] > yy)) {
          const x = p[0] + (yy - p[1]) * (q[0] - p[0]) / (q[1] - p[1]); a = Math.min(a, x); b = Math.max(b, x);
        }
      }
      if (a > b) continue;
      for (let x = Math.max(0, Math.ceil(a)); x <= Math.min(W - 1, Math.floor(b)); x++) inside[y * W + x] = 1;
      y0 = Math.min(y0, y); y1 = Math.max(y1, y); x0 = Math.min(x0, Math.ceil(a)); x1 = Math.max(x1, Math.floor(b));
    }
    const R = 4;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = y * W + x, j = i * 4;
      if (!inside[i]) { d[j + 3] = 0; continue; }
      let edge = false;
      for (let dy = -R; dy <= R && !edge; dy++) for (let dx = -R; dx <= R; dx++) {
        const X = x + dx, Y = y + dy;
        if (X < 0 || Y < 0 || X >= W || Y >= H || !inside[Y * W + X]) { edge = true; break; }
      }
      if (!edge) continue;
      const a = Math.max(255 - d[j], 255 - d[j + 1], 255 - d[j + 2]) / 255;
      if (a <= 0.02) { d[j + 3] = 0; continue; }
      for (let c = 0; c < 3; c++) d[j + c] = Math.round(255 - (255 - d[j + c]) / a);
      d[j + 3] = Math.round(a * 255);
    }
    cx.putImageData(id, 0, 0);
    const cw = x1 - x0 + 1, ch = y1 - y0 + 1;
    const out = (w, h, bg, pad, type = 'image/png') => {
      const c = document.createElement('canvas'); c.width = w; c.height = h;
      const g = c.getContext('2d'); g.imageSmoothingQuality = 'high';
      if (bg) { g.fillStyle = bg; g.fillRect(0, 0, w, h); }
      const s = Math.min((w - 2 * pad) / cw, (h - 2 * pad) / ch);
      g.drawImage(cv, x0, y0, cw, ch, (w - cw * s) / 2, (h - ch * s) / 2, cw * s, ch * s);
      return c.toDataURL(type, 0.92);
    };
    const lw = 240, lh = Math.round(240 * ch / cw);
    return JSON.stringify({ logo: out(lw, lh, null, 0), webp: out(lw, lh, null, 0, 'image/webp'), big: out(480, Math.round(480 * ch / cw), null, 0), fav: out(64, 64, null, 1), touch: out(180, 180, '#fff', 18), size: [lw, lh] });
  };
  const { result } = await send('Runtime.evaluate', { expression: `(${fn})(${JSON.stringify(src)})`, awaitPromise: true, returnByValue: true });
  const r = JSON.parse(result.value);
  const put = (name, url) => { writeFileSync(join(root, 'src/assets/img', name), Buffer.from(url.split(',')[1], 'base64')); console.log('saved', name); };
  put('logo.png', r.logo); put('logo.webp', r.webp); writeFileSync(join(root, 'brand/logo-480.png'), Buffer.from(r.big.split(',')[1], 'base64')); put('favicon.png', r.fav); put('apple-touch-icon.png', r.touch);
  console.log('logo size', r.size.join('x'));
}

// Resize/re-encode photos as WebP in headless Chrome (no image libraries needed).
// node tools/shots.mjs resize <src> <width> <quality 0..1> <out> [<src> <width> <quality> <out> ...]  (paths relative to the project)
async function resizeImages({ send }, args) {
  const fn = async (src, w, q) => {
    const img = new Image(); img.src = src; await img.decode();
    const h = Math.round(img.naturalHeight * w / img.naturalWidth);
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(img, 0, 0, w, h);
    return c.toDataURL('image/webp', q);
  };
  for (let i = 0; i + 3 < args.length; i += 4) {
    const [src, w, q, out] = args.slice(i, i + 4);
    const data = 'data:image/webp;base64,' + readFileSync(resolve(root, src)).toString('base64');
    const { result } = await send('Runtime.evaluate', { expression: `(${fn})(${JSON.stringify(data)}, ${Number(w)}, ${Number(q)})`, awaitPromise: true, returnByValue: true });
    const buf = Buffer.from(result.value.split(',')[1], 'base64');
    writeFileSync(resolve(root, out), buf);
    console.log(`${out}  ${w}px  q${q}  ${Math.round(buf.length / 1024)} KB`);
  }
}

const mode = process.argv[2] || 'review';
const cdp = await launch();
try {
  if (mode === 'logo') {
    await makeLogo(cdp);
  } else if (mode === 'resize') {
    await resizeImages(cdp, process.argv.slice(3));
  } else if (mode === 'og') {
    const og = pathToFileURL(join(root, 'tools', 'og.html')).href;
    await shoot(cdp, og, 1200, join(root, 'src/assets/img/og-image.png'), { height: 630, fullPage: false });
  } else {
    const server = await serve(4199);
    const base = 'http://localhost:4199';
    try {
      if (mode === 'custom') {
        const [, , , path, w, out] = process.argv;
        await shoot(cdp, base + path, Number(w), resolve(root, out), { mobile: Number(w) < 800, dpr: 1 });
      } else if (mode === 'view') {
        // node tools/shots.mjs view <path> <width> <scrollY> <out.png>  (one viewport, scrolled)
        const [, , , path, w, y, out] = process.argv;
        await shoot(cdp, base + path, Number(w), resolve(root, out), { mobile: Number(w) < 800, height: Number(w) < 800 ? 812 : 900, fullPage: false, scrollY: Number(y) });
      } else {
        const dir = join(root, 'screenshots');
        await shoot(cdp, `${base}/`, 375, join(dir, 'home-ar-375.png'), { mobile: true, height: 812, dpr: 1 });
        await shoot(cdp, `${base}/`, 1440, join(dir, 'home-ar-1440.png'), { height: 900 });
        await shoot(cdp, `${base}/en/`, 1440, join(dir, 'home-en-1440.png'), { height: 900 });
        await shoot(cdp, `${base}/radiology/`, 375, join(dir, 'coming-soon-ar-375.png'), { mobile: true, height: 812, dpr: 1 });
        await shoot(cdp, `${base}/radiology/`, 1440, join(dir, 'coming-soon-ar-1440.png'), { height: 900 });
      }
    } finally { server.close(); }
  }
} finally { cdp.close(); }
