// Recomputes spots.js: where each circle sits, for each radius.
// Run after any change to works or stops in works.js:  node tools/pack.mjs   (about 15 seconds)
import {Worker, isMainThread, parentPort, workerData} from 'node:worker_threads';
import {readFileSync, writeFileSync, existsSync} from 'node:fs';
import vm from 'node:vm';

if (isMainThread) {
  const root = new URL('../', import.meta.url), ctx = vm.createContext({});
  vm.runInContext(readFileSync(new URL('works.js', root), 'utf8'), ctx);
  const {works, stops, courses, inside} = vm.runInContext('({works, stops, courses, inside})', ctx);

  const games = works.filter((w) => w.kind === 'game');
  const missing = works.filter((w) => w.img && !existsSync(new URL(w.img, root))).map((w) => w.img);
  if (missing.length) { console.error(`no such file: ${missing.join(', ')}`); process.exit(1); }

  const counts = stops.map((s) => inside(s.from));
  const sizes = works.map((w, i) => w.size ?? [1.7, 1.3, 1.2, 1.15, 1.05][counts.findIndex((n) => i < n)]);
  const spots = await Promise.all(counts.map((n, k) => new Promise((done) => {
    // In the last stop, the oldest works stay on the rim.
    const rim = k === stops.length - 1 ? counts[k - 1] : n;
    new Worker(new URL(import.meta.url), {workerData: {r: sizes.slice(0, n), rim}}).on('message', done);
  })));
  writeFileSync(new URL('spots.js', root), `// Made by tools/pack.mjs. Do not edit.\n// For each radius, one [x, y, scale] per work, in % of the big circle.\nconst spots = [\n${spots.map((s) => `  ${JSON.stringify(s)}`).join(',\n')}\n];\n`);
  console.log(`circles per radius: ${counts.join(', ')}\ngames: ${games.length}, courses: ${courses.length}, puzzles: ${courses.reduce((s, c) => s + c.n, 0)}`);
} else {
  // Drop the circles at random, push overlaps apart, shrink the outer circle until they no longer fit. Keep the tightest.
  const {r, rim} = workerData, n = r.length, area = r.reduce((s, v) => s + v * v, 0);
  const attempt = () => {
    const p = r.map((_, i) => { const a = Math.random() * 2 * Math.PI, d = Math.sqrt((i + Math.random()) / n * area); return [Math.cos(a) * d, Math.sin(a) * d]; });
    let R = Math.sqrt(area / .6), fit = null;
    for (;;) {
      let worst = 0;
      for (let step = 0; step < 400; step++) {
        worst = 0;
        for (let i = 0; i < n; i++) {
          for (let j = i + 1; j < n; j++) {
            const dx = p[i][0] - p[j][0], dy = p[i][1] - p[j][1], d = Math.hypot(dx, dy) || 1e-6, over = r[i] + r[j] - d;
            if (over > 0) { worst = Math.max(worst, over); const m = over / 2 / d; p[i][0] += dx * m; p[i][1] += dy * m; p[j][0] -= dx * m; p[j][1] -= dy * m; }
          }
          const d = Math.hypot(...p[i]), most = R - r[i];
          if (d > most) { worst = Math.max(worst, d - most); p[i][0] *= most / d; p[i][1] *= most / d; }
          else if (i >= rim && d < most * .985) { p[i][0] *= 1.004; p[i][1] *= 1.004; }
        }
        if (worst < .004) break;
      }
      if (worst > .012) return fit;
      fit = {R, p: p.map((q) => [...q])};
      R *= .99;
    }
  };
  let best = null;
  for (const start = Date.now(); Date.now() - start < 15000 || !best;) {
    const fit = attempt();
    if (fit && (!best || fit.R < best.R) && fit.p.every((q, i) => i < rim || Math.hypot(...q) + r[i] > fit.R * .96)) best = fit;
  }
  parentPort.postMessage(best.p.map((q, i) => [q[0] / best.R * 50, q[1] / best.R * 50, r[i] / best.R].map((v) => +v.toFixed(3))));
}
