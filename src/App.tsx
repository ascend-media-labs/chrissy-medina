import { useCallback, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroCarousel } from './components/HeroCarousel';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { AdvisorySection } from './components/AdvisorySection';
import { SpeakingSection } from './components/SpeakingSection';
import { TheEditSection } from './components/TheEditSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { EditorialReveal, PageTransition } from './components/MotionPrimitives';

type ActiveView =
  | 'home'
  | 'about'
  | 'services'
  | 'advisory'
  | 'speaking'
  | 'the-edit'
  | 'contact';

const VALID_VIEWS = new Set<ActiveView>([
  'home',
  'about',
  'services',
  'advisory',
  'speaking',
  'the-edit',
  'contact',
]);

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('home');
  const [selectedInquiryType, setSelectedInquiryType] = useState<string>(
    'Go-To-Market Strategy'
  );

  const navigateToSection = useCallback((sectionId: string) => {
    const nextView: ActiveView = VALID_VIEWS.has(sectionId as ActiveView)
      ? (sectionId as ActiveView)
      : 'home';

    setActiveView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleInquiryTrigger = useCallback(
    (inquiryType: string) => {
      setSelectedInquiryType(inquiryType);
      navigateToSection('contact');
    },
    [navigateToSection]
  );

  const isHomeView = activeView === 'home';

  const getIndividualTopBg = () => {
    if (activeView === 'about' || activeView === 'speaking') {
      return 'bg-white';
    }
    return 'bg-[#FAF9F6]';
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#064C49] overflow-x-clip">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#064C49] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar activeSection={activeView} onNavigate={navigateToSection} />

        <main
          id="main-content"
          className={`flex-1 ${
            isHomeView ? '' : `${getIndividualTopBg()} pt-[76px] sm:pt-[86px]`
          }`}
        >
          <AnimatePresence mode="wait">
            <PageTransition viewKey={activeView}>
              {isHomeView && (
                <>
                  <HeroCarousel
                    onExploreAdvisory={() => navigateToSection('advisory')}
                    onLetsTalk={() => navigateToSection('contact')}
                  />

                  <EditorialReveal>
                    <AboutSection
                      onWorkWithMe={() => navigateToSection('contact')}
                      onViewSpeaking={() => navigateToSection('speaking')}
                    />
                  </EditorialReveal>

                  <EditorialReveal>
                    <ServicesSection />
                  </EditorialReveal>

                  <EditorialReveal>
                    <AdvisorySection />
                  </EditorialReveal>

                  <EditorialReveal>
                    <SpeakingSection />
                  </EditorialReveal>

                  <EditorialReveal>
                    <TheEditSection />
                  </EditorialReveal>

                  <EditorialReveal>
                    <TestimonialsSection />
                  </EditorialReveal>

                  <EditorialReveal>
                    <ContactSection preselectedInquiry={selectedInquiryType} />
                  </EditorialReveal>
                </>
              )}

              {activeView === 'about' && (
                <AboutSection
                  showStory
                  onWorkWithMe={() => navigateToSection('contact')}
                  onViewSpeaking={() => navigateToSection('speaking')}
                  onExploreCommunity={() =>
                    handleInquiryTrigger('AI Women Leaders & Community')
                  }
                />
              )}

              {activeView === 'services' && <ServicesSection />}

              {activeView === 'advisory' && <AdvisorySection />}

              {activeView === 'speaking' && <SpeakingSection showDetails />}

              {activeView === 'the-edit' && <TheEditSection showArchive />}

              {activeView === 'contact' && (
                <ContactSection preselectedInquiry={selectedInquiryType} />
              )}
            </PageTransition>
          </AnimatePresence>
        </main>

        <Footer onNavigate={navigateToSection} />
      </div>
    </MotionConfig>
  );
}
