
import React, { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Phone, MapPin, Send, MessageCircle } from 'lucide-react';
import { Translations } from '../types';

interface ContactProps { t: Translations; }

const FloatingInput = ({
  label, name, type = 'text', required = false, isTextArea = false,
}: {
  label: string; name: string; type?: string; required?: boolean; isTextArea?: boolean;
}) => (
  <div className="relative mt-7 first:mt-0">
    {isTextArea ? (
      <textarea
        name={name}
        required={required}
        rows={4}
        placeholder=" "
        className="peer w-full bg-transparent border-b-2 border-gray-200 py-2 pt-5 text-azbur-black outline-none transition-all duration-300 focus:border-azbur-red placeholder-transparent resize-none leading-relaxed text-sm"
      />
    ) : (
      <input
        name={name}
        required={required}
        type={type}
        placeholder=" "
        className="peer w-full bg-transparent border-b-2 border-gray-200 py-2 pt-5 text-azbur-black outline-none transition-all duration-300 focus:border-azbur-red placeholder-transparent text-sm"
      />
    )}
    <label className="absolute left-0 top-5 text-gray-400 text-sm transition-all duration-300 pointer-events-none
      peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0
      peer-focus:scale-75 peer-focus:-translate-y-5 peer-focus:text-azbur-red peer-focus:font-semibold peer-focus:uppercase peer-focus:tracking-wide
      peer-[&:not(:placeholder-shown)]:scale-75 peer-[&:not(:placeholder-shown)]:-translate-y-5 peer-[&:not(:placeholder-shown)]:text-gray-400 peer-[&:not(:placeholder-shown)]:font-semibold peer-[&:not(:placeholder-shown)]:uppercase peer-[&:not(:placeholder-shown)]:tracking-wide origin-[0]">
      {label}
    </label>
  </div>
);

export const Contact: React.FC<ContactProps> = ({ t }) => {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    const fd = new FormData(e.currentTarget);
    const name    = fd.get('name')    as string;
    const phone   = fd.get('phone')   as string;
    const message = fd.get('message') as string;
    const botToken = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
    const chatId   = import.meta.env.VITE_TELEGRAM_CHAT_ID;
    const text = `🔔 *Yangi Murojaat — AZBUR*\n\n👤 *Ism:* ${name}\n📞 *Telefon:* ${phone}\n💬 *Xabar:* ${message || "Xabar yo'q"}`;
    try {
      const res = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: chatId, text, parse_mode: 'Markdown' }),
      });
      if (!res.ok) throw new Error();
      setStatus('success');
      (e.target as HTMLFormElement).reset();
      setTimeout(() => setStatus('idle'), 4000);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  return (
    <section id="contact" className="bg-white relative overflow-hidden">

      {/* Top accent */}
      <div className="absolute top-0 left-0 w-full h-0.5 bg-linear-to-r from-azbur-red via-red-400 to-transparent" />

      <div className="container mx-auto px-6 md:px-12 py-24 md:py-32">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-0.5 bg-azbur-red" />
            <span className="text-xs uppercase tracking-[0.3em] text-azbur-red font-semibold">Bog'lanish</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold uppercase text-azbur-black leading-tight max-w-xl">
            {t.contact.title}
          </h2>
        </motion.div>

        {/* Two columns */}
        <div className="grid lg:grid-cols-5 gap-0 shadow-2xl">

          {/* Left — dark info panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 bg-azbur-black text-white p-6 md:p-10 lg:p-14 flex flex-col justify-between relative overflow-hidden"
          >
            {/* Decorative circles */}
            <div className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full border border-white/5" />
            <div className="absolute -bottom-16 -right-16 w-48 h-48 rounded-full border border-white/5" />
            <div className="absolute top-0 left-0 w-full h-1 bg-azbur-red" />

            <div className="relative z-10">
              <p className="text-gray-400 text-sm leading-relaxed mb-10 max-w-xs">
                {t.contact.subtitle}
              </p>

              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="p-2.5 bg-azbur-red/10 text-azbur-red shrink-0 mt-0.5">
                    <Phone size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">{t.contact.phone_label}</p>
                    <a href="tel:+998942340234" className="text-lg font-bold text-white hover:text-azbur-red transition-colors">
                      +998 94 234 0 234
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2.5 bg-azbur-red/10 text-azbur-red shrink-0 mt-0.5">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">{t.contact.office_label}</p>
                    <p className="text-white font-medium">Hazorasp, Xorazm viloyati</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick contact buttons */}
            <div className="relative z-10 mt-12 space-y-3">
              <p className="text-[10px] text-gray-600 uppercase tracking-widest mb-4">Tezkor aloqa</p>
              <a
                href="https://t.me/+998942340234"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 w-full px-5 py-3.5 bg-white/5 hover:bg-azbur-red text-white text-sm font-semibold transition-colors duration-300 group"
              >
                <MessageCircle size={16} />
                Telegram orqali yozish
              </a>
              <a
                href="https://wa.me/998942340234"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 w-full px-5 py-3.5 bg-white/5 hover:bg-green-600 text-white text-sm font-semibold transition-colors duration-300"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                WhatsApp orqali yozish
              </a>
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-3 bg-azbur-gray p-6 md:p-10 lg:p-14"
          >
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="h-full flex flex-col items-center justify-center text-center py-16"
                >
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                    <Check size={30} className="text-green-600" />
                  </div>
                  <h4 className="text-2xl font-display font-bold text-azbur-black mb-2">{t.contact.success_title}</h4>
                  <p className="text-gray-500 text-sm">{t.contact.success}</p>
                </motion.div>
              ) : status === 'error' ? (
                <motion.div
                  key="error"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="h-full flex flex-col items-center justify-center text-center py-16"
                >
                  <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-6">
                    <span className="text-2xl">⚠️</span>
                  </div>
                  <h4 className="text-2xl font-display font-bold mb-2">Xatolik yuz berdi</h4>
                  <p className="text-gray-500 text-sm">Iltimos qaytadan urinib ko'ring</p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <h3 className="text-xl font-display font-bold uppercase text-azbur-black mb-8 tracking-wide">
                    So'rovnoma Yuborish
                  </h3>

                  <FloatingInput name="name"    label={t.contact.name_label}    required />
                  <FloatingInput name="phone"   label={t.contact.phone_label}   type="tel" required />
                  <FloatingInput name="message" label={t.contact.message_label} isTextArea />

                  <motion.button
                    type="submit"
                    disabled={status === 'submitting'}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    className="mt-10 w-full flex items-center justify-center gap-3 bg-azbur-black text-white py-5 font-bold uppercase tracking-widest text-sm hover:bg-azbur-red transition-colors duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {status === 'submitting' ? (
                      <>
                        <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                        </svg>
                        {t.contact.submitting}
                      </>
                    ) : (
                      <>
                        <Send size={15} />
                        {t.contact.submit}
                      </>
                    )}
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
