
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, ChevronLeft, ChevronRight } from 'lucide-react';
import { GalleryImages } from '../constants';
import { Translations } from '../types';

interface GalleryProps { t: Translations; }

export const Gallery: React.FC<GalleryProps> = ({ t }) => {
  const [lightbox, setLightbox] = useState<number | null>(null);

  const prev = () => setLightbox(i => i !== null ? (i - 1 + GalleryImages.length) % GalleryImages.length : null);
  const next = () => setLightbox(i => i !== null ? (i + 1) % GalleryImages.length : null);

  return (
    <section id="gallery" className="py-24 md:py-32 bg-white relative overflow-hidden">

      <div className="container mx-auto px-6 md:px-12">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-0.5 bg-azbur-red" />
              <span className="text-xs uppercase tracking-[0.3em] text-azbur-red font-semibold">Galereya</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold uppercase text-azbur-black leading-tight">
              {t.nav.gallery}
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 text-sm max-w-xs md:text-right leading-relaxed"
          >
            {t.gallery.subtitle}
          </motion.p>
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {GalleryImages.map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              onClick={() => setLightbox(i)}
              className="break-inside-avoid relative group overflow-hidden cursor-zoom-in"
            >
              <img
                src={src}
                alt={`AZBUR ishi ${i + 1}`}
                loading="lazy"
                className="w-full block transition-transform duration-700 group-hover:scale-105"
              />
              {/* Hover overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                className="absolute inset-0 bg-azbur-black/60 flex flex-col items-center justify-center gap-3"
              >
                <div className="w-12 h-12 rounded-full border-2 border-white flex items-center justify-center">
                  <ZoomIn size={18} className="text-white" />
                </div>
                <span className="text-white text-xs font-bold uppercase tracking-widest">Ko'rish</span>
              </motion.div>

              {/* Bottom tag */}
              <div className="absolute bottom-0 left-0 w-full h-1 bg-azbur-red scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            {/* Close */}
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-5 right-5 p-2 text-white/60 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors z-10"
            >
              <X size={22} />
            </button>

            {/* Prev */}
            <button
              onClick={(e) => { e.stopPropagation(); prev(); }}
              className="absolute left-4 md:left-8 p-3 text-white/60 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors z-10"
            >
              <ChevronLeft size={24} />
            </button>

            {/* Image */}
            <motion.img
              key={lightbox}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              src={GalleryImages[lightbox]}
              alt={`AZBUR ishi ${lightbox + 1}`}
              className="max-w-5xl max-h-[85vh] w-full object-contain"
              onClick={(e) => e.stopPropagation()}
            />

            {/* Next */}
            <button
              onClick={(e) => { e.stopPropagation(); next(); }}
              className="absolute right-4 md:right-8 p-3 text-white/60 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors z-10"
            >
              <ChevronRight size={24} />
            </button>

            {/* Counter */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2">
              {GalleryImages.map((_, i) => (
                <button
                  key={i}
                  onClick={(e) => { e.stopPropagation(); setLightbox(i); }}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${i === lightbox ? 'bg-azbur-red scale-125' : 'bg-white/30 hover:bg-white/60'}`}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
