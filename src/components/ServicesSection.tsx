import React, { useState } from 'react';
import { Briefcase } from 'lucide-react';
import { SERVICES_SECTION_CONTENT } from '../data/brandContent';

export const ServicesSection: React.FC = () => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-[#FAF9F6] py-3 sm:py-4 border-b border-[#064C49]/10"
    >
      <div className="w-full px-3 sm:px-5 lg:px-8">
        <div className="mb-5 text-left">
          <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#B88A32] mb-1 lg:whitespace-nowrap">
            {SERVICES_SECTION_CONTENT.kicker}
          </p>
          <h2
            id="services-heading"
            className="font-serif font-medium text-[#064C49] leading-[1.18] tracking-[-0.015em] lg:whitespace-nowrap"
            style={{ fontSize: 'clamp(1.5rem, 2.4vw, 2.15rem)' }}
          >
            {SERVICES_SECTION_CONTENT.headline}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
          {SERVICES_SECTION_CONTENT.items.map((item) => {
            const hasFailed = failedImages[item.title];
            return (
              <article
                key={item.title}
                className="group flex flex-col overflow-hidden rounded-none rounded-tr-[32px] border border-[#B88A32]/75 bg-gradient-to-b from-[#064C49] via-[#053D3A] to-[#032624] shadow-[0_10px_28px_-10px_rgba(3,36,34,0.34),inset_0_1px_0_rgba(205,166,89,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#CDA659] hover:shadow-[0_16px_34px_-10px_rgba(3,36,34,0.45),inset_0_1px_0_rgba(205,166,89,0.35)]"
              >
                {/* Card Editorial Image */}
                <div className="relative h-[230px] sm:h-[260px] lg:h-[275px] w-full overflow-hidden border-b border-[#B88A32]/50 bg-[#032422]">
                  {!hasFailed ? (
                    <img
                      src={item.image}
                      alt={item.alt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [item.title]: true,
                        }))
                      }
                      className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#064C49] to-[#021C1A]">
                      <Briefcase className="h-8 w-8 text-[#CDA659]" aria-hidden="true" />
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#032422]/65 via-transparent to-[#021b19]/15"
                  />
                </div>

                {/* Deep Emerald Card Content */}
                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-[11px] font-semibold tracking-[0.16em] text-[#CDA659] tabular-nums">
                        {item.number}.
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-px w-6 bg-[#B88A32]/65"
                      />
                    </div>
                    <h3 className="font-serif text-[20px] sm:text-[22px] font-medium text-white leading-[1.25] mb-2 transition-colors duration-200 group-hover:text-[#F4D996]">
                      {item.title}
                    </h3>
                    <p className="text-[13.5px] sm:text-[14.5px] leading-[1.6] text-white/88">
                      {item.description}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
