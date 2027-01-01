'use client';

import { useEffect, useRef, useState } from 'react';
import { Sora } from 'next/font/google';
import { getStrapiMediaUrl } from '@/lib/strapi';

const sora = Sora({
  subsets: ['latin'],
  weight: ['400', '600', '800'],
  variable: '--font-sora',
});

export function ThankYouGlassCard() {
  const netRef = useRef<HTMLCanvasElement | null>(null);
  const fxRef = useRef<HTMLCanvasElement | null>(null);
  const cardRef = useRef<HTMLElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const triggerConfettiRef = useRef<(() => void) | null>(null);
  const [siteData, setSiteData] = useState<{
    thankYouSubtitle?: string;
    thankYouDescription?: string;
    thankYouLogo?: { url?: string | null } | null;
  }>({});

  useEffect(() => {
    const strapiBase =
      process.env.NEXT_PUBLIC_STRAPI_URL || 'https://strapicrm.walstartechnologies.com';
    fetch(`${strapiBase}/api/site-setting?populate=thankYouLogo`)
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (json?.data) {
          setSiteData(json.data);
        }
      })
      .catch(() => {
        // Keep default fallback copy
      });
  }, []);

  useEffect(() => {
    const net = netRef.current;
    const fx = fxRef.current;
    const card = cardRef.current;
    const title = titleRef.current;
    if (!net || !fx || !card || !title) return;

    const n = net.getContext('2d');
    const f = fx.getContext('2d');
    if (!n || !f) return;

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const LINK = 130;
    const color = '#E96D01';
    const mouse = { x: -999, y: -999, tx: -999, ty: -999, on: false };

    let W = 0;
    let H = 0;
    let R = 1;
    let dots: Array<{ x: number; y: number; u: number; v: number; px?: number; py?: number }> = [];
    let bits: Array<{
      x: number;
      y: number;
      u: number;
      v: number;
      r: number;
      w: number;
      s: number;
      img: HTMLCanvasElement;
      life: number;
    }> = [];
    let waves: Array<{ x: number; y: number; r: number }> = [];
    let last = 0;
    let rafId = 0;

    const drawNet = (dt: number) => {
      n.clearRect(0, 0, W, H);
      const k = 1 - Math.pow(0.85, dt);
      mouse.x += (mouse.tx - mouse.x) * k;
      mouse.y += (mouse.ty - mouse.y) * k;
      n.fillStyle = color;
      n.strokeStyle = color;
      n.lineWidth = 1;
      const paths = [new Path2D(), new Path2D(), new Path2D()];
      const link = (a: { x: number; y: number }, b: { x: number; y: number }, max: number) => {
        const x = a.x - b.x;
        const y = a.y - b.y;
        const q = x * x + y * y;
        if (q < max * max) {
          const p = paths[Math.min(2, ((Math.sqrt(q) / max) * 3) | 0)];
          p.moveTo(a.x, a.y);
          p.lineTo(b.x, b.y);
        }
      };
      n.globalAlpha = 0.55;
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        d.px = (d.px || 0) * Math.pow(0.92, dt);
        d.py = (d.py || 0) * Math.pow(0.92, dt);
        for (const w of waves) {
          const x = d.x - w.x;
          const y = d.y - w.y;
          const q = Math.hypot(x, y) || 1;
          if (Math.abs(q - w.r) < 30) {
            d.px += (x / q) * 1.4 * dt;
            d.py += (y / q) * 1.4 * dt;
          }
        }
        d.x += (d.u + d.px) * dt;
        d.y += (d.v + d.py) * dt;
        if (d.x < 0) d.u = Math.abs(d.u);
        if (d.x > W) d.u = -Math.abs(d.u);
        if (d.y < 0) d.v = Math.abs(d.v);
        if (d.y > H) d.v = -Math.abs(d.v);
        n.fillRect(d.x - 2, d.y - 2, 4, 4);
        for (let j = i + 1; j < dots.length; j++) link(d, dots[j], LINK);
        if (mouse.on) link(d, mouse, 180);
      }
      [0.4, 0.24, 0.1].forEach((a, i) => {
        n.globalAlpha = a;
        n.stroke(paths[i]);
      });
      n.lineWidth = 2;
      waves = waves.filter((w) => (w.r += 9 * dt) < 420);
      for (const w of waves) {
        n.globalAlpha = (1 - w.r / 420) * 0.7;
        n.beginPath();
        n.arc(w.x, w.y, w.r, 0, 6.283);
        n.stroke();
      }
    };

    const size = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const fresh = w !== W;
      W = w;
      H = h;
      R = Math.min(window.devicePixelRatio || 1, 1.5);
      for (const c of [net, fx]) {
        c.width = W * R;
        c.height = H * R;
        c.getContext('2d')?.setTransform(R, 0, 0, R, 0, 0);
      }
      if (fresh) {
        dots = Array.from({ length: Math.min(55, ((W * H) / 18000) | 0) }, () => ({
          x: Math.random() * W,
          y: Math.random() * H,
          u: (Math.random() - 0.5) * 0.5,
          v: (Math.random() - 0.5) * 0.5,
        }));
      }
      if (still) drawNet(0);
    };

    const confetti = () => {
      if (still) return;
      bits = [];
      const cols = ['#E96D01', '#ff9a3d', '#ffffff', '#ffc48a'];
      const shapes = ['AI', '🛍️', '✦', '🛒', 'AI', '🛍️', '</>', '{ }'];
      const sprites = shapes.map((t, i) => {
        const c = document.createElement('canvas');
        c.width = 64;
        c.height = 64;
        const g = c.getContext('2d');
        if (g) {
          g.font = '800 30px Sora, sans-serif';
          g.textAlign = 'center';
          g.textBaseline = 'middle';
          g.fillStyle = cols[i % 4];
          g.fillText(t, 32, 32);
        }
        return c;
      });
      const total = W < 600 ? 70 : 120;
      for (let i = 0; i < total; i++) {
        const left = i % 2 === 0;
        bits.push({
          x: left ? 0 : W,
          y: H * 0.8,
          u: (left ? 1 : -1) * (2 + Math.random() * (W / 90)),
          v: -(6 + Math.random() * (H / 60)),
          r: Math.random() * 6,
          w: (Math.random() - 0.5) * 0.2,
          s: 24 + Math.random() * 20,
          img: sprites[(i >> 1) % 8],
          life: 180,
        });
      }
    };
    triggerConfettiRef.current = confetti;

    const drawBits = (dt: number) => {
      f.clearRect(0, 0, W, H);
      const drag = Math.pow(0.975, dt);
      bits = bits.filter((p) => (p.life -= dt) > 0 && p.y < H + 40);
      for (const p of bits) {
        p.u *= drag;
        p.v = p.v * drag + 0.22 * dt;
        p.x += p.u * dt;
        p.y += p.v * dt;
        p.r += p.w * dt;
        const c = Math.cos(p.r) * R;
        const s = Math.sin(p.r) * R;
        f.setTransform(c, s, -s, c, p.x * R, p.y * R);
        f.globalAlpha = Math.min(1, p.life / 40);
        f.drawImage(p.img, -p.s / 2, -p.s / 2, p.s, p.s);
      }
      f.setTransform(R, 0, 0, R, 0, 0);
    };

    const frame = (t: number) => {
      const dt = last ? Math.min((t - last) / 16.67, 3) : 1;
      last = t;
      drawNet(dt);
      if (bits.length) {
        drawBits(dt);
      } else {
        f.clearRect(0, 0, W, H);
      }
      rafId = requestAnimationFrame(frame);
    };

    const label = title.getAttribute('aria-label') || 'Thank You for Reaching Out!';
    title.innerHTML = label
      .split(' ')
      .map(
        (w) =>
          `<span class="ty-word" aria-hidden="true">${[...w]
            .map((c) => `<span class="ty-ch">${c}</span>`)
            .join('')}</span>`
      )
      .join(' ');

    const hop = (el: Element | null) => {
      if (!el || !el.classList.contains('ty-ch')) return;
      el.classList.add('up');
      setTimeout(() => el.classList.remove('up'), 350);
    };

    const onMove = (e: PointerEvent) => {
      if (!mouse.on) {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
      }
      mouse.tx = e.clientX;
      mouse.ty = e.clientY;
      mouse.on = true;

      hop(document.elementFromPoint(e.clientX, e.clientY));
      if (still) return;
      card.style.setProperty('--ry', `${(e.clientX / W - 0.5) * 10}deg`);
      card.style.setProperty('--rx', `${(0.5 - e.clientY / H) * 8}deg`);
      const r = card.getBoundingClientRect();
      card.style.setProperty('--gx', `${e.clientX - r.left}px`);
      card.style.setProperty('--gy', `${e.clientY - r.top}px`);
      card.classList.add('lit');
    };

    const onDown = (e: PointerEvent) => {
      if (!mouse.on) {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
      }
      mouse.tx = e.clientX;
      mouse.ty = e.clientY;
      mouse.on = true;
      if (still) return;
      waves.push({ x: e.clientX, y: e.clientY, r: 0 });
      if ((e.target as Element)?.closest('h1')) {
        title.querySelectorAll('.ty-ch').forEach((c, i) => {
          setTimeout(() => hop(c), i * 30);
        });
      }
    };

    const rest = () => {
      card.style.removeProperty('--rx');
      card.style.removeProperty('--ry');
      card.classList.remove('lit');
    };

    const onUp = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') {
        mouse.on = false;
        rest();
      }
    };

    const onCancel = () => {
      mouse.on = false;
      rest();
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onCancel);
    document.documentElement.addEventListener('pointerleave', onCancel);
    window.addEventListener('resize', size);

    size();
    let timerId: ReturnType<typeof setTimeout> | undefined;
    if (!still) {
      rafId = requestAnimationFrame(frame);
      timerId = setTimeout(confetti, 300);
    }

    return () => {
      cancelAnimationFrame(rafId);
      if (timerId) clearTimeout(timerId);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onCancel);
      document.documentElement.removeEventListener('pointerleave', onCancel);
      window.removeEventListener('resize', size);
    };
  }, []);

  return (
    <div
      className={`${sora.variable} relative flex min-h-screen flex-col bg-[#161332] text-center text-white font-[family-name:var(--font-sora)]`}
    >
      <header className="relative z-10 border-b border-[#3b3668]/60 bg-[#161332]/80 backdrop-blur-md">
        <div className="mx-auto flex h-[71px] max-w-7xl items-center justify-center px-4 sm:px-6 lg:px-8">
          <a href="/" className="flex items-center">
            <img
              src={
                getStrapiMediaUrl(siteData.thankYouLogo?.url) ||
                'https://strapicrm.walstartechnologies.com/uploads/Logo_38ef472bf8.png'
              }
              alt="Walstar Technologies Pvt. Ltd."
              className="h-10 w-auto object-contain sm:h-11"
            />
          </a>
        </div>
      </header>
      <div className="relative flex flex-1 items-center justify-center px-4 py-6">
      <style>{`
        .ty-card {
          transform: perspective(900px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
          transition: transform 0.25s ease-out;
        }
        .ty-card::before {
          content: "";
          position: absolute;
          left: 0;
          top: 0;
          width: 360px;
          height: 360px;
          margin: -180px;
          border-radius: 50%;
          background: radial-gradient(closest-side, #E96D01, transparent);
          opacity: 0;
          transform: translate(var(--gx, 0px), var(--gy, 0px));
          transition: opacity 0.3s;
          pointer-events: none;
          z-index: -1;
        }
        .ty-card.lit::before {
          opacity: 0.22;
        }
        .ty-word {
          display: inline-block;
          white-space: nowrap;
        }
        .ty-ch {
          display: inline-block;
          transition: transform 0.35s cubic-bezier(0.3, 1.8, 0.5, 1), color 0.3s;
        }
        .ty-ch.up {
          transform: translateY(-10px) rotate(-6deg);
          color: #E96D01;
        }
      `}</style>

      <canvas
        ref={netRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 h-full w-full"
      />

      <main
        ref={cardRef}
        className="ty-card relative z-[1] w-full max-w-[640px] overflow-hidden rounded-[28px] border border-[#3b3668] bg-[#161332d9] px-6 py-8 pb-[84px] sm:p-12 sm:pb-[84px]"
      >
        <h1
          ref={titleRef}
          aria-label="Thank You for Reaching Out!"
          className="m-0 mb-[14px] cursor-default text-[clamp(1.8rem,6.5vw,3rem)] font-extrabold leading-[1.15] tracking-[-0.02em]"
        >
          Thank You for Reaching Out!
        </h1>
        <p className="mx-auto mb-2 max-w-[48ch] text-[#c9c7dd]">
          {siteData.thankYouSubtitle ||
            'Your request has been received. Our team is excited to connect with you.'}
        </p>
        <p className="mx-auto mb-2 max-w-[48ch] text-[#c9c7dd]">
          {siteData.thankYouDescription ||
            "We'll review your information and get in touch shortly to explore how we can transform your business digitally."}
        </p>
        <button
          type="button"
          onClick={() => triggerConfettiRef.current?.()}
          aria-label="Celebrate again"
          title="Celebrate again"
          className="absolute bottom-5 left-[calc(50%-22px)] h-11 w-11 cursor-pointer rounded-full border-[1.5px] border-[#E96D01] bg-transparent text-xl transition-transform duration-200 hover:scale-110 active:scale-90"
        >
          🎉
        </button>
      </main>

      <canvas
        ref={fxRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[3] h-full w-full"
      />
      </div>
    </div>
  );
}
