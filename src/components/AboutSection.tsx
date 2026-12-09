import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, MessageSquare, TrendingUp, UserCheck, Users } from 'lucide-react';
import { ABOUT_CONTENT } from '../data/brandContent';
import { EDITORIAL_EASE } from './MotionPrimitives';

interface AboutSectionProps {
  onWorkWithMe: () => void;
  onViewSpeaking: () => void;
  onExploreCommunity?: () => void;
  showStory?: boolean;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  onWorkWithMe,
  onViewSpeaking,
  onExploreCommunity,
  showStory = false,
}) => {
  const [imgError, setImgError] = useState(false);
  const [storyImgError, setStoryImgError] = useState(false);
  const [communityImgError, setCommunityImgError] = useState(false);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-white border-b border-[#064C49]/10"
    >
      {/* Top Hero Banner (Design 02 — Deep Emerald Teal & Gold Card Separated from Hero) */}
      <div className="bg-white py-6 sm:py-8 lg:py-9">
        <div className="w-full px-3 sm:px-5 lg:px-8">
          <div
            className="relative w-full overflow-hidden rounded-2xl border border-[#C99C3F]/45 ring-1 ring-inset ring-[#F4D484]/15 shadow-[0_22px_50px_-16px_rgba(3,36,34,0.45)] lg:min-h-[370px] xl:min-h-[395px] flex flex-col justify-center"
            style={{
              background:
                'linear-gradient(105deg, #022623 0%, #043B35 38%, #06463F 64%, #02211F 100%)',
            }}
          >
            {/* Subtle Ambient Emerald & Champagne Backlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/4 h-72 w-96 rounded-full bg-[#0B5A53]/22 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_76%_48%,rgba(230,186,94,0.14)_0%,rgba(13,92,84,0.12)_38%,transparent_68%)]"
            />

            {/* Desktop Right Artwork: Premium Double Gold Halo + Contour Waves + Softly Shadowed Cutout */}
            {!imgError ? (
              <div
                aria-hidden="true"
                className="hidden lg:flex pointer-events-none select-none absolute inset-y-0 right-0 w-[47%] xl:w-[45%] items-start justify-center overflow-hidden z-0"
              >
                {/* Premium Gold Halo, Inner Glow & Architectural Contour Waves */}
                <svg
                  viewBox="0 0 640 420"
                  fill="none"
                  preserveAspectRatio="xMidYMid slice"
                  className="absolute inset-0 h-full w-full"
                >
                  <defs>
                    <radialGradient id="aboutHaloFill" cx="50%" cy="54%" r="50%">
                      <stop offset="0%" stopColor="#E6BA5E" stopOpacity="0.22" />
                      <stop offset="48%" stopColor="#9E8242" stopOpacity="0.14" />
                      <stop offset="82%" stopColor="#0D4F48" stopOpacity="0.12" />
                      <stop offset="100%" stopColor="#022A2A" stopOpacity="0" />
                    </radialGradient>
                    <linearGradient id="aboutHaloRing" x1="15%" y1="0%" x2="85%" y2="100%">
                      <stop offset="0%" stopColor="#FCE4A6" stopOpacity="0.95" />
                      <stop offset="45%" stopColor="#DDA94B" stopOpacity="0.85" />
                      <stop offset="100%" stopColor="#8C651E" stopOpacity="0.35" />
                    </linearGradient>
                    <linearGradient id="aboutWaveGold" x1="0%" y1="50%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#E6BA5E" stopOpacity="0.05" />
                      <stop offset="50%" stopColor="#F4D484" stopOpacity="0.28" />
                      <stop offset="100%" stopColor="#C89638" stopOpacity="0.1" />
                    </linearGradient>
                  </defs>

                  {/* Soft Backlight Halo Fill */}
                  <motion.circle
                    cx="335"
                    cy="242"
                    r="205"
                    fill="url(#aboutHaloFill)"
                    initial={{ opacity: 0, scale: 0.86 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.15 }}
                    animate={{
                      scale: [1, 1.04, 1],
                      opacity: [0.85, 1, 0.85],
                    }}
                    transition={{
                      duration: 6.5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    style={{ transformOrigin: '335px 242px' }}
                  />

                  {/* Outer Delicate Hairline Orbit */}
                  <motion.circle
                    cx="335"
                    cy="242"
                    r="212"
                    stroke="#F4D484"
                    strokeOpacity="0.24"
                    strokeWidth="0.95"
                    strokeDasharray="120 18 32 18"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.15 }}
                    animate={{ rotate: 360 }}
                    transition={{
                      opacity: { duration: 0.8, ease: EDITORIAL_EASE },
                      scale: { duration: 0.9, ease: EDITORIAL_EASE },
                      rotate: { duration: 48, repeat: Infinity, ease: 'linear' },
                    }}
                    style={{ transformOrigin: '335px 242px' }}
                  />

                  {/* Primary Gold Halo Ring */}
                  <motion.circle
                    cx="335"
                    cy="242"
                    r="192"
                    stroke="url(#aboutHaloRing)"
                    strokeWidth="2.2"
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 1.15, delay: 0.08, ease: EDITORIAL_EASE }}
                  />

                  {/* Flowing Architectural Golden Contour Waves */}
                  <motion.path
                    d="M -80 355 C 75 295, 225 385, 380 325 C 495 280, 575 190, 670 120"
                    stroke="url(#aboutWaveGold)"
                    strokeWidth="1.25"
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 1.15, delay: 0.12, ease: EDITORIAL_EASE }}
                  />
                  <motion.path
                    d="M -80 370 C 82 310, 232 398, 390 340 C 505 295, 582 208, 675 140"
                    stroke="url(#aboutWaveGold)"
                    strokeWidth="1.15"
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 1.15, delay: 0.2, ease: EDITORIAL_EASE }}
                  />
                  <motion.path
                    d="M -80 385 C 90 325, 240 411, 400 355 C 515 310, 590 226, 680 160"
                    stroke="#E6BA5E"
                    strokeOpacity="0.18"
                    strokeWidth="1"
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 1.15, delay: 0.28, ease: EDITORIAL_EASE }}
                  />
                  <motion.path
                    d="M -80 400 C 98 340, 248 424, 410 370 C 525 325, 598 244, 685 180"
                    stroke="#E6BA5E"
                    strokeOpacity="0.13"
                    strokeWidth="0.9"
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 1.15, delay: 0.36, ease: EDITORIAL_EASE }}
                  />
                  <motion.path
                    d="M -80 415 C 106 355, 256 437, 420 385 C 535 340, 606 262, 690 200"
                    stroke="#E6BA5E"
                    strokeOpacity="0.09"
                    strokeWidth="0.85"
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 1.15, delay: 0.44, ease: EDITORIAL_EASE }}
                  />
                </svg>

                {/* Subtle Soft Ambient Shadow Behind Subject */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-10 h-[310px] w-[220px] rounded-full bg-[#011312]/45 blur-2xl"
                />

                <motion.img
                  src={ABOUT_CONTENT.bannerPortraitImage}
                  alt={ABOUT_CONTENT.portraitAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  initial={{ opacity: 0, y: 48 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.75, delay: 0.12, ease: EDITORIAL_EASE }}
                  className="relative z-10 mt-3 h-[192%] w-auto max-w-none object-contain object-top drop-shadow-[0_16px_26px_rgba(1,18,17,0.62)] drop-shadow-[0_4px_10px_rgba(0,0,0,0.35)]"
                />
              </div>
            ) : null}

            {/* Foreground Content */}
            <div className="relative z-10 px-6 sm:px-10 lg:px-12 pt-8 pb-0 lg:py-11 xl:py-12">
              <div className="lg:max-w-[53%] xl:max-w-[580px] text-left">
                {/* Kicker + Gold Hairline */}
                <div className="flex items-center gap-3.5 mb-2.5">
                  <p className="text-[11px] sm:text-[11.5px] font-medium tracking-[0.2em] uppercase text-[#F1ECE0] whitespace-nowrap">
                    {ABOUT_CONTENT.kicker}
                  </p>
                  <span
                    aria-hidden="true"
                    className="hidden sm:inline-block h-px w-16 md:w-24 bg-gradient-to-r from-[#E5BD67] to-[#E5BD67]/35"
                  />
                </div>

                {/* Display Headline */}
                <h2
                  id="about-heading"
                  className="font-serif font-bold text-white leading-[1.06] tracking-[-0.02em] mb-2.5"
                  style={{ fontSize: 'clamp(2.15rem, 3.8vw, 3.45rem)' }}
                >
                  {ABOUT_CONTENT.headlineLead}{' '}
                  <span className="text-[#E6BA5E]">{ABOUT_CONTENT.headlineName}</span>
                </h2>

                {/* Subheadline */}
                <p className="text-[16px] sm:text-[18px] font-normal text-white/95 leading-[1.35] mb-3.5">
                  {ABOUT_CONTENT.subheadlineLead}{' '}
                  <em className="font-serif italic font-normal text-[#E6BA5E]">
                    {ABOUT_CONTENT.subheadlineAccent}
                  </em>
                </p>

                {/* Body Copy with Thin Vertical Gold Line */}
                <div className="flex items-stretch gap-3.5 max-w-[520px] mb-5">
                  <span
                    aria-hidden="true"
                    className="w-[2.5px] shrink-0 rounded-full bg-gradient-to-b from-[#F2CC74] to-[#C8932E] my-0.5"
                  />
                  <p className="text-[14px] sm:text-[15px] leading-[1.55] text-[#DCE6E4]">
                    {ABOUT_CONTENT.description}
                  </p>
                </div>

                {/* Pill Action Buttons */}
                <div className="flex flex-wrap items-center gap-3 pb-6 lg:pb-0">
                  <button
                    type="button"
                    onClick={onWorkWithMe}
                    className="group inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#F3CE7A] via-[#EAC063] to-[#DA9F3A] px-6 py-2 text-[13.5px] font-semibold text-[#042B29] whitespace-nowrap shrink-0 shadow-[0_8px_20px_-6px_rgba(232,189,98,0.45)] transition-all duration-200 hover:brightness-105"
                  >
                    <span>{ABOUT_CONTENT.primaryCta}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>

                  <button
                    type="button"
                    onClick={onViewSpeaking}
                    className="inline-flex min-h-[42px] items-center justify-center rounded-full border border-[#E5BD67]/85 bg-transparent px-7 py-2 text-[13.5px] font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-white/10 hover:border-[#F3CE7A]"
                  >
                    {ABOUT_CONTENT.secondaryCta}
                  </button>
                </div>
              </div>
            </div>

            {/* Mobile/Tablet Portrait Banner Strip */}
            {!imgError ? (
              <div className="lg:hidden relative w-full h-[270px] sm:h-[310px] overflow-hidden flex items-start justify-center">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-[-40px] h-[250px] w-[250px] sm:h-[290px] sm:w-[290px] rounded-full border-2 border-[#E6BA5E]/75 bg-[radial-gradient(circle,rgba(158,130,66,0.26)_0%,rgba(2,42,42,0)_72%)]"
                />
                <motion.img
                  src={ABOUT_CONTENT.bannerPortraitImage}
                  alt={ABOUT_CONTENT.portraitAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.7, delay: 0.1, ease: EDITORIAL_EASE }}
                  className="relative z-10 mt-2 h-[192%] w-auto max-w-none object-contain object-top drop-shadow-[0_14px_24px_rgba(1,18,17,0.58)] drop-shadow-[0_4px_8px_rgba(0,0,0,0.32)]"
                />
              </div>
            ) : (
              <div className="lg:hidden flex items-center justify-center py-8 text-center">
                <div>
                  <UserCheck className="h-8 w-8 text-[#E6BA5E] mx-auto mb-2" />
                  <p className="font-serif text-sm text-white">Chrissy Medina</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* My Story & Community Blocks (Displayed ONLY on the standalone About Us page) */}
      {showStory && (
        <>
          <div className="border-t border-[#064C49]/12 bg-[#F4EFE6]/75 py-8 sm:py-10">
            <div className="w-full px-3 sm:px-5 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Left Column: Studio Headshot */}
                <div className="lg:col-span-5 flex justify-center lg:justify-start">
                  <div className="w-full max-w-[360px] sm:max-w-[400px] lg:max-w-[430px] overflow-hidden rounded-xl border border-[#B88A32]/45 bg-[#F4F6F8] aspect-square shadow-[0_12px_28px_-10px_rgba(6,76,73,0.16)]">
                    {!storyImgError ? (
                      <img
                        src={ABOUT_CONTENT.story.image}
                        alt={ABOUT_CONTENT.story.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() => setStoryImgError(true)}
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-[#FAF9F6] p-6 text-center">
                        <UserCheck className="h-8 w-8 text-[#B88A32] mb-2" />
                        <p className="font-serif text-sm text-[#064C49]">Chrissy Medina</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Column: My Story + Community Leadership */}
                <div className="lg:col-span-7 text-left">
                  <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#B88A32] mb-2 lg:whitespace-nowrap">
                    {ABOUT_CONTENT.story.kicker}
                  </p>

                  <h3
                    className="font-serif font-medium text-[#064C49] leading-[1.16] tracking-[-0.015em] mb-4"
                    style={{ fontSize: 'clamp(1.65rem, 2.7vw, 2.4rem)' }}
                  >
                    {ABOUT_CONTENT.story.headlineLead}{' '}
                    <em className="italic font-normal text-[#B88A32]">
                      {ABOUT_CONTENT.story.headlineAccent}
                    </em>
                  </h3>

                  <div className="space-y-3.5 text-[14.5px] sm:text-[15.5px] leading-[1.65] text-[#233837]">
                    <p>{ABOUT_CONTENT.story.paragraph1}</p>
                    <p>
                      {ABOUT_CONTENT.story.paragraph2Lead}{' '}
                      <strong className="font-semibold text-[#064C49]">
                        {ABOUT_CONTENT.story.paragraph2Bold}
                      </strong>
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#064C49]/15">
                    <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#B88A32] mb-2.5">
                      {ABOUT_CONTENT.story.communityKicker}
                    </p>
                    <ul className="space-y-1.5 text-[14px] sm:text-[14.5px] font-medium text-[#064C49]">
                      {ABOUT_CONTENT.story.communities.map((community) => (
                        <li key={community}>{community}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Community — AI Women Leaders */}
          <div className="border-t border-[#064C49]/12 bg-white py-8 sm:py-10">
            <div className="w-full px-3 sm:px-5 lg:px-8">
              <div
                className="relative w-full overflow-hidden rounded-2xl border border-[#B88A32]/40 shadow-[0_18px_42px_-16px_rgba(3,36,34,0.34)] p-5 sm:p-7 lg:p-8"
                style={{
                  background:
                    'linear-gradient(90deg, #022D2A 0%, #043832 38%, #03302D 72%, #022625 100%)',
                }}
              >
                {/* Subtle Golden Contour Waves */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 1200 320"
                  fill="none"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 h-full w-full z-0"
                >
                  <path
                    d="M 650 320 C 760 220, 880 185, 1010 270 C 1090 320, 1150 315, 1210 295"
                    stroke="#E6BA5E"
                    strokeOpacity="0.18"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M 680 320 C 785 235, 895 205, 1020 282 C 1095 326, 1155 320, 1210 304"
                    stroke="#E6BA5E"
                    strokeOpacity="0.14"
                    strokeWidth="1"
                  />
                  <path
                    d="M 710 320 C 810 250, 910 225, 1030 294 C 1100 332, 1160 326, 1210 312"
                    stroke="#E6BA5E"
                    strokeOpacity="0.1"
                    strokeWidth="1"
                  />
                </svg>

                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-center">
                  {/* Left Column: Gold-Bordered Community Session Photo */}
                  <div className="lg:col-span-5">
                    <div className="w-full overflow-hidden rounded-xl border border-[#E5BD67]/75 bg-[#022120] aspect-[16/10] shadow-[0_14px_30px_-10px_rgba(0,0,0,0.45)]">
                      {!communityImgError ? (
                        <img
                          src={ABOUT_CONTENT.community.image}
                          alt={ABOUT_CONTENT.community.imageAlt}
                          referrerPolicy="no-referrer"
                          onError={() => setCommunityImgError(true)}
                          className="h-full w-full object-cover object-center"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center bg-[#032D2B] p-6 text-center">
                          <UserCheck className="h-8 w-8 text-[#E6BA5E] mb-2" />
                          <p className="font-serif text-sm text-white">
                            AI Women Leaders
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Middle Column: Kicker, Headline, Description & Gold Pill CTA */}
                  <div className="lg:col-span-4 text-left">
                    <div className="flex items-center gap-3 mb-2.5">
                      <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#F1ECE0] whitespace-nowrap">
                        {ABOUT_CONTENT.community.kicker}
                      </p>
                      <span
                        aria-hidden="true"
                        className="h-px w-16 bg-gradient-to-r from-[#E5BD67] to-[#E5BD67]/30"
                      />
                    </div>

                    <h3
                      className="font-serif font-bold text-white leading-[1.08] tracking-[-0.02em] mb-3.5"
                      style={{ fontSize: 'clamp(1.9rem, 2.9vw, 2.75rem)' }}
                    >
                      {ABOUT_CONTENT.community.headlineLead}{' '}
                      <em className="italic font-normal text-[#E6BA5E]">
                        {ABOUT_CONTENT.community.headlineAccent}
                      </em>
                    </h3>

                    <p className="text-[14px] sm:text-[15px] leading-[1.6] text-[#DCE6E4] max-w-md mb-6">
                      {ABOUT_CONTENT.community.description}
                    </p>

                    <button
                      type="button"
                      onClick={onExploreCommunity ?? onWorkWithMe}
                      className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#F3CE7A] via-[#EAC063] to-[#DA9F3A] px-6 py-2.5 text-[13.5px] font-semibold text-[#042B29] whitespace-nowrap shrink-0 shadow-[0_8px_20px_-6px_rgba(232,189,98,0.45)] transition-all duration-200 hover:brightness-105"
                    >
                      <span>{ABOUT_CONTENT.community.ctaLabel}</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {/* Right Column: Connect / Learn / Grow Pillars */}
                  <div className="lg:col-span-3 lg:border-l lg:border-white/15 lg:pl-7 pt-5 lg:pt-0 border-t lg:border-t-0 border-white/15">
                    <ul className="space-y-5">
                      {ABOUT_CONTENT.community.pillars.map((pillar) => {
                        const Icon =
                          pillar.id === 'connect'
                            ? Users
                            : pillar.id === 'learn'
                              ? MessageSquare
                              : TrendingUp;
                        return (
                          <li key={pillar.id} className="flex items-start gap-3.5">
                            <Icon
                              className="h-5 w-5 text-[#E6BA5E] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <div>
                              <h4 className="text-[15px] font-semibold text-white leading-snug mb-0.5">
                                {pillar.title}
                              </h4>
                              <p className="text-[12.5px] leading-[1.45] text-[#DCE6E4]/85">
                                {pillar.description}
                              </p>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </section>
  );
};
