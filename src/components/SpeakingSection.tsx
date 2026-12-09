import React, { useState } from 'react';
import { Mic2 } from 'lucide-react';
import { SPEAKING_CONTENT } from '../data/brandContent';

interface SpeakingSectionProps {
  showDetails?: boolean;
}

export const SpeakingSection: React.FC<SpeakingSectionProps> = ({
  showDetails = false,
}) => {
  const [imgError, setImgError] = useState(false);
  const [sessionImgError, setSessionImgError] = useState(false);
  const [panelImgError, setPanelImgError] = useState(false);

  return (
    <section
      id="speaking"
      aria-labelledby="speaking-heading"
      className="bg-white border-b border-[#064C49]/10"
    >
      {/* Top Speaking Intro Block (Shown on both Home and Speaking) */}
      <div className="py-6 sm:py-8">
        <div className="w-full px-3 sm:px-5 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 items-center justify-between">
            {/* Left Column: Speaking Copy */}
            <div className="flex-1 w-full text-left">
              <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#B88A32] mb-2.5 lg:whitespace-nowrap">
                {SPEAKING_CONTENT.kicker}
              </p>

              <h2
                id="speaking-heading"
                className="font-serif font-medium text-[#064C49] leading-[1.08] tracking-[-0.02em] mb-4"
                style={{ fontSize: 'clamp(2.2rem, 3.8vw, 3.45rem)' }}
              >
                {SPEAKING_CONTENT.headlineLead}
                <span className="block font-serif italic font-normal text-[#B88A32] mt-0.5">
                  {SPEAKING_CONTENT.headlineAccent}
                </span>
              </h2>

              <p className="text-[15px] sm:text-[16.5px] leading-[1.65] text-[#233837] max-w-4xl">
                {SPEAKING_CONTENT.description}
              </p>
            </div>

            {/* Right Column: Stage Portrait (Original 4:5 Ratio, Compact Height) */}
            <div className="shrink-0 flex justify-center lg:justify-end">
              <div className="h-[260px] sm:h-[290px] lg:h-[315px] aspect-[4/5] overflow-hidden rounded-xl border border-[#B88A32]/45 bg-[#042c2a] shadow-[0_14px_34px_-12px_rgba(6,76,73,0.2)]">
                {!imgError ? (
                  <img
                    src={SPEAKING_CONTENT.stageImage}
                    alt={SPEAKING_CONTENT.stageImageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#064C49] to-[#032422] p-6 text-center text-white">
                    <Mic2 className="h-8 w-8 text-[#CDA659] mb-2" />
                    <p className="font-serif text-base">
                      Conversations on what&rsquo;s next at work
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Proposed Topics, Formats & Selected Moments (Displayed ONLY on the standalone Speaking page) */}
      {showDetails && (
        <>
          <div className="border-t border-[#064C49]/12 bg-[#F4EFE6]/75 py-6 sm:py-8">
            <div className="w-full px-3 sm:px-5 lg:px-8">
              {/* Proposed Topics Header */}
              <div className="mb-7 sm:mb-8 text-left">
                <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#B88A32] mb-2 lg:whitespace-nowrap">
                  {SPEAKING_CONTENT.proposedTopics.kicker}
                </p>
                <h3
                  className="font-serif font-medium text-[#064C49] leading-[1.14] tracking-[-0.015em] mb-2 lg:whitespace-nowrap"
                  style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.5rem)' }}
                >
                  {SPEAKING_CONTENT.proposedTopics.headline}
                </h3>
                <p className="text-[14.5px] sm:text-[15.5px] leading-[1.55] text-[#233837]">
                  {SPEAKING_CONTENT.proposedTopics.subtitle}
                </p>
              </div>

              {/* 3-Column Proposed Topics Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-10">
                {SPEAKING_CONTENT.proposedTopics.items.map((topic) => (
                  <div key={topic.title} className="pt-4 border-t-[1.5px] border-[#B88A32]">
                    <h4 className="font-serif text-[19px] sm:text-[21px] font-medium text-[#064C49] leading-[1.28] mb-2.5">
                      {topic.title}
                    </h4>
                    <p className="text-[14px] sm:text-[14.5px] leading-[1.65] text-[#233837]">
                      {topic.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* Formats Band */}
              <div className="mt-10 sm:mt-12 pt-7 border-t border-[#064C49]/15 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-4">
                  <h4 className="font-serif text-[20px] sm:text-[22px] font-medium text-[#064C49]">
                    {SPEAKING_CONTENT.formatsTitle}
                  </h4>
                </div>

                <ul className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3.5">
                  {SPEAKING_CONTENT.formats.map((format) => (
                    <li
                      key={format}
                      className="flex items-center gap-3 text-[15px] sm:text-[15.5px] font-medium text-[#064C49]"
                    >
                      <span
                        aria-hidden="true"
                        className="h-px w-3.5 bg-[#B88A32] shrink-0"
                      />
                      <span>{format}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Selected Moments Gallery */}
          <div className="border-t border-[#064C49]/12 bg-white py-9 sm:py-11">
            <div className="w-full px-3 sm:px-5 lg:px-8">
              <div className="mb-7 sm:mb-8 text-left">
                <h3
                  className="font-serif font-medium text-[#064C49] leading-[1.15] tracking-[-0.015em] mb-1.5 lg:whitespace-nowrap"
                  style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.4rem)' }}
                >
                  {SPEAKING_CONTENT.selectedMoments.title}
                </h3>
                <p className="text-[14.5px] sm:text-[15.5px] leading-[1.55] text-[#233837]">
                  {SPEAKING_CONTENT.selectedMoments.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-start">
                {/* Left Wide Snapshot */}
                <figure className="lg:col-span-7">
                  <div className="w-full overflow-hidden rounded-xl border border-[#B88A32]/40 bg-[#FAF9F6] aspect-[4/3] shadow-[0_14px_32px_-12px_rgba(6,76,73,0.16)]">
                    {!sessionImgError ? (
                      <img
                        src={SPEAKING_CONTENT.selectedMoments.sessionImage}
                        alt={SPEAKING_CONTENT.selectedMoments.sessionAlt}
                        referrerPolicy="no-referrer"
                        onError={() => setSessionImgError(true)}
                        className="h-full w-full object-cover object-center"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-[#FAF9F6] p-6 text-center">
                        <Mic2 className="h-8 w-8 text-[#B88A32] mb-2" />
                        <p className="font-serif text-sm text-[#064C49]">
                          {SPEAKING_CONTENT.selectedMoments.sessionCaption}
                        </p>
                      </div>
                    )}
                  </div>
                  <figcaption className="mt-2.5 text-[13px] font-medium text-[#233837]">
                    {SPEAKING_CONTENT.selectedMoments.sessionCaption}
                  </figcaption>
                </figure>

                {/* Right Portrait Panel Snapshot */}
                <figure className="lg:col-span-5">
                  <div className="w-full max-w-[360px] overflow-hidden rounded-xl border border-[#B88A32]/40 bg-[#042c2a] aspect-[9/15] shadow-[0_14px_32px_-12px_rgba(6,76,73,0.18)]">
                    {!panelImgError ? (
                      <img
                        src={SPEAKING_CONTENT.selectedMoments.panelImage}
                        alt={SPEAKING_CONTENT.selectedMoments.panelAlt}
                        referrerPolicy="no-referrer"
                        onError={() => setPanelImgError(true)}
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#064C49] to-[#032422] p-6 text-center text-white">
                        <Mic2 className="h-8 w-8 text-[#CDA659] mb-2" />
                        <p className="font-serif text-sm">
                          {SPEAKING_CONTENT.selectedMoments.panelCaption}
                        </p>
                      </div>
                    )}
                  </div>
                  <figcaption className="mt-2.5 text-[13px] font-medium text-[#233837]">
                    {SPEAKING_CONTENT.selectedMoments.panelCaption}
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </>
      )}
    </section>
  );
};
