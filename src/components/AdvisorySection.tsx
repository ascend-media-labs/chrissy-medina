import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { ADVISORY_OVERVIEW } from '../data/brandContent';
import { EDITORIAL_EASE } from './MotionPrimitives';

const PROCESS_3D_ICONS = [
  '/assets/images/process_3d_phone.png',
  '/assets/images/process_3d_target.png',
  '/assets/images/process_3d_handshake.png',
] as const;

interface AnimatedMetricValueProps {
  value: string;
  isActive: boolean;
}

const AnimatedMetricValue: React.FC<AnimatedMetricValueProps> = ({
  value,
  isActive,
}) => {
  const match = value.match(/^([^\d]*)(\d+)(.*)$/);
  const hasMatch = Boolean(match);
  const prefix = match?.[1] ?? '';
  const target = match ? parseInt(match[2], 10) : 0;
  const suffix = match?.[3] ?? '';

  const [displayNum, setDisplayNum] = useState(0);

  useEffect(() => {
    if (!hasMatch) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setDisplayNum(target);
      return;
    }

    if (!isActive) {
      setDisplayNum(0);
      return;
    }

    let rafId = 0;
    const duration = 1100;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayNum(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isActive, target, hasMatch]);

  if (!hasMatch) {
    return <>{value}</>;
  }

  return (
    <>
      {prefix}
      {displayNum}
      {suffix}
    </>
  );
};

