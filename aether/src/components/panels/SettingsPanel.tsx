import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings, X, User, Palette, Bell, Clock } from 'lucide-react';
import { usePreferencesStore } from '../../stores/preferencesStore';

export function SettingsPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const theme = usePreferencesStore((state) => state.theme);
  const setTheme = usePreferencesStore((state) => state.setTheme);
  const userName = usePreferencesStore((state) => state.userName);
  const setUserName = usePreferencesStore((state) => state.setUserName);
  const resetAll = usePreferencesStore((state) => state.resetAll);

  const [localUserName, setLocalUserName] = useState(userName);

  const handleSaveName = () => {
    setUserName(localUserName);
  };

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <>
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.3, duration: 0.5 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 left-8 z-30 bg-white/10 backdrop-blur-xl border border-white/20 w-14 h-14 rounded-full flex items-center justify-center hover:bg-white/15 hover:scale-110 transition-all duration-300 shadow-lg"
      >
        <Settings className="w-6 h-6 text-white/90" />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-md z-40"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[calc(100vw-2rem)] max-w-md bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl z-50 overflow-hidden"
            >
              <div className="flex items-center justify-between p-6 border-b border-white/20">
                <h2 className="text-white/90 text-2xl font-light">Settings</h2>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-white/60 hover:text-white transition-colors duration-200"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="p-6 space-y-6">
                {/* Profile Section */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-white/70 text-sm">
                    <User className="w-4 h-4" />
                    <span>Profile</span>
                  </div>
                  <div className="space-y-2">
                    <input
                      type="text"
                      value={localUserName}
                      onChange={(e) => setLocalUserName(e.target.value)}
                      className="w-full bg-white/10 border border-white/20 rounded-2xl px-4 py-3 text-white placeholder:text-white/40 text-sm focus:outline-none focus:bg-white/15 focus:border-white/30"
                      placeholder="Your name"
                    />
                    <button
                      onClick={handleSaveName}
                      className="text-cyan-400 hover:text-cyan-300 text-sm transition-colors duration-200"
                    >
                      Save changes
                    </button>
                  </div>
                </div>

                {/* Appearance Section */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-white/70 text-sm">
                    <Palette className="w-4 h-4" />
                    <span>Appearance</span>
                  </div>
                  <div className="bg-white/10 rounded-2xl p-4 flex items-center justify-between">
                    <span className="text-white/90 text-sm">Dark Mode</span>
                    <button
                      onClick={toggleTheme}
                      className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${
                        theme === 'dark' ? 'bg-cyan-500' : 'bg-white/30'
                      }`}
                    >
                      <motion.div
                        className="absolute top-1 w-4 h-4 bg-white rounded-full"
                        animate={{ left: theme === 'dark' ? '28px' : '4px' }}
                        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                      />
                    </button>
                  </div>
                </div>

                {/* Reset Section */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-white/70 text-sm">
                    <Clock className="w-4 h-4" />
                    <span>Data</span>
                  </div>
                  <button
                    onClick={() => {
                      resetAll();
                      setIsOpen(false);
                    }}
                    className="w-full bg-red-500/20 hover:bg-red-500/30 border border-red-500/30 rounded-2xl px-4 py-3 text-red-300 text-sm transition-all duration-200"
                  >
                    Reset Dashboard
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
