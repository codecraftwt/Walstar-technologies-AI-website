'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { getStrapiMediaUrl } from '@/lib/strapi';
import type { PartnerLogo, PartnerStripSection } from '@/types/strapi';

const DEFAULT_MARQUEE_SECONDS = 24;
const MIN_MARQUEE_SECONDS = 4;
const MAX_MARQUEE_SECONDS = 120;
const DRAG_THRESHOLD_PX = 5;

function getPartnerLogoFallback(name?: string | null): string | null {
  if (!name) return null;
  const s = name.toLowerCase();
  if (s.includes('bigcommerce')) return '/images/partners/bigcommerce.png';
  if (s.includes('shopify')) return '/images/partners/shopify.png';
  if (s.includes('blacksmith')) return '/images/partners/blacksmith.png';
  if (s.includes('razorpay')) return '/images/partners/razorpay.png';
  if (s.includes('certified')) return '/images/partners/certified.png';
  if (s.includes('clutch')) return '/images/partners/clutch.png';
  return null;
}

function PartnerLogoContent({
  logo,
  imgClassName,
  textClassName,
}: {
  logo: PartnerLogo;
  imgClassName: string;
  textClassName?: string;
}) {
  const imgUrl = getStrapiMediaUrl(logo.image?.url) || getPartnerLogoFallback(logo.name);
  if (imgUrl) {
    return (
      <Image
        src={imgUrl}
        alt={logo.image?.alternativeText || logo.name}
        fill
        sizes="160px"
        draggable={false}
        className={imgClassName}
      />
    );
  }

  return <span className={textClassName}>{logo.name}</span>;
}

export function PartnerStripBlock({ section }: { section: PartnerStripSection }) {
  const logos = section.logos ?? [];
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [isPaused, setIsPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const offsetRef = useRef(0);
  const halfWidthRef = useRef(0);
  const isPausedRef = useRef(false);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartOffsetRef = useRef(0);
  const didDragRef = useRef(false);

  isPausedRef.current = isPaused;
  isDraggingRef.current = isDragging;

  const rawSeconds = section.animationDurationSeconds;
  const durationSeconds =
    typeof rawSeconds === 'number' && Number.isFinite(rawSeconds)
      ? Math.min(MAX_MARQUEE_SECONDS, Math.max(MIN_MARQUEE_SECONDS, rawSeconds))
      : DEFAULT_MARQUEE_SECONDS;
  const direction = section.scrollDirection === 'right' ? 1 : -1;

  const repeatCount = logos.length > 0 && logos.length < 14 ? Math.ceil(14 / logos.length) : 1;
  const groupLogos = Array.from({ length: repeatCount }, () => logos).flat();

  const wrapOffset = (val: number, half: number) => {
    if (half <= 0) return val;
    let next = val % half;
    if (next > 0) next -= half;
    return next;
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const measure = () => {
      halfWidthRef.current = track.scrollWidth / 2;
      offsetRef.current = wrapOffset(offsetRef.current, halfWidthRef.current);
      track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      const half = halfWidthRef.current;
      if (half > 0 && !isPausedRef.current && !isDraggingRef.current) {
        const pxPerSecond = half / durationSeconds;
        offsetRef.current = wrapOffset(offsetRef.current + direction * pxPerSecond * dt, half);
        track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [durationSeconds, direction, logos.length]);

  useEffect(() => {
    const handleOutsidePointerDown = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsPaused(false);
      }
    };
    document.addEventListener('pointerdown', handleOutsidePointerDown);
    return () => document.removeEventListener('pointerdown', handleOutsidePointerDown);
  }, []);

  if (logos.length === 0) return null;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsPaused(true);
    setIsDragging(true);
    didDragRef.current = false;
    dragStartXRef.current = e.clientX;
    dragStartOffsetRef.current = offsetRef.current;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - dragStartXRef.current;
    if (Math.abs(dx) > DRAG_THRESHOLD_PX) {
      if (!didDragRef.current) {
        didDragRef.current = true;
        if (!e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.setPointerCapture(e.pointerId);
        }
      }
    }
    const half = halfWidthRef.current;
    offsetRef.current = wrapOffset(dragStartOffsetRef.current + dx, half);
    if (trackRef.current) {
      trackRef.current.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    setIsDragging(false);
    if (e.pointerType !== 'mouse') {
      setIsPaused(false);
    }
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (didDragRef.current) {
      e.preventDefault();
    }
  };

  return (
    <div className="w-full overflow-hidden">
      <div
        ref={containerRef}
        className={`relative w-full max-w-full py-9 mx-auto overflow-hidden select-none touch-pan-y ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        aria-label={section.ariaLabel || 'Partners'}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div
          ref={trackRef}
          className="flex w-max items-center will-change-transform"
        >
          {[0, 1].map((copyIdx) => (
            <div
              key={copyIdx}
              className="flex shrink-0 items-center gap-6 md:gap-14 pr-6 md:pr-14"
              aria-hidden={copyIdx === 1 ? true : undefined}
            >
              {groupLogos.map((logo, idx) => {
                const href = logo.href?.trim();
                const isExternal = href ? /^https?:\/\//i.test(href) : false;
                const itemClass =
                  'relative h-11 w-32 md:h-10 md:w-36 shrink-0 flex items-center justify-center';

                return href ? (
                  <a
                    key={`${copyIdx}-${logo.id ?? logo.name}-${idx}`}
                    href={href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    onClick={handleLinkClick}
                    draggable={false}
                    className={`${itemClass} transition-opacity hover:opacity-80`}
                    aria-label={logo.name}
                  >
                    <PartnerLogoContent
                      logo={logo}
                      imgClassName="object-contain pointer-events-none"
                      textClassName="text-sm font-semibold text-gray-500"
                    />
                  </a>
                ) : (
                  <div
                    key={`${copyIdx}-${logo.id ?? logo.name}-${idx}`}
                    className={itemClass}
                  >
                    <PartnerLogoContent
                      logo={logo}
                      imgClassName="object-contain pointer-events-none"
                      textClassName="text-sm font-semibold text-gray-500"
                    />
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
      <div
        className="section-container-90 h-px bg-gray-200"
        aria-hidden="true"
        role="separator"
      />
    </div>
  );
}
