import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { CameraPreset, ProfileColor } from '../window3d/types';
import { PARTS } from '../window3d/types';
import type { Language } from '../types';

interface Props { lang: Language; }

const labels = {
  uz: {
    sectionLabel: 'Texnologiya',
    title: 'Deraza Anatomiyasi',
    subtitle: "Kesimda koʻring: issiqlik izolyatsiyasi qanday ishlaydi",
    cut: "Kesim", explode: "Qatlamlar", xray: "Rentgen", autoRotate: "Aylanish",
    colors: "Profil rangi",
    colorNames: { silver: 'Kumush', white: 'Oq', anthracite: 'Antratsit', wood: "Yoʻgʻoch" },
    views: { front: 'Old', back: 'Orqa', top: 'Ust', bottom: 'Ost', side: 'Yon', cut: 'Kesim' },
    hint: 'Aylantirish uchun bosib suring · Yaqinlashtirish uchun gʻildirak',
    activate: '3D Modelni Yoqish',
    parts: 'Qismlar',
    noWebGL: "Brauzeringiz WebGL ni qoʻllamaydi. Yangi brauzer oʻrnating.",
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
    noWebGL: 'Браузер не поддерживает WebGL.',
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
    noWebGL: 'Your browser does not support WebGL.',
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

type SceneAPI = {
  setCutProgress: (v: number) => void;
  setExplode: (v: number) => void;
  setXRay: (v: boolean) => void;
  setAutoRotate: (v: boolean) => void;
  setProfileColor: (c: ProfileColor) => void;
  setCamera: (p: CameraPreset) => void;
  highlightPart: (id: string | null) => void;
  unmount: () => void;
};

export const WindowSection: React.FC<Props> = ({ lang }) => {
  const t = labels[lang];
  const canvasRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<SceneAPI | null>(null);

  const [activated, setActivated] = useState(false);
  const [loading, setLoading] = useState(false);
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

  const activate = useCallback(async () => {
    if (!hasWebGL || loading || activated) return;
    setLoading(true);
    try {
      const { createScene } = await import('../window3d/scene');
      const api = createScene();
      sceneRef.current = api;
      setActivated(true);
      setLoading(false);
      // mount after React re-renders (canvasRef will be available)
      requestAnimationFrame(() => {
        if (canvasRef.current) api.mount(canvasRef.current);
      });
    } catch (err) {
      console.error('3D scene failed to load:', err);
      setLoading(false);
    }
  }, [hasWebGL, loading, activated]);

  useEffect(() => {
    return () => { sceneRef.current?.unmount(); };
  }, []);

  useEffect(() => { sceneRef.current?.setCutProgress(cut); }, [cut]);
  useEffect(() => { sceneRef.current?.setExplode(explode); }, [explode]);
  useEffect(() => { sceneRef.current?.setXRay(xray); }, [xray]);
  useEffect(() => { sceneRef.current?.setAutoRotate(autoRot); }, [autoRot]);
  useEffect(() => { sceneRef.current?.setProfileColor(color); }, [color]);
  useEffect(() => { sceneRef.current?.highlightPart(activePart); }, [activePart]);

  const handlePartClick = (id: string) => {
    setActivePart(prev => prev === id ? null : id);
    if (!activated) {
      activate().then(() => {
        setTimeout(() => {
          sceneRef.current?.setCamera('cut');
          sceneRef.current?.setCutProgress(1);
          setCut(1);
        }, 500);
      });
    } else {
      sceneRef.current?.setCamera('cut');
      sceneRef.current?.setCutProgress(1);
      setCut(1);
    }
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

          {/* Left: canvas + controls */}
          <div className="flex-1 flex flex-col gap-3">

            {/* Canvas wrapper — explicit pixel height */}
            <div
              className="relative w-full bg-[#f0f0f0] border border-gray-200 overflow-hidden"
              style={{ height: 480 }}
            >
              {/* Three.js mounts here */}
              <div
                ref={canvasRef}
                className="absolute inset-0"
                style={{ touchAction: activated ? 'none' : 'auto' }}
              />

              {/* Activate overlay */}
              {!activated && hasWebGL && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 z-10">
                  <svg viewBox="0 0 120 120" className="w-28 h-28 text-gray-300" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <rect x="8" y="8" width="104" height="104" rx="2" />
                    <line x1="60" y1="8" x2="60" y2="112" />
                    <line x1="8" y1="60" x2="112" y2="60" />
                    <rect x="22" y="22" width="30" height="30" rx="1" />
                    <rect x="68" y="22" width="30" height="30" rx="1" />
                    <rect x="22" y="68" width="30" height="30" rx="1" />
                    <rect x="68" y="68" width="30" height="30" rx="1" />
                  </svg>
                  <motion.button
                    whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                    onClick={activate}
                    disabled={loading}
                    className="flex items-center gap-3 bg-azbur-black text-white px-7 py-4 font-display font-bold uppercase tracking-wider text-sm hover:bg-azbur-red transition-colors disabled:opacity-60"
                    aria-label={t.activate}
                  >
                    {loading ? (
                      <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10" strokeOpacity="0.3" />
                        <path d="M12 2a10 10 0 0 1 10 10" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current"><polygon points="5,3 19,12 5,21" /></svg>
                    )}
                    {loading ? '...' : t.activate}
                  </motion.button>
                  <p className="text-xs text-gray-400 max-w-[260px] text-center">{t.hint}</p>
                </div>
              )}

              {/* No WebGL */}
              {!hasWebGL && (
                <div className="absolute inset-0 flex items-center justify-center p-8">
                  <p className="text-gray-400 text-sm text-center">{t.noWebGL}</p>
                </div>
              )}

              {/* Hint */}
              <AnimatePresence>
                {activated && showHint && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                    transition={{ delay: 2 }}
                    onAnimationComplete={() => setTimeout(() => setShowHint(false), 3500)}
                    className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/70 text-white text-xs px-4 py-2 rounded-full pointer-events-none z-20 whitespace-nowrap"
                  >
                    {t.hint}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Controls — only when activated */}
            {activated && (
              <>
                {/* Camera presets */}
                <div className="flex flex-wrap gap-1.5">
                  {cameraPresets.map(preset => (
                    <button
                      key={preset}
                      onClick={() => sceneRef.current?.setCamera(preset)}
                      className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider border border-gray-300 bg-white hover:border-azbur-red hover:text-azbur-red transition-colors"
                    >
                      {t.views[preset]}
                    </button>
                  ))}
                  <button
                    onClick={() => setXray(x => !x)}
                    className={`px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider border transition-colors ${xray ? 'bg-azbur-black text-white border-azbur-black' : 'bg-white border-gray-300 hover:border-azbur-black'}`}
                    aria-pressed={xray}
                  >
                    {t.xray}
                  </button>
                  <button
                    onClick={() => setAutoRot(r => !r)}
                    className={`px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider border transition-colors ${autoRot ? 'bg-azbur-red text-white border-azbur-red' : 'bg-white border-gray-300 hover:border-azbur-red'}`}
                    aria-pressed={autoRot}
                  >
                    {t.autoRotate}
                  </button>
                </div>

                {/* Sliders */}
                <div className="grid grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{t.cut}</span>
                    <input type="range" min={0} max={100} value={Math.round(cut * 100)}
                      onChange={e => setCut(Number(e.target.value) / 100)}
                      className="w-full accent-azbur-red" />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{t.explode}</span>
                    <input type="range" min={0} max={100} value={Math.round(explode * 100)}
                      onChange={e => setExplode(Number(e.target.value) / 100)}
                      className="w-full accent-azbur-red" />
                  </label>
                </div>

                {/* Profile color */}
                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{t.colors}</span>
                  {profileColors.map(c => (
                    <button key={c} onClick={() => setColor(c)} title={t.colorNames[c]}
                      aria-pressed={color === c}
                      className={`w-7 h-7 rounded-full border-2 transition-all ${color === c ? 'border-azbur-red scale-110' : 'border-gray-300'}`}
                      style={{ background: colorHex[c] }}
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Right: parts list */}
          <div className="lg:w-72 xl:w-80 shrink-0">
            <button
              className="lg:hidden w-full flex items-center justify-between bg-azbur-black text-white px-5 py-3 font-display font-bold uppercase tracking-wider text-sm mb-2"
              onClick={() => setPanelOpen(o => !o)}
              aria-expanded={panelOpen}
            >
              {t.parts} <span>{panelOpen ? '−' : '+'}</span>
            </button>

            <div className={panelOpen ? 'block' : 'hidden lg:block'}>
              {PARTS.map((part, i) => {
                const isActive = activePart === part.id;
                return (
                  <motion.button
                    key={part.id}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.03 }}
                    onClick={() => handlePartClick(part.id)}
                    className={`w-full text-left flex items-start gap-3 px-4 py-3 border-b border-gray-200 group transition-all duration-200 ${isActive ? 'bg-azbur-black text-white' : 'bg-white hover:bg-gray-50'}`}
                    aria-pressed={isActive}
                  >
                    <span className={`text-[11px] font-mono font-bold mt-0.5 shrink-0 ${isActive ? 'text-azbur-red' : 'text-gray-400 group-hover:text-azbur-red'}`}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-bold font-display uppercase tracking-wide leading-snug ${isActive ? 'text-white' : 'text-azbur-black'}`}>
                        {getName(part)}
                      </p>
                      <AnimatePresence>
                        {isActive && (
                          <motion.p
                            initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }}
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
