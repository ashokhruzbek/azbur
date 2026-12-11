import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { CameraPreset, ProfileColor, Language } from '../window3d/types';
import { PARTS } from '../window3d/types';

interface Props { lang: Language; }

const labels = {
  uz: {
    sectionLabel: 'Texnologiya',
    title: 'Deraza Anatomiyasi',
    subtitle: 'Kesimda koʻring: issiqlik izolyatsiyasi qanday ishlaydi',
    cut: "Kesim",
    explode: "Qatlamlar",
    xray: "Rentgen",
    autoRotate: "Aylanish",
    colors: "Profil rangi",
    colorNames: { silver: 'Kumush', white: 'Oq', anthracite: 'Antratsit', wood: "Yoʻgʻoch" },
    views: { front: 'Old', back: 'Orqa', top: 'Ust', bottom: 'Ost', side: 'Yon', cut: 'Kesim' },
    hint: 'Aylantirish uchun bosib suring · Yaqinlashtirish uchun gʻildirak',
    activate: '3D Modelni Yoqish',
    parts: 'Qismlar',
    noWebGL: "Brauzeringiz 3D grafika (WebGL) ni qoʻllamaydi. Yangi brauzer oʻrnating.",
  },
  ru: {
    sectionLabel: 'Технология',
    title: 'Анатомия Окна',
    subtitle: 'Смотрите в разрезе: как работает теплоизоляция',
    cut: "Разрез", explode: "Слои", xray: "Рентген", autoRotate: "Вращение",
    colors: "Цвет профиля",
    colorNames: { silver: 'Серебро', white: 'Белый', anthracite: 'Антрацит', wood: 'Дерево' },
    views: { front: 'Перед', back: 'Зад', top: 'Верх', bottom: 'Низ', side: 'Бок', cut: 'Разрез' },
    hint: 'Перетащите для вращения · Колёсико для зума',
    activate: 'Включить 3D',
    parts: 'Компоненты',
    noWebGL: 'Браузер не поддерживает WebGL. Обновите браузер.',
  },
  en: {
    sectionLabel: 'Technology',
    title: 'Window Anatomy',
    subtitle: 'See the cross-section: how thermal insulation works',
    cut: "Cut", explode: "Layers", xray: "X-Ray", autoRotate: "Rotate",
    colors: "Profile color",
    colorNames: { silver: 'Silver', white: 'White', anthracite: 'Anthracite', wood: 'Wood' },
    views: { front: 'Front', back: 'Back', top: 'Top', bottom: 'Bottom', side: 'Side', cut: 'Cut' },
    hint: 'Drag to rotate · Scroll to zoom',
    activate: 'Enable 3D Model',
    parts: 'Components',
    noWebGL: 'Your browser does not support WebGL. Please use a modern browser.',
  },
};

const profileColors: ProfileColor[] = ['silver', 'white', 'anthracite', 'wood'];
const colorHex: Record<ProfileColor, string> = {
  silver: '#c8c8c8', white: '#f0f0f0', anthracite: '#3a3a3a', wood: '#8b5e3c',
};
const cameraPresets: CameraPreset[] = ['front', 'back', 'top', 'bottom', 'side', 'cut'];

function checkWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(canvas.getContext('webgl') || canvas.getContext('experimental-webgl'));
  } catch { return false; }
}

