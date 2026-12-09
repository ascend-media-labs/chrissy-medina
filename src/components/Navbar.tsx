import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { MotionConfig, motion } from 'motion/react';
import { LOGO_ASSET_PATH, NAVIGATION_ITEMS } from '../data/brandContent';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 w-full pointer-events-none bg-transparent pt-2 sm:pt-2.5 px-3 sm:px-5 lg:px-8 xl:px-10 transition-all duration-200">
      <div
        className={`pointer-events-auto relative w-full flex h-[54px] sm:h-[58px] lg:h-[62px] items-center justify-between overflow-hidden rounded-[14px] border border-[#E5D7BF] transition-shadow duration-200 ${
          scrolled
            ? 'shadow-[0_12px_30px_-8px_rgba(6,76,73,0.22),inset_0_1px_0_rgba(255,255,255,0.92)]'
            : 'shadow-[0_10px_26px_-8px_rgba(3,36,34,0.28),inset_0_1px_0_rgba(255,255,255,0.92)]'
        }`}
        style={{
          background:
            'linear-gradient(180deg, #FFFDF8 0%, #FAF0DD 52%, #F4E5CA 100%)',
        }}
      >
        {/* Top Specular Edge Highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-white/80 z-20"
        />

        {/* Sweeping Deep Teal S-Curve Right Surface */}
        <svg
          aria-hidden="true"
          viewBox="0 0 300 80"
          preserveAspectRatio="none"
          className="pointer-events-none absolute right-0 top-0 h-full w-[140px] sm:w-[175px] lg:w-[255px] xl:w-[285px] z-0"
        >
          <defs>
            <linearGradient id="navTealFill" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#043A37" />
              <stop offset="45%" stopColor="#054542" />
              <stop offset="100%" stopColor="#02201E" />
            </linearGradient>
            <linearGradient id="navCurveGlow" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#D7B26D" stopOpacity="0.35" />
              <stop offset="48%" stopColor="#FFF8EB" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#C89D46" stopOpacity="0.45" />
            </linearGradient>
            <radialGradient id="navTealSheen" cx="68%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#0E6C67" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#02201E" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Curved Dark Teal Region */}
          <path
            d="M 4 80 C 70 78, 94 14, 176 0 L 300 0 L 300 80 Z"
            fill="url(#navTealFill)"
          />
          <path
            d="M 4 80 C 70 78, 94 14, 176 0 L 300 0 L 300 80 Z"
            fill="url(#navTealSheen)"
          />

          {/* Soft Luminous Champagne Rim Along Curve */}
          <path
            d="M 4 80 C 70 78, 94 14, 176 0"
            fill="none"
            stroke="url(#navCurveGlow)"
            strokeWidth="2.2"
          />
        </svg>

        {/* Zone 1: Exact Original Brand Logo (Transparent Background) */}
        <div className="relative z-10 flex items-center pl-3.5 sm:pl-5 lg:pl-6 shrink-0">
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, 'home')}
            className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88A32] rounded-sm"
            aria-label="Chrissy Medina — GTM & Revenue Advisor, Home"
          >
            <img
              src={LOGO_ASSET_PATH}
              alt="Chrissy Medina — GTM & Revenue Advisor"
              referrerPolicy="no-referrer"
              className="h-7 sm:h-8 lg:h-[34px] w-auto object-contain select-none"
            />
          </a>
        </div>

        {/* Zone 2: Clean Single-Line Navigation Links with Gliding Frosted Glass Active Pill */}
        <MotionConfig reducedMotion="user">
          <nav
            aria-label="Primary Navigation"
            className="relative z-10 hidden lg:flex items-center gap-1 xl:gap-2.5 lg:pr-3 xl:pr-8"
          >
            {NAVIGATION_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className={`relative px-3 xl:px-3.5 py-1.5 rounded-full text-[13px] xl:text-[13.5px] tracking-[0.01em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isActive
                      ? 'text-[#064C49] font-semibold'
                      : 'text-[#064C49]/85 font-medium hover:text-[#B88A32] hover:bg-white/40'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-glass"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 32,
                        mass: 0.85,
                      }}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -z-10 rounded-full border border-[#B88A32]/45 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_4px_14px_-2px_rgba(6,76,73,0.12),0_1px_4px_rgba(184,138,50,0.18)]"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(255,255,255,0.88) 0%, rgba(255,250,240,0.62) 55%, rgba(246,232,204,0.72) 100%)',
                      }}
                    >
                      <span className="absolute inset-x-3 bottom-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#B88A32] to-transparent" />
                    </motion.span>
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>
        </MotionConfig>

        {/* Zone 3: Let's Talk Pill CTA Inside Deep Teal Wave + Mobile Trigger */}
        <div className="relative z-10 flex items-center justify-end pr-3 sm:pr-4 lg:pr-5 shrink-0">
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, 'contact')}
            className={`hidden lg:inline-flex items-center gap-2 rounded-full border px-5 py-2 text-[13px] font-semibold tracking-[0.02em] whitespace-nowrap shrink-0 transition-all duration-200 ${
              activeSection === 'contact'
                ? 'border-[#F4D996] bg-[#07423E] text-[#F4D996] shadow-[inset_0_1px_0_rgba(255,232,179,0.35),0_4px_16px_rgba(200,155,60,0.28)]'
                : 'border-[#C89B3C]/90 bg-[#022321]/88 text-[#E8C472] shadow-[inset_0_1px_0_rgba(255,232,179,0.22),0_4px_14px_rgba(0,0,0,0.25)] hover:border-[#E8C472] hover:bg-[#053330] hover:text-[#F4D996]'
            }`}
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex lg:hidden items-center justify-center min-h-[42px] min-w-[42px] rounded-full border border-[#C89B3C]/65 bg-[#022321]/75 text-[#E8C472] hover:border-[#E8C472] transition-colors duration-200"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="pointer-events-auto lg:hidden w-full mt-2 rounded-[14px] border border-[#E5D7BF] bg-[#FFFDF8] px-4 sm:px-6 py-4 shadow-xl"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {NAVIGATION_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className={`flex items-center justify-between min-h-[44px] px-2 text-[15px] font-medium border-b border-[#064C49]/10 transition-colors duration-150 ${
                    isActive
                      ? 'text-[#B88A32] font-semibold'
                      : 'text-[#064C49] hover:text-[#B88A32]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="h-1.5 w-6 bg-[#B88A32]" aria-hidden="true" />
                  )}
                </a>
              );
            })}
            <div className="pt-3">
              <a
                href="#contact"
                onClick={(e) => handleLinkClick(e, 'contact')}
                className="flex w-full min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#C89B3C] bg-[#043432] px-5 py-3 text-[14px] font-semibold text-[#E8C472] transition-colors duration-200 hover:bg-[#064C49]"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="h-4 w-4 text-[#E8C472]" aria-hidden="true" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
