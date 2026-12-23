// Snap: takes Claude's rough line and pulls it onto the real crease in the photo.
// 1. crease map: how much darker a pixel is than its surroundings
// 2. dynamic programming: the smoothest path, near the rough line, that stays on the darkest crease
const Snap = {
  smooth(pts, n) { // even samples along a Catmull-Rom curve
    const out = [], at = (i) => pts[Math.max(0, Math.min(pts.length - 1, i))];
    for (let i = 0; i < pts.length - 1; i++) for (let k = 0; k < 20; k++) {
      const t = k / 20, a = at(i - 1), b = at(i), c = at(i + 1), d = at(i + 2);
      out.push([0, 1].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3)));
    }
    out.push(pts[pts.length - 1]);
    const len = [0];
    for (let i = 1; i < out.length; i++) len.push(len[i - 1] + Math.hypot(out[i][0] - out[i - 1][0], out[i][1] - out[i - 1][1]));
    const res = []; let j = 0;
    for (let i = 0; i < n; i++) {
      const s = len[len.length - 1] * i / (n - 1);
      while (j < len.length - 2 && len[j + 1] < s) j++;
      const f = (s - len[j]) / ((len[j + 1] - len[j]) || 1);
      res.push([out[j][0] + (out[j + 1][0] - out[j][0]) * f, out[j][1] + (out[j + 1][1] - out[j][1]) * f]);
    }
    return res;
  },
  creases(gray, w, h) {
    const I = new Float64Array((w + 1) * (h + 1));
    for (let y = 0; y < h; y++) { let r = 0; for (let x = 0; x < w; x++) { r += gray[y * w + x]; I[(y + 1) * (w + 1) + x + 1] = I[y * (w + 1) + x + 1] + r; } }
    const box = (x, y, r) => {
      const a = Math.max(0, x - r), b = Math.max(0, y - r), c = Math.min(w, x + r + 1), d = Math.min(h, y + r + 1);
      return (I[d * (w + 1) + c] - I[b * (w + 1) + c] - I[d * (w + 1) + a] + I[b * (w + 1) + a]) / ((c - a) * (d - b));
    };
    const m = new Float32Array(w * h), R = Math.max(4, Math.round(w / 45));
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) m[y * w + x] = Math.max(0, box(x, y, R) - box(x, y, 1));
    return m;
  },
  // pts in pixels of the map. Returns {pts, clarity 0..1}: how far the crease stands out from the skin beside it.
  fit(map, w, h, pts, reach = w * .045) {
    const N = 56, K = 25, mid = (K - 1) / 2, p = this.smooth(pts, N);
    const val = (x, y) => { x = Math.round(x); y = Math.round(y); return x < 0 || y < 0 || x >= w || y >= h ? 0 : map[y * w + x]; };
    const nor = p.map((_, i) => { const a = p[Math.max(0, i - 2)], b = p[Math.min(N - 1, i + 2)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; });
    const pos = (i, k) => { const o = (k - mid) / mid * reach; return [p[i][0] + nor[i][0] * o, p[i][1] + nor[i][1] * o]; };
    const v = p.map((_, i) => Array.from({length: K}, (_, k) => val(...pos(i, k))));
    const flat = v.flat().sort((a, b) => a - b), hi = flat[Math.floor(flat.length * .95)] || 1, med = flat[flat.length >> 1];
    let cost = v[0].map((x, k) => -Math.min(1, x / hi) + .015 * Math.abs(k - mid) / mid); const back = [];
    for (let i = 1; i < N; i++) {
      const nx = [], bk = [];
      for (let k = 0; k < K; k++) {
        let best = 1e9, bi = k;
        for (let d = -2; d <= 2; d++) { const q = k + d; if (q < 0 || q >= K) continue; const c = cost[q] + .12 * d * d; if (c < best) { best = c; bi = q; } }
        nx.push(best - Math.min(1, v[i][k] / hi) + .04 * Math.abs(k - mid) / mid); bk.push(bi);
      }
      cost = nx; back.push(bk);
    }
    let k = cost.indexOf(Math.min(...cost)); const ks = [k];
    for (let i = N - 2; i >= 0; i--) { k = back[i][k]; ks.unshift(k); }
    const on = ks.reduce((s, k, i) => s + v[i][k], 0) / N;
    const clarity = Math.max(0, Math.min(1, (on - med) / 14)); // 14 grey levels of contrast = fully clear
    return {pts: ks.map((k, i) => pos(i, k)), clarity};
  }
};
if (typeof module !== 'undefined') module.exports = Snap;
