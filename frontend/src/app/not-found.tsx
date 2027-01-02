'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Figtree, Oswald } from 'next/font/google';

const bigShoulders = Oswald({
  subsets: ['latin'],
  weight: ['700'],
  variable: '--font-big-shoulders',
});

const figtree = Figtree({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-figtree',
});

interface Shard {
  v: [number, number][];
  mx: number;
  my: number;
  dist: number;
  dx: number;
  dy: number;
  a: number;
  flip: number;
  axis: number;
  vx: number;
  vy: number;
  va: number;
  vf: number;
  wait: number;
  stuck: boolean;
  tint: number;
}

export default function NotFound() {
  const [notFoundData, setNotFoundData] = useState<{
    notFoundTitle?: string;
    notFoundDescription?: string;
    notFoundPrimaryCtaLabel?: string;
    notFoundPrimaryCtaHref?: string;
    notFoundSecondaryCtaLabel?: string;
  }>({});

  useEffect(() => {
    const strapiBase =
      process.env.NEXT_PUBLIC_STRAPI_URL || 'https://strapicrm.walstartechnologies.com';
    fetch(`${strapiBase}/api/site-setting`)
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (json?.data) {
          setNotFoundData(json.data);
        }
      })
      .catch(() => {
        // Keep default fallback copy
      });
  }, []);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const behindRef = useRef<HTMLElement | null>(null);
  const againRef = useRef<HTMLButtonElement | null>(null);
  const [soundOn, setSoundOn] = useState(true);
  const soundOnRef = useRef(true);
  soundOnRef.current = soundOn;

  useEffect(() => {
    const c = canvasRef.current;
    const behind = behindRef.current;
    const again = againRef.current;
    if (!c || !behind || !again) return;

    const x = c.getContext('2d');
    if (!x) return;

    const pane = document.createElement('canvas');
    const p = pane.getContext('2d');
    if (!p) return;

    let W = 0;
    let H = 0;
    let D = 1;
    let shards: Shard[] = [];
    let state: 'whole' | 'cracked' | 'gone' = 'whole';
    let t0 = 0;
    let last = 0;
    let hit = { x: 0, y: 0 };
    let audio: AudioContext | null = null;
    let rafId = 0;

    const rnd = (a: number, b: number) => a + Math.random() * (b - a);
    const far0 = () => Math.hypot(W, H);

    const paint = () => {
      D = Math.min(window.devicePixelRatio || 1, 2);
      W = c.clientWidth;
      H = c.clientHeight;
      for (const k of [c, pane]) {
        k.width = W * D;
        k.height = H * D;
      }
      x.setTransform(D, 0, 0, D, 0, 0);
      p.setTransform(D, 0, 0, D, 0, 0);

      const g = p.createLinearGradient(0, 0, W, H);
      g.addColorStop(0, '#161332');
      g.addColorStop(0.5, '#25214d');
      g.addColorStop(1, '#161332');
      p.fillStyle = g;
      p.fillRect(0, 0, W, H);

      p.fillStyle = 'rgba(221,239,255,.07)';
      for (const [s, w] of [
        [0.15, 0.12],
        [0.31, 0.03],
        [0.72, 0.07],
      ]) {
        p.beginPath();
        p.moveTo(W * s, 0);
        p.lineTo(W * (s + w), 0);
        p.lineTo(W * (s + w) - H * 0.5, H);
        p.lineTo(W * s - H * 0.5, H);
        p.fill();
      }

      p.fillStyle = '#F3F4F6';
      p.textAlign = 'center';
      p.textBaseline = 'middle';
      const size = Math.min(W * 0.34, H * 0.38);
      p.font = `700 ${size}px "Oswald", Impact, sans-serif`;
      p.fillText('404', W / 2, H * 0.43);

      p.fillStyle = '#DDEFFF';
      p.font = `600 ${Math.max(15, Math.min(20, W * 0.032))}px Figtree, system-ui, sans-serif`;
      p.fillText('Page not found', W / 2, H * 0.43 + size * 0.58);

      p.fillStyle = '#E96D01';
      p.fillText('Break the glass', W / 2, H - 48);
    };

    let shimmerRaf = 0;
    const drawShimmer = (now: number) => {
      if (state !== 'whole') return;
      const sec = now * 0.001;
      x.clearRect(0, 0, W, H);
      x.drawImage(pane, 0, 0, W, H);

      // Subtle moving radial glow
      const gx = W * (0.5 + Math.sin(sec * 0.7) * 0.25);
      const gy = H * (0.45 + Math.cos(sec * 0.5) * 0.2);
      const glow = x.createRadialGradient(gx, gy, 0, gx, gy, Math.max(W, H) * 0.45);
      glow.addColorStop(0, 'rgba(233, 109, 1, 0.14)');
      glow.addColorStop(0.5, 'rgba(4, 107, 210, 0.12)');
      glow.addColorStop(1, 'rgba(22, 19, 50, 0)');
      x.fillStyle = glow;
      x.fillRect(0, 0, W, H);

      // Smooth diagonal glass shimmer sweep
      const sweep = ((sec * 0.28) % 1.6) - 0.3;
      const sx = W * sweep;
      const sheen = x.createLinearGradient(sx - 180, 0, sx + 180, H);
      sheen.addColorStop(0, 'rgba(255, 255, 255, 0)');
      sheen.addColorStop(0.5, 'rgba(221, 239, 255, 0.12)');
      sheen.addColorStop(1, 'rgba(255, 255, 255, 0)');
      x.fillStyle = sheen;
      x.fillRect(0, 0, W, H);

      shimmerRaf = requestAnimationFrame(drawShimmer);
    };

    const whole = () => {
      state = 'whole';
      behind.inert = true;
      paint();
      cancelAnimationFrame(shimmerRaf);
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        x.drawImage(pane, 0, 0, W, H);
      } else {
        shimmerRaf = requestAnimationFrame(drawShimmer);
      }
    };

    const crash = () => {
      if (!soundOnRef.current) return;
      try {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        audio = audio || new AudioCtx();
        audio.resume();
        const r = audio.sampleRate;
        const b = audio.createBuffer(1, r * 1.8, r);
        const d = b.getChannelData(0);
        for (let i = 0; i < d.length; i++) {
          const t = i / r;
          d[i] =
            (Math.random() * 2 - 1) *
            (Math.exp(-t * 45) * 0.7 + (t > 0.4 ? Math.exp(-(t - 0.4) * 7) * 0.3 : 0));
        }
        for (let k = 0; k < 90; k++) {
          const s = Math.floor(rnd(0.4, 1.6) * r);
          const freq = rnd(2500, 8500);
          const v = rnd(0.02, 0.1);
          for (let i = 0; i < r * 0.08 && s + i < d.length; i++) {
            d[s + i] += Math.sin((i / r) * freq * 6.283) * Math.exp((-i / r) * 70) * v;
          }
        }
        const s = audio.createBufferSource();
        const f = audio.createBiquadFilter();
        f.type = 'highpass';
        f.frequency.value = 900;
        s.buffer = b;
        s.connect(f).connect(audio.destination);
        s.start();
      } catch {
        // Ignore audio errors
      }
    };

    const path = (v: [number, number][]) => {
      x.beginPath();
      v.forEach((q, i) => (i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1])));
      x.closePath();
    };

    const done = () => {
      state = 'gone';
      c.style.pointerEvents = 'none';
      c.style.display = 'none';
      c.tabIndex = -1;
      behind.inert = false;
      behind.querySelector('a')?.focus();
    };

    const frame = (now: number) => {
      const t = (now - t0) / 1000;
      const dt = Math.min((now - last) / 1000, 0.033);
      last = now;
      const reach = Math.pow(Math.min(t / 0.22, 1), 2) * Math.hypot(W, H);
      const broke = t > 0.45;
      x.clearRect(0, 0, W, H);
      if (!broke) x.drawImage(pane, 0, 0, W, H);

      let moving = 0;
      for (const s of shards) {
        const falling = broke && !s.stuck && t > 0.45 + s.wait;
        if (falling) {
          s.vy += 2200 * dt;
          s.dx += s.vx * dt;
          s.dy += s.vy * dt;
          s.a += s.va * dt;
          s.flip += s.vf * dt;
        }
        if (s.my + s.dy > H + Math.max(W, H)) continue;
        if (!s.stuck) moving++;

        x.save();
        if (!broke) {
          x.beginPath();
          x.arc(hit.x, hit.y, reach, 0, 7);
          x.clip();
        }
        x.translate(s.mx + s.dx, s.my + s.dy);
        x.rotate(s.a + s.axis);
        const k = Math.cos(s.flip);
        x.scale(Math.sign(k || 1) * Math.max(0.08, Math.abs(k)), 1);
        x.rotate(-s.axis);
        x.translate(-s.mx, -s.my);

        if (falling) {
          x.save();
          x.translate(3, 4);
          path(s.v);
          x.fillStyle = 'rgba(22,19,50,.45)';
          x.fill();
          x.restore();
        }
        path(s.v);
        if (broke) {
          x.save();
          x.clip();
          x.drawImage(pane, 0, 0, W, H);
          x.fillStyle = `rgba(221,239,255,${s.tint + Math.pow(Math.abs(Math.sin(s.flip)), 6) * 0.6})`;
          x.fillRect(0, 0, W, H);
          x.restore();
        }
        x.lineWidth = 2;
        x.strokeStyle = 'rgba(0,0,0,.45)';
        x.stroke();
        x.translate(-0.8, -0.8);
        path(s.v);
        x.lineWidth = 0.8;
        x.strokeStyle = `rgba(221,239,255,${Math.max(0.2, 0.9 - (s.dist / far0()) * 1.5)})`;
        x.stroke();
        x.restore();
      }

      if (!broke) {
        x.strokeStyle = 'rgba(243,244,246,.8)';
        x.lineWidth = 0.7;
        x.beginPath();
        for (let i = 0; i < 140; i++) {
          const a = i * 2.4;
          const r = (i % 37) * ((i % 5) + 1) * 0.25;
          const px = hit.x + Math.cos(a) * r;
          const py = hit.y + Math.sin(a) * r;
          x.moveTo(px, py);
          x.lineTo(px + Math.cos(i * 7) * 6, py + Math.sin(i * 7) * 6);
        }
        x.stroke();
      }

      if (!broke || (moving && t < 5)) {
        rafId = requestAnimationFrame(frame);
      } else {
        x.clearRect(0, 0, W, H);
        done();
      }
    };

    const smash = (cx: number, cy: number) => {
      if (state === 'gone') return;
      state = 'cracked';
      cancelAnimationFrame(shimmerRaf);
      cancelAnimationFrame(rafId);
      hit = { x: cx, y: cy };
      crash();
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        shards = [];
        x.clearRect(0, 0, W, H);
        return done();
      }

      const N = 19;
      const far = Math.hypot(W, H) * 1.2;
      const radii = [0];
      for (let r = 14; r < far; r *= rnd(1.6, 2.1)) radii.push(r);
      radii.push(far);

      const ang = [...Array(N)].map((_, i) => ((i + rnd(-0.4, 0.4)) / N) * 6.283);
      const pts = ang.map((a) =>
        radii.map((r) => {
          const k = r * rnd(0.8, 1.2);
          const b = a + rnd(-0.035, 0.035);
          return [cx + Math.cos(b) * k, cy + Math.sin(b) * k] as [number, number];
        })
      );

      shards = [];
      const add = (v: [number, number][]) => {
        const mx = v.reduce((s, q) => s + q[0], 0) / v.length;
        const my = v.reduce((s, q) => s + q[1], 0) / v.length;
        const dist = Math.hypot(mx - cx, my - cy) || 1;
        const near = Math.max(0, 1 - dist / (Math.min(W, H) * 0.7));
        shards.push({
          v,
          mx,
          my,
          dist,
          dx: 0,
          dy: 0,
          a: 0,
          flip: 0,
          axis: rnd(0, 3.14),
          vx: ((mx - cx) / dist) * near * rnd(80, 300),
          vy: ((my - cy) / dist) * near * rnd(80, 300) - near * rnd(20, 120),
          va: rnd(-2, 2),
          vf: rnd(-6, 6),
          wait: (dist / far) * 1.4 + rnd(0, 0.25),
          stuck: false,
          tint: rnd(0, 0.08),
        });
      };

      for (let i = 0; i < N; i++) {
        for (let j = 0; j < radii.length - 1; j++) {
          const n = (i + 1) % N;
          const a = pts[i][j];
          const b = pts[i][j + 1];
          const c2 = pts[n][j + 1];
          const d = pts[n][j];
          if (j === 0) add([a, b, c2]);
          else if (Math.random() < 0.4) {
            add([a, b, c2]);
            add([a, c2, d]);
          } else add([a, b, c2, d]);
        }
      }

      t0 = last = performance.now();
      rafId = requestAnimationFrame(frame);
    };

    const onPointerDown = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      smash(e.clientX - r.left, e.clientY - r.top);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        smash(W / 2, H * 0.43);
      }
    };
    const onAgain = () => {
      c.style.display = 'block';
      c.style.pointerEvents = '';
      c.tabIndex = 0;
      whole();
      c.focus();
    };
    const onResize = () => {
      if (state === 'whole') whole();
    };

    c.addEventListener('pointerdown', onPointerDown);
    c.addEventListener('keydown', onKeyDown);
    again.addEventListener('click', onAgain);
    window.addEventListener('resize', onResize);

    whole();
    document.fonts
      .load('900 100px "Big Shoulders Display"')
      .then(() => {
        if (state === 'whole') whole();
      })
      .catch(() => {});

    return () => {
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(shimmerRaf);
      c.removeEventListener('pointerdown', onPointerDown);
      c.removeEventListener('keydown', onKeyDown);
      again.removeEventListener('click', onAgain);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <div
      className={`${bigShoulders.variable} ${figtree.variable} h-screen w-screen overflow-hidden bg-[#F3F4F6] text-[#161332] font-[family-name:var(--font-figtree)]`}
    >
      <header className="fixed inset-x-0 top-0 z-0 border-b border-[#2D4676] bg-[#032352]">
        <div className="mx-auto flex h-[71px] max-w-7xl items-center justify-center px-4">
          <Link href="/" aria-label="Walstar Technologies Home" className="flex items-center">
            <img
              src="https://strapicrm.walstartechnologies.com/uploads/Logo_38ef472bf8.png"
              alt="Walstar Technologies Pvt. Ltd."
              className="h-10 w-auto object-contain sm:h-11"
            />
          </Link>
        </div>
      </header>
      <main
        ref={behindRef}
        className="grid h-full place-content-center justify-items-center gap-4 px-6 text-center"
      >
        <h1 className="m-0 font-[family-name:var(--font-big-shoulders)] text-[clamp(2.5rem,9vw,5rem)] font-black leading-none text-[#161332]">
          {notFoundData.notFoundTitle || 'Nothing back here'}
        </h1>
        <p className="m-0 max-w-[36ch] text-[#414753]">
          {notFoundData.notFoundDescription ||
            'This page doesn’t exist. The link may be old, or the address may have a typo.'}
        </p>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
          <Link
            href={notFoundData.notFoundPrimaryCtaHref || '/'}
            className="cursor-pointer rounded bg-[#046BD2] px-[22px] py-3 text-base font-semibold text-white no-underline transition hover:bg-[#045CB4]"
          >
            {notFoundData.notFoundPrimaryCtaLabel || 'Go to the home page'}
          </Link>
          <button
            ref={againRef}
            type="button"
            className="cursor-pointer rounded border border-[#E87817] bg-transparent px-[22px] py-3 text-base font-semibold text-[#E87817] transition hover:bg-[#E87817]/10"
          >
            {notFoundData.notFoundSecondaryCtaLabel || 'Replace the glass'}
          </button>
        </div>
      </main>

      <canvas
        ref={canvasRef}
        tabIndex={0}
        role="button"
        aria-label="Error 404, page not found. Break the glass to continue."
        className="fixed inset-0 h-full w-full cursor-crosshair touch-none focus-visible:outline focus-visible:outline-3 focus-visible:-outline-offset-6 focus-visible:outline-[#E96D01]"
      />

      <button
        type="button"
        onPointerDown={(e) => e.stopPropagation()}
        onClick={() => setSoundOn((prev) => !prev)}
        aria-label={soundOn ? 'Mute glass sound' : 'Unmute glass sound'}
        title={soundOn ? 'Sound On' : 'Sound Off'}
        className="fixed right-4 top-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#032352]/80 text-lg text-white backdrop-blur-md transition hover:bg-[#046BD2]"
      >
        {soundOn ? '🔊' : '🔇'}
      </button>
    </div>
  );
}
