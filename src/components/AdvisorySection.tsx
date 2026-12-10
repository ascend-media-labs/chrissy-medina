import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { ADVISORY_OVERVIEW } from '../data/brandContent';

export const AdvisorySection: React.FC = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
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
      <div className="mb-6 w-full border-y border-[#064C49]/12 bg-[#F2ECE1]/75 py-4 sm:py-5">
        <div className="w-full px-3 sm:px-5 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {ADVISORY_OVERVIEW.metrics.map((metric) => (
              <div
                key={metric.label}
                className="border-l border-[#B88A32]/70 pl-3.5 sm:pl-4 space-y-1"
              >
                <p className="font-sans text-[22px] sm:text-[26px] font-bold tracking-[-0.02em] leading-none text-[#9E6E1E] tabular-nums">
                  {metric.value}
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

      {/* How We Start 3-Step Band (Full-Bleed Edge-to-Edge) */}
      <div className="w-full border-y border-[#064C49]/12 bg-[#F2ECE1]/75 py-3 sm:py-4">
        <div className="w-full px-3 sm:px-5 lg:px-8">
          <h3
            className="font-serif font-medium text-[#064C49] tracking-[-0.015em] leading-[1.15] mb-5 lg:whitespace-nowrap"
            style={{ fontSize: 'clamp(1.5rem, 2.2vw, 2rem)' }}
          >
            {ADVISORY_OVERVIEW.howWeStartTitle}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10">
            {ADVISORY_OVERVIEW.howWeStartSteps.map((step) => (
              <div key={step.number} className="space-y-1.5">
                <p className="font-sans text-[20px] sm:text-[22px] font-bold tracking-[-0.01em] text-[#9E6E1E] tabular-nums">
                  {step.number}
                </p>
                <h4 className="font-serif text-[18px] sm:text-[19px] font-medium text-[#064C49] leading-[1.25]">
                  {step.title}
                </h4>
                <p className="text-[13.5px] sm:text-[14px] leading-[1.55] text-[#233837]">
                  {step.description}
                </p>
              </div>
            ))}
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
