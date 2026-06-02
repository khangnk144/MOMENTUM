import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Image } from 'lucide-react';
import { useBackgroundStore, DEFAULT_BACKGROUNDS } from '../../stores/backgroundStore';
import { useUiStore } from '../../stores/uiStore';

export function BackgroundSelector() {
  const isOpen = useUiStore((state) => state.activePanel === 'backgrounds');
  const togglePanel = useUiStore((state) => state.togglePanel);
  const closePanel = useUiStore((state) => state.closePanel);
  const currentBackground = useBackgroundStore((state) => state.currentUrl);
  const setBackgroundUrl = useBackgroundStore((state) => state.setBackgroundUrl);
  const overlayOpacity = useBackgroundStore((state) => state.overlayOpacity);
  const setOverlayOpacity = useBackgroundStore((state) => state.setOverlayOpacity);
  const blurEnabled = useBackgroundStore((state) => state.blurEnabled);
  const toggleBlur = useBackgroundStore((state) => state.toggleBlur);
  const [customUrl, setCustomUrl] = useState('');

  const handleCustomSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const url = customUrl.trim();
    if (!url) return;

    setBackgroundUrl(url);
    setCustomUrl('');
    closePanel();
  };

  return (
    <>
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.4, duration: 0.5 }}
        onClick={() => togglePanel('backgrounds')}
        className="fixed right-4 top-36 sm:top-auto sm:bottom-8 sm:right-8 z-30 bg-white/10 backdrop-blur-xl border border-white/20 w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center hover:bg-white/15 hover:scale-110 transition-all duration-300 shadow-lg"
        title="Backgrounds"
      >
        <Image className="w-6 h-6 text-white/90" />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed right-4 top-52 z-30 w-[calc(100vw-2rem)] rounded-3xl border border-white/20 bg-white/10 p-4 backdrop-blur-2xl sm:bottom-28 sm:right-8 sm:top-auto sm:w-80"
          >
            <h3 className="text-white/90 text-sm font-medium mb-3">Choose Background</h3>
            <div className="grid grid-cols-3 gap-3">
              {DEFAULT_BACKGROUNDS.map((bg) => (
                <button
                  key={bg.id}
                  onClick={() => {
                    setBackgroundUrl(bg.url);
                    closePanel();
                  }}
                  className="relative aspect-video rounded-xl overflow-hidden border-2 transition-all duration-200 hover:scale-105"
                  style={{
                    borderColor: currentBackground === bg.url ? '#06b6d4' : 'transparent',
                  }}
                >
                  <img src={bg.url} alt={bg.name} className="w-full h-full object-cover" />
                  {currentBackground === bg.url && (
                    <div className="absolute inset-0 bg-cyan-500/30 flex items-center justify-center">
                      <Check className="w-6 h-6 text-white" />
                    </div>
                  )}
                </button>
              ))}
            </div>
            <form onSubmit={handleCustomSubmit} className="mt-4 flex gap-2">
              <input
                value={customUrl}
                onChange={(event) => setCustomUrl(event.target.value)}
                placeholder="Custom image URL"
                className="min-w-0 flex-1 rounded-xl border border-white/15 bg-black/20 px-3 py-2 text-xs text-white outline-none placeholder:text-white/40 focus:border-white/35"
              />
              <button className="rounded-xl bg-white/15 px-3 py-2 text-xs text-white transition hover:bg-white/25">
                Set
              </button>
            </form>
            <div className="mt-4 space-y-3">
              <label className="block text-xs text-white/60">
                Overlay
                <input
                  type="range"
                  min="0.25"
                  max="0.85"
                  step="0.05"
                  value={overlayOpacity}
                  onChange={(event) => setOverlayOpacity(Number(event.target.value))}
                  className="mt-2 w-full accent-cyan-400"
                />
              </label>
              <button
                onClick={toggleBlur}
                className={`w-full rounded-xl border px-3 py-2 text-xs transition ${
                  blurEnabled
                    ? 'border-cyan-400/35 bg-cyan-400/15 text-white'
                    : 'border-white/10 bg-white/5 text-white/60 hover:bg-white/10'
                }`}
              >
                Background blur {blurEnabled ? 'on' : 'off'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
