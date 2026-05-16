import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X, Send } from 'lucide-react';

export function AISidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');

  return (
    <>
      <motion.button
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        onClick={() => setIsOpen(true)}
        className="fixed right-8 top-1/2 -translate-y-1/2 bg-gradient-to-br from-cyan-500/80 to-purple-500/80 backdrop-blur-xl border border-white/20 w-14 h-14 rounded-full flex items-center justify-center hover:scale-110 transition-all duration-300 shadow-lg shadow-cyan-500/20"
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
              onClick={() => setIsOpen(false)}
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
                    <p className="text-white/50 text-xs">Always here to help</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-white/60 hover:text-white transition-colors duration-200"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex-1 p-6 overflow-y-auto space-y-4">
                <div className="bg-white/10 rounded-2xl p-4">
                  <p className="text-white/80 text-sm">
                    Hi! I'm your AI assistant. How can I help you stay productive today?
                  </p>
                </div>
              </div>

              <div className="p-6 border-t border-white/20">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ask me anything..."
                    className="flex-1 bg-white/10 border border-white/20 rounded-2xl px-4 py-3 text-white placeholder:text-white/40 text-sm focus:outline-none focus:bg-white/15 focus:border-white/30"
                  />
                  <button className="bg-gradient-to-br from-cyan-500 to-purple-500 w-12 h-12 rounded-2xl flex items-center justify-center hover:scale-105 transition-all duration-200">
                    <Send className="w-5 h-5 text-white" />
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
