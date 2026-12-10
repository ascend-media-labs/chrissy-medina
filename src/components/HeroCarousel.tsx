import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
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

const SLIDE_DURATION_MS = 6500;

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
    }, SLIDE_DURATION_MS);

    return () => window.clearInterval(interval);
  }, [isPaused, goToNext]);

  const activeSlide = HERO_SLIDES[currentIndex];

  return (
    <section
      id="home"
      aria-label="Hero Showcase"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full overflow-hidden bg-[#021C1A] min-h-[max(540px,100svh)] flex items-center"
    >
      {/* Cinematic Background Slides with Ken Burns Motion */}
      <div className="absolute inset-0" aria-live="polite">
        <AnimatePresence mode="sync">
          {HERO_SLIDES.map((slide, index) => {
            if (index !== currentIndex) return null;
            const hasFailed = failedImages[slide.id];
            return (
              <motion.div
                key={slide.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.05, ease: EDITORIAL_EASE }}
                className="absolute inset-0"
              >
                {!hasFailed ? (
                  <motion.img
                    src={slide.image}
                    alt={slide.alt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [slide.id]: true }))
                    }
                    initial={{ scale: 1.07 }}
                    animate={{ scale: 1.01 }}
                    transition={{ duration: 7.2, ease: 'easeOut' }}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <div className="h-full w-full bg-gradient-to-br from-[#064C49] via-[#043634] to-[#022120]" />
                )}

                {/* Sculpted directional contrast scrim preserving photography depth */}
                <div
                  className="absolute inset-0 bg-gradient-to-r from-[#021D1B]/95 via-[#032927]/72 to-[#021D1B]/25"
                  aria-hidden="true"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#021917]/88 via-transparent to-[#021917]/35"
                  aria-hidden="true"
                />
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Subtle Ambient Gold Glow & Architectural Contour Lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/3 z-10 h-96 w-96 rounded-full bg-[#CDA659]/10 blur-3xl"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 700"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full opacity-40"
      >
        <motion.path
          d="M -60 610 C 220 500, 480 650, 780 540 C 1030 450, 1240 280, 1500 180"
          stroke="#E6BA5E"
          strokeOpacity="0.22"
          strokeWidth="1.15"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.6, delay: 0.2, ease: EDITORIAL_EASE }}
        />
        <motion.path
          d="M -60 645 C 240 535, 500 680, 800 570 C 1050 480, 1260 315, 1500 220"
          stroke="#E6BA5E"
          strokeOpacity="0.14"
          strokeWidth="1"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.8, delay: 0.35, ease: EDITORIAL_EASE }}
        />
      </svg>

      {/* Main Editorial Content Container */}
      <div className="relative z-20 w-full px-3 sm:px-5 lg:px-8 pt-[92px] pb-[78px] sm:pt-[102px] sm:pb-[86px] lg:pt-[104px] lg:pb-[88px]">
        <div className="max-w-4xl">
          {/* Eyebrow + Animated Gold Rule + Active Slide Focus Pill */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05, ease: EDITORIAL_EASE }}
            className="flex flex-wrap items-center gap-3 mb-4"
          >
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.65, delay: 0.12, ease: EDITORIAL_EASE }}
              className="h-px w-9 origin-left bg-[#CDA659]"
              aria-hidden="true"
            />
            <p className="text-[11px] sm:text-[11.5px] font-semibold tracking-[0.2em] uppercase text-[#CDA659]">
              Chrissy Medina <span className="mx-1.5 text-white/35" aria-hidden="true">·</span> GTM &amp; Revenue Advisor
            </p>
            <AnimatePresence mode="wait">
              <motion.span
                key={activeSlide.id}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                className="hidden sm:inline-flex items-center rounded-full border border-[#CDA659]/35 bg-[#032422]/60 px-3 py-0.5 text-[10.5px] font-medium tracking-[0.06em] text-[#EAD7B1] backdrop-blur-xs"
              >
                {activeSlide.focusLabel}
              </motion.span>
            </AnimatePresence>
          </motion.div>

          {/* Editorial Serif Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.14, ease: EDITORIAL_EASE }}
            className="font-serif font-medium text-white leading-[1.07] tracking-[-0.015em] mb-4 sm:mb-5"
            style={{ fontSize: 'clamp(2.15rem, 3.85vw, 3.55rem)' }}
          >
            Build Revenue with Clarity.{' '}
            <span className="block sm:inline">
              Lead Growth with{' '}
              <em className="italic font-normal bg-gradient-to-r from-[#F6E2B8] via-[#E6BA5E] to-[#D4A041] bg-clip-text text-transparent">
                Confidence.
              </em>
            </span>
          </motion.h1>

          {/* Subheadline with Animated Gold Vertical Accent */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: EDITORIAL_EASE }}
            className="flex items-stretch gap-3.5 mb-6 sm:mb-8"
          >
            <motion.span
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.65, delay: 0.3, ease: EDITORIAL_EASE }}
              aria-hidden="true"
              className="hidden sm:block w-[2px] origin-top rounded-full bg-gradient-to-b from-[#F2CC74] to-[#B88A32]/50 shrink-0 my-0.5"
            />
            <p className="text-[14.5px] sm:text-[16px] lg:text-[17px] leading-[1.6] text-white/92 font-normal max-w-2xl">
              Strategic GTM and revenue advisory for businesses ready to turn ambition into measurable growth.
            </p>
          </motion.div>

          {/* Luxury Pill CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.34, ease: EDITORIAL_EASE }}
            className="flex flex-wrap items-center gap-3.5"
          >
            <button
              type="button"
              onClick={onExploreAdvisory}
              className="group inline-flex min-h-[46px] items-center gap-2.5 rounded-full bg-gradient-to-r from-[#F3CE7A] via-[#EAC063] to-[#DA9F3A] px-6 sm:px-7 py-2.5 text-[13.5px] font-semibold tracking-[0.02em] text-[#042B29] whitespace-nowrap shrink-0 transition-all duration-300 ease-out hover:scale-[1.02] hover:brightness-105 shadow-[0_10px_24px_-6px_rgba(232,189,98,0.45)] hover:shadow-[0_14px_28px_-6px_rgba(232,189,98,0.6)]"
            >
              <span>Explore My Advisory</span>
              <ArrowRight
                className="h-4 w-4 text-[#042B29] transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={onLetsTalk}
              className="group inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#CDA659]/70 bg-[#032422]/55 backdrop-blur-md px-6 sm:px-7 py-2.5 text-[13.5px] font-semibold tracking-[0.02em] text-white whitespace-nowrap shrink-0 transition-all duration-300 ease-out hover:scale-[1.02] hover:border-[#F4D484] hover:bg-[#B88A32]/20"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight
                className="h-4 w-4 text-[#E6BA5E] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </motion.div>
        </div>
      </div>

      {/* Bottom Carousel Bar with Animated Progress Indicators */}
      <div className="absolute inset-x-0 bottom-0 z-20 border-t border-white/15 bg-[#021917]/65 backdrop-blur-md">
        <div className="flex w-full flex-wrap items-center justify-between gap-4 px-3 sm:px-5 lg:px-8 py-2.5">
          {/* Slide Context */}
          <div className="hidden sm:flex items-center gap-3 text-[12px] tracking-[0.04em] text-white/85 min-w-0">
            <span className="font-semibold text-[#E6BA5E] tabular-nums shrink-0">
              0{currentIndex + 1} / 0{totalSlides}
            </span>
            <span className="text-white/30 shrink-0" aria-hidden="true">·</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={activeSlide.id}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                className="truncate"
              >
                {activeSlide.caption}
              </motion.span>
            </AnimatePresence>
          </div>

          {/* Architectural Pagination Indicators with Live Progress Fill */}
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
                    className={`relative block h-[3px] overflow-hidden rounded-full transition-all duration-300 ${
                      isSelected
                        ? 'w-12 bg-white/25'
                        : 'w-5 bg-white/30 group-hover:bg-white/65'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        key={`${slide.id}-${isPaused ? 'paused' : 'play'}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: isPaused ? 0.35 : 1 }}
                        transition={{
                          duration: isPaused ? 0.3 : SLIDE_DURATION_MS / 1000,
                          ease: 'linear',
                        }}
                        className="absolute inset-0 origin-left bg-gradient-to-r from-[#F3CE7A] to-[#CDA659]"
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Playback & Slide Navigation */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-white/80 hover:text-[#E6BA5E] hover:bg-white/5 transition-colors duration-150"
              aria-label={isPaused ? 'Resume carousel' : 'Pause carousel'}
              title={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
            >
              {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={goToPrev}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white hover:border-[#E6BA5E] hover:text-[#E6BA5E] hover:bg-white/5 transition-colors duration-150"
              aria-label="Previous slide"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goToNext}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white hover:border-[#E6BA5E] hover:text-[#E6BA5E] hover:bg-white/5 transition-colors duration-150"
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
