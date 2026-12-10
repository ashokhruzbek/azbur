
import React from 'react';
import { motion } from 'framer-motion';
import { Scan, Pencil, Factory, Wrench } from 'lucide-react';
import { Language } from '../types';

interface ProcessProps { lang: Language; }

const text = {
  uz: {
    label: 'Jarayon',
    title: "Qanday Ishlayapmiz",
    subtitle: "O'lchovdan o'rnatishgacha — har bir qadam nazorat ostida.",
    steps: [
      { n: '01', icon: Scan,    title: "Bepul O'lchov",         desc: "Mutaxassisimiz ob'ektingizga chiqib, lazer texnologiyasi yordamida aniq o'lcham oladi. Bepul va tez." },
      { n: '02', icon: Pencil,  title: "Loyiha va Hisob",       desc: "O'lchovlar asosida profil turi tanlanadi, narx hisob-kitobi va montaj rejasi tuziladi." },
      { n: '03', icon: Factory, title: "Ishlab Chiqarish",      desc: "Zamonaviy jihozlarda yuqori aniqlikda tayyorlanadi. Nemis sifat standarti asosida." },
      { n: '04', icon: Wrench,  title: "Professional O'rnatish",desc: "Tajribali brigadamiz mahsulotni mukammal o'rnatadi. Ish oxirida sifat tekshiruvi o'tkaziladi." },
    ],
  },
  ru: {
    label: 'Процесс',
    title: "Как Мы Работаем",
    subtitle: "От замера до монтажа — каждый шаг под контролем.",
    steps: [
      { n: '01', icon: Scan,    title: "Бесплатный замер",    desc: "Наш специалист выедет на объект и снимет точные размеры с помощью лазерных инструментов. Быстро и бесплатно." },
      { n: '02', icon: Pencil,  title: "Проект и расчёт",    desc: "На основе замеров подбирается профиль, рассчитывается стоимость и составляется план монтажа." },
      { n: '03', icon: Factory, title: "Производство",       desc: "Изготовление на современном оборудовании с высокой точностью по немецким стандартам качества." },
      { n: '04', icon: Wrench,  title: "Профессиональный монтаж", desc: "Опытная бригада установит изделие безупречно. По завершении проводится контроль качества." },
    ],
  },
  en: {
    label: 'Process',
    title: "How We Work",
    subtitle: "From measurement to installation — every step is controlled.",
    steps: [
      { n: '01', icon: Scan,    title: "Free Measurement",    desc: "Our specialist visits your site and takes precise measurements using laser tools. Fast and free of charge." },
      { n: '02', icon: Pencil,  title: "Design & Quote",      desc: "Based on measurements, we select profiles, calculate costs and create an installation plan." },
      { n: '03', icon: Factory, title: "Manufacturing",       desc: "Manufactured on modern equipment with high precision, following German quality standards." },
      { n: '04', icon: Wrench,  title: "Professional Install",desc: "Our experienced team installs the product flawlessly. A quality check is performed upon completion." },
    ],
  },
};

export const Process: React.FC<ProcessProps> = ({ lang }) => {
  const d = text[lang];

  return (
    <section className="bg-white py-24 md:py-32 relative overflow-hidden">

      {/* Faint grid background */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '60px 60px' }}
      />

      <div className="container mx-auto px-6 md:px-12 relative z-10">

        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16 items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-0.5 bg-azbur-red" />
              <span className="text-xs uppercase tracking-[0.3em] text-azbur-red font-semibold">{d.label}</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold uppercase text-azbur-black leading-tight">
              {d.title}
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="text-gray-500 text-base leading-relaxed border-l-2 border-azbur-red/30 pl-5"
          >
            {d.subtitle}
          </motion.p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-0 relative">

          {/* Connecting line */}
          <div className="hidden lg:block absolute top-14 left-[12.5%] right-[12.5%] h-px bg-gray-100 z-0" />

          {d.steps.map(({ n, icon: Icon, title, desc }, i) => (
            <motion.div
              key={n}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative group p-6 md:p-8 lg:p-10 border-b lg:border-b-0 lg:border-r border-gray-100 last:border-0 hover:bg-azbur-black hover:text-white transition-all duration-500 cursor-default"
            >
              {/* Step number bg */}
              <div className="absolute top-6 right-6 text-6xl font-display font-bold text-black/[0.04] group-hover:text-white/[0.06] leading-none select-none transition-colors">
                {n}
              </div>

              {/* Icon circle */}
              <div className="relative z-10 w-12 h-12 md:w-14 md:h-14 rounded-full border-2 border-gray-100 group-hover:border-azbur-red group-hover:bg-azbur-red flex items-center justify-center mb-6 md:mb-8 transition-all duration-400 text-azbur-black group-hover:text-white">
                <Icon size={22} strokeWidth={1.5} />
              </div>

              <h4 className="relative z-10 text-xl font-display font-bold uppercase tracking-wide text-azbur-black group-hover:text-white mb-3 transition-colors duration-300">
                {title}
              </h4>
              <p className="relative z-10 text-gray-500 group-hover:text-gray-300 text-sm leading-relaxed transition-colors duration-300">
                {desc}
              </p>

              {/* Bottom red line on hover */}
              <div className="absolute bottom-0 left-0 w-0 group-hover:w-full h-0.5 bg-azbur-red transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
