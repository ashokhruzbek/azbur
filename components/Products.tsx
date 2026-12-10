
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { IMG_PVC, IMG_ALUM, IMG_IMP, IMG_DOORS } from '../constants';
import { Translations } from '../types';

interface ProductsProps { t: Translations; }

const products = (t: Translations) => [
  { img: IMG_ALUM,  titleKey: 'alum_title',     descKey: 'alum_desc',     tag: 'Premium',  num: '01' },
  { img: IMG_PVC,   titleKey: 'pvc_title',       descKey: 'pvc_desc',      tag: 'Popular',  num: '02' },
  { img: IMG_DOORS, titleKey: 'doors_title',     descKey: 'doors_desc',    tag: 'Import',   num: '03' },
  { img: IMG_IMP,   titleKey: 'imported_title',  descKey: 'imported_desc', tag: 'Exclusive',num: '04' },
] as const;

export const Products: React.FC<ProductsProps> = ({ t }) => {
  const [hovered, setHovered] = useState<number | null>(null);
  const items = products(t);

  return (
    <section id="products" className="relative bg-azbur-black overflow-hidden">

      {/* Section label */}
      <div className="container mx-auto px-6 md:px-12 pt-20 pb-10">
        <div className="flex items-end justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-[2px] bg-azbur-red" />
              <span className="text-xs uppercase tracking-[0.3em] text-azbur-red font-semibold">Mahsulotlar</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold uppercase text-white leading-tight">
              {t.products.title}
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="hidden md:block text-gray-500 max-w-xs text-sm text-right leading-relaxed"
          >
            Har bir mahsulot zamonaviy texnologiya va yuqori sifat standartlari asosida tayyorlanadi.
          </motion.p>
        </div>
      </div>

      {/* Product Grid — 4 col, full height */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        {items.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            className="relative h-[480px] md:h-[560px] overflow-hidden cursor-pointer group"
          >
            {/* Image */}
            <motion.img
              src={item.img}
              alt={t.products[item.titleKey as keyof typeof t.products]}
              className="w-full h-full object-cover"
              animate={{ scale: hovered === i ? 1.08 : 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Gradient overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-80" />
            <motion.div
              className="absolute inset-0 bg-azbur-red/20"
              animate={{ opacity: hovered === i ? 1 : 0 }}
              transition={{ duration: 0.4 }}
            />

            {/* Top: number + tag */}
            <div className="absolute top-6 left-6 right-6 flex items-center justify-between">
              <span className="text-xs font-mono text-white/30">{item.num}</span>
              <span className="text-[10px] font-bold uppercase tracking-widest bg-azbur-red text-white px-3 py-1">
                {item.tag}
              </span>
            </div>

            {/* Bottom: title + desc */}
            <div className="absolute bottom-0 left-0 right-0 p-7">
              <motion.div
                animate={{ y: hovered === i ? -4 : 0 }}
                transition={{ duration: 0.35 }}
              >
                <h3 className="text-2xl font-display font-bold text-white uppercase tracking-wide mb-3">
                  {t.products[item.titleKey as keyof typeof t.products]}
                </h3>
              </motion.div>

              <AnimatePresence>
                {hovered === i && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.25 }}
                  >
                    <p className="text-gray-300 text-sm leading-relaxed mb-5">
                      {t.products[item.descKey as keyof typeof t.products]}
                    </p>
                    <div className="inline-flex items-center gap-2 text-white text-xs font-bold uppercase tracking-widest border-b border-azbur-red pb-1">
                      Batafsil <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Left border on hover */}
            <motion.div
              className="absolute left-0 top-0 w-[3px] h-full bg-azbur-red"
              animate={{ scaleY: hovered === i ? 1 : 0 }}
              initial={{ scaleY: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              style={{ originY: 0 }}
            />
          </motion.div>
        ))}
      </div>

      {/* Bottom CTA bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="container mx-auto px-6 md:px-12 py-10 flex flex-col md:flex-row items-center justify-between gap-6 border-t border-white/5"
      >
        <p className="text-gray-500 text-sm">
          Barcha mahsulotlar bo'yicha bepul konsultatsiya olishingiz mumkin
        </p>
        <button
          onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          className="flex items-center gap-2 text-white font-bold text-sm uppercase tracking-widest hover:text-azbur-red transition-colors group"
        >
          Narx so'rash
          <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </motion.div>
    </section>
  );
};
