'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  cleanPill,
  renderHeadingParts,
  renderMultilineText,
  resolveHeadingText,
} from '@/components/common/SectionPrimitives';
import { WalstarButtonArrow } from '@/components/common/WalstarButton';
import { DEFAULT_PROCESS_STEPS } from '@/lib/default-landing';
import type { ProcessSection, ProcessStep } from '@/types/strapi';

function renderMultilineTitle(title: string) {
  if (title.includes('\n')) {
    const lines = title.split('\n');
    return (
      <>
        {lines.map((line, i) => (
          <span key={i}>
            {line}
            {i < lines.length - 1 ? <br /> : null}
          </span>
        ))}
      </>
    );
  }
  const words = title.split(' ');
  if (words.length >= 3) {
    const mid = Math.ceil(words.length / 2);
    return (
      <>
        {words.slice(0, mid).join(' ')}
        <br />
        {words.slice(mid).join(' ')}
      </>
    );
  }
  return title;
}

function ProcessStepCard({
  step,
  stepNumber,
  arrowPosition,
  isHovered,
  onHoverChange,
}: {
  step: ProcessStep;
  stepNumber: number;
  arrowPosition: 'top' | 'bottom';
  isHovered: boolean;
  onHoverChange: (num: number | null) => void;
}) {
  return (
    <div
      onMouseEnter={() => onHoverChange(stepNumber)}
      onMouseLeave={() => onHoverChange(null)}
      className="relative flex h-[181px] w-full flex-col items-center justify-center gap-2 rounded-none bg-white p-6 text-center text-[#0B1D36] shadow-[0_8px_24px_rgba(11,29,54,0.06)] transition-shadow duration-200 hover:shadow-[0_12px_28px_rgba(11,29,54,0.10)] lg:w-[260px]"
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-1/2 h-3.5 w-3.5 -translate-x-1/2 rotate-45 bg-white transition-opacity duration-200 ${
          arrowPosition === 'bottom' ? '-bottom-1.5' : '-top-1.5'
        } ${isHovered ? 'opacity-100' : 'opacity-0'}`}
      />
      <h4 className="text-[17px] font-semibold leading-snug">
        {renderMultilineTitle(step.title)}
      </h4>
      <p className="text-[12.5px] leading-relaxed text-[#4b5563]">
        {step.description}
      </p>
    </div>
  );
}

export function ProcessBlock({ section }: { section: ProcessSection }) {
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);

  const pill = cleanPill(section.pill) || 'What we do';
  const headingPrefix = resolveHeadingText(section.headingPrefix, 'From');
  const headingSerif = resolveHeadingText(section.headingSerif, 'idea');
  const headingSuffix = resolveHeadingText(section.headingSuffix, 'to production');
  const note =
    section.note ||
    'Attaining the best, yet through a certain measure of time, it comes about with great labor and pain. Indeed, even to the slightest degree.';
  const videoLabel = section.videoLabel || 'Video Presentation';
  const videoUrl = section.videoUrl || '#cta';
  const hasTopOverlap = section.hasTopOverlap !== false;

  const stepsToUse: ProcessStep[] =
    section.steps && section.steps.length > 0
      ? section.steps
      : DEFAULT_PROCESS_STEPS;
  const sortedSteps = [...stepsToUse].sort((a, b) => a.stepNumber - b.stepNumber);
  const [stepOne, stepTwo, stepThree, stepFour] = sortedSteps;

  if (sortedSteps.length === 0) return null;

  return (
    <section
      className={`relative z-[1] bg-[#DDEFFF] pb-[clamp(68px,5.4vw,100px)] ${
        hasTopOverlap
          ? '-mt-[clamp(260px,28vw,480px)] pt-[calc(clamp(260px,28vw,480px)+clamp(52px,4.5vw,84px))]'
          : 'pt-14 md:pt-20'
      }`}
      id="process"
      aria-label="Process"
    >
      <div className="section-container-80 mx-auto w-[min(1606px,83.44vw)]">
        {/* Top Row: Header + Steps 3 & 4 */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-4">
          <div className="lg:col-span-2">
            {pill ? <span className="pill">{pill}</span> : null}
            <h2 className="section-heading mt-3 text-left text-[#0B1D36]">
              {renderHeadingParts(headingPrefix, headingSerif, headingSuffix)}
            </h2>
          </div>

          {stepThree ? (
            <ProcessStepCard
              step={stepThree}
              stepNumber={3}
              arrowPosition="bottom"
              isHovered={hoveredStep === 3}
              onHoverChange={setHoveredStep}
            />
          ) : null}

          {stepFour ? (
            <ProcessStepCard
              step={stepFour}
              stepNumber={4}
              arrowPosition="bottom"
              isHovered={hoveredStep === 4}
              onHoverChange={setHoveredStep}
            />
          ) : null}
        </div>

        {/* Timeline Track */}
        <div
          className="relative my-8 hidden w-full grid-cols-4 gap-6 lg:grid"
          aria-hidden="true"
        >
          <div className="pointer-events-none absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-[#93C5FD]" />
          {[1, 2, 3, 4].map((dotNum) => (
            <div key={dotNum} className="relative z-10 flex w-[260px] justify-center">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white shadow-sm">
                <i
                  className={`h-2 w-2 rounded-full transition-colors duration-200 ${
                    hoveredStep === dotNum ? 'bg-[#2F80FF]' : 'bg-[#0B1D36]'
                  }`}
                />
              </span>
            </div>
          ))}
        </div>

        {/* Bottom Row: Steps 1 & 2 + Note/Video */}
        <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:mt-0 lg:grid-cols-4">
          {stepOne ? (
            <ProcessStepCard
              step={stepOne}
              stepNumber={1}
              arrowPosition="top"
              isHovered={hoveredStep === 1}
              onHoverChange={setHoveredStep}
            />
          ) : null}

          {stepTwo ? (
            <ProcessStepCard
              step={stepTwo}
              stepNumber={2}
              arrowPosition="top"
              isHovered={hoveredStep === 2}
              onHoverChange={setHoveredStep}
            />
          ) : null}

          <div className="flex flex-col items-start justify-between gap-5 pt-2 lg:col-span-2 lg:pl-6">
            {note ? (
              <p className="max-w-xl text-sm leading-relaxed text-[#0B1D36]/80">
                {renderMultilineText(note)}
              </p>
            ) : null}
            {videoLabel ? (
              <Link
                href={videoUrl}
                className="group inline-flex items-center gap-3"
              >
                <span
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#e8701a] text-white transition-transform duration-300 group-hover:scale-105"
                  aria-hidden="true"
                >
                  <span className="inline-flex transition-transform duration-300 group-hover:rotate-45">
                    <WalstarButtonArrow
                      width={20}
                      height={20}
                      strokeWidth={1.8}
                    />
                  </span>
                </span>
                <span className="text-md font-medium text-[#0B1D36]">
                  {videoLabel}
                </span>
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
