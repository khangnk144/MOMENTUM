import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Image, Check } from 'lucide-react';

const backgrounds = [
  {
    id: 1,
    url: 'https://images.unsplash.com/photo-1776490131077-66650176062c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxjaW5lbWF0aWMlMjBtb3VudGFpbiUyMGxhbmRzY2FwZSUyMHN1bnJpc2UlMjBwZWFjZWZ1bCUyMG5hdHVyZXxlbnwxfHx8fDE3Nzg4MTA2NzR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    name: 'Misty Mountains',
  },
  {
    id: 2,
    url: 'https://images.unsplash.com/photo-1771387925581-cb0e1d64f506?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaW5lbWF0aWMlMjBtb3VudGFpbiUyMGxhbmRzY2FwZSUyMHN1bnJpc2UlMjBwZWFjZWZ1bCUyMG5hdHVyZXxlbnwxfHx8fDE3Nzg4MTA2NzR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    name: 'Snowy Peak',
  },
  {
    id: 3,
    url: 'https://images.unsplash.com/photo-1768069840884-4eb30572a3ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxjaW5lbWF0aWMlMjBtb3VudGFpbiUyMGxhbmRzY2FwZSUyMHN1bnJpc2UlMjBwZWFjZWZ1bCUyMG5hdHVyZXxlbnwxfHx8fDE3Nzg4MTA2NzR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    name: 'Valley Village',
  },
];

interface BackgroundSelectorProps {
  currentBackground: string;
  onSelect: (url: string) => void;
}

export function BackgroundSelector({ currentBackground, onSelect }: BackgroundSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.4, duration: 0.5 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 z-30 bg-white/10 backdrop-blur-xl border border-white/20 w-14 h-14 rounded-full flex items-center justify-center hover:bg-white/15 hover:scale-110 transition-all duration-300 shadow-lg"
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
            className="fixed bottom-28 right-8 z-30 bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl p-4 w-80"
          >
            <h3 className="text-white/90 text-sm font-medium mb-3">Choose Background</h3>
            <div className="grid grid-cols-3 gap-3">
              {backgrounds.map((bg) => (
                <button
                  key={bg.id}
                  onClick={() => {
                    onSelect(bg.url);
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
