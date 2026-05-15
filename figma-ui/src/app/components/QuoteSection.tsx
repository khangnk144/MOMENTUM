import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';

export function QuoteSection() {
  const quote = {
    text: 'The only way to do great work is to love what you do.',
    author: 'Steve Jobs',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.6 }}
      className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 max-w-md hover:bg-white/15 transition-all duration-300"
    >
      <Sparkles className="w-6 h-6 text-cyan-400/80 mb-4" />
      <p className="text-white/90 text-lg italic mb-3 leading-relaxed">"{quote.text}"</p>
      <p className="text-white/60 text-sm">— {quote.author}</p>
    </motion.div>
  );
}
