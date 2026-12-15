window.LOTUS={"w":973.2600000000001,"h":569.8943481445312,"contours":[[[482.1,0],[490.6,33.2],[502.1,65.5],[516,96.8],[530,128.1],[542,160.2],[551.1,193.2],[557.2,227],[560,261.1],[559.6,295.4],[555.8,329.4],[548.7,363],[538.6,395.7],[525.7,427.4],[510.2,458],[492.3,487.3],[471.6,487.3],[453.4,458.2],[438.3,427.5],[425.6,395.6],[415.3,363],[408.2,329.4],[404.5,295.4],[404.2,261.1],[407.2,227],[413.4,193.3],[422.6,160.2],[434.5,128.1],[448.4,96.8],[462,65.3],[473.7,33.1]],[[712.9,272],[745,259.5],[777.7,248.7],[811.2,240.6],[845.4,236.2],[879.8,235.3],[906.4,238.2],[878.2,257.6],[856,283.9],[837,312.6],[818.9,342],[799.2,370.2],[777.3,396.8],[753.4,421.6],[727.3,444.1],[699,463.7],[668.8,480.2],[637,493.4],[604,503.2],[570.1,509.5],[535.7,511.9],[526.2,506.4],[556.3,489.6],[584.5,469.9],[610.7,447.5],[634.7,422.9],[656.4,396.1],[675.7,367.6],[692.2,337.3],[705.6,305.6]],[[260.3,272],[228.2,259.5],[195.5,248.7],[162,240.6],[127.8,236.2],[93.4,235.3],[66.8,238.2],[95,257.6],[117.2,283.9],[136.2,312.6],[154.3,342],[174,370.2],[195.9,396.8],[219.8,421.6],[245.9,444.1],[274.2,463.7],[304.4,480.2],[336.2,493.4],[369.2,503.2],[403.1,509.5],[437.5,511.9],[447,506.4],[416.9,489.6],[388.7,469.9],[362.5,447.5],[338.5,422.9],[316.8,396.1],[297.5,367.6],[281,337.3],[267.6,305.6]],[[700.2,64.6],[701.2,98.4],[703.4,132.2],[703.9,166],[702.3,199.8],[698.5,233.4],[692,266.5],[682.6,299],[669.9,330.3],[653.8,360.1],[634.5,387.8],[612.6,413.6],[588.7,437.5],[563.1,459.6],[535.9,479.7],[507,497.1],[525.4,469.7],[542.5,440.6],[557.1,410.1],[568.9,378.4],[577.7,345.8],[583.3,312.4],[585.7,278.7],[584.7,244.9],[580.6,211.4],[576.9,179.5],[603.4,158.5],[629.8,137.3],[655.2,115],[678.9,90.9]],[[273,64.6],[272,98.4],[269.8,132.2],[269.3,166],[270.9,199.8],[274.7,233.4],[281.2,266.5],[290.6,299],[303.3,330.3],[319.4,360.1],[338.7,387.8],[360.6,413.6],[384.5,437.5],[410.1,459.6],[437.3,479.7],[466.2,497.1],[447.8,469.7],[430.7,440.6],[416.1,410.1],[404.3,378.4],[395.5,345.8],[389.9,312.4],[387.5,278.7],[388.5,244.9],[392.6,211.4],[396.3,179.5],[369.8,158.5],[343.4,137.3],[318,115],[294.3,90.9]],[[172.8,403.8],[139.1,408],[106.4,417.1],[74.6,429.1],[43.5,442.7],[11.8,454.9],[21,463.4],[52.4,476.1],[82.3,492.4],[111.7,509.3],[141.5,525.7],[171.9,540.8],[203.4,553.5],[236.1,562.8],[269.6,568.2],[303.5,569.8],[337.4,567.6],[370.9,562.2],[403.9,554.1],[436,543.1],[466.7,528.6],[438.1,530.4],[404.2,530],[370.5,525.6],[337.5,517.7],[305.4,506.4],[274.7,491.9],[245.7,474.3],[218.8,453.6],[194.3,430.1]],[[800.4,403.8],[834.1,408],[866.8,417.1],[898.6,429.1],[929.7,442.7],[961.4,454.9],[952.2,463.4],[920.8,476.1],[890.9,492.4],[861.5,509.3],[831.7,525.7],[801.3,540.8],[769.8,553.5],[737.1,562.8],[703.6,568.2],[669.7,569.8],[635.8,567.6],[602.3,562.2],[569.3,554.1],[537.2,543.1],[506.5,528.6],[535.1,530.4],[569,530],[602.7,525.6],[635.7,517.7],[667.8,506.4],[698.5,491.9],[727.5,474.3],[754.4,453.6],[778.9,430.1]]]};
// Scattered points travel to the petal outlines, connect into the lotus, and the logo fills in.
(() => {
  const hero = document.querySelector('.hero');
  const logo = hero && hero.querySelector('.hero-lotus svg');
  const canvas = hero && hero.querySelector('canvas');
  if (!canvas || !logo || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    if (hero) hero.classList.add('lotus-done');
    return;
  }
  const { contours, w: lw, h: lh } = window.LOTUS;
  const ctx = canvas.getContext('2d');
  const rand = (a, b) => a + Math.random() * (b - a);
  const ease = t => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);
  const order = contours.map((c, i) => [Math.abs(c.reduce((s, p) => s + p[0], 0) / c.length - lw / 2), i]).sort((a, b) => a[0] - b[0]);
  const delay = new Map(order.map(([, i], k) => [i, k * 0.16]));

  let W = 0, H = 0, rect;
  const points = contours.map((c, i) => c.map((p, j) => ({
    tx: p[0] / lw, ty: p[1] / lh, sx: Math.random(), sy: Math.random(),
    phase: rand(0, 6.28), r: rand(1.3, 2.9), start: 0.5 + delay.get(i) + j / c.length * 0.35
  })));
  const ambient = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), r: rand(0.5, 1.7), a: rand(0.12, 0.5) }));

  const measure = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2), box = hero.getBoundingClientRect(), l = logo.getBoundingClientRect();
    W = box.width; H = box.height;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    rect = { x: l.left - box.left, y: l.top - box.top, w: l.width, h: l.height };
  };
  const drawAmbient = fade => {
    for (const d of ambient) {
      ctx.globalAlpha = d.a * fade;
      ctx.beginPath(); ctx.arc(d.x * W, d.y * H, d.r, 0, 6.29); ctx.fill();
    }
  };

  const MOVE = 1.5, LINK_AT = 2.5, LINK = 1.3, FILL_AT = 4.7, END = 5.9;
  let t0;
  const frame = now => {
    t0 = t0 || now;
    const t = (now - t0) / 1000;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = ctx.strokeStyle = '#fff';
    drawAmbient(Math.min(1, t / 0.6));

    const pulled = Math.max(0, 1 - (t - FILL_AT) / (END - FILL_AT));
    contours.forEach((c, i) => {
      const pts = points[i].map(p => {
        const m = ease((t - p.start) / MOVE);
        const drift = (1 - m) * 7;
        return { x: p.sx * W + (rect.x + p.tx * rect.w - p.sx * W) * m + Math.sin(t + p.phase) * drift,
                 y: p.sy * H + (rect.y + p.ty * rect.h - p.sy * H) * m + Math.cos(t * .8 + p.phase) * drift, p, m };
      });
      const link = ease((t - LINK_AT - delay.get(i)) / LINK) * pts.length;
      if (link > 0) {
        ctx.globalAlpha = 0.95 * pulled; ctx.lineWidth = 1.1;
        ctx.beginPath();
        pts.forEach((q, k) => { if (k <= link) k ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y); });
        if (link >= pts.length) ctx.closePath();
        ctx.stroke();
      }
      for (const q of pts) {
        ctx.globalAlpha = (0.35 + 0.65 * q.m) * pulled * Math.min(1, t / 0.5);
        ctx.beginPath(); ctx.arc(q.x, q.y, q.p.r * (1 - 0.45 * q.m), 0, 6.29); ctx.fill();
      }
    });
    if (t >= FILL_AT) hero.classList.add('lotus-done');
    if (t < END) return requestAnimationFrame(frame);
    finish();
  };
  const finish = () => {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#fff';
    drawAmbient(1);
    ctx.globalAlpha = 1;
    finished = true;
  };
  let finished = false;
  measure();
  addEventListener('resize', () => { measure(); if (finished) finish(); });
  requestAnimationFrame(frame);
})();
