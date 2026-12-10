
import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Translations } from '../types';

interface AboutProps { t: Translations; }

function useCountUp(target: number, duration = 1800, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (ts: number) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(ease * target));
      if (progress < 1) requestAnimationFrame(step);
      else setCount(target);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);
  return count;
}

const stats = [
  { valueKey: 'stat1', labelKey: 'stat1_label', suffix: '' },
  { valueKey: 'stat2', labelKey: 'stat2_label', suffix: '+' },
  { valueKey: 'stat3', labelKey: 'stat3_label', suffix: '+' },
  { valueKey: 'stat4', labelKey: 'stat4_label', suffix: '%' },
] as const;

function parseNum(str: string) {
  return parseInt(str.replace(/[^\d]/g, ''), 10) || 0;
}

const StatCounter = ({ value, label, suffix, started }: { value: string; label: string; suffix: string; started: boolean }) => {
  const raw = parseNum(value);
  const count = useCountUp(raw, 1600, started);
  const display = raw > 0 ? `${count.toLocaleString()}${suffix}` : value;
  return (
    <div className="flex flex-col items-center md:items-start gap-1 text-center md:text-left">
      <span className="text-5xl md:text-6xl font-display font-bold text-white leading-none">
        {display}
      </span>
      <span className="text-sm text-gray-400 uppercase tracking-widest font-medium">{label}</span>
    </div>
  );
};

export const About: React.FC<AboutProps> = ({ t }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="relative bg-azbur-black text-white overflow-hidden">

      {/* Large decorative background text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span className="text-[28vw] md:text-[20vw] font-display font-bold uppercase text-white/[0.03] leading-none whitespace-nowrap">
          AZBUR
        </span>
      </div>

      {/* Top red accent line */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-azbur-red via-red-500 to-transparent origin-left"
      />

      <div className="container mx-auto px-6 md:px-12 py-24 md:py-32 relative z-10">

        {/* Header Row */}
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 mb-12 md:mb-20 items-end">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-4 mb-5">
              <div className="w-10 h-[2px] bg-azbur-red" />
              <span className="text-xs uppercase tracking-[0.3em] text-azbur-red font-semibold">
                Biz Haqimizda
              </span>
            </div>
            <h2 className="text-4xl md:text-6xl font-display font-bold uppercase leading-tight">
              {t.about.title}
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="text-gray-400 text-lg leading-relaxed border-l border-white/10 pl-6"
          >
            {t.about.description}
          </motion.p>
        </div>

        {/* Content: Image Left + Stats Right */}
        <div className="grid lg:grid-cols-2 gap-5 md:gap-8 items-stretch">

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(0 100% 0 0)' }}
            whileInView={{ opacity: 1, clipPath: 'inset(0 0% 0 0)' }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-[460px] lg:h-auto overflow-hidden"
          >
            <img
              src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1200&auto=format&fit=crop"
              alt="AZBUR zavod"
              className="w-full h-full object-cover brightness-75"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-azbur-black/60 to-transparent" />

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="absolute bottom-8 left-8"
            >
              <div className="inline-flex items-center gap-3 bg-azbur-red px-5 py-3">
                <span className="text-white font-display font-bold uppercase tracking-wider text-sm">
                  Hazorasp, Xorazm
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* Stats + Text */}
          <div ref={ref} className="flex flex-col justify-between gap-8">

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-px bg-white/5">
              {stats.map(({ valueKey, labelKey, suffix }, i) => (
                <motion.div
                  key={valueKey}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i }}
                  className="bg-azbur-black/80 p-5 md:p-8 hover:bg-white/5 transition-colors"
                >
                  <StatCounter
                    value={t.about[valueKey]}
                    label={t.about[labelKey]}
                    suffix={suffix}
                    started={inView}
                  />
                </motion.div>
              ))}
            </div>

            {/* Features list */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="space-y-4"
            >
              {[
                { label: 'Nemis sifat standarti', sub: 'DIN EN ISO sertifikatlangan' },
                { label: 'Kafolatlangan o\'rnatish', sub: 'Professional brigada, to\'liq nazorat' },
                { label: 'Bepul konsultatsiya', sub: 'Mutaxassis o\'lchov va hisob-kitob' },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4 group">
                  <div className="mt-1 w-5 h-5 rounded-full border border-azbur-red/40 flex items-center justify-center shrink-0 group-hover:bg-azbur-red group-hover:border-azbur-red transition-all duration-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-azbur-red group-hover:bg-white transition-colors" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{item.label}</p>
                    <p className="text-gray-500 text-xs mt-0.5">{item.sub}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
