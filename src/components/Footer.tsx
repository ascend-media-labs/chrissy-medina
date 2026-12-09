import React, { useState } from 'react';
import {
  BookOpen,
  Download,
  FileText,
  Mail,
  PlaySquare,
} from 'lucide-react';
import {
  CONTACT_DETAILS,
  LOGO_ASSET_PATH,
  NAVIGATION_ITEMS,
} from '../data/brandContent';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

const FOOTER_RESOURCE_LINKS = [
  {
    id: 'advisory',
    label: 'GTM & Revenue Frameworks',
    href: '#advisory',
    icon: FileText,
  },
  {
    id: 'speaking',
    label: 'Talks & Conversations',
    href: '#speaking',
    icon: PlaySquare,
  },
  {
    id: 'the-edit',
    label: 'The Edit (Newsletter)',
    href: '#the-edit',
    icon: BookOpen,
  },
  {
    id: 'services',
    label: 'Templates & Tools',
    href: '#services',
    icon: Download,
  },
] as const;

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [isLampLit, setIsLampLit] = useState(false);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    e.preventDefault();
    onNavigate(sectionId);
  };

  return (
    <footer
      onMouseEnter={() => setIsLampLit(true)}
      onMouseLeave={() => setIsLampLit(false)}
      className="relative overflow-hidden text-white border-t border-[#B88A32]/35"
      style={{
        background:
          'linear-gradient(95deg, #022724 0%, #043832 38%, #03302D 70%, #02201E 100%)',
      }}
    >
      {/* Left Side Realistic Botanical Leaves */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute bottom-0 left-0 h-[250px] w-[260px] sm:h-[290px] sm:w-[300px] z-0 opacity-85"
        style={{
          WebkitMaskImage:
            'radial-gradient(ellipse at 12% 92%, rgba(0,0,0,1) 36%, rgba(0,0,0,0.65) 58%, rgba(0,0,0,0) 80%)',
          maskImage:
            'radial-gradient(ellipse at 12% 92%, rgba(0,0,0,1) 36%, rgba(0,0,0,0.65) 58%, rgba(0,0,0,0) 80%)',
        }}
      >
        <img
          src="/assets/aistudio/footer_leaves.jpg"
          alt=""
          className="h-full w-full object-cover object-left-bottom"
        />
      </div>

      {/* Right Side Realistic Brass Desk Lamp (Off by default, Turns On & Glows on Footer Hover) */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none hidden md:block absolute bottom-0 right-0 h-full w-[340px] lg:w-[400px] xl:w-[430px] z-0"
        style={{
          WebkitMaskImage:
            'linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.45) 28%, rgba(0,0,0,0.92) 55%, rgba(0,0,0,1) 100%)',
          maskImage:
            'linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.45) 28%, rgba(0,0,0,0.92) 55%, rgba(0,0,0,1) 100%)',
        }}
      >
        <img
          src="/assets/aistudio/footer_lamp.jpg"
          alt=""
          className={`h-full w-full object-cover object-right-bottom transition-all duration-700 ease-out ${isLampLit
            ? 'opacity-95 brightness-[1.08] saturate-[1.08]'
            : 'opacity-75 brightness-[0.42] saturate-[0.75] contrast-[1.06]'
            }`}
        />
        {/* Dimming overlay when lamp is off */}
        <div
          className={`absolute inset-0 bg-[#021b19]/50 transition-opacity duration-700 ease-out ${isLampLit ? 'opacity-0' : 'opacity-100'
            }`}
        />
        {/* Warm downward light cone & ambient bloom when hovered */}
        <div
          className={`absolute right-6 top-[36%] h-48 w-56 rounded-full blur-2xl transition-all duration-700 ease-out ${isLampLit ? 'opacity-100 scale-105' : 'opacity-0 scale-90'
            }`}
          style={{
            background:
              'radial-gradient(ellipse at 50% 25%, rgba(255,228,158,0.55) 0%, rgba(230,186,94,0.24) 48%, transparent 78%)',
          }}
        />
        <div
          className={`absolute right-12 top-[28%] h-36 w-36 rounded-full bg-[#FCE4A6]/25 blur-3xl transition-opacity duration-700 ease-out ${isLampLit ? 'opacity-100' : 'opacity-0'
            }`}
        />
      </div>

      {/* Main Footer Content */}
      <div className="relative z-10 w-full px-3 sm:px-5 lg:px-8 pt-9 sm:pt-11 pb-5">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-6 pb-8 lg:pr-[210px] xl:pr-[240px]">
          {/* Column 1: Original Brand Logo & Bio */}
          <div className="md:col-span-4 space-y-4">
            <a
              href="#home"
              onClick={(e) => handleLinkClick(e, 'home')}
              className="inline-block rounded-lg bg-[#FAF9F6] px-4 py-2.5 shadow-[0_6px_18px_rgba(0,0,0,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6BA5E]"
              aria-label="Chrissy Medina — Back to top"
            >
              <img
                src={LOGO_ASSET_PATH}
                alt="Chrissy Medina — GTM & Revenue Advisor"
                referrerPolicy="no-referrer"
                className="h-7 sm:h-8 w-auto object-contain select-none"
              />
            </a>

            <p className="text-[13.5px] leading-[1.65] text-[#DCE6E4]/90 max-w-[330px]">
              I help founders and SMB leaders build clear positioning, a sales
              process that converts, and the systems to scale without the chaos.
            </p>
          </div>

          {/* Column 2: Explore (All Navbar Links) */}
          <div className="md:col-span-2">
            <h3 className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#E6BA5E] mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-[13.5px]">
              {NAVIGATION_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.id)}
                    className="text-white/90 hover:text-[#F4D484] transition-colors duration-200"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  onClick={(e) => handleLinkClick(e, 'contact')}
                  className="text-white/90 hover:text-[#F4D484] transition-colors duration-200"
                >
                  Let&apos;s Talk
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Resources */}
          <div className="md:col-span-3">
            <h3 className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#E6BA5E] mb-4">
              Resources
            </h3>
            <ul className="space-y-2.5 text-[13.5px]">
              {FOOTER_RESOURCE_LINKS.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={(e) => handleLinkClick(e, item.id)}
                      className="group inline-flex items-center gap-2.5 text-white/90 hover:text-[#F4D484] transition-colors duration-200"
                    >
                      <Icon
                        className="h-4 w-4 text-[#E6BA5E] shrink-0 transition-transform duration-200 group-hover:scale-110"
                        aria-hidden="true"
                      />
                      <span>{item.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Column 4: Follow & Connect + Original Contact Details */}
          <div className="md:col-span-3 md:border-l md:border-white/15 md:pl-6 flex flex-col justify-start">
            <h3 className="font-serif text-[19px] sm:text-[20px] font-medium text-white mb-4 whitespace-nowrap">
              Follow &amp;{' '}
              <em className="italic font-normal text-[#E6BA5E]">Connect</em>
            </h3>

            <div className="flex flex-wrap items-center gap-3 mb-4">
              {/* LinkedIn Official Brand Circle */}
              <a
                href="#contact"
                onClick={(e) => handleLinkClick(e, 'contact')}
                aria-label="LinkedIn"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0A66C2] text-white shadow-[0_4px_14px_rgba(10,102,194,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-[0_6px_18px_rgba(10,102,194,0.65)]"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.45 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
                </svg>
              </a>

              {/* YouTube Official Brand Circle */}
              <a
                href="#speaking"
                onClick={(e) => handleLinkClick(e, 'speaking')}
                aria-label="YouTube & Talks"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FF0000] text-white shadow-[0_4px_14px_rgba(255,0,0,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-[0_6px_18px_rgba(255,0,0,0.65)]"
              >
                <svg className="h-[18px] w-[18px] fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M21.58 7.19C21.35 6.33 20.67 5.65 19.81 5.42C18.25 5 12 5 12 5C12 5 5.75 5 4.19 5.42C3.33 5.65 2.65 6.33 2.42 7.19C2 8.75 2 12 2 12C2 12 2 15.25 2.42 16.81C2.65 17.67 3.33 18.35 4.19 18.58C5.75 19 12 19 12 19C12 19 18.25 19 19.81 18.58C20.67 18.35 21.35 17.67 21.58 16.81C22 15.25 22 12 22 12C22 12 22 8.75 21.58 7.19ZM10 15V9L15.2 12L10 15Z" />
                </svg>
              </a>

              {/* Spotify Official Brand Circle */}
              <a
                href="#the-edit"
                onClick={(e) => handleLinkClick(e, 'the-edit')}
                aria-label="Spotify & The Edit"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1DB954] text-white shadow-[0_4px_14px_rgba(29,185,84,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-[0_6px_18px_rgba(29,185,84,0.65)]"
              >
                <svg className="h-[18px] w-[18px] fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M17.9 10.9C14.7 9 9.35 8.8 6.3 9.75C5.8 9.9 5.3 9.6 5.15 9.15C5 8.65 5.3 8.15 5.75 8C9.3 6.95 15.15 7.15 18.85 9.35C19.3 9.6 19.45 10.2 19.2 10.65C18.95 11.05 18.35 11.2 17.9 10.9ZM17.8 13.7C17.55 14.05 17.1 14.2 16.75 13.95C14.05 12.3 9.95 11.8 6.8 12.8C6.4 12.9 5.95 12.7 5.85 12.3C5.75 11.9 5.95 11.45 6.35 11.35C10 10.25 14.5 10.8 17.6 12.7C17.9 12.85 18.05 13.35 17.8 13.7ZM16.6 16.45C16.4 16.75 16.05 16.85 15.75 16.65C13.4 15.2 10.45 14.9 6.95 15.7C6.6 15.8 6.3 15.55 6.2 15.25C6.1 14.9 6.35 14.6 6.65 14.5C10.45 13.65 13.75 14 16.35 15.6C16.7 15.75 16.75 16.15 16.6 16.45Z" />
                </svg>
              </a>

              {/* Email Official Brand Circle */}
              <a
                href={`mailto:${CONTACT_DETAILS.emailPlaceholder}`}
                aria-label="Email Chrissy Medina"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EA4335] text-white shadow-[0_4px_14px_rgba(234,67,53,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-[0_6px_18px_rgba(234,67,53,0.65)]"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20 4H4C2.9 4 2.01 4.9 2.01 6L2 18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6C22 4.9 21.1 4 20 4ZM20 8L12 13L4 8V6L12 11L20 6V8Z" />
                </svg>
              </a>
            </div>

            <div className="space-y-1.5 text-[12.5px] text-white/80">
              <a
                href={`mailto:${CONTACT_DETAILS.emailPlaceholder}`}
                className="inline-flex items-center gap-2 hover:text-[#F4D484] transition-colors"
              >
                <Mail className="h-3.5 w-3.5 text-[#E6BA5E] shrink-0" aria-hidden="true" />
                <span>{CONTACT_DETAILS.emailPlaceholder}</span>
              </a>
              <p className="text-[11.5px] text-white/60">
                {CONTACT_DETAILS.locationNote}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="border-t border-white/20 pt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[11.5px] text-white/80">
          <p>
            &copy; {new Date().getFullYear()} Chrissy Medina. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-2.5 text-white/80">
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, 'contact')}
              className="hover:text-[#F4D484] transition-colors"
            >
              Privacy Policy
            </a>
            <span aria-hidden="true" className="text-white/35">
              |
            </span>
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, 'contact')}
              className="hover:text-[#F4D484] transition-colors"
            >
              Terms of Use
            </a>
            <span aria-hidden="true" className="text-white/35">
              |
            </span>
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, 'contact')}
              className="hover:text-[#F4D484] transition-colors"
            >
              Disclaimer
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
