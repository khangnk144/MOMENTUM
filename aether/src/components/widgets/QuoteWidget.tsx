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
      className="text-center group w-full"
    >
      <div className="relative inline-block px-8 py-2">
        <p className="text-white/80 hover:text-white transition-colors text-sm sm:text-base font-medium drop-shadow-md cursor-pointer mb-1 text-center">
          "{currentQuote.text}"
        </p>
        <p className="text-white/60 text-xs sm:text-sm drop-shadow opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center">
          — {currentQuote.author}
        </p>
        
        {/* Refresh button visible on hover */}
        <button 
          onClick={handleReload}
          className="absolute -right-2 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors opacity-0 group-hover:opacity-100 p-1"
          title="New Quote"
        >
          <RefreshCw className="w-3 h-3 sm:w-4 sm:h-4" />
        </button>
      </div>
    </motion.div>
  );
}
