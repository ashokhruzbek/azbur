
import React, { useState, useEffect } from 'react';
import { dictionary } from './translations';
import { Language } from './types';

import { Navbar }       from './components/Navbar';
import { Hero }         from './components/Hero';
import { About }        from './components/About';
import { Partners }     from './components/Partners';
import { Products }     from './components/Products';
import { Process }      from './components/Process';
import { Services }     from './components/Services';
import { Gallery }      from './components/Gallery';
import { Testimonials } from './components/Testimonials';
import { Contact }      from './components/Contact';
import { Footer }       from './components/Footer';
import { FloatingChat }    from './components/FloatingChat';
import { WindowSection }   from './components/WindowSection';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem('azbur-lang') as Language;
    return saved === 'uz' || saved === 'ru' || saved === 'en' ? saved : 'uz';
  });
  const [isScrolled, setIsScrolled] = useState(false);
  const t = dictionary[lang];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const setLanguage = (selectedLang: Language) => {
    setLang(selectedLang);
    localStorage.setItem('azbur-lang', selectedLang);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen font-sans overflow-x-hidden bg-white">
      <Navbar
        lang={lang}
        setLanguage={setLanguage}
        isScrolled={isScrolled}
        t={t}
        scrollToSection={scrollToSection}
      />

      <Hero t={t} scrollToSection={scrollToSection} />
      <About t={t} />
      <Partners />
      <Products t={t} />
      <WindowSection lang={lang} />
      <Process lang={lang} />
      <Services t={t} />
      <Gallery t={t} />
      <Testimonials lang={lang} />
      <Contact t={t} />
      <Footer t={t} />

      <FloatingChat />
    </div>
  );
};

export default App;
