
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { Language } from '../types';

interface TestimonialsProps { lang: Language; }

const reviews = {
  uz: [
    { name: "Alisher Yusupov",    city: "Urganch",   role: "Uy egasi",         text: "AZBUR jamoasi juda professional ishladì. O'lchov olishdan tortib o'rnatishgacha hamma narsa zo'r edi. Derazalarim bir yil bo'ldi, hech qanday muammo yo'q.", stars: 5 },
    { name: "Muazzam Xoliqova",   city: "Xiva",      role: "Biznes egasi",     text: "Ofisimiz uchun 12 ta deraza va 3 ta eshik o'rnatishdi. Ish sifati ajoyib, narxi ham maqbul. Keyingi buyurtmamni ham shu yerdan beraman.", stars: 5 },
    { name: "Jahongir Raximov",   city: "Hazorasp",  role: "Qurilish kompaniyasi", text: "Bir necha loyihada AZBUR bilan ishlashga muyassar bo'ldim. Har doim o'z vaqtida, sifatli va kafolatli. Hamkorlarimga ham tavsiya etaman.", stars: 5 },
    { name: "Gulnora Mirzayeva",  city: "Yangiariq", role: "Uy egasi",         text: "Yangi uyimizga barcha derazalarni AZBUR dan oldik. Narx-navo adil, o'rnatish tez va sifatli bo'ldi. Qo'shnilarimiz ham so'radi qaerdan olganligimizni.", stars: 4 },
  ],
  ru: [
    { name: "Алишер Юсупов",      city: "Ургенч",    role: "Владелец дома",    text: "Команда AZBUR работает профессионально. С замера до монтажа всё на высшем уровне. Окнам уже год — ни единой проблемы.", stars: 5 },
    { name: "Муаззам Холикова",   city: "Хива",      role: "Владелец бизнеса", text: "Установили 12 окон и 3 двери в офисе. Качество отличное, цена разумная. Следующий заказ — снова здесь.", stars: 5 },
    { name: "Жахонгир Рахимов",   city: "Хазарасп",  role: "Строительная компания", text: "Работаю с AZBUR в нескольких проектах. Всегда в срок, качественно и с гарантией. Рекомендую партнёрам.", stars: 5 },
    { name: "Гулнора Мирзаева",   city: "Янгиариқ",  role: "Владелец дома",    text: "Заказали все окна для нового дома. Цены честные, монтаж быстрый и качественный. Соседи уже спрашивают контакты.", stars: 4 },
  ],
  en: [
    { name: "Alisher Yusupov",    city: "Urgench",   role: "Home Owner",       text: "The AZBUR team was very professional. From measurement to installation, everything was excellent. The windows are one year old — zero problems.", stars: 5 },
    { name: "Muazzam Kholikova",  city: "Khiva",     role: "Business Owner",   text: "They installed 12 windows and 3 doors for our office. Great quality and fair price. My next order will be here again.", stars: 5 },
    { name: "Jahongir Rakhimov",  city: "Hazorasp",  role: "Construction Co.", text: "I've worked with AZBUR on several projects. Always on time, high quality, with a guarantee. I recommend them to my partners.", stars: 5 },
    { name: "Gulnora Mirzayeva",  city: "Yangiariq", role: "Home Owner",        text: "We ordered all windows for our new house from AZBUR. Fair prices, fast and quality installation. Neighbors are already asking for their contacts.", stars: 4 },
  ],
};

const labels = {
  uz: { title: "Mijozlar Fikri", label: "Sharhlar", sub: "Haqiqiy mijozlarimiz tajribasi" },
  ru: { title: "Отзывы Клиентов", label: "Отзывы", sub: "Опыт наших реальных клиентов" },
  en: { title: "Client Reviews", label: "Reviews", sub: "Experience of our real clients" },
};

