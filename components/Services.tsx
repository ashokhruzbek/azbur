
import React from 'react';
import { motion } from 'framer-motion';
import { Ruler, Truck, Hammer, MessageSquareText, FileCheck, Phone } from 'lucide-react';
import { Translations } from '../types';

interface ServicesProps { t: Translations; }

const serviceList = [
  { icon: Ruler,              titleKey: 'measure_title',  descKey: 'measure_desc'  },
  { icon: Truck,              titleKey: 'delivery_title', descKey: 'delivery_desc' },
  { icon: Hammer,             titleKey: 'install_title',  descKey: 'install_desc'  },
  { icon: MessageSquareText,  titleKey: 'consult_title',  descKey: 'consult_desc'  },
  { icon: FileCheck,          titleKey: 'info_title',     descKey: 'info_desc'     },
] as const;

export const Services: React.FC<ServicesProps> = ({ t }) => {
  return (
    <section id="services" className="bg-azbur-gray py-24 md:py-32 relative overflow-hidden">

      {/* Background number watermark */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 text-[22vw] font-display font-bold text-black/[0.04] leading-none select-none pointer-events-none pr-4 hidden lg:block">
        SRV
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">

        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-8 mb-10 md:mb-16 items-end">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-0.5 bg-azbur-red" />
              <span className="text-xs uppercase tracking-[0.3em] text-azbur-red font-semibold">Xizmatlar</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold uppercase text-azbur-black leading-tight">
              {t.services.title}
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="text-gray-500 text-base leading-relaxed border-l-2 border-azbur-red/30 pl-5"
          >
            O'rnatishdan tortib kafolatgacha — har bir bosqichda professional yondashuv.
          </motion.p>
        </div>

        {/* Services list — large numbered rows */}
        <div className="space-y-0 mb-14">
          {serviceList.map(({ icon: Icon, titleKey, descKey }, i) => (
            <motion.div
              key={titleKey}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="group flex items-start gap-6 md:gap-10 py-8 border-b border-gray-200 hover:border-azbur-red/40 transition-all duration-500 cursor-default"
            >
              {/* Number */}
              <span className="text-[42px] md:text-[56px] font-display font-bold text-black/[0.07] group-hover:text-azbur-red/20 leading-none transition-colors duration-500 w-16 shrink-0 select-none">
                0{i + 1}
              </span>

              {/* Icon */}
              <div className="mt-1 p-3 bg-white border border-gray-200 group-hover:border-azbur-red group-hover:bg-azbur-red group-hover:text-white text-azbur-black transition-all duration-400 shrink-0">
                <Icon size={22} strokeWidth={1.5} />
              </div>

              {/* Text */}
              <div className="flex-1 min-w-0">
                <h4 className="text-xl md:text-2xl font-display font-bold uppercase text-azbur-black group-hover:text-azbur-red transition-colors duration-300 tracking-wide mb-2">
                  {t.services[titleKey as keyof typeof t.services]}
                </h4>
                <p className="text-gray-500 text-sm leading-relaxed max-w-xl">
                  {t.services[descKey as keyof typeof t.services]}
                </p>
              </div>

              {/* Arrow indicator */}
              <div className="hidden md:flex items-center self-center ml-auto text-gray-200 group-hover:text-azbur-red group-hover:translate-x-1 transition-all duration-300 shrink-0">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative bg-azbur-black text-white overflow-hidden"
        >
          {/* Red accent */}
          <div className="absolute left-0 top-0 h-full w-1 bg-azbur-red" />
          <div className="absolute right-0 bottom-0 w-64 h-64 rounded-full border border-white/5 translate-x-1/2 translate-y-1/2" />
          <div className="absolute right-16 bottom-0 w-32 h-32 rounded-full border border-white/5 translate-y-1/2" />

          <div className="px-6 md:px-16 py-10 md:py-12 flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
            <div>
              <h3 className="text-2xl md:text-3xl font-display font-bold uppercase mb-2">
                {t.services.cta_title}
              </h3>
              <p className="text-gray-400 text-sm">{t.services.cta_desc}</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 shrink-0">
              <a
                href="tel:+998942340234"
                className="flex items-center gap-3 bg-white/10 hover:bg-white/20 text-white px-6 py-4 font-bold text-sm uppercase tracking-wider transition-colors"
              >
                <Phone size={16} />
                +998 94 234 0 234
              </a>
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-azbur-red hover:bg-red-700 text-white px-8 py-4 font-bold text-sm uppercase tracking-wider transition-colors"
              >
                {t.services.cta_button}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
