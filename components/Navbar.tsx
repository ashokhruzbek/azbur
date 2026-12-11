
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, ChevronDown, Phone, Globe, ArrowRight } from 'lucide-react';
import { Language, Translations } from '../types';
import { Logo } from './ui/Logo';

interface NavbarProps {
  lang: Language;
  setLanguage: (lang: Language) => void;
  isScrolled: boolean;
  t: Translations;
  scrollToSection: (id: string) => void;
}

const languages: { code: Language; label: string; flag: string }[] = [
  { code: 'uz', label: "O'zbek", flag: '🇺🇿' },
  { code: 'ru', label: 'Русский', flag: '🇷🇺' },
  { code: 'en', label: 'English', flag: '🇬🇧' },
];

const sections = ['about', 'products', 'window3d', 'services', 'gallery', 'contact'] as const;

export const Navbar: React.FC<NavbarProps> = ({ lang, setLanguage, isScrolled, t, scrollToSection }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen]     = useState(false);
  const [activeSection, setActiveSection]   = useState('');
  const [topBarVisible, setTopBarVisible]   = useState(true);
  const langRef = useRef<HTMLDivElement>(null);

  /* Scroll progress bar */
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });

  /* Active section tracker via IntersectionObserver */
  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { threshold: 0.4 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  /* Close lang dropdown on outside click */
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleNavClick = (id: string) => {
    scrollToSection(id);
    setMobileMenuOpen(false);
  };

  const handleLanguageSelect = (code: Language) => {
    setLanguage(code);
    setLangMenuOpen(false);
    setMobileMenuOpen(false);
  };

  const isLight = isScrolled;

  return (
    <>
      {/* ── Top Announcement Bar ── */}
      <AnimatePresence>
        {topBarVisible && (
          <motion.div
            initial={{ height: 36, opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed top-0 left-0 w-full z-[55] bg-azbur-black text-white overflow-hidden"
          >
            <div className="container mx-auto px-6 md:px-12 h-9 flex items-center justify-between text-[11px]">
              <div className="flex items-center gap-3 md:gap-6">
                <span className="hidden md:flex items-center gap-1.5 text-gray-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  Ish vaqti: Dush–Shan 09:00–18:00
                </span>
                <a
                  href="tel:+998942340234"
                  className="flex items-center gap-1.5 text-white hover:text-azbur-red transition-colors font-medium"
                >
                  <Phone size={11} />
                  +998 94 234 0 234
                </a>
              </div>
              <div className="flex items-center gap-4">
                <span className="hidden sm:block text-azbur-red font-semibold tracking-wide">
                  ✦ Bepul o'lchov va konsultatsiya
                </span>
                <button
                  onClick={() => setTopBarVisible(false)}
                  className="text-gray-500 hover:text-white transition-colors p-0.5"
                  aria-label="Yopish"
                >
                  <X size={13} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Main Navbar ── */}
      <motion.header
        animate={{ top: topBarVisible ? 36 : 0 }}
        transition={{ duration: 0.3 }}
        className={`fixed left-0 w-full z-50 transition-all duration-500
          ${isLight
            ? 'bg-white/96 backdrop-blur-md shadow-[0_1px_0_0_rgba(0,0,0,0.06)] py-3'
            : 'bg-transparent py-5'
          }`}
      >
        {/* Scroll Progress Bar */}
        <motion.div
          style={{ scaleX, transformOrigin: '0%' }}
          className="absolute bottom-0 left-0 w-full h-[2px] bg-azbur-red origin-left"
        />

        <div className="container mx-auto px-6 md:px-12 flex items-center justify-between gap-6">

          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="shrink-0 h-12 md:h-14 flex items-center"
            aria-label="Bosh sahifa"
          >
            <Logo className="h-full w-auto" variant={isLight ? 'default' : 'white'} />
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {sections.map((item, i) => {
              const isActive = activeSection === item;
              return (
                <button
                  key={item}
                  onClick={() => handleNavClick(item)}
                  className={`relative group flex items-center gap-1.5 px-4 py-2 rounded-full text-[13px] font-bold uppercase tracking-wider transition-all duration-300
                    ${isActive
                      ? 'text-azbur-red'
                      : isLight
                        ? 'text-azbur-black hover:text-azbur-red'
                        : 'text-white/80 hover:text-white'
                    }`}
                >
                  {t.nav[item as keyof typeof t.nav]}
                  {isActive && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute inset-0 rounded-full bg-azbur-red/8 border border-azbur-red/20"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right: Lang + CTA */}
          <div className="hidden md:flex items-center gap-3">

            {/* Language Switcher */}
            <div ref={langRef} className="relative">
              <button
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className={`flex items-center gap-1.5 text-[12px] font-bold uppercase px-3 py-2 rounded-full transition-all
                  ${isLight
                    ? 'bg-gray-100 text-azbur-black hover:bg-gray-200'
                    : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
              >
                <Globe size={14} />
                <span>{lang.toUpperCase()}</span>
                <ChevronDown
                  size={12}
                  className={`transition-transform duration-300 ${langMenuOpen ? 'rotate-180' : ''}`}
                />
              </button>

              <AnimatePresence>
                {langMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full right-0 mt-2 w-40 bg-white rounded-xl shadow-xl py-1.5 border border-gray-100"
                  >
                    {languages.map((l) => (
                      <button
                        key={l.code}
                        onClick={() => handleLanguageSelect(l.code)}
                        className={`w-full text-left px-4 py-2.5 text-[13px] font-semibold flex items-center gap-3 transition-colors
                          ${lang === l.code
                            ? 'text-azbur-red bg-red-50'
                            : 'text-gray-700 hover:bg-gray-50'
                          }`}
                      >
                        <span>{l.flag}</span>
                        <span>{l.label}</span>
                        {lang === l.code && (
                          <span className="ml-auto w-1.5 h-1.5 rounded-full bg-azbur-red" />
                        )}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* CTA Button */}
            <motion.button
              onClick={() => scrollToSection('contact')}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 bg-azbur-red text-white text-[13px] font-bold uppercase tracking-wider px-5 py-2.5 rounded-full shadow-md shadow-azbur-red/30 hover:bg-red-700 transition-colors"
            >
              {t.nav.quote ?? "Narx so'rash"}
              <ArrowRight size={14} />
            </motion.button>
          </div>

          {/* Mobile Hamburger */}
          <button
            className={`lg:hidden p-2 rounded-lg transition-colors ${isLight ? 'text-azbur-black hover:bg-gray-100' : 'text-white hover:bg-white/10'}`}
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Menyuni ochish"
          >
            <Menu size={28} />
          </button>
        </div>
      </motion.header>

      {/* ── Mobile Full-Screen Menu ── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-[65] bg-black/60 backdrop-blur-sm"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="fixed top-0 right-0 h-full w-[88%] max-w-sm bg-azbur-black z-[70] flex flex-col overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Red accent top */}
              <div className="h-1 w-full bg-azbur-red" />

              {/* Header */}
              <div className="flex justify-between items-center px-6 py-5">
                <div className="h-9">
                  <Logo className="h-full w-auto" variant="white" />
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-gray-500 hover:text-white hover:bg-white/10 rounded-full transition-all"
                >
                  <X size={22} />
                </button>
              </div>

              {/* Divider */}
              <div className="h-px bg-white/10 mx-6" />

              {/* Nav Items */}
              <nav className="flex-1 flex flex-col justify-center px-6 gap-1 overflow-y-auto py-6">
                {(['home', ...sections] as const).map((item, i) => (
                  <motion.button
                    key={item}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i }}
                    onClick={() => handleNavClick(item === 'home' ? 'root' : item)}
                    className="group flex items-center gap-4 py-3.5 border-b border-white/5 last:border-0 text-left w-full"
                  >
                    <span className="text-xl sm:text-[26px] font-display font-bold uppercase tracking-wide text-white group-hover:text-azbur-red transition-colors duration-200">
                      {t.nav[item as keyof typeof t.nav]}
                    </span>
                    <ArrowRight
                      size={16}
                      className="ml-auto text-white/20 group-hover:text-azbur-red group-hover:translate-x-1 transition-all duration-200"
                    />
                  </motion.button>
                ))}
              </nav>

              {/* Bottom Block */}
              <div className="px-6 pb-8 space-y-4">
                {/* Language Grid */}
                <div className="grid grid-cols-3 gap-2">
                  {languages.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => handleLanguageSelect(l.code)}
                      className={`py-2.5 rounded-lg text-[13px] font-bold uppercase flex flex-col items-center gap-1 border transition-all
                        ${lang === l.code
                          ? 'bg-azbur-red border-azbur-red text-white'
                          : 'bg-white/5 border-white/10 text-gray-400 hover:border-white/30 hover:text-white'
                        }`}
                    >
                      <span className="text-base">{l.flag}</span>
                      <span className="text-[10px]">{l.code.toUpperCase()}</span>
                    </button>
                  ))}
                </div>

                {/* Call CTA */}
                <a
                  href="tel:+998942340234"
                  className="flex items-center gap-4 bg-azbur-red text-white px-5 py-4 rounded-xl hover:bg-red-700 transition-colors group"
                >
                  <div className="p-2.5 bg-white/10 rounded-full group-hover:scale-110 transition-transform">
                    <Phone size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] text-white/60 uppercase tracking-widest">Qo'ng'iroq qilish</p>
                    <p className="text-lg font-display font-bold">+998 94 234 0 234</p>
                  </div>
                  <ArrowRight size={16} className="ml-auto opacity-60" />
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
