/**
 * The hero stage: the crow follows the pointer and leaves square pixel paint.
 *
 * Cheap by construction: the paint canvas has one pixel per paint square
 * (about 150 x 80) and is scaled up by CSS. The loop only runs while something
 * is moving or paint is still on screen, and it coarsens or drops the paint if
 * frames start taking too long.
 */
export function startStage(root: HTMLElement) {
  const tier = Number(document.documentElement.dataset.tier ?? 2);
  const bird = root.querySelector<HTMLElement>(".bird");
  const canvas = root.querySelector("canvas");
  const perch = root.querySelector<HTMLElement>(".wordwrap");
  const ctx = canvas?.getContext("2d");
  if (!bird || !canvas || !perch || !ctx) return;

  const PAINT = [0xf2, 0xb5, 0x44] as const; // lamp
  const LIFE = 1800;
  let cell = tier === 2 ? 10 : 16;
  let painting = tier > 0;
  let cols = 0, rows = 0;
  let expiry = new Float64Array(0);
  let img: ImageData | null = null;
  let px32 = new Uint32Array(0);
  let W = 0, H = 0, bw = 0, bh = 0, homeX = 0, homeY = 0;

  const measure = () => {
    const r = root.getBoundingClientRect();
        W = r.width;
    H = r.height;
    bw = bird.offsetWidth;
    bh = bird.offsetHeight;
    // stand on the cap line of the last letter, wherever the wordmark is drawn
    const svg = [...perch.querySelectorAll("svg")].find((s) => s.getBoundingClientRect().width > 0);
    if (svg) {
      const s = svg.getBoundingClientRect();
      const vb = svg.viewBox.baseVal;
      const k = Math.min(s.width / vb.width, s.height / vb.height);
      const drawn = vb.width * k;
      const rightEdge = s.left - r.left + (s.width + drawn) / 2;
      const capTop = s.top - r.top + (s.height - vb.height * k) / 2;
      homeX = Math.min(W - bw / 2, rightEdge - Math.max(bw * 0.5, drawn * 0.08));
      homeY = Math.max(bh / 2, capTop - bh * 0.48);
    }
    cols = Math.max(1, Math.ceil(W / cell));
    rows = Math.max(1, Math.ceil(H / cell));
    canvas.width = cols;
    canvas.height = rows;
    expiry = new Float64Array(cols * rows);
    img = ctx.createImageData(cols, rows);
    px32 = new Uint32Array(img.data.buffer);
  };

  const place = (x: number, y: number, flip: number, tilt: number) => {
    bird.style.transform = `translate3d(${x - bw / 2}px, ${y - bh / 2}px, 0) rotate(${tilt}deg) scaleX(${flip})`;
  };

  measure();
  place(homeX, homeY, 1, 0);

  // Still tier: the crow simply sits on the wordmark.
  if (tier === 0) {
    new ResizeObserver(() => { measure(); place(homeX, homeY, 1, 0); }).observe(root);
    return;
  }

  let x = -bw, y = homeY, vx = 0, vy = 0, flip = 1;
  let tx = homeX, ty = homeY;
  let paintX = x, paintY = y;
  let lastPointer = 0;
  let raf = 0, running = false, visible = true, prev = 0, ema = 16, slow = 0, live = 0;

  const stamp = (cx: number, cy: number, radius: number, now: number) => {
    const gx = Math.floor(cx / cell), gy = Math.floor(cy / cell);
    const n = Math.ceil(radius);
    for (let j = -n; j <= n; j++) {
      for (let i = -n; i <= n; i++) {
        const d = Math.hypot(i, j);
        if (d > radius || (d > radius - 1 && Math.random() < 0.55)) continue;
        const c = gx + i, r = gy + j;
        if (c < 0 || r < 0 || c >= cols || r >= rows) continue;
        const k = r * cols + c;
        if (!expiry[k]) live++;
        expiry[k] = now + LIFE + Math.random() * 500;
      }
    }
  };

  const stroke = (x0: number, y0: number, x1: number, y1: number, now: number) => {
    if (!painting) return;
    const len = Math.hypot(x1 - x0, y1 - y0);
    if (len < 1) return;
    const steps = Math.min(40, Math.ceil(len / cell));
    const radius = Math.max(1, 2.6 - len / 120);
    for (let s = 1; s <= steps; s++) stamp(x0 + ((x1 - x0) * s) / steps, y0 + ((y1 - y0) * s) / steps, radius, now);
  };

  const [R, G, B] = PAINT;
  const solid = (255 << 24) | (B << 16) | (G << 8) | R;
  const paint = (now: number) => {
    if (!img) return;
    for (let k = 0; k < expiry.length; k++) {
      const e = expiry[k]!;
      if (!e) continue;
      if (e < now) { expiry[k] = 0; px32[k] = 0; live--; continue; }
      // break up square by square at the end of its life
      const gone = e - now < 500 && (Math.imul(k, 2654435761) >>> 0) / 4294967296 > (e - now) / 500;
      px32[k] = gone ? 0 : solid;
    }
    ctx.putImageData(img, 0, 0);
  };

  const frame = (now: number) => {
    const dt = Math.min(64, prev ? now - prev : 16);
    prev = now;
    const step = dt / 16.67;

    // wander home after the pointer goes quiet
    if (lastPointer && now - lastPointer > 2600) { tx = homeX; ty = homeY; }

    const damp = Math.pow(0.78, step);
    vx = vx * damp + (tx - x) * 0.022 * step;
    vy = vy * damp + (ty - y) * 0.022 * step;
    x += vx * step;
    y += vy * step;
    if (vx < -1.2) flip = -1;
    else if (vx > 1.2) flip = 1;
    place(x, y, flip, Math.max(-14, Math.min(14, vx * 0.9)));

    // the crow paints its own entrance
    if (!lastPointer && Math.hypot(vx, vy) > 0.6) { stroke(paintX, paintY, x, y, now); }
    paintX = x;
    paintY = y;
    paint(now);

    // governor: coarser squares first, then no paint at all
    ema += (dt - ema) * 0.08;
    slow = ema > 26 ? slow + 1 : 0;
    if (slow > 45) {
      slow = 0;
      if (cell < 22) { cell += 6; live = 0; measure(); }
      else if (painting) { painting = false; ctx.clearRect(0, 0, cols, rows); expiry.fill(0); live = 0; }
    }

    const settled = Math.abs(vx) + Math.abs(vy) < 0.05 && Math.abs(tx - x) + Math.abs(ty - y) < 1;
    const waiting = lastPointer && now - lastPointer < 2700;
    if (settled && live <= 0 && !waiting) { running = false; return; }
    raf = requestAnimationFrame(frame);
  };

  const wake = () => {
    if (running || !visible || document.hidden) return;
    running = true;
    prev = 0;
    raf = requestAnimationFrame(frame);
  };
  const sleep = () => { running = false; cancelAnimationFrame(raf); };

  let last: { x: number; y: number } | null = null;
  const onPointer = (e: PointerEvent) => {
    const r = root.getBoundingClientRect();
    const mx = e.clientX - r.left, my = e.clientY - r.top;
    const now = performance.now();
    lastPointer = now;
    tx = Math.max(bw / 2, Math.min(W - bw / 2, mx + bw * 0.35));
    ty = Math.max(bh / 2, Math.min(H - bh / 2, my - bh * 0.3));
    if (e.type === "pointerdown") { if (painting) stamp(mx, my, 4, now); last = null; }
    else if (last) stroke(last.x, last.y, mx, my, now);
    last = { x: mx, y: my };
    wake();
  };
  root.addEventListener("pointermove", onPointer, { passive: true });
  root.addEventListener("pointerdown", onPointer, { passive: true });
  root.addEventListener("pointerleave", () => { last = null; }, { passive: true });
  root.addEventListener("pointercancel", () => { last = null; }, { passive: true });

  new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; visible ? wake() : sleep(); }).observe(root);
  document.addEventListener("visibilitychange", () => (document.hidden ? sleep() : wake()));
  let t = 0;
  new ResizeObserver(() => {
    clearTimeout(t);
    t = window.setTimeout(() => { live = 0; measure(); tx = homeX; ty = homeY; lastPointer = 0; wake(); }, 150);
  }).observe(root);

  wake();
}
