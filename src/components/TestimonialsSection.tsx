import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIAL_PLACEHOLDERS } from '../data/brandContent';

export const TestimonialsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = TESTIMONIAL_PLACEHOLDERS.length;
  const activeItem = TESTIMONIAL_PLACEHOLDERS[activeIndex];

  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % total);

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="bg-white py-3 sm:py-4 border-b border-[#064C49]/10"
    >
      <div className="w-full px-3 sm:px-5 lg:px-8">
        <div className="mb-4 text-left">
          <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#B88A32] mb-1 lg:whitespace-nowrap">
            Client Endorsements <span aria-hidden="true" className="mx-1.5 text-[#064C49]/30">·</span> Editable Placeholders
          </p>
          <h2
            id="testimonials-heading"
            className="font-serif font-medium text-[#064C49] leading-[1.2] tracking-[-0.01em] lg:whitespace-nowrap"
            style={{ fontSize: 'clamp(1.35rem, 2vw, 1.85rem)' }}
          >
            Selected Perspectives from Partners &amp; Organizers
          </h2>
          <p className="mt-1 text-[13.5px] sm:text-[14px] leading-[1.45] text-[#233837]">
            Verified client quotes and executive recommendations prepared for approved attribution.
          </p>
        </div>

        {/* Single Centered Editorial Quote Stage */}
        <div className="border-y border-[#064C49]/14 py-4 sm:py-5 px-2 sm:px-6 text-center">
          <div className="flex justify-center mb-2.5">
            <Quote className="h-4 w-4 text-[#B88A32]" aria-hidden="true" />
          </div>

          <blockquote className="mx-auto max-w-4xl font-serif italic text-[15.5px] sm:text-[18px] leading-[1.5] text-[#064C49] mb-3">
            {activeItem.quote}
          </blockquote>

          <div className="space-y-0.5">
            <p className="text-[13.5px] font-semibold text-[#064C49]">
              {activeItem.attributionName}
            </p>
            <p className="text-[12.5px] text-[#233837]">
              {activeItem.attributionRole}
            </p>
            <p className="text-[11.5px] text-[#B88A32] pt-0.5">
              {activeItem.contextLabel}
            </p>
          </div>
        </div>

        {/* Switcher Controls */}
        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-[12px] text-[#233837]">
            Verified client quotes and partner attributions can be inserted here when approved.
          </p>

          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-1.5 mr-1.5" role="tablist" aria-label="Select testimonial placeholder">
              {TESTIMONIAL_PLACEHOLDERS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`View endorsement placeholder ${idx + 1}`}
                  onClick={() => setActiveIndex(idx)}
                  className="flex min-h-[32px] items-center px-1"
                >
                  <span
                    className={`block h-[2px] transition-all duration-200 ${
                      idx === activeIndex ? 'w-7 bg-[#B88A32]' : 'w-3.5 bg-[#064C49]/25'
                    }`}
                  />
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handlePrev}
              className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center border border-[#064C49]/20 text-[#064C49] hover:border-[#B88A32] hover:text-[#B88A32] transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center border border-[#064C49]/20 text-[#064C49] hover:border-[#B88A32] hover:text-[#B88A32] transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