export const WindowSection: React.FC<Props> = ({ lang }) => {
  const t = labels[lang];
  const canvasRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<{ setCutProgress: (v: number) => void; setExplode: (v: number) => void; setXRay: (v: boolean) => void; setAutoRotate: (v: boolean) => void; setProfileColor: (c: ProfileColor) => void; setCamera: (p: CameraPreset) => void; highlightPart: (id: string | null) => void; unmount: () => void; mount: (el: HTMLElement) => void; } | null>(null);

  const [activated, setActivated] = useState(false);
  const [hasWebGL] = useState(checkWebGL);
  const [cut, setCut] = useState(0);
  const [explode, setExplode] = useState(0);
  const [xray, setXray] = useState(false);
  const [autoRot, setAutoRot] = useState(true);
  const [color, setColor] = useState<ProfileColor>('silver');
  const [activePart, setActivePart] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(true);
  const [panelOpen, setPanelOpen] = useState(false);

  const getName = (p: typeof PARTS[0]) =>
    lang === 'uz' ? p.nameUz : lang === 'ru' ? p.nameRu : p.nameEn;
  const getDesc = (p: typeof PARTS[0]) =>
    lang === 'uz' ? p.descUz : lang === 'ru' ? p.descRu : p.descEn;

  const activePInfo = activePart ? PARTS.find(p => p.id === activePart) : null;

  const activate = useCallback(async () => {
    if (!hasWebGL) return;
    setActivated(true);
    // Lazy-load Three.js scene
    const { createScene } = await import('../window3d/scene');
    const api = createScene();
    sceneRef.current = api;
    if (canvasRef.current) {
      api.mount(canvasRef.current);
    }
  }, [hasWebGL]);

  useEffect(() => {
    return () => { sceneRef.current?.unmount(); };
  }, []);

  useEffect(() => {
    if (sceneRef.current) sceneRef.current.setCutProgress(cut);
  }, [cut]);
  useEffect(() => {
    if (sceneRef.current) sceneRef.current.setExplode(explode);
  }, [explode]);
  useEffect(() => {
    if (sceneRef.current) sceneRef.current.setXRay(xray);
  }, [xray]);
  useEffect(() => {
    if (sceneRef.current) sceneRef.current.setAutoRotate(autoRot);
  }, [autoRot]);
  useEffect(() => {
    if (sceneRef.current) sceneRef.current.setProfileColor(color);
  }, [color]);
  useEffect(() => {
    if (sceneRef.current) sceneRef.current.highlightPart(activePart);
  }, [activePart]);

  const handlePartClick = (id: string) => {
    setActivePart(prev => prev === id ? null : id);
    setActivated(true);
    if (!sceneRef.current) { activate(); return; }
    sceneRef.current.setCamera('cut');
    sceneRef.current.setCutProgress(1);
    setCut(1);
  };

  const handleCameraPreset = (preset: CameraPreset) => {
    if (!sceneRef.current) return;
    sceneRef.current.setCamera(preset);
  };

  return (
    <section id="window3d" className="bg-azbur-gray py-20 md:py-28 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">

        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-8 mb-10 items-end">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-0.5 bg-azbur-red" />
              <span className="text-xs uppercase tracking-[0.3em] text-azbur-red font-semibold">{t.sectionLabel}</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold uppercase text-azbur-black leading-tight">
              {t.title}
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.15 }}
            className="text-gray-500 text-base leading-relaxed border-l-2 border-azbur-red/30 pl-5"
          >
            {t.subtitle}
          </motion.p>
        </div>

        {/* Main layout */}
        <div className="flex flex-col lg:flex-row gap-6">

          {/* 3D Canvas area */}
          <div className="flex-1 min-h-[420px] md:min-h-[560px] relative">

            {/* Canvas container */}
            <div
              ref={canvasRef}
              className="w-full h-full min-h-[420px] md:min-h-[560px] rounded-sm overflow-hidden bg-[#f4f4f5] relative"
              style={{ touchAction: activated ? 'none' : 'auto' }}
            >
              {/* Activate overlay */}
              {!activated && hasWebGL && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 z-10 bg-[#f4f4f5]">
                  <div className="relative w-32 h-32 opacity-40">
                    {/* Simple window icon */}
                    <svg viewBox="0 0 100 100" className="w-full h-full text-azbur-black fill-none stroke-current" strokeWidth="3">
                      <rect x="10" y="10" width="80" height="80" />
                      <line x1="50" y1="10" x2="50" y2="90" />
                      <line x1="10" y1="50" x2="90" y2="50" />
                    </svg>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                    onClick={activate}
                    className="flex items-center gap-3 bg-azbur-black text-white px-7 py-4 font-display font-bold uppercase tracking-wider text-sm hover:bg-azbur-red transition-colors"
                    aria-label={t.activate}
                  >
                    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current" strokeWidth="2">
                      <polygon points="5,3 19,12 5,21" />
                    </svg>
                    {t.activate}
                  </motion.button>
                  <p className="text-xs text-gray-400 max-w-[260px] text-center">{t.hint}</p>
                </div>
              )}

              {/* No WebGL fallback */}
              {!hasWebGL && (
                <div className="absolute inset-0 flex items-center justify-center p-8 text-center">
                  <p className="text-gray-500 text-sm">{t.noWebGL}</p>
                </div>
              )}

              {/* Hint tooltip */}
              <AnimatePresence>
                {activated && showHint && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ delay: 1.5, duration: 0.4 }}
                    onAnimationComplete={() => setTimeout(() => setShowHint(false), 3000)}
                    className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/70 text-white text-xs px-4 py-2 rounded-full pointer-events-none z-20 whitespace-nowrap"
                  >
                    {t.hint}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Controls bar — below canvas on mobile, over bottom of canvas on desktop */}
            {activated && (
              <div className="mt-3 flex flex-wrap gap-2 items-center">
                {/* Camera presets */}
                <div className="flex gap-1 flex-wrap">
                  {cameraPresets.map(preset => (
                    <button
                      key={preset}
                      onClick={() => handleCameraPreset(preset)}
                      className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider border border-gray-300 bg-white hover:border-azbur-red hover:text-azbur-red transition-colors"
                      aria-label={t.views[preset]}
                    >
                      {t.views[preset]}
                    </button>
                  ))}
                </div>

                {/* Toggles */}
                <button
                  onClick={() => setXray(x => !x)}
                  className={`px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider border transition-colors
                    ${xray ? 'bg-azbur-black text-white border-azbur-black' : 'bg-white border-gray-300 hover:border-azbur-black'}`}
                  aria-label={t.xray}
                  aria-pressed={xray}
                >
                  {t.xray}
                </button>
                <button
                  onClick={() => setAutoRot(r => !r)}
                  className={`px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider border transition-colors
                    ${autoRot ? 'bg-azbur-red text-white border-azbur-red' : 'bg-white border-gray-300 hover:border-azbur-red'}`}
                  aria-label={t.autoRotate}
                  aria-pressed={autoRot}
                >
                  {t.autoRotate}
                </button>
              </div>
            )}

            {/* Sliders */}
            {activated && (
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-gray-500">{t.cut}</span>
                  <input
                    type="range" min={0} max={100} value={Math.round(cut * 100)}
                    onChange={e => setCut(Number(e.target.value) / 100)}
                    className="w-full accent-azbur-red cursor-pointer"
                    aria-label={t.cut}
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-gray-500">{t.explode}</span>
                  <input
                    type="range" min={0} max={100} value={Math.round(explode * 100)}
                    onChange={e => setExplode(Number(e.target.value) / 100)}
                    className="w-full accent-azbur-red cursor-pointer"
                    aria-label={t.explode}
                  />
                </label>
              </div>
            )}

            {/* Profile color */}
            {activated && (
              <div className="mt-3 flex items-center gap-3">
                <span className="text-[11px] font-bold uppercase tracking-widest text-gray-500">{t.colors}</span>
                {profileColors.map(c => (
                  <button
                    key={c}
                    onClick={() => setColor(c)}
                    title={t.colorNames[c]}
                    aria-label={t.colorNames[c]}
                    aria-pressed={color === c}
                    className={`w-7 h-7 rounded-full border-2 transition-all ${color === c ? 'border-azbur-red scale-110' : 'border-gray-300'}`}
                    style={{ background: colorHex[c] }}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Parts panel */}
          <div className="lg:w-72 xl:w-80 shrink-0">
            {/* Mobile toggle */}
            <button
              className="lg:hidden w-full flex items-center justify-between bg-azbur-black text-white px-5 py-3 font-display font-bold uppercase tracking-wider text-sm mb-2"
              onClick={() => setPanelOpen(o => !o)}
              aria-expanded={panelOpen}
            >
              <span>{t.parts}</span>
              <span className="text-lg">{panelOpen ? '−' : '+'}</span>
            </button>

            <div className={`space-y-1 ${panelOpen ? 'block' : 'hidden lg:block'}`}>
              {PARTS.map((part, i) => {
                const isActive = activePart === part.id;
                return (
                  <motion.button
                    key={part.id}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.04 }}
                    onClick={() => handlePartClick(part.id)}
                    className={`w-full text-left flex items-start gap-3 px-4 py-3 border-b border-gray-200 group transition-all duration-200
                      ${isActive ? 'bg-azbur-black text-white' : 'bg-white hover:bg-gray-50'}`}
                    aria-pressed={isActive}
                  >
                    <span className={`text-[11px] font-mono font-bold mt-0.5 shrink-0
                      ${isActive ? 'text-azbur-red' : 'text-gray-400 group-hover:text-azbur-red'}`}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-bold font-display uppercase tracking-wide leading-snug
                        ${isActive ? 'text-white' : 'text-azbur-black'}`}>
                        {getName(part)}
                      </p>
                      <AnimatePresence>
                        {isActive && (
                          <motion.p
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="text-xs text-gray-300 leading-relaxed mt-1 overflow-hidden"
                          >
                            {getDesc(part)}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
