import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Sparkles, X } from 'lucide-react';
import { useUiStore } from '../../stores/uiStore';

export function AISidebar() {
  const isOpen = useUiStore((state) => state.activePanel === 'ai');
  const openPanel = useUiStore((state) => state.openPanel);
  const closePanel = useUiStore((state) => state.closePanel);

  return (
    <>
      <motion.button
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        onClick={() => openPanel('ai')}
        className="fixed right-4 top-24 z-30 hidden h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-gradient-to-br from-cyan-500/80 to-violet-500/80 shadow-lg shadow-cyan-500/20 backdrop-blur-xl transition-all duration-300 hover:scale-110 md:flex"
        title="AI assistant shell"
      >
        <Bot className="w-7 h-7 text-white" />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
              onClick={closePanel}
            />
            <motion.div
              initial={{ x: 400, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 400, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed right-0 top-0 h-full w-[calc(100vw-2rem)] sm:w-96 bg-white/10 backdrop-blur-2xl border-l border-white/20 z-50 flex flex-col"
            >
              <div className="flex items-center justify-between p-6 border-b border-white/20">
                <div className="flex items-center gap-3">
                  <div className="bg-gradient-to-br from-cyan-500 to-purple-500 w-10 h-10 rounded-2xl flex items-center justify-center">
                    <Bot className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-white/90 font-medium">AI Assistant</h2>
                    <p className="text-white/50 text-xs">Integration disabled for now</p>
                  </div>
                </div>
                <button
                  onClick={closePanel}
                  className="text-white/60 hover:text-white transition-colors duration-200"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex-1 p-6 overflow-y-auto space-y-4">
                <div className="bg-white/10 rounded-2xl p-4">
                  <p className="text-white/80 text-sm">
                    The assistant panel is ready as a UI shell. AI integration is intentionally left out.
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/15 p-4">
                  <div className="mb-2 flex items-center gap-2 text-white/80">
                    <Sparkles className="h-4 w-4" />
                    <span className="text-sm font-medium">Suggested future flows</span>
                  </div>
                  <ul className="space-y-2 text-sm text-white/55">
                    <li>Summarize today's tasks</li>
                    <li>Suggest a focus plan</li>
                    <li>Turn calendar events into priorities</li>
                  </ul>
                </div>
              </div>

              <div className="p-6 border-t border-white/20">
                <button
                  disabled
                  className="w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white/45"
                >
                  AI chat is not connected
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
