import { useState } from 'react';
import { motion } from 'framer-motion';
import { RefreshCw } from 'lucide-react';

const quotesBank = [
  { text: 'The only way to do great work is to love what you do.', author: 'Steve Jobs' },
  { text: "Believe you can and you're halfway there.", author: 'Theodore Roosevelt' },
  { text: 'It does not matter how slowly you go as long as you do not stop.', author: 'Confucius' },
  { text: 'The future belongs to those who believe in the beauty of their dreams.', author: 'Eleanor Roosevelt' },
  { text: 'Be yourself; everyone else is already taken.', author: 'Oscar Wilde' },
  { text: 'Life is what happens when you are busy making other plans.', author: 'John Lennon' },
  { text: 'Do what you can, with what you have, where you are.', author: 'Theodore Roosevelt' },
] as const;

function pickQuote(excludeText?: string) {
  let nextQuote = quotesBank[Math.floor(Math.random() * quotesBank.length)];
  while (nextQuote.text === excludeText) {
    nextQuote = quotesBank[Math.floor(Math.random() * quotesBank.length)];
  }
  return nextQuote;
}

export function QuoteWidget() {
  const [currentQuote, setCurrentQuote] = useState(() => pickQuote());

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="group w-full text-center"
    >
      <div className="relative inline-flex flex-col items-center max-w-2xl px-8 py-2">
        {/* Decorative quote mark */}
        <span
          aria-hidden="true"
          className="select-none leading-none mb-1"
          style={{
            fontFamily: "'Outfit', Georgia, serif",
            fontSize: '3rem',
            lineHeight: 1,
            color: 'rgba(255,255,255,0.18)',
            display: 'block',
          }}
        >
          "
        </span>
        <p
          className="text-center drop-shadow-md transition-colors hover:text-white"
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 'clamp(0.78rem, 1.5vw, 0.92rem)',
            fontStyle: 'italic',
            fontWeight: 300,
            color: 'rgba(255,255,255,0.72)',
            lineHeight: 1.7,
            letterSpacing: '0.01em',
          }}
        >
          {currentQuote.text}
        </p>
        <p
          className="mt-2 transition-all duration-300 opacity-0 group-hover:opacity-100"
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '0.72rem',
            fontWeight: 500,
            color: 'rgba(255,255,255,0.4)',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
          }}
        >
          — {currentQuote.author}
        </p>

        <button
          onClick={() => setCurrentQuote(pickQuote(currentQuote.text))}
          className="mt-2 p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-200 hover:scale-110"
          style={{ color: 'rgba(255,255,255,0.4)' }}
          title="New quote"
        >
          <RefreshCw className="h-3 w-3" />
        </button>
      </div>
    </motion.div>
  );
}
