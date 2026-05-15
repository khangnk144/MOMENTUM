import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, RefreshCw } from 'lucide-react';

const quotesBank = [
  {
    text: 'The only way to do great work is to love what you do.',
    author: 'Steve Jobs',
  },
  {
    text: "Believe you can and you're halfway there.",
    author: 'Theodore Roosevelt',
  },
  {
    text: 'It does not matter how slowly you go as long as you do not stop.',
    author: 'Confucius',
  },
  {
    text: 'The future belongs to those who believe in the beauty of their dreams.',
    author: 'Eleanor Roosevelt',
  },
  {
    text: 'Be yourself; everyone else is already taken.',
    author: 'Oscar Wilde',
  },
  {
    text: 'Life is what happens when you are busy making other plans.',
    author: 'John Lennon',
  },
  {
    text: 'Do what you can, with what you have, where you are.',
    author: 'Theodore Roosevelt',
  }
];

export function QuoteWidget() {
  const [currentQuote, setCurrentQuote] = useState(() => {
    // Pick a random quote on initial load
    const randomIndex = Math.floor(Math.random() * quotesBank.length);
    return quotesBank[randomIndex];
  });

  const handleReload = () => {
    let newQuote;
    // Ensure we don't pick the same quote in a row
    do {
      const randomIndex = Math.floor(Math.random() * quotesBank.length);
      newQuote = quotesBank[randomIndex];
    } while (newQuote.text === currentQuote.text && quotesBank.length > 1);
    
    setCurrentQuote(newQuote);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.6 }}
      className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 max-w-md hover:bg-white/15 transition-all duration-300 relative group"
    >
      <div className="flex justify-between items-start mb-4">
        <Sparkles className="w-6 h-6 text-cyan-400/80" />
        <button 
          onClick={handleReload}
          className="text-white/40 hover:text-white transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100 p-1"
          title="New Quote"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>
      <p className="text-white/90 text-lg italic mb-3 leading-relaxed">"{currentQuote.text}"</p>
      <p className="text-white/60 text-sm">— {currentQuote.author}</p>
    </motion.div>
  );
}
