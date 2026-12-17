'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

export interface MigrationStatItem {
  value: string;
  label: ReactNode;
}

export interface MigrationStatsProps {
  title?: ReactNode;
  stats?: MigrationStatItem[];
}

function CountUpValue({ value, active }: { value: string; active: boolean }) {
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : '';
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!active || !match) return;
    let rafId = 0;
    const duration = 1200;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, target, match]);

  if (!match) return <>{value}</>;
  return (
    <>
      {active ? display : 0}
      {suffix}
    </>
  );
}

export function MigrationStats({ title, stats = [] }: MigrationStatsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="bg-[#011a32] py-10 md:py-12">
      <div className="section-container-80 mx-auto">
        <h2 className="section-heading text-center !text-white [&_em]:font-['Source_Serif_4',Georgia,serif] [&_em]:font-normal [&_em]:italic [&_em]:text-[#43a3ff]">
          {title}
        </h2>
        <ul className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 xl:gap-5">
          {stats.map((stat, idx) => (
            <li
              key={`${stat.value}-${idx}`}
              className="rounded-2xl bg-white px-5 py-4 xl:px-6 xl:py-5"
            >
              <strong className="block text-3xl font-semibold text-[#eb6c00] xl:text-4xl">
                <CountUpValue value={stat.value} active={inView} />
              </strong>
              <p className="mt-1 text-sm leading-snug text-[#666] xl:text-[15px]">
                {stat.label}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
