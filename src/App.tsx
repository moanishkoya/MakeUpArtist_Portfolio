import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { useLenis } from './hooks/useLenis';
import { ScrollTrigger } from './lib/animations';
import type { ServiceItem } from './data/services';
import type { PortfolioItem } from './data/portfolio';
import { Preloader } from './components/layout/Preloader';
import { ScrollProgress } from './components/layout/ScrollProgress';
import { Cursor } from './components/layout/Cursor';
import { Navbar } from './components/layout/Navbar';
import { WhatsAppButton } from './components/layout/WhatsAppButton';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { Marquee } from './components/sections/Marquee';
import { About } from './components/sections/About';
import { Services } from './components/sections/Services';
import { Portfolio } from './components/sections/Portfolio';
import { BridalShowcase } from './components/sections/BridalShowcase';
import { Process } from './components/sections/Process';
import { Reviews } from './components/sections/Reviews';
import { Social } from './components/sections/Social';
import { FAQ } from './components/sections/FAQ';
import { Contact } from './components/sections/Contact';

export function App() {
  const { scrollTo } = useLenis();
  const [introComplete, setIntroComplete] = useState(false);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [selectedLookNote, setSelectedLookNote] = useState<string>('');

  const handlePreloaderComplete = useCallback(() => {
    setIntroComplete(true);
    window.setTimeout(() => ScrollTrigger.refresh(), 150);
  }, []);

  useEffect(() => {
    let cancelled = false;

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) ScrollTrigger.refresh();
      });
    }

    return () => {
      cancelled = true;
    };
  }, []);

  const handleBookService = useCallback(
    (service: ServiceItem) => {
      setSelectedService(service);
      scrollTo('#contact');
    },
    [scrollTo]
  );

  const handleEnquireLook = useCallback(
    (item: PortfolioItem) => {
      setSelectedLookNote(
        `I loved the "${item.title}" (${item.category}) look from your portfolio.`
      );
      scrollTo('#contact');
    },
    [scrollTo]
  );

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:rounded-full focus:bg-espresso focus:px-5 focus:py-2.5 focus:text-xs focus:uppercase focus:tracking-label focus:text-ivory focus:ring-2 focus:ring-rose"
      >
        Skip to main content
      </a>

      <Preloader onComplete={handlePreloaderComplete} />
      <ScrollProgress />
      <Cursor />
      <Navbar onNavigate={scrollTo} />

      <main id="main-content">
        <Hero ready={introComplete} onNavigate={scrollTo} />
        <Marquee />
        <About />
        <Services onBookService={handleBookService} />
        <Portfolio onEnquireLook={handleEnquireLook} />
        <BridalShowcase />
        <Process />
        <Reviews />
        <Social />
        <FAQ />
        <Contact
          selectedService={selectedService}
          selectedLookNote={selectedLookNote}
        />
      </main>

      <Footer onNavigate={scrollTo} />
      <WhatsAppButton />
    </MotionConfig>
  );
}

export default App;