import React, { useCallback, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from 'lucide-react';
import { HERO_SLIDES } from '../data/brandContent';
import { EDITORIAL_EASE } from './MotionPrimitives';

interface HeroCarouselProps {
  onExploreAdvisory: () => void;
  onLetsTalk: () => void;
}

export const HeroCarousel: React.FC<HeroCarouselProps> = ({
  onExploreAdvisory,
  onLetsTalk,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const totalSlides = HERO_SLIDES.length;

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (isPaused || prefersReducedMotion) {
      return;
    }

    const interval = window.setInterval(() => {
      goToNext();
    }, 6500);

    return () => window.clearInterval(interval);
  }, [isPaused, goToNext]);

  const activeSlide = HERO_SLIDES[currentIndex];

  return (
    <section
      id="home"
      aria-label="Hero Showcase"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full overflow-hidden bg-[#032422] min-h-[max(540px,100svh)] flex items-center"
    >
      {/* Background Editorial Carousel Slides */}
      <div className="absolute inset-0" aria-live="polite">
        {HERO_SLIDES.map((slide, index) => {
          const isCurrent = index === currentIndex;
          const hasFailed = failedImages[slide.id];
          return (
            <div
              key={slide.id}
              aria-hidden={!isCurrent}
              className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                isCurrent ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              {!hasFailed ? (
                <img
                  src={slide.image}
                  alt={slide.alt}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [slide.id]: true }))
                  }
                  className={`h-full w-full object-cover object-center transition-transform duration-[6500ms] ease-out ${
                    isCurrent ? 'scale-[1.03]' : 'scale-100'
                  }`}
                />
              ) : (
                <div className="h-full w-full bg-gradient-to-br from-[#064C49] via-[#043634] to-[#022120]" />
              )}

              {/* Sculpted directional contrast scrim preserving natural photography richness */}
              <div
                className="absolute inset-0 bg-gradient-to-r from-[#032220]/94 via-[#032927]/70 to-[#032220]/20"
                aria-hidden="true"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#021b19]/80 via-transparent to-[#021b19]/25"
                aria-hidden="true"
              />
            </div>
          );
        })}
      </div>

      {/* Subtle Architectural Top Hairline Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-[#B88A32]/65 via-[#B88A32]/20 to-transparent"
      />

      {/* Main Editorial Content Container */}
      <div className="relative z-20 w-full px-3 sm:px-5 lg:px-8 pt-[92px] pb-[72px] sm:pt-[102px] sm:pb-[82px] lg:pt-[104px] lg:pb-[84px]">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05, ease: EDITORIAL_EASE }}
            className="flex items-center gap-3 mb-4"
          >
            <span className="h-px w-9 bg-[#CDA659]" aria-hidden="true" />
            <p className="text-[11px] sm:text-[11.5px] font-semibold tracking-[0.18em] uppercase text-[#CDA659]">
              Chrissy Medina <span className="mx-1.5 text-white/35" aria-hidden="true">·</span> GTM &amp; Revenue Advisor
            </p>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14, ease: EDITORIAL_EASE }}
            className="font-serif font-medium text-white leading-[1.08] tracking-[-0.015em] mb-4 sm:mb-5"
            style={{ fontSize: 'clamp(2.1rem, 3.7vw, 3.35rem)' }}
          >
            Build Revenue with Clarity.{' '}
            <span className="block sm:inline">
              Lead Growth with{' '}
              <em className="italic font-normal text-[#EAD7B1]">Confidence.</em>
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: EDITORIAL_EASE }}
            className="flex items-stretch gap-3.5 mb-6 sm:mb-7"
          >
            <span
              aria-hidden="true"
              className="hidden sm:block w-px bg-[#B88A32]/70 shrink-0 my-0.5"
            />
            <p className="text-[14.5px] sm:text-[16px] lg:text-[17px] leading-[1.55] text-white/92 font-normal max-w-2xl">
              Strategic GTM and revenue advisory for businesses ready to turn ambition into measurable growth.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.34, ease: EDITORIAL_EASE }}
            className="flex flex-wrap items-center gap-3.5"
          >
            <button
              type="button"
              onClick={onExploreAdvisory}
              className="group inline-flex min-h-[46px] items-center gap-2.5 bg-[#FAF9F6] px-6 sm:px-7 py-2.5 text-[13.5px] font-semibold tracking-[0.02em] text-[#064C49] whitespace-nowrap shrink-0 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-white shadow-[0_6px_18px_rgba(0,0,0,0.2)] hover:shadow-[0_12px_26px_rgba(0,0,0,0.28)]"
            >
              <span>Explore My Advisory</span>
              <ArrowRight
                className="h-4 w-4 text-[#B88A32] transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={onLetsTalk}
              className="inline-flex min-h-[46px] items-center gap-2 border border-[#CDA659]/65 bg-[#032422]/45 backdrop-blur-xs px-6 sm:px-7 py-2.5 text-[13.5px] font-semibold tracking-[0.02em] text-white whitespace-nowrap shrink-0 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#CDA659] hover:bg-[#B88A32]/15"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-4 w-4 text-[#CDA659]" aria-hidden="true" />
            </button>
          </motion.div>
        </div>
      </div>

      {/* Refined Bottom Carousel Bar */}
      <div className="absolute inset-x-0 bottom-0 z-20 border-t border-white/15 bg-[#021b19]/55 backdrop-blur-sm">
        <div className="flex w-full flex-wrap items-center justify-between gap-4 px-3 sm:px-5 lg:px-8 py-2">
          {/* Slide Context */}
          <div className="hidden sm:flex items-center gap-3 text-[12px] tracking-[0.04em] text-white/85">
            <span className="font-semibold text-[#CDA659] tabular-nums">
              0{currentIndex + 1} / 0{totalSlides}
            </span>
            <span className="text-white/30" aria-hidden="true">·</span>
            <span>{activeSlide.caption}</span>
          </div>

          {/* Architectural Pagination Indicators */}
          <div
            className="flex items-center gap-2.5"
            role="tablist"
            aria-label="Hero slide pagination"
          >
            {HERO_SLIDES.map((slide, index) => {
              const isSelected = index === currentIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`View slide ${index + 1}: ${slide.caption}`}
                  onClick={() => setCurrentIndex(index)}
                  className="group flex min-h-[34px] items-center px-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88A32]"
                >
                  <span
                    className={`block h-[2.5px] transition-all duration-300 ${
                      isSelected
                        ? 'w-11 bg-[#CDA659]'
                        : 'w-5 bg-white/30 group-hover:bg-white/65'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Playback & Slide Navigation */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center text-white/80 hover:text-[#CDA659] transition-colors duration-150"
              aria-label={isPaused ? 'Resume carousel' : 'Pause carousel'}
              title={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
            >
              {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={goToPrev}
              className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center border border-white/20 text-white hover:border-[#CDA659] hover:text-[#CDA659] transition-colors duration-150"
              aria-label="Previous slide"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goToNext}
              className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center border border-white/20 text-white hover:border-[#CDA659] hover:text-[#CDA659] transition-colors duration-150"
              aria-label="Next slide"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
