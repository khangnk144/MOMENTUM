import { useState } from 'react';
import { motion } from 'motion/react';
import { Play, Pause, SkipForward, Volume2 } from 'lucide-react';

export function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);

  const currentTrack = {
    title: 'Morning Focus',
    artist: 'Lo-Fi Beats',
    album: 'Peaceful Workspace',
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.9, duration: 0.6 }}
      className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-5 w-80 hover:bg-white/15 transition-all duration-300"
    >
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 bg-gradient-to-br from-purple-500/80 to-pink-500/80 rounded-2xl flex items-center justify-center">
          <Volume2 className="w-7 h-7 text-white" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-white/90 text-sm font-medium truncate">{currentTrack.title}</div>
          <div className="text-white/60 text-xs truncate">{currentTrack.artist}</div>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-3 justify-center">
        <button className="text-white/60 hover:text-white transition-colors duration-200">
          <SkipForward className="w-4 h-4 rotate-180" />
        </button>
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="bg-white/20 hover:bg-white/30 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200"
        >
          {isPlaying ? (
            <Pause className="w-5 h-5 text-white" />
          ) : (
            <Play className="w-5 h-5 text-white ml-0.5" />
          )}
        </button>
        <button className="text-white/60 hover:text-white transition-colors duration-200">
          <SkipForward className="w-4 h-4" />
        </button>
      </div>

      <div className="mt-3 h-1 bg-white/20 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
          initial={{ width: '0%' }}
          animate={{ width: isPlaying ? '60%' : '0%' }}
          transition={{ duration: 2, ease: 'linear' }}
        />
      </div>
    </motion.div>
  );
}
