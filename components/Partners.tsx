
import React from 'react';
import { motion } from 'framer-motion';

const partners = [
  { name: 'AKFA',     sub: 'Profile Systems'   },
  { name: 'ROTO',     sub: 'Hardware & Fittings'},
  { name: 'SIEGENIA', sub: 'Window Technology'  },
  { name: 'SCHÜCO',   sub: 'Aluminium Systems'  },
  { name: 'KBE',      sub: 'PVC Profiles'       },
  { name: 'ISO 9001', sub: 'Certified Quality'  },
];

export const Partners: React.FC = () => {
  return (
    <section className="bg-azbur-black border-y border-white/5 py-14 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">

        <div className="flex flex-col md:flex-row md:items-center gap-8 md:gap-16">

          {/* Label */}
          <div className="shrink-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-600 mb-1">
              Hamkor brendlar
            </p>
            <p className="text-white text-sm font-semibold max-w-[140px] leading-snug">
              Faqat sertifikatlangan mahsulotlar
            </p>
          </div>

          {/* Divider */}
          <div className="hidden md:block w-px h-12 bg-white/10 shrink-0" />

          {/* Logos strip */}
          <div className="flex-1 overflow-hidden">
            <div className="flex gap-6 md:gap-10 lg:gap-14 items-center flex-wrap md:flex-nowrap">
              {partners.map((p, i) => (
                <motion.div
                  key={p.name}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  className="flex flex-col items-center gap-1 group shrink-0"
                >
                  <span className="text-xl md:text-2xl font-display font-bold text-white/30 group-hover:text-white transition-colors duration-300 tracking-wider whitespace-nowrap">
                    {p.name}
                  </span>
                  <span className="text-[9px] text-gray-600 uppercase tracking-widest group-hover:text-gray-400 transition-colors">
                    {p.sub}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
