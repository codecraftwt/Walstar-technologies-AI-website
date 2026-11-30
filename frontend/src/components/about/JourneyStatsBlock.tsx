'use client';

import { useState, useEffect, useRef } from 'react';
import {
  cleanPill,
  renderMultilineText,
} from '@/components/common/SectionPrimitives';
import type { JourneyStatsSection } from '@/types/strapi';

function parseStatTarget(value: string): {
  prefix: string;
  suffix: string;
  targetNum: number;
  isK: boolean;
  isInfinity: boolean;
} {
  const clean = value.trim();
  if (clean === '∞' || clean.includes('∞')) {
    return { prefix: '', suffix: '', targetNum: 100, isK: false, isInfinity: true };
  }

  // Check for K: e.g. "1K+", "10K+", "1.5K+"
  const kMatch = clean.match(/^(\D*)(\d+(?:\.\d+)?)\s*k(.*)$/i);
  if (kMatch) {
    return {
      prefix: kMatch[1] || '',
      suffix: `K${kMatch[3] || ''}`,
      targetNum: parseFloat(kMatch[2]) * 1000,
      isK: true,
      isInfinity: false,
    };
  }

  // Normal number: e.g. "12+", "5+", "99.9%"
  const numMatch = clean.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
  if (numMatch) {
    return {
      prefix: numMatch[1] || '',
      suffix: numMatch[3] || '',
      targetNum: parseFloat(numMatch[2]),
      isK: false,
      isInfinity: false,
    };
  }

  return { prefix: '', suffix: clean, targetNum: 0, isK: false, isInfinity: false };
}

function AnimatedStatValue({
  value,
  trigger,
  index = 0,
}: {
  value: string;
  trigger: boolean;
  index?: number;
}) {
  const [displayValue, setDisplayValue] = useState(trigger ? value : '0');
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    if (!trigger) {
      setDisplayValue('0');
      setHasStarted(false);
      return;
    }

    const { prefix, suffix, targetNum, isK, isInfinity } = parseStatTarget(value);

    // Stagger start for each stat item
    const delayTimer = setTimeout(() => {
      setHasStarted(true);

      if (isInfinity) {
        // Numeric rolling sequence before resolving to infinity
        const frames = ['0', '8', '88', '999', '∞'];
        let frameIdx = 0;
        const interval = setInterval(() => {
          frameIdx++;
          if (frameIdx < frames.length) {
            setDisplayValue(frames[frameIdx]);
          } else {
            setDisplayValue('∞');
            clearInterval(interval);
          }
        }, 300);
        return () => clearInterval(interval);
      }

      let startTimestamp: number | null = null;
      const duration = 2200; // 2.2s smooth visible count up
      let rafId: number;

      const step = (timestamp: number) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const elapsed = timestamp - startTimestamp;
        const progress = Math.min(elapsed / duration, 1);
        // Quartic ease-out: 1 - (1 - progress)^4
        const ease = 1 - Math.pow(1 - progress, 4);

        if (isK) {
          const currentCount = Math.round(targetNum * ease);
          if (progress >= 0.98) {
            setDisplayValue(value);
          } else if (currentCount >= 1000) {
            const kVal = (currentCount / 1000).toFixed(1).replace(/\.0$/, '');
            setDisplayValue(`${prefix}${kVal}${suffix}`);
          } else {
            // Rapid rolling numbers before settling to 1K+
            const rawSuffix = suffix.replace(/^K/i, '');
            setDisplayValue(`${prefix}${currentCount}${rawSuffix}`);
          }
        } else {
          const isInt = !value.includes('.');
          const current = targetNum * ease;
          const formattedNum = isInt ? Math.round(current) : current.toFixed(1);
          setDisplayValue(`${prefix}${formattedNum}${suffix}`);
        }

        if (progress < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          setDisplayValue(value);
        }
      };

      rafId = requestAnimationFrame(step);
      return () => cancelAnimationFrame(rafId);
    }, index * 160);

    return () => clearTimeout(delayTimer);
  }, [value, trigger, index]);

  return (
    <b
      className={`inline-block text-3xl font-bold tracking-tight tabular-nums transition-colors duration-300 md:text-4xl ${
        hasStarted ? 'text-[#41A3FF]' : 'text-[#41A3FF]/60'
      }`}
    >
      {displayValue}
    </b>
  );
}