export const Testimonials: React.FC<TestimonialsProps> = ({ lang }) => {
  const data = reviews[lang];
  const lbl  = labels[lang];
  const [active, setActive] = useState(0);

  const prev = () => setActive(i => (i - 1 + data.length) % data.length);
  const next = () => setActive(i => (i + 1) % data.length);

  const r = data[active];

  return (
    <section className="bg-azbur-black py-24 md:py-32 relative overflow-hidden">

      {/* Large quote mark watermark */}
      <div className="absolute top-8 right-8 text-[18vw] font-serif text-white/[0.03] leading-none select-none pointer-events-none hidden lg:block">
        "
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-0.5 bg-azbur-red" />
              <span className="text-xs uppercase tracking-[0.3em] text-azbur-red font-semibold">{lbl.label}</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold uppercase text-white leading-tight">
              {lbl.title}
            </h2>
          </motion.div>

          {/* Nav arrows */}
          <div className="flex items-center gap-3">
            <button
              onClick={prev}
              className="w-12 h-12 border border-white/20 text-white/60 hover:border-azbur-red hover:text-white hover:bg-azbur-red flex items-center justify-center transition-all duration-300"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={next}
              className="w-12 h-12 border border-white/20 text-white/60 hover:border-azbur-red hover:text-white hover:bg-azbur-red flex items-center justify-center transition-all duration-300"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Review Card */}
        <div className="grid lg:grid-cols-5 gap-0 border border-white/10">

          {/* Left: reviewer info */}
          <div className="lg:col-span-2 bg-white/5 p-6 md:p-10 lg:p-14 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10">
            <div>
              {/* Stars */}
              <div className="flex items-center gap-1 mb-8">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={i < r.stars ? 'text-yellow-400 fill-yellow-400' : 'text-white/20'}
                  />
                ))}
              </div>

              {/* Avatar initial */}
              <div className="w-16 h-16 rounded-full bg-azbur-red flex items-center justify-center mb-6 text-white text-2xl font-display font-bold">
                {r.name[0]}
              </div>

              <h4 className="text-xl font-display font-bold text-white mb-1">{r.name}</h4>
              <p className="text-gray-500 text-sm">{r.role}</p>
              <p className="text-azbur-red text-xs font-semibold uppercase tracking-widest mt-1">{r.city}</p>
            </div>

            {/* Dots */}
            <div className="flex items-center gap-2 mt-8">
              {data.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`transition-all duration-300 rounded-full ${i === active ? 'w-6 h-2 bg-azbur-red' : 'w-2 h-2 bg-white/20 hover:bg-white/40'}`}
                />
              ))}
            </div>
          </div>

          {/* Right: review text */}
          <div className="lg:col-span-3 p-6 md:p-10 lg:p-14 flex flex-col justify-center">
            <div className="text-azbur-red text-7xl font-serif leading-none mb-6 opacity-30">"</div>
            <AnimatePresence mode="wait">
              <motion.p
                key={active}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="text-white/80 text-lg md:text-xl leading-relaxed font-light"
              >
                {r.text}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom: summary stats */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-3 divide-x divide-white/5 mt-0 border-x border-b border-white/10"
        >
          {[
            { val: '500+',  lab: lang === 'uz' ? 'Mamnun mijoz' : lang === 'ru' ? 'Довольных клиентов' : 'Happy Clients' },
            { val: '4.9',   lab: lang === 'uz' ? 'O\'rtacha baho' : lang === 'ru' ? 'Средняя оценка' : 'Average Rating' },
            { val: '100%',  lab: lang === 'uz' ? 'Kafolat' : lang === 'ru' ? 'Гарантия' : 'Guarantee' },
          ].map(({ val, lab }) => (
            <div key={val} className="flex flex-col items-center py-6 md:py-8 px-2 md:px-4 text-center">
              <span className="text-2xl md:text-3xl font-display font-bold text-white">{val}</span>
              <span className="text-[10px] md:text-xs text-gray-500 uppercase tracking-wider mt-1">{lab}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
