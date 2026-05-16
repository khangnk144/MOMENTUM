import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Image, Check } from 'lucide-react';
import { useBackgroundStore, DEFAULT_BACKGROUNDS } from '../../stores/backgroundStore';

export function BackgroundSelector() {
  const currentBackground = useBackgroundStore((state) => state.currentUrl);
  const setBackgroundUrl = useBackgroundStore((state) => state.setBackgroundUrl);
  
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.4, duration: 0.5 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-4 right-4 sm:bottom-8 sm:right-8 z-30 bg-white/10 backdrop-blur-xl border border-white/20 w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center hover:bg-white/15 hover:scale-110 transition-all duration-300 shadow-lg"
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
            className="fixed bottom-20 sm:bottom-28 right-4 sm:right-8 z-30 bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl p-4 w-[calc(100vw-2rem)] sm:w-80"
          >
            <h3 className="text-white/90 text-sm font-medium mb-3">Choose Background</h3>
            <div className="grid grid-cols-3 gap-3">
              {DEFAULT_BACKGROUNDS.map((bg) => (
                <button
                  key={bg.id}
                  onClick={() => {
                    setBackgroundUrl(bg.url);
                    setIsOpen(false);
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
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