export function JourneyStatsBlock({ section }: { section: JourneyStatsSection }) {
  const milestones = section.milestones ?? [];
  const stats = section.stats ?? [];
  const statsRef = useRef<HTMLDivElement | null>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setHasAnimated(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.2, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const rawPill = section.pill || 'The Walstar Way';
  const pillText = cleanPill(rawPill) || 'The Walstar Way';

  const wayPrefix = section.headingPrefix?.trim() || 'From first idea to';
  const waySerif = section.headingSerif?.trim() || 'lasting';
  const rawSuffix = section.headingSuffix?.trim();
  const waySuffix =
    rawSuffix &&
    rawSuffix.toLowerCase() !== waySerif.toLowerCase() &&
    !waySerif.toLowerCase().endsWith(rawSuffix.toLowerCase())
      ? rawSuffix
      : null;

  return (
    <section className="w-full py-2" id="journey-stats">
      <div className="section-container-90">
        <div className="rounded-[24px] bg-[#DDEFFF] pt-14 pb-24 md:pt-20 md:pb-32">
          <div className="section-container-80 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-14">
            <div className="flex flex-col items-start gap-3">
              <span className="section-pill">{pillText}</span>
              <h2 className="section-heading">
                <span className="block">
                  <span>{wayPrefix} </span>
                  <span className="section-heading-serif">{waySerif}</span>
                </span>
                {waySuffix ? (
                  <span className="block">
                    <span className="section-heading-serif">{waySuffix}</span>
                  </span>
                ) : null}
              </h2>
              {section.description ? (
                <p className="section-description mt-1 font-[Poppins,sans-serif] text-[16px] font-normal leading-none tracking-[0]">
                  {renderMultilineText(section.description)}
                </p>
              ) : null}
            </div>

            {milestones.length > 0 ? (
              <div className="relative flex flex-col gap-10 pl-8 before:absolute before:bottom-3 before:left-[9px] before:top-3 before:border-l before:border-dashed before:border-[#b8cce0]">
                {milestones.map((milestone, idx) => (
                  <div
                    key={`${milestone.era}-${milestone.id ?? idx}`}
                    className="relative flex flex-col gap-1"
                  >
                    <span
                      className="absolute -left-8 top-0.5 flex h-5 w-5 items-center justify-center"
                      aria-hidden="true"
                    >
                      {milestone.isCurrent ? (
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#E96D01]/35 bg-[#E96D01]/15">
                          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white shadow-xs">
                            <span className="h-2 w-2 rounded-full bg-[#E96D01]" />
                          </span>
                        </span>
                      ) : (
                        <span className="flex h-4 w-4 items-center justify-center rounded-full border border-[#2F8BFF]/40 bg-[#2F8BFF]/15">
                          <span className="h-2 w-2 rounded-full bg-[#2F8BFF]" />
                        </span>
                      )}
                    </span>
                    <small
                      className={`text-xs font-medium tracking-wide ${
                        milestone.isCurrent ? 'text-[#F27D21]' : 'text-[#2F8BFF]'
                      }`}
                    >
                      {milestone.era}
                    </small>
                    <h4 className="text-base font-medium text-[#001930] md:text-lg">
                      {milestone.title}
                    </h4>
                    <p className="text-md leading-relaxed text-[#4A5A70]">
                      {renderMultilineText(milestone.description)}
                    </p>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        {stats.length > 0 ? (
          <div
            className="section-container-80 -mt-12 grid grid-cols-2 gap-6 rounded-2xl bg-[#001930] px-6 py-9 shadow-lg md:grid-cols-4 md:gap-8 md:px-10 md:py-11"
            ref={statsRef}
          >
            {stats.map((stat, idx) => (
              <div
                key={`${stat.value}-${stat.id ?? idx}`}
                className="flex flex-row items-center justify-center gap-3 text-left"
              >
                <AnimatedStatValue value={stat.value} trigger={hasAnimated} index={idx} />
                <span className="whitespace-pre-line text-xs font-medium leading-snug text-white/90 md:text-sm">
                  {renderMultilineText(stat.label)}
                </span>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
