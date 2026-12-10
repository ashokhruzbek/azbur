
import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronRight, ChevronDown, Award, Users, Building2, Star } from 'lucide-react';
import { Button } from './ui/Button';
import { IMG_HERO } from '../constants';
import { Translations } from '../types';

interface HeroProps {
  t: Translations;
  scrollToSection: (id: string) => void;
}

const FloatingShape = ({ size, x, y, delay, duration }: { size: number; x: string; y: string; delay: number; duration: number }) => (
  <motion.div
    className="absolute rounded-full border border-white/10 pointer-events-none"
    style={{ width: size, height: size, left: x, top: y }}
    animate={{
      scale: [1, 1.2, 1],
      opacity: [0.1, 0.25, 0.1],
      rotate: [0, 180, 360],
    }}
    transition={{ repeat: Infinity, duration, delay, ease: 'linear' }}
  />
);

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
};

const wordVariant = {
  hidden: { opacity: 0, y: 60, skewY: 4 },
  visible: { opacity: 1, y: 0, skewY: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const statKeys = ['stat1', 'stat2', 'stat3', 'stat4'] as const;
const statIcons = [Building2, Users, Award, Star];

export const Hero: React.FC<HeroProps> = ({ t, scrollToSection }) => {
  const { scrollY } = useScroll();
  const yParallax = useTransform(scrollY, [0, 1000], [0, 300]);
  const opacity   = useTransform(scrollY, [0, 600], [1, 0]);

  const words = t.hero.title.split(' ');

  return (
    <section id="home" className="relative h-screen min-h-[700px] flex flex-col justify-between overflow-hidden bg-azbur-black text-white">

      {/* Background Parallax */}
      <motion.div style={{ y: yParallax }} className="absolute inset-0 w-full h-[120%] z-0">
        <div className="absolute inset-0 bg-black/55 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-azbur-black via-black/30 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-azbur-black/60 via-transparent to-transparent z-10" />
        <img src={IMG_HERO} className="w-full h-full object-cover animate-slow-pan" alt="Hero Background" />
      </motion.div>

      {/* Floating Geometric Shapes */}
      <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
        <FloatingShape size={300} x="75%" y="10%" delay={0}   duration={18} />
        <FloatingShape size={180} x="80%" y="55%" delay={3}   duration={12} />
        <FloatingShape size={100} x="60%" y="20%" delay={1.5} duration={8}  />
        <FloatingShape size={500} x="65%" y="30%" delay={2}   duration={25} />
        {/* Animated red accent line */}
        <motion.div
          className="absolute left-0 top-1/2 h-[1px] bg-gradient-to-r from-azbur-red/60 via-azbur-red/20 to-transparent"
          initial={{ width: 0 }}
          animate={{ width: '45%' }}
          transition={{ duration: 1.4, delay: 1, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>

      {/* Main Content */}
      <motion.div
        style={{ opacity }}
        className="container mx-auto px-6 md:px-12 relative z-20 flex flex-col justify-center flex-1 pt-24"
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex items-center gap-4 mb-8"
        >
          <motion.div
            className="w-2 h-2 rounded-full bg-azbur-red"
            animate={{ scale: [1, 1.6, 1], opacity: [1, 0.4, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
          />
          <div className="flex items-center gap-3">
            <div className="w-10 h-[1px] bg-azbur-red" />
            <span className="text-xs uppercase tracking-[0.35em] text-gray-300 font-medium">SINCE 2012 · HAZORASP</span>
            <div className="w-10 h-[1px] bg-white/20" />
          </div>
        </motion.div>

        {/* Animated Title */}
        <motion.h1
          variants={container}
          initial="hidden"
          animate="visible"
          className="text-[2.4rem] sm:text-5xl md:text-6xl lg:text-7xl xl:text-[88px] font-display font-bold uppercase leading-[1.05] mb-6 md:mb-8 overflow-hidden"
        >
          {words.map((word, i) => (
            <motion.span
              key={i}
              variants={wordVariant}
              className={`inline-block mr-[0.25em] ${i === 1 ? 'text-azbur-red' : ''}`}
            >
              {word}
            </motion.span>
          ))}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="text-base md:text-lg text-gray-400 max-w-lg leading-relaxed mb-10 border-l-2 border-azbur-red/60 pl-5"
        >
          {t.hero.subtitle}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Button onClick={() => scrollToSection('products')}>
            {t.hero.cta_primary} <ChevronRight size={18} />
          </Button>
          <Button variant="outline" onClick={() => scrollToSection('contact')}>
            {t.hero.cta_secondary}
          </Button>
        </motion.div>
      </motion.div>

      {/* Stats Strip */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.4 }}
        className="relative z-20 border-t border-white/10 backdrop-blur-sm bg-black/30"
      >
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
            {statKeys.map((key, i) => {
              const Icon = statIcons[i];
              const labelKey = `${key}_label` as keyof typeof t.about;
              return (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.5 + i * 0.1 }}
                  className="flex items-center gap-2 md:gap-3 py-4 md:py-5 px-3 md:px-8 group cursor-default"
                >
                  <div className="p-2 rounded-md bg-azbur-red/10 text-azbur-red group-hover:bg-azbur-red group-hover:text-white transition-all duration-300">
                    <Icon size={18} />
                  </div>
                  <div>
                    <p className="text-base md:text-xl font-display font-bold leading-none">
                      {t.about[key]}
                    </p>
                    <p className="text-[11px] text-gray-500 uppercase tracking-wider mt-0.5">
                      {t.about[labelKey]}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
        className="absolute bottom-20 right-8 md:right-14 z-20 hidden md:flex flex-col items-center gap-2 cursor-pointer opacity-50 hover:opacity-100 transition-opacity"
        onClick={() => scrollToSection('about')}
      >
        <span className="text-[10px] uppercase tracking-[0.25em] rotate-90 origin-center mb-6 text-gray-400">scroll</span>
        <ChevronDown size={20} strokeWidth={1.5} />
      </motion.div>
    </section>
  );
};