export const AdvisorySection: React.FC = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const metricsRef = useRef<HTMLDivElement>(null);
  const metricsInView = useInView(metricsRef, { once: false, amount: 0.2 });
  return (
    <section
      id="advisory"
      aria-labelledby="advisory-heading"
      className="bg-[#FAF9F6] py-3 sm:py-4 border-b border-[#064C49]/10"
    >
      <div className="w-full px-3 sm:px-5 lg:px-8">
        {/* Left-Aligned Advisory Header + Intro Copy */}
        <div className="mb-5 text-left">
          <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#B88A32] mb-1.5 lg:whitespace-nowrap">
            {ADVISORY_OVERVIEW.kicker}
          </p>
          <h2
            id="advisory-heading"
            className="font-serif font-medium text-[#064C49] leading-[1.18] tracking-[-0.01em] lg:whitespace-nowrap"
            style={{ fontSize: 'clamp(1.35rem, 2.2vw, 2rem)' }}
          >
            {ADVISORY_OVERVIEW.headlineLead}{' '}
            <em className="italic font-normal text-[#B88A32]">
              {ADVISORY_OVERVIEW.headlineAccent}
            </em>
          </h2>
          <p className="mt-2 w-full max-w-4xl text-[13px] min-[1400px]:text-[13.5px] leading-[1.55] text-[#233837]">
            {ADVISORY_OVERVIEW.description}
          </p>
        </div>
      </div>

      {/* 4-Column Track Record Metrics Strip (Full-Bleed Edge-to-Edge) */}
      <div
        ref={metricsRef}
        className="mb-6 w-full border-y border-[#064C49]/12 bg-[#F2ECE1]/75 py-4 sm:py-5"
      >
        <div className="w-full px-3 sm:px-5 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {ADVISORY_OVERVIEW.metrics.map((metric) => (
              <div
                key={metric.label}
                className="border-l border-[#B88A32]/70 pl-3.5 sm:pl-4 space-y-1"
              >
                <p className="font-sans text-[22px] sm:text-[26px] font-bold tracking-[-0.02em] leading-none text-[#9E6E1E] tabular-nums">
                  <AnimatedMetricValue
                    value={metric.value}
                    isActive={metricsInView}
                  />
                </p>
                <p className="text-[12px] sm:text-[12.5px] leading-[1.4] text-[#233837]">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="w-full px-3 sm:px-5 lg:px-8">

        {/* Sound Familiar Editorial Section (Full-Width Header + Balanced 2-Column List) */}
        <div className="pt-2 pb-6 sm:pb-7 border-b border-[#064C49]/12">
          <div className="mb-4 text-left">
            <h3
              className="font-serif font-medium text-[#064C49] tracking-[-0.015em] leading-[1.15]"
              style={{ fontSize: 'clamp(1.65rem, 2.5vw, 2.3rem)' }}
            >
              {ADVISORY_OVERVIEW.painPointsTitle}
            </h3>
            <div className="mt-2 h-px w-12 bg-[#B88A32]" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 lg:gap-x-12">
            {[
              ADVISORY_OVERVIEW.painPoints.slice(0, Math.ceil(ADVISORY_OVERVIEW.painPoints.length / 2)),
              ADVISORY_OVERVIEW.painPoints.slice(Math.ceil(ADVISORY_OVERVIEW.painPoints.length / 2)),
            ].map((colPoints, colIdx) => {
              const offset =
                colIdx === 0
                  ? 0
                  : Math.ceil(ADVISORY_OVERVIEW.painPoints.length / 2);
              return (
                <ul
                  key={colIdx}
                  className={`border-[#064C49]/15 divide-y divide-[#064C49]/15 ${
                    colIdx === 0 ? 'border-t border-b' : 'border-b lg:border-t'
                  }`}
                >
                  {colPoints.map((point, itemIdx) => (
                    <li
                      key={point}
                      className="py-3.5 sm:py-4 flex items-baseline justify-between gap-4 text-[15px] sm:text-[16px] leading-[1.48] tracking-[-0.005em] text-[#162A29]"
                    >
                      <span>{point}</span>
                      <span
                        className="hidden sm:inline-block text-[11px] font-semibold tracking-[0.12em] text-[#B88A32] tabular-nums shrink-0"
                        aria-hidden="true"
                      >
                        0{offset + itemIdx + 1}
                      </span>
                    </li>
                  ))}
                </ul>
              );
            })}
          </div>
        </div>

        {/* What We Work Toward (Full-Width Header + Balanced Multi-Column Grid) */}
        <div className="py-3 sm:py-4">
          <div className="mb-4 text-left">
            <h3
              className="font-serif font-medium text-[#064C49] tracking-[-0.015em] leading-[1.15]"
              style={{ fontSize: 'clamp(1.65rem, 2.5vw, 2.3rem)' }}
            >
              {ADVISORY_OVERVIEW.outcomesTitle}
            </h3>
            <div className="mt-2 h-px w-12 bg-[#B88A32]" aria-hidden="true" />
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4">
            {ADVISORY_OVERVIEW.outcomes.map((outcome) => (
              <li
                key={outcome}
                className="flex items-start gap-3 text-[15px] sm:text-[15.5px] leading-[1.5] text-[#162A29]"
              >
                <span
                  className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9E6E1E] shrink-0"
                  aria-hidden="true"
                />
                <span>{outcome}</span>
              </li>
            ))}
          </ul>
        </div>

      </div>

      {/* How We Start 3D Process Section (Full-Bleed Edge-to-Edge) */}
      <div
        className="relative w-full overflow-hidden border-y border-[#C99C3F]/30 py-8 sm:py-10 lg:py-12"
        style={{
          background:
            'radial-gradient(circle at 50% 25%, #FCF8EF 0%, #F4E9D6 58%, #EBDCC2 100%)',
        }}
      >
        {/* Subtle Architectural Background Rings & Emerald Corner Accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#064C49]/12 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-16 -bottom-16 h-56 w-56 rounded-full bg-[#D8B268]/15 blur-3xl"
        />

        <div className="relative z-10 w-full px-3 sm:px-5 lg:px-8">
          {/* Centered Pill Badge + "How we start" Heading */}
          <div className="text-center mb-8 sm:mb-10">
            <span className="inline-flex items-center justify-center rounded-full border border-[#C89C46]/70 bg-white/75 px-4 py-1 text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#064C49] shadow-[0_2px_8px_rgba(140,104,35,0.12)] mb-3">
              Our Process
            </span>
            <h3
              className="font-serif font-bold text-[#064C49] tracking-[-0.02em] leading-[1.12]"
              style={{ fontSize: 'clamp(1.85rem, 3vw, 2.75rem)' }}
            >
              How we{' '}
              <span className="text-[#C89638]">start</span>
            </h3>
          </div>

          {/* 3D Steps Grid + Sweeping Golden Orbit Arc */}
          <div className="relative">
            {/* Desktop Sweeping 3D Gold Orbit Line & End Spheres */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1200 180"
              fill="none"
              preserveAspectRatio="none"
              className="pointer-events-none hidden md:block absolute left-0 right-0 top-[26px] h-[140px] w-full z-0"
            >
              <defs>
                <linearGradient id="processGoldArc" x1="0%" y1="50%" x2="100%" y2="50%">
                  <stop offset="0%" stopColor="#D8AD58" stopOpacity="0.65" />
                  <stop offset="50%" stopColor="#F0CB78" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#C89638" stopOpacity="0.65" />
                </linearGradient>
                <radialGradient id="processGoldOrb" cx="35%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#FFF4D1" />
                  <stop offset="45%" stopColor="#DFB158" />
                  <stop offset="100%" stopColor="#8F651D" />
                </radialGradient>
              </defs>

              <motion.path
                d="M 48 118 C 125 48, 250 132, 390 108 C 560 78, 720 12, 920 38 C 1055 56, 1135 96, 1152 114"
                stroke="url(#processGoldArc)"
                strokeWidth="2.2"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 1.25, ease: EDITORIAL_EASE }}
              />
              <circle cx="48" cy="118" r="9.5" fill="url(#processGoldOrb)" />
              <circle cx="1152" cy="114" r="7.5" fill="url(#processGoldOrb)" />
            </svg>

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-9 items-stretch">
              {ADVISORY_OVERVIEW.howWeStartSteps.map((step, index) => {
                const iconSrc = PROCESS_3D_ICONS[index] ?? PROCESS_3D_ICONS[0];
                return (
                  <motion.div
                    key={step.number}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.55,
                      delay: index * 0.1,
                      ease: EDITORIAL_EASE,
                    }}
                    className="group flex flex-col items-center"
                  >
                    {/* 3D Ivory-Gold Medallion + Emerald Pedestal */}
                    <div className="relative flex flex-col items-center mb-3.5">
                      {/* Floating 3D Pearl-Gold Medallion */}
                      <motion.div
                        animate={{ y: [0, -7, 0] }}
                        transition={{
                          duration: 3.4,
                          delay: index * 0.45,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                        className="relative z-20 flex h-16 w-16 sm:h-[72px] sm:w-[72px] items-center justify-center rounded-full border-2 border-[#E2BA64] p-2.5 shadow-[0_12px_22px_-6px_rgba(3,36,34,0.45),inset_0_2px_4px_rgba(255,255,255,0.95)] transition-transform duration-300 ease-out group-hover:scale-105"
                        style={{
                          background:
                            'radial-gradient(circle at 32% 26%, #FFFFFF 0%, #FAF3E4 58%, #E4D4B5 100%)',
                        }}
                      >
                        <img
                          src={iconSrc}
                          alt=""
                          aria-hidden="true"
                          className="h-full w-full object-contain drop-shadow-[0_3px_5px_rgba(3,36,34,0.22)] transition-transform duration-300 group-hover:scale-105"
                        />
                      </motion.div>

                      {/* 3D Emerald & Gold Cylindrical Pedestal Base */}
                      <div className="relative z-10 -mt-3 flex flex-col items-center">
                        {/* Top Metallic Disc */}
                        <div
                          className="relative z-20 flex h-8 w-28 sm:w-32 items-center justify-center rounded-[50%] border border-[#E6BA5E] shadow-[0_4px_10px_rgba(2,24,22,0.45),inset_0_1px_2px_rgba(255,244,210,0.4)]"
                          style={{
                            background:
                              'linear-gradient(180deg, #0E6E68 0%, #054440 65%, #032B28 100%)',
                          }}
                        >
                          <span className="font-sans text-[13px] font-bold tracking-[0.06em] text-white tabular-nums drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">
                            {step.number}
                          </span>
                        </div>

                        {/* Extruded 3D Cylinder Body */}
                        <div
                          className="-mt-4 h-6 w-28 sm:w-32 rounded-b-[50%] border-x border-b border-[#032624] shadow-[0_10px_18px_-4px_rgba(3,36,34,0.45)]"
                          style={{
                            background:
                              'linear-gradient(90deg, #02211F 0%, #095853 45%, #043633 78%, #011817 100%)',
                          }}
                        />
                      </div>
                    </div>

                    {/* 3D Tactile Cream Card */}
                    <div
                      className="w-full flex-1 rounded-2xl border border-[#DEC9A4] px-5 py-5 sm:px-6 sm:py-6 text-center shadow-[inset_0_2px_0_rgba(255,255,255,0.92),0_4px_0_#DFCCA9,0_14px_28px_-10px_rgba(92,70,32,0.18)] transition-all duration-300 group-hover:border-[#C89C46] group-hover:shadow-[inset_0_2px_0_rgba(255,255,255,0.95),0_4px_0_#C89C46,0_18px_34px_-10px_rgba(92,70,32,0.24)]"
                      style={{
                        background:
                          'linear-gradient(180deg, #FCF8EF 0%, #F4EBD9 100%)',
                      }}
                    >
                      <h4 className="font-serif text-[20px] sm:text-[22px] font-semibold text-[#064C49] leading-[1.2] mb-2">
                        {step.title}
                      </h4>
                      <p className="text-[13.5px] sm:text-[14px] leading-[1.58] text-[#233837]">
                        {step.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="w-full px-3 sm:px-5 lg:px-8">

        {/* Common Questions (FAQ) Balanced 2-Column Accordion */}
        <div className="pt-6 sm:pt-7">
          <div className="mb-5 sm:mb-6 text-left">
            <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#B88A32] mb-1.5 lg:whitespace-nowrap">
              {ADVISORY_OVERVIEW.faqKicker}
            </p>
            <h3
              className="font-serif font-medium text-[#064C49] tracking-[-0.015em] leading-[1.15]"
              style={{ fontSize: 'clamp(1.65rem, 2.5vw, 2.25rem)' }}
            >
              {ADVISORY_OVERVIEW.faqTitle}
            </h3>
            <p className="mt-2 text-[13.5px] sm:text-[14px] leading-[1.55] text-[#233837]">
              {ADVISORY_OVERVIEW.faqSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 lg:gap-x-12">
            {[
              ADVISORY_OVERVIEW.faqItems.slice(0, Math.ceil(ADVISORY_OVERVIEW.faqItems.length / 2)),
              ADVISORY_OVERVIEW.faqItems.slice(Math.ceil(ADVISORY_OVERVIEW.faqItems.length / 2)),
            ].map((columnItems, colIdx) => {
              const offset =
                colIdx === 0
                  ? 0
                  : Math.ceil(ADVISORY_OVERVIEW.faqItems.length / 2);
              return (
                <div
                  key={colIdx}
                  className={`border-[#064C49]/15 divide-y divide-[#064C49]/15 ${
                    colIdx === 0 ? 'border-t border-b lg:border-b' : 'border-b lg:border-t'
                  }`}
                >
                  {columnItems.map((item, itemIdx) => {
                    const idx = offset + itemIdx;
                    const isOpen = openFaqIndex === idx;
                    return (
                      <div key={item.question}>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={`advisory-faq-panel-${idx}`}
                          onClick={() =>
                            setOpenFaqIndex((prev) => (prev === idx ? null : idx))
                          }
                          className="flex w-full min-h-[54px] items-center justify-between gap-4 py-3.5 sm:py-4 text-left transition-colors duration-150 hover:text-[#B88A32]"
                        >
                          <span className="text-[15px] sm:text-[16px] font-medium text-[#064C49]">
                            {item.question}
                          </span>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                              isOpen
                                ? 'rotate-180 text-[#B88A32]'
                                : 'text-[#064C49]/70'
                            }`}
                            aria-hidden="true"
                          />
                        </button>

                        {isOpen && (
                          <div
                            id={`advisory-faq-panel-${idx}`}
                            className="pb-4 pr-8 text-[13.5px] sm:text-[14px] leading-[1.6] text-[#233837] text-justify"
                          >
                            {item.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
